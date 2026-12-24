/**
 * @jest-environment jsdom
 */
// The catalog fetch schedules session reconciliation through a dynamic import;
// a mock makes "scheduled or not" observable (task 0495).
jest.mock("../../src/client/PaymentsReconciliation", () => ({
  schedulePaymentsReconciliation: jest.fn(),
}));

import {
  FlashistFacade,
  flashistConstants,
  isTesterMarkerSet,
  reloadWithoutHash,
} from "../../src/client/flashist/FlashistFacade";
import { schedulePaymentsReconciliation } from "../../src/client/PaymentsReconciliation";
import {
  canShowPatternOffers,
  getProductCatalogPrice,
} from "../../src/client/ProductClientConfig";
import {
  PAYMENT_PRODUCT_IDS,
  PRODUCT_DEFINITIONS,
} from "../../src/core/profile/PaymentsContract";
import { AFTER_LONG_SESSION_REFRESH_KEY } from "../../src/client/PlatformDegradedAnalytics";
import {
  isPlatformDialogOpen,
  resetPlatformDialogPresenceForTests,
} from "../../src/client/PlatformDialogPresence";

// The facade constructor runs platform detection and analytics wiring, so the
// formula is tested on a bare prototype instance with just the relevant
// fields set (yandexSdkPlayerObject is protected — hence Object.assign).
// NOTE: class-field initializers don't run on Object.create, so payments state
// is seeded explicitly in makePaymentsFacade below.
function makeFacade(fields: {
  yaGamesAvailable: boolean;
  yandexGamesSDK?: unknown;
  yandexSdkPlayerObject?: unknown;
}): FlashistFacade {
  return Object.assign(
    Object.create(FlashistFacade.prototype),
    fields,
  ) as FlashistFacade;
}

/** Facade with the payments class-field state seeded (constructor is skipped). */
function makePaymentsFacade(fields: {
  yaGamesAvailable: boolean;
  yandexGamesSDK?: unknown;
}): FlashistFacade {
  return Object.assign(Object.create(FlashistFacade.prototype), {
    yandexInitPromise: Promise.resolve(),
    paymentsObject: null,
    paymentsCatalog: [],
    paymentsCatalogById: new Map(),
    paymentsCatalogStatus: "idle",
    ...fields,
  }) as FlashistFacade;
}

const initPayments = (facade: FlashistFacade): Promise<void> =>
  (facade as unknown as { initPayments(): Promise<void> }).initPayments();

const CITIZENSHIP_PRODUCT = {
  id: "citizenship",
  title: "Гражданство",
  description: "",
  imageURI: "",
  price: "99 YAN",
  priceValue: "99",
  priceCurrencyCode: "YAN",
  getPriceCurrencyImage: () => "",
};

const guestPlayer = { isAuthorized: () => false };

describe("FlashistFacade.isYandexDegraded", () => {
  it("is true when YaGames.init() never produced an SDK", () => {
    expect(makeFacade({ yaGamesAvailable: true }).isYandexDegraded()).toBe(
      true,
    );
  });

  it("is true when the SDK is present but the boot player fetch never completed", () => {
    expect(
      makeFacade({
        yaGamesAvailable: true,
        yandexGamesSDK: {},
      }).isYandexDegraded(),
    ).toBe(true);
  });

  it("is false for a real logged-out guest (SDK and player object present)", () => {
    expect(
      makeFacade({
        yaGamesAvailable: true,
        yandexGamesSDK: {},
        yandexSdkPlayerObject: guestPlayer,
      }).isYandexDegraded(),
    ).toBe(false);
  });

  it("is false for an authorized player", () => {
    expect(
      makeFacade({
        yaGamesAvailable: true,
        yandexGamesSDK: {},
        yandexSdkPlayerObject: { isAuthorized: () => true },
      }).isYandexDegraded(),
    ).toBe(false);
  });

  it("is false in a standalone/no-Yandex context, whatever the other fields", () => {
    expect(makeFacade({ yaGamesAvailable: false }).isYandexDegraded()).toBe(
      false,
    );
    expect(
      makeFacade({
        yaGamesAvailable: false,
        yandexGamesSDK: {},
        yandexSdkPlayerObject: guestPlayer,
      }).isYandexDegraded(),
    ).toBe(false);
  });
});

describe("FlashistFacade payments (task 0019)", () => {
  it("is 'unavailable' outside Yandex Games, with inert helpers and no errors", async () => {
    const facade = makePaymentsFacade({ yaGamesAvailable: false });

    await initPayments(facade);

    expect(facade.getPaymentsCatalogStatus()).toBe("unavailable");
    expect(facade.hasCatalogProduct("citizenship")).toBe(false);
    expect(facade.getCatalogProduct("citizenship")).toBeNull();
    await expect(facade.getSignedPurchases()).resolves.toBeNull();
    await expect(facade.consumePurchase("tok")).resolves.toBeUndefined();
    await expect(
      facade.purchaseCatalogItem("citizenship", "intent-1"),
    ).rejects.toThrow("payments_not_ready");
  });

  it("reaches 'ready' with a mocked SDK and serves the catalog", async () => {
    const paymentsObject = {
      getCatalog: jest.fn().mockResolvedValue([CITIZENSHIP_PRODUCT]),
    };
    const sdk = { getPayments: jest.fn().mockResolvedValue(paymentsObject) };
    const facade = makePaymentsFacade({
      yaGamesAvailable: true,
      yandexGamesSDK: sdk,
    });

    await initPayments(facade);

    expect(sdk.getPayments).toHaveBeenCalledWith({ signed: true });
    expect(facade.getPaymentsCatalogStatus()).toBe("ready");
    expect(facade.hasCatalogProduct("citizenship")).toBe(true);
    expect(facade.getCatalogProduct("citizenship")).toEqual(
      CITIZENSHIP_PRODUCT,
    );
    expect(facade.hasCatalogProduct("unknown")).toBe(false);
  });

  it("is 'failed' when the catalog fetch throws, and helpers stay inert", async () => {
    const sdk = {
      getPayments: jest.fn().mockResolvedValue({
        getCatalog: jest.fn().mockRejectedValue(new Error("catalog down")),
      }),
    };
    const facade = makePaymentsFacade({
      yaGamesAvailable: true,
      yandexGamesSDK: sdk,
    });

    await initPayments(facade);

    expect(facade.getPaymentsCatalogStatus()).toBe("failed");
    expect(facade.hasCatalogProduct("citizenship")).toBe(false);
    expect(facade.getCatalogProduct("citizenship")).toBeNull();
  });

  it("is 'failed' when getPayments itself rejects", async () => {
    const sdk = {
      getPayments: jest.fn().mockRejectedValue(new Error("no payments")),
    };
    const facade = makePaymentsFacade({
      yaGamesAvailable: true,
      yandexGamesSDK: sdk,
    });

    await initPayments(facade);
    expect(facade.getPaymentsCatalogStatus()).toBe("failed");
  });

  it("stays 'idle' on a degraded Yandex boot (no SDK yet) and recovers when the SDK arrives", async () => {
    const facade = makePaymentsFacade({ yaGamesAvailable: true });

    await initPayments(facade);
    expect(facade.getPaymentsCatalogStatus()).toBe("idle");

    // Late-SDK recovery path: yandexSdkInit assigns the SDK, then re-calls
    // initPayments — the un-memoized first attempt lets this one fetch for real.
    (facade as unknown as { yandexGamesSDK: unknown }).yandexGamesSDK = {
      getPayments: jest.fn().mockResolvedValue({
        getCatalog: jest.fn().mockResolvedValue([CITIZENSHIP_PRODUCT]),
      }),
    };
    await initPayments(facade);
    expect(facade.getPaymentsCatalogStatus()).toBe("ready");
    expect(facade.hasCatalogProduct("citizenship")).toBe(true);
  });

  it("purchaseCatalogItem passes id + developerPayload and returns the signed result", async () => {
    const purchase = jest.fn().mockResolvedValue({ signature: "sig.payload" });
    const facade = makePaymentsFacade({
      yaGamesAvailable: true,
      yandexGamesSDK: {
        getPayments: jest.fn().mockResolvedValue({
          getCatalog: jest.fn().mockResolvedValue([CITIZENSHIP_PRODUCT]),
          purchase,
        }),
      },
    });
    await initPayments(facade);

    await expect(
      facade.purchaseCatalogItem("citizenship", "intent-uuid"),
    ).resolves.toEqual({ signature: "sig.payload" });
    expect(purchase).toHaveBeenCalledWith({
      id: "citizenship",
      developerPayload: "intent-uuid",
    });
  });

  it("getSignedPurchases: signature when pending purchases exist, null when the list is verifiably empty or the call fails", async () => {
    const pending = Object.assign([{ productID: "citizenship" }], {
      signature: "sig.list",
    });
    const getPurchases = jest.fn().mockResolvedValue(pending);
    const facade = makePaymentsFacade({
      yaGamesAvailable: true,
      yandexGamesSDK: {
        getPayments: jest.fn().mockResolvedValue({
          getCatalog: jest.fn().mockResolvedValue([]),
          getPurchases,
        }),
      },
    });
    await initPayments(facade);

    await expect(facade.getSignedPurchases()).resolves.toEqual({
      signature: "sig.list",
    });

    getPurchases.mockResolvedValue(Object.assign([], { signature: "sig.e" }));
    await expect(facade.getSignedPurchases()).resolves.toBeNull();

    getPurchases.mockRejectedValue(new Error("sdk error"));
    await expect(facade.getSignedPurchases()).resolves.toBeNull();
  });

  // Task 0495: "nothing pending" kept apart from "could not tell".
  it("getSignedPurchasesResult: signed, none, and failed for every unknown", async () => {
    const getPurchases = jest.fn();
    const facade = makePaymentsFacade({
      yaGamesAvailable: true,
      yandexGamesSDK: {
        getPayments: jest.fn().mockResolvedValue({
          getCatalog: jest.fn().mockResolvedValue([]),
          getPurchases,
        }),
      },
    });
    await expect(facade.getSignedPurchasesResult()).resolves.toEqual({
      kind: "failed",
    });
    expect(getPurchases).not.toHaveBeenCalled();
    await initPayments(facade);

    getPurchases.mockResolvedValue(
      Object.assign([{ productID: "citizenship" }], { signature: "sig.list" }),
    );
    await expect(facade.getSignedPurchasesResult()).resolves.toEqual({
      kind: "signed",
      signature: "sig.list",
    });

    getPurchases.mockResolvedValue(Object.assign([], { signature: "sig.e" }));
    await expect(facade.getSignedPurchasesResult()).resolves.toEqual({
      kind: "none",
    });

    getPurchases.mockResolvedValue([{ productID: "citizenship" }]);
    await expect(facade.getSignedPurchasesResult()).resolves.toEqual({
      kind: "failed",
    });
    await expect(facade.getSignedPurchases()).resolves.toBeNull();

    getPurchases.mockRejectedValue(new Error("sdk error"));
    await expect(facade.getSignedPurchasesResult()).resolves.toEqual({
      kind: "failed",
    });
  });
});

