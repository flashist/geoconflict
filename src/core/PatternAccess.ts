import { patternAccessEnabled } from "./configuration/GameFeatureFlags";
import { z } from "zod";

export const PatternNameSchema = z
  .string()
  .regex(/^[a-z0-9_]+$/)
  .max(32);

export const PatternSelectionSchema = z.strictObject({
  patternName: PatternNameSchema,
  patternColorPaletteName: z.string().min(1).max(128).optional(),
});
export type PatternSelection = z.infer<typeof PatternSelectionSchema>;

type PatternAccessRule =
  | { readonly kind: "free"; readonly enabled: boolean }
  | {
      readonly kind: "paid";
      readonly enabled: boolean;
      readonly productId: string | null;
    };

export type PatternAccessPolicy = Readonly<
  Partial<Record<string, PatternAccessRule>>
>;

// Pattern activation and sale availability have independent release gates.
export const PATTERN_ACCESS_POLICY: PatternAccessPolicy = {
  stripes_v: { kind: "free", enabled: patternAccessEnabled.stripes_v },
  stripes_h: { kind: "free", enabled: patternAccessEnabled.stripes_h },
  checkerboard: { kind: "free", enabled: patternAccessEnabled.checkerboard },
  diagonal: {
    kind: "paid",
    enabled: patternAccessEnabled.diagonal,
    productId: "territory_pattern_diagonal",
  },
  mountain_ridge: {
    kind: "paid",
    enabled: patternAccessEnabled.mountain_ridge,
    productId: "territory_pattern_mountain_ridge",
  },
  circuit_board: {
    kind: "paid",
    enabled: patternAccessEnabled.circuit_board,
    productId: "territory_pattern_circuit_board",
  },
};

export type PatternAccess =
  | { kind: "free" }
  | { kind: "paid"; productId: string };

export function getPatternAccess(
  selection: PatternSelection,
  policy: PatternAccessPolicy = PATTERN_ACCESS_POLICY,
): PatternAccess | undefined {
  // The approved initial designs use the game's existing territory/team colors.
  if (selection.patternColorPaletteName !== undefined) return undefined;
  if (!Object.prototype.hasOwnProperty.call(policy, selection.patternName)) {
    return undefined;
  }
  const rule = policy[selection.patternName];
  if (!rule?.enabled) return undefined;
  if (rule.kind === "free") return { kind: "free" };
  if (rule.productId) return { kind: "paid", productId: rule.productId };
  return undefined;
}

export function canSelectPattern(
  selection: PatternSelection,
  verifiedProductIds: readonly string[],
  policy: PatternAccessPolicy = PATTERN_ACCESS_POLICY,
): boolean {
  const access = getPatternAccess(selection, policy);
  return (
    access?.kind === "free" ||
    (access?.kind === "paid" && verifiedProductIds.includes(access.productId))
  );
}
