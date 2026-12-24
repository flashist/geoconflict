// Route tests for POST /v1/login (task 0271, S2) over a mocked ProfileRepo —
// same harness as Routes.test.ts. The DB-backed race lives in
// tests/integration/Login.it.test.ts.

import { LoginResponseSchema } from "../../src/core/profile/LoginContract";
import type { PlayerProfile } from "../../src/core/profile/PlayerProfile";
import {
  createApp,
  type AppOptions,
  type NameChangeRepo,
  type ProfileRepo,
} from "../../src/profile-server/Routes";
import { toPublicProfile } from "../../src/profile-server/PublicProjection";
import { verifySessionToken } from "../../src/profile-server/SessionToken";
import { withSupertest } from "../util/withSupertest";

const SECRET = "0271-login-test-secret-0123456789abcdef";
const PLAYER_ID = "0b6f8a52-3c1e-4d7a-9f10-2a4b6c8d0e1f";
const PLATFORM_USER_ID = "zz0271-login-synthetic";
const UUID_SHAPE =
  /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i;

function fullProfile(): PlayerProfile {
  return {
    schema_version: 1,
    xp: 40,
    is_citizen: false,
    is_paid_citizen: true,
    citizenship_earned_at: null,
    citizenship_purchased_at: "2026-09-01T00:00:00.000Z",
    display_name: null,
    created_at: "2026-09-01T00:00:00.000Z",
    updated_at: "2026-09-01T00:00:00.000Z",
  };
}

function mockRepo(
  created: boolean,
  overrides: Partial<ProfileRepo> = {},
): ProfileRepo {
  return {
    ping: jest.fn().mockResolvedValue(undefined),
    getProfile: jest.fn().mockResolvedValue(null),
    creditMatchXp: jest.fn(),
    findPlayerByIdentity: jest.fn().mockResolvedValue(null),
    resolveExistingPlayer: jest.fn().mockResolvedValue(null),
    resolveOrCreatePlayer: jest.fn().mockResolvedValue({
      playerId: PLAYER_ID,
      created,
      profile: fullProfile(),
    }),
    hasXpGrant: jest.fn().mockResolvedValue(false),
    ...overrides,
  };
}

function appWith(
  repo: ProfileRepo,
  secret: string | null = SECRET,
  nameChange?: NameChangeRepo,
  options?: AppOptions,
) {
  return createApp(
    repo,
    undefined,
    undefined,
    nameChange,
    secret === null ? undefined : { secret },
    options,
  );
}

const BODY = { platform: "yandex_games", platformUserId: PLATFORM_USER_ID };

