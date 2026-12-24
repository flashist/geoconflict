import { z } from "zod";
import {
  canSelectPattern,
  getPatternAccess,
  PATTERN_ACCESS_POLICY,
  type PatternAccessPolicy,
} from "../../../src/core/PatternAccess";
import {
  CreditBatchRequestSchema,
  CreditItemSchema,
  CreditResultSchema,
  PlayerResolveRequestSchema,
  PlayerResolveResponseSchema,
} from "../../../src/core/profile/CreditContract";
import { InternalPlayerIdSchema } from "../../../src/core/profile/InboxContract";

const PLAYER_ID = "0b6f8a52-3c1e-4d7a-9f10-2a4b6c8d0e1f";

function validItem() {
  return { gameId: "game-1", playerId: PLAYER_ID, xpAwarded: 10 };
}

describe("CreditContract", () => {
  test("accepts a well-formed batch", () => {
    const parsed = CreditBatchRequestSchema.parse({ credits: [validItem()] });
    expect(parsed.credits).toHaveLength(1);
    expect(parsed.credits[0].playerId).toBe(PLAYER_ID);
  });

  test("rejects an empty batch", () => {
    expect(() => CreditBatchRequestSchema.parse({ credits: [] })).toThrow();
  });

  test("rejects a batch over the 500-item cap", () => {
    const credits = Array.from({ length: 501 }, (_, i) => ({
      ...validItem(),
      gameId: `game-${i}`,
    }));
    expect(() => CreditBatchRequestSchema.parse({ credits })).toThrow();
  });

  test("rejects missing fields", () => {
    expect(() =>
      CreditItemSchema.parse({ gameId: "g", xpAwarded: 10 }),
    ).toThrow();
    expect(() =>
      CreditItemSchema.parse({ gameId: "g", playerId: PLAYER_ID }),
    ).toThrow();
  });

  // Task 0272 (S3): the credit wire is keyed by the INTERNAL player id. A body in
  // the retired Yandex-keyed shape is not a credit any more.
  test("rejects a legacy yandexPlayerId-keyed item", () => {
    expect(() =>
      CreditItemSchema.parse({
        gameId: "g",
        yandexPlayerId: "yandex-1",
        xpAwarded: 10,
      }),
    ).toThrow();
  });

  test("rejects a playerId that is not a UUID", () => {
    expect(() =>
      CreditItemSchema.parse({ ...validItem(), playerId: "yandex-1" }),
    ).toThrow();
    expect(() =>
      CreditItemSchema.parse({ ...validItem(), playerId: "" }),
    ).toThrow();
  });

  test("rejects non-positive and non-integer xpAwarded", () => {
    expect(() =>
      CreditItemSchema.parse({ ...validItem(), xpAwarded: 0 }),
    ).toThrow();
    expect(() =>
      CreditItemSchema.parse({ ...validItem(), xpAwarded: -10 }),
    ).toThrow();
    expect(() =>
      CreditItemSchema.parse({ ...validItem(), xpAwarded: 1.5 }),
    ).toThrow();
  });

  test("rejects an oversized xpAwarded (ledger int overflow guard)", () => {
    expect(() =>
      CreditItemSchema.parse({ ...validItem(), xpAwarded: 10_001 }),
    ).toThrow();
  });

  test("rejects empty/oversized game ids", () => {
    expect(() =>
      CreditItemSchema.parse({ ...validItem(), gameId: "" }),
    ).toThrow();
    expect(() =>
      CreditItemSchema.parse({ ...validItem(), gameId: "g".repeat(129) }),
    ).toThrow();
  });

  test("a result carries the playerId and keeps the no_profile status", () => {
    const parsed = CreditResultSchema.parse({
      gameId: "game-1",
      playerId: PLAYER_ID,
      status: "no_profile",
    });
    expect(parsed.status).toBe("no_profile");
  });
});

