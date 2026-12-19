# ADR-129: Preserve confirmed entitlements and degrade paid goods safely

- **Status:** accepted
- **Date:** 2026-12-19 (MSK)
- **Deciders:** Owner (Mark Dolbyrev), live in the Lead session, relayed to Architect by Lead.

**Owner instruction (verbatim, 2026-12-19 MSK):**

> «Давай зафиксируем вот это вот решение, что оно в целом мы будем его придерживаться и в будущем, чтобы у нас в будущем не возникало таких вопросов. Я думаю нужно создать отдельный файл с ADR, чтобы, наверное, Architect зафиксировал это, по-моему, у нас по процессам Architect это делает. Давай зафиксируем это в файлах и продолжим разработку.»

Lead relayed the preceding policy accepted by this instruction. The decision applies across future paid
goods, including in-app purchases (IAP). Its purpose is to minimize harm to legitimate players during
verification or service failures while preserving trustworthy ownership and authorization. The
[0008 plan](../../tasks/done/0008-privilege-refresher-fail-closed-migration/plan.md), under *Live owner
instruction (verbatim)*, also records the instruction and its context.

## Context

- [ADR-116](adr-116-first-verified-identity-yandex-signed-player-data-at-login.md), Decision 4, permits
  unverified login and reads while withholding verified-only paid benefits. [ADR-124](adr-124-join-token-profile-server-vouches-for-the-game-servers-identity-funnel.md),
  Decision 5 (2026-10-07), explicitly permits XP credit, citizen badge, private lobby and approved name
  with unconfirmed identity. Its 2026-12-19 amendment establishes verified-only admission for paid
  territory patterns. [0248's plan](../../tasks/done/0248-suppress-interstitial-ads-for-paid-citizens/plan.md)
  (*Paid comes from the verified owner view only*) requires verified paid evidence for suppressing
  interstitial ads and shows ads when that evidence is unknown.
- The [approved 0484 shared purchase-flow spec](../reports/2026-10-24-design-shared-purchase-flow.md),
  *Hard constraints (existing decisions this must fit)* and OD-2, establishes authoritative payment
  verification, shared grants and verified-owner-only visibility. [ADR-126](adr-126-permanent-purchases-are-not-consumed-reconcile-flags-a-purchase-held-by-another-profile.md),
  Decisions 3–7, distinguishes recovery from another profile's ownership and preserves permanent paid
  state even when a platform purchase list omits an item. Its existing reconciliation policy applies.
- [ADR-102](adr-102-privilege-refresher-fails-open.md), *Residual risks / "re-raise only if"*, makes the
  fail-closed migration due upon the first paid entitlement. The [0530 approved plan](../../tasks/done/0530-enforce-pattern-ownership-from-profile-in-multiplayer/plan.md),
  points 2–4 and owner approvals Q5/Q6, settles the ownership and match lifecycle for paid patterns.
  These are the concrete precedents for the standing policy.

## Decision

1. **Reuse the shared purchase, identity, entitlement and reconciliation policies for future paid goods.**
   A new durable grant requires an authoritative confirmed purchase through the existing verified payment
   and server-side binding path, with idempotent recording. A claimed identity, raw client or platform ID,
   local preference, unverified account proof or legacy wildcard cannot authorize new paid appearance.
   Keep durable ownership private under OD-2. Expose only the minimum trusted decision required for use;
   peers may see the permitted appearance, without private ownership or denial details.
2. **Preserve confirmed ownership through temporary failure.** A failed identity, profile, catalogue or
   reconciliation read does not revoke a durable entitlement or require a legitimate owner to buy again.
   Retain existing recovery and already-owned handling. ADR-126's held-elsewhere rule applies, including
   its refusal to automatically move, copy or revoke a purchase. Payment confirmation and authorization
   to use an item are distinct. Temporary inability to authorize use leaves ownership intact.
3. **Preserve an already authorized appearance within its approved lifetime.** For match-bound goods,
   apply the 0530 Q5/Q6 precedent: authorize the exact selection on lobby admission, bound to the
   resolved owner and the valid session. Retain that decision in its binding through roster fixation,
   subject to session expiry and applicable catalogue/selection validity. A new session, switched account
   or new match requires fresh trusted authorization. Once a match starts, freeze its permitted appearance
   and preserve ordinary reconnect under the existing reconnect identity policy, including during Profile
   failure or expiry of the original session. Late responses never change the started match. No cross-account
   reuse of a cached grant or extra Profile-dependent reconnect gate.
4. **Keep ordinary play available when authorization or rendering data is missing.** Retain the last
   known-good validated catalogue when refresh fails. Catalogue data alone grants no paid entitlement.
   When a new match cannot obtain trustworthy authorization for a paid selection, use default appearance
   or an explicitly approved free appearance supported by valid rendering data. If no valid rendering data
   is available, use the default. Do not delay or block ordinary play or automatically unlock paid content.
   The legitimate owner can use the paid selection on a later verified admission with valid data, without
   losing or repurchasing the entitlement.
5. **Keep existing explicit policies in force.** ADR-124's four legacy allow entries remain allowed for
   unconfirmed identity. 0248 retains its verified-paid-only suppression rule, including on an unknown or
   failed read. ADR-116's login/read behavior, ADR-126's optional-caller reconciliation and the approved
   0484 purchase offer, privacy and recovery rules continue to apply. The general policy does not expand
   these exceptions to new paid privileges or introduce a blanket new identity check, deployment gate or
   rework of existing features. A materially different product behavior or risk requires an explicit new
   owner decision on that specific exception.

## Options considered

The following are the trade-offs in the relayed decision, with no additional owner votes inferred.

- **Shared verified grant and bounded use, safe fallback (chosen).** Protects legitimate purchases and
  ordinary play, requires positive evidence for new paid use and preserves approved session/match continuity.
- **Allow paid use whenever checks fail.** Rejected by the requirement for authoritative ownership and
  verified new admission. This would permit unauthorized use and risk exposing another account's rights.
- **Strip confirmed appearance or block play whenever verification or catalogue refresh fails.** Rejected
  by the continuity and fallback requirements. It would penalize legitimate owners and make ordinary matches
  depend on optional services.
- **Reconsider the same policy separately for every product.** Rejected by the owner's instruction to
  establish a standing decision. Item-specific differences still warrant an explicit decision when material.

## Consequences

- **Positive:** one established approach for future IAP, fewer repeated decisions, continued play during
  outages, durable ownership preserved and private, and no new paid appearance without trustworthy evidence.
- **Negative / costs:** a legitimate owner may temporarily see default/free appearance in a new match if
  authorization or rendering data is missing. A frozen started match may retain appearance after session
  expiry or an ownership change, as accepted in 0530 Q5/Q6. Later verified admission recovers permitted use.
- **Residual risks / "Re-raise only if":** a new product has materially different security, ownership,
  consumption, privacy or gameplay consequences requiring a product-specific ruling, or the owner explicitly
  revises an existing decision. Raise concrete violations (unconfirmed new paid use, cross-account evidence,
  lost confirmed ownership, inappropriate repurchase, disclosure, blocked ordinary play or incorrect roster
  continuity) as implementation defects. The expected temporary fallback, retention of a valid bound decision
  or last known-good catalogue, ordinary started-match reconnect and existing explicit exceptions are settled
  policy. A review finding that only restates one of them is closeout of this ADR, without reopening it for
  each item. Existing ADR-specific triggers and residuals still apply.

## Related

- ADR-102 (catalogue failure), ADR-116 (verified login), ADR-124 (per-use identity and 0530 amendment),
  ADR-126 (permanent purchases and reconciliation), ADR-127 (consumption switch) and ADR-128 (audited
  owner-run transfers). 0248 and 0484 OD-2 retain their specific policies as cited above.
- **Implemented locally:** [0530 brief](../../tasks/done/0530-enforce-pattern-ownership-from-profile-in-multiplayer/brief.md)
  is Done (agent-closed — not owner-verified). The [review](../../tasks/done/0530-enforce-pattern-ownership-from-profile-in-multiplayer/review.md)
  records `Status: closed-out`. Working-tree evidence on 2026-12-19 includes
  `src/server/IdentityPolicy.ts` (`paidPattern: "deny"`), `src/server/GameServer.ts`
  (`identityAdmits("paidPattern", resolved.verified)`), and `src/core/PatternAccess.ts`
  (`PATTERN_ACCESS_POLICY`: six disabled candidates). See ADR-124's dated implementation evidence.
  Production behavior and activation remain unverified.
- **Pending implementation/activation:** [0008](../../tasks/done/0008-privilege-refresher-fail-closed-migration/brief.md)
  owns catalogue failure hardening. In the inspected working tree, `src/server/PrivilegeRefresher.ts`
  still returns `this.privilegeChecker ?? this.failOpenPrivilegeChecker`. [0011](../../tasks/done/0011-re-enable-territory-patterns/brief.md)
  owns picker, render and entitlement-checked selection activation. [0529](../../tasks/backlog/0529-enable-yandex-iap-for-territory-patterns/brief.md)
  owns purchase offer activation and verification. This ADR records the standing policy rather than completion
  of those tasks or authorization for new architecture, deployment or rework.