describe("FlashistFacade.refreshPaymentsAfterLogin (task 0495)", () => {
  const NEW_PRODUCT = { ...CITIZENSHIP_PRODUCT, price: "149 YAN" };

  afterEach(() => {
    jest.useRealTimers();
  });

  async function readyFacade(getPayments: jest.Mock) {
    const bootPayments = {
      getCatalog: jest.fn().mockResolvedValue([CITIZENSHIP_PRODUCT]),
      purchase: jest.fn().mockResolvedValue({ signature: "boot" }),
    };
    getPayments.mockResolvedValueOnce(bootPayments);
    const facade = makePaymentsFacade({
      yaGamesAvailable: true,
      yandexGamesSDK: { getPayments },
    });
    await initPayments(facade);
    for (let i = 0; i < 10; i++) {
      await Promise.resolve();
    }
    return facade;
  }

  const initPromiseOf = (facade: FlashistFacade) =>
    (facade as unknown as { paymentsInitPromise?: Promise<void> })
      .paymentsInitPromise;

  it("swaps in the new payments object and catalog and resolves true; status stays ready, no reconcile scheduled", async () => {
    const getPayments = jest.fn();
    const facade = await readyFacade(getPayments);
    const scheduledBefore = (schedulePaymentsReconciliation as jest.Mock).mock
      .calls.length;
    expect(scheduledBefore).toBeGreaterThan(0);
    const initPromise = initPromiseOf(facade);
    getPayments.mockResolvedValueOnce({
      getCatalog: jest.fn().mockResolvedValue([NEW_PRODUCT]),
      purchase: jest.fn().mockResolvedValue({ signature: "new" }),
    });

    await expect(facade.refreshPaymentsAfterLogin(5_000)).resolves.toBe(true);
    for (let i = 0; i < 10; i++) {
      await Promise.resolve();
    }

    expect(getPayments).toHaveBeenLastCalledWith({ signed: true });
    expect(facade.getPaymentsCatalogStatus()).toBe("ready");
    expect(facade.getCatalogProduct("citizenship")?.price).toBe("149 YAN");
    await expect(
      facade.purchaseCatalogItem("citizenship", "intent"),
    ).resolves.toEqual({ signature: "new" });
    expect(
      (schedulePaymentsReconciliation as jest.Mock).mock.calls.length,
    ).toBe(scheduledBefore);
    expect(initPromiseOf(facade)).toBe(initPromise);
  });

  it("a failure resolves false and keeps the old object and 'ready' — never 'failed'", async () => {
    const getPayments = jest.fn();
    const facade = await readyFacade(getPayments);
    getPayments.mockRejectedValueOnce(new Error("sdk down"));

    await expect(facade.refreshPaymentsAfterLogin(5_000)).resolves.toBe(false);

    expect(facade.getPaymentsCatalogStatus()).toBe("ready");
    expect(facade.getCatalogProduct("citizenship")?.price).toBe("99 YAN");
    await expect(
      facade.purchaseCatalogItem("citizenship", "intent"),
    ).resolves.toEqual({ signature: "boot" });
  });

  it("a timeout resolves false, keeps the old object, and the late answer is thrown away", async () => {
    const getPayments = jest.fn();
    const facade = await readyFacade(getPayments);
    jest.useFakeTimers();
    let answer: (value: unknown) => void = () => {};
    getPayments.mockReturnValueOnce(
      new Promise((resolve) => {
        answer = resolve;
      }),
    );

    const refresh = facade.refreshPaymentsAfterLogin(5_000);
    await jest.advanceTimersByTimeAsync(5_000);
    await expect(refresh).resolves.toBe(false);
    answer({
      getCatalog: jest.fn().mockResolvedValue([NEW_PRODUCT]),
      purchase: jest.fn().mockResolvedValue({ signature: "late" }),
    });
    for (let i = 0; i < 10; i++) {
      await Promise.resolve();
    }

    expect(facade.getPaymentsCatalogStatus()).toBe("ready");
    expect(facade.getCatalogProduct("citizenship")?.price).toBe("99 YAN");
    await expect(
      facade.purchaseCatalogItem("citizenship", "intent"),
    ).resolves.toEqual({ signature: "boot" });
  });

  it("rejects a refresh started for A when the known account becomes B", async () => {
    const getPayments = jest.fn();
    const facade = await readyFacade(getPayments);
    const account = jest
      .spyOn(facade, "currentYandexAccountId")
      .mockReturnValue("A");
    expect(facade.getCatalogProduct("citizenship")).not.toBeNull();
    let answer!: (value: unknown) => void;
    getPayments.mockReturnValueOnce(
      new Promise((resolve) => {
        answer = resolve;
      }),
    );
    const refresh = facade.refreshPaymentsAfterLogin(5_000);
    account.mockReturnValue("B");
    answer({ getCatalog: async () => [NEW_PRODUCT] });
    await expect(refresh).resolves.toBe(false);
    expect(facade.getCatalogProduct("citizenship")).toBeNull();
    await expect(
      facade.purchaseCatalogItem("citizenship", "intent"),
    ).rejects.toThrow("payments_not_ready");
    await expect(facade.getSignedPurchasesResult()).resolves.toEqual({
      kind: "failed",
    });
  });

  it("does nothing and resolves false unless the catalog is ready and the SDK is present", async () => {
    const getPayments = jest.fn();
    const notReady = makePaymentsFacade({
      yaGamesAvailable: true,
      yandexGamesSDK: { getPayments },
    });
    await expect(notReady.refreshPaymentsAfterLogin(5_000)).resolves.toBe(
      false,
    );
    expect(getPayments).not.toHaveBeenCalled();

    const noSdk = makePaymentsFacade({ yaGamesAvailable: false });
    await expect(noSdk.refreshPaymentsAfterLogin(5_000)).resolves.toBe(false);
    expect(noSdk.getPaymentsCatalogStatus()).toBe("idle");
  });
});

describe("FlashistFacade.whenPaymentsCatalogSettled (task 0018)", () => {
  it("resolves immediately when the catalog already settled", async () => {
    const facade = makePaymentsFacade({ yaGamesAvailable: false });
    await initPayments(facade);

    await expect(facade.whenPaymentsCatalogSettled()).resolves.toBe(
      "unavailable",
    );
  });

  it("stays pending while 'idle' and wakes every waiter when the catalog settles late", async () => {
    // Degraded Yandex boot: no SDK yet, status stays 'idle'.
    const facade = makePaymentsFacade({ yaGamesAvailable: true });
    await initPayments(facade);
    expect(facade.getPaymentsCatalogStatus()).toBe("idle");

    let settled: string | null = null;
    const first = facade
      .whenPaymentsCatalogSettled()
      .then((status) => (settled = status));
    const second = facade.whenPaymentsCatalogSettled();
    // Still pending — the settle must come from the status transition.
    await Promise.resolve();
    expect(settled).toBeNull();

    // Late-SDK recovery lands the catalog for real.
    (facade as unknown as { yandexGamesSDK: unknown }).yandexGamesSDK = {
      getPayments: jest.fn().mockResolvedValue({
        getCatalog: jest.fn().mockResolvedValue([CITIZENSHIP_PRODUCT]),
      }),
    };
    await initPayments(facade);

    await expect(first).resolves.toBe("ready");
    await expect(second).resolves.toBe("ready");
  });

  it("resolves 'failed' waiters too — consumers must not wait forever on a broken catalog", async () => {
    const facade = makePaymentsFacade({ yaGamesAvailable: true });
    const pending = facade.whenPaymentsCatalogSettled();

    (facade as unknown as { yandexGamesSDK: unknown }).yandexGamesSDK = {
      getPayments: jest.fn().mockRejectedValue(new Error("no payments")),
    };
    await initPayments(facade);

    await expect(pending).resolves.toBe("failed");
  });
});

