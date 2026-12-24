// Route tests for citizen name changes (task 0067) over a mocked NameChangeRepo —
// same harness as InboxRoutes.test.ts / PaymentsRoutes.test.ts.

import {
  createApp,
  type NameChangeRepo,
  type ProfileRepo,
} from "../../src/profile-server/Routes";
import { NameChangeRepository } from "../../src/profile-server/NameChangeRepository";
import { withSupertest } from "../util/withSupertest";
import { TEST_SESSION_CONFIG, bearerFor } from "./support/sessionToken";

const TOKEN = "test-internal-token";
// A Yandex id NO public route accepts any more (task 0273, S4), kept so the
// legacy-removal cases below can send one, plus the internal id every route is
// actually keyed by (task 0270).
const PLAYER = "yandex-1";
const PLAYER_ID = "0b6f8a52-3c1e-4d7a-9f10-2a4b6c8d0e1f";

function mockRepo(profile: Record<string, unknown> | null = null): ProfileRepo {
  return {
    ping: jest.fn().mockResolvedValue(undefined),
    getProfile: jest.fn().mockResolvedValue(profile),
    creditMatchXp: jest.fn(),
    findPlayerByIdentity: jest
      .fn()
      .mockImplementation(async (_platform: string, id: string) =>
        id === PLAYER ? PLAYER_ID : null,
      ),
    resolveExistingPlayer: jest.fn().mockResolvedValue(null),
    resolveOrCreatePlayer: jest.fn(),
    hasXpGrant: jest.fn().mockResolvedValue(false),
  };
}

function mockNameChange(
  overrides: Partial<NameChangeRepo> = {},
): NameChangeRepo {
  return {
    requestNameChange: jest.fn().mockResolvedValue({ status: "ok", id: 1 }),
    cancelNameChange: jest.fn().mockResolvedValue({ status: "ok" }),
    dismissRejection: jest.fn().mockResolvedValue({ status: "ok" }),
    decideNameChange: jest.fn().mockResolvedValue({ status: "ok" }),
    clearDisplayName: jest.fn().mockResolvedValue({ status: "ok" }),
    getLatestState: jest.fn().mockResolvedValue(null),
    ...overrides,
  };
}

/** `null` = build the app WITHOUT a name-change repo (fail-closed path). */
function appWith(
  nameChange: NameChangeRepo | null = mockNameChange(),
  profile: Record<string, unknown> | null = null,
) {
  return createApp(
    mockRepo(profile),
    undefined,
    undefined,
    nameChange ?? undefined,
    TEST_SESSION_CONFIG,
  );
}

// Since task 0273 (S4) the Bearer token is the ONLY way to be a caller.
const CALLER = bearerFor(PLAYER_ID);

const PROFILE_ROW = {
  schema_version: 1,
  xp: 1000,
  is_citizen: true,
  is_paid_citizen: true,
  citizenship_earned_at: "2026-08-01T00:00:00.000Z",
  citizenship_purchased_at: "2026-08-01T00:00:00.000Z",
  display_name: "OldName",
  created_at: "2026-08-01T00:00:00.000Z",
  updated_at: "2026-08-01T00:00:00.000Z",
};

