// HTTP-level integration test for citizen name changes (task 0067): drives
// createApp() wired to a REAL NameChangeRepository + Postgres via supertest.
// This is where the brief's verification steps are actually PROVEN — the real
// CHECK constraints, the real partial unique index, the real transaction, and
// the real post-commit inbox send. Gated by RUN_DB_TESTS; see jest.config.ts.
// The schema is built once per run by globalSetup.ts; this suite only truncates.
//
// Task 0270: the player routes still take the Yandex id (resolved find-only to
// the internal player id); the operator decide route takes the internal
// `playerId`. Rows are read back by player_id.

import { Pool } from "pg";
import type { Agent, Test } from "supertest";
import { InboxRepository } from "../../src/profile-server/InboxRepository";
import { parseDecideInput } from "../../src/profile-server/NameChangeDecideCommand";
import {
  PENDING_LIST_CAP,
  countPendingNameChanges,
  listPendingNameChanges,
} from "../../src/profile-server/NameChangeDigest";
import {
  NameChangeRepository,
  buildDecideCommandBody,
} from "../../src/profile-server/NameChangeRepository";
import { fetchNextPending } from "../../src/profile-server/NameChangeReviewCommand";
import { createApp } from "../../src/profile-server/Routes";
import {
  TEST_SESSION_CONFIG,
  bearerFor,
} from "../profile-server/support/sessionToken";
import { withSupertest } from "../util/withSupertest";
import {
  createYandexPlayer,
  realProfileRepo,
  truncateProfileTables,
} from "./support/db";

const RUN = process.env.RUN_DB_TESTS ? describe : describe.skip;
const TOKEN = "it-internal-token";

/** Post-commit inbox sends land a tick after the HTTP response — poll, don't sleep. */
async function waitForMessages(
  pool: Pool,
  playerId: string,
  expected: number,
): Promise<Array<{ template_key: string | null; template_params: unknown }>> {
  const deadline = Date.now() + 3_000;
  for (;;) {
    const res = await pool.query(
      `SELECT template_key, template_params FROM player_messages
       WHERE player_id = $1 ORDER BY id`,
      [playerId],
    );
    if (res.rows.length >= expected) return res.rows;
    if (Date.now() > deadline) {
      throw new Error(
        `expected ${expected} inbox message(s), saw ${res.rows.length}`,
      );
    }
    await new Promise((resolve) => setTimeout(resolve, 25));
  }
}

