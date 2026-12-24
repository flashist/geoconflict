// Route tests for the personal inbox (task 0012) over a mocked InboxRepo —
// same harness as Routes.test.ts / PaymentsRoutes.test.ts.

import {
  createApp,
  type InboxRepo,
  type ProfileRepo,
} from "../../src/profile-server/Routes";
import { withSupertest } from "../util/withSupertest";
import { TEST_SESSION_CONFIG, bearerFor } from "./support/sessionToken";

const TOKEN = "test-internal-token";
// Task 0270: "y1" is a known Yandex identity resolving to this internal id; the
// operator send route takes the internal id directly.
const PLAYER_ID = "0b6f8a52-3c1e-4d7a-9f10-2a4b6c8d0e1f";

function mockRepo(): ProfileRepo {
  return {
    ping: jest.fn().mockResolvedValue(undefined),
    getProfile: jest.fn().mockResolvedValue(null),
    creditMatchXp: jest.fn(),
    findPlayerByIdentity: jest
      .fn()
      .mockImplementation(async (_platform: string, id: string) =>
        id === "y1" ? PLAYER_ID : null,
      ),
    resolveExistingPlayer: jest.fn().mockResolvedValue(null),
    resolveOrCreatePlayer: jest.fn(),
    hasXpGrant: jest.fn().mockResolvedValue(false),
  };
}

function message(
  id: number,
  readAt: string | null = null,
  templateKey: string | null = "citizenship_earned",
) {
  return {
    id,
    templateKey,
    templateParams: {},
    title: null,
    body: null,
    sentAt: "2026-08-26T10:00:00.000Z",
    readAt,
  };
}

function mockInbox(overrides: Partial<InboxRepo> = {}): InboxRepo {
  return {
    listMessages: jest
      .fn()
      .mockResolvedValue({ status: "ok", messages: [message(2), message(1)] }),
    markRead: jest.fn().mockResolvedValue({ status: "ok", updated: 2 }),
    sendMessage: jest.fn().mockResolvedValue({ status: "sent", id: 9 }),
    ...overrides,
  };
}

/** `null` = build the app WITHOUT an inbox repo (an explicit `undefined` would hit the default). */
function appWith(
  inbox: InboxRepo | null = mockInbox(),
  repo: ProfileRepo = mockRepo(),
) {
  return createApp(
    repo,
    undefined,
    inbox ?? undefined,
    undefined,
    TEST_SESSION_CONFIG,
  );
}

// Since task 0273 (S4) the Bearer token is the ONLY way to be a caller.
const CALLER = bearerFor(PLAYER_ID);

