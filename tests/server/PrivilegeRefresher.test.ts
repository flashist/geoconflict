jest.mock("jose", () => ({
  base64url: {
    decode: (value: string) => Buffer.from(value, "base64url"),
  },
}));

import { Logger } from "winston";
import { PATTERN_ACCESS_POLICY } from "../../src/core/PatternAccess";
import { DefaultAppearancePrivilegeChecker } from "../../src/server/Privilege";
import { PrivilegeRefresher } from "../../src/server/PrivilegeRefresher";

const unavailable = "No valid cosmetics catalogue; using default appearance";
const recovered = "Privilege checker recovered after cosmetics fetch failure";
const paid = { patternName: "diagonal" };
const free = { patternName: "stripes_v" };
const productId = "test-product";
const catalog = {
  patterns: {
    diagonal: {
      name: "diagonal",
      pattern: "AAAAAQ",
      affiliateCode: null,
      product: null,
    },
    stripes_v: {
      name: "stripes_v",
      pattern: "AAAAAQ",
      affiliateCode: null,
      product: null,
    },
  },
};

function success(data: unknown = catalog): Response {
  return { ok: true, json: async () => data } as Response;
}

function testLogger() {
  const child = {
    info: jest.fn(),
    warn: jest.fn(),
    error: jest.fn(),
  };
  return {
    child,
    parent: {
      child: jest.fn(() => child),
    } as unknown as Logger,
  };
}

function pendingUntilAbort(signal: AbortSignal): Promise<never> {
  return new Promise((_, reject) => {
    signal.addEventListener("abort", () => reject(signal.reason), {
      once: true,
    });
  });
}

function setup(refreshInterval?: number) {
  const { child, parent } = testLogger();
  return {
    child,
    refresher: new PrivilegeRefresher(
      "http://api.test/cosmetics.json",
      parent,
      refreshInterval,
    ),
  };
}

function paidDecision() {
  return { ...paid, productId, expiresAtMs: Date.now() + 30_000 };
}

