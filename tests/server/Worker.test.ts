// 0194: unit cover for the departed-requester guard in Worker.ts.
//
// Importing Worker.ts runs its module scope only (config load, logger.child, MapPlaylist)
// — startWorker() is never called, so no port is bound. The import is NOT side-effect
// free, though: through Logger.ts it builds a winston logger, constructs an OTEL
// LoggerProvider, and globally replaces console.warn (src/server/Logger.ts:69-76). In
// this dev test env otelEnabled() is false, so the provider is built with no processors
// and starts no timer — asserted by Step 0b of the build before these tests were written,
// and re-confirmed by --detectOpenHandles (suite exits clean). That last part is
// env-conditional: with OTEL enabled the same import constructs a BatchLogRecordProcessor,
// i.e. a live timer / open handle. Recorded as an accepted residual in review.md — it is
// a property of Logger.ts, not of 0194.
//
// The race itself (a create buffered in a SIGSTOPped worker's socket, aborted by the
// master, then drained on SIGCONT) cannot be reproduced in-process: it needs the socket
// to die after the body is buffered and before the handler dispatches. It is covered by
// the Step 0 probe at predicate level (90/90) and by the live wedge run end-to-end.
import { EventEmitter } from "events";
import { readFileSync } from "fs";
import { join } from "path";
import { Logger } from "winston";
import { GameEnv, ServerConfig } from "../../src/core/configuration/Config";
import { ClientJoinMessageSchema } from "../../src/core/Schemas";
import { GameManager } from "../../src/server/GameManager";
import { PrivilegeRefresher } from "../../src/server/PrivilegeRefresher";
import { PATTERN_ACCESS_POLICY } from "../../src/core/PatternAccess";
import { ProfileApiClient } from "../../src/server/ProfileApiClient";
import {
  REQUESTER_SETTLE_MS,
  awaitRequesterSettled,
  clientFromJoin,
  preJoinRejectLogLine,
  requesterGone,
} from "../../src/server/Worker";

const liveSocket = () => ({ destroyed: false });
const deadSocket = () => ({ destroyed: true });

const healthyReq = () => ({ socket: liveSocket() });
const healthyRes = () => ({
  destroyed: false,
  socket: liveSocket(),
  once: () => undefined,
  removeListener: () => undefined,
});

describe("requesterGone", () => {
  it("is false for a healthy request", () => {
    expect(requesterGone(healthyReq(), healthyRes())).toBe(false);
  });

  it("is true when res.destroyed", () => {
    expect(
      requesterGone(healthyReq(), { ...healthyRes(), destroyed: true }),
    ).toBe(true);
  });

  it("is true when req.socket.destroyed", () => {
    expect(requesterGone({ socket: deadSocket() }, healthyRes())).toBe(true);
  });

  it("is true when res.socket.destroyed", () => {
    expect(
      requesterGone(healthyReq(), { ...healthyRes(), socket: deadSocket() }),
    ).toBe(true);
  });

  it("is true when res.socket is null", () => {
    expect(requesterGone(healthyReq(), { ...healthyRes(), socket: null })).toBe(
      true,
    );
  });

  it("is true when req.socket is null", () => {
    expect(requesterGone({ socket: null }, healthyRes())).toBe(true);
  });

  // Regression guard for the Step 0 finding. A healthy create's request object really
  // does carry destroyed=true / closed=true / complete=true once express.json() has read
  // the body, and req.aborted stays false even for a requester that HAS gone away
  // (measured 0/90 aborted, 15/15 healthy for req.destroyed). A predicate that consulted
  // req.destroyed or req.aborted would reject 100% of healthy creates, or fire never.
  //
  // What this test does and does not guard: it FAILS if `req.destroyed` is reintroduced
  // into the predicate — the fixture sets destroyed=true, so a predicate widened with
  // `|| req.destroyed` would return true here. It does NOT catch `req.aborted`: the
  // fixture sets aborted=false, so `|| req.aborted` still returns false and this test
  // still passes. That half is guarded at the type level instead — `RequestLike` in
  // Worker.ts declares only `socket`, so reading either `req.aborted` or `req.destroyed`
  // in the predicate is a tsc error, and `npx tsc --noEmit` is in the check set.
  it("stays false for a fully-read healthy request carrying destroyed/closed/complete", () => {
    const req = {
      socket: liveSocket(),
      destroyed: true,
      aborted: false,
      closed: true,
      complete: true,
    };
    expect(requesterGone(req, healthyRes())).toBe(false);
  });
});

