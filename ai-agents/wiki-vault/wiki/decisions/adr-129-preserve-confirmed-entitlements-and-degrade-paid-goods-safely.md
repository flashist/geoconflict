# ADR-129 — Preserve confirmed entitlements and degrade paid goods safely

**Date**: 2026-12-19
**Status**: accepted

## Context

The owner approved a standing principle for future paid goods, including IAP, on 2026-12-19 MSK in the Lead session. Lead relayed it to Architect, who recorded the accepted decision. Temporary identity, Profile, catalogue or reconciliation failures should minimize harm to legitimate owners while preserving trustworthy entitlement grants and authorization of paid use. The concrete precedents are ADR-102, ADR-116, ADR-124 (including 0530 Q5/Q6), ADR-126, 0248 and the approved 0484 shared purchase-flow spec (OD-2).

Source: `ai-agents/knowledge-base/decisions/adr-129-preserve-confirmed-entitlements-and-degrade-paid-goods-safely.md` — `Owner instruction (verbatim, 2026-12-19 MSK)` and `## Decision`. The same owner instruction is recorded in `ai-agents/tasks/done/0008-privilege-refresher-fail-closed-migration/plan.md` under `Live owner instruction (verbatim)`.

## Decision

1. **Shared authoritative grants and private ownership.** Future paid goods reuse the shared purchase, identity, entitlement and reconciliation policies. A new durable grant requires authoritative payment confirmation, verified server-side binding and idempotent recording. Claimed identity, raw client/platform ID, local preferences, unverified proof and legacy wildcards cannot authorize new paid appearance. Keep the ownership list private under OD-2. Expose only the minimal trusted use decision, and only the permitted appearance to peers.
2. **Confirmed ownership survives temporary failures.** Failed identity, Profile, catalogue or reconciliation reads leave durable entitlements intact. Preserve recovery and already-owned handling without requiring a legitimate owner to repurchase. An item missing from the platform purchase list does not revoke permanent paid state. Follow ADR-126 for a purchase held by another profile: block and record it, with no automatic move, copy or revocation. Payment confirmation and permission to use the item are separate checks.
3. **Preserve authorized match appearance within its lifetime.** Apply 0530 Q5/Q6 for match-bound goods. Authorize the exact selection on lobby admission, bound to the resolved owner and valid session. Keep the bound decision through roster fixation while the session, catalogue and selection remain valid. A new session, account switch or new match requires fresh trusted authorization. After match start, freeze the allowed appearance and preserve ordinary reconnect under existing reconnect identity rules, even during Profile failure or expiry of the original session. Late responses cannot change the started match. Cross-account reuse of evidence and an extra Profile-dependent reconnect gate are disallowed.
4. **Continue ordinary play with safe appearance.** Keep the last known-good validated catalogue on refresh failure. Catalogue data conveys no paid entitlement. When a new match lacks trusted authorization for a paid selection, use the default or an explicitly approved free appearance with valid rendering data. With no valid rendering data, use the default. Ordinary play must continue without waiting for authorization or automatically unlocking paid content. Later verified admission with valid data recovers permitted use of the already-owned item.
5. **Existing explicit policies continue.** ADR-124 allows XP credit, citizen badge, private lobby and approved name with unconfirmed identity. 0248 requires verified paid evidence to suppress interstitial ads and shows ads on unknown/failed reads. ADR-116's login/read behavior, ADR-126's optional-caller reconciliation and 0484's purchase-offer, privacy and recovery policies remain in force. New paid privileges cannot inherit those exceptions automatically. There is no blanket new identity check, deployment gate or rework requirement. A materially different product behavior or risk needs a specific owner ruling.

## Consequences

