/**
 * @jest-environment jsdom
 */

jest.mock("jose", () => ({
  base64url: {
    decode: (value: string) => Buffer.from(value, "base64url"),
  },
}));

jest.mock("../../src/client/Utils", () => ({
  translateText: (key: string) => key,
}));

import { createHash } from "node:crypto";
import "../../src/client/components/baseComponents/Modal";
import { PatternButton } from "../../src/client/components/PatternButton";
import { TerritoryPatternsModal } from "../../src/client/TerritoryPatternsModal";
import {
  fetchCosmetics,
  loadSelectedPattern,
  paidPatternProduct,
  verifiedPatternProducts,
} from "../../src/client/Cosmetics";
import type { PurchaseProfileSnapshot } from "../../src/client/PurchaseOffer";
import { UserSettings } from "../../src/core/game/UserSettings";
import type { Cosmetics } from "../../src/core/CosmeticSchemas";
import { PATTERN_ACCESS_POLICY } from "../../src/core/PatternAccess";
import { FlashistFacade } from "../../src/client/flashist/FlashistFacade";
import { setPurchaseCoordinator } from "../../src/client/PurchaseCoordinator";
import { PRODUCT_DEFINITIONS } from "../../src/core/profile/PaymentsContract";

const catalog: Cosmetics = {
  patterns: Object.fromEntries(
    Object.entries({
      stripes_v: "ABMIVVU",
      stripes_h: "ABMIDw8",
      checkerboard: "ABMIpaU",
      diagonal: "AHE4AQACAAQACAAQACAAQACAAAABAAIABAAIABAAIABAAIA",
    }).map(([name, pattern]) => [
      name,
      { name, pattern, affiliateCode: null, product: null },
    ]),
  ),
};

describe("fetchCosmetics", () => {
  const originalFetch = global.fetch;
  const originalWarn = console.warn;

  afterEach(() => {
    global.fetch = originalFetch;
    console.warn = originalWarn;
    jest.restoreAllMocks();
  });

  test("returns null and deduplicates warnings for optional HTTP failures", async () => {
    const warn = jest.fn();
    console.warn = warn;
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      status: 404,
    } as Response);

    await expect(fetchCosmetics()).resolves.toBeNull();
    await expect(fetchCosmetics()).resolves.toBeNull();

    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn).toHaveBeenCalledWith(
      "Unable to load optional cosmetics config from /cosmetics.json: HTTP 404",
    );
    expect(global.fetch).toHaveBeenCalledWith("/cosmetics.json", {
      signal: expect.any(AbortSignal),
    });
  });

  test("shares the load and keeps the last validated catalog on errors", async () => {
    global.fetch = jest.fn().mockResolvedValueOnce({
      ok: true,
      json: async () => catalog,
    });
    await expect(
      Promise.all([fetchCosmetics(), fetchCosmetics()]),
    ).resolves.toEqual([catalog, catalog]);
    expect(global.fetch).toHaveBeenCalledTimes(1);
    global.fetch = jest
      .fn()
      .mockRejectedValueOnce(new Error("offline"))
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          patterns: { stripes_v: catalog.patterns.stripes_h },
        }),
      });
    console.warn = jest.fn();
    await expect(fetchCosmetics()).resolves.toEqual(catalog);
    await expect(fetchCosmetics()).resolves.toEqual(catalog);
  });
});

