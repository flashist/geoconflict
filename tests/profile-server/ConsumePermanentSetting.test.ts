import { permanentPurchasePolicyBootLine } from "../../src/profile-server/ConsumePermanentSetting";

describe("Permanent purchase policy", () => {
  it("reports the prohibition at boot", () => {
    expect(permanentPurchasePolicyBootLine).toBe(
      "payments consume-permanent: prohibited (citizenship, durable_item)",
    );
  });
});
