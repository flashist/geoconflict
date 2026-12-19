# 0009 — Upstream API and trusted pattern entitlements (findings)

**Source**: `ai-agents/tasks/done/0009-self-host-upstream-openfront-api-dependency/brief.md`, `ai-agents/knowledge-base/reports/2026-12-19-0009-upstream-api-and-pattern-entitlements-findings.md`
**Status**: done (agent-closed — not owner-verified)
**Sprint/Tag**: Sprint 11 P4 / findings only / task 0009

## Goal

Classify the inherited OpenFront-style API's four concerns and establish the missing path from Geoconflict-owned durable entitlements to multiplayer pattern authorization. The 2026-08-09 owner direction to self-host infrastructure eventually remains; the December task was limited to findings.

## Key Changes

Local findings at HEAD `620e9f24` (2026-12-19 MSK), report §1–3:

- **Configuration:** `DefaultServerConfig.jwtIssuer()` resolves runtime override, `JWT_ISSUER`, then audience-derived default. `apiBaseUrl()` has its own runtime/env precedence before issuer; browser fallbacks and the separate Profile API need their own classification. Tracked defaults are local in dev and own-project HTTPS in staging/prod. Historical production readings on 2026-08-29 and 2026-09-22 classified both API base and issuer OWN INFRA. Current effective values across all environments/workers and ultimate recipients are UNKNOWN.
- **Legacy identity:** bare persistent IDs pass without a network call. JWT validation can fetch JWKS; successful claims conditionally trigger legacy `getUserMe`. Client login/refresh/user/recovery paths also remain. 2026-08-24 probes (0063) received HTML SPA for legacy auth/JWKS; no legacy token issuer was found in the inspected tree. Current calls and successful legacy logins UNKNOWN. Separate Yandex profile session and vouch worked historically (0405, October 8–10).
- **Cosmetic entitlements:** catalog is local via Master; Worker checks cosmetic refs on join using legacy `flares`, populated only on the JWT path (bare persistent ID gets an empty list). `PrivilegeChecker` supports wildcard and exact flares, with no verified B4 ownership check or exact pattern/palette binding. Current successful legacy user calls/flares UNKNOWN. Old checkout is present conditionally; no pattern products or palettes in the inspected catalog (31 patterns, citizenship only in product registry). Live Yandex catalog unverified.
- **Archive:** normal writes and reads are gated by `archiveEnabled() == false` in the inspected source. 0454 gated the formerly ungated private-lobby archive lookup; 0461 on 2026-10-20, game 0.0.165, saw correct RU/EN not-found messages and no archive/commit requests in own-site Network (iframe Network unseen). No current all-worker zero-traffic proof. 0030 remains separately gated S3/citizen archival, independent of 0009.
- **Matchmaking:** defaults disable normal legacy matchmaking in all three environments; worker check-in and client WebSocket are conditional. Own Master serves ordinary lobby discovery. Current counts and browser egress UNKNOWN; future queue/assignment work belongs with Master/game if needed.

**Trusted ownership gap at the time of 0009 findings:** B4 (0496) provides durable grant storage in `player_entitlements` keyed by internal player ID and product. Verified owner view is available for UI. Worker checks cosmetics before `clientFromJoin`; GameServer asynchronously resolves and vouches later, returning internal ID, citizenship, display name and verified state without ownership. Start roster can fix appearance before resolve. Existing reconnect sticky verification alone is insufficient proof of the actual owner's current session.

Approved Q3 scope in 0530: use existing internal-auth Profile service and vouch for a minimal per-request decision about the exact approved pattern/palette and verified internal player, before roster fixation. Explicit free set; denied/unknown paid choice falls back to approved free/default with ordinary play preserved. Handle late/expired token, quick start, reconnect, account switch, merge, API/catalog failure and mixed versions. No full ownership list or private denial details in public/unverified responses, game messages, roster, archive or telemetry. Legacy flares, raw ID, citizenship and client refs cannot grant paid ownership. Contract, timing and rollout required plan approval, subsequently granted in 0530. Existing identity/perk policy stands. The catalogue grace/last-known-good policy belongs to 0008, and UI/rendering to 0011; purchases use B3/B4 in 0529.

## Outcome

**Owner Q4, 2026-12-19 MSK via Lead:** «Принять findings 0009 и перейти дальше (рекомендую)». Producer archived the brief with the agent-closed marker. Phase 1 accepted with residuals. The report originally required additional evidence or this owner decision; the latter is now recorded in the brief under `Owner acceptance of findings — 2026-12-19 MSK`.

**UNKNOWN — current effective runtime, actual legacy identity/entitlement/archive/matchmaking traffic, egress, ultimate recipients and geography, including personal-data transfer outside RU infrastructure.** No confirmed incident and no current production proof. Legacy requests can carry bearer credentials, identifying IDs and recovery email; conditional archive writes include player records, and matchmaking may carry an identifying play token. The current cross-border transfer verdict is UNKNOWN. The findings were local source/Git research, with dated historical live evidence; no new network calls, app runs or tests. Future separately authorized aggregate checks may classify runtime config, operation counts/status and recipient/coverage for all environments/workers and browser egress. Do not infer a zero from missing coverage.

**Owner Q3:** «Да, добавить отдельную задачу в спринт 11 (рекомендую)». 0530 scope approved; subsequent owner plan approval and local implementation closed (agent-closed — not owner-verified). The verified-only Profile decision resolves the local pattern gap; all six candidates were disabled at 0530 completion, no production proof. 0008 is locally Done (agent-closed — not owner-verified), production deployment/validation outstanding; 0011 is locally Done (agent-closed — not owner-verified); 0529 Backlog is eligible for local work, and 0532 Backlog P9 gates public free and paid pattern activation. See [[tasks/multiplayer-pattern-ownership]]. Local sequence 0009 → 0530 → 0008 → 0011 → 0529/0532. Residual legacy API production checks do not gate local work. 0532 gates public pattern activation per Sprint 11 board `Addendum — 0011 local completion`. 0527/0497 retain their independent approved verification. Reuse Profile for Yandex identity/ownership; legacy auth rebuild only if justified separately (0069), matchmaking only on demand, archive via 0030. Flags 0010 are outside 0530's scope; findings dependency is discharged, other flags gates remain.

The two disputed Identity/Cosmetics claims and earlier flares and archive descriptions are corrected in the linked system/companion pages from report §4.

## Related

- [[tasks/multiplayer-pattern-ownership]] — 0530 local implementation of the findings
- [[systems/player-infrastructure]]
- [[decisions/adr-102-privilege-refresher-fails-open]]
- [[systems/architecture-overview]]
- [[systems/shared-purchase-flow]]
- [[tasks/durable-items-entitlements]]
- [[decisions/adr-124-join-token]]
- [[decisions/sprint-11]]
- [[decisions/sprint-backlog]]
- [[decisions/adr-104-archiving-disabled]]
- [[decisions/archive-archival-strategy]]
- [[tasks/archive-endpoint-failures]]
- [[systems/match-logging]]
- [[tasks/private-lobby-wrong-code-not-found]]
- [[decisions/personal-data-152fz-compliance]]
- [[systems/project-brief]]
- [[systems/yandex-games-platform-rules]]
- [[decisions/adr-129-preserve-confirmed-entitlements-and-degrade-paid-goods-safely]] — ADR-129, standing policy for confirmed entitlements and safe paid-goods fallback.
- [[tasks/privilege-refresher-fail-closed-migration]] — 0008 local implementation after accepted findings and 0530