// Task 0236 — the citizenship kill switch's own helper. Every other suite mocks
// the facade module wholesale, so this is the only place the real composition,
// the real sync-snapshot field default, and the real re-prime are exercised.
describe("FlashistFacade citizenship kill switch (task 0236)", () => {
  /** Bare-prototype facade; class fields are NOT initialized (see makeFacade). */
  function makeCitizenshipFacade(
    overrides: Record<string, unknown> = {},
  ): FlashistFacade {
    return Object.assign(Object.create(FlashistFacade.prototype), {
      yandexInitPromise: Promise.resolve(),
      ...overrides,
    }) as FlashistFacade;
  }

  const prime = (facade: FlashistFacade): void =>
    (
      facade as unknown as { primeCitizenshipSurfacesSnapshot(): void }
    ).primeCitizenshipSurfacesSnapshot();

  const launchFlag = flashistConstants.features;
  let originalLaunchFlag: boolean;

  beforeEach(() => {
    originalLaunchFlag = launchFlag.CITIZENSHIP_CARD_ENABLED;
  });

  afterEach(() => {
    // The constant is module-global and shared with every other suite.
    launchFlag.CITIZENSHIP_CARD_ENABLED = originalLaunchFlag;
  });

  describe("layer 1 is absolute (owner ruling 2026-08-21)", () => {
    it("short-circuits WITHOUT reading the remote flag when the launch flag is off", async () => {
      launchFlag.CITIZENSHIP_CARD_ENABLED = false;
      const isCitizenshipUiEnabled = jest.fn().mockResolvedValue(true);
      const facade = makeCitizenshipFacade({ isCitizenshipUiEnabled });

      await expect(facade.isCitizenshipSurfacesEnabled()).resolves.toBe(false);
      // The absoluteness guarantee is that the remote read never HAPPENS —
      // not merely that the result is false. This is what keeps layer 1 ahead
      // of checkExperimentFlag()'s GAME_ENV === "dev" bypass.
      expect(isCitizenshipUiEnabled).not.toHaveBeenCalled();
    });

    it("reads the remote flag only once the launch flag is on", async () => {
      launchFlag.CITIZENSHIP_CARD_ENABLED = true;
      const isCitizenshipUiEnabled = jest.fn().mockResolvedValue(false);
      const facade = makeCitizenshipFacade({ isCitizenshipUiEnabled });

      await expect(facade.isCitizenshipSurfacesEnabled()).resolves.toBe(false);
      expect(isCitizenshipUiEnabled).toHaveBeenCalledTimes(1);
    });

    it("is enabled only when BOTH layers say yes", async () => {
      launchFlag.CITIZENSHIP_CARD_ENABLED = true;
      const facade = makeCitizenshipFacade({
        isCitizenshipUiEnabled: jest.fn().mockResolvedValue(true),
      });

      await expect(facade.isCitizenshipSurfacesEnabled()).resolves.toBe(true);
    });
  });

  describe("the sync snapshot", () => {
    it("is false BEFORE priming — the real field default, fail-closed", () => {
      launchFlag.CITIZENSHIP_CARD_ENABLED = true;
      const facade = makeCitizenshipFacade({
        isCitizenshipUiEnabled: jest.fn().mockResolvedValue(true),
      });

      // Not mocked: this is the actual getter reading the actual field.
      expect(facade.isCitizenshipSurfacesEnabledSync()).toBe(false);
    });

    it("is true after priming resolves", async () => {
      launchFlag.CITIZENSHIP_CARD_ENABLED = true;
      const facade = makeCitizenshipFacade({
        isCitizenshipUiEnabled: jest.fn().mockResolvedValue(true),
      });

      prime(facade);
      await Promise.resolve();
      await Promise.resolve();

      expect(facade.isCitizenshipSurfacesEnabledSync()).toBe(true);
    });

    it("stays false when the remote flag is off", async () => {
      launchFlag.CITIZENSHIP_CARD_ENABLED = true;
      const facade = makeCitizenshipFacade({
        isCitizenshipUiEnabled: jest.fn().mockResolvedValue(false),
      });

      prime(facade);
      await Promise.resolve();
      await Promise.resolve();

      expect(facade.isCitizenshipSurfacesEnabledSync()).toBe(false);
    });
  });

  // R1: a degraded boot primes against no-SDK flags (false); when the SDK
  // recovers, the async helper flips to true, so the snapshot MUST be re-primed
  // or the badge stays hidden for the whole session while the inbox opens.
  describe("late-SDK recovery re-primes the snapshot (review R1)", () => {
    it("refreshes a stale false once the real flags arrive", async () => {
      launchFlag.CITIZENSHIP_CARD_ENABLED = true;
      // Degraded boot: no SDK, so the remote read reports false.
      const isCitizenshipUiEnabled = jest.fn().mockResolvedValue(false);
      const facade = makeCitizenshipFacade({ isCitizenshipUiEnabled });

      prime(facade);
      await Promise.resolve();
      await Promise.resolve();
      expect(facade.isCitizenshipSurfacesEnabledSync()).toBe(false);

      // SDK recovers; the real flags now say enabled.
      isCitizenshipUiEnabled.mockResolvedValue(true);
      prime(facade);
      await Promise.resolve();
      await Promise.resolve();

      expect(facade.isCitizenshipSurfacesEnabledSync()).toBe(true);
    });

    it("is actually called from the late-SDK recovery site", async () => {
      const primeSpy = jest.fn();
      const facade = makeCitizenshipFacade({
        yaGamesAvailable: false,
        // Stub the sibling recoveries so this test only asserts the wiring.
        initExperimentFlags: jest.fn().mockResolvedValue(undefined),
        initPayments: jest.fn().mockResolvedValue(undefined),
        yandexGamesReadyCallback: jest.fn(),
        primeCitizenshipSurfacesSnapshot: primeSpy,
      });
      (
        window as unknown as { flashist_sdkScriptReadyPromise: Promise<void> }
      ).flashist_sdkScriptReadyPromise = Promise.resolve();
      (window as unknown as { YaGames: unknown }).YaGames = {
        init: jest.fn().mockResolvedValue({ getFlags: jest.fn() }),
      };

      try {
        await (
          facade as unknown as { yandexSdkInit(): Promise<void> }
        ).yandexSdkInit();
        // The guarantee: the snapshot is re-primed alongside the four sibling
        // recoveries at that site, not left behind by them.
        expect(primeSpy).toHaveBeenCalled();
      } finally {
        delete (window as unknown as { YaGames?: unknown }).YaGames;
      }
    });
  });
});

