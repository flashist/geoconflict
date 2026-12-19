export type IdentityUse =
  | "xpCredit"
  | "citizenBadge"
  | "privateLobbyGate"
  | "approvedName"
  | "paidPattern";

// Owner rulings in ADR-124 Decision 5 and its 0530 amendment.
export const UNVERIFIED_IDENTITY_POLICY: Readonly<
  Record<IdentityUse, "allow" | "deny">
> = {
  xpCredit: "allow",
  citizenBadge: "allow",
  privateLobbyGate: "allow",
  approvedName: "allow",
  paidPattern: "deny",
};

export function identityAdmits(
  use: IdentityUse,
  verified: boolean | undefined,
): boolean {
  return verified === true || UNVERIFIED_IDENTITY_POLICY[use] === "allow";
}