describe("pattern preferences", () => {
  const settings = new UserSettings();

  afterEach(() => {
    localStorage.clear();
    jest.restoreAllMocks();
  });

  test.each(["stripes_v", "stripes_h", "checkerboard"])(
    "free %s is available with no login, resettable and retained during an outage",
    async (name) => {
      settings.setSelectedPatternName(`pattern:${name}`);
      expect(settings.getSelectedPatternSelection()).toEqual({
        patternName: name,
      });
      expect(settings.getSelectedPatternName(null)).toBeNull();
      expect(localStorage.getItem("territoryPattern")).toBe(`pattern:${name}`);
      expect(settings.getSelectedPatternName(catalog)).toEqual({
        name,
        patternData: catalog.patterns[name].pattern,
      });
      settings.setSelectedPatternName(undefined);
      expect(settings.getSelectedPatternSelection()).toBeUndefined();
      expect(settings.getSelectedPatternName(catalog)).toBeNull();
    },
  );

  test.each([
    "pattern:stripes_v:fake_palette",
    "stripes_v:",
    "stripes_v:extra:field",
    "pattern:constructor",
  ])("rejects malformed preference %s", (ref) => {
    settings.setSelectedPatternName(ref);
    expect(settings.getSelectedPatternSelection()).toBeUndefined();
    expect(
      settings.getSelectedPatternName(catalog, ["test-product"]),
    ).toBeNull();
  });

  test.each(["diagonal", "mountain_ridge", "circuit_board"])(
    "rejects explicitly disabled preference %s even for an owner",
    (patternName) => {
      const rule = PATTERN_ACCESS_POLICY[patternName]!;
      jest.replaceProperty(PATTERN_ACCESS_POLICY, patternName, {
        ...rule,
        enabled: false,
      });
      settings.setSelectedPatternName(`pattern:${patternName}`);
      expect(settings.getSelectedPatternSelection()).toBeUndefined();
      expect(
        settings.getSelectedPatternName(catalog, [
          `territory_pattern_${patternName}`,
        ]),
      ).toBeNull();
    },
  );

  test("a withdrawn paid pattern uses only the exact verified owner product", () => {
    jest.replaceProperty(
      PRODUCT_DEFINITIONS.territory_pattern_diagonal,
      "saleEnabled",
      false,
    );
    settings.setSelectedPatternName("pattern:diagonal");
    expect(settings.getSelectedPatternSelection()).toEqual({
      patternName: "diagonal",
    });
    expect(settings.getSelectedPatternName(catalog)).toBeNull();
    expect(
      settings.getSelectedPatternName(catalog, ["other-product"]),
    ).toBeNull();
    expect(paidPatternProduct("diagonal")).toBe("territory_pattern_diagonal");
    expect(
      settings.getSelectedPatternName(catalog, ["territory_pattern_diagonal"]),
    ).toEqual({
      name: "diagonal",
      patternData: catalog.patterns.diagonal.pattern,
    });
    expect(settings.getSelectedPatternName(catalog)).toBeNull();
    expect(localStorage.getItem("territoryPattern")).toBe("pattern:diagonal");
  });

  test("local game entry point loads the saved free pattern from the catalog", async () => {
    const originalFetch = global.fetch;
    global.fetch = jest
      .fn()
      .mockResolvedValue({ ok: true, json: async () => catalog });
    try {
      settings.setSelectedPatternName("stripes_h");
      await expect(loadSelectedPattern(settings)).resolves.toEqual({
        name: "stripes_h",
        patternData: catalog.patterns.stripes_h.pattern,
      });
      settings.setSelectedPatternName("diagonal");
      await expect(loadSelectedPattern(settings)).resolves.toBeNull();
    } finally {
      global.fetch = originalFetch;
    }
  });

  test("local launch uses the warm catalog while a refresh is pending", async () => {
    const originalFetch = global.fetch;
    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({ ok: true, json: async () => catalog });
    await fetchCosmetics();
    let rejectRefresh!: (error: Error) => void;
    const pending = new Promise<Response>((_, reject) => {
      rejectRefresh = reject;
    });
    global.fetch = jest.fn().mockReturnValue(pending);
    jest.spyOn(console, "warn").mockImplementation(() => {});
    const refresh = fetchCosmetics();
    try {
      settings.setSelectedPatternName("pattern:stripes_v");
      await expect(
        Promise.race([
          loadSelectedPattern(settings),
          new Promise((resolve) => setTimeout(() => resolve(null), 0)),
        ]),
      ).resolves.toEqual({
        name: "stripes_v",
        patternData: catalog.patterns.stripes_v.pattern,
      });
      expect(global.fetch).toHaveBeenCalledTimes(1);
      expect(localStorage.getItem("territoryPattern")).toBe(
        "pattern:stripes_v",
      );
    } finally {
      rejectRefresh(new Error("offline"));
      await expect(refresh).resolves.toEqual(catalog);
      global.fetch = originalFetch;
    }
  });
});

describe("verified owner snapshot", () => {
  const snapshot: PurchaseProfileSnapshot = {
    isRevealed: true,
    isChecking: false,
    profile: {
      isAuthoritative: true,
      isVerifiedRead: true,
      isCitizen: true,
      isPaidCitizen: true,
      xp: 0,
      entitlements: ["citizenship"],
    },
    paidGrantConfirmed: true,
    grantedThisPage: new Set(["citizenship"]),
    heldElsewhere: new Set(),
    canLogIn: false,
  };
  test("uses the verified read, never the purchase latch or an unknown view", () => {
    expect(verifiedPatternProducts(snapshot)).toEqual(["citizenship"]);
    for (const view of [
      null,
      { ...snapshot.profile!, isAuthoritative: false },
      { ...snapshot.profile!, isVerifiedRead: false },
      { ...snapshot.profile!, entitlements: null },
    ]) {
      expect(verifiedPatternProducts({ ...snapshot, profile: view })).toEqual(
        [],
      );
    }
    expect(verifiedPatternProducts({ ...snapshot, isChecking: true })).toEqual(
      [],
    );
    expect(verifiedPatternProducts({ ...snapshot, isRevealed: false })).toEqual(
      [],
    );
  });
});

