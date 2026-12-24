import { Cosmetics, CosmeticsSchema } from "../core/CosmeticSchemas";
import { UserSettings } from "../core/game/UserSettings";
import { getPatternAccess } from "../core/PatternAccess";
import {
  PaymentProductIdSchema,
  type PaymentProductId,
} from "../core/profile/PaymentsContract";
import type { PurchaseProfileSource } from "./PurchaseCoordinator";
import type { PurchaseProfileSnapshot } from "./PurchaseOffer";

const loggedCosmeticsFetchFailures = new Set<string>();

function warnCosmeticsFetchFailure(message: string, error?: unknown) {
  if (loggedCosmeticsFetchFailures.has(message)) {
    return;
  }
  loggedCosmeticsFetchFailures.add(message);
  if (error === undefined) {
    console.warn(message);
    return;
  }
  console.warn(message, error);
}

let lastGoodCosmetics: Cosmetics | null = null;
let cosmeticsFetch: Promise<Cosmetics | null> | null = null;

export function fetchCosmetics(): Promise<Cosmetics | null> {
  cosmeticsFetch ??= loadCosmetics().finally(() => {
    cosmeticsFetch = null;
  });
  return cosmeticsFetch;
}

async function loadCosmetics(): Promise<Cosmetics | null> {
  const cosmeticsUrl = "/cosmetics.json";
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3000);
  try {
    const response = await fetch(cosmeticsUrl, { signal: controller.signal });
    if (!response.ok) {
      warnCosmeticsFetchFailure(
        `Unable to load optional cosmetics config from ${cosmeticsUrl}: HTTP ${response.status}`,
      );
      return lastGoodCosmetics;
    }
    const result = CosmeticsSchema.safeParse(await response.json());
    if (!result.success) {
      warnCosmeticsFetchFailure(
        `Unable to load optional cosmetics config from ${cosmeticsUrl}: invalid JSON schema`,
        result.error,
      );
      return lastGoodCosmetics;
    }
    if (
      Object.entries(result.data.patterns).some(
        ([name, pattern]) => name !== pattern.name,
      )
    ) {
      warnCosmeticsFetchFailure(
        `Unable to load optional cosmetics config from ${cosmeticsUrl}: mismatched pattern name`,
      );
      return lastGoodCosmetics;
    }
    lastGoodCosmetics = result.data;
    return lastGoodCosmetics;
  } catch (error) {
    warnCosmeticsFetchFailure(
      `Unable to load optional cosmetics config from ${cosmeticsUrl}: fetch failed`,
      error,
    );
    return lastGoodCosmetics;
  } finally {
    clearTimeout(timeout);
  }
}

export function getPurchaseProfileSource(): PurchaseProfileSource | null {
  const card = document.querySelector("citizenship-card");
  return card !== null && "snapshot" in card
    ? (card as unknown as PurchaseProfileSource)
    : null;
}

export function verifiedPatternProducts(
  snapshot:
    | PurchaseProfileSnapshot
    | undefined = getPurchaseProfileSource()?.snapshot(),
): readonly string[] {
  const profile = snapshot?.profile;
  if (
    !snapshot?.isRevealed ||
    snapshot.isChecking ||
    !profile?.isAuthoritative ||
    !profile.isVerifiedRead
  ) {
    return [];
  }
  return profile.entitlements ?? [];
}

export function paidPatternProduct(
  patternName: string,
): PaymentProductId | null {
  const access = getPatternAccess({ patternName });
  if (access?.kind !== "paid") return null;
  const product = PaymentProductIdSchema.safeParse(access.productId);
  return product.success ? product.data : null;
}

export async function loadSelectedPattern(settings: UserSettings) {
  if (!settings.getSelectedPatternSelection()) return null;
  const refresh = fetchCosmetics();
  const cosmetics = lastGoodCosmetics ?? (await refresh);
  return settings.getSelectedPatternName(cosmetics, verifiedPatternProducts());
}
