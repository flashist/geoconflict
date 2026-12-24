/**
 * @jest-environment jsdom
 */
jest.mock("../../src/core/configuration/ConfigLoader", () => ({
  getServerConfigFromClient: jest.fn(),
}));

const getYandexUniqueId = jest.fn();
const isYandexAuthorized = jest.fn();
jest.mock("../../src/client/flashist/FlashistFacade", () => ({
  FlashistFacade: {
    instance: {
      getYandexUniqueId: (...args: unknown[]) => getYandexUniqueId(...args),
      isYandexAuthorized: (...args: unknown[]) => isYandexAuthorized(...args),
    },
  },
  flashist_logEventAnalytics: jest.fn(),
  flashistConstants: {
    analyticEvents: {
      PROFILE_LOGIN_SUCCEEDED: "Profile:Login:Succeeded",
      PROFILE_LOGIN_CREATED: "Profile:Login:Created",
      PROFILE_LOGIN_FAILED_TIMEOUT: "Profile:Login:Failed:Timeout",
      PROFILE_LOGIN_FAILED_UNAVAILABLE: "Profile:Login:Failed:Unavailable",
      PROFILE_LOGIN_FAILED_ERROR: "Profile:Login:Failed:Error",
      PROFILE_SESSION_RELOGIN: "Profile:Session:Relogin",
    },
  },
}));

import { getServerConfigFromClient } from "../../src/core/configuration/ConfigLoader";
import {
  completePurchase,
  createPurchaseIntent,
  reconcilePurchases,
} from "../../src/client/PaymentsApiClient";
import { resetProfileSessionForTests } from "../../src/client/ProfileSession";
import { EXPECTED_BEARER, primeProfileSession } from "./support/profileSession";

const getServerConfig = getServerConfigFromClient as jest.Mock;

const API_BASE = "https://api.example.test";

function stubFetch(status: number, body: unknown): jest.Mock {
  const fetchMock = jest.fn().mockResolvedValue({
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  });
  global.fetch = fetchMock as unknown as typeof fetch;
  return fetchMock;
}

