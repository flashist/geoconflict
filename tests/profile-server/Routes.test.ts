import { Writable } from "stream";
import type { Pool } from "pg";
import winston from "winston";
import type { PatternAccessPolicy } from "../../src/core/PatternAccess";
import type { PlayerProfile } from "../../src/core/profile/PlayerProfile";
import { logger } from "../../src/profile-server/Logger";
import { PlayerIdentityRepository } from "../../src/profile-server/PlayerIdentityRepository";
import { toPublicProfile } from "../../src/profile-server/PublicProjection";
import {
  createApp,
  type PaymentsRepo,
  type ProfileRepo,
} from "../../src/profile-server/Routes";
import {
  noopProfileMetrics,
  type ProfileMetrics,
} from "../../src/profile-server/Telemetry";
import { withSupertest } from "../util/withSupertest";
import { TEST_SESSION_CONFIG, bearerFor } from "./support/sessionToken";

const TOKEN = "test-internal-token";
// The internal id the identity lookup maps "yandex-1" to (task 0270).
const PLAYER_ID = "0b6f8a52-3c1e-4d7a-9f10-2a4b6c8d0e1f";
const UUID_SHAPE =
  /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i;

function fullProfile(): PlayerProfile {
  return {
    schema_version: 1,
    xp: 1200,
    is_citizen: true,
    is_paid_citizen: true,
    citizenship_earned_at: "2026-06-24T10:00:00.000Z",
    citizenship_purchased_at: "2026-06-24T11:00:00.000Z",
    display_name: "Commander",
    created_at: "2026-06-01T00:00:00.000Z",
    updated_at: "2026-06-24T12:00:00.000Z",
  };
}

/** Known identities resolve to PLAYER_ID; everything else is unknown. */
function mockRepo(overrides: Partial<ProfileRepo> = {}): ProfileRepo {
  return {
    ping: jest.fn().mockResolvedValue(undefined),
    getProfile: jest.fn().mockResolvedValue(null),
    creditMatchXp: jest.fn().mockResolvedValue({
      status: "credited",
      citizenshipNewlyGranted: false,
    }),
    findPlayerByIdentity: jest
      .fn()
      .mockImplementation(async (_platform: string, id: string) =>
        id === "yandex-1" || id === "y1" || id === "y2" ? PLAYER_ID : null,
      ),
    resolveExistingPlayer: jest.fn().mockResolvedValue(null),
    resolveOrCreatePlayer: jest.fn().mockResolvedValue({
      playerId: PLAYER_ID,
      created: true,
      profile: fullProfile(),
    }),
    hasXpGrant: jest.fn().mockResolvedValue(false),
    ...overrides,
  };
}

/**
 * Since task 0273 (S4) every player-facing route needs a session, so these suites
 * build the app WITH one. `createApp(repo)` alone is still used where the route
 * under test is internal.
 */
function appWithSession(repo: ProfileRepo) {
  return createApp(repo, undefined, undefined, undefined, TEST_SESSION_CONFIG);
}

const CALLER = bearerFor(PLAYER_ID);