describe("PlayerResolveRequestSchema", () => {
  test("accepts a yandex_games platform id", () => {
    const parsed = PlayerResolveRequestSchema.parse({
      platform: "yandex_games",
      platformUserId: "yandex-1",
    });
    expect(parsed).toEqual({
      platform: "yandex_games",
      platformUserId: "yandex-1",
    });
  });

  test("rejects any platform other than yandex_games", () => {
    expect(() =>
      PlayerResolveRequestSchema.parse({
        platform: "steam",
        platformUserId: "yandex-1",
      }),
    ).toThrow();
    expect(() =>
      PlayerResolveRequestSchema.parse({ platformUserId: "yandex-1" }),
    ).toThrow();
  });

  test("platformUserId length boundaries: 0 and 129 rejected, 1 and 128 accepted", () => {
    const at = (length: number) => ({
      platform: "yandex_games",
      platformUserId: "y".repeat(length),
    });
    expect(() => PlayerResolveRequestSchema.parse(at(0))).toThrow();
    expect(PlayerResolveRequestSchema.parse(at(1)).platformUserId).toHaveLength(
      1,
    );
    expect(
      PlayerResolveRequestSchema.parse(at(128)).platformUserId,
    ).toHaveLength(128);
    expect(() => PlayerResolveRequestSchema.parse(at(129))).toThrow();
  });
});

describe("PlayerResolveResponseSchema", () => {
  test("accepts a UUID playerId and a boolean isCitizen", () => {
    expect(
      PlayerResolveResponseSchema.parse({
        playerId: PLAYER_ID,
        isCitizen: true,
      }),
    ).toEqual({ playerId: PLAYER_ID, isCitizen: true });
  });

  test("rejects a non-UUID playerId and a non-boolean isCitizen", () => {
    expect(() =>
      PlayerResolveResponseSchema.parse({
        playerId: "yandex-1",
        isCitizen: false,
      }),
    ).toThrow();
    expect(() =>
      PlayerResolveResponseSchema.parse({
        playerId: PLAYER_ID,
        isCitizen: "true",
      }),
    ).toThrow();
  });
});

