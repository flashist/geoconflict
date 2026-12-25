// Per-product client settings for the shared purchase flow (task 0494, spec
// §5): which analytics enum entries a product's purchase and restart popup
// log, and which text keys the popup shows. Every value points at an existing
// flashistConstants entry or lang key — never a string built from the id.

import { PATTERN_ACCESS_POLICY } from "../core/PatternAccess";
import {
  PRODUCT_DEFINITIONS,
  type PaymentProductId,
} from "../core/profile/PaymentsContract";
import { FlashistFacade, flashistConstants } from "./flashist/FlashistFacade";

export interface ProductAnalytics {
  started: string;
  completed: string;
  abandoned: string;
  restartPrompt: { shown: string; restart: string; later: string };
  // A guest's "Log in and buy" (task 0495).
  loginRequested: string;
  loginSucceeded: string;
  loginCancelled: string;
  loginProfileFailed: string;
  continueReady: string;
  continueNeedsTap: string;
  blockedAlreadyOwned: string;
  blockedEarlierPurchasePending: string;
  /** null for a kind that never answers `cannot_verify` (citizenship). */
  blockedCannotVerify: string | null;
  // ADR-126: the reconcile found it on another profile; a purchase was refused.
  heldOnOtherProfile: string;
  blockedOtherProfile: string;
}

export interface ProductClientConfig {
  analytics: ProductAnalytics;
  restartPromptTitleKey: string;
  restartPromptBodyKey: string;
  /** The line a surface shows when the purchase flow ends `already_owned`. */
  alreadyOwnedLineKey: string;
  /** Per-product UI switch (hides UI only); null = none. */
  isUiEnabled: (() => Promise<boolean>) | null;
  patternAnalytics?: {
    offerShown: string;
    paymentReturned: string;
    recovered: string;
    selected: string;
    applied: string;
    tap: string;
  };
}

// Built on read, not at module load: many test suites mock the facade with
// only the enum keys they need, and a load-time read would crash their import.
const PRODUCT_CLIENT_CONFIG: Record<
  PaymentProductId,
  () => ProductClientConfig