describe("profile API routes", () => {
  const ORIGINAL = process.env.PROFILE_INTERNAL_TOKEN;
  beforeEach(() => {
    process.env.PROFILE_INTERNAL_TOKEN = TOKEN;
  });
  afterEach(() => {
    process.env.PROFILE_INTERNAL_TOKEN = ORIGINAL;
  });

  test("GET /health is 200 and, with no build info given, reports unknown", async () => {
    const res = await withSupertest(createApp(mockRepo()), async (agent) =>
      agent.get("/health"),
    );
    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      status: "ok",
      version: "unknown",
      commit: "unknown",
    });
  });

  // Task 0355: the deploy's version name + commit, baked into the image.
  test("GET /health reports the build version and commit it was given", async () => {
    const buildInfo = {
      version: "0.0.155-profile.3",
      commit: "abc1234000000000000000000000000000000000",
    };
    const app = createApp(
      mockRepo(),
      undefined,
      undefined,
      undefined,
      undefined,
      { buildInfo },
    );
    const res = await withSupertest(app, async (agent) => agent.get("/health"));
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: "ok", ...buildInfo });
  });

  test("GET /health stays 200 and dependency-free when the DB is down", async () => {
    const repo = mockRepo({
      ping: jest.fn().mockRejectedValue(new Error("down")),
    });
    const app = createApp(repo, undefined, undefined, undefined, undefined, {
      buildInfo: { version: "0.0.155-profile.3", commit: "abc1234" },
    });
    const res = await withSupertest(app, async (agent) => agent.get("/health"));
    expect(res.status).toBe(200);
    expect(res.body.version).toBe("0.0.155-profile.3");
    expect(repo.ping).not.toHaveBeenCalled();
  });

  test("GET /ready is 200 when the DB answers", async () => {
    const res = await withSupertest(createApp(mockRepo()), async (agent) =>
      agent.get("/ready"),
    );
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: "ready" });
  });

  test("GET /ready is 503 when the DB ping fails", async () => {
    const repo = mockRepo({
      ping: jest.fn().mockRejectedValue(new Error("down")),
    });
    const res = await withSupertest(createApp(repo), async (agent) =>
      agent.get("/ready"),
    );
    expect(res.status).toBe(503);
    expect(res.body).toEqual({ status: "not_ready" });
  });

  test("GET /v1/profile resolves the caller from the token and strips paid fields", async () => {
    const repo = mockRepo({
      getProfile: jest.fn().mockResolvedValue(fullProfile()),
    });
    const res = await withSupertest(appWithSession(repo), async (agent) =>
      agent.get("/v1/profile").set("Authorization", CALLER),
    );
    expect(res.status).toBe(200);
    // Task 0250 S1, owner ruling Q-A: every citizen reads exactly 100 (true 1200).
    expect(res.body.xp).toBe(100);
    expect(res.body.is_citizen).toBe(true);
    expect(res.body).not.toHaveProperty("is_paid_citizen");
    expect(res.body).not.toHaveProperty("citizenship_purchased_at");
    // Task 0250 S1: equalized for an unverified caller — never the true stamp.
    expect(res.body.citizenship_earned_at).toBeNull();
    expect(res.body.updated_at).toBe(fullProfile().created_at);
    // The token IS the caller: no identity lookup at all (task 0273 removed the
    // legacy fallback, so this is the only path left).
    expect(repo.findPlayerByIdentity).not.toHaveBeenCalled();
    // The repository is keyed by the INTERNAL id, never the Yandex id.
    expect(repo.getProfile).toHaveBeenCalledWith(PLAYER_ID);
  });

  // Task 0250 S1, leaks L1/L2: attempt the leak on a paid-not-earned citizen and
  // an earned one. Every predicate must give the same answer, and the bodies must
  // be identical.
  describe("GET /v1/profile equalizes paid state (task 0250 S1, L1/L2)", () => {
    const CREATED_AT = "2026-06-01T00:00:00.000Z";
    const base = {
      schema_version: 1 as const,
      display_name: "Commander",
      created_at: CREATED_AT,
    };
    const fixtures: Record<string, PlayerProfile> = {
      paidAt0: {
        ...base,
        xp: 0,
        is_citizen: true,
        is_paid_citizen: true,
        citizenship_earned_at: null,
        citizenship_purchased_at: "2026-06-24T11:00:00.000Z",
        updated_at: "2026-06-24T11:00:00.000Z",
      },
      paidAt30: {
        ...base,
        xp: 30,
        is_citizen: true,
        is_paid_citizen: true,
        citizenship_earned_at: null,
        citizenship_purchased_at: "2026-06-24T11:00:00.000Z",
        updated_at: "2026-06-24T11:00:00.000Z",
      },
      paidAt99: {
        ...base,
        xp: 99,
        is_citizen: true,
        is_paid_citizen: true,
        citizenship_earned_at: null,
        citizenship_purchased_at: "2026-06-24T11:00:00.000Z",
        updated_at: "2026-06-24T11:00:00.000Z",
      },
      paidThenEarnedAt140: {
        ...base,
        xp: 140,
        is_citizen: true,
        is_paid_citizen: true,
        citizenship_earned_at: "2026-06-26T10:00:00.000Z",
        citizenship_purchased_at: "2026-06-24T11:00:00.000Z",
        updated_at: "2026-06-26T10:00:00.000Z",
      },
      earnedAt100: {
        ...base,
        xp: 100,
        is_citizen: true,
        is_paid_citizen: false,
        citizenship_earned_at: "2026-06-20T10:00:00.000Z",
        citizenship_purchased_at: null,
        updated_at: "2026-06-20T10:00:00.000Z",
      },
      // Review R1/R3, owner ruling Q-A: an earned citizen whose xp has MOVED
      // past 100 must read the same too — a floor alone let it show 1200.
      earnedAt1200: {
        ...base,
        xp: 1200,
        is_citizen: true,
        is_paid_citizen: false,
        citizenship_earned_at: "2026-06-20T10:00:00.000Z",
        citizenship_purchased_at: null,
        updated_at: "2026-06-25T10:00:00.000Z",
      },
    };
    const read = async (profile: PlayerProfile) =>
      withSupertest(
        appWithSession(
          mockRepo({ getProfile: jest.fn().mockResolvedValue(profile) }),
        ),
        async (agent) => agent.get("/v1/profile").set("Authorization", CALLER),
      );
    const leakL1 = (p: {
      is_citizen: boolean;
      citizenship_earned_at: unknown;
    }) => p.is_citizen && p.citizenship_earned_at === null;
    const leakL2 = (p: { is_citizen: boolean; xp: number }) =>
      p.is_citizen && p.xp < 100;

    // Movement (review R1/R3): any citizen xp other than exactly 100.
    const leakMoved = (p: { is_citizen: boolean; xp: number }) =>
      p.is_citizen && p.xp !== 100;

    describe.each(["earnedAt100", "earnedAt1200"])(
      "against %s",
      (earnedName) => {
        test.each(["paidAt0", "paidAt30", "paidAt99", "paidThenEarnedAt140"])(
          "%s reads exactly like the earned citizen",
          async (name) => {
            const paid = await read(fixtures[name]);
            const earned = await read(fixtures[earnedName]);
            expect(paid.status).toBe(200);
            expect(earned.status).toBe(200);
            expect(leakL1(paid.body)).toBe(leakL1(earned.body));
            expect(leakL2(paid.body)).toBe(leakL2(earned.body));
            expect(leakMoved(paid.body)).toBe(false);
            expect(leakMoved(earned.body)).toBe(false);
            expect(paid.body).toEqual(earned.body);
            expect(JSON.stringify(paid.body).length).toBe(
              JSON.stringify(earned.body).length,
            );
            // The badge still works.
            expect(paid.body.is_citizen).toBe(true);
          },
        );
      },
    );
  });

  // Task 0250 S3b: a `vfy:true` caller reads its OWN true record, paid facts
  // included; every other caller still gets exactly the S1 view above.
  describe("GET /v1/profile — the verified owner view (task 0250 S3b)", () => {
    const PLAYER_B = "7d2c4e91-5a3b-4f6c-8e0d-1b2a3c4d5e6f";
    const A_PURCHASED_AT = "2026-06-24T11:00:00.000Z";
    const B_EARNED_AT = "2026-06-20T10:00:00.000Z";
    const B_UPDATED_AT = "2026-06-25T10:00:00.000Z";
    // A: paid, not earned, xp 30. B: earned, xp 1200 (values found nowhere in A).
    const profileA: PlayerProfile = {
      schema_version: 1,
      xp: 30,
      is_citizen: true,
      is_paid_citizen: true,
      citizenship_earned_at: null,
      citizenship_purchased_at: A_PURCHASED_AT,
      display_name: "Alpha",
      created_at: "2026-06-01T00:00:00.000Z",
      updated_at: A_PURCHASED_AT,
    };
    const profileB: PlayerProfile = {
      schema_version: 1,
      xp: 1200,
      is_citizen: true,
      is_paid_citizen: false,
      citizenship_earned_at: B_EARNED_AT,
      citizenship_purchased_at: null,
      display_name: "Bravo",
      created_at: "2026-06-02T00:00:00.000Z",
      updated_at: B_UPDATED_AT,
    };
    const twoPlayers = () =>
      mockRepo({
        getProfile: jest.fn(async (playerId: string) =>
          playerId === PLAYER_ID
            ? profileA
            : playerId === PLAYER_B
              ? profileB
              : null,
        ),
      });
    const readAs = (
      repo: ProfileRepo,
      playerId: string,
      verified: boolean,
      path = "/v1/profile",
    ) =>
      withSupertest(appWithSession(repo), async (agent) =>
        agent.get(path).set("Authorization", bearerFor(playerId, { verified })),
      );

    test("verified for A → A's facts verbatim, and no value of B's anywhere", async () => {
      const repo = twoPlayers();
      const res = await readAs(repo, PLAYER_ID, true);
      expect(res.status).toBe(200);
      expect(res.body).toEqual(profileA);
      expect(res.body.is_paid_citizen).toBe(true);
      expect(res.body.citizenship_purchased_at).toBe(A_PURCHASED_AT);
      expect(res.body.xp).toBe(30);
      expect(res.body.citizenship_earned_at).toBeNull();
      const text = JSON.stringify(res.body);
      for (const valueOfB of [
        "Bravo",
        B_EARNED_AT,
        B_UPDATED_AT,
        "1200",
        PLAYER_B,
      ]) {
        expect(text).not.toContain(valueOfB);
      }
      expect(repo.getProfile).toHaveBeenCalledTimes(1);
      expect(repo.getProfile).toHaveBeenCalledWith(PLAYER_ID);
    });

    test("verified for B → is_paid_citizen false, a null purchase date, the true earned_at and xp", async () => {
      const res = await readAs(twoPlayers(), PLAYER_B, true);
      expect(res.status).toBe(200);
      expect(res.body).toEqual(profileB);
      expect(res.body.is_paid_citizen).toBe(false);
      expect(res.body.citizenship_purchased_at).toBeNull();
      expect(res.body.citizenship_earned_at).toBe(B_EARNED_AT);
      expect(JSON.stringify(res.body)).not.toContain(A_PURCHASED_AT);
    });

    test("A's verified token with a stray legacy ?yandexPlayerId → still only A, the id ignored", async () => {
      const repo = twoPlayers();
      const res = await readAs(
        repo,
        PLAYER_ID,
        true,
        `/v1/profile?yandexPlayerId=yandex-1&playerId=${PLAYER_B}`,
      );
      expect(res.status).toBe(200);
      expect(res.body).toEqual(profileA);
      expect(repo.getProfile).toHaveBeenCalledWith(PLAYER_ID);
      expect(repo.getProfile).not.toHaveBeenCalledWith(PLAYER_B);
      expect(repo.findPlayerByIdentity).not.toHaveBeenCalled();
    });

    test("a vfy:true token with a tampered MAC → 401, nothing read", async () => {
      const repo = twoPlayers();
      const [scheme, token] = bearerFor(PLAYER_ID, { verified: true }).split(
        " ",
      );
      const [version, payload, mac] = token.split(".");
      const flipped = mac[20] === "A" ? "B" : "A";
      const tampered = `${version}.${payload}.${mac.slice(0, 20)}${flipped}${mac.slice(21)}`;
      const res = await withSupertest(appWithSession(repo), async (agent) =>
        agent.get("/v1/profile").set("Authorization", `${scheme} ${tampered}`),
      );
      expect(res.status).toBe(401);
      expect(res.body).toEqual({ error: "session_invalid" });
      expect(repo.getProfile).not.toHaveBeenCalled();
    });

    test("a vfy:true token for a player that is gone → 404", async () => {
      const res = await readAs(
        twoPlayers(),
        "11111111-1111-4111-8111-111111111111",
        true,
      );
      expect(res.status).toBe(404);
      expect(res.body).toEqual({ error: "not_found" });
    });

    test.each([
      ["A (paid)", PLAYER_ID, profileA],
      ["B (earned)", PLAYER_B, profileB],
    ])(
      "unverified for %s → exactly the S1 projection: no paid key, same byte length",
      async (_label, playerId, stored) => {
        const res = await readAs(twoPlayers(), playerId, false);
        expect(res.status).toBe(200);
        expect(res.body).toEqual(toPublicProfile(stored));
        expect(res.body).not.toHaveProperty("is_paid_citizen");
        expect(res.body).not.toHaveProperty("citizenship_purchased_at");
        expect(JSON.stringify(res.body).length).toBe(
          JSON.stringify(toPublicProfile(stored)).length,
        );
      },
    );

    test("a paid citizen's verified and unverified bodies differ (the branch really runs)", async () => {
      const verified = await readAs(twoPlayers(), PLAYER_ID, true);
      const unverified = await readAs(twoPlayers(), PLAYER_ID, false);
      expect(verified.body).not.toEqual(unverified.body);
      expect(verified.body.xp).toBe(30);
      expect(unverified.body.xp).toBe(100);
    });

    test("Cache-Control: no-store for EVERY caller (no paid signal in the header)", async () => {
      for (const [playerId, verified] of [
        [PLAYER_ID, true],
        [PLAYER_ID, false],
        [PLAYER_B, true],
        [PLAYER_B, false],
      ] as const) {
        const res = await readAs(twoPlayers(), playerId, verified);
        expect(res.status).toBe(200);
        expect(res.headers["cache-control"]).toBe("no-store");
      }
    });
  });

  // Task 0273 (S4), owner ruling D1: the legacy client-asserted Yandex id is GONE.
  // A caller still sending it — an old cached bundle — gets 401, not a profile.
  test("GET /v1/profile is 401 for a legacy yandexPlayerId query with no token", async () => {
    const repo = mockRepo({
      getProfile: jest.fn().mockResolvedValue(fullProfile()),
    });
    const res = await withSupertest(appWithSession(repo), async (agent) =>
      agent.get("/v1/profile?yandexPlayerId=yandex-1"),
    );
    expect(res.status).toBe(401);
    expect(res.body).toEqual({ error: "session_invalid" });
    expect(repo.findPlayerByIdentity).not.toHaveBeenCalled();
    expect(repo.getProfile).not.toHaveBeenCalled();
    expect(repo.resolveOrCreatePlayer).not.toHaveBeenCalled();
  });

  // A malformed legacy id used to be 400; it is now the same 401 as any other
  // request without a token.
  test("GET /v1/profile is 401 (not 400) for an empty legacy yandexPlayerId", async () => {
    const repo = mockRepo();
    const res = await withSupertest(appWithSession(repo), async (agent) =>
      agent.get("/v1/profile?yandexPlayerId="),
    );
    expect(res.status).toBe(401);
    expect(res.body).toEqual({ error: "session_invalid" });
  });

  // Kept from 0271: a valid token for a player whose row is gone (a restore
  // without rotating the session key) is 404, never a silently created profile.
  test("GET /v1/profile is 404 when the token is valid but the profile is gone", async () => {
    const repo = mockRepo();
    const res = await withSupertest(appWithSession(repo), async (agent) =>
      agent.get("/v1/profile").set("Authorization", CALLER),
    );
    expect(res.status).toBe(404);
    expect(repo.resolveOrCreatePlayer).not.toHaveBeenCalled();
  });

  // Task 0271, owner ruling D4: no token at all is "not logged in".
  test("GET /v1/profile is 401 session_invalid without a token", async () => {
    const repo = mockRepo();
    const res = await withSupertest(appWithSession(repo), async (agent) =>
      agent.get("/v1/profile"),
    );
    expect(res.status).toBe(401);
    expect(res.body).toEqual({ error: "session_invalid" });
    expect(repo.findPlayerByIdentity).not.toHaveBeenCalled();
  });

  test("GET /v1/profile is 500 when the profile read throws", async () => {
    const repo = mockRepo({
      getProfile: jest.fn().mockRejectedValue(new Error("db down")),
    });
    const res = await withSupertest(appWithSession(repo), async (agent) =>
      agent.get("/v1/profile").set("Authorization", CALLER),
    );
    expect(res.status).toBe(500);
    expect(res.body).toEqual({ error: "internal_error" });
  });

  test("GET /v1/profile sends a permissive CORS header so the game origin can read it", async () => {
    const repo = mockRepo({
      getProfile: jest.fn().mockResolvedValue(fullProfile()),
    });
    const res = await withSupertest(appWithSession(repo), async (agent) =>
      agent
        .get("/v1/profile")
        .set("Authorization", CALLER)
        .set("Origin", "https://geoconflict.ru"),
    );
    expect(res.status).toBe(200);
    expect(res.headers["access-control-allow-origin"]).toBe("*");
  });

  test("internal routes do NOT get a CORS header", async () => {
    const res = await withSupertest(createApp(mockRepo()), async (agent) =>
      agent
        .post("/internal/v1/players/resolve")
        .set("authorization", `Bearer ${TOKEN}`)
        .set("Origin", "https://geoconflict.ru")
        .send({ platform: "yandex_games", platformUserId: "yandex-1" }),
    );
    expect(res.status).toBe(200);
    expect(res.headers["access-control-allow-origin"]).toBeUndefined();
  });

  // ── POST /internal/v1/players/resolve (task 0272, S3) ─────────────────────
  describe("POST /internal/v1/players/resolve", () => {
    function resolve(body: unknown, token: string | null = TOKEN) {
      return withSupertest(createApp(currentRepo), async (agent) => {
        const req = agent.post("/internal/v1/players/resolve");
        if (token !== null) req.set("authorization", `Bearer ${token}`);
        return req.send(body as object);
      });
    }
    let currentRepo: ProfileRepo;
    beforeEach(() => {
      currentRepo = mockRepo();
    });

    test("is 401 without a token and never touches the repository", async () => {
      const res = await resolve(
        { platform: "yandex_games", platformUserId: "yandex-1" },
        null,
      );
      expect(res.status).toBe(401);
      expect(currentRepo.resolveOrCreatePlayer).not.toHaveBeenCalled();
    });

    test.each([
      [
        "an unknown platform",
        { platform: "steam", platformUserId: "yandex-1" },
      ],
      ["an empty id", { platform: "yandex_games", platformUserId: "" }],
      [
        "a 129-char id",
        { platform: "yandex_games", platformUserId: "y".repeat(129) },
      ],
      [
        "the retired upsert body",
        { yandexPlayerId: "yandex-1", persistentId: "p" },
      ],
    ])("is 400 bad_request on %s", async (_label, body) => {
      const res = await resolve(body);
      expect(res.status).toBe(400);
      expect(res.body).toEqual({ error: "bad_request" });
      expect(currentRepo.resolveOrCreatePlayer).not.toHaveBeenCalled();
    });

    // Task 0332: `verified` joined the reply; a tokenless resolve answers false.
    test("find-or-creates as game_server and returns only { playerId, isCitizen, displayName, verified }", async () => {
      const res = await resolve({
        platform: "yandex_games",
        platformUserId: "yandex-1",
        // Forged fields never reach the repository.
        is_citizen: true,
        xp: 999999,
      });
      expect(res.status).toBe(200);
      expect(res.body).toEqual({
        playerId: PLAYER_ID,
        isCitizen: true,
        displayName: "Commander",
        verified: false,
      });
      expect(currentRepo.resolveOrCreatePlayer).toHaveBeenCalledTimes(1);
      expect(currentRepo.resolveOrCreatePlayer).toHaveBeenCalledWith(
        "yandex_games",
        "yandex-1",
        "game_server",
      );
      // No profile projection and no platform id on the internal response.
      const text = JSON.stringify(res.body);
      expect(text).not.toContain("yandex-1");
      expect(res.body).not.toHaveProperty("xp");
      expect(res.body).not.toHaveProperty("is_paid_citizen");
      expect(res.body).not.toHaveProperty("display_name");
    });

    test("reports isCitizen false for a non-citizen", async () => {
      currentRepo = mockRepo({
        resolveOrCreatePlayer: jest.fn().mockResolvedValue({
          playerId: PLAYER_ID,
          created: false,
          profile: { ...fullProfile(), is_citizen: false },
        }),
      });
      const res = await resolve({
        platform: "yandex_games",
        platformUserId: "yandex-1",
      });
      expect(res.body).toEqual({
        playerId: PLAYER_ID,
        isCitizen: false,
        displayName: "Commander",
        verified: false,
      });
    });

    // Task 0322: null — never approved, or cleared by task 0314 — is sent as an
    // explicit null (not omitted), which the game server reads as "clear it".
    test("sends displayName null for a player with no approved name", async () => {
      currentRepo = mockRepo({
        resolveOrCreatePlayer: jest.fn().mockResolvedValue({
          playerId: PLAYER_ID,
          created: true,
          profile: { ...fullProfile(), display_name: null },
        }),
      });
      const res = await resolve({
        platform: "yandex_games",
        platformUserId: "yandex-1",
      });
      expect(res.status).toBe(200);
      expect(res.body).toEqual({
        playerId: PLAYER_ID,
        isCitizen: true,
        displayName: null,
        verified: false,
      });
      expect(res.body).toHaveProperty("displayName", null);
    });

    test("is 500 when find-or-create throws, and the log line names no id", async () => {
      const SYNTHETIC_ID = "zz0272resolveprobe";
      const chunks: string[] = [];
      const capture = new winston.transports.Stream({
        stream: new Writable({
          write(chunk, _encoding, callback) {
            chunks.push(String(chunk));
            callback();
          },
        }),
      });
      logger.add(capture);
      try {
        currentRepo = mockRepo({
          resolveOrCreatePlayer: jest
            .fn()
            .mockRejectedValue(new Error("db down")),
        });
        const res = await resolve({
          platform: "yandex_games",
          platformUserId: SYNTHETIC_ID,
        });
        expect(res.status).toBe(500);
        expect(res.body).toEqual({ error: "internal_error" });
      } finally {
        logger.remove(capture);
      }
      const logged = chunks.join("\n");
      expect(logged).toContain("/internal/v1/players/resolve");
      expect(logged).not.toContain(SYNTHETIC_ID);
      expect(logged).not.toContain(PLAYER_ID);
    });
  });

  // ── Task 0332 (ADR-124): the resolve vouches for a forwarded session token ──
  describe("POST /internal/v1/players/resolve — session vouch (task 0332)", () => {
    const OTHER_PLAYER_ID = "11111111-2222-4333-8444-555555555555";
    const SENTINEL = "zz0332-sentinel-session-token";

    function vouchApp(repo: ProfileRepo, vouches: string[] = []) {
      const metrics = {
        ...noopProfileMetrics,
        resolveVouch: (outcome: string) => vouches.push(outcome),
      } as ProfileMetrics;
      return createApp(
        repo,
        undefined,
        undefined,
        undefined,
        TEST_SESSION_CONFIG,
        { metrics },
      );
    }

    function resolveWith(
      app: ReturnType<typeof vouchApp>,
      sessionToken?: unknown,
    ) {
      return withSupertest(app, async (agent) =>
        agent
          .post("/internal/v1/players/resolve")
          .set("authorization", `Bearer ${TOKEN}`)
          .send({
            platform: "yandex_games",
            platformUserId: "yandex-1",
            ...(sessionToken !== undefined ? { sessionToken } : {}),
          }),
      );
    }

    /** The bare token (no "Bearer " prefix) the game server forwards. */
    function sessionTokenFor(
      playerId: string,
      options: { verified?: boolean; nowMs?: number; secret?: string } = {},
    ): string {
      return bearerFor(playerId, options).slice("Bearer ".length);
    }

    test("a valid vfy:true token of the resolved player answers verified:true", async () => {
      const vouches: string[] = [];
      const res = await resolveWith(
        vouchApp(mockRepo(), vouches),
        sessionTokenFor(PLAYER_ID, { verified: true }),
      );
      expect(res.status).toBe(200);
      expect(res.body).toEqual({
        playerId: PLAYER_ID,
        isCitizen: true,
        displayName: "Commander",
        verified: true,
      });
      expect(vouches).toEqual(["verified"]);
    });

    test.each([
      [
        "another player's verified token",
        () => sessionTokenFor(OTHER_PLAYER_ID, { verified: true }),
        "other_player",
      ],
      [
        "a vfy:false token",
        () => sessionTokenFor(PLAYER_ID, { verified: false }),
        "unverified_session",
      ],
      [
        "an expired token",
        () =>
          sessionTokenFor(PLAYER_ID, {
            verified: true,
            nowMs: Date.now() - 2 * 86_400_000,
          }),
        "expired",
      ],
      [
        "a tampered token",
        () => `${sessionTokenFor(PLAYER_ID, { verified: true })}x`,
        "invalid",
      ],
      [
        "a token signed with another secret",
        () =>
          sessionTokenFor(PLAYER_ID, {
            verified: true,
            secret: "0332-other-session-secret-fedcba9876543210",
          }),
        "invalid",
      ],
    ])(
      "%s answers verified:false and counts the outcome",
      async (_label, makeToken, outcome) => {
        const vouches: string[] = [];
        const res = await resolveWith(
          vouchApp(mockRepo(), vouches),
          makeToken(),
        );
        expect(res.status).toBe(200);
        expect(res.body.verified).toBe(false);
        expect(res.body.playerId).toBe(PLAYER_ID);
        expect(vouches).toEqual([outcome]);
      },
    );

    test("no token answers verified:false and counts absent", async () => {
      const vouches: string[] = [];
      const res = await resolveWith(vouchApp(mockRepo(), vouches));
      expect(res.status).toBe(200);
      expect(res.body.verified).toBe(false);
      expect(vouches).toEqual(["absent"]);
    });

    test("a box with no session secret answers verified:false and counts no_secret", async () => {
      const vouches: string[] = [];
      const metrics = {
        ...noopProfileMetrics,
        resolveVouch: (outcome: string) => vouches.push(outcome),
      } as ProfileMetrics;
      const res = await resolveWith(
        createApp(mockRepo(), undefined, undefined, undefined, undefined, {
          metrics,
        }),
        sessionTokenFor(PLAYER_ID, { verified: true }),
      );
      expect(res.status).toBe(200);
      expect(res.body.verified).toBe(false);
      expect(vouches).toEqual(["no_secret"]);
    });

    // A 4xx is final for the game server: a bad token must never cost the player
    // the resolve (their XP id, the ★ and the approved name).
    test.each([
      ["over-long", "t".repeat(1025)],
      ["empty", ""],
      ["a number", 42],
      ["an object", { token: "x" }],
      ["null", null],
    ])(
      "a malformed sessionToken (%s) still answers 200 with playerId and isCitizen",
      async (_label, sessionToken) => {
        const vouches: string[] = [];
        const repo = mockRepo();
        const res = await resolveWith(vouchApp(repo, vouches), sessionToken);
        expect(res.status).toBe(200);
        expect(res.body).toEqual({
          playerId: PLAYER_ID,
          isCitizen: true,
          displayName: "Commander",
          verified: false,
        });
        expect(vouches).toEqual(["absent"]);
        expect(repo.resolveOrCreatePlayer).toHaveBeenCalledWith(
          "yandex_games",
          "yandex-1",
          "game_server",
        );
      },
    );

    test("records exactly one outcome per resolve", async () => {
      const vouches: string[] = [];
      const app = vouchApp(mockRepo(), vouches);
      await resolveWith(app);
      await resolveWith(app, sessionTokenFor(PLAYER_ID, { verified: true }));
      await resolveWith(app, sessionTokenFor(PLAYER_ID, { verified: false }));
      expect(vouches).toEqual(["absent", "verified", "unverified_session"]);
    });

    test("the token never reaches the repository", async () => {
      const repo = mockRepo();
      await resolveWith(vouchApp(repo), SENTINEL);
      const calls = JSON.stringify(
        (repo.resolveOrCreatePlayer as jest.Mock).mock.calls,
      );
      expect(calls).not.toContain(SENTINEL);
    });

    test("a failed resolve records no outcome and its log line never contains the token", async () => {
      const chunks: string[] = [];
      const capture = new winston.transports.Stream({
        stream: new Writable({
          write(chunk, _encoding, callback) {
            chunks.push(String(chunk));
            callback();
          },
        }),
      });
      const vouches: string[] = [];
      logger.add(capture);
      try {
        const repo = mockRepo({
          resolveOrCreatePlayer: jest
            .fn()
            .mockRejectedValue(new Error("db down")),
        });
        const res = await resolveWith(vouchApp(repo, vouches), SENTINEL);
        expect(res.status).toBe(500);
      } finally {
        logger.remove(capture);
      }
      expect(vouches).toEqual([]);
      const logged = chunks.join("\n");
      expect(logged).toContain("/internal/v1/players/resolve");
      expect(logged).not.toContain(SENTINEL);
    });
  });

  describe("POST /internal/v1/players/resolve — requested pattern (0530)", () => {
    const productId = "test_durable_item";
    const policy: PatternAccessPolicy = {
      stripes_v: { kind: "free", enabled: true },
      diagonal: { kind: "paid", enabled: true, productId },
      circuit_board: {
        kind: "paid",
        enabled: true,
        productId: "test_other_item",
      },
      mountain_ridge: { kind: "paid", enabled: true, productId: null },
    };
    const selection = { patternName: "diagonal" };
    const token = (playerId = PLAYER_ID, verified = true, nowMs = Date.now()) =>
      bearerFor(playerId, { verified, nowMs }).slice("Bearer ".length);

    function resolve(
      repo: ProfileRepo,
      requestedPattern: unknown,
      sessionToken: unknown,
      timeout?: { deadline: number },
    ) {
      return withSupertest(
        createApp(repo, undefined, undefined, undefined, TEST_SESSION_CONFIG, {
          patternAccessPolicy: policy,
        }),
        async (agent) => {
          const req = agent
            .post("/internal/v1/players/resolve")
            .set("authorization", `Bearer ${TOKEN}`)
            .send({
              platform: "yandex_games",
              platformUserId: "yandex-1",
              requestedPattern,
              sessionToken,
            });
          return timeout ? req.timeout(timeout) : req;
        },
      );
    }

    test("even a verified owner session cannot probe the internal route without service authentication", async () => {
      const owns = jest.fn().mockResolvedValue(true);
      const repo = mockRepo({ hasMappedEntitlement: owns });
      const res = await withSupertest(
        createApp(repo, undefined, undefined, undefined, TEST_SESSION_CONFIG, {
          patternAccessPolicy: policy,
        }),
        async (agent) =>
          agent.post("/internal/v1/players/resolve").send({
            platform: "yandex_games",
            platformUserId: "yandex-1",
            requestedPattern: selection,
            sessionToken: token(),
          }),
      );
      expect(res.status).toBe(401);
      expect(res.body).toEqual({ error: "unauthorized" });
      expect(repo.resolveOrCreatePlayer).not.toHaveBeenCalled();
      expect(owns).not.toHaveBeenCalled();
    });

    test("verified holder receives only the exact paid pattern decision bounded by session expiry", async () => {
      const now = Date.now();
      const owns = jest.fn().mockResolvedValue(true);
      const res = await resolve(
        mockRepo({ hasMappedEntitlement: owns }),
        selection,
        token(PLAYER_ID, true, now),
      );
      expect(res.status).toBe(200);
      expect(owns).toHaveBeenCalledTimes(1);
      expect(owns).toHaveBeenCalledWith(
        "yandex_games",
        "yandex-1",
        PLAYER_ID,
        productId,
      );
      expect(res.body).toEqual({
        playerId: PLAYER_ID,
        isCitizen: true,
        displayName: "Commander",
        verified: true,
        patternDecision: {
          ...selection,
          productId,
          expiresAtMs: (Math.floor(now / 1000) + 86400) * 1000,
        },
      });
    });

    test("a different durable product or no matching entitlement is denied without private details", async () => {
      const owns = jest.fn(
        async (_platform, _external, _internal, product) =>
          product === productId,
      );
      const res = await resolve(
        mockRepo({ hasMappedEntitlement: owns }),
        { patternName: "circuit_board" },
        token(),
      );
      expect(owns).toHaveBeenCalledWith(
        "yandex_games",
        "yandex-1",
        PLAYER_ID,
        "test_other_item",
      );
      expect(res.status).toBe(200);
      expect(res.body).toEqual({
        playerId: PLAYER_ID,
        isCitizen: true,
        displayName: "Commander",
        verified: true,
      });
    });

    test.each([
      ["absent", () => undefined],
      ["unverified", () => token(PLAYER_ID, false)],
      ["expired", () => token(PLAYER_ID, true, Date.now() - 86_400_000)],
      ["other player", () => token("11111111-2222-4333-8444-555555555555")],
      ["tampered", () => token() + "x"],
    ])("%s session never probes ownership", async (_label, session) => {
      const owns = jest.fn().mockResolvedValue(true);
      const res = await resolve(
        mockRepo({ hasMappedEntitlement: owns }),
        selection,
        session(),
      );
      expect(res.status).toBe(200);
      expect(res.body.verified).toBe(false);
      expect(res.body).not.toHaveProperty("patternDecision");
      expect(owns).not.toHaveBeenCalled();
    });

    test.each([
      undefined,
      { patternName: "stripes_v" },
      { patternName: "unknown" },
      { patternName: "mountain_ridge" },
      { ...selection, patternColorPaletteName: "global" },
      { ...selection, productId },
    ])("selection %p never probes ownership", async (requestedPattern) => {
      const owns = jest.fn().mockResolvedValue(true);
      const res = await resolve(
        mockRepo({ hasMappedEntitlement: owns }),
        requestedPattern,
        token(),
      );
      expect(res.status).toBe(200);
      expect(res.body.verified).toBe(true);
      expect(res.body).not.toHaveProperty("patternDecision");
      expect(owns).not.toHaveBeenCalled();
    });

    test("an explicitly disabled paid pattern never probes ownership", async () => {
      const owns = jest.fn().mockResolvedValue(true);
      const res = await withSupertest(
        createApp(
          mockRepo({ hasMappedEntitlement: owns }),
          undefined,
          undefined,
          undefined,
          TEST_SESSION_CONFIG,
          {
            patternAccessPolicy: {
              diagonal: { ...policy.diagonal!, enabled: false },
            },
          },
        ),
        async (agent) =>
          agent
            .post("/internal/v1/players/resolve")
            .set("authorization", `Bearer ${TOKEN}`)
            .send({
              platform: "yandex_games",
              platformUserId: "yandex-1",
              requestedPattern: selection,
              sessionToken: token(),
            }),
      );
      expect(res.status).toBe(200);
      expect(res.body).not.toHaveProperty("patternDecision");
      expect(owns).not.toHaveBeenCalled();
    });

    test("an authorization read failure preserves resolve and does not log private details", async () => {
      const chunks: string[] = [];
      const capture = new winston.transports.Stream({
        stream: new Writable({
          write(chunk, _encoding, callback) {
            chunks.push(String(chunk));
            callback();
          },
        }),
      });
      const session = token();
      const owns = jest
        .fn()
        .mockRejectedValue(new Error(`${PLAYER_ID} ${session} ${productId}`));
      logger.add(capture);
      try {
        const res = await resolve(
          mockRepo({ hasMappedEntitlement: owns }),
          selection,
          session,
        );
        expect(res.status).toBe(200);
        expect(res.body).toEqual({
          playerId: PLAYER_ID,
          isCitizen: true,
          displayName: "Commander",
          verified: true,
        });
      } finally {
        logger.remove(capture);
      }
      const logged = chunks.join("\n");
      expect(logged).toContain("pattern authorization unavailable");
      for (const privateValue of [PLAYER_ID, session, productId]) {
        expect(logged).not.toContain(privateValue);
      }
    });

    test("a stalled optional ownership read still returns the verified citizen identity", async () => {
      let finish!: (owned: boolean) => void;
      const owns = jest.fn(
        () =>
          new Promise<boolean>((resolve) => {
            finish = resolve;
          }),
      );
      try {
        const res = await resolve(
          mockRepo({ hasMappedEntitlement: owns }),
          selection,
          token(),
          { deadline: 2000 },
        );
        expect(owns).toHaveBeenCalledTimes(1);
        expect(res.status).toBe(200);
        expect(res.body).toEqual({
          playerId: PLAYER_ID,
          isCitizen: true,
          displayName: "Commander",
          verified: true,
        });
      } finally {
        finish?.(true);
      }
    });

    test("timed-out ownership reads retain their capacity until SQL settles", async () => {
      type OwnershipResult = { rows: { owned: boolean }[] };
      const pending: {
        resolve: (result: OwnershipResult) => void;
        reject: (error: Error) => void;
      }[] = [];
      const query = jest.fn(
        () =>
          new Promise<OwnershipResult>((resolve, reject) => {
            pending.push({ resolve, reject });
          }),
      );
      const identities = new PlayerIdentityRepository({
        query,
      } as unknown as Pool);
      const repo = mockRepo({
        hasMappedEntitlement: (...args) =>
          identities.hasMappedEntitlement(...args),
      });
      const expectedIdentity = {
        playerId: PLAYER_ID,
        isCitizen: true,
        displayName: "Commander",
        verified: true,
      };
      try {
        const responses = await Promise.all(
          Array.from({ length: 10 }, () =>
            resolve(repo, selection, token(), { deadline: 2000 }),
          ),
        );
        for (const response of responses) {
          expect(response.status).toBe(200);
          expect(response.body).toEqual(expectedIdentity);
        }
        expect(query).toHaveBeenCalledTimes(2);

        const saturated = await resolve(repo, selection, token());
        expect(saturated.body).toEqual(expectedIdentity);
        expect(query).toHaveBeenCalledTimes(2);

        pending[0].resolve({ rows: [{ owned: true }] });
        pending[1].reject(new Error("ownership read failed"));
        await Promise.resolve();
        const recovered = Array.from({ length: 2 }, () =>
          identities.hasMappedEntitlement(
            "yandex_games",
            "yandex-1",
            PLAYER_ID,
            productId,
          ),
        );
        expect(query).toHaveBeenCalledTimes(4);
        pending[2].resolve({ rows: [{ owned: true }] });
        pending[3].resolve({ rows: [{ owned: true }] });
        await expect(Promise.all(recovered)).resolves.toEqual([true, true]);

        query.mockResolvedValue({ rows: [{ owned: true }] });
        const granted = await resolve(repo, selection, token());
        expect(granted.status).toBe(200);
        expect(granted.body.patternDecision).toMatchObject({
          ...selection,
          productId,
        });
        for (const response of responses) {
          expect(response.body).toEqual(expectedIdentity);
        }
      } finally {
        for (const operation of pending) operation.resolve({ rows: [] });
      }
    });

    test("a slow identity read leaves no optional ownership wait", async () => {
      const repo = mockRepo({
        hasMappedEntitlement: jest.fn().mockResolvedValue(true),
      });
      const originalResolve = repo.resolveOrCreatePlayer;
      repo.resolveOrCreatePlayer = async (...args) => {
        await new Promise<void>((resolve) => setTimeout(resolve, 600));
        return originalResolve(...args);
      };
      const res = await resolve(repo, selection, token());
      expect(res.status).toBe(200);
      expect(res.body).toEqual({
        playerId: PLAYER_ID,
        isCitizen: true,
        displayName: "Commander",
        verified: true,
      });
      expect(repo.hasMappedEntitlement).not.toHaveBeenCalled();
    });

    test("expiry while ownership is being read denies the pattern", async () => {
      const now = Date.now();
      const owns = jest.fn(async () => {
        jest.spyOn(Date, "now").mockReturnValue(now + 86_400_000);
        return true;
      });
      try {
        const res = await resolve(
          mockRepo({ hasMappedEntitlement: owns }),
          selection,
          token(PLAYER_ID, true, now),
        );
        expect(res.status).toBe(200);
        expect(res.body).not.toHaveProperty("patternDecision");
        expect(owns).toHaveBeenCalledTimes(1);
      } finally {
        jest.restoreAllMocks();
      }
    });
  });

  // S3 removed the upsert route: a caller still on it must see it is gone.
  test("POST /internal/v1/profile/upsert is gone (404)", async () => {
    const repo = mockRepo();
    const res = await withSupertest(createApp(repo), async (agent) =>
      agent
        .post("/internal/v1/profile/upsert")
        .set("authorization", `Bearer ${TOKEN}`)
        .send({ yandexPlayerId: "yandex-1", persistentId: "pid-1" }),
    );
    expect(res.status).toBe(404);
    expect(repo.resolveOrCreatePlayer).not.toHaveBeenCalled();
  });

  // ── POST /internal/v1/credit (keyed by playerId since task 0272) ──────────
  const OTHER_PLAYER_ID = "0b6f8a52-3c1e-4d7a-9f10-2a4b6c8d0e2f";

  test("POST /internal/v1/credit is 401 without a token", async () => {
    const res = await withSupertest(createApp(mockRepo()), async (agent) =>
      agent.post("/internal/v1/credit").send({
        credits: [{ gameId: "g1", playerId: PLAYER_ID, xpAwarded: 10 }],
      }),
    );
    expect(res.status).toBe(401);
  });

  test("POST /internal/v1/credit is 400 on a malformed body", async () => {
    const res = await withSupertest(createApp(mockRepo()), async (agent) =>
      agent
        .post("/internal/v1/credit")
        .set("authorization", `Bearer ${TOKEN}`)
        .send({ credits: [] }),
    );
    expect(res.status).toBe(400);
  });

  test("POST /internal/v1/credit is 400 on the legacy yandexPlayerId-keyed body", async () => {
    const repo = mockRepo();
    const res = await withSupertest(createApp(repo), async (agent) =>
      agent
        .post("/internal/v1/credit")
        .set("authorization", `Bearer ${TOKEN}`)
        .send({
          credits: [{ gameId: "g1", yandexPlayerId: "y1", xpAwarded: 10 }],
        }),
    );
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: "bad_request" });
    expect(repo.creditMatchXp).not.toHaveBeenCalled();
  });

  test("POST /internal/v1/credit credits by playerId directly, never through an identity lookup", async () => {
    const creditMatchXp = jest
      .fn()
      .mockResolvedValueOnce({
        status: "credited",
        citizenshipNewlyGranted: true,
      })
      .mockResolvedValueOnce({
        status: "duplicate",
        citizenshipNewlyGranted: false,
      });
    const repo = mockRepo({ creditMatchXp });
    const res = await withSupertest(createApp(repo), async (agent) =>
      agent
        .post("/internal/v1/credit")
        .set("authorization", `Bearer ${TOKEN}`)
        .send({
          credits: [
            { gameId: "g1", playerId: PLAYER_ID, xpAwarded: 10 },
            { gameId: "g1", playerId: OTHER_PLAYER_ID, xpAwarded: 10 },
          ],
        }),
    );
    expect(res.status).toBe(200);
    // Status-only wire contract: citizenshipNewlyGranted never leaks into the
    // response — it has no consumer on the game server.
    expect(res.body.results).toEqual([
      { gameId: "g1", playerId: PLAYER_ID, status: "credited" },
      { gameId: "g1", playerId: OTHER_PLAYER_ID, status: "duplicate" },
    ]);
    expect(creditMatchXp).toHaveBeenNthCalledWith(1, "g1", PLAYER_ID, 10);
    expect(creditMatchXp).toHaveBeenNthCalledWith(2, "g1", OTHER_PLAYER_ID, 10);
    expect(repo.findPlayerByIdentity).not.toHaveBeenCalled();
    expect(repo.resolveOrCreatePlayer).not.toHaveBeenCalled();
  });

  test("POST /internal/v1/credit passes the repository's no_profile through", async () => {
    const repo = mockRepo({
      creditMatchXp: jest.fn().mockResolvedValue({
        status: "no_profile",
        citizenshipNewlyGranted: false,
      }),
    });
    const res = await withSupertest(createApp(repo), async (agent) =>
      agent
        .post("/internal/v1/credit")
        .set("authorization", `Bearer ${TOKEN}`)
        .send({
          credits: [{ gameId: "g1", playerId: PLAYER_ID, xpAwarded: 10 }],
        }),
    );
    expect(res.status).toBe(200);
    expect(res.body.results).toEqual([
      { gameId: "g1", playerId: PLAYER_ID, status: "no_profile" },
    ]);
    expect(repo.resolveOrCreatePlayer).not.toHaveBeenCalled();
  });

  test("POST /internal/v1/credit reports per-item error without failing the batch", async () => {
    const creditMatchXp = jest
      .fn()
      .mockResolvedValueOnce({
        status: "credited",
        citizenshipNewlyGranted: false,
      })
      .mockRejectedValueOnce(new Error("boom"));
    const repo = mockRepo({ creditMatchXp });
    const res = await withSupertest(createApp(repo), async (agent) =>
      agent
        .post("/internal/v1/credit")
        .set("authorization", `Bearer ${TOKEN}`)
        .send({
          credits: [
            { gameId: "g1", playerId: PLAYER_ID, xpAwarded: 10 },
            { gameId: "g2", playerId: OTHER_PLAYER_ID, xpAwarded: 10 },
          ],
        }),
    );
    expect(res.status).toBe(200);
    expect(res.body.results[0].status).toBe("credited");
    expect(res.body.results[1].status).toBe("error");
  });

  // Task 0017 verification 6 (forged citizenship): no inbound body may flip
  // is_citizen / citizenship_earned_at.
  test("POST /internal/v1/credit ignores forged citizenship fields in credit items", async () => {
    const creditMatchXp = jest.fn().mockResolvedValue({
      status: "credited",
      citizenshipNewlyGranted: false,
    });
    const repo = mockRepo({ creditMatchXp });
    const res = await withSupertest(createApp(repo), async (agent) =>
      agent
        .post("/internal/v1/credit")
        .set("authorization", `Bearer ${TOKEN}`)
        .send({
          credits: [
            {
              gameId: "g1",
              playerId: PLAYER_ID,
              xpAwarded: 10,
              is_citizen: true,
              citizenship_earned_at: "2020-01-01T00:00:00.000Z",
            },
          ],
        }),
    );
    expect(res.status).toBe(200);
    // Positional contract args only — forged fields never reach the repository.
    expect(creditMatchXp).toHaveBeenCalledWith("g1", PLAYER_ID, 10);
    expect(res.body.results[0]).toEqual({
      gameId: "g1",
      playerId: PLAYER_ID,
      status: "credited",
    });
  });

  // ADR-113 hard rule: the internal id never reaches a CLIENT, and no platform id
  // or retired identity field rides along either. The internal (service-auth'd)
  // responses may carry a playerId (ADR-113 point 3) — but never the retired fields.
  test("no response body carries yandex_player_id or persistent_id; public bodies carry no uuid-shaped id", async () => {
    const repo = mockRepo({
      getProfile: jest.fn().mockResolvedValue(fullProfile()),
    });
    const app = appWithSession(repo);
    const publicResponses = [
      await withSupertest(app, async (agent) =>
        agent.get("/v1/profile").set("Authorization", CALLER),
      ),
    ];
    const internalResponses = [
      await withSupertest(app, async (agent) =>
        agent
          .post("/internal/v1/players/resolve")
          .set("authorization", `Bearer ${TOKEN}`)
          .send({ platform: "yandex_games", platformUserId: "yandex-1" }),
      ),
      await withSupertest(app, async (agent) =>
        agent
          .post("/internal/v1/credit")
          .set("authorization", `Bearer ${TOKEN}`)
          .send({
            credits: [{ gameId: "g1", playerId: PLAYER_ID, xpAwarded: 10 }],
          }),
      ),
    ];
    for (const res of [...publicResponses, ...internalResponses]) {
      expect(res.status).toBe(200);
      const text = JSON.stringify(res.body);
      expect(text).not.toContain("yandex_player_id");
      expect(text).not.toContain("persistent_id");
      expect(text).not.toContain("yandex-1");
    }
    for (const res of publicResponses) {
      expect(JSON.stringify(res.body)).not.toMatch(UUID_SHAPE);
    }
  });
});

