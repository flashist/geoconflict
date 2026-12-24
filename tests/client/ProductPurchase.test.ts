/**
 * @jest-environment jsdom
 */
// Task 0494 (spec §4.3 step 11, §10; ADR-125): the shared purchase flow for any
// product. Its analytics come from the product's config, and it is the only
// purchase dispatch of the restart offer — once after every grant, never
// otherwise. A test-only product proves the flow is not citizenship-shaped.
jest.mock("../../src/client/flashist/FlashistFacade", () => ({
  flashist_logEventAnalytics: jest.fn(),
  FlashistFacade: {
    instance: {
      currentYandexAccountId: jest.fn().mockReturnValue("test-account"),
      paymentsContext: jest
        .fn()
        .mockReturnValue({ accountId: "test-account", generation: 1 }),
      isPaymentsContextCurrent: jest.fn().mockReturnValue(true),
      purchaseCatalogItem: jest.fn(),
      consumePurchase: jest.fn(),
    },
  },
}));
jest.mock("../../src/client/PaymentsApiClient", () => ({
  createPurchaseIntent: jest.fn(),
  completePurchase: jest.fn(),
}));
jest.mock("../../src/client/ProductClientConfig", () => {
  const configFor = (name: string) => ({
    analytics: {
      started: `Purchase:Started:${name}`,
      completed: `Purchase:Completed:${name}`,
      abandoned: `Purchase:Abandoned:${name}`,
      restartPrompt: {
        shown: `${name}:RestartPrompt:Shown`,
        restart: `${name}:RestartPrompt:Restart`,
        later: `${name}:RestartPrompt:Later`,
      },
    },
    restartPromptTitleKey: `${name}.title`,
    restartPromptBodyKey: `${name}.body`,
    isUiEnabled: null,
  });
  return {
    getProductClientConfig: jest.fn((productId: string) =>
      configFor(productId === "citizenship" ? "Citizenship" : "TestItem"),
    ),
    getProductCatalogPrice: jest.fn(),
  };
});

import type { PaymentProductId } from "../../src/core/profile/PaymentsContract";
import {
  CITIZENSHIP_GRANTED_MID_SESSION_EVENT,
  type CitizenshipGrantedMidSessionDetail,
} from "../../src/client/CitizenshipRestartOffer";
import {
  FlashistFacade,
  flashist_logEventAnalytics,
} from "../../src/client/flashist/FlashistFacade";
import {
  completePurchase,
  createPurchaseIntent,
} from "../../src/client/PaymentsApiClient";
import {
  isPlatformDialogOpen,
  resetPlatformDialogPresenceForTests,
} from "../../src/client/PlatformDialogPresence";
import { runProductPurchase } from "../../src/client/ProductPurchase";
import { getProductCatalogPrice } from "../../src/client/ProductClientConfig";

const TEST_ITEM = "test_item" as unknown as PaymentProductId;

const purchaseCatalogItem = FlashistFacade.instance
  .purchaseCatalogItem as jest.Mock;
const consumePurchase = FlashistFacade.instance.consumePurchase as jest.Mock;
const logEventAnalytics = flashist_logEventAnalytics as jest.Mock;
const createIntent = createPurchaseIntent as jest.Mock;
const complete = completePurchase as jest.Mock;

const loggedEvents = (): string[] =>
  logEventAnalytics.mock.calls.map((call) => call[0] as string);

let signals: CitizenshipGrantedMidSessionDetail[] = [];
const onSignal = (event: Event) => {
  signals.push(
    (event as CustomEvent<CitizenshipGrantedMidSessionDetail>).detail,
  );
};

