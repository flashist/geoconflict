# Sprint 10 — Carryover verification

**Date**: 2026-12-04
**Status**: proposed *(board: Backlog; planned, not started)*

## Context
The owner approved moving four verification tasks in their source-board order on 2026-12-04. The releases stay on [[decisions/sprint-9]] under [[tasks/deploy-new-version-to-game-server-and-profile-servers]]. Release smoke is not feature acceptance. Source: `ai-agents/sprints/sprint-10.md` — `Addendum — 2026-12-04`.

## Decision
| Task | Current board placement and evidence limit |
|---|---|
| `0497` | P1, blocked on `0523`; two older PASS results are owner reports, and original manual privacy/purchase checks were not run. |
| [[tasks/feedback-message-player-yandex-id-live-check]] (`0518`) | P2, done (agent-closed — not owner-verified) on 2026-12-12 by explicit owner decision with partial review. Both Telegram display checks passed on game `0.0.168`. The owner skipped profile and privacy spot checks. The ledger remains `in-review`. |
| [[tasks/humans-vs-nations-live-check]] (`0519`) | P3, done (agent-closed — not owner-verified) on 2026-12-12 with owner-accepted gaps. Sampled Single Player and private gameplay passed. GameAnalytics passed. Quantitative public coverage and full private setup remain unproven. |
| `0523` | P4, Backlog. Confirm metric arrival, release attribution and healthy collection before seven full UTC days; require eligible privacy exposure, zero observed disclosures, and at least three fresh acknowledged committed citizenship transitions. One seven-day extension for thin evidence, then explicit owner disposition; no automatic waiver. |

## Consequences
- `0526` is a fifth row, independent research into unused troops after a boat landing. Filed 2026-12-05 at append rank P5; no carryover check waits on it. Board context only. Source: `ai-agents/sprints/sprint-10.md` — `Addendum — task 0526 added out of band`.
- The P1 row retains historical Sprint 9 placement language for `0523`. The 2026-12-04 addendum puts both `0497` and `0523` in Sprint 10.

## Related
- [[decisions/product-strategy]]
- [[decisions/adr-108-active-sprint-pointer]]
- [[tasks/entitlements-privacy-live-check]]
- [[tasks/feedback-message-player-yandex-id]]
- [[tasks/disable-humans-vs-nations-public]]
- [[tasks/profile-privacy-grant-metrics-verification]]
- [[tasks/restore-game-server-telegram-feedback-delivery]]