describe("awaitRequesterSettled", () => {
  afterEach(() => {
    jest.useRealTimers();
  });

  it("returns true immediately and arms no timer when the requester is already gone", async () => {
    jest.useFakeTimers();
    const res = Object.assign(new EventEmitter(), {
      destroyed: true,
      socket: liveSocket(),
    });

    await expect(awaitRequesterSettled(healthyReq(), res)).resolves.toBe(true);
    expect(jest.getTimerCount()).toBe(0);
    expect(res.listenerCount("close")).toBe(0);
  });

  it("waits the full window for a live requester, then returns false", async () => {
    jest.useFakeTimers();
    const res = Object.assign(new EventEmitter(), {
      destroyed: false,
      socket: liveSocket(),
    });

    let settled: boolean | undefined;
    const pending = awaitRequesterSettled(healthyReq(), res).then(
      (v) => (settled = v),
    );

    await jest.advanceTimersByTimeAsync(REQUESTER_SETTLE_MS - 1);
    expect(settled).toBeUndefined();

    await jest.advanceTimersByTimeAsync(1);
    await pending;

    expect(settled).toBe(false);
    expect(res.listenerCount("close")).toBe(0);
    expect(jest.getTimerCount()).toBe(0);
  });

  it("returns true as soon as the requester departs mid-window, without waiting it out", async () => {
    jest.useFakeTimers();
    const res = Object.assign(new EventEmitter(), {
      destroyed: false,
      socket: liveSocket(),
    });

    const pending = awaitRequesterSettled(healthyReq(), res);

    await jest.advanceTimersByTimeAsync(1);
    res.destroyed = true;
    res.emit("close");

    await expect(pending).resolves.toBe(true);
    expect(jest.getTimerCount()).toBe(0);
    expect(res.listenerCount("close")).toBe(0);
  });
});

describe("REQUESTER_SETTLE_MS", () => {
  it("is 10 ms — 2x the 5 ms by which the departure was observable for 90/90 probed requests", () => {
    expect(REQUESTER_SETTLE_MS).toBe(10);
  });

  // Master.ts:521 CREATE_GAME_TIMEOUT_MS = 5_000. The settle window must stay orders of
  // magnitude below the master's own abort deadline, or the guard would delay a create
  // past the point the master gives up on it.
  it("is three orders of magnitude below the master's create timeout", () => {
    const CREATE_GAME_TIMEOUT_MS = 5_000;
    expect(REQUESTER_SETTLE_MS).toBeLessThan(CREATE_GAME_TIMEOUT_MS / 100);
  });
});

// Task 0332 (ADR-124). A message that arrives before `join` used to be logged WHOLE,
// and an early update_identity carries a Yandex id and — now — a profile session
// token (a credential). The line names the message type only.
describe("preJoinRejectLogLine (task 0332)", () => {
  const SENTINEL_TOKEN = "zz0332-sentinel-session-token";
  const SENTINEL_ID = "zz0332-sentinel-yandex-id";

  it("names the type, never the token or the Yandex id", () => {
    const line = preJoinRejectLogLine({
      type: "update_identity",
      yandexPlayerId: SENTINEL_ID,
      profileSession: SENTINEL_TOKEN,
    });
    expect(line).toBe("Invalid message before join: update_identity");
    expect(line).not.toContain(SENTINEL_TOKEN);
    expect(line).not.toContain(SENTINEL_ID);
  });

  it("Worker.ts no longer serializes a whole client message into a log line", () => {
    const source = readFileSync(
      join(__dirname, "../../src/server/Worker.ts"),
      "utf8",
    );
    expect(source).not.toContain("JSON.stringify(clientMsg");
  });
});

