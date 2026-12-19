import { Cosmetics } from "../core/CosmeticSchemas";
import {
  getPatternAccess,
  PatternAccess,
  PatternAccessPolicy,
  PatternSelection,
  PATTERN_ACCESS_POLICY,
} from "../core/PatternAccess";
import { decodePatternData } from "../core/PatternDecoder";
import { PatternDecision } from "../core/profile/CreditContract";
import {
  FlagSchema,
  PlayerColor,
  PlayerCosmeticRefs,
  PlayerCosmetics,
  PlayerPattern,
} from "../core/Schemas";

type CosmeticResult =
  | { type: "allowed"; cosmetics: PlayerCosmetics }
  | { type: "forbidden"; reason: string };

export interface PrivilegeChecker {
  isAllowed(flares: string[], refs: PlayerCosmeticRefs): CosmeticResult;
  patternAccess(selection: PatternSelection): PatternAccess | undefined;
  resolvePattern(
    selection: PatternSelection,
    decision?: PatternDecision,
  ): PlayerPattern | undefined;
}

export function matchesPatternDecision(
  selection: PatternSelection,
  access: PatternAccess | undefined,
  decision: PatternDecision | undefined,
): decision is PatternDecision {
  return (
    access?.kind === "paid" &&
    decision !== undefined &&
    decision.patternName === selection.patternName &&
    decision.patternColorPaletteName === selection.patternColorPaletteName &&
    decision.productId === access.productId &&
    decision.expiresAtMs > Date.now()
  );
}

export class PrivilegeCheckerImpl implements PrivilegeChecker {
  constructor(
    private cosmetics: Cosmetics,
    private b64urlDecode: (base64: string) => Uint8Array,
    private patternPolicy: PatternAccessPolicy = PATTERN_ACCESS_POLICY,
  ) {}

  isAllowed(flares: string[], refs: PlayerCosmeticRefs): CosmeticResult {
    const cosmetics: PlayerCosmetics = {};
    if (refs.color) {
      try {
        cosmetics.color = this.isColorAllowed(flares, refs.color);
      } catch (e) {
        return { type: "forbidden", reason: "invalid color: " + e.message };
      }
    }
    if (refs.flag) {
      const result = FlagSchema.safeParse(refs.flag);
      if (!result.success) {
        return {
          type: "forbidden",
          reason: "invalid flag: " + result.error.message,
        };
      }
      // Flashist AdaptatioN: disabling flags
      // cosmetics.flag = result.data;
    }

    return { type: "allowed", cosmetics };
  }

  patternAccess(selection: PatternSelection): PatternAccess | undefined {
    return getPatternAccess(selection, this.patternPolicy);
  }

  resolvePattern(
    selection: PatternSelection,
    decision?: PatternDecision,
  ): PlayerPattern | undefined {
    const access = this.patternAccess(selection);
    if (
      access?.kind !== "free" &&
      !matchesPatternDecision(selection, access, decision)
    ) {
      return undefined;
    }
    const found = this.cosmetics.patterns[selection.patternName];
    if (!found || found.name !== selection.patternName) return undefined;

    try {
      decodePatternData(found.pattern, this.b64urlDecode);
    } catch {
      return undefined;
    }
    return { name: found.name, patternData: found.pattern };
  }

  isColorAllowed(flares: string[], color: string): PlayerColor {
    const allowedColors = flares
      .filter((flare) => flare.startsWith("color:"))
      .map((flare) => "#" + flare.split(":")[1]);
    if (!allowedColors.includes(color)) {
      throw new Error(`Color ${color} not allowed`);
    }
    return { color };
  }
}

export class DefaultAppearancePrivilegeChecker implements PrivilegeChecker {
  isAllowed(flares: string[], refs: PlayerCosmeticRefs): CosmeticResult {
    return { type: "allowed", cosmetics: {} };
  }

  patternAccess(selection: PatternSelection): PatternAccess | undefined {
    // Admission can obtain trusted ownership while rendering data is unavailable.
    return getPatternAccess(selection);
  }

  resolvePattern(): undefined {
    return undefined;
  }
}
