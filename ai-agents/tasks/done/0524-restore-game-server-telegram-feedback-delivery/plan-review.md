# Plan review

## Attempt 1 — 2026-11-24

===PLAN-REVIEW RECORD BEGIN===
**Switch line:** Plan review: on — the default for fkit-sprint-ship-loop runs (owner ruling 2026-10-24, ADR-059), run ai-agents/sprints/plan-sprint-9.md started 2026-11-24 13:09:26 UTC.
**Times (UTC, 2026-11-24):** draft and architect ask after 13:52:31; architect returned by 13:53:15; Codex requested after 13:53:15 and returned by 13:55:59; record assembled at return. These are observed bounds, not exact event timestamps.
**Classification:** Code-only (operations) — restore the existing delivery contract; no new product behavior authorized.
**Round 1:** Architect — **APPROVE** — correct route isolation, bounded socket check, evidence and rollback gates, and human receipt criterion.
**Changes, round 1:** None requested.
**Disagreement:** None.
**Codex:** `[codex]` direct Codex review. Findings verbatim:

- **X1** | **Receipt verification** · `src/server/Master.ts:365`, `src/core/notifications/TelegramNotifier.ts:176` | **high** | **correctness** | Game feedback supplies no thread ID, so it goes to General in a forum chat. Confirm the intended topic privately before the check. If a dedicated topic is required, a healthy send can miss the watcher and trigger rollback, and restoring the proxy cannot change that routing.
- **X2** | **One harmless UI submission** · `src/client/FeedbackModal.ts:282`, `src/server/Master.ts:302`, `src/server/Master.ts:328` | **medium** | **security** | Harmless text alone does not bound what leaves the game. If a feedback webhook is configured, the same click also sends it the player reference, potentially including a signed-in player’s ID, plus device and match context. The submission approval should cover that destination and payload.
- **X3** | **Sanitized sender outcome review** · `src/server/Master.ts:341`, `src/server/Master.ts:376`, `src/server/Master.ts:403` | **medium** | **error-path** | With a token present and chat ID missing, the handler skips Telegram silently and returns success. Successful sends also produce no Telegram outcome log. A quiet interval after a successful socket check leaves the handoff unknown, even if the UI reported success.
- **X4** | **Missed-receipt rollback** · `src/server/Master.ts:246`, `src/server/Master.ts:248`, `src/server/Master.ts:328` | **medium** | **regression** | A rate-limited or invalid UI request never reaches the sender. A slow webhook can also hold the request until after the observation window because the handler awaits it before Telegram. Treating either case as a failed repair check can undo a working change.
- **X5** | **Duplicate stop and 0518 resumption** · `src/core/notifications/TelegramNotifier.ts:130`, `src/core/notifications/TelegramNotifier.ts:246` | **medium** | **edge** | If Telegram accepts the first send but its response is lost, the sender automatically posts the same message again. Resuming 0518 on the first sighting can miss the duplicate. Keep the watcher through the agreed window, allowing for both ten-second attempts.

**Coder checks — repository evidence, not observations of production:**

- **X1 — confirmed.** `Master.ts:365–372` passes chat and proxy but no thread; the notifier only adds a thread when configured. `[[systems/alert-delivery]]` distinguishes game feedback in General from the alert relay.
- **X2 — confirmed.** `Master.ts:280–332` includes player, device, and match fields in the optional webhook before Telegram. A harmless message body alone is insufficient consent.
- **X3 — confirmed.** `Master.ts:341–403` gates Telegram on both settings, logs failures but not success, and still returns `ok`.
- **X4 — confirmed.** `Master.ts:245–251,327–341` places rejection and webhook processing before Telegram. Missing receipt blocks acceptance but does not by itself show that the repair regressed.
- **X5 — confirmed as a possibility, not an observed duplicate.** `TelegramNotifier.ts:130,241–248` bounds attempts and permits one retry after a network failure; the first delivery can be ambiguous.

**Problems:** Model-independence caveat above. Wiki freshness check did not complete; the incident report documents the historical profile probe, not a verified game-runtime access procedure. No live configuration or receipt verified.
===PLAN-REVIEW RECORD END===
Presented: 2026-11-24, interactive lead TUI after review return; exact presentation time not recorded.
Owner decision: “Approve the diagnostic plan only” — owner via live lead TUI clarify, 2026-11-24. Separate permission required before any live check. No repair, restart, deployment or message approved. Partial review: model independence unverified.
