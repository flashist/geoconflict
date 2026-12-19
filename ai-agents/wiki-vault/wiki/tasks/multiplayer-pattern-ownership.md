# 0530 — Enforce Pattern Ownership from Profile in Multiplayer

**Source**: `ai-agents/tasks/done/0530-enforce-pattern-ownership-from-profile-in-multiplayer/brief.md`
**Status**: done (agent-closed — not owner-verified)
**Sprint/Tag**: Sprint 11 P8 / local implementation / task 0530

## Goal

Close the trusted ownership gap found in 0009 using the existing Profile vouch, internal authentication and B4 durable items. Authorize the exact selected multiplayer appearance before the shared roster freezes, preserve ordinary play and OD-2 privacy. Owner scope Q3 «Да, добавить отдельную задачу в спринт 11 (рекомендую)»; owner plan approval «Да, начать реализацию 0530», 2026-12-19 MSK, via Lead (approved plan blob `c3af6658a2af437ca64c945ae9412ab973ae0bdc` recorded in worklog).

## Key Changes

- `src/core/PatternAccess.ts` — `PATTERN_ACCESS_POLICY` explicitly defines six candidates, **all disabled at 0530 completion** (0011 later enables only the three free rules locally). Free: `stripes_v`, `stripes_h`, `checkerboard`; paid: `diagonal`, `mountain_ridge`, `circuit_board`. Paid requires enabled mapping to the exact durable product; free requires an explicitly enabled free rule; existing territory/team/border colors, no palette overrides. Local valid catalogue and mask required. No new products, grants, prices, migrations, picker or rendering activation.
- `src/core/profile/CreditContract.ts` (`PatternDecisionSchema`), `src/profile-server/Routes.ts` (`authorizeRequestedPattern`), `SessionVouch.ts` (`vouchForSession`) and `PlayerIdentityRepository.ts` (`hasMappedEntitlement`): optional `requestedPattern` on existing authenticated resolve; optional positive `patternDecision` includes exact selection, mapped product and expiry. Vouch binds verified session to resolved internal player and platform. Mapping and durable entitlement checked in one SQL snapshot, including merge races. Expiry rechecked after lookup. Unknown/denied/unavailable omits the decision while returning ordinary identity/perks.
- `src/server/ProfileApiClient.ts` (`resolvePlayer`) validates response against request. `Worker.ts` retains untrusted selected refs; `GameServer.ts` (`runProfileResolve`, `matchCosmetics`, `start`) and `Privilege.ts` (`matchesPatternDecision`, `resolvePattern`) enforce enabled exact selection and current valid catalogue at roster fixation, including admission/session generation, platform/internal player, product and expiry. Missing/malformed/expired/mismatched/pending evidence or invalid catalogue yields default without blocking play. No legacy pattern flare/wildcard, raw platform ID, sticky verification, citizenship or client refs can grant paid ownership. Start never waits for vouch. Existing colors and non-pattern handling preserved.
- `src/server/IdentityPolicy.ts` (`UNVERIFIED_IDENTITY_POLICY`, `identityAdmits`): `xpCredit`, `citizenBadge`, `privateLobbyGate`, `approvedName` each allow unverified; new `paidPattern` denies. `identityAdmits("paidPattern", resolved.verified)` requires fresh literal true alongside exact binding checks. Decision 5 alignment added before Round 2 and settled. See [[decisions/adr-124-join-token]].
- Privacy: only verified owner view returns full list. The internal decision is positive only; public/unverified responses, game/peer data, roster, archive, logs and telemetry exclude ownership list, decision, credential and private denial details. Peers see permitted appearance. New game against old Profile falls back; old game ignores new optional fields and still uses legacy enforcement. Roll out compatible Profile then game before enabling candidates/picker/sales.

### Accepted residuals (owner rulings, 2026-12-19 MSK via Lead)

- **Q5** «Один раз при входе в лобби, в пределах действующей сессии (рекомендую)». Point-in-time ownership check at admission, valid within the same binding until expiry/roster fixation. Later observed changed binding invalidates it; new session/account/match needs fresh authorization. No second mandatory start check or continuous revocation. Existing late-token cap of two remains.
- **Q6** «Сохранять обычное переподключение к начатому матчу без дополнительной проверки узора». Ordinary rejoin of a started match keeps frozen appearance under existing reconnect identity policy, even with expired old session or failed new Profile check; no additional Profile-dependent rejoin gate. Re-raise only if a grant survives expiry or changed binding at new admission/roster fixation, crosses into a new match, frozen appearance changes, or the owner revises Q5/Q6.

## Outcome

**Local closure 2026-12-19 MSK — Done (agent-closed — not owner-verified).** Review ledger `closed-out`; Round 3 Ready to merge, zero new confirmed defects; all three findings CORRECT / Defect / done, latent until activation.

| Finding | Severity | Verified repair |
|---|---|---|
| R1 | medium | Optional paid ownership query could delay citizen identity past the private-lobby gate. `Routes.ts` (`PATTERN_AUTHORIZATION_BUDGET_MS`) caps wait at 500 ms from resolve entry, omits decision on timeout and returns ordinary identity/perks. |
| R2 | low | Invalid session update discarded admission eligibility permanently. `GameServer.ts` (`acceptProfileSession`) invalidates old grant/pending answer but retains eligibility/digest so a distinct valid replacement gets a fresh generation within existing cap. |
| R3 | medium | Timed-out optional SQL could exhaust shared pool. `PlayerIdentityRepository.ts` (`MAX_PENDING_ENTITLEMENT_LOOKUPS`) caps outstanding optional reads at two per repository instance, including queued acquisition and running SQL until actual settlement; saturation denies immediately. Preserves ordinary capacity in the 10-connection pool. |