describe("territory pattern picker", () => {
  test("the flag hides the offer and stale CTA, while a verified owner can still select", async () => {
    const originalFetch = global.fetch;
    global.fetch = jest
      .fn()
      .mockResolvedValue({ ok: true, json: async () => catalog });
    const facade = FlashistFacade.instance;
    jest.replaceProperty(facade, "yaGamesAvailable", true);
    jest.spyOn(facade, "isYandexDegraded").mockReturnValue(false);
    jest
      .spyOn(facade, "isCitizenshipSurfacesEnabledSync")
      .mockReturnValue(true);
    const flag = jest
      .spyOn(facade, "isTerritoryPatternsPurchaseUiEnabledSync")
      .mockReturnValue(true);
    jest.spyOn(facade, "getCatalogProduct").mockReturnValue({
      id: "territory_pattern_diagonal",
      title: "Diagonal",
      description: "",
      imageURI: "",
      price: "499 YAN",
      priceValue: "499",
      priceCurrencyCode: "YAN",
      getPriceCurrencyImage: () => "",
    });
    const requestPurchase = jest.fn().mockResolvedValue("error");
    setPurchaseCoordinator({
      requestPurchase,
      currentState: () => "idle",
      surfaceClosed: jest.fn(),
    });
    let profile: PurchaseProfileSnapshot["profile"] = null;
    const card = Object.assign(document.createElement("citizenship-card"), {
      snapshot: (): PurchaseProfileSnapshot => ({
        isRevealed: true,
        isChecking: false,
        profile,
        paidGrantConfirmed: false,
        grantedThisPage: new Set(),
        heldElsewhere: new Set(),
        canLogIn: true,
      }),
    });
    const modal = new TerritoryPatternsModal();
    document.body.append(card, modal);
    try {
      await modal.open();
      await modal.updateComplete;
      const cta = modal.querySelector<HTMLButtonElement>(
        "[data-pattern-offer=territory_pattern_diagonal]",
      )!;
      expect(cta.textContent).toContain("499 YAN");
      flag.mockReturnValue(false);
      cta.click();
      expect(requestPurchase).not.toHaveBeenCalled();
      modal.requestUpdate();
      await modal.updateComplete;
      expect(modal.querySelectorAll("pattern-button")).toHaveLength(4);
      expect(modal.querySelector("[data-pattern-offer]")).toBeNull();
      profile = {
        isCitizen: true,
        isAuthoritative: true,
        isVerifiedRead: true,
        isPaidCitizen: true,
        xp: 0,
        entitlements: ["territory_pattern_diagonal"],
      };
      modal.requestUpdate();
      await modal.updateComplete;
      const owned = Array.from(
        modal.querySelectorAll<PatternButton>("pattern-button"),
      ).find((button) => button.pattern?.name === "diagonal")!;
      await owned.updateComplete;
      expect(owned.locked).toBe(false);
      expect(modal.querySelector("[data-pattern-offer]")).toBeNull();
      owned.querySelector("button")!.click();
      expect(localStorage.getItem("territoryPattern")).toBe("pattern:diagonal");
    } finally {
      modal.remove();
      card.remove();
      setPurchaseCoordinator(null);
      global.fetch = originalFetch;
      localStorage.clear();
      jest.restoreAllMocks();
    }
  });
  test("guest sees only default and free designs, clicks to preview and reset", async () => {
    const originalFetch = global.fetch;
    global.fetch = jest
      .fn()
      .mockResolvedValue({ ok: true, json: async () => catalog });
    const encode = jest
      .spyOn(HTMLCanvasElement.prototype, "toDataURL")
      .mockImplementation(function (this: HTMLCanvasElement) {
        const pixels = this.getContext("2d")!.getImageData(
          0,
          0,
          this.width,
          this.height,
        ).data;
        return `data:image/test;base64,${createHash("sha256").update(Buffer.from(pixels)).digest("base64")}`;
      });
    const modal = new TerritoryPatternsModal();
    const preview = document.createElement("button");
    modal.append(preview);
    modal.previewButton = preview;
    document.body.append(modal);
    try {
      await modal.open();
      await modal.updateComplete;
      expect(preview.getAttribute("aria-label")).toBe(
        "territory_patterns.title",
      );
      const buttons = Array.from(
        modal.querySelectorAll<PatternButton>("pattern-button"),
      );
      expect(
        buttons.map((button) => button.pattern?.name ?? "default"),
      ).toEqual(["default", "stripes_v", "stripes_h", "checkerboard"]);
      await Promise.all(buttons.map((button) => button.updateComplete));
      const initialPreview = preview.querySelector("img")?.src;
      expect(initialPreview).toMatch(/^data:image/);
      buttons[1].querySelector("button")!.click();
      await modal.updateComplete;
      expect(localStorage.getItem("territoryPattern")).toBe(
        "pattern:stripes_v",
      );
      expect(preview.querySelector("img")?.src).not.toBe(initialPreview);
      expect(modal.querySelector("o-modal")).toBeNull();

      await modal.open();
      await modal.updateComplete;
      const defaultButton =
        modal.querySelector<PatternButton>("pattern-button")!;
      await defaultButton.updateComplete;
      defaultButton.querySelector("button")!.click();
      await modal.updateComplete;
      expect(localStorage.getItem("territoryPattern")).toBeNull();
      expect(preview.querySelector("img")?.src).toBe(initialPreview);
    } finally {
      global.fetch = originalFetch;
      localStorage.clear();
      modal.remove();
      encode.mockRestore();
    }
  });
});
