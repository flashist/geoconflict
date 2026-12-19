jest.mock("jose", () => ({
  base64url: {
    decode: (value: string) => Buffer.from(value, "base64url"),
  },
}));

import { PrivilegeCheckerImpl } from "../../src/server/Privilege";
import { CosmeticsSchema } from "../../src/core/CosmeticSchemas";
import {
  loadCosmeticsConfig,
  normalizeCosmeticsData,
} from "../../src/server/CosmeticsConfig";

describe("CosmeticsConfig", () => {
  test("normalizes legacy bundled cosmetics into the runtime schema", () => {
    const cosmetics = loadCosmeticsConfig();

    expect(CosmeticsSchema.safeParse(cosmetics).success).toBe(true);
    expect(Object.keys(cosmetics.patterns).length).toBeGreaterThan(0);

    for (const [patternName, pattern] of Object.entries(cosmetics.patterns)) {
      expect(pattern.name).toBe(patternName);
      expect(pattern.product).toBeNull();
      expect(pattern.affiliateCode).toBeNull();
    }
    expect(cosmetics.patterns.w?.pattern).toBe("AHEYAAAAAAAAAkCCQUQiLnQWaA");
  });

  test("the bundled catalog resolves exactly the three approved free patterns", () => {
    const cosmetics = loadCosmeticsConfig();
    const checker = new PrivilegeCheckerImpl(cosmetics, (value) =>
      Buffer.from(value, "base64url"),
    );
    expect(
      Object.keys(cosmetics.patterns)
        .filter((patternName) => checker.resolvePattern({ patternName }))
        .sort(),
    ).toEqual(["checkerboard", "stripes_h", "stripes_v"]);
    for (const patternName of ["stripes_v", "stripes_h", "checkerboard"]) {
      expect(checker.resolvePattern({ patternName })).toEqual({
        name: patternName,
        patternData: cosmetics.patterns[patternName].pattern,
      });
    }
  });

  test("preserves already-normalized pattern fields", () => {
    const normalized = normalizeCosmeticsData({
      patterns: {
        stripes: {
          name: "stripes",
          pattern: "AAAAAA",
          product: {
            productId: "product",
            priceId: "price",
            price: "1.00",
          },
          affiliateCode: "creator",
        },
      },
    });

    expect(normalized).toEqual({
      patterns: {
        stripes: {
          name: "stripes",
          pattern: "AAAAAA",
          product: {
            productId: "product",
            priceId: "price",
            price: "1.00",
          },
          affiliateCode: "creator",
        },
      },
    });
  });
});
