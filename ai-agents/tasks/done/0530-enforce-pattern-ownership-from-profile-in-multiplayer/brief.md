# Enforce pattern ownership from the profile server in multiplayer

## ID
0530

## Sprint
Sprint 11

## Priority
8

> ⚠️ Priority 8 is append rank, NOT a merit ranking — flagged for owner confirmation.
> **On merit this belongs directly below 0009**, because the trusted ownership source must be implemented before 0008 fail-closed, 0011 picker and 0529 purchase activation.

## Status
✅ Done (agent-closed — not owner-verified)

> **2026-12-19 MSK — planning started.** Lead started a fkit-coder plan-only consult for 0530. Implementation plan gate pending owner approval.

## Owner
fkit-coder

## Context

Owner ruling Q3, given live on 2026-12-19 MSK and relayed by Lead. Asked «Нашли обязательную техническую доработку. Купленные узоры уже можно хранить в профиле, но игровой сервер ещё проверяет старые права OpenFront. Предлагаю завести отдельную небольшую задачу, чтобы игровой сервер проверял право именно на выбранный узор у нашего сервера профилей. Полный список покупок игрока останется закрытым. Согласен?» Owner, verbatim: **«Да, добавить отдельную задачу в спринт 11 (рекомендую)»**. Scope approved; the implementation design still requires approval.

The accepted [0009 brief](../../done/0009-self-host-upstream-openfront-api-dependency/brief.md) and [0009 findings report](../../../knowledge-base/reports/2026-12-19-0009-upstream-api-and-pattern-entitlements-findings.md) §3.3 identify the missing trusted link between the durable item store (0496, B4) and multiplayer pattern enforcement. The old match checker consumes legacy flares, and the profile identity resolve does not currently convey ownership. 0008 fixes catalogue failure policy but cannot supply ownership. The owner accepted the local findings under Q4 with effective runtime, actual legacy API traffic/egress and recipient geography still UNKNOWN; production behavior is unproven. That residual does not gate this task.

## What to build

1. Reuse the existing profile service, internal authentication, session vouch and durable item store. Establish a trusted server-to-server decision for the exact requested pattern/palette based on the verified internal player identity and its durable ownership. Apply the decision before the shared multiplayer start roster fixes appearance. A raw platform ID, sticky verified flag without a valid binding, client ownership claim, citizenship flag, local refs or legacy flare/wildcard cannot establish paid ownership. Address the new verified-only use under ADR-124 and preserve its existing identity/perk policies.
2. Check the exact requested pattern and palette against the approved configuration and applicable entitlement/product mapping. Only the explicitly approved free set is free; a missing product or arbitrary/global palette is insufficient. Use the owner-selected candidate scope in [0011](../../done/0011-re-enable-territory-patterns/brief.md), subject to rights clearance there. Preserve existing territory/border colors and default appearance. This task supplies the security mechanism; candidate clearance, picker, rendering and public offers remain in 0011/0529.
3. Specify and verify authorization and fallback behavior for normal join/rejoin, start before vouch, late or expired token, same-ID different-session reconnect, account switch, profile merge (ADR-128), unavailable or invalid profile/catalogue response, and mixed-version client/game/profile deployment. Paid appearance requires a trusted decision; unknown or denied selection falls back to default or an approved free pattern without blocking ordinary play. Avoid cross-account reuse of an earlier decision. Coordinate the catalogue grace/last-known-good policy with 0008; it cannot authorize unverified paid appearance.
4. Preserve OD-2 privacy in the [approved shared purchase-flow spec](../../../knowledge-base/reports/2026-10-24-design-shared-purchase-flow.md). Exchange only the minimal entitlement decision for the requested appearance between authenticated backends. No ownership list in public/unverified profile responses, game messages, roster, archives or telemetry. No credentials, private identifiers or private denial details in public game data or logs. Peers see only the permitted selected appearance; address unauthorized ownership probing. The verified owner view remains the source for picker UI in 0011; local preference is never multiplayer authorization.
5. Keep this a narrow, independently verifiable multiplayer integration. Reuse B4; payments, new product registration/grants, storage rebuild, old API reconstruction, legacy flare import and local singleplayer anti-tamper are outside scope. If historical legitimate external ownership is discovered, return the compatibility/import decision to the owner. Obtain approval of the implementation design (including contract, identity binding, timing and version rollout) before coding.

## Verification steps

1. Verified owner of an exact approved item can join with that pattern/palette and the permitted appearance reaches peers. A verified non-owner, different account, forged local ref, legacy wildcard, mismatched player ID/token, expired/unverified/missing token, arbitrary or unapproved palette and unknown item cannot obtain paid appearance.
2. Exercise approved free and default appearance, ordinary join, fast start before vouch, late update, reconnect with the same and different session/account, account switch, profile merge and a fresh verified session on another device. Demonstrate that the decision belongs to the actual verified owner and that fallback preserves play.
3. Exercise unavailable/malformed profile or catalogue response and mixed old/new client, profile and game versions. Show safe fallback, no unauthorized paid appearance or ordinary join regression, and document the compatible deployment order. Catalogue failure policy is completed separately in 0008.
4. Inspect public/unverified/other-player profile responses, inter-server contract, roster/game messages, archive and telemetry for privacy. Demonstrate minimal per-request decision, no full ownership list or credentials in game/public surfaces, and no unauthorized ownership disclosure through denial details.
5. Run relevant existing profile identity/vouch, game resolve, privileges, reconnect and privacy checks and targeted end-to-end multiplayer scenarios with test-owned rights. Record results and coverage limits. This task has no additional production acceptance gate for the residual old API traffic in 0009; item sale and purchaser-use verification remain in 0529.

## Notes

- **Depends on:** 0009 (accepted findings)
- **Blocks:** 0008, 0011, 0529 (Sprint 11); 0481 waits indirectly through 0011/0529 on the Backlog board.
- Foundation: 0496 durable ownership, 0495 shared flow, existing profile-session vouch. 0497 remains an independent live privacy verification gated on 0527; no new observation requirement.
- Sequence: 0009 → 0530 → 0008 → 0011 → 0529. P8 is an append rank, so the dependency order governs execution. Q1/Q2 in 0011 (3 free + 3 paid, current colors, legacy gutter coupling removed) and prior purchase rulings remain in force.