// Tasks 0302/0354: the private_lobbies_all everyone-flag and the tester marker.
describe("FlashistFacade private_lobbies_all flag + tester marker (tasks 0302/0354)", () => {
  const TESTER_KEY = "geoconflict_tester";

  function makeFlagsFacade(getFlags: jest.Mock): FlashistFacade {
    return Object.assign(Object.create(FlashistFacade.prototype), {
      yandexInitPromise: Promise.resolve(),
      yandexGamesSDK: { getFlags },
      hasLoggedExperimentEvents: true,
    }) as FlashistFacade;
  }

  const fetchFlags = (facade: FlashistFacade): Promise<void> =>
    (
      facade as unknown as { fetchExperimentFlags(): Promise<void> }
    ).fetchExperimentFlags();

  let originalGameEnv: string | undefined;

  beforeEach(() => {
    localStorage.clear();
    originalGameEnv = process.env.GAME_ENV;
    delete process.env.GAME_ENV;
  });

  afterEach(() => {
    localStorage.clear();
    jest.restoreAllMocks();
    if (originalGameEnv === undefined) {
      delete process.env.GAME_ENV;
    } else {
      process.env.GAME_ENV = originalGameEnv;
    }
  });

  it("calls getFlags() with NO parameters when the marker is not set", async () => {
    const getFlags = jest.fn().mockResolvedValue({});
    await fetchFlags(makeFlagsFacade(getFlags));

    expect(getFlags).toHaveBeenCalledTimes(1);
    expect(getFlags.mock.calls[0]).toEqual([]);
  });

  it("calls getFlags() with NO parameters for any other marker value", async () => {
    localStorage.setItem(TESTER_KEY, "true");
    const getFlags = jest.fn().mockResolvedValue({});
    await fetchFlags(makeFlagsFacade(getFlags));

    expect(getFlags.mock.calls[0]).toEqual([]);
  });

  it('sends clientFeatures tester=1 only when the marker is "1"', async () => {
    localStorage.setItem(TESTER_KEY, "1");
    const getFlags = jest.fn().mockResolvedValue({});
    await fetchFlags(makeFlagsFacade(getFlags));

    expect(getFlags).toHaveBeenCalledWith({
      clientFeatures: [{ name: "tester", value: "1" }],
    });
  });

  it("a throwing localStorage does not break the flag fetch", async () => {
    jest.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("SecurityError");
    });
    const getFlags = jest
      .fn()
      .mockResolvedValue({ private_lobbies: "enabled" });
    const facade = makeFlagsFacade(getFlags);

    await fetchFlags(facade);

    expect(getFlags.mock.calls[0]).toEqual([]);
    expect(
      (facade as unknown as { yandexExperimentFlags: unknown })
        .yandexExperimentFlags,
    ).toEqual({ private_lobbies: "enabled" });
  });

  function makeCheckFacade(flags: unknown): FlashistFacade {
    return Object.assign(Object.create(FlashistFacade.prototype), {
      yandexInitPromise: Promise.resolve(),
      yandexGamesSDK: {},
      yandexInitExperimentsPromise: Promise.resolve(),
      yandexExperimentFlags: flags,
      hasLoggedExperimentEvents: true,
    }) as FlashistFacade;
  }

  it.each([undefined, null, "disabled", "Enabled", "", true, 1, "enabled"])(
    "territory purchase flag %p is exact and has no dev bypass",
    (value) => {
      process.env.GAME_ENV = "dev";
      const facade = makeCheckFacade({ territory_patterns_purchase_ui: value });
      expect(facade.isTerritoryPatternsPurchaseUiEnabledSync()).toBe(
        value === "enabled",
      );
      expect(
        makeCheckFacade(undefined).isTerritoryPatternsPurchaseUiEnabledSync(),
      ).toBe(false);
    },
  );

  it.each([null, "true", "1"])(
    "the remote purchase cohort follows the official marker %p",
    async (marker) => {
      if (marker !== null) localStorage.setItem(TESTER_KEY, marker);
      const getFlags = jest.fn(
        async (options?: {
          clientFeatures: { name: string; value: string }[];
        }) => ({
          territory_patterns_purchase_ui: options?.clientFeatures.some(
            ({ name, value }) => name === "tester" && value === "1",
          )
            ? "enabled"
            : "disabled",
        }),
      );
      const facade = makeFlagsFacade(getFlags);
      await fetchFlags(facade);
      expect(facade.isTerritoryPatternsPurchaseUiEnabledSync()).toBe(
        marker === "1",
      );
    },
  );

  it("keeps purchase UI off after a failed SDK flag read even for a tester in dev", async () => {
    localStorage.setItem(TESTER_KEY, "1");
    process.env.GAME_ENV = "dev";
    const facade = makeFlagsFacade(
      jest.fn().mockRejectedValue(new Error("offline")),
    );
    await fetchFlags(facade);
    expect(facade.isTerritoryPatternsPurchaseUiEnabledSync()).toBe(false);
  });

  it("exposes prices only for eligible pattern offers; citizenship is independent", () => {
    const facade = makeCheckFacade({
      territory_patterns_purchase_ui: "enabled",
    });
    Object.assign(facade, {
      yaGamesAvailable: true,
      yandexSdkPlayerObject: {},
      citizenshipSurfacesSnapshot: true,
    });
    jest.spyOn(FlashistFacade, "instance", "get").mockReturnValue(facade);
    const catalog = jest
      .spyOn(facade, "getCatalogProduct")
      .mockImplementation((id) => ({
        ...CITIZENSHIP_PRODUCT,
        id,
        price: "499 YAN",
      }));
    expect(canShowPatternOffers()).toBe(true);
    for (const id of PAYMENT_PRODUCT_IDS) {
      expect(getProductCatalogPrice(id)).toBe("499 YAN");
    }
    const flag = jest.spyOn(facade, "isTerritoryPatternsPurchaseUiEnabledSync");
    flag.mockReturnValue(false);
    expect(canShowPatternOffers()).toBe(false);
    for (const id of PAYMENT_PRODUCT_IDS.filter((id) => id !== "citizenship")) {
      expect(getProductCatalogPrice(id)).toBeNull();
    }
    expect(getProductCatalogPrice("citizenship")).toBe("499 YAN");
    flag.mockReturnValue(true);
    const citizenship = jest
      .spyOn(facade, "isCitizenshipSurfacesEnabledSync")
      .mockReturnValue(false);
    expect(canShowPatternOffers()).toBe(false);
    citizenship.mockReturnValue(true);
    const degraded = jest
      .spyOn(facade, "isYandexDegraded")
      .mockReturnValue(true);
    expect(canShowPatternOffers()).toBe(false);
    degraded.mockReturnValue(false);
    facade.yaGamesAvailable = false;
    expect(canShowPatternOffers()).toBe(false);
    facade.yaGamesAvailable = true;
    jest.replaceProperty(
      PRODUCT_DEFINITIONS.territory_pattern_diagonal,
      "saleEnabled",
      false,
    );
    expect(getProductCatalogPrice("territory_pattern_diagonal")).toBeNull();
    expect(getProductCatalogPrice("territory_pattern_mountain_ridge")).toBe(
      "499 YAN",
    );
    catalog.mockReturnValue(null);
    expect(
      getProductCatalogPrice("territory_pattern_circuit_board"),
    ).toBeNull();
  });

  it('isTesterMarkerSet is true only when the marker is exactly "1"', () => {
    expect(isTesterMarkerSet()).toBe(false);
    localStorage.setItem(TESTER_KEY, "1");
    expect(isTesterMarkerSet()).toBe(true);
    localStorage.setItem(TESTER_KEY, "true");
    expect(isTesterMarkerSet()).toBe(false);
    localStorage.setItem(TESTER_KEY, "0");
    expect(isTesterMarkerSet()).toBe(false);
  });

  it("isTesterMarkerSet is false (never throws) when localStorage throws", () => {
    jest.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("SecurityError");
    });

    expect(isTesterMarkerSet()).toBe(false);
  });

  it("isPrivateLobbiesForEveryoneEnabled is true only for exactly private_lobbies_all=enabled", async () => {
    await expect(
      makeCheckFacade({
        private_lobbies_all: "enabled",
      }).isPrivateLobbiesForEveryoneEnabled(),
    ).resolves.toBe(true);
    for (const value of ["", "disabled", "Enabled"]) {
      await expect(
        makeCheckFacade({
          private_lobbies_all: value,
        }).isPrivateLobbiesForEveryoneEnabled(),
      ).resolves.toBe(false);
    }
    // Missing, or a different flag being on, never turns this one on.
    await expect(
      makeCheckFacade({}).isPrivateLobbiesForEveryoneEnabled(),
    ).resolves.toBe(false);
    await expect(
      makeCheckFacade({
        citizenship_ui: "enabled",
      }).isPrivateLobbiesForEveryoneEnabled(),
    ).resolves.toBe(false);
  });

  it("the old private_lobbies flag no longer counts (a leftover console value shows nothing)", async () => {
    await expect(
      makeCheckFacade({
        private_lobbies: "enabled",
      }).isPrivateLobbiesForEveryoneEnabled(),
    ).resolves.toBe(false);
  });

  it("isPrivateLobbiesForEveryoneEnabled is false when the flags are missing (degraded boot / non-Yandex page)", async () => {
    await expect(
      makeCheckFacade(undefined).isPrivateLobbiesForEveryoneEnabled(),
    ).resolves.toBe(false);
  });

  it("logLockedFeatureTapEvent sends LockedFeature:Tap:{featureId}", () => {
    const log = jest.spyOn(console, "log").mockImplementation(() => {});
    const facade = Object.create(FlashistFacade.prototype) as FlashistFacade;

    facade.logLockedFeatureTapEvent(
      flashistConstants.lockedFeatureIds.privateLobby,
    );

    // Outside prod the event goes to the console instead of GameAnalytics.
    expect(log).toHaveBeenCalledWith(
      expect.any(String),
      "LockedFeature:Tap:PrivateLobby",
      expect.any(String),
      undefined,
    );
  });
});

// Task 0301: the citizenship explainer funnel's event strings.
describe("FlashistFacade citizenship explainer events (task 0301)", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  const sources = flashistConstants.citizenshipExplainerSources;

  it.each([
    [sources.cardLink, "Citizenship:Explainer:Opened:CardLink"],
    [sources.instructions, "Citizenship:Explainer:Opened:Instructions"],
    [
      sources.lockedFeature +
        ":" +
        flashistConstants.lockedFeatureIds.privateLobby,
      "Citizenship:Explainer:Opened:LockedFeature:PrivateLobby",
    ],
  ])("logCitizenshipExplainerOpenedEvent(%s) sends %s", (suffix, expected) => {
    const log = jest.spyOn(console, "log").mockImplementation(() => {});
    const facade = Object.create(FlashistFacade.prototype) as FlashistFacade;

    facade.logCitizenshipExplainerOpenedEvent(suffix);

    // Outside prod the event goes to the console instead of GameAnalytics.
    expect(log).toHaveBeenCalledWith(
      expect.any(String),
      expected,
      expect.any(String),
      undefined,
    );
  });

  it.each([
    [
      flashistConstants.uiElementIds.purchaseCitizenshipExplainer,
      "UI:Tap:PurchaseCitizenshipExplainer",
    ],
    [
      flashistConstants.uiElementIds.citizenshipLoginExplainer,
      "UI:Tap:CitizenshipLoginExplainer",
    ],
  ])("logUiTapEvent(%s) sends %s", (elementId, expected) => {
    const log = jest.spyOn(console, "log").mockImplementation(() => {});
    const facade = Object.create(FlashistFacade.prototype) as FlashistFacade;

    facade.logUiTapEvent(elementId);

    expect(log).toHaveBeenCalledWith(
      expect.any(String),
      expected,
      expect.any(String),
      undefined,
    );
  });

  it("every explainer event has at most five colon parts (GameAnalytics limit)", () => {
    const longest =
      flashistConstants.analyticEvents.CITIZENSHIP_EXPLAINER_OPENED_FIRST_PART +
      sources.lockedFeature +
      ":" +
      flashistConstants.lockedFeatureIds.privateLobby;
    expect(longest.split(":")).toHaveLength(5);
  });
});

