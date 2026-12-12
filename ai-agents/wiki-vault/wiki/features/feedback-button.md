# Feedback Button

**Status**: active
**Source files**: `src/client/FeedbackModal.ts`, `src/client/Main.ts`, `src/client/graphics/layers/GameRightSidebar.ts`, `resources/images/FeedbackIconWhite.svg`

## Summary

An in-game feedback button on both the start screen and battle screen lets players submit bug reports, suggestions, or general feedback at any time. Reports arrive with automatic context (device, build, match IDs) so they are actionable without requiring the player to provide technical details.

Source: `ai-agents/tasks/done/0078-feedback-button/brief.md`

## Implementation

`Main.ts` wires the button entry points on the start screen and battle screen via `showFeedbackModal()`. `FeedbackModal.ts` owns the overlay UI, category/text fields, automatic context collection, and analytics firing. The battle-screen button is rendered from `GameRightSidebar.ts`; the shared icon asset is `FeedbackIconWhite.svg`.

## Placement

- **Start screen:** bottom bar, next to the settings gear icon (bottom right)
- **Battle screen:** top right corner, next to settings and exit icons
- Uses `FeedbackIconWhite.svg` speech bubble icon. **Not red** (red signals errors in game UI).

## Form

Lightweight overlay (not full-screen). Contains:
- Category selector: Bug / Suggestion / Other
- Free-text field (optional)
- Send button
- Confirmation: *"Thanks, we read every report"*

The form originally had an optional email/Telegram contact field for follow-up. It was **removed end-to-end in Sprint 4** (task 0046) as 152-ФЗ data minimization — UI, payload, server schema, and both delivery formats; stale clients still sending `contact` have the value stripped at parse. See [[tasks/feedback-remove-contact-field]].

## Automatic Context Attached

| Field | Source |
|---|---|
| Platform (mobile/desktop) | User agent detection |
| Yandex login status | Yandex SDK |
| Username | Yandex username or AnonXXXX |
| Game version | `BUILD_NUMBER` |
| Last 3 match IDs | `localStorage['game-records']` keys (Sprint 3 addition) |
| Timestamp | `Date.now()` |
| Source screen | start screen or battle screen |
| Device info | UA, screen resolution, CPU cores, RAM, GPU string (best-effort) |
| Player (task `0509`, included in game `0.0.168`) | The raw Yandex id, *"client-reported, unverified"*, on its own `Player:` line in Telegram (and a `Player` webhook field). Guests get *"none — not logged in (guest)"*. The owner approved this display. The implementation excludes the ID from logs and analytics. See [[tasks/feedback-message-player-yandex-id]] for the implementation and [[tasks/feedback-message-player-yandex-id-live-check]] for the live display results and skipped privacy spot checks. |

The last 3 match IDs are included silently — not shown to the player. See `ai-agents/tasks/done/0103-feedback-match-ids-simple/brief.md` for the match ID attachment implementation.

## Intent → Execution Flow

There is no core-game intent/execution path for this feature. It is client UI only:

1. Player taps a feedback button on the start or battle screen
2. `showFeedbackModal(screenSource, matchId?)` opens `FeedbackModal`
3. On submit, the modal collects device/build/match context and sends the payload to the feedback backend
4. Analytics events `Feedback:ButtonOpened:<screen>` and `Feedback:Submitted:<screen>` are fired from the client flow

## Analytics Events

| Event | When |
|---|---|
| `Feedback:ButtonOpened` | Player tapped the button |
| `Feedback:Submitted` | Player sent a report |

Both include the screen source as a suffix, for example `Feedback:ButtonOpened:start` and `Feedback:Submitted:battle`. The same modal is also reused from the stale-build support flow as `staleBuild`.

## Admin View

Submissions land in a simple list view: category, free text, attached context, timestamp.

## Gotchas / Known Issues

- Must use `FeedbackIconWhite.svg` — not a new icon, not red
- Device info collection is error-proof: each API call is individually wrapped; any failure is caught silently and that field is omitted. A submission with zero device fields is acceptable — text always goes through.
- Sprint 3 added match ID attachment via existing `localStorage['game-records']` — no new localStorage writes needed
- The in-match modal depends on `InputHandler` suppressing global hotkeys while text fields are focused, including shadow-DOM focus inside `FeedbackModal`; see [[tasks/feedback-modal-space-key]].
- ⚠️ **Delivery can fail while the player is told "sent" (as of 2026-09-26).** `/api/feedback` answers `200` whatever happens to the Telegram send, so the modal's existing error path (`feedback_modal.error`) never runs for a delivery failure, and `Feedback:Submitted` fires on any 200. Production failures (`TypeError: fetch failed`, twice in one boot, and during the 2026-08-22 outage) were traced to a **hypothesis** — a stale pooled proxy socket — **never confirmed in code**. The shared helper now **retries once on a network-level failure** (not on a Telegram refusal) and logs a bounded cause code (`[feedback] telegram delivery failed: <CODE>`); it reached players with release `0.0.152` on 2026-09-26, after which two owner test sends arrived. That shows it works **now**, not that the stale-socket case is fixed. See [[tasks/feedback-telegram-delivery-failure]]. What the player *should* see on a failure is an open owner decision, filed as backlog task `0300` — see [[decisions/sprint-backlog]].

## Related

- [[tasks/restore-game-server-telegram-feedback-delivery]] — `0524`: the owner confirmed in-game feedback arrived in the intended topic.
- [[systems/analytics]] — analytics events from this feature
- [[decisions/sprint-1]] — sprint where feedback button was built
- [[decisions/hotfix-post-sprint2]] — HF-3 added `UI:Tap:*` events for tutorial skip buttons (same `UI:Tap` convention)
- [[decisions/sprint-3]] — Sprint 3 added last 3 match IDs to feedback payload
- [[tasks/email-subscribe-modal]] — separate opt-in modal that reuses the same Telegram delivery path
- [[tasks/feedback-modal-space-key]] — Sprint 4 fix for Space and gameplay hotkeys while typing in the modal
- [[tasks/feedback-remove-contact-field]] — Sprint 4 removal of the optional contact field (152-ФЗ data minimization)
- [[tasks/feedback-telegram-delivery-failure]] — task `0061`, the production delivery-failure investigation and its retry fix
- [[decisions/sprint-backlog]] — backlog task `0300`: what the player should see when delivery fails
- [[decisions/incident-2026-10-25-lost-citizenship-player-id-change]] — 2026-10-27 sync: the 2026-10-25 report that came only through this form (it carries the current display name only; `0509`, backlog, would add a stable player id)
- [[tasks/one-player-message-popup]] — task `0507`: a way to write back to one player who reached us only through this form
- [[tasks/feedback-message-player-yandex-id]] — task `0509`, the `Player:` line shipped in `0.0.168`.
- [[tasks/feedback-message-player-yandex-id-live-check]] — task `0518`, both Telegram display checks passed on `0.0.168` and the owner approved closure with partial review.