// Task 0332, review R3. The one place a join's profile session token reaches the
// server Client. Every game-side test sets `client.profileSession` by hand, so
// without this, dropping that line would turn every join-time vouch into `absent`
// and no unit test would notice.
describe("clientFromJoin (task 0332)", () => {
  const SENTINEL_TOKEN = "zz0332-sentinel-session-token";

  function joinMessage(over: Record<string, unknown> = {}) {
    return {
      type: "join" as const,
      gameID: "game1234",
      clientID: "aaaa1111",
      lastTurn: 0,
      token: "persistent-1",
      username: "player",
      yandexPlayerId: "yx-1",
      ...over,
    } as Parameters<typeof clientFromJoin>[0];
  }

  const auth = {
    persistentId: "persistent-1",
    claims: null,
    roles: undefined,
    flares: undefined,
  };

  it("puts the join's token and Yandex id on the Client", () => {
    const client = clientFromJoin(
      joinMessage({ profileSession: SENTINEL_TOKEN }),
      auth,
      "127.0.0.1",
      {} as never,
      {},
    );
    expect(client.profileSession).toBe(SENTINEL_TOKEN);
    expect(client.yandexPlayerId).toBe("yx-1");
    expect(client.clientID).toBe("aaaa1111");
    expect(client.identityVerified).toBe(false);
  });

  it("leaves the token null when the join carried none", () => {
    const client = clientFromJoin(
      joinMessage({ yandexPlayerId: undefined }),
      auth,
      "127.0.0.1",
      {} as never,
      {},
    );
    expect(client.profileSession).toBeNull();
    expect(client.yandexPlayerId).toBeNull();
  });

  it("Worker's join handler builds its Client through clientFromJoin", () => {
    const source = readFileSync(
      join(__dirname, "../../src/server/Worker.ts"),
      "utf8",
    );
    expect(source.match(/new Client\(/g)).toHaveLength(1);
    expect(source).toContain("const client = clientFromJoin(");
  });

  it.each([true, false])(
    "parsed refs go through admission and the shared roster (catalogue available: %s)",
    async (available) => {
      jest.useFakeTimers();
      try {
        const productId = "test-diagonal-product";
        const catalog = {
          patterns: {
            diagonal: {
              name: "diagonal",
              pattern: "AAAAAQ",
              affiliateCode: null,
              product: null,
            },
          },
        };
        const requestedPattern = { patternName: "diagonal" };
        const resolvePlayer = jest.fn().mockResolvedValue({
          playerId: "0b6f8a52-3c1e-4d7a-9f10-2a4b6c8d0e01",
          isCitizen: false,
          verified: true,
          patternDecision: {
            ...requestedPattern,
            productId,
            expiresAtMs: Date.now() + 30_000,
          },
        });
        const log = {
          info: jest.fn(),
          warn: jest.fn(),
          error: jest.fn(),
          child: jest.fn(),
        };
        log.child.mockReturnValue(log);
        jest.replaceProperty(PATTERN_ACCESS_POLICY, "diagonal", {
          kind: "paid",
          enabled: true,
          productId,
        });
        const refresher = new PrivilegeRefresher(
          "http://api.test/cosmetics.json",
          log as unknown as Logger,
        );
        jest
          .spyOn(global, "fetch")
          .mockResolvedValue(
            available
              ? ({ ok: true, json: async () => catalog } as Response)
              : ({ ok: false, status: 503 } as Response),
          );
        await refresher.refreshNow();
        const gm = new GameManager(
          {
            aiPlayersConfig: () => ({ enabled: false }),
            env: () => GameEnv.Dev,
            turnIntervalMs: () => 100,
          } as unknown as ServerConfig,
          log as unknown as Logger,
          { resolvePlayer } as unknown as ProfileApiClient,
          () => refresher.get(),
        );
        const game = gm.createGame("game1234", undefined);
        const joinMsg = ClientJoinMessageSchema.parse({
          ...joinMessage({
            profileSession: SENTINEL_TOKEN,
            token: "123e4567-e89b-12d3-a456-426614174000",
          }),
          cosmetics: {
            ...requestedPattern,
            color: "#112233",
            patternDecision: { productId },
            pattern: { name: "legacy" },
          },
        });
        const flares = ["pattern:*", "color:112233"];
        const cosmeticResult = refresher
          .get()
          .isAllowed(flares, joinMsg.cosmetics ?? {});
        expect(cosmeticResult).toEqual({
          type: "allowed",
          cosmetics: available ? { color: { color: "#112233" } } : {},
        });
        if (cosmeticResult.type !== "allowed") throw new Error("Join rejected");
        const ws = Object.assign(new EventEmitter(), {
          send: jest.fn(),
          close: jest.fn(),
          readyState: 1,
        });
        const client = clientFromJoin(
          joinMsg,
          { ...auth, flares },
          "127.0.0.1",
          ws as never,
          cosmeticResult.cosmetics,
        );
        expect(client.requestedPattern).toEqual(requestedPattern);
        expect(gm.addClient(client, game.id, 0)).toBe(true);
        await Promise.resolve();
        expect(resolvePlayer).toHaveBeenCalledWith(
          "yx-1",
          SENTINEL_TOKEN,
          requestedPattern,
        );
        game.start();
        const start = ws.send.mock.calls
          .map(([message]) => JSON.parse(message))
          .find((message) => message.type === "start");
        expect(start.gameStartInfo.players[0].cosmetics).toEqual(
          available
            ? {
                color: { color: "#112233" },
                pattern: { name: "diagonal", patternData: "AAAAAQ" },
              }
            : {},
        );
        expect(ws.close).not.toHaveBeenCalled();
        expect(JSON.stringify(start)).not.toContain(productId);
      } finally {
        jest.restoreAllMocks();
        jest.clearAllTimers();
        jest.useRealTimers();
      }
    },
  );
});