- Legitimate owners retain confirmed purchases and can keep playing through temporary failures. A new match may temporarily use default/free appearance until trustworthy authorization and valid data return. A started match may retain its frozen appearance after session expiry or an ownership change, as accepted in Q5/Q6.
- Re-raise the policy only for a new product with materially different security, ownership, consumption, privacy or gameplay consequences requiring a specific ruling, or an explicit owner revision. Raise concrete violations as implementation defects (unconfirmed new paid use, cross-account evidence, lost confirmed ownership, inappropriate repurchase, disclosure, blocked ordinary play or broken roster continuity). Temporary fallback, valid bound continuity, last known-good catalogue retention, ordinary started-match reconnect and the existing explicit exceptions are settled policy. Review findings that merely restate these choices are closeout of this ADR. Existing ADR-specific triggers and residuals continue.
- **Implementation evidence, 2026-12-19 MSK:** 0530 is locally Done (agent-closed — not owner-verified); all six pattern candidates were disabled at 0530 completion. Production behavior and activation remain unverified. See the source ADR's `Implemented locally` and the 0530 page for the local review and test evidence.
- **Current work, 2026-12-19 MSK:** 0008 is locally Done (agent-closed — not owner-verified) under the owner-approved plan. ADR-102 dated amendment records 15 s grace, 5 s retries, 3 s timeout, default until valid catalogue, last-good retention and per-worker logging, with 0530 authorization/reconnect preserved. See [[tasks/privilege-refresher-fail-closed-migration]]. Production deployment and verification remain outstanding. 0011 is locally Done (agent-closed — not owner-verified); 0529 Backlog is eligible for local work, and 0532 Backlog P9 gates public free and paid pattern activation. 0011 implements D4 warm validated catalogue selection without waiting for its refresh (R1 fixed), still requiring current verified evidence for paid use and retaining default/free fallback and saved preference. Three free rules locally enabled, three paid candidates disabled. See [[tasks/territory-patterns]]. The 0527 observation remains independent and 0497 remains blocked on 0527.

Status sources: `ai-agents/tasks/done/0008-privilege-refresher-fail-closed-migration/brief.md` — `## Status`; `ai-agents/tasks/done/0008-privilege-refresher-fail-closed-migration/plan.md` — `Plan presented to owner (verbatim)` and `Live owner instruction (verbatim)`; `ai-agents/sprints/sprint-11.md` — task rows for 0008, 0011, 0529, 0532, 0527 and 0497, and `Addendum — 0011 local completion`. The canonical ADR’s pending-implementation paragraph describes an earlier snapshot; the closed task ledgers establish the later local status.

## Related

- [[decisions/adr-102-privilege-refresher-fails-open]] — Catalogue availability and first-paid-entitlement trigger.
- [[decisions/adr-116-verified-login]] — Verified identity, login and read policy.
- [[decisions/adr-124-join-token]] — Per-use identity policy, verified paid pattern admission and Q5/Q6 continuity.
- [[decisions/adr-125-log-in-and-buy-skips-reload]] — Existing purchase continuation and restart policy.
- [[decisions/adr-126-permanent-purchases-not-consumed]] — Durable grants, recovery and held-elsewhere handling.
- [[decisions/adr-127-consume-switch-source-setting]] — Existing permanent-purchase consumption switch.
- [[decisions/adr-128-owner-run-profile-merge]] — Explicit audited, owner-run transfer policy.
- [[decisions/paid-items-purchase-rules]] — Existing general purchase rules.
- [[systems/player-infrastructure]] — Trusted identity and multiplayer appearance.
- [[systems/player-profile-store]] — Durable authoritative ownership and verified owner view.
- [[systems/shared-purchase-flow]] — Shared purchase, grant and reconciliation flow.
- [[tasks/multiplayer-pattern-ownership]] — 0530, concrete match-admission and reconnect precedent.
- [[tasks/durable-items-entitlements]] — 0496 (B4), durable ownership and already-owned handling.
- [[tasks/upstream-api-and-pattern-entitlements]] — 0009, local findings and trusted ownership gap.
- [[tasks/shared-purchase-flow-design]] — 0484, owner-approved spec including OD-2 privacy.
- [[tasks/paid-citizen-ad-free]] — 0248, verified-paid-only ad suppression.
- [[tasks/authenticated-profile-read]] — 0250, private verified owner view.
- [[tasks/territory-patterns-yandex-iap]]