RUN("citizen name change over real Postgres (integration)", () => {
  let pool: Pool;
  let app: ReturnType<typeof createApp>;
  const ORIGINAL_TOKEN = process.env.PROFILE_INTERNAL_TOKEN;

  // Yandex ids — the ACCOUNTS these players are, used to seed them. Since task
  // 0273 (S4) no player-facing route ever sees one: the caller is a session token
  // for the internal player id.
  const CITIZEN = "yandex-nc-citizen";
  const OTHER = "yandex-nc-other";
  const PLAIN = "yandex-nc-plain";
  // Internal player ids — what every route, the tokens and the tables are keyed by.
  const ids: Record<string, string> = {};
  // A well-formed internal id no player has.
  const GHOST_PLAYER_ID = "00000000-0000-4000-8000-00000000beef";

  beforeAll(() => {
    process.env.PROFILE_INTERNAL_TOKEN = TOKEN;
    pool = new Pool({ connectionString: process.env.TEST_DATABASE_URL });
  });

  afterAll(async () => {
    process.env.PROFILE_INTERNAL_TOKEN = ORIGINAL_TOKEN;
    await pool.end();
  });

  beforeEach(async () => {
    // A FRESH app per test, on purpose: createApp builds the per-IP rate
    // limiter, and every request in this suite comes from 127.0.0.1. Sharing
    // one app across the whole file would exhaust the name-change limiter's
    // window and turn later tests into 429s. (Real clients are spread across
    // real IPs; this is a harness artifact, not the limiter being wrong.)
    const inbox = new InboxRepository(pool);
    // No Telegram config — the operator notification is unit-tested with a
    // mocked undici; nothing here should ever touch the network.
    app = createApp(
      realProfileRepo(pool, inbox),
      undefined,
      inbox,
      new NameChangeRepository(pool, inbox),
      TEST_SESSION_CONFIG,
    );
    await truncateProfileTables(pool);
    for (const [yandexId, xp, citizen, name] of [
      [CITIZEN, 1000, true, null],
      [OTHER, 1000, true, "Ivan"],
      [PLAIN, 10, false, null],
    ] as const) {
      const playerId = await createYandexPlayer(pool, yandexId);
      ids[yandexId] = playerId;
      await pool.query(
        `UPDATE players
         SET xp = $2, is_citizen = $3,
             citizenship_earned_at = CASE WHEN $3 THEN now() END,
             display_name = $4
         WHERE id = $1`,
        [playerId, xp, citizen, name],
      );
    }
  });

  /** A session token for the player behind a Yandex id — what the S4 client holds. */
  const callerFor = (yandexId: string) => bearerFor(ids[yandexId]);

  // Keep the listener alive until Supertest checks the caller's status and body.
  const checkedRequest = (build: (agent: Agent) => Test) => ({
    expect: (status: number, body?: object) =>
      withSupertest(app, async (agent) => {
        const req = build(agent);
        return body === undefined
          ? req.expect(status)
          : req.expect(status, body);
      }),
  });

  const submit = (yandexId: string, requestedName: string) =>
    checkedRequest((agent) =>
      agent
        .post("/v1/profile/name-change-request")
        .set("Authorization", callerFor(yandexId))
        .send({ requestedName }),
    );

  /** Operator decision for the player behind a Yandex id, sent by internal playerId. */
  const decide = (yandexId: string, body: Record<string, unknown>) =>
    checkedRequest((agent) =>
      agent
        .post("/internal/v1/name-change/decide")
        .set("Authorization", `Bearer ${TOKEN}`)
        .send({ playerId: ids[yandexId], ...body }),
    );

  const rows = async (yandexId: string) =>
    (
      await pool.query(
        `SELECT new_display_name, old_display_name, moderation_status,
                rejection_reason, decided_at
         FROM player_name_history WHERE player_id = $1 ORDER BY id`,
        [ids[yandexId]],
      )
    ).rows;

  const displayName = async (yandexId: string) =>
    (
      await pool.query("SELECT display_name FROM players WHERE id = $1", [
        ids[yandexId],
      ])
    ).rows[0].display_name;

  // ── Step 1 — non-citizen rejected SERVER-side ────────────────────────────
  it("rejects a non-citizen's direct POST and writes nothing", async () => {
    await submit(PLAIN, "NewName").expect(403, { error: "not_citizen" });
    expect(await rows(PLAIN)).toHaveLength(0);
  });

  it("rejects a token whose player row does not exist — and creates none", async () => {
    await withSupertest(app, async (agent) =>
      agent
        .post("/v1/profile/name-change-request")
        .set("Authorization", bearerFor(GHOST_PLAYER_ID))
        .send({ requestedName: "NewName" })
        .expect(403, { error: "not_citizen" }),
    );
    const players = await pool.query("SELECT count(*)::int AS n FROM players");
    expect(players.rows[0].n).toBe(3);
  });

  // Task 0273 (S4), owner ruling D1: the legacy client-asserted Yandex id is gone
  // from both player routes. Over real Postgres it writes nothing and looks up nothing.
  it("401s a legacy yandexPlayerId body on both player routes, writing nothing", async () => {
    await withSupertest(app, async (agent) =>
      agent
        .post("/v1/profile/name-change-request")
        .send({ yandexPlayerId: CITIZEN, requestedName: "NewName" })
        .expect(401, { error: "session_invalid" }),
    );
    await withSupertest(app, async (agent) =>
      agent
        .post("/v1/profile/name-change-cancel")
        .send({ yandexPlayerId: CITIZEN })
        .expect(401, { error: "session_invalid" }),
    );
    expect(await rows(CITIZEN)).toHaveLength(0);
  });

  it("the operator route refuses a Yandex id — it takes the internal playerId only", async () => {
    await submit(CITIZEN, "NewName").expect(200);
    await withSupertest(app, async (agent) =>
      agent
        .post("/internal/v1/name-change/decide")
        .set("Authorization", `Bearer ${TOKEN}`)
        .send({ yandexPlayerId: CITIZEN, decision: "approve" })
        .expect(400, { error: "bad_request" }),
    );
    expect((await rows(CITIZEN))[0].moderation_status).toBe("pending");
  });

  // ── Step 2 — a valid request lands PENDING and changes nothing yet ───────
  it("writes a PENDING row and leaves display_name untouched", async () => {
    await submit(CITIZEN, "NewName").expect(200, { status: "ok" });
    const history = await rows(CITIZEN);
    expect(history).toHaveLength(1);
    // The 001 default is 'approved' — assert the explicit override, because a
    // silently-approved row is the whole trap this task had to avoid.
    expect(history[0].moderation_status).toBe("pending");
    expect(history[0].new_display_name).toBe("NewName");
    expect(history[0].decided_at).toBeNull();
    expect(await displayName(CITIZEN)).toBeNull();
  });

  it("surfaces the pending state on GET /v1/profile", async () => {
    await submit(CITIZEN, "NewName").expect(200);
    const res = await withSupertest(app, async (agent) =>
      agent
        .get("/v1/profile")
        .set("Authorization", callerFor(CITIZEN))
        .expect(200),
    );
    expect(res.body.name_change).toEqual({
      status: "pending",
      requested_name: "NewName",
      decided_at: null,
    });
  });

  // ── Step 3 — approve is atomic and notifies ──────────────────────────────
  it("approve applies the name, marks the row, and sends the inbox message", async () => {
    await submit(CITIZEN, "NewName").expect(200);
    await decide(CITIZEN, { decision: "approve" }).expect(200, {
      status: "ok",
    });

    expect(await displayName(CITIZEN)).toBe("NewName");
    const history = await rows(CITIZEN);
    expect(history[0].moderation_status).toBe("approved");
    expect(history[0].decided_at).not.toBeNull();
    expect(history[0].old_display_name).toBeNull(); // had no name before

    const res = await withSupertest(app, async (agent) =>
      agent
        .get("/v1/profile")
        .set("Authorization", callerFor(CITIZEN))
        .expect(200),
    );
    expect(res.body.display_name).toBe("NewName");

    const messages = await waitForMessages(pool, ids[CITIZEN], 1);
    expect(messages[0].template_key).toBe("name_change_approved");
    expect(messages[0].template_params).toEqual({ name: "NewName" });
  });

  it("captures the PREVIOUS display name into old_display_name", async () => {
    await submit(OTHER, "Petr").expect(200);
    await decide(OTHER, { decision: "approve" }).expect(200);
    const history = await rows(OTHER);
    expect(history[0].old_display_name).toBe("Ivan");
    expect(await displayName(OTHER)).toBe("Petr");
  });

  it("404s an approve with no pending request", async () => {
    await decide(CITIZEN, { decision: "approve" }).expect(404, {
      error: "no_pending",
    });
  });

  // ── Step 4 — reject with a reason, then a NEW request is allowed ─────────
  it("reject records the reason, leaves the name, and notifies", async () => {
    await submit(CITIZEN, "BadName").expect(200);
    await decide(CITIZEN, {
      decision: "reject",
      reason: "impersonation",
    }).expect(200, { status: "ok" });

    const history = await rows(CITIZEN);
    expect(history[0].moderation_status).toBe("rejected");
    expect(history[0].rejection_reason).toBe("impersonation");
    expect(history[0].decided_at).not.toBeNull();
    expect(await displayName(CITIZEN)).toBeNull();

    const messages = await waitForMessages(pool, ids[CITIZEN], 1);
    expect(messages[0].template_key).toBe("name_change_rejected");
    expect(messages[0].template_params).toEqual({
      name: "BadName",
      reason: "impersonation",
    });
  });

  it("the rejection reason is NOT exposed on the public profile", async () => {
    await submit(CITIZEN, "BadName").expect(200);
    await decide(CITIZEN, {
      decision: "reject",
      reason: "secret operator note",
    }).expect(200);
    const res = await withSupertest(app, async (agent) =>
      agent
        .get("/v1/profile")
        .set("Authorization", callerFor(CITIZEN))
        .expect(200),
    );
    expect(res.body.name_change.status).toBe("rejected");
    expect(JSON.stringify(res.body)).not.toContain("secret operator note");
  });

  it("allows a NEW request after a rejection", async () => {
    await submit(CITIZEN, "BadName").expect(200);
    await decide(CITIZEN, { decision: "reject", reason: "nope" }).expect(200);
    await submit(CITIZEN, "BetterName").expect(200, { status: "ok" });
    const history = await rows(CITIZEN);
    expect(history).toHaveLength(2);
    expect(history[1].moderation_status).toBe("pending");
  });

  // ── Step 5 — case-insensitive uniqueness, NO pending row ─────────────────
  it("refuses a case-insensitively duplicate name and writes NO pending row", async () => {
    // OTHER already holds 'Ivan'.
    await submit(CITIZEN, "ivan").expect(409, { error: "name_taken" });
    await submit(CITIZEN, "IVAN").expect(409, { error: "name_taken" });
    expect(await rows(CITIZEN)).toHaveLength(0);
  });

  // ── Step 6 — one pending request at a time ───────────────────────────────
  it("refuses a second request while one is pending (the partial unique index)", async () => {
    await submit(CITIZEN, "NameOne").expect(200);
    await submit(CITIZEN, "NameTwo").expect(409, { error: "pending_exists" });
    const history = await rows(CITIZEN);
    expect(history).toHaveLength(1);
    expect(history[0].new_display_name).toBe("NameOne");
  });

  it("still allows a DIFFERENT player to have their own pending request", async () => {
    await submit(CITIZEN, "NameOne").expect(200);
    await submit(OTHER, "NameTwo").expect(200);
    expect(await rows(OTHER)).toHaveLength(1);
  });

  // ── Owner amendment 2 — self-service cancel ──────────────────────────────
  describe("cancel (owner amendment 2)", () => {
    const cancel = (yandexId: string) =>
      checkedRequest((agent) =>
        agent
          .post("/v1/profile/name-change-cancel")
          .set("Authorization", callerFor(yandexId))
          .send({}),
      );

    it("withdraws the pending row and frees the one-pending slot", async () => {
      await submit(CITIZEN, "NameOne").expect(200);
      await cancel(CITIZEN).expect(200, { status: "ok" });
      expect(await rows(CITIZEN)).toHaveLength(0);
      // The whole point: a NEW request then succeeds.
      await submit(CITIZEN, "NameTwo").expect(200, { status: "ok" });
      expect(await rows(CITIZEN)).toHaveLength(1);
    });

    it("404s when there is nothing pending", async () => {
      await cancel(CITIZEN).expect(404, { error: "no_pending" });
    });

    it("is citizen-gated", async () => {
      await cancel(PLAIN).expect(403, { error: "not_citizen" });
    });

    it("NEVER deletes an already-decided row", async () => {
      await submit(CITIZEN, "NameOne").expect(200);
      await decide(CITIZEN, { decision: "approve" }).expect(200);
      await cancel(CITIZEN).expect(404, { error: "no_pending" });
      // The approved history row survives — the audit trail is intact.
      const history = await rows(CITIZEN);
      expect(history).toHaveLength(1);
      expect(history[0].moderation_status).toBe("approved");
    });

    it("does not touch ANOTHER player's pending request", async () => {
      await submit(CITIZEN, "NameOne").expect(200);
      await submit(OTHER, "NameTwo").expect(200);
      await cancel(CITIZEN).expect(200);
      expect(await rows(OTHER)).toHaveLength(1);
    });
  });

  // ── Beyond the brief: the approve-time uniqueness race ───────────────────
  it("409s the approve-time race and leaves the loser's request PENDING", async () => {
    // Both citizens request the SAME name — the request-time check is advisory
    // only, so both pending rows are legitimately created.
    await submit(CITIZEN, "Duplicate").expect(200);
    await submit(OTHER, "Duplicate").expect(200);

    await decide(CITIZEN, { decision: "approve" }).expect(200);
    expect(await displayName(CITIZEN)).toBe("Duplicate");

    // The second approve hits players_display_name_uq.
    await decide(OTHER, { decision: "approve" }).expect(409, {
      error: "name_taken",
    });
    // Rolled back: the row is still actionable, and the name is unchanged.
    const history = await rows(OTHER);
    expect(history[0].moderation_status).toBe("pending");
    expect(history[0].decided_at).toBeNull();
    expect(await displayName(OTHER)).toBe("Ivan");

    // The operator can still reject it cleanly.
    await decide(OTHER, { decision: "reject", reason: "already taken" }).expect(
      200,
    );
    expect((await rows(OTHER))[0].moderation_status).toBe("rejected");
  });

  it("lets a player re-request the name they already hold", async () => {
    // The taken-check excludes the caller's own row, so this is not a collision.
    await submit(OTHER, "Ivan").expect(200, { status: "ok" });
    await decide(OTHER, { decision: "approve" }).expect(200);
    expect(await displayName(OTHER)).toBe("Ivan");
  });

  // ── Validation mirrors the in-game username rules (owner ruling c) ───────
  it.each([
    ["ab", "too_short"],
    ["a".repeat(28), "too_long"],
    ["Bad!Name", "invalid_chars"],
    ["Cat🐈User", "invalid_chars"],
  ])("refuses %s with violation %s and writes nothing", async (name, rule) => {
    await submit(CITIZEN, name).expect(400, {
      error: "invalid",
      violation: rule,
    });
    expect(await rows(CITIZEN)).toHaveLength(0);
  });

  it("accepts Cyrillic and bracketed names, as the in-game validator does", async () => {
    await submit(CITIZEN, "Привет123").expect(200);
    await decide(CITIZEN, { decision: "approve" }).expect(200);
    expect(await displayName(CITIZEN)).toBe("Привет123");
  });

  // Direct POSTs skip the card, which trims for us. The server trims too, so a
  // whitespace-only name cannot slip past the rules it is supposed to mirror.
  it("400s a whitespace-only name instead of storing three spaces", async () => {
    await submit(CITIZEN, "   ").expect(400, {
      error: "invalid",
      violation: "too_short",
    });
    expect(await rows(CITIZEN)).toHaveLength(0);
  });

  it("stores and applies the TRIMMED name from a padded direct POST", async () => {
    await submit(CITIZEN, "  Padded  ").expect(200);
    expect((await rows(CITIZEN))[0].new_display_name).toBe("Padded");
    await decide(CITIZEN, { decision: "approve" }).expect(200);
    expect(await displayName(CITIZEN)).toBe("Padded");
  });

  // ── Task 0307 — hostile input on the SQL paths, over a real Postgres ─────
  describe("hostile input on the SQL paths (task 0307)", () => {
    const tableCount = async () =>
      Number(
        (
          await pool.query(
            `SELECT count(*)::int AS n FROM information_schema.tables
             WHERE table_schema = 'public'`,
          )
        ).rows[0].n,
      );

    it("stores a SQL-injection rejection reason byte-identical, and every table survives", async () => {
      const reason = "'); DROP TABLE players; --";
      const tablesBefore = await tableCount();
      await submit(CITIZEN, "BadName").expect(200);
      await decide(CITIZEN, { decision: "reject", reason }).expect(200, {
        status: "ok",
      });
      expect((await rows(CITIZEN))[0].rejection_reason).toBe(reason);
      expect(await tableCount()).toBe(tablesBefore);
      const players = await pool.query(
        "SELECT count(*)::int AS n FROM players",
      );
      expect(Number(players.rows[0].n)).toBe(3);
      const messages = await waitForMessages(pool, ids[CITIZEN], 1);
      expect(messages[0].template_params).toEqual({ name: "BadName", reason });
    });

    it.each([
      ["a no-break space", "Iv\u00A0an"],
      ["a Cyrillic look-alike", "Iv\u0430n Two"],
    ])(
      "stores and reads back a name with %s byte-identical",
      async (_label, name) => {
        await submit(CITIZEN, name).expect(200);
        expect((await rows(CITIZEN))[0].new_display_name).toBe(name);
        const profile = await withSupertest(app, async (agent) =>
          agent
            .get("/v1/profile")
            .set("Authorization", callerFor(CITIZEN))
            .expect(200),
        );
        expect(profile.body.name_change.requested_name).toBe(name);
        await decide(CITIZEN, {
          decision: "approve",
          expectedName: name,
        }).expect(200);
        expect(await displayName(CITIZEN)).toBe(name);
      },
    );

    // ⚠️ OWNER-ACCEPTED RESIDUAL (0307 Q2, 2026-09-26 "Accept for now"): the
    // uniqueness check is lower(display_name) with no normalization, so a
    // look-alike of a held name is NOT a duplicate. Pinned as it is today;
    // re-raise only if approved names start being shown to other players.
    it("pins today's uniqueness: a Cyrillic look-alike of a held name is accepted", async () => {
      // OTHER already holds 'Ivan' (Latin); this one's 'а' is Cyrillic.
      await submit(CITIZEN, "Iv\u0430n").expect(200, { status: "ok" });
      await decide(CITIZEN, { decision: "approve" }).expect(200);
      expect(await displayName(CITIZEN)).toBe("Iv\u0430n");
      expect(await displayName(OTHER)).toBe("Ivan");
    });

    // F2 end to end: the pure-ASCII body the operator's pasted command sends is
    // turned back into the EXACT stored name by the route's JSON parser, so the
    // expectedName binding still matches.
    it("the operator command's ASCII-escaped body approves the exact name", async () => {
      const name = "Iv\u00A0an";
      await submit(CITIZEN, name).expect(200);
      const body = buildDecideCommandBody(ids[CITIZEN], name);
      expect(body).toMatch(/^[\x20-\x7E]*$/);
      await withSupertest(app, async (agent) =>
        agent
          .post("/internal/v1/name-change/decide")
          .set("Authorization", `Bearer ${TOKEN}`)
          .set("Content-Type", "application/json")
          .send(body)
          .expect(200, { status: "ok" }),
      );
      expect(await displayName(CITIZEN)).toBe(name);
    });

    // Task 0312 end to end: the Reject line's body, read by the decide command
    // exactly as on the box (parseDecideInput), is accepted by the real route and
    // records the operator's reason on the bound request.
    it("the decide command's parsed Reject body rejects the exact name with the reason", async () => {
      const name = "Iv an";
      await submit(CITIZEN, name).expect(200);
      const input = parseDecideInput(
        buildDecideCommandBody(ids[CITIZEN], name, "reject"),
        "reason",
      );
      if (!input.ok) throw new Error(input.error);
      await withSupertest(app, async (agent) =>
        agent
          .post("/internal/v1/name-change/decide")
          .set("Authorization", `Bearer ${TOKEN}`)
          .set("Content-Type", "application/json")
          .send(JSON.stringify(input.request))
          .expect(200, { status: "ok" }),
      );
      const history = await rows(CITIZEN);
      expect(history[0].moderation_status).toBe("rejected");
      expect(history[0].rejection_reason).toBe("reason");
      expect(history[0].decided_at).not.toBeNull();
      expect(await displayName(CITIZEN)).toBeNull();
    });
  });

  // ── Review R1 — the decision is bound to the name the operator saw ───────
  describe("expectedName binding (review R1, owner ruling A)", () => {
    const cancel = (yandexId: string) =>
      checkedRequest((agent) =>
        agent
          .post("/v1/profile/name-change-cancel")
          .set("Authorization", callerFor(yandexId))
          .send({}),
      );

    it("REFUSES a decision on a name swapped by a request/cancel/re-request cycle", async () => {
      // This is the bypass. Without the binding, the operator holds a message
      // naming "InnocentName", the pending row now says "OffensiveName", and
      // approving by player id alone applies a name nobody reviewed.
      await submit(CITIZEN, "InnocentName").expect(200);
      await cancel(CITIZEN).expect(200);
      await submit(CITIZEN, "OffensiveName").expect(200);

      const res = await decide(CITIZEN, {
        decision: "approve",
        expectedName: "InnocentName",
      }).expect(409);
      expect(res.body).toEqual({
        error: "name_mismatch",
        pending_name: "OffensiveName",
      });

      // NOTHING applied, and the request is still actionable.
      expect(await displayName(CITIZEN)).toBeNull();
      const history = await rows(CITIZEN);
      expect(history).toHaveLength(1);
      expect(history[0].new_display_name).toBe("OffensiveName");
      expect(history[0].moderation_status).toBe("pending");
      expect(history[0].decided_at).toBeNull();
    });

    it("applies normally once the operator decides on the CURRENT name", async () => {
      await submit(CITIZEN, "InnocentName").expect(200);
      await cancel(CITIZEN).expect(200);
      await submit(CITIZEN, "SecondName").expect(200);
      await decide(CITIZEN, {
        decision: "approve",
        expectedName: "SecondName",
      }).expect(200, { status: "ok" });
      expect(await displayName(CITIZEN)).toBe("SecondName");
    });

    it("blocks a REJECTION on a stale name too", async () => {
      await submit(CITIZEN, "InnocentName").expect(200);
      await cancel(CITIZEN).expect(200);
      await submit(CITIZEN, "OffensiveName").expect(200);
      await decide(CITIZEN, {
        decision: "reject",
        reason: "impersonation",
        expectedName: "InnocentName",
      }).expect(409);
      expect((await rows(CITIZEN))[0].moderation_status).toBe("pending");
    });

    it("is OPTIONAL — an omitted expectedName decides as before", async () => {
      await submit(CITIZEN, "PlainName").expect(200);
      await decide(CITIZEN, { decision: "approve" }).expect(200, {
        status: "ok",
      });
      expect(await displayName(CITIZEN)).toBe("PlainName");
    });
  });

  it("400s a rejection with no reason — the inbox template requires one", async () => {
    await submit(CITIZEN, "NewName").expect(200);
    await decide(CITIZEN, { decision: "reject" }).expect(400, {
      error: "bad_request",
    });
    // Still pending — a refused decision must not half-apply.
    expect((await rows(CITIZEN))[0].moderation_status).toBe("pending");
  });

  it("401s the decide endpoint without the internal token", async () => {
    await submit(CITIZEN, "NewName").expect(200);
    await withSupertest(app, async (agent) =>
      agent
        .post("/internal/v1/name-change/decide")
        .send({ playerId: ids[CITIZEN], decision: "approve" })
        .expect(401),
    );
    expect((await rows(CITIZEN))[0].moderation_status).toBe("pending");
  });

  // ── Task 0314 — Hide a declined notice; the operator's "clear" ───────────
  describe("hide a declined notice (task 0314, owner ruling Q1)", () => {
    const dismiss = (yandexId: string) =>
      checkedRequest((agent) =>
        agent
          .post("/v1/profile/name-change-dismiss")
          .set("Authorization", callerFor(yandexId))
          .send({}),
      );
    const profile = async (yandexId: string) =>
      (
        await withSupertest(app, async (agent) =>
          agent
            .get("/v1/profile")
            .set("Authorization", callerFor(yandexId))
            .expect(200),
        )
      ).body;

    it("reject → Hide → the profile has no name_change → a new request works and shows pending", async () => {
      await submit(CITIZEN, "BadName").expect(200);
      await decide(CITIZEN, { decision: "reject", reason: "nope" }).expect(200);
      expect((await profile(CITIZEN)).name_change.status).toBe("rejected");

      await dismiss(CITIZEN).expect(200, { status: "ok" });
      expect(await profile(CITIZEN)).not.toHaveProperty("name_change");
      // Nothing deleted: the decline is still in the history, just hidden.
      const hidden = await pool.query(
        `SELECT moderation_status, dismissed_at FROM player_name_history
         WHERE player_id = $1`,
        [ids[CITIZEN]],
      );
      expect(hidden.rows).toHaveLength(1);
      expect(hidden.rows[0].moderation_status).toBe("rejected");
      expect(hidden.rows[0].dismissed_at).not.toBeNull();

      // A second tap is harmless.
      await dismiss(CITIZEN).expect(200, { status: "ok" });

      await submit(CITIZEN, "BetterName").expect(200, { status: "ok" });
      expect((await profile(CITIZEN)).name_change).toEqual({
        status: "pending",
        requested_name: "BetterName",
        decided_at: null,
      });
    });

    it("can never hide a pending or an approved row", async () => {
      await submit(CITIZEN, "NewName").expect(200);
      await dismiss(CITIZEN).expect(200, { status: "ok" });
      expect((await profile(CITIZEN)).name_change.status).toBe("pending");

      await decide(CITIZEN, { decision: "approve" }).expect(200);
      await dismiss(CITIZEN).expect(200, { status: "ok" });
      expect((await profile(CITIZEN)).name_change.status).toBe("approved");

      const all = await pool.query(
        `SELECT dismissed_at FROM player_name_history WHERE player_id = $1`,
        [ids[CITIZEN]],
      );
      expect(all.rows.every((row) => row.dismissed_at === null)).toBe(true);
    });

    it("hides only the caller's OWN decline", async () => {
      await submit(CITIZEN, "BadName").expect(200);
      await decide(CITIZEN, { decision: "reject", reason: "nope" }).expect(200);
      await dismiss(OTHER).expect(200, { status: "ok" });
      expect((await profile(CITIZEN)).name_change.status).toBe("rejected");
    });

    it("is citizen-gated", async () => {
      await dismiss(PLAIN).expect(403, { error: "not_citizen" });
    });
  });

  describe("operator clear (task 0314, owner ruling Q2)", () => {
    const clear = (yandexId: string, expectedName?: string, reason = "rude") =>
      decide(yandexId, { decision: "clear", expectedName, reason });

    it("clears the name, keeps an audit row, notifies, and FREES the name for someone else", async () => {
      await submit(CITIZEN, "NewName").expect(200);
      await decide(CITIZEN, { decision: "approve" }).expect(200);
      await waitForMessages(pool, ids[CITIZEN], 1);

      await clear(CITIZEN, "NewName", "offensive").expect(200, {
        status: "ok",
      });

      expect(await displayName(CITIZEN)).toBeNull();
      const res = await withSupertest(app, async (agent) =>
        agent
          .get("/v1/profile")
          .set("Authorization", callerFor(CITIZEN))
          .expect(200),
      );
      expect(res.body.display_name).toBeNull();
      // The cleared row is never projected, and the removed name is not republished.
      expect(res.body).not.toHaveProperty("name_change");
      expect(JSON.stringify(res.body)).not.toContain("NewName");

      const history = await rows(CITIZEN);
      expect(history).toHaveLength(2);
      expect(history[1]).toMatchObject({
        moderation_status: "cleared",
        old_display_name: "NewName",
        new_display_name: null,
        rejection_reason: "offensive",
      });
      expect(history[1].decided_at).not.toBeNull();

      const messages = await waitForMessages(pool, ids[CITIZEN], 2);
      expect(messages[1].template_key).toBe("name_change_cleared");
      expect(messages[1].template_params).toEqual({
        name: "NewName",
        reason: "offensive",
      });

      // players_display_name_uq is partial on NOT NULL — the name is free again.
      await submit(OTHER, "newname").expect(200, { status: "ok" });
      await decide(OTHER, { decision: "approve" }).expect(200, {
        status: "ok",
      });
      expect(await displayName(OTHER)).toBe("newname");
    });

    it("409s a wrong expectedName with the CURRENT name, and changes nothing", async () => {
      await clear(OTHER, "Petr").expect(409, {
        error: "name_mismatch",
        current_name: "Ivan",
      });
      expect(await displayName(OTHER)).toBe("Ivan");
      expect(await rows(OTHER)).toHaveLength(0);
    });

    it("404s no_custom_name for a player with no name, writing nothing", async () => {
      await clear(CITIZEN, "Anything").expect(404, {
        error: "no_custom_name",
      });
      expect(await rows(CITIZEN)).toHaveLength(0);
    });

    it("400s a clear without a reason or without expectedName", async () => {
      await decide(OTHER, { decision: "clear", expectedName: "Ivan" }).expect(
        400,
        { error: "bad_request" },
      );
      await decide(OTHER, { decision: "clear", reason: "rude" }).expect(400, {
        error: "bad_request",
      });
      expect(await displayName(OTHER)).toBe("Ivan");
    });

    it("leaves a PENDING request alone — it still shows, and can still be decided", async () => {
      await submit(OTHER, "Petr").expect(200);
      await clear(OTHER, "Ivan").expect(200);
      expect(await displayName(OTHER)).toBeNull();

      const res = await withSupertest(app, async (agent) =>
        agent
          .get("/v1/profile")
          .set("Authorization", callerFor(OTHER))
          .expect(200),
      );
      // The newer cleared row must not hide the player's own pending request.
      expect(res.body.name_change).toEqual({
        status: "pending",
        requested_name: "Petr",
        decided_at: null,
      });

      await decide(OTHER, { decision: "approve", expectedName: "Petr" }).expect(
        200,
      );
      expect(await displayName(OTHER)).toBe("Petr");
    });

    it("the migration's CHECKs: a cleared row has no name, and only a cleared row may", async () => {
      const insert = (name: string | null, status: string) =>
        pool.query(
          `INSERT INTO player_name_history
             (player_id, new_display_name, moderation_status)
           VALUES ($1, $2, $3)`,
          [ids[CITIZEN], name, status],
        );
      await expect(insert("Named", "cleared")).rejects.toMatchObject({
        code: "23514",
        constraint: "player_name_history_cleared_has_no_name_check",
      });
      for (const status of ["pending", "approved", "rejected"]) {
        await expect(insert(null, status)).rejects.toMatchObject({
          code: "23514",
          constraint: "player_name_history_cleared_has_no_name_check",
        });
      }
      await expect(insert("Named", "withdrawn")).rejects.toMatchObject({
        code: "23514",
        constraint: "player_name_history_moderation_status_check",
      });
      await expect(insert(null, "cleared")).resolves.toBeDefined();
    });
  });

  // Task 0283, brief verification step 1. The digest's whole claim is that ONE number is
  // the number of players waiting — and that claim rests on the real partial unique index
  // player_name_history_one_pending_uq, not on anything the query itself does. So it has
  // to be proven against the real schema: a player with several DECIDED rows and no
  // pending one must not be counted, and history rows must not be counted as players.
  describe("pending-review count for the daily digest (task 0283)", () => {
    /** Insert a history row directly — the decided states the HTTP routes cannot leave. */
    const history = (playerId: string, name: string, status: string) =>
      pool.query(
        `INSERT INTO player_name_history
           (player_id, old_display_name, new_display_name, moderation_status, decided_at)
         VALUES ($1, NULL, $2, $3, CASE WHEN $3 = 'pending' THEN NULL ELSE now() END)`,
        [playerId, name, status],
      );

    it("counts 0 when nothing is pending", async () => {
      await expect(countPendingNameChanges(pool)).resolves.toBe(0);
    });

    it("counts WAITING PLAYERS, not history rows, and ignores decided requests", async () => {
      // Two players waiting…
      await submit(CITIZEN, "WaitingOne").expect(200);
      await submit(OTHER, "WaitingTwo").expect(200);
      // …one player whose ONLY rows are decided — approved and rejected, several of them.
      // A count that grouped wrongly, or counted rows, would pick this player up.
      const settled = await createYandexPlayer(pool, "yandex-nc-settled");
      await history(settled, "OldOne", "approved");
      await history(settled, "OldTwo", "rejected");
      await history(settled, "OldThree", "approved");
      // …and a player with no history at all.
      await createYandexPlayer(pool, "yandex-nc-silent");

      const totalRows = await pool.query(
        `SELECT count(*)::int AS n FROM player_name_history`,
      );
      expect(Number(totalRows.rows[0].n)).toBe(5);
      await expect(countPendingNameChanges(pool)).resolves.toBe(2);
    });

    it("drops back as requests are decided", async () => {
      await submit(CITIZEN, "WaitingOne").expect(200);
      await submit(OTHER, "WaitingTwo").expect(200);
      await expect(countPendingNameChanges(pool)).resolves.toBe(2);
      await decide(CITIZEN, { decision: "approve" }).expect(200);
      await expect(countPendingNameChanges(pool)).resolves.toBe(1);
      await decide(OTHER, { decision: "reject", reason: "taken" }).expect(200);
      await expect(countPendingNameChanges(pool)).resolves.toBe(0);
    });

    // Task 0315: the list message reads the same real schema. Decided history rows must
    // not be listed, the order is oldest request first, and the id is the INTERNAL one.
    it("lists exactly the pending requests, oldest first, by internal id (task 0315)", async () => {
      await submit(CITIZEN, "WaitingOne").expect(200);
      await submit(OTHER, "WaitingTwo").expect(200);
      const settled = await createYandexPlayer(pool, "yandex-nc-settled");
      await history(settled, "OldOne", "approved");
      await history(settled, "OldTwo", "rejected");
      // Make the order unambiguous rather than relying on two now() calls differing.
      await pool.query(
        `UPDATE player_name_history SET changed_at = now() - interval '2 hours'
         WHERE player_id = $1 AND moderation_status = 'pending'`,
        [ids[OTHER]],
      );

      const { total, entries: listed } = await listPendingNameChanges(
        pool,
        PENDING_LIST_CAP,
      );
      expect(total).toBe(2);
      expect(listed.map((e) => [e.playerId, e.requestedName])).toEqual([
        [ids[OTHER], "WaitingTwo"],
        [ids[CITIZEN], "WaitingOne"],
      ]);
      for (const entry of listed) {
        expect(entry.requestedAt).toBeInstanceOf(Date);
        expect(Number.isNaN(entry.requestedAt.getTime())).toBe(false);
        expect(entry.playerId).not.toContain("yandex");
      }
      // Review R3: `count(*) OVER ()` is computed BEFORE `LIMIT` on the real planner, so
      // a capped read still carries the full total — what "…and M more" is built from.
      const capped = await listPendingNameChanges(pool, 1);
      expect(capped.entries).toHaveLength(1);
      expect(capped.total).toBe(2);
    });
  });

  // Task 0350: the walk-through command's query, against the real schema — the order,
  // the exclusion by history ROW id (not player id), and the total without skipped rows.
  describe("next request for the walk-through command (task 0350)", () => {
    const cancel = (yandexId: string) =>
      checkedRequest((agent) =>
        agent
          .post("/v1/profile/name-change-cancel")
          .set("Authorization", callerFor(yandexId))
          .send({}),
      );

    it("returns null when nothing is pending", async () => {
      await expect(fetchNextPending(pool, [])).resolves.toBeNull();
    });

    it("oldest first; skipped row ids are left out of the row AND the total", async () => {
      await submit(CITIZEN, "WaitingOne").expect(200);
      await submit(OTHER, "Иван_Петров").expect(200);
      const settled = await createYandexPlayer(pool, "yandex-nc-settled");
      await pool.query(
        `INSERT INTO player_name_history
           (player_id, old_display_name, new_display_name, moderation_status, decided_at)
         VALUES ($1, NULL, 'Decided', 'approved', now())`,
        [settled],
      );
      await pool.query(
        `UPDATE player_name_history SET changed_at = now() - interval '2 hours'
         WHERE player_id = $1 AND moderation_status = 'pending'`,
        [ids[OTHER]],
      );

      const first = await fetchNextPending(pool, []);
      expect(first).toEqual(
        expect.objectContaining({
          playerId: ids[OTHER],
          requestedName: "Иван_Петров",
          waitingTotal: 2,
        }),
      );
      expect(first?.requestedAt).toBeInstanceOf(Date);
      expect(first?.playerId).not.toContain("yandex");

      const second = await fetchNextPending(pool, [first!.historyId]);
      expect(second).toEqual(
        expect.objectContaining({
          playerId: ids[CITIZEN],
          requestedName: "WaitingOne",
          waitingTotal: 1,
        }),
      );
      await expect(
        fetchNextPending(pool, [first!.historyId, second!.historyId]),
      ).resolves.toBeNull();
    });

    it("a re-request after a skipped one shows: the skip is by row, not by player", async () => {
      await submit(CITIZEN, "FirstAsk").expect(200);
      const skipped = await fetchNextPending(pool, []);
      expect(skipped?.requestedName).toBe("FirstAsk");

      await cancel(CITIZEN).expect(200);
      await submit(CITIZEN, "SecondAsk").expect(200);

      const next = await fetchNextPending(pool, [skipped!.historyId]);
      expect(next).toEqual(
        expect.objectContaining({
          playerId: ids[CITIZEN],
          requestedName: "SecondAsk",
          waitingTotal: 1,
        }),
      );
      expect(next?.historyId).not.toBe(skipped?.historyId);
    });
  });
});