describe("PrivilegeRefresher", () => {
  const originalFetch = global.fetch;

  beforeEach(() => {
    jest.useFakeTimers();
    jest.spyOn(Math, "random").mockReturnValue(0);
    jest.replaceProperty(PATTERN_ACCESS_POLICY, "diagonal", {
      kind: "paid",
      enabled: true,
      productId,
    });
    jest.replaceProperty(PATTERN_ACCESS_POLICY, "stripes_v", {
      kind: "free",
      enabled: true,
    });
  });

  afterEach(() => {
    global.fetch = originalFetch;
    jest.clearAllTimers();
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  test("startup uses default appearance, warns at 15 seconds and retries every three minutes until recovery", async () => {
    const { refresher, child } = setup();
    const fetchMock = jest.fn().mockResolvedValue({ ok: false, status: 404 });
    global.fetch = fetchMock;
    refresher.start();
    refresher.start();

    const assertDefault = () => {
      const checker = refresher.get();
      expect(checker).toBeInstanceOf(DefaultAppearancePrivilegeChecker);
      expect(checker.patternAccess(paid)).toEqual({ kind: "paid", productId });
      expect(checker.patternAccess(free)).toEqual({ kind: "free" });
      expect(checker.resolvePattern(paid, paidDecision())).toBeUndefined();
      expect(checker.resolvePattern(free)).toBeUndefined();
      expect(
        checker.isAllowed(["pattern:*", "color:112233"], {
          ...paid,
          color: "#112233",
        }),
      ).toEqual({ type: "allowed", cosmetics: {} });
    };
    assertDefault();
    await jest.advanceTimersByTimeAsync(0);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    await jest.advanceTimersByTimeAsync(4999);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    await jest.advanceTimersByTimeAsync(1);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    await jest.advanceTimersByTimeAsync(5000);
    expect(fetchMock).toHaveBeenCalledTimes(3);
    await jest.advanceTimersByTimeAsync(4999);
    expect(child.warn.mock.calls).toEqual([
      ["Failed to fetch cosmetics: HTTP error! status: 404"],
    ]);
    await jest.advanceTimersByTimeAsync(1);
    expect(child.warn).toHaveBeenLastCalledWith(unavailable);
    expect(fetchMock).toHaveBeenCalledTimes(3);
    assertDefault();
    await jest.advanceTimersByTimeAsync(179_999);
    expect(fetchMock).toHaveBeenCalledTimes(3);
    await jest.advanceTimersByTimeAsync(1);
    expect(fetchMock).toHaveBeenCalledTimes(4);
    expect(
      child.warn.mock.calls.filter(([message]) => message === unavailable),
    ).toHaveLength(2);

    fetchMock.mockResolvedValue(success());
    await jest.advanceTimersByTimeAsync(180_000);
    expect(child.info).toHaveBeenCalledWith(recovered);
    expect(refresher.get().resolvePattern(paid)).toBeUndefined();
    expect(refresher.get().resolvePattern(paid, paidDecision())?.name).toBe(
      "diagonal",
    );
    expect(refresher.get().resolvePattern(free)?.name).toBe("stripes_v");
    expect(
      child.warn.mock.calls.filter(([message]) => message === unavailable),
    ).toHaveLength(2);
  });

  test("early success ends startup retries and preserves custom regular interval and jitter", async () => {
    jest.spyOn(Math, "random").mockReturnValue(0.5);
    const { refresher, child } = setup(20_000);
    const fetchMock = jest.fn().mockResolvedValue(success());
    global.fetch = fetchMock;
    refresher.start();
    await jest.advanceTimersByTimeAsync(499);
    expect(fetchMock).not.toHaveBeenCalled();
    await jest.advanceTimersByTimeAsync(1);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    await jest.advanceTimersByTimeAsync(20_499);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(child.warn).not.toHaveBeenCalled();
    await jest.advanceTimersByTimeAsync(1);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  test.each(["request", "body"])(
    "three-second deadline covers the %s and shares in-flight attempts",
    async (phase) => {
      const { refresher, child } = setup();
      const fetchMock = jest.fn((_url: string, { signal }: RequestInit) => {
        if (phase === "request") return pendingUntilAbort(signal!);
        return new Promise((resolve) => {
          setTimeout(
            () =>
              resolve({
                ok: true,
                json: () => pendingUntilAbort(signal!),
              }),
            2500,
          );
        });
      });
      global.fetch = fetchMock as unknown as typeof fetch;
      refresher.start();
      await jest.advanceTimersByTimeAsync(0);
      const shared = refresher.refreshNow();
      expect(refresher.refreshNow()).toBe(shared);
      await jest.advanceTimersByTimeAsync(2999);
      expect(child.warn).not.toHaveBeenCalled();
      expect(fetchMock).toHaveBeenCalledTimes(1);
      await jest.advanceTimersByTimeAsync(1);
      await expect(shared).resolves.toBeUndefined();
      expect(child.warn).toHaveBeenCalledWith(
        "Failed to fetch cosmetics: Request timed out",
      );
      expect(fetchMock.mock.calls[0][1].signal?.aborted).toBe(true);
      await jest.advanceTimersByTimeAsync(2000);
      expect(fetchMock).toHaveBeenCalledTimes(2);
      await jest.advanceTimersByTimeAsync(10_000);
      expect(fetchMock).toHaveBeenCalledTimes(3);
      expect(child.warn).toHaveBeenLastCalledWith(unavailable);
    },
  );

  test.each([
    ["network", () => Promise.reject(new Error("private error text"))],
    ["HTTP", () => Promise.resolve({ ok: false, status: 503 })],
    [
      "JSON",
      () =>
        Promise.resolve({
          ok: true,
          json: async () => {
            throw new Error("private response text");
          },
        }),
    ],
    ["schema", () => Promise.resolve(success({ patterns: null }))],
    [
      "bitmask",
      () =>
        Promise.resolve(
          success({
            patterns: {
              diagonal: { ...catalog.patterns.diagonal, pattern: "AA" },
            },
          }),
        ),
    ],
    [
      "key/name",
      () =>
        Promise.resolve(
          success({ patterns: { diagonal: catalog.patterns.stripes_v } }),
        ),
    ],
  ])(
    "%s failure preserves the last validated checker and permits recovery",
    async (_label, failure) => {
      const { refresher, child } = setup();
      const fetchMock = jest.fn().mockImplementation(failure);
      global.fetch = fetchMock;
      await refresher.refreshNow();
      expect(refresher.get()).toBeInstanceOf(DefaultAppearancePrivilegeChecker);
      fetchMock.mockResolvedValueOnce(success());
      await refresher.refreshNow();
      const good = refresher.get();
      expect(good.resolvePattern(paid, paidDecision())?.name).toBe("diagonal");
      child.info.mockClear();
      await refresher.refreshNow();
      expect(refresher.get()).toBe(good);
      expect(good.resolvePattern(free)?.name).toBe("stripes_v");
      expect(good.resolvePattern(paid)).toBeUndefined();
      expect(JSON.stringify(child.warn.mock.calls)).not.toContain("private");
      fetchMock.mockResolvedValueOnce(success({ patterns: {} }));
      await refresher.refreshNow();
      expect(refresher.get()).not.toBe(good);
      expect(refresher.get().resolvePattern(free)).toBeUndefined();
      expect(child.info).toHaveBeenCalledWith(recovered);
    },
  );

  test("regular refresh timeout retains the checker and emits no unavailable signal", async () => {
    const { refresher, child } = setup();
    const fetchMock = jest
      .fn()
      .mockResolvedValueOnce(success())
      .mockImplementation((_url: string, { signal }: RequestInit) =>
        pendingUntilAbort(signal!),
      );
    global.fetch = fetchMock;
    refresher.start();
    await jest.advanceTimersByTimeAsync(0);
    const good = refresher.get();
    expect(good.resolvePattern(paid, paidDecision())?.name).toBe("diagonal");
    await jest.advanceTimersByTimeAsync(183_000);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(refresher.get()).toBe(good);
    expect(child.warn.mock.calls).toEqual([
      ["Failed to fetch cosmetics: Request timed out"],
    ]);
    fetchMock.mockResolvedValue(success());
    await jest.advanceTimersByTimeAsync(177_000);
    expect(child.info).toHaveBeenCalledWith(recovered);
    expect(refresher.get()).not.toBe(good);
  });

  test("workers keep independent state, warning and recovery schedules", async () => {
    const a = setup();
    const b = setup();
    let bAvailable = false;
    const fetchMock = jest
      .fn()
      .mockResolvedValueOnce(success())
      .mockImplementation(async () =>
        bAvailable ? success() : { ok: false, status: 503 },
      );
    global.fetch = fetchMock;
    a.refresher.start();
    b.refresher.start();
    await jest.advanceTimersByTimeAsync(15_000);
    const good = a.refresher.get();
    expect(good.resolvePattern(free)?.name).toBe("stripes_v");
    expect(b.refresher.get().resolvePattern(free)).toBeUndefined();
    expect(a.child.warn).not.toHaveBeenCalled();
    expect(b.child.warn).toHaveBeenLastCalledWith(unavailable);
    await jest.advanceTimersByTimeAsync(165_000);
    expect(a.refresher.get()).toBe(good);
    expect(a.child.warn).not.toHaveBeenCalledWith(unavailable);
    bAvailable = true;
    await jest.advanceTimersByTimeAsync(15_000);
    expect(b.refresher.get().resolvePattern(free)?.name).toBe("stripes_v");
    expect(b.child.info).toHaveBeenCalledWith(recovered);
  });
});
