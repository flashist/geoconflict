# Sprint 11

**Date**: 2026-12-19
**Status**: accepted *(in progress since 2026-12-19 MSK)*

## Context
The board was in Backlog earlier on 2026-12-19 MSK. The owner closed `0523` in [[decisions/sprint-10]] by transferring the outstanding verification to `0527`. Closure did not establish a PASS. See `ai-agents/tasks/done/0523-verify-profile-privacy-and-new-citizenship-grants-through-deployed-server-metrics/brief.md` under `2026-12-19 МСК — решение владельца`.

## Decision
On 2026-12-19 MSK the owner instructed «Начни работу над спринтом 11», relayed by Lead. Sprint 11 and P1 `0527` started within the approved observation scope. Current ranks and dependency gates were retained. Source — `ai-agents/sprints/sprint-11.md` under `Addendum — Sprint 11 started` and `ai-agents/sprints/plan-index.md` under `Current snapshot — 2026-12-19 MSK`.

The owner approved the first two placements below. Source — `ai-agents/sprints/sprint-11.md`, `Addendum — task 0527 added out of band` and the row containing `waiting on server-metrics verification in 0527`.

| Task | Board status | Scope |
|---|---|---|
| `0527` · P1 | In progress | Collect the daily readings for 19–25 December 2026 UTC and assess the week using the criteria from [[tasks/profile-privacy-grant-metrics-verification]]. |
| `0497` · P2 | Blocked | [[tasks/entitlements-privacy-live-check]] moved from Sprint 10 P1 and still waits for the result of `0527`. |
| `0528` · P3 | Backlog — waiting on 0527 final assessment | Make Uptrace Profile monitors #13–16 independent of the server version after `0527` records its final assessment, regardless of verdict. |
| `0009` · P4 | Done (agent-closed — not owner-verified) | Local findings accepted by Q4; current runtime, legacy traffic/egress and recipient geography UNKNOWN. No current production proof or additional residual gate. See [[tasks/upstream-api-and-pattern-entitlements]]. |
| `0008` · P5 | Done (agent-closed — not owner-verified) | Owner-approved local fail-closed implementation, 15 s grace / 5 s retry / 3 s timeout, default until valid catalogue, last-good retention and per-worker logging. Review Ready to merge, zero defects; no production deployment or validation. [[tasks/privilege-refresher-fail-closed-migration]]. |
| `0011` · P6 | Done (agent-closed — not owner-verified) | Owner-approved local picker/preview/rendering, trusted selection, license/credits, EN/RU notice and legacy gutter decoupling; three free rules enabled locally, three paid candidates disabled. [[tasks/territory-patterns]]. |
| `0529` · P7 | Backlog — local work eligible; public activation gated by 0532 | Register/approve Yandex products, map to durable entitlement, reuse B3/B4, verify actual purchase, exact-item use, persistence and privacy. [[tasks/territory-patterns-yandex-iap]]. |
| `0530` · P8 | Done (agent-closed — not owner-verified) | Owner-approved local trusted Profile exact-pattern admission, minimal private backend decision; fallback preserves play. Round 3 Ready to merge, R1–R3 resolved. Six candidates disabled at 0530 completion. No production proof, build or deploy. [[tasks/multiplayer-pattern-ownership]]. |
| `0532` · P9 | Backlog — release gate after 0011 | Actual two-browser multiplayer match and representative weak physical-device performance, practical memory and anomaly revisit before public free/paid pattern activation. [[tasks/territory-patterns-pre-release-verification]]. |

The owner confirmed that only one Profile server version can run at a time and requested no extra checks on each update. See `ai-agents/sprints/sprint-11.md` under `Addendum — task 0528 added out of band` and `ai-agents/sprints/plan-index.md` under `Current snapshot — 2026-12-19 MSK`.

### Territory pattern IAP — added 2026-12-19 MSK

Owner request relayed by Lead: «Добавь в этот спринт задачи по in-app-purchase: паттерн территории - найди такую задачу в беклоге, она где-то есть - суть такая, что нам нужно вернуть этот функционал в игру». Initially P4–P7 (0009, 0008, 0011, new 0529); 0530 was added at P8 by Q3 after findings. P4–P9 are append ranks pending merit confirmation. **Local execution dependencies: 0009 → 0530 → 0008 → 0011 → 0529 and 0532. Public free picker/pattern release and paid activation require 0532; 0529 local work may proceed in parallel.** P1–P3 remain independent.