describe("inbox routes", () => {
  const ORIGINAL = process.env.PROFILE_INTERNAL_TOKEN;
  beforeEach(() => {
    process.env.PROFILE_INTERNAL_TOKEN = TOKEN;
  });
  afterEach(() => {
    process.env.PROFILE_INTERNAL_TOKEN = ORIGINAL;
  });

  describe("GET /v1/messages", () => {
    // Task 0271, owner ruling D4: no token is "not logged in".
    test("401 session_invalid without a token", async () => {
      const res = await withSupertest(appWith(), async (agent) =>
        agent.get("/v1/messages"),
      );
      expect(res.status).toBe(401);
      expect(res.body).toEqual({ error: "session_invalid" });
    });

    test("403 not_citizen when the repo gates the caller", async () => {
      const inbox = mockInbox({
        listMessages: jest.fn().mockResolvedValue({ status: "not_citizen" }),
      });
      const res = await withSupertest(appWith(inbox), async (agent) =>
        agent.get("/v1/messages").set("Authorization", CALLER),
      );
      expect(res.status).toBe(403);
      expect(res.body).toEqual({ error: "not_citizen" });
      expect(inbox.listMessages).toHaveBeenCalledWith(PLAYER_ID);
    });

    // Task 0273 (S4), owner ruling D1: the legacy client-asserted Yandex id is
    // GONE. It used to resolve a caller here; now it is simply ignored.
    test("401 for a legacy yandexPlayerId query — never reads messages, never looks the identity up", async () => {
      const inbox = mockInbox();
      const repo = mockRepo();
      const res = await withSupertest(appWith(inbox, repo), async (agent) =>
        agent.get("/v1/messages?yandexPlayerId=y1"),
      );
      expect(res.status).toBe(401);
      expect(res.body).toEqual({ error: "session_invalid" });
      expect(inbox.listMessages).not.toHaveBeenCalled();
      expect(repo.findPlayerByIdentity).not.toHaveBeenCalled();
      expect(repo.resolveOrCreatePlayer).not.toHaveBeenCalled();
    });

    test("200 with the messages exactly as the repo orders them", async () => {
      // Non-citizenship keys: the two citizenship keys collapse (task 0250 S1).
      const inbox = mockInbox({
        listMessages: jest.fn().mockResolvedValue({
          status: "ok",
          messages: [
            message(3, null, "name_change_approved"),
            message(2, null, "name_change_rejected"),
            message(1, null, "name_change_cleared"),
          ],
        }),
      });
      const res = await withSupertest(appWith(inbox), async (agent) =>
        agent.get("/v1/messages").set("Authorization", CALLER),
      );
      expect(res.status).toBe(200);
      expect(res.body.messages.map((m: { id: number }) => m.id)).toEqual([
        3, 2, 1,
      ]);
    });

    // Task 0250 S1, leak L4: an unverified caller must not learn from the inbox
    // whether a citizen paid or earned. Attempt the leak on both fixtures.
    describe("equalized citizenship messages (task 0250 S1, L4)", () => {
      const leaks = (body: { messages: { templateKey: string | null }[] }) =>
        body.messages.some(
          (m) =>
            m.templateKey === "citizenship_paid" ||
            m.templateKey === "citizenship_earned",
        );
      const listOf = (messages: ReturnType<typeof message>[]) =>
        mockInbox({
          listMessages: jest.fn().mockResolvedValue({ status: "ok", messages }),
        });
      const get = (inbox: InboxRepo) =>
        withSupertest(appWith(inbox), async (agent) =>
          agent.get("/v1/messages").set("Authorization", CALLER),
        );

      test("a stored citizenship_paid is served as citizenship_granted", async () => {
        const res = await get(listOf([message(7, null, "citizenship_paid")]));
        expect(res.status).toBe(200);
        expect(res.body.messages).toEqual([
          { ...message(7, null, "citizenship_granted") },
        ]);
        expect(leaks(res.body)).toBe(false);
      });

      test("a paid list and an earned list give identical responses", async () => {
        const paid = await get(listOf([message(5, null, "citizenship_paid")]));
        const earned = await get(
          listOf([message(5, null, "citizenship_earned")]),
        );
        expect(leaks(paid.body)).toBe(false);
        expect(leaks(earned.body)).toBe(false);
        expect(paid.status).toBe(earned.status);
        expect(paid.body).toEqual(earned.body);
        expect(JSON.stringify(paid.body).length).toBe(
          JSON.stringify(earned.body).length,
        );
      });

      test("earned-then-paid collapses to ONE message — the oldest — like an earned-only list", async () => {
        const both = await get(
          listOf([
            message(9, null, "citizenship_paid"),
            message(8, null, "name_change_approved"),
            message(4, "2026-08-27T10:00:00.000Z", "citizenship_earned"),
          ]),
        );
        expect(both.status).toBe(200);
        expect(both.body.messages).toEqual([
          message(8, null, "name_change_approved"),
          message(4, "2026-08-27T10:00:00.000Z", "citizenship_granted"),
        ]);
        expect(leaks(both.body)).toBe(false);
      });
    });

    // Task 0250 S3b: a verified caller reads its OWN messages with the original
    // keys; every other caller still gets exactly the S1 list above.
    describe("the verified owner view (task 0250 S3b)", () => {
      const listOf = (messages: ReturnType<typeof message>[]) =>
        mockInbox({
          listMessages: jest.fn().mockResolvedValue({ status: "ok", messages }),
        });
      const getAs = (inbox: InboxRepo, verified: boolean) =>
        withSupertest(appWith(inbox), async (agent) =>
          agent
            .get("/v1/messages")
            .set("Authorization", bearerFor(PLAYER_ID, { verified })),
        );
      const earnedThenPaid = () => [
        message(9, null, "citizenship_paid"),
        message(8, null, "name_change_approved"),
        message(4, "2026-08-27T10:00:00.000Z", "citizenship_earned"),
      ];

      test("verified → the stored keys verbatim, nothing collapsed", async () => {
        const res = await getAs(listOf(earnedThenPaid()), true);
        expect(res.status).toBe(200);
        expect(res.body.messages).toEqual(earnedThenPaid());
      });

      test("unverified → exactly the S1 list (deep-equal, same byte length)", async () => {
        const unverified = await getAs(listOf(earnedThenPaid()), false);
        const s1 = await withSupertest(
          appWith(listOf(earnedThenPaid())),
          async (agent) =>
            agent.get("/v1/messages").set("Authorization", CALLER),
        );
        expect(unverified.body).toEqual(s1.body);
        expect(unverified.body.messages).toEqual([
          message(8, null, "name_change_approved"),
          message(4, "2026-08-27T10:00:00.000Z", "citizenship_granted"),
        ]);
        expect(JSON.stringify(unverified.body).length).toBe(
          JSON.stringify(s1.body).length,
        );
      });

      test("a paid citizen's verified and unverified lists differ (the branch really runs)", async () => {
        const verified = await getAs(
          listOf([message(7, null, "citizenship_paid")]),
          true,
        );
        const unverified = await getAs(
          listOf([message(7, null, "citizenship_paid")]),
          false,
        );
        expect(verified.body.messages[0].templateKey).toBe("citizenship_paid");
        expect(unverified.body.messages[0].templateKey).toBe(
          "citizenship_granted",
        );
      });

      test("Cache-Control: no-store for EVERY caller", async () => {
        for (const verified of [true, false]) {
          const res = await getAs(listOf(earnedThenPaid()), verified);
          expect(res.headers["cache-control"]).toBe("no-store");
        }
      });

      test("a verified token for a non-citizen / missing player → 403, as today", async () => {
        const inbox = mockInbox({
          listMessages: jest.fn().mockResolvedValue({ status: "not_citizen" }),
        });
        const res = await getAs(inbox, true);
        expect(res.status).toBe(403);
        expect(res.body).toEqual({ error: "not_citizen" });
      });
    });

    test("500 when the repo throws", async () => {
      const inbox = mockInbox({
        listMessages: jest.fn().mockRejectedValue(new Error("db down")),
      });
      const res = await withSupertest(appWith(inbox), async (agent) =>
        agent.get("/v1/messages").set("Authorization", CALLER),
      );
      expect(res.status).toBe(500);
      expect(res.body).toEqual({ error: "internal_error" });
    });

    test("carries CORS headers so the game origin can read it", async () => {
      const res = await withSupertest(appWith(), async (agent) =>
        agent
          .get("/v1/messages")
          .set("Authorization", CALLER)
          .set("Origin", "https://geoconflict.ru"),
      );
      expect(res.headers["access-control-allow-origin"]).toBe("*");
      expect(res.headers["access-control-allow-methods"]).toBe("GET, PATCH");
    });

    test("OPTIONS preflight answers 204 with CORS headers before touching the repo", async () => {
      const inbox = mockInbox();
      const res = await withSupertest(appWith(inbox), async (agent) =>
        agent
          .options("/v1/messages/read")
          .set("Origin", "https://geoconflict.ru")
          .set("Access-Control-Request-Method", "PATCH"),
      );
      expect(res.status).toBe(204);
      expect(res.headers["access-control-allow-origin"]).toBe("*");
      expect(res.headers["access-control-allow-headers"]).toBe(
        "Content-Type, Authorization",
      );
      expect(inbox.listMessages).not.toHaveBeenCalled();
      expect(inbox.markRead).not.toHaveBeenCalled();
    });

    test("503 inbox_unavailable when no inbox repo is wired", async () => {
      const res = await withSupertest(appWith(null), async (agent) =>
        agent.get("/v1/messages").set("Authorization", CALLER),
      );
      expect(res.status).toBe(503);
      expect(res.body).toEqual({ error: "inbox_unavailable" });
      // Still readable cross-origin (the browser must see the 503).
      expect(res.headers["access-control-allow-origin"]).toBe("*");
    });
  });

  describe("PATCH /v1/messages/read", () => {
    // Task 0250 S1 (review R2): the route lists first, so it can leave out the
    // citizenship messages the list hides. Both fixtures here are VISIBLE.
    const visibleList = () => ({
      status: "ok",
      messages: [
        message(3, null, "name_change_approved"),
        message(2, "2026-08-26T11:00:00.000Z", null),
        message(1),
      ],
    });

    test("marks ALL read when ids are absent — every visible unread message, by id", async () => {
      const inbox = mockInbox({
        listMessages: jest.fn().mockResolvedValue(visibleList()),
      });
      const res = await withSupertest(appWith(inbox), async (agent) =>
        agent.patch("/v1/messages/read").set("Authorization", CALLER).send({}),
      );
      expect(res.status).toBe(200);
      expect(res.body).toEqual({ updated: 2 });
      expect(inbox.listMessages).toHaveBeenCalledWith(PLAYER_ID);
      // The hidden-ids call is made even with none to hide (constant work).
      expect(inbox.markRead).toHaveBeenNthCalledWith(1, PLAYER_ID, []);
      expect(inbox.markRead).toHaveBeenNthCalledWith(2, PLAYER_ID, [3, 1]);
    });

    test("marks only the given ids", async () => {
      const inbox = mockInbox({
        listMessages: jest.fn().mockResolvedValue(visibleList()),
        markRead: jest.fn().mockResolvedValue({ status: "ok", updated: 1 }),
      });
      const res = await withSupertest(appWith(inbox), async (agent) =>
        agent
          .patch("/v1/messages/read")
          .set("Authorization", CALLER)
          .send({ ids: [2] }),
      );
      expect(res.status).toBe(200);
      expect(res.body).toEqual({ updated: 1 });
      expect(inbox.markRead).toHaveBeenCalledTimes(1);
      expect(inbox.markRead).toHaveBeenCalledWith(PLAYER_ID, [2]);
    });

    test("400 on a malformed body (empty ids); 401 with no token (task 0271, D4)", async () => {
      const inbox = mockInbox();
      const empty = await withSupertest(appWith(inbox), async (agent) =>
        agent
          .patch("/v1/messages/read")
          .set("Authorization", CALLER)
          .send({ ids: [] }),
      );
      expect(empty.status).toBe(400);
      const noId = await withSupertest(appWith(inbox), async (agent) =>
        agent.patch("/v1/messages/read").send({ ids: [1] }),
      );
      expect(noId.status).toBe(401);
      expect(noId.body).toEqual({ error: "session_invalid" });
      expect(inbox.markRead).not.toHaveBeenCalled();
    });

    test("403 not_citizen from the list gate, without marking anything", async () => {
      const inbox = mockInbox({
        listMessages: jest.fn().mockResolvedValue({ status: "not_citizen" }),
      });
      const res = await withSupertest(appWith(inbox), async (agent) =>
        agent.patch("/v1/messages/read").set("Authorization", CALLER).send({}),
      );
      expect(res.status).toBe(403);
      expect(res.body).toEqual({ error: "not_citizen" });
      expect(inbox.markRead).not.toHaveBeenCalled();
    });

    test("403 not_citizen from the mark gate", async () => {
      const inbox = mockInbox({
        markRead: jest.fn().mockResolvedValue({ status: "not_citizen" }),
      });
      const res = await withSupertest(appWith(inbox), async (agent) =>
        agent.patch("/v1/messages/read").set("Authorization", CALLER).send({}),
      );
      expect(res.status).toBe(403);
    });

    // Task 0273 (S4): a legacy id in the body no longer names a caller.
    test("401 for a legacy yandexPlayerId body, without touching either repo", async () => {
      const inbox = mockInbox();
      const repo = mockRepo();
      const res = await withSupertest(appWith(inbox, repo), async (agent) =>
        agent.patch("/v1/messages/read").send({ yandexPlayerId: "y1" }),
      );
      expect(res.status).toBe(401);
      expect(res.body).toEqual({ error: "session_invalid" });
      expect(inbox.markRead).not.toHaveBeenCalled();
      expect(repo.findPlayerByIdentity).not.toHaveBeenCalled();
      expect(repo.resolveOrCreatePlayer).not.toHaveBeenCalled();
    });

    test("500 when the repo throws", async () => {
      const inbox = mockInbox({
        markRead: jest.fn().mockRejectedValue(new Error("db down")),
      });
      const res = await withSupertest(appWith(inbox), async (agent) =>
        agent.patch("/v1/messages/read").set("Authorization", CALLER).send({}),
      );
      expect(res.status).toBe(500);
      const listFails = await withSupertest(
        appWith(
          mockInbox({
            listMessages: jest.fn().mockRejectedValue(new Error("db down")),
          }),
        ),
        async (agent) =>
          agent
            .patch("/v1/messages/read")
            .set("Authorization", CALLER)
            .send({}),
      );
      expect(listFails.status).toBe(500);
    });

    // Task 0250 S1, review R2 (owner ruling Q-B): the count must never reveal a
    // citizenship message GET /v1/messages hides — a second one means at least
    // one purchase. An in-memory inbox, so `updated` is a real count.
    describe("attempted leak: hidden citizenship messages (task 0250 S1, R2)", () => {
      type Stored = ReturnType<typeof message>;
      function fakeInbox(stored: Stored[], listed = stored): InboxRepo {
        return mockInbox({
          listMessages: jest.fn().mockImplementation(async () => ({
            status: "ok",
            messages: listed.map((row) => ({ ...row })),
          })),
          markRead: jest
            .fn()
            .mockImplementation(async (_id: string, ids?: number[]) => {
              let updated = 0;
              for (const row of stored) {
                if (
                  row.readAt === null &&
                  (ids === undefined || ids.includes(row.id))
                ) {
                  row.readAt = "2026-08-27T00:00:00.000Z";
                  updated += 1;
                }
              }
              return { status: "ok", updated };
            }),
        });
      }
      const READ = "2026-08-26T12:00:00.000Z";
      // Earned only: one citizenship message, already read.
      const earnedOnly = () => [message(1, READ, "citizenship_earned")];
      // Earned, then paid: the NEWER paid message is hidden, and still unread.
      const earnedThenPaid = () => [
        message(2, null, "citizenship_paid"),
        message(1, READ, "citizenship_earned"),
      ];
      const patch = (inbox: InboxRepo, body: object) =>
        withSupertest(appWith(inbox), async (agent) =>
          agent
            .patch("/v1/messages/read")
            .set("Authorization", CALLER)
            .send(body),
        );

      test("mark-all answers the same for earned-only and earned-then-paid, and still marks the hidden row", async () => {
        const hiddenRows = earnedThenPaid();
        const earned = await patch(fakeInbox(earnedOnly()), {});
        const paid = await patch(fakeInbox(hiddenRows), {});
        expect(earned.status).toBe(200);
        expect(paid.status).toBe(200);
        expect(paid.body).toEqual(earned.body);
        expect(paid.body).toEqual({ updated: 0 });
        // Mark-all still marks it (plan § 6) — only the COUNT leaves it out.
        expect(hiddenRows[0].readAt).not.toBeNull();
      });

      test("a hidden id answers like an id that does not exist, and is not marked", async () => {
        const hiddenRows = earnedThenPaid();
        const earned = await patch(fakeInbox(earnedOnly()), { ids: [2] });
        const paid = await patch(fakeInbox(hiddenRows), { ids: [2] });
        expect(paid.body).toEqual(earned.body);
        expect(paid.body).toEqual({ updated: 0 });
        expect(hiddenRows[0].readAt).toBeNull();
      });

      test("an item receipt omitted from the list cannot be confirmed by guessing its ID", async () => {
        const visible = message(1, null, "name_change_approved");
        const hidden = message(2, null, "territory_pattern_diagonal");
        const stored = [hidden, visible];
        const inbox = fakeInbox(stored, [visible]);
        const absent = await patch(inbox, { ids: [3] });
        const guessed = await patch(inbox, { ids: [2] });
        expect(absent.status).toBe(200);
        expect(guessed.body).toEqual(absent.body);
        expect(guessed.body).toEqual({ updated: 0 });
        expect(hidden.readAt).toBeNull();
        const mixed = await patch(inbox, { ids: [1, 2, 3] });
        expect(mixed.body).toEqual({ updated: 1 });
        expect(inbox.markRead).toHaveBeenLastCalledWith(PLAYER_ID, [1]);
        expect(visible.readAt).not.toBeNull();
        expect(hidden.readAt).toBeNull();
        const owner = await withSupertest(appWith(inbox), async (agent) =>
          agent
            .patch("/v1/messages/read")
            .set("Authorization", bearerFor(PLAYER_ID, { verified: true }))
            .send({ ids: [2] }),
        );
        expect(owner.body).toEqual({ updated: 1 });
        expect(hidden.readAt).not.toBeNull();
      });

      test("the visible message is still counted, the same for both", async () => {
        const unreadEarned = [message(1, null, "citizenship_earned")];
        const unreadBoth = [
          message(2, null, "citizenship_paid"),
          message(1, null, "citizenship_earned"),
        ];
        const earned = await patch(fakeInbox(unreadEarned), {});
        const paid = await patch(fakeInbox(unreadBoth), {});
        expect(earned.body).toEqual({ updated: 1 });
        expect(paid.body).toEqual({ updated: 1 });
        const earnedById = await patch(fakeInbox([message(1)]), { ids: [1] });
        const paidById = await patch(
          fakeInbox([message(2, null, "citizenship_paid"), message(1)]),
          { ids: [1, 2] },
        );
        expect(earnedById.body).toEqual({ updated: 1 });
        expect(paidById.body).toEqual({ updated: 1 });
      });

      // Task 0250 S3b: nothing is hidden from the verified owner — `updated`
      // counts every one of its own unread rows, with the same query pattern.
      describe("verified caller (task 0250 S3b)", () => {
        const patchVerified = (inbox: InboxRepo, body: object) =>
          withSupertest(appWith(inbox), async (agent) =>
            agent
              .patch("/v1/messages/read")
              .set("Authorization", bearerFor(PLAYER_ID, { verified: true }))
              .send(body),
          );

        test("earned-then-paid: both citizenship rows are visible and mark-all counts both", async () => {
          const rows = [
            message(2, null, "citizenship_paid"),
            message(1, null, "citizenship_earned"),
          ];
          const inbox = fakeInbox(rows);
          const res = await patchVerified(inbox, {});
          expect(res.status).toBe(200);
          expect(res.body).toEqual({ updated: 2 });
          expect(rows.every((row) => row.readAt !== null)).toBe(true);
          // Same two calls as the S1 path: the (empty) hidden set, then the visible.
          expect(inbox.markRead).toHaveBeenNthCalledWith(1, PLAYER_ID, []);
          expect(inbox.markRead).toHaveBeenNthCalledWith(2, PLAYER_ID, [2, 1]);
        });

        test("by id: the newer paid row is confirmed, not treated as foreign", async () => {
          const rows = earnedThenPaid();
          const res = await patchVerified(fakeInbox(rows), { ids: [2] });
          expect(res.body).toEqual({ updated: 1 });
          expect(rows[0].readAt).not.toBeNull();
        });

        test("the same stored rows answer differently for an unverified caller (the branch really runs)", async () => {
          const unverified = await patch(fakeInbox(earnedThenPaid()), {
            ids: [2],
          });
          const verified = await patchVerified(fakeInbox(earnedThenPaid()), {
            ids: [2],
          });
          expect(unverified.body).toEqual({ updated: 0 });
          expect(verified.body).toEqual({ updated: 1 });
        });
      });
    });
  });

  describe("POST /internal/v1/messages/send", () => {
    test("401 without a token", async () => {
      const inbox = mockInbox();
      const res = await withSupertest(appWith(inbox), async (agent) =>
        agent
          .post("/internal/v1/messages/send")
          .send({ playerId: PLAYER_ID, title: "T", body: "B" }),
      );
      expect(res.status).toBe(401);
      expect(inbox.sendMessage).not.toHaveBeenCalled();
    });

    test("400 when addressed by a Yandex id instead of the internal playerId", async () => {
      const inbox = mockInbox();
      const res = await withSupertest(appWith(inbox), async (agent) =>
        agent
          .post("/internal/v1/messages/send")
          .set("authorization", `Bearer ${TOKEN}`)
          .send({ yandexPlayerId: "y1", title: "T", body: "B" }),
      );
      expect(res.status).toBe(400);
      expect(inbox.sendMessage).not.toHaveBeenCalled();
    });

    test("400 when playerId is not uuid-shaped (a clean 400, not a pg 22P02 → 500)", async () => {
      const inbox = mockInbox();
      const res = await withSupertest(appWith(inbox), async (agent) =>
        agent
          .post("/internal/v1/messages/send")
          .set("authorization", `Bearer ${TOKEN}`)
          .send({ playerId: "not-a-uuid", title: "T", body: "B" }),
      );
      expect(res.status).toBe(400);
      expect(inbox.sendMessage).not.toHaveBeenCalled();
    });

    test("400 when neither a template nor title+body is given", async () => {
      const res = await withSupertest(appWith(), async (agent) =>
        agent
          .post("/internal/v1/messages/send")
          .set("authorization", `Bearer ${TOKEN}`)
          .send({ playerId: PLAYER_ID, title: "only a title" }),
      );
      expect(res.status).toBe(400);
    });

    test("400 when a template send ALSO carries literal text (XOR — review R2)", async () => {
      const inbox = mockInbox();
      const res = await withSupertest(appWith(inbox), async (agent) =>
        agent
          .post("/internal/v1/messages/send")
          .set("authorization", `Bearer ${TOKEN}`)
          .send({
            playerId: PLAYER_ID,
            templateKey: "citizenship_paid",
            title: "Welcome",
            body: "…",
          }),
      );
      expect(res.status).toBe(400);
      expect(inbox.sendMessage).not.toHaveBeenCalled();
    });

    test("400 when a template send is missing a required param (review R4)", async () => {
      const inbox = mockInbox();
      const res = await withSupertest(appWith(inbox), async (agent) =>
        agent
          .post("/internal/v1/messages/send")
          .set("authorization", `Bearer ${TOKEN}`)
          .send({
            playerId: PLAYER_ID,
            templateKey: "name_change_rejected",
            templateParams: { name: "Alpha" },
          }),
      );
      expect(res.status).toBe(400);
      expect(inbox.sendMessage).not.toHaveBeenCalled();
    });

    test("404 no_profile when the recipient has no profile row", async () => {
      const inbox = mockInbox({
        sendMessage: jest.fn().mockResolvedValue({ status: "no_profile" }),
      });
      const res = await withSupertest(appWith(inbox), async (agent) =>
        agent
          .post("/internal/v1/messages/send")
          .set("authorization", `Bearer ${TOKEN}`)
          .send({
            playerId: "11111111-2222-3333-4444-555555555555",
            templateKey: "citizenship_paid",
          }),
      );
      expect(res.status).toBe(404);
      expect(res.body).toEqual({ error: "no_profile" });
    });

    test("200 { id } on a template send and on a literal send", async () => {
      const inbox = mockInbox();
      const template = await withSupertest(appWith(inbox), async (agent) =>
        agent
          .post("/internal/v1/messages/send")
          .set("authorization", `Bearer ${TOKEN}`)
          .send({
            playerId: PLAYER_ID,
            templateKey: "name_change_approved",
            templateParams: { name: "Alpha" },
          }),
      );
      expect(template.status).toBe(200);
      expect(template.body).toEqual({ id: 9 });
      expect(inbox.sendMessage).toHaveBeenCalledWith({
        playerId: PLAYER_ID,
        templateKey: "name_change_approved",
        templateParams: { name: "Alpha" },
      });

      const literal = await withSupertest(appWith(inbox), async (agent) =>
        agent
          .post("/internal/v1/messages/send")
          .set("authorization", `Bearer ${TOKEN}`)
          .send({ playerId: PLAYER_ID, title: "Hello", body: "Welcome." }),
      );
      expect(literal.status).toBe(200);
      expect(inbox.sendMessage).toHaveBeenLastCalledWith({
        playerId: PLAYER_ID,
        title: "Hello",
        body: "Welcome.",
      });
    });

    test("500 when the repo throws", async () => {
      const inbox = mockInbox({
        sendMessage: jest.fn().mockRejectedValue(new Error("db down")),
      });
      const res = await withSupertest(appWith(inbox), async (agent) =>
        agent
          .post("/internal/v1/messages/send")
          .set("authorization", `Bearer ${TOKEN}`)
          .send({ playerId: PLAYER_ID, title: "T", body: "B" }),
      );
      expect(res.status).toBe(500);
    });

    test("503 inbox_unavailable when no inbox repo is wired (after auth)", async () => {
      const res = await withSupertest(appWith(null), async (agent) =>
        agent
          .post("/internal/v1/messages/send")
          .set("authorization", `Bearer ${TOKEN}`)
          .send({ playerId: PLAYER_ID, title: "T", body: "B" }),
      );
      expect(res.status).toBe(503);
    });

    test("internal send carries NO CORS header", async () => {
      const res = await withSupertest(appWith(), async (agent) =>
        agent
          .post("/internal/v1/messages/send")
          .set("authorization", `Bearer ${TOKEN}`)
          .set("Origin", "https://geoconflict.ru")
          .send({ playerId: PLAYER_ID, title: "T", body: "B" }),
      );
      expect(res.status).toBe(200);
      expect(res.headers["access-control-allow-origin"]).toBeUndefined();
    });
  });
});