describe("pattern resolve contract (0530)", () => {
  const request = { platform: "yandex_games", platformUserId: "yandex-1" };
  const reply = { playerId: PLAYER_ID, isCitizen: true, verified: true };
  const selection = { patternName: "diagonal" };
  const decision = {
    ...selection,
    productId: "test_durable_item",
    expiresAtMs: Date.now() + 1000,
  };

  test("optional request and decision survive parsing; old reply drops the decision", () => {
    expect(
      PlayerResolveRequestSchema.parse({
        ...request,
        requestedPattern: selection,
      }).requestedPattern,
    ).toEqual(selection);
    expect(
      PlayerResolveResponseSchema.parse({ ...reply, patternDecision: decision })
        .patternDecision,
    ).toEqual(decision);
    const old = z.object({
      playerId: InternalPlayerIdSchema,
      isCitizen: z.boolean(),
      verified: z.boolean().optional(),
    });
    expect(old.parse({ ...reply, patternDecision: decision })).toEqual(reply);
    expect(
      PlayerResolveResponseSchema.parse(reply).patternDecision,
    ).toBeUndefined();
  });

  test.each([
    null,
    { patternName: "pattern:*" },
    { patternName: "diagonal", patternColorPaletteName: null },
    { patternName: "diagonal", productId: "test_durable_item" },
  ])(
    "malformed requested pattern %p preserves identity",
    (requestedPattern) => {
      const parsed = PlayerResolveRequestSchema.parse({
        ...request,
        requestedPattern,
      });
      expect(parsed.requestedPattern).toBeUndefined();
      expect(parsed.platformUserId).toBe(request.platformUserId);
    },
  );

  test.each([
    null,
    true,
    { ...decision, expiresAtMs: "tomorrow" },
    { ...decision, productId: "" },
    { ...decision, entitlements: ["test_durable_item"] },
  ])("malformed decision %p preserves identity", (patternDecision) => {
    const parsed = PlayerResolveResponseSchema.parse({
      ...reply,
      patternDecision,
    });
    expect(parsed.patternDecision).toBeUndefined();
    expect(parsed).toMatchObject(reply);
  });

  test("only enabled, explicitly mapped patterns in existing colors can be used", () => {
    expect(Object.keys(PATTERN_ACCESS_POLICY).sort()).toEqual([
      "checkerboard",
      "circuit_board",
      "diagonal",
      "mountain_ridge",
      "stripes_h",
      "stripes_v",
    ]);
    for (const patternName of ["stripes_v", "stripes_h", "checkerboard"]) {
      expect(getPatternAccess({ patternName })).toEqual({ kind: "free" });
      expect(canSelectPattern({ patternName }, [])).toBe(true);
      expect(
        getPatternAccess({ patternName, patternColorPaletteName: "global" }),
      ).toBeUndefined();
    }
    for (const [patternName, productId] of [
      ["diagonal", "territory_pattern_diagonal"],
      ["mountain_ridge", "territory_pattern_mountain_ridge"],
      ["circuit_board", "territory_pattern_circuit_board"],
    ]) {
      expect(PATTERN_ACCESS_POLICY[patternName]).toEqual({
        kind: "paid",
        enabled: true,
        productId,
      });
      const disabledPolicy: PatternAccessPolicy = {
        [patternName]: { kind: "paid", enabled: false, productId },
      };
      expect(getPatternAccess({ patternName })).toEqual({
        kind: "paid",
        productId,
      });
      expect(canSelectPattern({ patternName }, [productId])).toBe(true);
      expect(canSelectPattern({ patternName }, [])).toBe(false);
      expect(canSelectPattern({ patternName }, ["citizenship"])).toBe(false);
      expect(
        canSelectPattern({ patternName }, [productId], disabledPolicy),
      ).toBe(false);
      expect(getPatternAccess({ patternName }, disabledPolicy)).toBeUndefined();
    }
    const policy: PatternAccessPolicy = {
      stripes_v: { kind: "free", enabled: true },
      diagonal: { kind: "paid", enabled: true, productId: "test_durable_item" },
      mountain_ridge: { kind: "paid", enabled: true, productId: null },
    };
    expect(getPatternAccess({ patternName: "stripes_v" }, policy)).toEqual({
      kind: "free",
    });
    expect(getPatternAccess(selection, policy)).toEqual({
      kind: "paid",
      productId: decision.productId,
    });
    expect(canSelectPattern(selection, [decision.productId], policy)).toBe(
      true,
    );
    expect(canSelectPattern(selection, ["other_product"], policy)).toBe(false);
    expect(canSelectPattern(selection, [], policy)).toBe(false);
    for (const patternName of [
      "default",
      "unknown",
      "constructor",
      "mountain_ridge",
    ]) {
      expect(getPatternAccess({ patternName }, policy)).toBeUndefined();
    }
    for (const patternName of ["stripes_v", "diagonal"]) {
      expect(
        getPatternAccess(
          { patternName, patternColorPaletteName: "global" },
          policy,
        ),
      ).toBeUndefined();
      expect(
        getPatternAccess({ patternName, patternColorPaletteName: "" }, policy),
      ).toBeUndefined();
    }
  });
});

