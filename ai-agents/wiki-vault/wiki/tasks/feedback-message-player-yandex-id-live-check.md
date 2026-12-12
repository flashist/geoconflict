# 0518 — Live check of the Yandex ID and guest marker in Telegram feedback

**Source**: `ai-agents/tasks/done/0518-verify-0509-live-the-telegram-feedback-message-shows-the-players-yandex-id-and-the-guest-marker/brief.md` (`## Status` and `## Verification steps`)
**Status**: done (agent-closed — not owner-verified), closed 2026-12-12 on explicit owner approval of closure with partial review
**Sprint/Tag**: Sprint 10 / task `0518`

## Goal

Verify that in-game feedback on the release carrying `0509` displays the expected `Player:` line in Telegram for signed-in and guest Yandex Games sessions.

## Key Changes

The owner ran both live cases on game `0.0.168`, which includes `0509`. The owner confirmed fresh loads and the visible Yandex sign-in states. The results come from matched Telegram receipts recorded in the sanitized Lead relay. This task was verification only.

## Outcome

| Check | Result | Recorded evidence |
| --- | --- | --- |
| Signed-in display | **PASS** | `Player: Yandex id <id omitted> (client-reported, unverified)`, with a nonempty ID in code font. |
| Guest display | **PASS** | Exact marker `Player: none — not logged in (guest)`. |
| Read-only profile lookup | **SKIPPED** | Owner choice. |
| Telegram privacy spot check | **SKIPPED** | Owner choice. |
| Analytics privacy spot check | **SKIPPED** | Owner choice. |

The displayed ID remains client-reported and unverified. Player identity, profile ownership, live privacy, independent SDK state and exact Telegram arrival latency remain unverified.

**Owner-directed closure.** On 2026-12-12 the owner explicitly approved closing 0518 with partial review. The routine close gate remained blocked and the owner authorized a standalone producer close for 0518. The review ledger remains `in-review` with **🟡 Partial review — Codex unavailable** / **[NOT model-diverse — INCOMPLETE]**. Model diversity remains unverified.

Supporting evidence in `ai-agents/tasks/done/0518-verify-0509-live-the-telegram-feedback-message-shows-the-players-yandex-id-and-the-guest-marker/worklog.md` under `### Required Telegram checks`, `### Optional checks` and `## 2026-12-12 — Producer record of owner-directed closure decision`. Ledger coverage and status are recorded in `ai-agents/tasks/done/0518-verify-0509-live-the-telegram-feedback-message-shows-the-players-yandex-id-and-the-guest-marker/review.md` under `Coverage:` and `Status: in-review`.

## Related

- [[tasks/feedback-message-player-yandex-id]] — `0509` implementation
- [[features/feedback-button]] — player-facing feedback flow
- [[tasks/restore-game-server-telegram-feedback-delivery]] — `0524` receipt evidence for the entry gate
- [[tasks/deploy-new-version-to-game-server-and-profile-servers]] — `0525` release evidence for `0.0.168`
- [[decisions/sprint-10]] — Sprint 10 placement and closure