describe("name-change routes", () => {
  const ORIGINAL = process.env.PROFILE_INTERNAL_TOKEN;
  beforeEach(() => {
    process.env.PROFILE_INTERNAL_TOKEN = TOKEN;
  });
  afterEach(() => {
    process.env.PROFILE_INTERNAL_TOKEN = ORIGINAL;
  });

  describe("POST /v1/profile/name-change-request", () => {
    it("400s on a malformed body; 401s with no token (task 0271, D4)", async () => {
      await withSupertest(appWith(), async (agent) =>
        agent
          .post("/v1/profile/name-change-request")
          .set("Authorization", CALLER)
          .send({})
          .expect(400, { error: "bad_request" }),
      );
      await withSupertest(appWith(), async (agent) =>
        agent
          .post("/v1/profile/name-change-request")
          .send({ requestedName: "NewName" })
          .expect(401, { error: "session_invalid" }),
      );
    });

    it("passes the request through and 200s", async () => {
      const nameChange = mockNameChange();
      await withSupertest(appWith(nameChange), async (agent) =>
        agent
          .post("/v1/profile/name-change-request")
          .set("Authorization", CALLER)
          .send({ requestedName: "NewName" })
          .expect(200, { status: "ok" }),
      );
      expect(nameChange.requestNameChange).toHaveBeenCalledWith(
        PLAYER_ID,
        "NewName",
      );
    });

    // Task 0273 (S4), owner ruling D1: a legacy id in the body no longer names a
    // caller — it used to resolve one and answer 403 for an unknown id.
    it("401s a legacy yandexPlayerId body without reaching the repository", async () => {
      const nameChange = mockNameChange();
      await withSupertest(appWith(nameChange), async (agent) =>
        agent
          .post("/v1/profile/name-change-request")
          .send({ yandexPlayerId: PLAYER, requestedName: "NewName" })
          .expect(401, { error: "session_invalid" }),
      );
      expect(nameChange.requestNameChange).not.toHaveBeenCalled();
    });

    // Brief step 1: a direct POST from a non-citizen must be rejected
    // SERVER-side, not merely hidden in the UI.
    it("403s a non-citizen", async () => {
      const nameChange = mockNameChange({
        requestNameChange: jest
          .fn()
          .mockResolvedValue({ status: "not_citizen" }),
      });
      await withSupertest(appWith(nameChange), async (agent) =>
        agent
          .post("/v1/profile/name-change-request")
          .set("Authorization", CALLER)
          .send({ requestedName: "NewName" })
          .expect(403, { error: "not_citizen" }),
      );
    });

    it("400s an invalid name AND names the broken rule", async () => {
      const nameChange = mockNameChange({
        requestNameChange: jest
          .fn()
          .mockResolvedValue({ status: "invalid", violation: "too_short" }),
      });
      await withSupertest(appWith(nameChange), async (agent) =>
        agent
          .post("/v1/profile/name-change-request")
          .set("Authorization", CALLER)
          .send({ requestedName: "ab" })
          .expect(400, { error: "invalid", violation: "too_short" }),
      );
    });

    // Task 0307: the same outcomes through the REAL repository — its trim and
    // its rule check — over a pool that knows only the citizen gate. Any other
    // query (the uniqueness check, the INSERT) throws, so a hostile name that got
    // past validation would fail the test with a 500, not quietly pass.
    describe("hostile names through the real repository (task 0307)", () => {
      function realNameChange() {
        const query = jest.fn(async (sql: string) => {
          if (sql.includes("SELECT is_citizen")) {
            return { rows: [{ is_citizen: true }], rowCount: 1 };
          }
          throw new Error(`unexpected SQL: ${sql}`);
        });
        return {
          repo: new NameChangeRepository({ query } as never),
          query,
        };
      }
      const post = (
        repo: NameChangeRepository,
        requestedName: string,
        expected: object,
      ) =>
        withSupertest(appWith(repo), async (agent) =>
          agent
            .post("/v1/profile/name-change-request")
            .set("Authorization", CALLER)
            .send({ requestedName })
            .expect(400, expected),
        );

      it.each([
        ["<script>", "<script>alert(1)</script>"],
        ["' OR 1=1 --", "' OR 1=1 --"],
      ])(
        "400s %s as invalid_chars, reaching no other SQL",
        async (_l, name) => {
          const { repo, query } = realNameChange();
          await post(repo, name, {
            error: "invalid",
            violation: "invalid_chars",
          });
          expect(query).toHaveBeenCalledTimes(1);
        },
      );

      it("400s the empty name as bad_request, before the repository", async () => {
        const { repo, query } = realNameChange();
        await post(repo, "", { error: "bad_request" });
        expect(query).not.toHaveBeenCalled();
      });

      it("400s an all-space name as too_short (the server trims first)", async () => {
        const { repo } = realNameChange();
        await post(repo, "     ", {
          error: "invalid",
          violation: "too_short",
        });
      });
    });

    it("409s a taken name and a second concurrent request", async () => {
      await withSupertest(
        appWith(
          mockNameChange({
            requestNameChange: jest
              .fn()
              .mockResolvedValue({ status: "name_taken" }),
          }),
        ),
        async (agent) =>
          agent
            .post("/v1/profile/name-change-request")
            .set("Authorization", CALLER)
            .send({ requestedName: "Ivan" })
            .expect(409, { error: "name_taken" }),
      );

      await withSupertest(
        appWith(
          mockNameChange({
            requestNameChange: jest
              .fn()
              .mockResolvedValue({ status: "pending_exists" }),
          }),
        ),
        async (agent) =>
          agent
            .post("/v1/profile/name-change-request")
            .set("Authorization", CALLER)
            .send({ requestedName: "Other" })
            .expect(409, { error: "pending_exists" }),
      );
    });

    it("500s (without leaking) when the repository throws", async () => {
      const nameChange = mockNameChange({
        requestNameChange: jest.fn().mockRejectedValue(new Error("boom")),
      });
      await withSupertest(appWith(nameChange), async (agent) =>
        agent
          .post("/v1/profile/name-change-request")
          .set("Authorization", CALLER)
          .send({ requestedName: "NewName" })
          .expect(500, { error: "internal_error" }),
      );
    });

    it("fails CLOSED with 503 when the feature is unwired", async () => {
      await withSupertest(appWith(null), async (agent) =>
        agent
          .post("/v1/profile/name-change-request")
          .set("Authorization", CALLER)
          .send({ requestedName: "NewName" })
          .expect(503, { error: "name_change_unavailable" }),
      );
    });

    it("answers the CORS preflight with 204 + headers", async () => {
      const res = await withSupertest(appWith(), async (agent) =>
        agent.options("/v1/profile/name-change-request").expect(204),
      );
      expect(res.headers["access-control-allow-origin"]).toBe("*");
      expect(res.headers["access-control-allow-methods"]).toContain("POST");
    });
  });

  // Owner amendment 2 — the vector this closes: a griefer who knows a citizen's
  // non-secret id could otherwise park a pending request the victim can never clear.
  describe("POST /v1/profile/name-change-cancel", () => {
    it("withdraws the caller's own pending request", async () => {
      const nameChange = mockNameChange();
      await withSupertest(appWith(nameChange), async (agent) =>
        agent
          .post("/v1/profile/name-change-cancel")
          .set("Authorization", CALLER)
          .send({})
          .expect(200, { status: "ok" }),
      );
      expect(nameChange.cancelNameChange).toHaveBeenCalledWith(PLAYER_ID);
    });

    // Task 0273 (S4): a legacy id in the body no longer names a caller.
    it("401s a legacy yandexPlayerId body without reaching the repository", async () => {
      const nameChange = mockNameChange();
      await withSupertest(appWith(nameChange), async (agent) =>
        agent
          .post("/v1/profile/name-change-cancel")
          .send({ yandexPlayerId: PLAYER })
          .expect(401, { error: "session_invalid" }),
      );
      expect(nameChange.cancelNameChange).not.toHaveBeenCalled();
    });

    // Task 0271, owner ruling D4: no token is "not logged in".
    it("401s without a token", async () => {
      await withSupertest(appWith(), async (agent) =>
        agent
          .post("/v1/profile/name-change-cancel")
          .send({})
          .expect(401, { error: "session_invalid" }),
      );
    });

    it("403s a non-citizen and 404s when there is nothing pending", async () => {
      await withSupertest(
        appWith(
          mockNameChange({
            cancelNameChange: jest
              .fn()
              .mockResolvedValue({ status: "not_citizen" }),
          }),
        ),
        async (agent) =>
          agent
            .post("/v1/profile/name-change-cancel")
            .set("Authorization", CALLER)
            .send({})
            .expect(403, { error: "not_citizen" }),
      );

      await withSupertest(
        appWith(
          mockNameChange({
            cancelNameChange: jest
              .fn()
              .mockResolvedValue({ status: "no_pending" }),
          }),
        ),
        async (agent) =>
          agent
            .post("/v1/profile/name-change-cancel")
            .set("Authorization", CALLER)
            .send({})
            .expect(404, { error: "no_pending" }),
      );
    });

    it("fails CLOSED with 503 when the feature is unwired", async () => {
      await withSupertest(appWith(null), async (agent) =>
        agent
          .post("/v1/profile/name-change-cancel")
          .set("Authorization", CALLER)
          .send({})
          .expect(503, { error: "name_change_unavailable" }),
      );
    });
  });

  // Task 0314, owner ruling Q1: hide a declined notice, remembered on the server.
  describe("POST /v1/profile/name-change-dismiss", () => {
    it("hides the caller's own declined request and 200s", async () => {
      const nameChange = mockNameChange();
      await withSupertest(appWith(nameChange), async (agent) =>
        agent
          .post("/v1/profile/name-change-dismiss")
          .set("Authorization", CALLER)
          .send({})
          .expect(200, { status: "ok" }),
      );
      expect(nameChange.dismissRejection).toHaveBeenCalledWith(PLAYER_ID);
    });

    it("400s a non-object body before the repository", async () => {
      const nameChange = mockNameChange();
      await withSupertest(appWith(nameChange), async (agent) =>
        agent
          .post("/v1/profile/name-change-dismiss")
          .set("Authorization", CALLER)
          .set("Content-Type", "application/json")
          .send("[1]")
          .expect(400, { error: "bad_request" }),
      );
      expect(nameChange.dismissRejection).not.toHaveBeenCalled();
    });

    it("401s without a token, without reaching the repository", async () => {
      const nameChange = mockNameChange();
      await withSupertest(appWith(nameChange), async (agent) =>
        agent
          .post("/v1/profile/name-change-dismiss")
          .send({})
          .expect(401, { error: "session_invalid" }),
      );
      expect(nameChange.dismissRejection).not.toHaveBeenCalled();
    });

    it("403s a non-citizen", async () => {
      await withSupertest(
        appWith(
          mockNameChange({
            dismissRejection: jest
              .fn()
              .mockResolvedValue({ status: "not_citizen" }),
          }),
        ),
        async (agent) =>
          agent
            .post("/v1/profile/name-change-dismiss")
            .set("Authorization", CALLER)
            .send({})
            .expect(403, { error: "not_citizen" }),
      );
    });

    it("503s with no usable session secret", async () => {
      const nameChange = mockNameChange();
      await withSupertest(
        createApp(mockRepo(), undefined, undefined, nameChange, undefined),
        async (agent) =>
          agent
            .post("/v1/profile/name-change-dismiss")
            .set("Authorization", CALLER)
            .send({})
            .expect(503, { error: "session_unavailable" }),
      );
      expect(nameChange.dismissRejection).not.toHaveBeenCalled();
    });

    it("500s (without leaking) when the repository throws", async () => {
      const res = await withSupertest(
        appWith(
          mockNameChange({
            dismissRejection: jest.fn().mockRejectedValue(new Error("db down")),
          }),
        ),
        async (agent) =>
          agent
            .post("/v1/profile/name-change-dismiss")
            .set("Authorization", CALLER)
            .send({})
            .expect(500),
      );
      expect(res.body).toEqual({ error: "internal_error" });
    });

    it("fails CLOSED with 503 when the feature is unwired", async () => {
      await withSupertest(appWith(null), async (agent) =>
        agent
          .post("/v1/profile/name-change-dismiss")
          .set("Authorization", CALLER)
          .send({})
          .expect(503, { error: "name_change_unavailable" }),
      );
    });

    it("answers the CORS preflight with 204 + headers, and sets CORS on the answer", async () => {
      const preflight = await withSupertest(appWith(), async (agent) =>
        agent.options("/v1/profile/name-change-dismiss").expect(204),
      );
      expect(preflight.headers["access-control-allow-origin"]).toBe("*");
      expect(preflight.headers["access-control-allow-methods"]).toContain(
        "POST",
      );
      const res = await withSupertest(appWith(), async (agent) =>
        agent
          .post("/v1/profile/name-change-dismiss")
          .set("Authorization", CALLER)
          .send({}),
      );
      expect(res.headers["access-control-allow-origin"]).toBe("*");
    });
  });

  describe("POST /internal/v1/name-change/decide", () => {
    it("401s without the internal token — it is NOT player-reachable", async () => {
      await withSupertest(appWith(), async (agent) =>
        agent
          .post("/internal/v1/name-change/decide")
          .send({ playerId: PLAYER_ID, decision: "approve" })
          .expect(401),
      );
    });

    it("approves with a valid token", async () => {
      const nameChange = mockNameChange();
      await withSupertest(appWith(nameChange), async (agent) =>
        agent
          .post("/internal/v1/name-change/decide")
          .set("Authorization", `Bearer ${TOKEN}`)
          .send({ playerId: PLAYER_ID, decision: "approve" })
          .expect(200, { status: "ok" }),
      );
      expect(nameChange.decideNameChange).toHaveBeenCalledWith(
        PLAYER_ID,
        "approve",
        undefined,
        // expectedName is optional on the wire — omitting it keeps the
        // pre-existing behavior (review R1, owner ruling A).
        undefined,
      );
    });

    it("forwards expectedName when the operator sends it", async () => {
      const nameChange = mockNameChange();
      await withSupertest(appWith(nameChange), async (agent) =>
        agent
          .post("/internal/v1/name-change/decide")
          .set("Authorization", `Bearer ${TOKEN}`)
          .send({
            playerId: PLAYER_ID,
            decision: "approve",
            expectedName: "NewName",
          })
          .expect(200, { status: "ok" }),
      );
      expect(nameChange.decideNameChange).toHaveBeenCalledWith(
        PLAYER_ID,
        "approve",
        undefined,
        "NewName",
      );
    });

    // The bypass this closes: the pending row is resolved by player id, so a
    // request → cancel → re-request cycle swaps the name under a notification
    // the operator already holds.
    it("409s a name_mismatch and hands back the name that IS pending", async () => {
      await withSupertest(
        appWith(
          mockNameChange({
            decideNameChange: jest.fn().mockResolvedValue({
              status: "name_mismatch",
              pendingName: "SwappedName",
            }),
          }),
        ),
        async (agent) =>
          agent
            .post("/internal/v1/name-change/decide")
            .set("Authorization", `Bearer ${TOKEN}`)
            .send({
              playerId: PLAYER_ID,
              decision: "approve",
              expectedName: "StaleName",
            })
            .expect(409, {
              error: "name_mismatch",
              pending_name: "SwappedName",
            }),
      );
    });

    it("rejects WITH a reason", async () => {
      const nameChange = mockNameChange();
      await withSupertest(appWith(nameChange), async (agent) =>
        agent
          .post("/internal/v1/name-change/decide")
          .set("Authorization", `Bearer ${TOKEN}`)
          .send({
            playerId: PLAYER_ID,
            decision: "reject",
            reason: "impersonation",
          })
          .expect(200, { status: "ok" }),
      );
      expect(nameChange.decideNameChange).toHaveBeenCalledWith(
        PLAYER_ID,
        "reject",
        "impersonation",
        undefined,
      );
    });

    // The inbox `name_change_rejected` template requires a non-empty {reason};
    // an empty one would be refused at the send boundary AFTER the row was
    // already marked rejected. Refuse it up front instead.
    it("400s a rejection with a missing or blank reason", async () => {
      for (const body of [
        { playerId: PLAYER_ID, decision: "reject" },
        { playerId: PLAYER_ID, decision: "reject", reason: "" },
        { playerId: PLAYER_ID, decision: "reject", reason: "   " },
      ]) {
        await withSupertest(appWith(), async (agent) =>
          agent
            .post("/internal/v1/name-change/decide")
            .set("Authorization", `Bearer ${TOKEN}`)
            .send(body)
            .expect(400, { error: "bad_request" }),
        );
      }
    });

    it("400s a decision addressed by a Yandex id instead of the internal playerId", async () => {
      const nameChange = mockNameChange();
      await withSupertest(appWith(nameChange), async (agent) =>
        agent
          .post("/internal/v1/name-change/decide")
          .set("Authorization", `Bearer ${TOKEN}`)
          .send({ yandexPlayerId: PLAYER, decision: "approve" })
          .expect(400, { error: "bad_request" }),
      );
      await withSupertest(appWith(nameChange), async (agent) =>
        agent
          .post("/internal/v1/name-change/decide")
          .set("Authorization", `Bearer ${TOKEN}`)
          .send({ playerId: "not-a-uuid", decision: "approve" })
          .expect(400, { error: "bad_request" }),
      );
      expect(nameChange.decideNameChange).not.toHaveBeenCalled();
    });

    it("400s an unknown decision verb", async () => {
      await withSupertest(appWith(), async (agent) =>
        agent
          .post("/internal/v1/name-change/decide")
          .set("Authorization", `Bearer ${TOKEN}`)
          .send({ playerId: PLAYER_ID, decision: "maybe" })
          .expect(400, { error: "bad_request" }),
      );
    });

    it("404s when there is no pending request", async () => {
      await withSupertest(
        appWith(
          mockNameChange({
            decideNameChange: jest
              .fn()
              .mockResolvedValue({ status: "no_pending" }),
          }),
        ),
        async (agent) =>
          agent
            .post("/internal/v1/name-change/decide")
            .set("Authorization", `Bearer ${TOKEN}`)
            .send({ playerId: PLAYER_ID, decision: "approve" })
            .expect(404, { error: "no_pending" }),
      );
    });

    it("409s the approve-time uniqueness race instead of 500ing", async () => {
      await withSupertest(
        appWith(
          mockNameChange({
            decideNameChange: jest
              .fn()
              .mockResolvedValue({ status: "name_taken" }),
          }),
        ),
        async (agent) =>
          agent
            .post("/internal/v1/name-change/decide")
            .set("Authorization", `Bearer ${TOKEN}`)
            .send({ playerId: PLAYER_ID, decision: "approve" })
            .expect(409, { error: "name_taken" }),
      );
    });

    // ── Task 0314, owner ruling Q2: the operator's "clear" ──
    describe("decision: clear", () => {
      const CLEAR = {
        playerId: PLAYER_ID,
        decision: "clear",
        expectedName: "OldName",
        reason: "offensive",
      };

      it("clears through clearDisplayName (never decideNameChange) and 200s", async () => {
        const nameChange = mockNameChange();
        await withSupertest(appWith(nameChange), async (agent) =>
          agent
            .post("/internal/v1/name-change/decide")
            .set("Authorization", `Bearer ${TOKEN}`)
            .send(CLEAR)
            .expect(200, { status: "ok" }),
        );
        expect(nameChange.clearDisplayName).toHaveBeenCalledWith(
          PLAYER_ID,
          "OldName",
          "offensive",
        );
        expect(nameChange.decideNameChange).not.toHaveBeenCalled();
      });

      it("404s no_custom_name when there is no name to remove", async () => {
        await withSupertest(
          appWith(
            mockNameChange({
              clearDisplayName: jest
                .fn()
                .mockResolvedValue({ status: "no_custom_name" }),
            }),
          ),
          async (agent) =>
            agent
              .post("/internal/v1/name-change/decide")
              .set("Authorization", `Bearer ${TOKEN}`)
              .send(CLEAR)
              .expect(404, { error: "no_custom_name" }),
        );
      });

      it("409s name_mismatch and hands back the CURRENT name", async () => {
        await withSupertest(
          appWith(
            mockNameChange({
              clearDisplayName: jest.fn().mockResolvedValue({
                status: "name_mismatch",
                currentName: "RealName",
              }),
            }),
          ),
          async (agent) =>
            agent
              .post("/internal/v1/name-change/decide")
              .set("Authorization", `Bearer ${TOKEN}`)
              .send(CLEAR)
              .expect(409, {
                error: "name_mismatch",
                current_name: "RealName",
              }),
        );
      });

      it("400s a clear with a missing or blank reason, or without expectedName", async () => {
        const nameChange = mockNameChange();
        for (const body of [
          { ...CLEAR, reason: undefined },
          { ...CLEAR, reason: "" },
          { ...CLEAR, reason: "   " },
          { ...CLEAR, expectedName: undefined },
        ]) {
          await withSupertest(appWith(nameChange), async (agent) =>
            agent
              .post("/internal/v1/name-change/decide")
              .set("Authorization", `Bearer ${TOKEN}`)
              .send(body)
              .expect(400, { error: "bad_request" }),
          );
        }
        expect(nameChange.clearDisplayName).not.toHaveBeenCalled();
      });

      it("401s without the internal token", async () => {
        const nameChange = mockNameChange();
        await withSupertest(appWith(nameChange), async (agent) =>
          agent.post("/internal/v1/name-change/decide").send(CLEAR).expect(401),
        );
        expect(nameChange.clearDisplayName).not.toHaveBeenCalled();
      });

      it("500s (without leaking) when the repository throws", async () => {
        const res = await withSupertest(
          appWith(
            mockNameChange({
              clearDisplayName: jest
                .fn()
                .mockRejectedValue(new Error("db down")),
            }),
          ),
          async (agent) =>
            agent
              .post("/internal/v1/name-change/decide")
              .set("Authorization", `Bearer ${TOKEN}`)
              .send(CLEAR)
              .expect(500),
        );
        expect(res.body).toEqual({ error: "internal_error" });
      });

      it("fails CLOSED with 503 when the feature is unwired", async () => {
        await withSupertest(appWith(null), async (agent) =>
          agent
            .post("/internal/v1/name-change/decide")
            .set("Authorization", `Bearer ${TOKEN}`)
            .send(CLEAR)
            .expect(503, { error: "name_change_unavailable" }),
        );
      });

      it("leaves approve and reject answers unchanged — expectedName still OPTIONAL for them", async () => {
        const nameChange = mockNameChange();
        await withSupertest(appWith(nameChange), async (agent) =>
          agent
            .post("/internal/v1/name-change/decide")
            .set("Authorization", `Bearer ${TOKEN}`)
            .send({ playerId: PLAYER_ID, decision: "approve" })
            .expect(200, { status: "ok" }),
        );
        await withSupertest(appWith(nameChange), async (agent) =>
          agent
            .post("/internal/v1/name-change/decide")
            .set("Authorization", `Bearer ${TOKEN}`)
            .send({ playerId: PLAYER_ID, decision: "reject", reason: "r" })
            .expect(200, { status: "ok" }),
        );
        expect(nameChange.decideNameChange).toHaveBeenCalledTimes(2);
        expect(nameChange.clearDisplayName).not.toHaveBeenCalled();
      });
    });

    it("sets NO CORS header — internal routes are never browser-reachable", async () => {
      const res = await withSupertest(appWith(), async (agent) =>
        agent
          .post("/internal/v1/name-change/decide")
          .set("Authorization", `Bearer ${TOKEN}`)
          .send({ playerId: PLAYER_ID, decision: "approve" }),
      );
      expect(res.headers["access-control-allow-origin"]).toBeUndefined();
    });

    it("fails CLOSED with 503 when the feature is unwired", async () => {
      await withSupertest(appWith(null), async (agent) =>
        agent
          .post("/internal/v1/name-change/decide")
          .set("Authorization", `Bearer ${TOKEN}`)
          .send({ playerId: PLAYER_ID, decision: "approve" })
          .expect(503, { error: "name_change_unavailable" }),
      );
    });
  });

  describe("GET /v1/profile projection", () => {
    it("merges the name-change state when there is one", async () => {
      const state = {
        status: "pending" as const,
        requested_name: "NewName",
        decided_at: null,
      };
      const app = appWith(
        mockNameChange({ getLatestState: jest.fn().mockResolvedValue(state) }),
        PROFILE_ROW,
      );
      const res = await withSupertest(app, async (agent) =>
        agent.get("/v1/profile").set("Authorization", CALLER).expect(200),
      );
      expect(res.body.name_change).toEqual(state);
    });

    it("OMITS the key entirely when there is no request", async () => {
      const res = await withSupertest(
        appWith(mockNameChange(), PROFILE_ROW),
        async (agent) =>
          agent.get("/v1/profile").set("Authorization", CALLER).expect(200),
      );
      expect(res.body).not.toHaveProperty("name_change");
    });

    it("still strips paid state — the projection's other guarantees are intact", async () => {
      const res = await withSupertest(
        appWith(mockNameChange(), PROFILE_ROW),
        async (agent) =>
          agent.get("/v1/profile").set("Authorization", CALLER).expect(200),
      );
      expect(res.body).not.toHaveProperty("is_paid_citizen");
      expect(res.body).not.toHaveProperty("citizenship_purchased_at");
      expect(res.body).not.toHaveProperty("persistent_id");
    });

    // A newly added secondary subsystem must not be able to take down the read
    // that drives the whole citizenship card.
    it("degrades to no name_change when the state lookup FAILS, rather than 500ing", async () => {
      const app = appWith(
        mockNameChange({
          getLatestState: jest.fn().mockRejectedValue(new Error("db down")),
        }),
        PROFILE_ROW,
      );
      const res = await withSupertest(app, async (agent) =>
        agent.get("/v1/profile").set("Authorization", CALLER).expect(200),
      );
      expect(res.body).not.toHaveProperty("name_change");
      // A citizen reads exactly 100 to an unverified caller (task 0250 S1,
      // owner ruling Q-A); the row holds 1000.
      expect(res.body.xp).toBe(100);
    });

    it("does not query name-change state for a profile that does not exist", async () => {
      const nameChange = mockNameChange();
      await withSupertest(appWith(nameChange, null), async (agent) =>
        agent.get("/v1/profile").set("Authorization", CALLER).expect(404),
      );
      expect(nameChange.getLatestState).not.toHaveBeenCalled();
    });
  });
});
