import {
  INBOX_TEMPLATE_KEYS,
  INBOX_TEMPLATE_REQUIRED_PARAMS,
  InboxListResponseSchema,
  InboxMessageSchema,
  InboxTemplateKeySchema,
  MarkReadRequestSchema,
  SendMessageRequestSchema,
  isKnownInboxTemplateKey,
  missingInboxTemplateParams,
} from "../../../src/core/profile/InboxContract";

// The internal player id (task 0270) the service-authenticated send is addressed by.
const PLAYER_ID = "0b6f8a52-3c1e-4d7a-9f10-2a4b6c8d0e1f";

function templateMessage(overrides: Record<string, unknown> = {}) {
  return {
    id: 7,
    templateKey: "citizenship_earned",
    templateParams: {},
    title: null,
    body: null,
    sentAt: "2026-08-26T10:00:00.000Z",
    readAt: null,
    ...overrides,
  };
}

describe("InboxContract", () => {
  describe("template keys", () => {
    test("registers the supported citizenship, name-change and pattern keys", () => {
      expect([...INBOX_TEMPLATE_KEYS]).toEqual([
        "citizenship_earned",
        "citizenship_paid",
        "name_change_approved",
        "name_change_rejected",
        "name_change_cleared",
        "citizenship_granted",
        "territory_pattern_diagonal",
        "territory_pattern_mountain_ridge",
        "territory_pattern_circuit_board",
      ]);
      for (const key of INBOX_TEMPLATE_KEYS) {
        expect(InboxTemplateKeySchema.safeParse(key).success).toBe(true);
      }
    });

    test("rejects an unknown key", () => {
      expect(
        InboxTemplateKeySchema.safeParse("tournament_invite").success,
      ).toBe(false);
    });
  });

  describe("InboxMessageSchema", () => {
    test("accepts a template message and a literal message", () => {
      expect(InboxMessageSchema.safeParse(templateMessage()).success).toBe(
        true,
      );
      expect(
        InboxMessageSchema.safeParse(
          templateMessage({
            templateKey: null,
            title: "Hello",
            body: "Welcome",
            readAt: "2026-08-26T11:00:00.000Z",
          }),
        ).success,
      ).toBe(true);
    });

    test("accepts a template key this bundle does not know (lenient wire — review R3)", () => {
      // The server may deploy a new key ahead of the client; the LIST must
      // still parse, and the client skips that one message instead.
      expect(
        InboxMessageSchema.safeParse(
          templateMessage({ templateKey: "tournament_invite" }),
        ).success,
      ).toBe(true);
      expect(isKnownInboxTemplateKey("tournament_invite")).toBe(false);
      expect(isKnownInboxTemplateKey("citizenship_paid")).toBe(true);
      expect(isKnownInboxTemplateKey(null)).toBe(false);
    });

    test("rejects a non-positive id, an empty key, and a non-ISO timestamp", () => {
      expect(
        InboxMessageSchema.safeParse(templateMessage({ id: 0 })).success,
      ).toBe(false);
      expect(
        InboxMessageSchema.safeParse(templateMessage({ templateKey: "" }))
          .success,
      ).toBe(false);
      expect(
        InboxMessageSchema.safeParse(templateMessage({ sentAt: "yesterday" }))
          .success,
      ).toBe(false);
    });

    test("list response is an array of messages", () => {
      expect(
        InboxListResponseSchema.safeParse({ messages: [templateMessage()] })
          .success,
      ).toBe(true);
      expect(InboxListResponseSchema.safeParse({ messages: "x" }).success).toBe(
        false,
      );
    });
  });

  describe("MarkReadRequestSchema", () => {
    test("accepts mark-all (no ids) and a bounded id list", () => {
      expect(MarkReadRequestSchema.safeParse({}).success).toBe(true);
      expect(MarkReadRequestSchema.safeParse({ ids: [1, 2] }).success).toBe(
        true,
      );
    });

    test("rejects an empty id list, non-positive ids and >500 ids", () => {
      expect(MarkReadRequestSchema.safeParse({ ids: [] }).success).toBe(false);
      expect(MarkReadRequestSchema.safeParse({ ids: [0] }).success).toBe(false);
      expect(
        MarkReadRequestSchema.safeParse({
          ids: Array.from({ length: 501 }, (_, i) => i + 1),
        }).success,
      ).toBe(false);
    });

    // Task 0273 (S4), owner ruling D1: the legacy field is gone from the schema.
    // zod strips unknown keys, so an old client's body still PARSES — and then the
    // route 401s it for having no token. What must never happen is the id reaching
    // the parsed output, where a future route could read it again.
    test("strips a legacy yandexPlayerId instead of accepting it as a caller", () => {
      const parsed = MarkReadRequestSchema.safeParse({
        yandexPlayerId: "y1",
        ids: [1],
      });
      expect(parsed.success).toBe(true);
      expect(parsed.data).toEqual({ ids: [1] });
      expect(parsed.data).not.toHaveProperty("yandexPlayerId");
    });
  });

  describe("SendMessageRequestSchema (mirrors chk_message_content)", () => {
    test("is addressed by a uuid-shaped internal playerId — never a Yandex id (task 0270)", () => {
      expect(
        SendMessageRequestSchema.safeParse({
          playerId: PLAYER_ID,
          title: "T",
          body: "B",
        }).success,
      ).toBe(true);
      expect(
        SendMessageRequestSchema.safeParse({
          yandexPlayerId: "y1",
          title: "T",
          body: "B",
        }).success,
      ).toBe(false);
      expect(
        SendMessageRequestSchema.safeParse({
          playerId: "y1",
          title: "T",
          body: "B",
        }).success,
      ).toBe(false);
    });

    test("accepts a template send (with and without params)", () => {
      expect(
        SendMessageRequestSchema.safeParse({
          playerId: PLAYER_ID,
          templateKey: "name_change_rejected",
          templateParams: { name: "Alpha", reason: "too short" },
        }).success,
      ).toBe(true);
      expect(
        SendMessageRequestSchema.safeParse({
          playerId: PLAYER_ID,
          templateKey: "citizenship_paid",
        }).success,
      ).toBe(true);
    });

    test("accepts a literal send with both title and body", () => {
      expect(
        SendMessageRequestSchema.safeParse({
          playerId: PLAYER_ID,
          title: "Hello",
          body: "Welcome aboard.",
        }).success,
      ).toBe(true);
    });

    test("rejects neither-content, title-only, and body-only", () => {
      expect(
        SendMessageRequestSchema.safeParse({ playerId: PLAYER_ID }).success,
      ).toBe(false);
      expect(
        SendMessageRequestSchema.safeParse({ playerId: PLAYER_ID, title: "T" })
          .success,
      ).toBe(false);
      expect(
        SendMessageRequestSchema.safeParse({ playerId: PLAYER_ID, body: "B" })
          .success,
      ).toBe(false);
    });

    test("rejects an unknown template key and oversized literal fields", () => {
      expect(
        SendMessageRequestSchema.safeParse({
          playerId: PLAYER_ID,
          templateKey: "unknown",
        }).success,
      ).toBe(false);
      expect(
        SendMessageRequestSchema.safeParse({
          playerId: PLAYER_ID,
          title: "x".repeat(201),
          body: "ok",
        }).success,
      ).toBe(false);
      expect(
        SendMessageRequestSchema.safeParse({
          playerId: PLAYER_ID,
          title: "ok",
          body: "x".repeat(4_001),
        }).success,
      ).toBe(false);
    });

    test("rejects non-string / oversized template params", () => {
      expect(
        SendMessageRequestSchema.safeParse({
          playerId: PLAYER_ID,
          templateKey: "name_change_approved",
          templateParams: { name: 42 },
        }).success,
      ).toBe(false);
      expect(
        SendMessageRequestSchema.safeParse({
          playerId: PLAYER_ID,
          templateKey: "name_change_approved",
          templateParams: { name: "x".repeat(1_001) },
        }).success,
      ).toBe(false);
    });

    test("XOR (review R2): a template send must not also carry literal text or vice versa", () => {
      expect(
        SendMessageRequestSchema.safeParse({
          playerId: PLAYER_ID,
          templateKey: "citizenship_paid",
          title: "Welcome",
          body: "…",
        }).success,
      ).toBe(false);
      expect(
        SendMessageRequestSchema.safeParse({
          playerId: PLAYER_ID,
          templateKey: "citizenship_paid",
          title: "Welcome",
        }).success,
      ).toBe(false);
      // Literal sends carry no template params either.
      expect(
        SendMessageRequestSchema.safeParse({
          playerId: PLAYER_ID,
          title: "Hello",
          body: "Welcome.",
          templateParams: { name: "x" },
        }).success,
      ).toBe(false);
    });

    test("required params (review R4): a template send must supply every param its text uses", () => {
      expect(INBOX_TEMPLATE_REQUIRED_PARAMS.name_change_rejected).toEqual([
        "name",
        "reason",
      ]);
      expect(missingInboxTemplateParams("name_change_rejected", {})).toEqual([
        "name",
        "reason",
      ]);
      expect(
        missingInboxTemplateParams("name_change_rejected", {
          name: "Alpha",
          reason: "",
        }),
      ).toEqual(["reason"]);
      expect(
        missingInboxTemplateParams("citizenship_earned", undefined),
      ).toEqual([]);
      // Task 0250 S1: the neutral citizenship note substitutes nothing.
      expect(INBOX_TEMPLATE_REQUIRED_PARAMS.citizenship_granted).toEqual([]);
      expect(isKnownInboxTemplateKey("citizenship_granted")).toBe(true);
      // Task 0314: the clear note repeats the removed name and the reason.
      expect(INBOX_TEMPLATE_REQUIRED_PARAMS.name_change_cleared).toEqual([
        "name",
        "reason",
      ]);

      expect(
        SendMessageRequestSchema.safeParse({
          playerId: PLAYER_ID,
          templateKey: "name_change_rejected",
        }).success,
      ).toBe(false);
      expect(
        SendMessageRequestSchema.safeParse({
          playerId: PLAYER_ID,
          templateKey: "name_change_approved",
          templateParams: { name: "" },
        }).success,
      ).toBe(false);
      expect(
        SendMessageRequestSchema.safeParse({
          playerId: PLAYER_ID,
          templateKey: "name_change_approved",
          templateParams: { name: "Alpha" },
        }).success,
      ).toBe(true);
    });

    test("every registered key has a required-params entry", () => {
      for (const key of INBOX_TEMPLATE_KEYS) {
        expect(Array.isArray(INBOX_TEMPLATE_REQUIRED_PARAMS[key])).toBe(true);
      }
    });
  });
});