// Task 0329: the late-recovery signal the citizenship card re-checks its gate
// on. Drives the real yandexSdkInit() recovery branch on a bare facade.
describe("FlashistFacade.whenPlatformRecoveredLate (task 0329)", () => {
  type Deferred<T> = { promise: Promise<T>; resolve: (value: T) => void };
  function deferred<T>(): Deferred<T> {
    let resolve: (value: T) => void = () => {};
    const promise = new Promise<T>((r) => {
      resolve = r;
    });
    return { promise, resolve };
  }

  const guest = { isAuthorized: () => false };

  function makeRecoveryFacade(options: {
    /** Set only once stage 2 of platform init has run (degraded boot). */
    playerInitResultPromise?: Promise<void>;
    getFlags: jest.Mock;
    getPlayer: jest.Mock;
  }): FlashistFacade {
    (
      window as unknown as { flashist_sdkScriptReadyPromise: Promise<void> }
    ).flashist_sdkScriptReadyPromise = Promise.resolve();
    (window as unknown as { YaGames: unknown }).YaGames = {
      init: jest.fn().mockResolvedValue({
        getFlags: options.getFlags,
        getPlayer: options.getPlayer,
      }),
    };
    return Object.assign(Object.create(FlashistFacade.prototype), {
      yaGamesAvailable: false,
      yandexInitPromise: Promise.resolve(),
      yandexSdkInitPlayerPromise: Promise.resolve(),
      playerInitResultPromise: options.playerInitResultPromise,
      // Cohort events already logged: keeps analytics out of this test.
      hasLoggedExperimentEvents: true,
      // Sibling recoveries at the same site, stubbed: this suite is the signal.
      initPayments: jest.fn().mockResolvedValue(undefined),
      yandexGamesReadyCallback: jest.fn(),
      primeCitizenshipSurfacesSnapshot: jest.fn(),
    }) as FlashistFacade;
  }

  const runSdkInit = (facade: FlashistFacade): Promise<void> =>
    (facade as unknown as { yandexSdkInit(): Promise<void> }).yandexSdkInit();

  /** Spy on a promise without blocking on it. */
  function track(promise: Promise<void>): { settled: () => boolean } {
    let settled = false;
    void promise.then(() => {
      settled = true;
    });
    return { settled: () => settled };
  }

  // Flush chained promise callbacks under fake timers.
  const flush = () => jest.advanceTimersByTimeAsync(0);

  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
    delete (window as unknown as { YaGames?: unknown }).YaGames;
  });

  it("resolves on a late recovery, for a waiter added before and one added after", async () => {
    const getFlags = jest.fn().mockResolvedValue({ citizenship_ui: "enabled" });
    const getPlayer = jest.fn().mockResolvedValue(guest);
    const facade = makeRecoveryFacade({
      playerInitResultPromise: Promise.resolve(),
      getFlags,
      getPlayer,
    });
    const early = track(facade.whenPlatformRecoveredLate());

    await runSdkInit(facade);
    await flush();

    expect(early.settled()).toBe(true);
    const late = track(facade.whenPlatformRecoveredLate());
    await flush();
    expect(late.settled()).toBe(true);
    expect(getPlayer).toHaveBeenCalledTimes(1);
  });

  it("never resolves on the normal path (stage 2 had not run yet)", async () => {
    const facade = makeRecoveryFacade({
      playerInitResultPromise: undefined,
      getFlags: jest.fn().mockResolvedValue({ citizenship_ui: "enabled" }),
      getPlayer: jest.fn().mockResolvedValue(guest),
    });
    const waiter = track(facade.whenPlatformRecoveredLate());

    await runSdkInit(facade);
    await jest.advanceTimersByTimeAsync(10_000);

    expect(waiter.settled()).toBe(false);
  });

  it("never resolves when the flag fetch fails", async () => {
    const facade = makeRecoveryFacade({
      playerInitResultPromise: Promise.resolve(),
      getFlags: jest.fn().mockRejectedValue(new Error("no flags")),
      getPlayer: jest.fn().mockResolvedValue(guest),
    });
    jest.spyOn(console, "log").mockImplementation(() => {});
    const waiter = track(facade.whenPlatformRecoveredLate());

    await runSdkInit(facade);
    await jest.advanceTimersByTimeAsync(10_000);

    expect(waiter.settled()).toBe(false);
    jest.restoreAllMocks();
  });

  it("waits for the player recovery before resolving", async () => {
    const player = deferred<unknown>();
    const facade = makeRecoveryFacade({
      playerInitResultPromise: Promise.resolve(),
      getFlags: jest.fn().mockResolvedValue({ citizenship_ui: "enabled" }),
      getPlayer: jest.fn().mockReturnValue(player.promise),
    });
    const waiter = track(facade.whenPlatformRecoveredLate());

    await runSdkInit(facade);
    await flush();
    expect(waiter.settled()).toBe(false);

    player.resolve(guest);
    await flush();
    expect(waiter.settled()).toBe(true);
  });

  it("stops waiting for a hung getPlayer() at the 5 s shared deadline", async () => {
    const facade = makeRecoveryFacade({
      playerInitResultPromise: Promise.resolve(),
      getFlags: jest.fn().mockResolvedValue({ citizenship_ui: "enabled" }),
      getPlayer: jest.fn().mockReturnValue(new Promise(() => {})),
    });
    const waiter = track(facade.whenPlatformRecoveredLate());

    await runSdkInit(facade);
    await jest.advanceTimersByTimeAsync(4_999);
    expect(waiter.settled()).toBe(false);

    await jest.advanceTimersByTimeAsync(1);
    expect(waiter.settled()).toBe(true);
  });

  it("calls getFlags() exactly once across the recovery branch", async () => {
    const getFlags = jest.fn().mockResolvedValue({ citizenship_ui: "enabled" });
    const facade = makeRecoveryFacade({
      playerInitResultPromise: Promise.resolve(),
      getFlags,
      getPlayer: jest.fn().mockResolvedValue(guest),
    });
    const waiter = track(facade.whenPlatformRecoveredLate());

    await runSdkInit(facade);
    await flush();

    expect(waiter.settled()).toBe(true);
    expect(getFlags).toHaveBeenCalledTimes(1);
  });
});

// Task 0397 (0278 folded in): the "Yandex player logged in only after the
// boot said no" signal. The citizenship card re-reads on it, so a card already
// showing is not left on a guest card.
describe("FlashistFacade.whenYandexAuthorizedLate (task 0397)", () => {
  type Deferred<T> = { promise: Promise<T>; resolve: (value: T) => void };
  function deferred<T>(): Deferred<T> {
    let resolve: (value: T) => void = () => {};
    const promise = new Promise<T>((r) => {
      resolve = r;
    });
    return { promise, resolve };
  }

  const guest = { isAuthorized: () => false };
  const loggedIn = { isAuthorized: () => true };

  type Internals = {
    runPlatformInit(): Promise<void>;
    yandexSdkInit(): Promise<void>;
    markYandexAuthorizedLate(): void;
    yandexSdkPlayerObject?: unknown;
  };
  type TestFacade = Omit<FlashistFacade, keyof Internals> & Internals;

  /** Spy on a promise without blocking on it. */
  function track(promise: Promise<void>): { settled: () => boolean } {
    let settled = false;
    void promise.then(() => {
      settled = true;
    });
    return { settled: () => settled };
  }

  /**
   * Stage 2 of platform init on a bare facade: the boot initPlayer() resolves
   * (or rejects) when the test says, with the player the test names.
   */
  function bootFacade(): {
    facade: TestFacade;
    finishPlayer: (player: unknown) => void;
    failPlayer: () => void;
  } {
    const player = deferred<unknown>();
    let failed = false;
    let fail: () => void = () => {};
    const facade = Object.assign(Object.create(FlashistFacade.prototype), {
      yaGamesAvailable: true,
      yandexGamesSDK: {
        getPlayer: jest.fn().mockResolvedValue(loggedIn),
        auth: { openAuthDialog: jest.fn().mockResolvedValue(undefined) },
      },
      yandexInitPromise: Promise.resolve(),
      yandexInitPromiseResolve: jest.fn(),
      yandexSdkInitPlayerPromise: Promise.resolve(),
      yandexSdkInitPlayerPromiseResolve: jest.fn(),
      yandexSdkInit: jest.fn().mockResolvedValue(undefined),
      waitForSdkLoader: jest.fn().mockResolvedValue(undefined),
      loadExperimentFlags: jest.fn().mockResolvedValue(undefined),
      initPayments: jest.fn().mockResolvedValue(undefined),
      logExperimentEvents: jest.fn(),
      primeCitizenshipSurfacesSnapshot: jest.fn(),
      logYandexLoginStatusEvent: jest.fn(),
      scheduleYandexLoginStatusEvent: jest.fn(),
      getLanguageCode: jest.fn().mockResolvedValue("ru"),
      getCurPlayerName: jest.fn().mockResolvedValue(undefined),
    }) as TestFacade;
    (facade as unknown as { initPlayer: () => Promise<void> }).initPlayer =
      () =>
        new Promise<void>((resolve, reject) => {
          fail = () => {
            failed = true;
            reject(new Error("getPlayer failed"));
          };
          void player.promise.then((value) => {
            if (failed) return;
            facade.yandexSdkPlayerObject = value;
            resolve();
          });
        });
    return {
      facade,
      finishPlayer: (value) => player.resolve(value),
      failPlayer: () => fail(),
    };
  }

  const flush = () => jest.advanceTimersByTimeAsync(0);

  beforeEach(() => {
    jest.useFakeTimers();
    jest.spyOn(console, "warn").mockImplementation(() => {});
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
    delete (window as unknown as { YaGames?: unknown }).YaGames;
  });

  describe("case (a): the boot getPlayer() lands after the deadline", () => {
    it("fires once when that late player is logged in", async () => {
      const { facade, finishPlayer } = bootFacade();
      const waiter = track(facade.whenYandexAuthorizedLate());

      const run = facade.runPlatformInit();
      await jest.advanceTimersByTimeAsync(5000);
      await run;
      expect(waiter.settled()).toBe(false);

      finishPlayer(loggedIn);
      await flush();

      expect(waiter.settled()).toBe(true);
    });

    it("a waiter added after the fire resolves at once", async () => {
      const { facade, finishPlayer } = bootFacade();
      const run = facade.runPlatformInit();
      await jest.advanceTimersByTimeAsync(5000);
      await run;
      finishPlayer(loggedIn);
      await flush();

      const late = track(facade.whenYandexAuthorizedLate());
      await flush();

      expect(late.settled()).toBe(true);
    });

    it("does not fire when the late player is a real guest", async () => {
      const { facade, finishPlayer } = bootFacade();
      const waiter = track(facade.whenYandexAuthorizedLate());
      const run = facade.runPlatformInit();
      await jest.advanceTimersByTimeAsync(5000);
      await run;

      finishPlayer(guest);
      await jest.advanceTimersByTimeAsync(10_000);

      expect(waiter.settled()).toBe(false);
    });

    it("does not fire, and never throws, when the boot getPlayer() rejects", async () => {
      const { facade, failPlayer } = bootFacade();
      const waiter = track(facade.whenYandexAuthorizedLate());
      const run = facade.runPlatformInit();
      await jest.advanceTimersByTimeAsync(5000);
      await run;

      failPlayer();
      await jest.advanceTimersByTimeAsync(10_000);

      expect(waiter.settled()).toBe(false);
    });
  });

  describe("never on a healthy boot", () => {
    it.each([
      ["a logged-in player in time", loggedIn],
      ["a real guest in time", guest],
    ])("%s: never fires", async (_label, player) => {
      const { facade, finishPlayer } = bootFacade();
      const waiter = track(facade.whenYandexAuthorizedLate());
      finishPlayer(player);

      await facade.runPlatformInit();
      await jest.advanceTimersByTimeAsync(10_000);

      expect(waiter.settled()).toBe(false);
    });

    it("a guest's own login from the auth dialog fires nothing (0273's restart path)", async () => {
      const { facade, finishPlayer } = bootFacade();
      const waiter = track(facade.whenYandexAuthorizedLate());
      finishPlayer(guest);
      await facade.runPlatformInit();

      await expect(facade.openYandexAuthDialog()).resolves.toBe(true);
      await jest.advanceTimersByTimeAsync(10_000);

      expect(waiter.settled()).toBe(false);
    });
  });

  describe("case (b): the late-SDK player recovery", () => {
    function makeRecoveryFacade(options: {
      getPlayer: jest.Mock;
      wasYandexAuthorizedAtBoot?: boolean;
    }): TestFacade {
      (
        window as unknown as { flashist_sdkScriptReadyPromise: Promise<void> }
      ).flashist_sdkScriptReadyPromise = Promise.resolve();
      (window as unknown as { YaGames: unknown }).YaGames = {
        init: jest.fn().mockResolvedValue({
          getFlags: jest.fn().mockResolvedValue({ citizenship_ui: "enabled" }),
          getPlayer: options.getPlayer,
        }),
      };
      return Object.assign(Object.create(FlashistFacade.prototype), {
        yaGamesAvailable: false,
        yandexInitPromise: Promise.resolve(),
        yandexSdkInitPlayerPromise: Promise.resolve(),
        // Stage 2 ran with no SDK: a degraded boot whose answer was "no".
        playerInitResultPromise: Promise.resolve(),
        wasYandexAuthorizedAtBoot: options.wasYandexAuthorizedAtBoot,
        hasLoggedExperimentEvents: true,
        initPayments: jest.fn().mockResolvedValue(undefined),
        yandexGamesReadyCallback: jest.fn(),
        primeCitizenshipSurfacesSnapshot: jest.fn(),
      }) as TestFacade;
    }

    it("fires once when the recovered player is logged in", async () => {
      const facade = makeRecoveryFacade({
        getPlayer: jest.fn().mockResolvedValue(loggedIn),
        wasYandexAuthorizedAtBoot: false,
      });
      const waiter = track(facade.whenYandexAuthorizedLate());

      await facade.yandexSdkInit();
      await flush();

      expect(waiter.settled()).toBe(true);
    });

    it("does not fire when the recovered player is a guest", async () => {
      const facade = makeRecoveryFacade({
        getPlayer: jest.fn().mockResolvedValue(guest),
        wasYandexAuthorizedAtBoot: false,
      });
      const waiter = track(facade.whenYandexAuthorizedLate());

      await facade.yandexSdkInit();
      await jest.advanceTimersByTimeAsync(10_000);

      expect(waiter.settled()).toBe(false);
    });

    it("does not fire before the boot recorded its answer", async () => {
      const facade = makeRecoveryFacade({
        getPlayer: jest.fn().mockResolvedValue(loggedIn),
        wasYandexAuthorizedAtBoot: undefined,
      });
      const waiter = track(facade.whenYandexAuthorizedLate());

      await facade.yandexSdkInit();
      await jest.advanceTimersByTimeAsync(10_000);

      expect(waiter.settled()).toBe(false);
    });
  });

  it("fires at most once per page", async () => {
    const { facade, finishPlayer } = bootFacade();
    const run = facade.runPlatformInit();
    await jest.advanceTimersByTimeAsync(5000);
    await run;
    finishPlayer(loggedIn);
    await flush();
    const resolversAfterFire = (
      facade as unknown as { yandexAuthorizedLateResolvers?: unknown[] }
    ).yandexAuthorizedLateResolvers;
    expect(resolversAfterFire).toEqual([]);

    // A second waiter, then a second mark: the waiter is answered from the
    // latch, and the mark wakes nothing (no second fire).
    const second = jest.fn();
    void facade.whenYandexAuthorizedLate().then(second);
    facade.markYandexAuthorizedLate();
    await flush();

    expect(second).toHaveBeenCalledTimes(1);
    expect(
      (facade as unknown as { yandexAuthorizedLateResolvers?: unknown[] })
        .yandexAuthorizedLateResolvers,
    ).toEqual([]);
  });
});