- **Rights and designs:** Q1 approved free `stripes_v`, `stripes_h`, `checkerboard`; paid `diagonal`, `mountain_ridge`, `circuit_board`; existing territory/border colors including team colors, no new palettes. Q2 approved removal of legacy pattern-to-gutter-ad coupling. Completed provenance findings §5 confirm all six exact upstream JSON entries and historical license match; Architect recommends retaining all six. Exclude `openfront_qr`, `openfront`, `grogu`, `grogu_head` from initial offer. Attribution and CC BY-SA 4.0 compliance required before release; individual authors and absolute legal clearance remain unestablished. Investigate actual new rights claims; owner approves replacements if needed. Exact sale grouping/prices and catalog approval remain in 0529. See [[decisions/licensing-compliance]].
- **Purchase foundation:** `0014`, `0495` (B3) and `0496` (B4) are Done (agent-closed — not owner-verified). The former payment-infrastructure task gate for patterns is discharged. `0497` remains a separate live-verification task blocked on `0527`; deployed ownership/privacy evidence remains incomplete. The approved all-purchases rule grants full paid citizenship, including Yandex interstitial suppression, with each paid item, at a price above citizenship alone (last confirmed 249 Yan). The owner approved removing the old pattern gutter linkage; Fuse gutter ads are disabled in the Yandex iframe. Free designs have no ad effect; paid items confer the existing citizenship ad benefit.
- **Completion evidence:** 31 inherited designs, zero pattern catalog products or palettes in inspected source (17/19 December reports). Live catalog access, registration/approval and buyer activation remain outstanding. 0529 requires verified purchase followed by visible authorized pattern use in a match, durable same-account ownership across devices and denial to unentitled/unverified accounts. 0530, 0008 and 0011 local implementation are done. Paid products remain disabled; 0529 is locally eligible and 0532 is an open pre-release gate.
- **Downstream:** 0010 flags stays on Backlog; its 0009 findings prerequisite is discharged, other gates remain. 0481 custom uploads remains unscheduled and waits on 0010, 0011 and 0529, plus properly enabled IAP and paid flags live and selling.

Sources — `ai-agents/sprints/sprint-11.md`, `Addendum — territory patterns and Yandex IAP added out of band`; `ai-agents/sprints/plan-index.md`, `Current snapshot — 2026-12-19 MSK`. Supporting briefs:
- `ai-agents/tasks/done/0009-self-host-upstream-openfront-api-dependency/brief.md` — `Owner acceptance of findings — 2026-12-19 MSK`.
- `ai-agents/knowledge-base/reports/2026-12-19-0009-upstream-api-and-pattern-entitlements-findings.md` — §3.3–4, and `ai-agents/knowledge-base/reports/2026-12-19-0011-territory-pattern-provenance.md` — §5.
- `ai-agents/tasks/done/0530-enforce-pattern-ownership-from-profile-in-multiplayer/brief.md` — `Status` and `What to build`.
- `ai-agents/tasks/done/0008-privilege-refresher-fail-closed-migration/brief.md` — `2026-12-19 MSK — local completion`.
- `ai-agents/tasks/done/0011-re-enable-territory-patterns/brief.md` — `2026-12-19 MSK — local completion`, `Owner rulings — 2026-12-19 MSK`.
- `ai-agents/tasks/backlog/0532-verify-territory-patterns-before-release/brief.md` — `Verification steps` and `Notes`.
- `ai-agents/tasks/backlog/0529-enable-yandex-iap-for-territory-patterns/brief.md` — `What to build` / `Verification steps`.
- `ai-agents/tasks/backlog/0481-discussion-custom-uploaded-flags-and-patterns-buyer-price-moderation-and-outcome/brief.md` — `pattern IAP portion of the existing gate split out of 0011`.

**Later same-day rulings:** Q3 «Да, добавить отдельную задачу в спринт 11 (рекомендую)» and Q4 «Принять findings 0009 и перейти дальше (рекомендую)», live via Lead. The approved 0530 scope and accepted residuals supersede the earlier findings gate. Source: board `Addendum — task 0530 added out of band` and `Addendum — 0530 planning and provenance findings`; plan index `Current snapshot — 2026-12-19 MSK`.