describe("POST /v1/login", () => {
  test("200 — contract-valid body, created passed through, public profile, no-store, a token for the player", async () => {
    const repo = mockRepo(true);
    const res = await withSupertest(appWith(repo), async (agent) =>
      agent.post("/v1/login").send(BODY),
    );
    expect(res.status).toBe(200);
    const body = LoginResponseSchema.parse(res.body);
    expect(body.created).toBe(true);
    expect(res.body.profile).not.toHaveProperty("is_paid_citizen");
    expect(res.body.profile).not.toHaveProperty("citizenship_purchased_at");
    expect(JSON.stringify(res.body.profile)).not.toMatch(UUID_SHAPE);
    expect(JSON.stringify(res.body)).not.toContain(PLATFORM_USER_ID);
    expect(res.headers["cache-control"]).toBe("no-store");
    const verified = verifySessionToken(SECRET, body.session.token);
    expect(verified.status).toBe("ok");
    expect(verified.status === "ok" && verified.claims.pid).toBe(PLAYER_ID);
    expect(repo.resolveOrCreatePlayer).toHaveBeenCalledWith(
      "yandex_games",
      PLATFORM_USER_ID,
      "login",
    );
  });

  test("created:false is passed through", async () => {
    const res = await withSupertest(appWith(mockRepo(false)), async (agent) =>
      agent.post("/v1/login").send(BODY),
    );
    expect(res.status).toBe(200);
    expect(res.body.created).toBe(false);
  });

  test("an existing player's pending name change rides on the profile, like GET /v1/profile", async () => {
    const nameChange: NameChangeRepo = {
      requestNameChange: jest.fn(),
      cancelNameChange: jest.fn(),
      dismissRejection: jest.fn(),
      decideNameChange: jest.fn(),
      clearDisplayName: jest.fn(),
      getLatestState: jest.fn().mockResolvedValue({
        status: "pending",
        requested_name: "NewName",
        decided_at: null,
      }),
    };
    const res = await withSupertest(
      appWith(mockRepo(false), SECRET, nameChange),
      async (agent) => agent.post("/v1/login").send(BODY),
    );
    expect(res.status).toBe(200);
    expect(res.body.profile.name_change).toEqual({
      status: "pending",
      requested_name: "NewName",
      decided_at: null,
    });
    expect(nameChange.getLatestState).toHaveBeenCalledWith(PLAYER_ID);
  });

  describe("grantChecks.tenure", () => {
    test("a created player is pending without querying grants", async () => {
      const repo = mockRepo(true);
      const res = await withSupertest(appWith(repo), async (agent) =>
        agent.post("/v1/login").send(BODY),
      );
      expect(res.body.grantChecks).toEqual({ tenure: "pending" });
      expect(repo.hasXpGrant).not.toHaveBeenCalled();
    });

    test("an existing player with a tenure grant row is done", async () => {
      const repo = mockRepo(false, {
        hasXpGrant: jest.fn().mockResolvedValue(true),
      });
      const res = await withSupertest(appWith(repo), async (agent) =>
        agent.post("/v1/login").send(BODY),
      );
      expect(res.body.grantChecks).toEqual({ tenure: "done" });
      expect(repo.hasXpGrant).toHaveBeenCalledWith(PLAYER_ID, "tenure");
    });

    test("an existing player without one is pending", async () => {
      const repo = mockRepo(false);
      const res = await withSupertest(appWith(repo), async (agent) =>
        agent.post("/v1/login").send(BODY),
      );
      expect(res.body.grantChecks).toEqual({ tenure: "pending" });
      expect(repo.hasXpGrant).toHaveBeenCalledWith(PLAYER_ID, "tenure");
    });
  });

  describe("400 bad_request", () => {
    test.each<[string, unknown]>([
      ["missing platform", { platformUserId: PLATFORM_USER_ID }],
      [
        "unknown platform",
        { platform: "web", platformUserId: PLATFORM_USER_ID },
      ],
      ["missing platformUserId", { platform: "yandex_games" }],
      [
        "empty platformUserId",
        { platform: "yandex_games", platformUserId: "" },
      ],
      [
        "129-character platformUserId",
        { platform: "yandex_games", platformUserId: "x".repeat(129) },
      ],
      [
        "non-string platformUserId",
        { platform: "yandex_games", platformUserId: 42 },
      ],
    ])("%s", async (_label, body) => {
      const repo = mockRepo(true);
      const res = await withSupertest(appWith(repo), async (agent) =>
        agent.post("/v1/login").send(body as object),
      );
      expect(res.status).toBe(400);
      expect(res.body).toEqual({ error: "bad_request" });
      expect(repo.resolveOrCreatePlayer).not.toHaveBeenCalled();
    });

    test("128 characters is still accepted", async () => {
      const res = await withSupertest(appWith(mockRepo(true)), async (agent) =>
        agent
          .post("/v1/login")
          .send({ platform: "yandex_games", platformUserId: "x".repeat(128) }),
      );
      expect(res.status).toBe(200);
    });

    test("malformed JSON is a JSON 400 — not Express's HTML error page, not a 500", async () => {
      const repo = mockRepo(true);
      const res = await withSupertest(appWith(repo), async (agent) =>
        agent
          .post("/v1/login")
          .set("Content-Type", "application/json")
          .send('{"platform":"yandex_games","platformUserId": zz0271}'),
      );
      expect(res.status).toBe(400);
      expect(res.headers["content-type"]).toMatch(/application\/json/);
      expect(res.body).toEqual({ error: "bad_request" });
      expect(res.headers["access-control-allow-origin"]).toBe("*");
      expect(repo.resolveOrCreatePlayer).not.toHaveBeenCalled();
    });
  });

  describe("503 session_unavailable — fail closed, before any write", () => {
    test.each([
      ["no session config", null],
      ["an empty secret", ""],
      ["a short secret", "x".repeat(31)],
    ])("%s", async (_label, secret) => {
      const repo = mockRepo(true);
      const res = await withSupertest(appWith(repo, secret), async (agent) =>
        agent.post("/v1/login").send(BODY),
      );
      expect(res.status).toBe(503);
      expect(res.body).toEqual({ error: "session_unavailable" });
      expect(res.headers["access-control-allow-origin"]).toBe("*");
      expect(repo.resolveOrCreatePlayer).not.toHaveBeenCalled();
    });
  });

  test("500 internal_error when the repository throws", async () => {
    const repo = mockRepo(true, {
      resolveOrCreatePlayer: jest.fn().mockRejectedValue(new Error("db down")),
    });
    const res = await withSupertest(appWith(repo), async (agent) =>
      agent.post("/v1/login").send(BODY),
    );
    expect(res.status).toBe(500);
    expect(res.body).toEqual({ error: "internal_error" });
  });

  test("no rate limiter: 100 sequential logins are all 200", async () => {
    await withSupertest(appWith(mockRepo(false)), async (agent) => {
      const statuses: number[] = [];
      for (let i = 0; i < 100; i++) {
        statuses.push((await agent.post("/v1/login").send(BODY)).status);
      }
      expect(statuses.filter((status) => status !== 200)).toEqual([]);
    });
  });

  // ── The login-creation switch (task 0274, S5; owner rulings D3 + the design) ──
  // The lever exists because login proves nothing: anyone asserting an id gets a
  // player row. Off, an EXISTING player must still be able to play — pausing
  // creation is not an outage — and a NEW id must get a clean 503 with NO write.
  describe("the login-creation switch is OFF", () => {
    const offApp = (repo: ProfileRepo) =>
      appWith(repo, SECRET, undefined, { loginCreateEnabled: false });

    test("a known player still logs in, and find-or-create is NEVER called", async () => {
      const repo = mockRepo(false, {
        resolveExistingPlayer: jest.fn().mockResolvedValue({
          playerId: PLAYER_ID,
          created: false,
          profile: fullProfile(),
        }),
      });
      const res = await withSupertest(offApp(repo), async (agent) =>
        agent.post("/v1/login").send(BODY),
      );
      expect(res.status).toBe(200);
      expect(res.body.created).toBe(false);
      expect(repo.resolveExistingPlayer).toHaveBeenCalledWith(
        "yandex_games",
        PLATFORM_USER_ID,
      );
      expect(repo.resolveOrCreatePlayer).not.toHaveBeenCalled();
      // The token still works — an existing player's session is unaffected.
      const verified = verifySessionToken(SECRET, res.body.session.token);
      expect(verified.status === "ok" && verified.claims.pid).toBe(PLAYER_ID);
    });

    test("an unknown id is 503 creation_paused, with CORS, and writes nothing", async () => {
      const repo = mockRepo(true, {
        resolveExistingPlayer: jest.fn().mockResolvedValue(null),
      });
      const res = await withSupertest(offApp(repo), async (agent) =>
        agent.post("/v1/login").send(BODY),
      );
      expect(res.status).toBe(503);
      expect(res.body).toEqual({ error: "creation_paused" });
      // Without this header the client cannot even read the refusal cross-origin.
      expect(res.headers["access-control-allow-origin"]).toBe("*");
      expect(repo.resolveOrCreatePlayer).not.toHaveBeenCalled();
    });

    test("the refusal carries no platform id", async () => {
      const repo = mockRepo(true);
      const res = await withSupertest(offApp(repo), async (agent) =>
        agent.post("/v1/login").send(BODY),
      );
      expect(JSON.stringify(res.body)).not.toContain(PLATFORM_USER_ID);
    });

    test("a repository failure on the find-only path is still a 500, not a paused", async () => {
      const repo = mockRepo(true, {
        resolveExistingPlayer: jest
          .fn()
          .mockRejectedValue(new Error("db down")),
      });
      const res = await withSupertest(offApp(repo), async (agent) =>
        agent.post("/v1/login").send(BODY),
      );
      expect(res.status).toBe(500);
      expect(res.body).toEqual({ error: "internal_error" });
    });

    test("the switch defaults to ON when createApp is given no options", async () => {
      const repo = mockRepo(true);
      const res = await withSupertest(appWith(repo), async (agent) =>
        agent.post("/v1/login").send(BODY),
      );
      expect(res.status).toBe(200);
      expect(repo.resolveOrCreatePlayer).toHaveBeenCalledTimes(1);
      expect(repo.resolveExistingPlayer).not.toHaveBeenCalled();
    });

    describe("answer order", () => {
      test("no usable session secret wins over the switch — 503 session_unavailable, not creation_paused", async () => {
        const repo = mockRepo(true);
        const res = await withSupertest(
          appWith(repo, "", undefined, { loginCreateEnabled: false }),
          async (agent) => agent.post("/v1/login").send(BODY),
        );
        expect(res.status).toBe(503);
        expect(res.body).toEqual({ error: "session_unavailable" });
        expect(repo.resolveExistingPlayer).not.toHaveBeenCalled();
      });

      test("a malformed body wins over the switch — 400 bad_request, no lookup at all", async () => {
        const repo = mockRepo(true);
        const res = await withSupertest(offApp(repo), async (agent) =>
          agent.post("/v1/login").send({ platform: "yandex_games" }),
        );
        expect(res.status).toBe(400);
        expect(res.body).toEqual({ error: "bad_request" });
        expect(repo.resolveExistingPlayer).not.toHaveBeenCalled();
        expect(repo.resolveOrCreatePlayer).not.toHaveBeenCalled();
      });
    });

    test("the INTERNAL game-server resolve still creates — a real match is never gated", async () => {
      const originalToken = process.env.PROFILE_INTERNAL_TOKEN;
      process.env.PROFILE_INTERNAL_TOKEN = "0274-internal-test-token";
      try {
        const repo = mockRepo(true);
        const res = await withSupertest(offApp(repo), async (agent) =>
          agent
            .post("/internal/v1/players/resolve")
            .set("authorization", "Bearer 0274-internal-test-token")
            .send({
              platform: "yandex_games",
              platformUserId: PLATFORM_USER_ID,
            }),
        );
        expect(res.status).toBe(200);
        expect(repo.resolveOrCreatePlayer).toHaveBeenCalledWith(
          "yandex_games",
          PLATFORM_USER_ID,
          "game_server",
        );
        expect(repo.resolveExistingPlayer).not.toHaveBeenCalled();
      } finally {
        process.env.PROFILE_INTERNAL_TOKEN = originalToken;
      }
    });
  });

  // Task 0250 S1, leaks L1/L2: the login's `profile` is the same equalized
  // projection as GET /v1/profile. Valid fixtures only (the one above breaks the
  // is_paid_citizen ⇒ is_citizen invariant on purpose, for the strip test).
  describe("equalized profile (task 0250 S1, L1/L2)", () => {
    const CREATED_AT = "2026-09-01T00:00:00.000Z";
    const paidNotEarned: PlayerProfile = {
      schema_version: 1,
      xp: 30,
      is_citizen: true,
      is_paid_citizen: true,
      citizenship_earned_at: null,
      citizenship_purchased_at: "2026-09-10T00:00:00.000Z",
      display_name: null,
      created_at: CREATED_AT,
      updated_at: "2026-09-10T00:00:00.000Z",
    };
    const earnedAt100: PlayerProfile = {
      schema_version: 1,
      xp: 100,
      is_citizen: true,
      is_paid_citizen: false,
      citizenship_earned_at: "2026-09-12T00:00:00.000Z",
      citizenship_purchased_at: null,
      display_name: null,
      created_at: CREATED_AT,
      updated_at: "2026-09-12T00:00:00.000Z",
    };
    const loginAs = (profile: PlayerProfile) =>
      withSupertest(
        appWith(
          mockRepo(false, {
            resolveOrCreatePlayer: jest.fn().mockResolvedValue({
              playerId: PLAYER_ID,
              created: false,
              profile,
            }),
          }),
        ),
        async (agent) => agent.post("/v1/login").send(BODY),
      );
    const leakL1 = (p: {
      is_citizen: boolean;
      citizenship_earned_at: unknown;
    }) => p.is_citizen && p.citizenship_earned_at === null;
    const leakL2 = (p: { is_citizen: boolean; xp: number }) =>
      p.is_citizen && p.xp < 100;

    test.each([100, 1200])(
      "a paid-not-earned citizen and an earned citizen at %i get identical profiles",
      async (earnedXp) => {
        const paid = await loginAs(paidNotEarned);
        const earned = await loginAs({ ...earnedAt100, xp: earnedXp });
        expect(paid.status).toBe(200);
        expect(earned.status).toBe(200);
        expect(leakL1(paid.body.profile)).toBe(leakL1(earned.body.profile));
        expect(leakL2(paid.body.profile)).toBe(leakL2(earned.body.profile));
        expect(paid.body.profile).toEqual(earned.body.profile);
        expect(paid.body.profile).toMatchObject({
          is_citizen: true,
          xp: 100,
          citizenship_earned_at: null,
          updated_at: CREATED_AT,
        });
      },
    );

    // Task 0250 S3b: an unverified login (no signature checked here — this
    // suite configures no signature secret) still gets EXACTLY the S1 view.
    test.each([
      ["paid-not-earned", paidNotEarned],
      ["earned at 100", earnedAt100],
    ])(
      "an unverified login (%s) → exactly the S1 projection, no paid key, a vfy:false token",
      async (_label, stored) => {
        const res = await loginAs(stored);
        expect(res.status).toBe(200);
        expect(res.body.profile).toEqual(toPublicProfile(stored));
        expect(res.body.profile).not.toHaveProperty("is_paid_citizen");
        expect(res.body.profile).not.toHaveProperty("citizenship_purchased_at");
        expect(JSON.stringify(res.body.profile).length).toBe(
          JSON.stringify(toPublicProfile(stored)).length,
        );
        const verified = verifySessionToken(
          SECRET,
          LoginResponseSchema.parse(res.body).session.token,
        );
        expect(verified.status === "ok" && verified.claims.vfy).toBe(false);
      },
    );
  });

  test("OPTIONS /v1/login is 204 with Authorization allowed and a Max-Age, and touches no repo", async () => {
    const repo = mockRepo(true);
    const res = await withSupertest(appWith(repo), async (agent) =>
      agent
        .options("/v1/login")
        .set("Origin", "https://geoconflict.ru")
        .set("Access-Control-Request-Method", "POST")
        .set("Access-Control-Request-Headers", "content-type, authorization"),
    );
    expect(res.status).toBe(204);
    expect(res.headers["access-control-allow-origin"]).toBe("*");
    expect(res.headers["access-control-allow-methods"]).toContain("POST");
    expect(res.headers["access-control-allow-headers"]).toContain(
      "Authorization",
    );
    expect(res.headers["access-control-max-age"]).toBe("7200");
    expect(repo.resolveOrCreatePlayer).not.toHaveBeenCalled();
  });
});