// Task 0380: the copy wrapper. The Yandex SDK clipboard is tried first and
// called synchronously (it only works inside the user's click); the browser
// clipboard is the fallback; a double failure resolves false and never throws.
describe("FlashistFacade.copyText (task 0380)", () => {
  let nativeWriteText: jest.Mock;

  function setNativeClipboard(writeText: jest.Mock | undefined): void {
    Object.defineProperty(navigator, "clipboard", {
      value: writeText ? { writeText } : undefined,
      configurable: true,
    });
  }

  beforeEach(() => {
    jest.spyOn(console, "log").mockImplementation(() => {});
    jest.spyOn(console, "warn").mockImplementation(() => {});
    jest.spyOn(console, "error").mockImplementation(() => {});
    nativeWriteText = jest.fn().mockResolvedValue(undefined);
    setNativeClipboard(nativeWriteText);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("calls the SDK clipboard first, synchronously, and not the native one when it succeeds", async () => {
    const sdkWriteText = jest.fn().mockResolvedValue(undefined);
    const facade = makeFacade({
      yaGamesAvailable: true,
      yandexGamesSDK: { clipboard: { writeText: sdkWriteText } },
    });

    const result = facade.copyText("AbC12345");
    // Before any await: the SDK call happened inside the "click".
    expect(sdkWriteText).toHaveBeenCalledWith("AbC12345");

    await expect(result).resolves.toBe(true);
    expect(nativeWriteText).not.toHaveBeenCalled();
  });

  it("accepts an SDK writeText that returns nothing", async () => {
    const sdkWriteText = jest.fn().mockReturnValue(undefined);
    const facade = makeFacade({
      yaGamesAvailable: true,
      yandexGamesSDK: { clipboard: { writeText: sdkWriteText } },
    });

    await expect(facade.copyText("AbC12345")).resolves.toBe(true);
    expect(nativeWriteText).not.toHaveBeenCalled();
  });

  it("falls back to the native clipboard when the SDK rejects", async () => {
    const sdkWriteText = jest
      .fn()
      .mockRejectedValue(new Error("Document is not focused"));
    const facade = makeFacade({
      yaGamesAvailable: true,
      yandexGamesSDK: { clipboard: { writeText: sdkWriteText } },
    });

    await expect(facade.copyText("AbC12345")).resolves.toBe(true);
    expect(sdkWriteText).toHaveBeenCalledTimes(1);
    expect(nativeWriteText).toHaveBeenCalledWith("AbC12345");
  });

  it("falls back to the native clipboard when the SDK throws synchronously", async () => {
    const sdkWriteText = jest.fn(() => {
      throw new Error("boom");
    });
    const facade = makeFacade({
      yaGamesAvailable: true,
      yandexGamesSDK: { clipboard: { writeText: sdkWriteText } },
    });

    await expect(facade.copyText("AbC12345")).resolves.toBe(true);
    expect(nativeWriteText).toHaveBeenCalledWith("AbC12345");
  });

  it("uses the native clipboard when there is no SDK (degraded Yandex boot)", async () => {
    const facade = makeFacade({ yaGamesAvailable: true });

    await expect(facade.copyText("AbC12345")).resolves.toBe(true);
    expect(nativeWriteText).toHaveBeenCalledWith("AbC12345");
  });

  it("resolves false and does not throw when both fail", async () => {
    const sdkWriteText = jest.fn().mockRejectedValue(new Error("sdk"));
    nativeWriteText.mockRejectedValue(new Error("native"));
    const facade = makeFacade({
      yaGamesAvailable: true,
      yandexGamesSDK: { clipboard: { writeText: sdkWriteText } },
    });

    await expect(facade.copyText("AbC12345")).resolves.toBe(false);
  });

  it("resolves false when there is no SDK and no native clipboard", async () => {
    setNativeClipboard(undefined);
    const facade = makeFacade({ yaGamesAvailable: false });

    await expect(facade.copyText("AbC12345")).resolves.toBe(false);
  });
});

describe("FlashistFacade.openYandexAuthDialog marks a platform dialog (task 0404)", () => {
  beforeEach(() => {
    resetPlatformDialogPresenceForTests();
  });

  function makeAuthFacade(sdk: {
    openAuthDialog: jest.Mock;
    getPlayer: jest.Mock;
  }): FlashistFacade {
    return makeFacade({
      yaGamesAvailable: true,
      yandexGamesSDK: {
        auth: { openAuthDialog: sdk.openAuthDialog },
        getPlayer: sdk.getPlayer,
      },
    });
  }

  it("open while the dialog and getPlayer run, closed after a login", async () => {
    const seen: boolean[] = [];
    const facade = makeAuthFacade({
      openAuthDialog: jest.fn(async () => {
        seen.push(isPlatformDialogOpen());
      }),
      getPlayer: jest.fn(async () => {
        seen.push(isPlatformDialogOpen());
        return { isAuthorized: () => true };
      }),
    });

    await expect(facade.openYandexAuthDialog()).resolves.toBe(true);
    expect(seen).toEqual([true, true]);
    expect(isPlatformDialogOpen()).toBe(false);
  });

  it("closed after the player closes the dialog (rejection)", async () => {
    const facade = makeAuthFacade({
      openAuthDialog: jest.fn().mockRejectedValue(new Error("closed")),
      getPlayer: jest.fn(),
    });

    await expect(facade.openYandexAuthDialog()).resolves.toBe(false);
    expect(isPlatformDialogOpen()).toBe(false);
  });

  it("closed when getPlayer throws", async () => {
    const facade = makeAuthFacade({
      openAuthDialog: jest.fn().mockResolvedValue(undefined),
      getPlayer: jest.fn().mockRejectedValue(new Error("player")),
    });

    await expect(facade.openYandexAuthDialog()).resolves.toBe(false);
    expect(isPlatformDialogOpen()).toBe(false);
  });

  it("no SDK: returns false and never marks a dialog", async () => {
    const facade = makeFacade({ yaGamesAvailable: true });
    const result = facade.openYandexAuthDialog();
    // An async function runs synchronously up to its first await, so a marker
    // opened before the no-SDK return would still be open here.
    expect(isPlatformDialogOpen()).toBe(false);
    await expect(result).resolves.toBe(false);
    expect(isPlatformDialogOpen()).toBe(false);
  });
});

// Task 0494 (spec §4.1, F15): one Yandex auth dialog at a time for every
// caller — the card, the purchase flow and 0488's WinModal.
describe("FlashistFacade.openYandexAuthDialog is single-flight (task 0494)", () => {
  beforeEach(() => {
    resetPlatformDialogPresenceForTests();
  });

  function deferred<T>() {
    let resolve: (value: T) => void = () => {};
    let reject: (error: unknown) => void = () => {};
    const promise = new Promise<T>((res, rej) => {
      resolve = res;
      reject = rej;
    });
    return { promise, resolve, reject };
  }

  function makeAuthFacade(sdk: {
    openAuthDialog: jest.Mock;
    getPlayer: jest.Mock;
  }): FlashistFacade {
    return makeFacade({
      yaGamesAvailable: true,
      yandexGamesSDK: {
        auth: { openAuthDialog: sdk.openAuthDialog },
        getPlayer: sdk.getPlayer,
      },
    });
  }

  it("two concurrent calls share one dialog, one getPlayer and one result", async () => {
    const dialog = deferred<void>();
    const sdk = {
      openAuthDialog: jest.fn(() => dialog.promise),
      getPlayer: jest.fn(async () => ({ isAuthorized: () => true })),
    };
    const facade = makeAuthFacade(sdk);

    const first = facade.openYandexAuthDialog();
    const second = facade.openYandexAuthDialog();
    dialog.resolve();

    await expect(first).resolves.toBe(true);
    await expect(second).resolves.toBe(true);
    expect(sdk.openAuthDialog).toHaveBeenCalledTimes(1);
    expect(sdk.getPlayer).toHaveBeenCalledTimes(1);
  });

  it.each<[string, () => { openAuthDialog: jest.Mock; getPlayer: jest.Mock }]>([
    [
      "a login",
      () => ({
        openAuthDialog: jest.fn().mockResolvedValue(undefined),
        getPlayer: jest.fn(async () => ({ isAuthorized: () => true })),
      }),
    ],
    [
      "a closed dialog (rejection)",
      () => ({
        openAuthDialog: jest.fn().mockRejectedValue(new Error("closed")),
        getPlayer: jest.fn(),
      }),
    ],
    [
      "a getPlayer throw",
      () => ({
        openAuthDialog: jest.fn().mockResolvedValue(undefined),
        getPlayer: jest.fn().mockRejectedValue(new Error("player")),
      }),
    ],
  ])(
    "the latch clears after %s: a later call opens a fresh dialog",
    async (_label, makeSdk) => {
      const sdk = makeSdk();
      const facade = makeAuthFacade(sdk);

      await facade.openYandexAuthDialog();
      await facade.openYandexAuthDialog();

      expect(sdk.openAuthDialog).toHaveBeenCalledTimes(2);
      expect(isPlatformDialogOpen()).toBe(false);
    },
  );

  it("the 0404 platform-dialog marker opens and closes once for a shared dialog", async () => {
    const dialog = deferred<void>();
    const seen: boolean[] = [];
    const facade = makeAuthFacade({
      openAuthDialog: jest.fn(() => dialog.promise),
      getPlayer: jest.fn(async () => {
        seen.push(isPlatformDialogOpen());
        return { isAuthorized: () => false };
      }),
    });

    const first = facade.openYandexAuthDialog();
    const second = facade.openYandexAuthDialog();
    expect(isPlatformDialogOpen()).toBe(true);
    dialog.resolve();
    await Promise.all([first, second]);

    expect(seen).toEqual([true]);
    expect(isPlatformDialogOpen()).toBe(false);
  });

  it("no SDK: false, and no latch held", async () => {
    const facade = makeFacade({ yaGamesAvailable: true });

    await expect(facade.openYandexAuthDialog()).resolves.toBe(false);
    expect(
      (facade as unknown as { authDialogInFlight?: unknown })
        .authDialogInFlight ?? null,
    ).toBeNull();
  });
});

describe("reloadWithoutHash (task 0404)", () => {
  function makeTarget(fields: {
    pathname: string;
    search: string;
    hash: string;
  }) {
    const order: string[] = [];
    const target = {
      location: {
        ...fields,
        reload: jest.fn(() => {
          order.push("reload");
        }),
      },
      history: {
        state: { some: "state" },
        replaceState: jest.fn(() => {
          order.push("replaceState");
        }),
      },
    };
    return { target, order };
  }

  it("a hash present: replaceState to pathname + search (query kept), then reload", () => {
    const { target, order } = makeTarget({
      pathname: "/game/",
      search: "?sdk=%2Fsdk.js&lang=ru",
      hash: "#join=ABCD1234",
    });

    reloadWithoutHash(target);

    expect(target.history.replaceState).toHaveBeenCalledWith(
      { some: "state" },
      "",
      "/game/?sdk=%2Fsdk.js&lang=ru",
    );
    expect(order).toEqual(["replaceState", "reload"]);
  });

  it("no hash: no replaceState, just reload", () => {
    const { target, order } = makeTarget({
      pathname: "/",
      search: "?a=1",
      hash: "",
    });

    reloadWithoutHash(target);

    expect(target.history.replaceState).not.toHaveBeenCalled();
    expect(order).toEqual(["reload"]);
  });

  it("replaceState throwing: still reloads", () => {
    const { target } = makeTarget({
      pathname: "/",
      search: "",
      hash: "#refresh",
    });
    target.history.replaceState.mockImplementation(() => {
      throw new DOMException("denied", "SecurityError");
    });

    expect(() => reloadWithoutHash(target)).not.toThrow();
    expect(target.location.reload).toHaveBeenCalledTimes(1);
  });
});

describe("FlashistFacade.reloadAppWithoutHash (task 0404)", () => {
  beforeEach(() => {
    // jsdom cannot navigate: reload() only reports "not implemented".
    jest.spyOn(console, "error").mockImplementation(() => {});
    window.sessionStorage.clear();
  });

  afterEach(() => {
    jest.restoreAllMocks();
    window.sessionStorage.clear();
    window.history.replaceState(null, "", "/");
  });

  it("drops the hash, keeps the query, and writes the AfterRefreshPopup marker (§2.9)", () => {
    window.history.replaceState(null, "", "/?sdk=x#join=TEST");
    const facade = makeFacade({ yaGamesAvailable: true });

    facade.reloadAppWithoutHash();

    expect(window.location.hash).toBe("");
    expect(window.location.search).toBe("?sdk=x");
    expect(window.sessionStorage.getItem(AFTER_LONG_SESSION_REFRESH_KEY)).toBe(
      "1",
    );
  });

  it("never writes the match-exit marker", () => {
    const facade = makeFacade({ yaGamesAvailable: true });

    facade.reloadAppWithoutHash();

    expect(
      window.sessionStorage.getItem("geoconflict.session.afterMatchExit"),
    ).toBeNull();
  });
});

// Task 0382 (ADR-119): this game's portal URL from the SDK (host side), and the
// invite payload (friend side). Fake ids and URLs only.
describe("FlashistFacade portal link and invite payload (task 0382)", () => {
  const PORTAL = "https://portal.example/games/app/111111";

  function makeSdkFacade(sdk: unknown): FlashistFacade {
    return makeFacade({ yaGamesAvailable: true, yandexGamesSDK: sdk });
  }

  function sdkWith(
    getGameByID: jest.Mock | undefined,
    appId: unknown = "111111",
  ): unknown {
    return {
      environment: { app: { id: appId } },
      features: { GamesAPI: getGameByID ? { getGameByID } : undefined },
    };
  }

  beforeEach(() => {
    jest.spyOn(console, "warn").mockImplementation(() => {});
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  describe("loadPortalGameUrl", () => {
    it("returns the URL, asks once per page, and passes the id as a number", async () => {
      const getGameByID = jest
        .fn()
        .mockResolvedValue({ isAvailable: true, game: { url: PORTAL } });
      const facade = makeSdkFacade(sdkWith(getGameByID));

      await expect(facade.loadPortalGameUrl()).resolves.toBe(PORTAL);
      await expect(facade.loadPortalGameUrl()).resolves.toBe(PORTAL);

      expect(getGameByID).toHaveBeenCalledTimes(1);
      expect(getGameByID).toHaveBeenCalledWith(111111);
      expect(facade.portalGameUrl).toBe(PORTAL);
    });

    it("two calls before the answer share one SDK call", async () => {
      const getGameByID = jest
        .fn()
        .mockResolvedValue({ isAvailable: true, game: { url: PORTAL } });
      const facade = makeSdkFacade(sdkWith(getGameByID));

      await Promise.all([
        facade.loadPortalGameUrl(),
        facade.loadPortalGameUrl(),
      ]);

      expect(getGameByID).toHaveBeenCalledTimes(1);
    });

    it("isAvailable: false → null, and kept", async () => {
      const getGameByID = jest
        .fn()
        .mockResolvedValue({ isAvailable: false, game: { url: PORTAL } });
      const facade = makeSdkFacade(sdkWith(getGameByID));

      await expect(facade.loadPortalGameUrl()).resolves.toBeNull();
      await expect(facade.loadPortalGameUrl()).resolves.toBeNull();

      expect(getGameByID).toHaveBeenCalledTimes(1);
      expect(facade.portalGameUrl).toBeNull();
    });

    it("a failed call → null, not kept: the next call asks again", async () => {
      const getGameByID = jest
        .fn()
        .mockRejectedValueOnce(new Error("network"))
        .mockResolvedValueOnce({ isAvailable: true, game: { url: PORTAL } });
      const facade = makeSdkFacade(sdkWith(getGameByID));

      await expect(facade.loadPortalGameUrl()).resolves.toBeNull();
      // `?? null`: Object.create skips the field's `= null` initializer.
      expect(facade.portalGameUrl ?? null).toBeNull();
      await expect(facade.loadPortalGameUrl()).resolves.toBe(PORTAL);

      expect(getGameByID).toHaveBeenCalledTimes(2);
    });

    it("a call that throws synchronously → null, not kept", async () => {
      const getGameByID = jest.fn(() => {
        throw new Error("boom");
      });
      const facade = makeSdkFacade(sdkWith(getGameByID));

      await expect(facade.loadPortalGameUrl()).resolves.toBeNull();
      await expect(facade.loadPortalGameUrl()).resolves.toBeNull();

      expect(getGameByID).toHaveBeenCalledTimes(2);
    });

    it("a call that never answers → null after 5 s, not kept", async () => {
      jest.useFakeTimers();
      const getGameByID = jest.fn(() => new Promise(() => {}));
      const facade = makeSdkFacade(sdkWith(getGameByID));

      let settled: string | null | undefined;
      void facade.loadPortalGameUrl().then((url) => (settled = url));
      await jest.advanceTimersByTimeAsync(4999);
      expect(settled).toBeUndefined();
      await jest.advanceTimersByTimeAsync(1);
      expect(settled).toBeNull();

      void facade.loadPortalGameUrl();
      expect(getGameByID).toHaveBeenCalledTimes(2);
    });

    it.each([
      ["no SDK", undefined],
      ["no GamesAPI", sdkWith(undefined)],
    ])("%s → null, no call, not kept", async (_label, sdk) => {
      const facade = makeSdkFacade(sdk);
      await expect(facade.loadPortalGameUrl()).resolves.toBeNull();

      // The SDK arrives later: the next call asks.
      const getGameByID = jest
        .fn()
        .mockResolvedValue({ isAvailable: true, game: { url: PORTAL } });
      (facade as unknown as { yandexGamesSDK: unknown }).yandexGamesSDK =
        sdkWith(getGameByID);
      await expect(facade.loadPortalGameUrl()).resolves.toBe(PORTAL);
    });

    it.each([
      ["not numeric", "abc"],
      ["empty", ""],
      ["zero", "0"],
      ["negative", "-5"],
      ["fractional", "1.5"],
      ["missing", null],
    ])("an app id that is %s → null, no call", async (_label, appId) => {
      const getGameByID = jest.fn();
      const facade = makeSdkFacade(sdkWith(getGameByID, appId));

      await expect(facade.loadPortalGameUrl()).resolves.toBeNull();
      expect(getGameByID).not.toHaveBeenCalled();
    });

    it("accepts an app id that is already a number", async () => {
      const getGameByID = jest
        .fn()
        .mockResolvedValue({ isAvailable: true, game: { url: PORTAL } });
      const facade = makeSdkFacade(sdkWith(getGameByID, 111111));

      await expect(facade.loadPortalGameUrl()).resolves.toBe(PORTAL);
      expect(getGameByID).toHaveBeenCalledWith(111111);
    });

    it.each([
      ["http", "http://portal.example/games/app/111111"],
      ["unparsable", "not a url"],
      ["javascript", "javascript:alert(1)"],
      ["missing", undefined],
    ])("a %s game URL → null", async (_label, url) => {
      const getGameByID = jest
        .fn()
        .mockResolvedValue({ isAvailable: true, game: { url } });
      const facade = makeSdkFacade(sdkWith(getGameByID));

      await expect(facade.loadPortalGameUrl()).resolves.toBeNull();
      expect(facade.portalGameUrl).toBeNull();
    });
  });

  describe("getInvitePayload", () => {
    it("returns the SDK's payload string", () => {
      const facade = makeSdkFacade({ environment: { payload: "K7M4PCRX" } });
      expect(facade.getInvitePayload()).toBe("K7M4PCRX");
    });

    it.each([
      ["no SDK", undefined],
      ["no environment", {}],
      ["no payload", { environment: {} }],
      ["a non-string payload", { environment: { payload: 12345678 } }],
    ])("%s → null", (_label, sdk) => {
      expect(makeSdkFacade(sdk).getInvitePayload()).toBeNull();
    });
  });

  describe("whenYandexSdkAvailable", () => {
    it("resolves at once when the SDK is already there", async () => {
      const facade = makeSdkFacade({});
      await expect(facade.whenYandexSdkAvailable()).resolves.toBeUndefined();
    });

    it("resolves when initLoadedYandexSdk() assigns the SDK later", async () => {
      const sdk = { getFlags: jest.fn(), getPlayer: jest.fn() };
      (window as unknown as { YaGames: unknown }).YaGames = {
        init: jest.fn().mockResolvedValue(sdk),
      };
      const facade = Object.assign(Object.create(FlashistFacade.prototype), {
        yaGamesAvailable: false,
        yandexInitPromise: Promise.resolve(),
        yandexSdkInitPlayerPromise: Promise.resolve(),
        hasLoggedExperimentEvents: true,
        initExperimentFlags: jest.fn().mockResolvedValue(undefined),
        initPayments: jest.fn().mockResolvedValue(undefined),
        yandexGamesReadyCallback: jest.fn(),
        primeCitizenshipSurfacesSnapshot: jest.fn(),
      }) as FlashistFacade;
      jest.spyOn(console, "log").mockImplementation(() => {});

      let resolved = false;
      void facade.whenYandexSdkAvailable().then(() => (resolved = true));
      await Promise.resolve();
      expect(resolved).toBe(false);

      await (
        facade as unknown as { initLoadedYandexSdk(): Promise<void> }
      ).initLoadedYandexSdk();
      await Promise.resolve();

      expect(resolved).toBe(true);
      expect(facade.yandexGamesSDK).toBe(sdk);
      delete (window as unknown as { YaGames?: unknown }).YaGames;
    });
  });
});

// Task 0507: the player_message_targets flag holds player names. Its raw value
// is read by the popup, and it is never sent as an Experiment:* event.
describe("FlashistFacade player_message_targets flag (task 0507)", () => {
  function makeFlagsFacade(fields: {
    yandexGamesSDK?: unknown;
    yandexExperimentFlags?: unknown;
  }): FlashistFacade {
    return Object.assign(Object.create(FlashistFacade.prototype), {
      yandexInitPromise: Promise.resolve(),
      yandexInitExperimentsPromise: fields.yandexGamesSDK
        ? Promise.resolve()
        : undefined,
      hasLoggedExperimentEvents: true,
      ...fields,
    }) as FlashistFacade;
  }

  let originalGameEnv: string | undefined;

  beforeEach(() => {
    originalGameEnv = process.env.GAME_ENV;
  });

  afterEach(() => {
    if (originalGameEnv === undefined) {
      delete process.env.GAME_ENV;
    } else {
      process.env.GAME_ENV = originalGameEnv;
    }
  });

  it("returns the raw string value", async () => {
    const facade = makeFlagsFacade({
      yandexGamesSDK: {},
      yandexExperimentFlags: { player_message_targets: "Name One, Name Two" },
    });
    await expect(facade.getPlayerMessageTargetsFlagValue()).resolves.toBe(
      "Name One, Name Two",
    );
  });

  it("returns undefined when the flag is unset", async () => {
    const facade = makeFlagsFacade({
      yandexGamesSDK: {},
      yandexExperimentFlags: { citizenship_ui: "enabled" },
    });
    await expect(
      facade.getPlayerMessageTargetsFlagValue(),
    ).resolves.toBeUndefined();
  });

  it("returns undefined for a non-string value", async () => {
    const facade = makeFlagsFacade({
      yandexGamesSDK: {},
      yandexExperimentFlags: { player_message_targets: 7 },
    });
    await expect(
      facade.getPlayerMessageTargetsFlagValue(),
    ).resolves.toBeUndefined();
  });

  it("returns undefined with no SDK (local dev), even in the dev env", async () => {
    process.env.GAME_ENV = "dev";
    const facade = makeFlagsFacade({});
    await expect(
      facade.getPlayerMessageTargetsFlagValue(),
    ).resolves.toBeUndefined();
  });

  it("returns undefined when the flag fetch produced no flags", async () => {
    const facade = makeFlagsFacade({
      yandexGamesSDK: {},
      yandexExperimentFlags: undefined,
    });
    await expect(
      facade.getPlayerMessageTargetsFlagValue(),
    ).resolves.toBeUndefined();
  });

  it("logExperimentEvents skips it and logs the other flags", () => {
    const logExperimentEvent = jest.fn();
    const facade = Object.assign(Object.create(FlashistFacade.prototype), {
      yandexExperimentFlags: {
        player_message_targets: "SecretName",
        citizenship_ui: "enabled",
      },
      hasLoggedExperimentEvents: false,
      logExperimentEvent,
    }) as FlashistFacade;

    (
      facade as unknown as { logExperimentEvents(): void }
    ).logExperimentEvents();

    expect(logExperimentEvent.mock.calls).toEqual([
      ["citizenship_ui", "enabled"],
    ]);
    expect(JSON.stringify(logExperimentEvent.mock.calls)).not.toContain(
      "SecretName",
    );
    expect(JSON.stringify(logExperimentEvent.mock.calls)).not.toContain(
      "player_message_targets",
    );
  });

  it("the flag name constant is the console key", () => {
    expect(flashistConstants.experiments.PLAYER_MESSAGE_TARGETS_FLAG_NAME).toBe(
      "player_message_targets",
    );
  });
});