**Local completion, 2026-12-19 MSK:** Mark approved implementation via Lead («Да, начать реализацию 0530»). Review R1–R3 resolved, Round 3 Ready to merge with zero new confirmed defects. Final post-R3 623/623 targeted and 49/49 isolated PostgreSQL tests (after 47/49, cause unproven); pre-R3 full suite 5,557 passed / 1 Docker skip. Two independent passes per round used the same model. No build/deploy or public activation. See [[tasks/multiplayer-pattern-ownership]] for evidence and Q5/Q6. Source: `ai-agents/sprints/sprint-11.md` — `Addendum — 0530 local completion`; `ai-agents/sprints/plan-index.md` — current snapshot. The earlier plan-only and dependency statements are history. At that point P5 was eligible, P6 waited on P5 and P7 followed P6.

**Earlier local completion and start checkpoint, 2026-12-19 MSK:** P5 0008 is Done (agent-closed — not owner-verified) after owner-approved implementation and review. Full suite 244/244, 5,572 passed and 1 Docker secret-boundary skip; focused 6/6, 100/100; TypeScript, scoped ESLint and diff checks passed. Round 1 Ready to merge, zero confirmed defects. Both measured review passes used `gpt-6.2-sol`. Both passes used the same model. A different model is recommended for a broader second opinion. ADR-102 dated amendment complete, ADR-129 accepted. Production deployment and validation outstanding, no activation. P6 0011 is In progress under the persisted owner-approved plan («Да, реализовать 0011 после 0008»), source implementation underway. P7 0529 awaits P6. P1–P3 and the observation scope remain independent; no re-ranking. Source: `ai-agents/sprints/sprint-11.md` — `Addendum — 0008 local completion and 0011 start`; `ai-agents/sprints/plan-index.md` — `Current snapshot — 2026-12-19 MSK` and `Sprint directory`.

**0011 local completion and pre-release gate, later 2026-12-19 MSK:** Owner approved «Да, реализовать 0011 после 0008», then selected live «Да, принять локальные проверки и завести проверку до релиза» via Lead. Producer closed P6 (agent-closed — not owner-verified). Review closed-out, Round 2 Ready to merge (validation-gated), R1 and supplemental import regression resolved, zero new confirmed defects. Both passes used the same model. A different model is recommended for a broader second opinion. Final full unit run 247/247 suites, 5,604 passed, 1 Docker-boundary skip; TypeScript, scoped lint, diff check, isolated post-fix build and both 360×430 local browser smokes passed. Earlier failed runs and retries are preserved in [[tasks/territory-patterns]]. Actual Solo matches, loopback WebSocket peers and paused synthetic renderer evidence accepted within their local scope; 4× M4 Pro mean steady render +2.8% (5.814 → 5.975 ms), earlier snapshot. Six further Solo matches, 24 timed samples/5,812 comparisons, zero mismatches; original two-pixel anomaly cause unresolved. 0532 must discharge real two-browser match, active incremental rendering, weak physical hardware, practical memory and anomaly revisit before public free/paid cosmetic activation. 0529 Backlog eligible for local implementation; catalog, real purchaser and production/deployed verification remain outstanding. No deployment, activation or new task start. Source: `ai-agents/sprints/sprint-11.md` — `Addendum — task 0532 added out of band` and `Addendum — 0011 local completion`; 0011 archived brief/review/worklog.

## Consequences
The earliest final assessment is 26 December 2026 at 00:00 UTC (03:00 MSK). These board updates report work in progress and contain no observation results, full-day aggregates or PASS. The transfer keeps the existing dates. It grants no extension or waiver. P1 records insertion order and the board still flags its merit ranking for owner confirmation.

Waiting preserves the weekly observation. `0528` leaves `0497` blocked on verification. P3 records insertion order. The board recommends placing `0528` directly after `0527`, pending owner confirmation.

## Related

- [[tasks/multiplayer-pattern-ownership]] — P8 local completion and review

- [[tasks/nickname-styling-talk]] — October shared purchase-flow context
- [[systems/shared-purchase-flow]] — item-specific catalog, grant and use verification
- [[systems/player-infrastructure]] — trusted match entitlement path and legacy gutter ads
- [[systems/architecture-overview]] — findings and enforcement gates
- [[decisions/adr-102-privilege-refresher-fails-open]] — trigger met; enforcement migration locally complete
- [[decisions/sprint-backlog]] — moved pattern prerequisite pointers
- [[decisions/product-strategy]]
- [[decisions/adr-108-active-sprint-pointer]] — current sprint selection
- [[tasks/durable-items-entitlements]]
- [[decisions/licensing-compliance]]
- [[systems/yandex-games-platform-rules]]