> = {
  citizenship: () => {
    const events = flashistConstants.analyticEvents;
    return {
      analytics: {
        started: events.PURCHASE_STARTED_CITIZENSHIP,
        completed: events.PURCHASE_COMPLETED_CITIZENSHIP,
        abandoned: events.PURCHASE_ABANDONED_CITIZENSHIP,
        restartPrompt: {
          shown: events.CITIZENSHIP_RESTART_PROMPT_SHOWN,
          restart: events.CITIZENSHIP_RESTART_PROMPT_RESTART,
          later: events.CITIZENSHIP_RESTART_PROMPT_LATER,
        },
        loginRequested: events.PURCHASE_LOGIN_REQUESTED_CITIZENSHIP,
        loginSucceeded: events.PURCHASE_LOGIN_SUCCEEDED_CITIZENSHIP,
        loginCancelled: events.PURCHASE_LOGIN_CANCELLED_CITIZENSHIP,
        loginProfileFailed: events.PURCHASE_LOGIN_PROFILE_FAILED_CITIZENSHIP,
        continueReady: events.PURCHASE_CONTINUE_READY_CITIZENSHIP,
        continueNeedsTap: events.PURCHASE_CONTINUE_NEEDS_TAP_CITIZENSHIP,
        blockedAlreadyOwned: events.PURCHASE_BLOCKED_ALREADY_OWNED_CITIZENSHIP,
        blockedEarlierPurchasePending:
          events.PURCHASE_BLOCKED_EARLIER_PURCHASE_PENDING_CITIZENSHIP,
        blockedCannotVerify: null,
        heldOnOtherProfile: events.PURCHASE_HELD_ON_OTHER_PROFILE_CITIZENSHIP,
        blockedOtherProfile: events.PURCHASE_BLOCKED_OTHER_PROFILE_CITIZENSHIP,
      },
      restartPromptTitleKey: "citizenship_restart_modal.title",
      restartPromptBodyKey: "citizenship_restart_modal.body",
      alreadyOwnedLineKey: "citizenship_explainer.already_citizen",
      isUiEnabled: null,
    };
  },
  territory_pattern_diagonal: () => {
    const events = flashistConstants.analyticEvents;
    return {
      analytics: {
        started: events.PATTERN_STARTED_DIAGONAL,
        completed: events.PATTERN_COMPLETED_DIAGONAL,
        abandoned: events.PATTERN_ABANDONED_DIAGONAL,
        loginRequested: events.PATTERN_LOGIN_REQUESTED_DIAGONAL,
        loginSucceeded: events.PATTERN_LOGIN_SUCCEEDED_DIAGONAL,
        loginCancelled: events.PATTERN_LOGIN_CANCELLED_DIAGONAL,
        loginProfileFailed: events.PATTERN_LOGIN_PROFILE_FAILED_DIAGONAL,
        continueReady: events.PATTERN_CONTINUE_READY_DIAGONAL,
        continueNeedsTap: events.PATTERN_CONTINUE_NEEDS_TAP_DIAGONAL,
        blockedAlreadyOwned: events.PATTERN_BLOCKED_ALREADY_OWNED_DIAGONAL,
        blockedEarlierPurchasePending:
          events.PATTERN_BLOCKED_EARLIER_PURCHASE_PENDING_DIAGONAL,
        blockedCannotVerify: events.PATTERN_BLOCKED_CANNOT_VERIFY_DIAGONAL,
        heldOnOtherProfile: events.PATTERN_HELD_ON_OTHER_PROFILE_DIAGONAL,
        blockedOtherProfile: events.PATTERN_BLOCKED_OTHER_PROFILE_DIAGONAL,
        restartPrompt: {
          shown: events.PATTERN_RESTART_SHOWN_DIAGONAL,
          restart: events.PATTERN_RESTART_RESTART_DIAGONAL,
          later: events.PATTERN_RESTART_LATER_DIAGONAL,
        },
      },
      patternAnalytics: {
        offerShown: events.PATTERN_OFFER_SHOWN_DIAGONAL,
        paymentReturned: events.PATTERN_PAYMENT_RETURNED_DIAGONAL,
        recovered: events.PATTERN_RECOVERED_DIAGONAL,
        selected: events.PATTERN_SELECTED_DIAGONAL,
        applied: events.PATTERN_APPLIED_DIAGONAL,
        tap: "TerritoryPatternDiagonal",
      },
      restartPromptTitleKey: "territory_patterns.restart.diagonal",
      restartPromptBodyKey: "territory_patterns.restart.body",
      alreadyOwnedLineKey: "purchase_flow.already_owned",
      isUiEnabled: async () =>
        PRODUCT_DEFINITIONS.territory_pattern_diagonal.saleEnabled &&
        canShowPatternOffers(),
    };
  },
  territory_pattern_mountain_ridge: () => {
    const events = flashistConstants.analyticEvents;
    return {
      analytics: {
        started: events.PATTERN_STARTED_MOUNTAIN_RIDGE,
        completed: events.PATTERN_COMPLETED_MOUNTAIN_RIDGE,
        abandoned: events.PATTERN_ABANDONED_MOUNTAIN_RIDGE,
        loginRequested: events.PATTERN_LOGIN_REQUESTED_MOUNTAIN_RIDGE,
        loginSucceeded: events.PATTERN_LOGIN_SUCCEEDED_MOUNTAIN_RIDGE,
        loginCancelled: events.PATTERN_LOGIN_CANCELLED_MOUNTAIN_RIDGE,
        loginProfileFailed: events.PATTERN_LOGIN_PROFILE_FAILED_MOUNTAIN_RIDGE,
        continueReady: events.PATTERN_CONTINUE_READY_MOUNTAIN_RIDGE,
        continueNeedsTap: events.PATTERN_CONTINUE_NEEDS_TAP_MOUNTAIN_RIDGE,
        blockedAlreadyOwned:
          events.PATTERN_BLOCKED_ALREADY_OWNED_MOUNTAIN_RIDGE,
        blockedEarlierPurchasePending:
          events.PATTERN_BLOCKED_EARLIER_PURCHASE_PENDING_MOUNTAIN_RIDGE,
        blockedCannotVerify:
          events.PATTERN_BLOCKED_CANNOT_VERIFY_MOUNTAIN_RIDGE,
        heldOnOtherProfile: events.PATTERN_HELD_ON_OTHER_PROFILE_MOUNTAIN_RIDGE,
        blockedOtherProfile:
          events.PATTERN_BLOCKED_OTHER_PROFILE_MOUNTAIN_RIDGE,
        restartPrompt: {
          shown: events.PATTERN_RESTART_SHOWN_MOUNTAIN_RIDGE,
          restart: events.PATTERN_RESTART_RESTART_MOUNTAIN_RIDGE,
          later: events.PATTERN_RESTART_LATER_MOUNTAIN_RIDGE,
        },
      },
      patternAnalytics: {
        offerShown: events.PATTERN_OFFER_SHOWN_MOUNTAIN_RIDGE,
        paymentReturned: events.PATTERN_PAYMENT_RETURNED_MOUNTAIN_RIDGE,
        recovered: events.PATTERN_RECOVERED_MOUNTAIN_RIDGE,
        selected: events.PATTERN_SELECTED_MOUNTAIN_RIDGE,
        applied: events.PATTERN_APPLIED_MOUNTAIN_RIDGE,
        tap: "TerritoryPatternMountainRidge",
      },
      restartPromptTitleKey: "territory_patterns.restart.mountain_ridge",
      restartPromptBodyKey: "territory_patterns.restart.body",
      alreadyOwnedLineKey: "purchase_flow.already_owned",
      isUiEnabled: async () =>
        PRODUCT_DEFINITIONS.territory_pattern_mountain_ridge.saleEnabled &&
        canShowPatternOffers(),
    };
  },
  territory_pattern_circuit_board: () => {
    const events = flashistConstants.analyticEvents;
    return {
      analytics: {
        started: events.PATTERN_STARTED_CIRCUIT_BOARD,
        completed: events.PATTERN_COMPLETED_CIRCUIT_BOARD,
        abandoned: events.PATTERN_ABANDONED_CIRCUIT_BOARD,
        loginRequested: events.PATTERN_LOGIN_REQUESTED_CIRCUIT_BOARD,
        loginSucceeded: events.PATTERN_LOGIN_SUCCEEDED_CIRCUIT_BOARD,
        loginCancelled: events.PATTERN_LOGIN_CANCELLED_CIRCUIT_BOARD,
        loginProfileFailed: events.PATTERN_LOGIN_PROFILE_FAILED_CIRCUIT_BOARD,
        continueReady: events.PATTERN_CONTINUE_READY_CIRCUIT_BOARD,
        continueNeedsTap: events.PATTERN_CONTINUE_NEEDS_TAP_CIRCUIT_BOARD,
        blockedAlreadyOwned: events.PATTERN_BLOCKED_ALREADY_OWNED_CIRCUIT_BOARD,
        blockedEarlierPurchasePending:
          events.PATTERN_BLOCKED_EARLIER_PURCHASE_PENDING_CIRCUIT_BOARD,
        blockedCannotVerify: events.PATTERN_BLOCKED_CANNOT_VERIFY_CIRCUIT_BOARD,
        heldOnOtherProfile: events.PATTERN_HELD_ON_OTHER_PROFILE_CIRCUIT_BOARD,
        blockedOtherProfile: events.PATTERN_BLOCKED_OTHER_PROFILE_CIRCUIT_BOARD,
        restartPrompt: {
          shown: events.PATTERN_RESTART_SHOWN_CIRCUIT_BOARD,
          restart: events.PATTERN_RESTART_RESTART_CIRCUIT_BOARD,
          later: events.PATTERN_RESTART_LATER_CIRCUIT_BOARD,
        },
      },
      patternAnalytics: {
        offerShown: events.PATTERN_OFFER_SHOWN_CIRCUIT_BOARD,
        paymentReturned: events.PATTERN_PAYMENT_RETURNED_CIRCUIT_BOARD,
        recovered: events.PATTERN_RECOVERED_CIRCUIT_BOARD,
        selected: events.PATTERN_SELECTED_CIRCUIT_BOARD,
        applied: events.PATTERN_APPLIED_CIRCUIT_BOARD,
        tap: "TerritoryPatternCircuitBoard",
      },
      restartPromptTitleKey: "territory_patterns.restart.circuit_board",
      restartPromptBodyKey: "territory_patterns.restart.body",
      alreadyOwnedLineKey: "purchase_flow.already_owned",
      isUiEnabled: async () =>
        PRODUCT_DEFINITIONS.territory_pattern_circuit_board.saleEnabled &&
        canShowPatternOffers(),
    };
  },
};

export function getProductClientConfig(
  productId: PaymentProductId,
): ProductClientConfig {
  return PRODUCT_CLIENT_CONFIG[productId]();
}

export function canShowPatternOffers(): boolean {
  return (
    FlashistFacade.instance.yaGamesAvailable &&
    !FlashistFacade.instance.isYandexDegraded() &&
    FlashistFacade.instance.isTerritoryPatternsPurchaseUiEnabledSync()
  );
}

export function bindPatternPickerVisibility(picker: HTMLElement): void {
  // Match transitions toggle the hidden class independently of this gate.
  FlashistFacade.instance.watchYandexState(() => {
    picker.hidden = !canShowPatternOffers();
  });
}

export function getProductCatalogPrice(
  productId: PaymentProductId,
): string | null {
  if (
    productId !== "citizenship" &&
    (!PRODUCT_DEFINITIONS[productId].saleEnabled ||
      !canShowPatternOffers() ||
      !Object.values(PATTERN_ACCESS_POLICY).some(
        (rule) =>
          rule?.kind === "paid" && rule.enabled && rule.productId === productId,
      ))
  )
    return null;
  const price = FlashistFacade.instance.getCatalogProduct(productId)?.price;
  return typeof price === "string" && price.length > 0 ? price : null;
}