// Task 0496: the owner view's `entitlements`, read soft — a profile deploy
// serves this route before migration 010 exists on the box.
describe("GET /v1/profile — owned durable items (task 0496)", () => {
  function paymentsWith(listEntitlements: jest.Mock): PaymentsRepo {
    return {
      createIntent: jest.fn(),
      findIntent: jest.fn(),
      getProcessedPurchase: jest.fn(),
      grantPaidPurchase: jest.fn(),
      listEntitlements,
      recordHolderSighting: jest.fn(),
    };
  }

  function readAs(listEntitlements: jest.Mock, verified: boolean) {
    const repo = mockRepo({
      getProfile: jest.fn().mockResolvedValue(fullProfile()),
    });
    const app = createApp(
      repo,
      {
        paymentsRepo: paymentsWith(listEntitlements),
        yandexPaymentsSecret: "s",
      },
      undefined,
      undefined,
      TEST_SESSION_CONFIG,
    );
    return withSupertest(app, async (agent) =>
      agent
        .get("/v1/profile")
        .set("Authorization", bearerFor(PLAYER_ID, { verified })),
    );
  }

  test("a verified read carries the owned list", async () => {
    const list = jest.fn().mockResolvedValue(["test_durable_item"]);
    const res = await readAs(list, true);
    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      ...fullProfile(),
      entitlements: ["test_durable_item"],
    });
    expect(list).toHaveBeenCalledWith(PLAYER_ID);
  });

  test("an unverified read runs the same query but never carries the key", async () => {
    const list = jest.fn().mockResolvedValue(["test_durable_item"]);
    const res = await readAs(list, false);
    expect(res.status).toBe(200);
    expect(res.body).toEqual(toPublicProfile(fullProfile()));
    expect(list).toHaveBeenCalledWith(PLAYER_ID);
  });

  test("a read that throws → 200, owner view without the key (unknown)", async () => {
    const list = jest.fn().mockRejectedValue(new Error("no such table"));
    const res = await readAs(list, true);
    expect(res.status).toBe(200);
    expect(res.body).toEqual(fullProfile());
    expect(res.body).not.toHaveProperty("entitlements");
  });

  test("without payments wired the owner view has no key", async () => {
    const repo = mockRepo({
      getProfile: jest.fn().mockResolvedValue(fullProfile()),
    });
    const res = await withSupertest(appWithSession(repo), async (agent) =>
      agent
        .get("/v1/profile")
        .set("Authorization", bearerFor(PLAYER_ID, { verified: true })),
    );
    expect(res.status).toBe(200);
    expect(res.body).not.toHaveProperty("entitlements");
  });
});