describe("runProductPurchase", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    resetPlatformDialogPresenceForTests();
    signals = [];
    window.addEventListener(CITIZENSHIP_GRANTED_MID_SESSION_EVENT, onSignal);
    createIntent.mockResolvedValue({
      kind: "ok",
      intentId: "intent-1",
      accountId: "test-account",
    });
    purchaseCatalogItem.mockResolvedValue({ signature: "sig.payload" });
    complete.mockResolvedValue({
      success: true,
      purchaseToken: "tok-1",
      consume: true,
    });
    consumePurchase.mockResolvedValue(undefined);
    (getProductCatalogPrice as jest.Mock).mockReturnValue("499 YAN");
  });

  afterEach(() => {
    window.removeEventListener(CITIZENSHIP_GRANTED_MID_SESSION_EVENT, onSignal);
  });

  it.each([
    "territory_pattern_diagonal",
    "territory_pattern_mountain_ridge",
    "territory_pattern_circuit_board",
  ] as const)(
    "blocks a new %s purchase before intent and before payment",
    async (id) => {
      const price = getProductCatalogPrice as jest.Mock;
      price.mockReturnValue(null);
      await expect(runProductPurchase(id)).resolves.toBe("not_opened");
      expect(createIntent).not.toHaveBeenCalled();
      price.mockReturnValueOnce("499 YAN");
      await expect(runProductPurchase(id)).resolves.toBe("not_opened");
      expect(createIntent).toHaveBeenCalledWith(id);
      expect(purchaseCatalogItem).not.toHaveBeenCalled();
      expect(complete).not.toHaveBeenCalled();
      expect(loggedEvents()).toEqual([]);
    },
  );

  it("completes a signed pattern receipt even when the gate closes during payment", async () => {
    purchaseCatalogItem.mockImplementationOnce(async () => {
      (getProductCatalogPrice as jest.Mock).mockReturnValue(null);
      return { signature: "sig.payload" };
    });
    await expect(
      runProductPurchase("territory_pattern_diagonal"),
    ).resolves.toEqual({
      kind: "granted",
      accountId: "test-account",
    });
    expect(purchaseCatalogItem).toHaveBeenCalledWith(
      "territory_pattern_diagonal",
      "intent-1",
    );
    expect(complete).toHaveBeenCalledWith("sig.payload");
  });

  it("does not use the pattern gate for an ordinary citizenship purchase", async () => {
    (getProductCatalogPrice as jest.Mock).mockReturnValue(null);
    await expect(runProductPurchase("citizenship")).resolves.toEqual({
      kind: "granted",
      accountId: "test-account",
    });
    expect(getProductCatalogPrice).not.toHaveBeenCalled();
  });

  it("refuses to pay when the intent belongs to a different session account", async () => {
    createIntent.mockResolvedValue({
      kind: "ok",
      intentId: "intent-A",
      accountId: "A",
    });
    await expect(runProductPurchase(TEST_ITEM)).resolves.toBe("not_opened");
    expect(purchaseCatalogItem).not.toHaveBeenCalled();
    expect(loggedEvents()).toEqual([]);
  });

  it("completes a paid receipt after a known switch but scopes completion to the intent", async () => {
    const facade = FlashistFacade.instance;
    const current = facade.currentYandexAccountId as jest.Mock;
    const contextCurrent = facade.isPaymentsContextCurrent as jest.Mock;
    complete.mockImplementationOnce(async () => {
      current.mockReturnValue("B");
      contextCurrent.mockReturnValue(false);
      return { success: true, purchaseToken: "token", consume: true };
    });
    try {
      await expect(runProductPurchase(TEST_ITEM)).resolves.toEqual({
        kind: "granted",
        accountId: "test-account",
      });
      expect(complete).toHaveBeenCalledWith("sig.payload");
      expect(signals).toEqual([]);
      expect(consumePurchase).not.toHaveBeenCalled();
    } finally {
      current.mockReturnValue("test-account");
      contextCurrent.mockReturnValue(true);
    }
  });

  it("uses the product's id and its configured analytics", async () => {
    await expect(runProductPurchase(TEST_ITEM)).resolves.toEqual({
      kind: "granted",
      accountId: "test-account",
    });

    expect(createIntent).toHaveBeenCalledWith(TEST_ITEM);
    expect(purchaseCatalogItem).toHaveBeenCalledWith(TEST_ITEM, "intent-1");
    expect(loggedEvents()).toEqual([
      "Purchase:Started:TestItem",
      "Purchase:Completed:TestItem",
    ]);
  });

  it.each<[string, boolean | undefined, boolean | null]>([
    ["true", true, true],
    ["false (already a paid citizen)", false, false],
    ["missing (an older profile box)", undefined, null],
  ])(
    "becamePaidCitizen %s: granted, and the restart offer fires exactly once",
    async (_label, fromBox, expected) => {
      complete.mockResolvedValue({
        success: true,
        purchaseToken: "tok-1",
        ...(fromBox === undefined ? {} : { becamePaidCitizen: fromBox }),
      });

      await expect(runProductPurchase(TEST_ITEM)).resolves.toEqual({
        kind: "granted",
        accountId: "test-account",
      });

      expect(signals).toEqual([
        {
          source: "purchase",
          productId: TEST_ITEM,
          becamePaidCitizen: expected,
        },
      ]);
    },
  );

  it.each<PaymentProductId>(["citizenship", TEST_ITEM])(
    "one restart offer per grant for %s",
    async (productId) => {
      await runProductPurchase(productId);
      await runProductPurchase(productId);

      expect(signals).toHaveLength(2);
      expect(
        signals.every((s) => "productId" in s && s.productId === productId),
      ).toBe(true);
    },
  );

  it("409 already_owned: already_owned, no frame, no Started, no restart offer", async () => {
    createIntent.mockResolvedValue({
      kind: "already_owned",
      accountId: "test-account",
    });

    await expect(runProductPurchase(TEST_ITEM)).resolves.toBe("already_owned");

    expect(purchaseCatalogItem).not.toHaveBeenCalled();
    expect(loggedEvents()).toEqual([]);
    expect(signals).toEqual([]);
  });

  it.each<[string, () => void]>([
    ["intent failed", () => createIntent.mockResolvedValue({ kind: "failed" })],
    [
      "frame rejected",
      () => purchaseCatalogItem.mockRejectedValue(new Error("closed")),
    ],
    ["missing signature", () => purchaseCatalogItem.mockResolvedValue({})],
    ["complete failed", () => complete.mockResolvedValue(null)],
  ])("%s: error and no restart offer", async (_label, breakLink) => {
    breakLink();

    await expect(runProductPurchase(TEST_ITEM)).resolves.toBe("error");

    expect(signals).toEqual([]);
  });

  // Task 0495: the guest flow's deadline / closed popup, asked after /intent.
  it("mayOpenPaymentWindow false → not_opened: intent made, no frame, no Started/Abandoned, no offer", async () => {
    const mayOpenPaymentWindow = jest.fn(() => false);

    await expect(
      runProductPurchase(TEST_ITEM, { mayOpenPaymentWindow }),
    ).resolves.toBe("not_opened");

    expect(createIntent).toHaveBeenCalledTimes(1);
    expect(mayOpenPaymentWindow).toHaveBeenCalledTimes(1);
    expect(mayOpenPaymentWindow.mock.invocationCallOrder[0]).toBeGreaterThan(
      createIntent.mock.invocationCallOrder[0],
    );
    expect(purchaseCatalogItem).not.toHaveBeenCalled();
    expect(loggedEvents()).toEqual([]);
    expect(signals).toEqual([]);
    expect(isPlatformDialogOpen()).toBe(false);
  });

  it("mayOpenPaymentWindow true → the purchase as before", async () => {
    await expect(
      runProductPurchase(TEST_ITEM, { mayOpenPaymentWindow: () => true }),
    ).resolves.toEqual({ kind: "granted", accountId: "test-account" });

    expect(purchaseCatalogItem).toHaveBeenCalledTimes(1);
    expect(loggedEvents()).toEqual([
      "Purchase:Started:TestItem",
      "Purchase:Completed:TestItem",
    ]);
  });

  it("mayOpenPaymentWindow is not asked when /intent fails", async () => {
    createIntent.mockResolvedValue({ kind: "failed" });
    const mayOpenPaymentWindow = jest.fn(() => true);

    await expect(
      runProductPurchase(TEST_ITEM, { mayOpenPaymentWindow }),
    ).resolves.toBe("error");
    expect(mayOpenPaymentWindow).not.toHaveBeenCalled();
  });

  it("a frame failure logs the product's Abandoned", async () => {
    purchaseCatalogItem.mockRejectedValue(new Error("closed"));

    await runProductPurchase(TEST_ITEM);

    expect(loggedEvents()).toEqual([
      "Purchase:Started:TestItem",
      "Purchase:Abandoned:TestItem",
    ]);
  });

  it("consume is not awaited: a hung consume still returns granted and fires the offer", async () => {
    consumePurchase.mockImplementation(() => new Promise(() => {}));

    await expect(runProductPurchase(TEST_ITEM)).resolves.toEqual({
      kind: "granted",
      accountId: "test-account",
    });

    expect(consumePurchase).toHaveBeenCalledWith("tok-1");
    expect(signals).toHaveLength(1);
  });

  // ADR-126 (task 0510): a permanent purchase is kept unless the server says
  // otherwise; absent = a box older than 0506, kept too.
  it.each<[string, boolean | undefined]>([
    ["false", false],
    ["absent (an older box)", undefined],
  ])(
    "consume %s: no consume, still granted, Completed and the restart offer stand",
    async (_label, consume) => {
      complete.mockResolvedValue({
        success: true,
        purchaseToken: "tok-1",
        ...(consume === undefined ? {} : { consume }),
      });

      await expect(runProductPurchase(TEST_ITEM)).resolves.toEqual({
        kind: "granted",
        accountId: "test-account",
      });

      expect(consumePurchase).not.toHaveBeenCalled();
      expect(loggedEvents()).toEqual([
        "Purchase:Started:TestItem",
        "Purchase:Completed:TestItem",
      ]);
      expect(signals).toHaveLength(1);
    },
  );

  it("consume true: consumes the server's token", async () => {
    await runProductPurchase(TEST_ITEM);

    expect(consumePurchase).toHaveBeenCalledTimes(1);
    expect(consumePurchase).toHaveBeenCalledWith("tok-1");
  });

  it("marks a platform dialog from the intent through /complete, closed afterwards", async () => {
    const seen: boolean[] = [];
    createIntent.mockImplementation(async () => {
      seen.push(isPlatformDialogOpen());
      return { kind: "ok", intentId: "intent-1", accountId: "test-account" };
    });
    complete.mockImplementation(async () => {
      seen.push(isPlatformDialogOpen());
      return { success: true, purchaseToken: "tok-1" };
    });

    await runProductPurchase(TEST_ITEM);

    expect(seen).toEqual([true, true]);
    expect(isPlatformDialogOpen()).toBe(false);
  });

  it("closes the platform dialog when a step throws", async () => {
    complete.mockRejectedValue(new Error("boom"));

    await expect(runProductPurchase(TEST_ITEM)).rejects.toThrow("boom");
    expect(isPlatformDialogOpen()).toBe(false);
    expect(signals).toEqual([]);
  });
});