**Verification evidence (recorded local runs):**

- Immediately pre-R3, full unit suite 244/244 suites, **5,557 passed / 1 Docker skip / 5,558 total**; previous full run 5,550 passed / 2 failed / 1 skipped, both failed suites passed 75/75 on working-tree and HEAD retries and the later full run. Cause unknown; Jest listener warnings noted. Full suite not rerun after R3.
- Post-R3 targeted 27/27 suites, **623/623**; R3 regression reproduced 10 calls against cap 2 before fix, green afterwards. TypeScript, targeted ESLint and source/test diff check passed.
- Final post-R3 isolated real PostgreSQL 17.11 **49/49**, 3/3 suites (ProfileMerge, Routes, PlayerIdentityRepository). Earlier completed run **47/49**: 20-call repository stress test `read ECONNRESET`, then one-collision case `created: false` versus expected true. Fresh DB and larger relay backlog passed; causal explanation unproven. Earlier pre-R3 49/49 and first-slice 48/49 (unexplained reconcile 401) remain historical. Real DB covered exact-item ownership SQL, identity/mapping and merges; stalled-read concurrency covered by regression and real-pool probes with simulated SQL.
- Earlier local two-peer real WebSocket/HTTP harness with fixture-enabled policy and in-memory ownership: identical roster at both peers, verified owner paid pattern / non-owner default despite wildcard, spawn/turn messages and frozen started-match reconnect; no private decision/session material in roster. No full Worker startup, browser or DB-backed two-peer run; harness not rerun after the review fixes.
- Two independent review passes per round, primary and fresh adversarial `gpt-6.2-sol` per worklog closeout (current ledger directly confirms Round 3; earlier headers superseded). **Both passes used the same model. A different model is recommended for a broader second opinion.** Round 3 primary two executed successful probes, adversarial one executed successful probe, each on actual route/repository/real pg.Pool with simulated SQL callbacks. Confirmed running/queued cap, timely identity/fallback, ordinary capacity, recovery on SQL success/error and acquisition timeout, late/expired denial and fresh verified owner grant. Neither reran full suite or real PostgreSQL. Q5/Q6 re-raise conditions unmet.

Sources: archived brief `Status` / `What to build`; `ai-agents/knowledge-base/decisions/adr-124-join-token-profile-server-vouches-for-the-game-servers-identity-funnel.md` — 0530 amendment and dated implementation evidence; supporting `ai-agents/tasks/done/0530-enforce-pattern-ownership-from-profile-in-multiplayer/worklog.md` — `final post-fix verification only (R1/R2 + ADR-124)`, `Process-review, Round 2 disposition`, `final narrow post-R3 PostgreSQL verification`, `final review closeout evidence packet`; `ai-agents/tasks/done/0530-enforce-pattern-ownership-from-profile-in-multiplayer/review.md` — Coverage, Reviewer findings, Coder response, Accepted residuals. Worklog/review support evidence only.

**Limits and downstream:** production bundle build skipped (webpack loads dotenv); no browser/production confirmation, deployment or public activation. 0009 accepted local findings retain unknown effective runtime, actual legacy traffic/egress and recipient geography. 0008 catalogue fail-closed is locally Done (agent-closed — not owner-verified; paid citizenship trigger met), production deployment and validation outstanding; 0011 is locally Done (agent-closed — not owner-verified); 0529 Backlog is eligible for local work, and 0532 Backlog P9 gates public free and paid pattern activation. 0011 local picker/rendering, attribution and notice are delivered; three free rules enabled, paid three disabled. 0529 retains catalog/sales and verified purchaser use. 0527 weekly observation, 0497 blocked on verification and 0528 after final assessment regardless of verdict remain independent. Source: `ai-agents/sprints/sprint-11.md` — `Addendum — 0011 local completion`; `ai-agents/sprints/plan-index.md` — `Current snapshot — 2026-12-19 MSK`.

## Related

- [[decisions/adr-124-join-token]]
- [[decisions/sprint-11]]
- [[tasks/upstream-api-and-pattern-entitlements]]
- [[systems/player-infrastructure]]
- [[systems/shared-purchase-flow]]
- [[tasks/durable-items-entitlements]]
- [[decisions/adr-102-privilege-refresher-fails-open]]
- [[systems/architecture-overview]]
- [[systems/project-brief]]
- [[decisions/product-strategy]]
- [[systems/player-profile-store]]
- [[tasks/session-verified-status-line]]
- [[decisions/adr-129-preserve-confirmed-entitlements-and-degrade-paid-goods-safely]] — ADR-129, standing policy for confirmed entitlements and safe paid-goods fallback.
- [[tasks/privilege-refresher-fail-closed-migration]] — 0008 local catalogue failure handling, after trusted ownership
- [[tasks/territory-patterns]]
- [[tasks/territory-patterns-yandex-iap]]