// Task 0322: the approved display name rides on the same resolve reply. Absent,
// null and a string are three different answers; a malformed value must never
// cost the player the rest of the reply (the XP credit id and the ★).
describe("PlayerResolveResponseSchema — displayName (task 0322)", () => {
  const base = { playerId: PLAYER_ID, isCitizen: true };

  test("an old reply without displayName parses, with the field absent", () => {
    const parsed = PlayerResolveResponseSchema.parse(base);
    expect(parsed.displayName).toBeUndefined();
    expect(parsed.playerId).toBe(PLAYER_ID);
    expect(parsed.isCitizen).toBe(true);
  });

  test("null parses as null (no approved name, or cleared)", () => {
    expect(
      PlayerResolveResponseSchema.parse({ ...base, displayName: null })
        .displayName,
    ).toBeNull();
  });

  test("a string parses as that string", () => {
    expect(
      PlayerResolveResponseSchema.parse({ ...base, displayName: "Name_1" })
        .displayName,
    ).toBe("Name_1");
  });

  test.each([[42], [{ nested: "x" }], [["a"]], [true]])(
    "a malformed displayName (%p) reads as absent while playerId and isCitizen still parse",
    (displayName) => {
      const result = PlayerResolveResponseSchema.safeParse({
        ...base,
        displayName,
      });
      expect(result.success).toBe(true);
      if (!result.success) return;
      expect(result.data.displayName).toBeUndefined();
      expect(result.data.playerId).toBe(PLAYER_ID);
      expect(result.data.isCitizen).toBe(true);
    },
  );

  test("the old parser (no displayName) accepts the new reply", () => {
    // A verbatim copy of the pre-0322 schema: an old game server reading a new
    // profile server's reply.
    const OldPlayerResolveResponseSchema = z.object({
      playerId: InternalPlayerIdSchema,
      isCitizen: z.boolean(),
    });
    const parsed = OldPlayerResolveResponseSchema.parse({
      ...base,
      displayName: "Name_1",
    });
    expect(parsed).toEqual(base);
  });

  test("a bad displayName does not rescue a bad playerId", () => {
    expect(() =>
      PlayerResolveResponseSchema.parse({
        playerId: "not-a-uuid",
        isCitizen: true,
        displayName: 42,
      }),
    ).toThrow();
  });
});

// Task 0332 (ADR-124). The resolve request may carry the session token, and the
// reply says whether the profile server vouched for it. A malformed value on either
// side is read as absent — a 4xx is final for the game server, and a reply that
// fails its schema drops the whole resolve (XP id, the ★, the name).
describe("resolve vouch fields (task 0332)", () => {
  const request = { platform: "yandex_games", platformUserId: "yandex-1" };
  const reply = { playerId: PLAYER_ID, isCitizen: true };
  const TOKEN = "v1.synthetic-payload.synthetic-mac";

  test("a request parses with and without a token", () => {
    expect(PlayerResolveRequestSchema.parse(request).sessionToken).toBe(
      undefined,
    );
    expect(
      PlayerResolveRequestSchema.parse({ ...request, sessionToken: TOKEN })
        .sessionToken,
    ).toBe(TOKEN);
  });

  test.each([[""], ["t".repeat(1025)], [42], [null], [{ t: 1 }]])(
    "a malformed token (%p) is dropped and the rest of the request is kept",
    (sessionToken) => {
      const result = PlayerResolveRequestSchema.safeParse({
        ...request,
        sessionToken,
      });
      expect(result.success).toBe(true);
      if (!result.success) return;
      expect(result.data.sessionToken).toBeUndefined();
      expect(result.data.platformUserId).toBe("yandex-1");
      expect(result.data.platform).toBe("yandex_games");
    },
  );

  test("a reply without verified gives undefined (an old profile server)", () => {
    expect(PlayerResolveResponseSchema.parse(reply).verified).toBeUndefined();
  });

  test("true and false parse as themselves", () => {
    expect(
      PlayerResolveResponseSchema.parse({ ...reply, verified: true }).verified,
    ).toBe(true);
    expect(
      PlayerResolveResponseSchema.parse({ ...reply, verified: false }).verified,
    ).toBe(false);
  });

  test.each([["yes"], [1], [null], [{}]])(
    "verified %p reads as undefined and does not fail the reply",
    (verified) => {
      const result = PlayerResolveResponseSchema.safeParse({
        ...reply,
        verified,
      });
      expect(result.success).toBe(true);
      if (!result.success) return;
      expect(result.data.verified).toBeUndefined();
      expect(result.data.playerId).toBe(PLAYER_ID);
      expect(result.data.isCitizen).toBe(true);
    },
  );

  test("the old reply schema accepts a new reply (verified is stripped)", () => {
    const OldPlayerResolveResponseSchema = z.object({
      playerId: InternalPlayerIdSchema,
      isCitizen: z.boolean(),
      displayName: z.string().nullable().optional().catch(undefined),
    });
    const parsed = OldPlayerResolveResponseSchema.parse({
      ...reply,
      displayName: null,
      verified: true,
    });
    expect(parsed).toEqual({ ...reply, displayName: null });
    expect(parsed).not.toHaveProperty("verified");
  });
});
