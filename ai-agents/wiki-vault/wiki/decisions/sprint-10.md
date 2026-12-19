# Sprint 10 — Carryover verification

**Date**: 2026-12-04
**Status**: accepted *(previously proposed, in progress from 2026-12-07)*

## Context
The owner approved moving four verification tasks in their source-board order on 2026-12-04. The releases stay on [[decisions/sprint-9]] under [[tasks/deploy-new-version-to-game-server-and-profile-servers]]. Release smoke is not feature acceptance. Source: `ai-agents/sprints/done/sprint-10.md` — `Addendum — 2026-12-04`.

## Decision
Sprint 10 closed 2026-12-19 MSK (agent-closed — not owner-verified). The archive has three done rows and two moves, with zero open. [[decisions/sprint-11]] had not started at closure. See `ai-agents/sprints/done/sprint-10.md` — `Closed by /fkit-sprint-done`.

| Task | Current board placement and evidence limit |
|---|---|
| `0497` | Moved from Sprint 10 P1 to Sprint 11 P2. Still blocked on `0527` (Sprint 11 P1). The two older PASS results are owner reports, and original manual privacy/purchase checks were not run. |
| [[tasks/feedback-message-player-yandex-id-live-check]] (`0518`) | P2, done (agent-closed — not owner-verified) on 2026-12-12 by explicit owner decision with partial review. Both Telegram display checks passed on game `0.0.168`. The owner skipped profile and privacy spot checks. The ledger remains `in-review`. |
| [[tasks/humans-vs-nations-live-check]] (`0519`) | P3, done (agent-closed — not owner-verified) on 2026-12-12 with owner-accepted gaps. Sampled Single Player and private gameplay passed. GameAnalytics passed. Quantitative public coverage and full private setup remain unproven. |
| `0523` | P4, done (agent-closed — not owner-verified) on 2026-12-19 MSK. The owner transferred verification to `0527` without a PASS. |

## Consequences
- `0526` was the fifth row for independent research into unused troops after a boat landing. See [[systems/boat-landing-troop-accounting]]. Filed 2026-12-05 at append rank P5; no carryover check waits on it. On 2026-12-18 the owner returned it to Backlog as Open. P5 is historical. Source: `ai-agents/sprints/done/sprint-10.md` — `Addendum — task 0526 added out of band` and `Addendum — 0526 returned to Backlog`.
- The December 4 addendum placed both `0497` and `0523` in Sprint 10. On December 19 the owner moved only `0497` to Sprint 11. See `ai-agents/sprints/done/sprint-10.md` — `Addendum — 0497 moved`. P4 records the transfer of verification to `0527`. See `ai-agents/sprints/done/sprint-10.md` — `0523 — Verify profile privacy`.
- **Sprint 11 P1 (Backlog at transfer; in progress since 2026-12-19 MSK)** — `0527` takes over the 19–25 December 2026 UTC readings and final assessment from [[tasks/profile-privacy-grant-metrics-verification]]. No new week. See `ai-agents/sprints/sprint-11.md` — `Addendum — task 0527 added out of band` and `Addendum — Sprint 11 started`.

## Related
- [[decisions/product-strategy]]
- [[decisions/adr-108-active-sprint-pointer]]
- [[tasks/entitlements-privacy-live-check]]
- [[tasks/feedback-message-player-yandex-id]]
- [[tasks/disable-humans-vs-nations-public]]
- [[tasks/profile-privacy-grant-metrics-verification]]
- [[tasks/restore-game-server-telegram-feedback-delivery]]