describe("PaymentsApiClient", () => {
  beforeEach(async () => {
    jest.clearAllMocks();
    getServerConfig.mockResolvedValue({ profileApiUrl: () => API_BASE });
    getYandexUniqueId.mockResolvedValue("yandex-1");
    isYandexAuthorized.mockResolvedValue(true);
    // S4: /intent goes out under a Bearer token; complete/reconcile do not.
    await primeProfileSession();
  });

  afterEach(() => {
    delete (global as { fetch?: unknown }).fetch;
  });

  it("createPurchaseIntent posts only the productId, under a Bearer token", async () => {
    const fetchMock = stubFetch(200, { intentId: "intent-1" });
    await expect(createPurchaseIntent("citizenship")).resolves.toEqual({
      kind: "ok",
      intentId: "intent-1",
      accountId: "yandex-1",
    });
    expect(fetchMock).toHaveBeenCalledWith(
      `${API_BASE}/v1/payments/yandex/intent`,
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({ productId: "citizenship" }),
        headers: expect.objectContaining({ Authorization: EXPECTED_BEARER }),
      }),
    );
  });

  // Reconciliation must never depend on being logged in: it runs at session
  // start to recover an interrupted purchase, and the GRANT is bound to the
  // Yandex-signed payload, not to the caller.
  it("completePurchase, and reconcilePurchases without a token, send NO Authorization header", async () => {
    const completeFetch = stubFetch(200, {
      success: true,
      purchaseToken: "tok-1",
    });
    await completePurchase("sig.payload");
    const reconcileFetch = stubFetch(200, { processedTokens: [] });
    await reconcilePurchases("sig.payload", null);
    for (const fetchMock of [completeFetch, reconcileFetch]) {
      expect(
        (fetchMock.mock.calls[0][1].headers as Record<string, string>)
          .Authorization,
      ).toBeUndefined();
    }
  });

  // Task 0510 (ADR-126): the Bearer only lets the server answer heldElsewhere.
  it("reconcilePurchases adds the given session token as a Bearer", async () => {
    const fetchMock = stubFetch(200, { processedTokens: [] });
    await reconcilePurchases("sig.payload", "session-token-1");
    expect(fetchMock).toHaveBeenCalledWith(
      `${API_BASE}/v1/payments/yandex/reconcile`,
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({
          signature: "sig.payload",
          supportsTerritoryPatterns: true,
        }),
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer session-token-1",
        },
      }),
    );
  });

  // Login rule D3: a reconcile never looks up or starts a login itself.
  it("reconcilePurchases never touches the login session", async () => {
    resetProfileSessionForTests();
    jest.clearAllMocks();
    const fetchMock = stubFetch(200, { processedTokens: [] });
    await reconcilePurchases("sig.payload", null);
    expect(isYandexAuthorized).not.toHaveBeenCalled();
    expect(getYandexUniqueId).not.toHaveBeenCalled();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0][0]).toBe(
      `${API_BASE}/v1/payments/yandex/reconcile`,
    );
  });

  it("createPurchaseIntent resolves failed without a session, and never calls out", async () => {
    resetProfileSessionForTests();
    isYandexAuthorized.mockResolvedValue(false);
    const fetchMock = stubFetch(200, { intentId: "intent-1" });
    await expect(createPurchaseIntent("citizenship")).resolves.toEqual({
      kind: "failed",
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("is a no-op resolving failed when the profile API base is empty", async () => {
    getServerConfig.mockResolvedValue({ profileApiUrl: () => "" });
    const fetchMock = stubFetch(200, { intentId: "intent-1" });
    await expect(createPurchaseIntent("citizenship")).resolves.toEqual({
      kind: "failed",
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("resolves failed when the config loader itself throws", async () => {
    getServerConfig.mockRejectedValue(new Error("no /api/env"));
    stubFetch(200, { intentId: "intent-1" });
    await expect(createPurchaseIntent("citizenship")).resolves.toEqual({
      kind: "failed",
    });
  });

  it("completePurchase returns the success payload with the token", async () => {
    stubFetch(200, { success: true, purchaseToken: "tok-1" });
    await expect(completePurchase("sig.payload")).resolves.toEqual({
      success: true,
      purchaseToken: "tok-1",
    });
  });

  it("resolves null on a non-200 and on a malformed body — never throws", async () => {
    stubFetch(409, { error: "intent_used" });
    await expect(completePurchase("sig.payload")).resolves.toBeNull();

    stubFetch(200, { success: true }); // missing purchaseToken
    await expect(completePurchase("sig.payload")).resolves.toBeNull();

    stubFetch(200, "not an object");
    await expect(reconcilePurchases("sig.payload", null)).resolves.toEqual({
      kind: "failed",
    });
  });

  it("resolves null on a network failure and on an abort/timeout", async () => {
    global.fetch = jest
      .fn()
      .mockRejectedValue(new Error("network down")) as unknown as typeof fetch;
    await expect(reconcilePurchases("sig.payload", null)).resolves.toEqual({
      kind: "failed",
    });

    global.fetch = jest
      .fn()
      .mockRejectedValue(
        new DOMException("aborted", "AbortError"),
      ) as unknown as typeof fetch;
    await expect(completePurchase("sig.payload")).resolves.toBeNull();
  });

  // An old box: no grantedTokens = cannot tell (null); nothing to consume.
  it("reconcilePurchases reads a pre-0506 answer: granted null, consume and heldElsewhere empty, failedCount 0", async () => {
    stubFetch(200, { processedTokens: ["tok-1", "tok-2"] });
    await expect(reconcilePurchases("sig.payload", null)).resolves.toEqual({
      kind: "ok",
      processedTokens: ["tok-1", "tok-2"],
      grantedTokens: null,
      consumeTokens: [],
      heldElsewhere: [],
      failedCount: 0,
    });
  });

  it("reconcilePurchases passes the 0506 lists through", async () => {
    stubFetch(200, {
      processedTokens: ["tok-1", "tok-2"],
      grantedTokens: ["tok-2"],
      consumeTokens: ["tok-1"],
      heldElsewhere: ["citizenship"],
    });
    await expect(reconcilePurchases("sig.payload", "token")).resolves.toEqual({
      kind: "ok",
      processedTokens: ["tok-1", "tok-2"],
      grantedTokens: ["tok-2"],
      consumeTokens: ["tok-1"],
      heldElsewhere: ["citizenship"],
      failedCount: 0,
    });
  });

  // Residual R-S2-1: the parse is strict, so an id this client lacks fails it.
  it("reconcilePurchases: an unknown heldElsewhere product id is failed", async () => {
    stubFetch(200, { processedTokens: [], heldElsewhere: ["future_item"] });
    await expect(reconcilePurchases("sig.payload", "token")).resolves.toEqual({
      kind: "failed",
    });
  });

  // Task 0495 (OQ-1): the guest flow stops when any pending entry failed.
  it("reconcilePurchases passes failedCount through", async () => {
    stubFetch(200, { processedTokens: ["tok-1"], failedCount: 2 });
    await expect(reconcilePurchases("sig.payload", null)).resolves.toEqual({
      kind: "ok",
      processedTokens: ["tok-1"],
      grantedTokens: null,
      consumeTokens: [],
      heldElsewhere: [],
      failedCount: 2,
    });
  });

  // Task 0494 (spec F6): only a 409 that says already_owned is that answer.
  it("createPurchaseIntent: a 409 already_owned body is already_owned", async () => {
    stubFetch(409, { error: "already_owned" });
    await expect(createPurchaseIntent("citizenship")).resolves.toEqual({
      kind: "already_owned",
      accountId: "yandex-1",
    });
  });

  it.each<[string, number, unknown]>([
    ["a 409 with another body", 409, { error: "intent_used" }],
    ["a 409 whose body is not JSON", 409, undefined],
    ["a 400", 400, { error: "already_owned" }],
    ["a 500", 500, { error: "internal" }],
    ["a 200 without an intentId", 200, {}],
  ])("createPurchaseIntent: %s is failed", async (_label, status, body) => {
    if (body === undefined) {
      global.fetch = jest.fn().mockResolvedValue({
        ok: false,
        status,
        json: async () => {
          throw new SyntaxError("Unexpected token");
        },
      }) as unknown as typeof fetch;
    } else {
      stubFetch(status, body);
    }
    await expect(createPurchaseIntent("citizenship")).resolves.toEqual({
      kind: "failed",
    });
  });

  it("createPurchaseIntent: a network failure is failed", async () => {
    global.fetch = jest
      .fn()
      .mockRejectedValue(new Error("network down")) as unknown as typeof fetch;
    await expect(createPurchaseIntent("citizenship")).resolves.toEqual({
      kind: "failed",
    });
  });

  it("reconcilePurchases: a non-200 is failed", async () => {
    stubFetch(500, { error: "internal" });
    await expect(reconcilePurchases("sig.payload", null)).resolves.toEqual({
      kind: "failed",
    });
  });

  it.each([true, false])(
    "completePurchase passes becamePaidCitizen %s through",
    async (becamePaidCitizen) => {
      stubFetch(200, {
        success: true,
        purchaseToken: "tok-1",
        becamePaidCitizen,
      });
      await expect(completePurchase("sig.payload")).resolves.toEqual({
        success: true,
        purchaseToken: "tok-1",
        becamePaidCitizen,
      });
    },
  );
});
