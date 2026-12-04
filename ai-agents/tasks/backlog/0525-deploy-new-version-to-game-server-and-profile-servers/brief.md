# Deploy new version to game server and profile servers

## ID
0525

## Sprint
Sprint 9

## Priority
49

## Status
🔲 Backlog

## Owner
fkit-producer

## Context
Owner-approved Sprint 9 release task. Target window: 2026-12-05–06 MSK; no fixed slot. Actual production execution requires the owner's separate go-ahead and follows the existing game/profile release runbooks. No earlier deployment is assumed to include the required changes.

## What to build
Track the game client/server and profile-server releases as one release-window task. Confirm the selected game revision contains 0509 and 0515 and the selected profile revision contains 0522. Keep separate evidence for each service; a successful release of one does not establish the other. Leave feature-specific live acceptance to the Sprint 10 checks.

## Verification steps
1. Record the deployed version/tag, revision, and actual deployment timestamp with timezone for the game release and for the profile release separately.
2. Record the standard release health/smoke evidence and result for each service. If either release is missing or fails, record the failure and do not mark this task done.
3. Hand off the matching release evidence to 0518 and 0519 (game) and 0523 (profile); 0497 still waits on 0523. A release record does not substitute for 0518's Telegram receipt or 0523's metric-readiness and seven-full-UTC-day observation gate.

## Notes
Filing authority: 2026-12-04 MSK, live fkit-lead Hermes clarify, relayed to fkit-producer. Owner: “Approve — move all four checks to Sprint 10 to follow the Sprint 9 deploy.” This ruling is not producer precedent. Task owner coordinates and records; filing is not production authorization.
- **Depends on:** [0509](../../done/0509-add-the-players-stable-id-to-the-in-game-feedback-message-that-reaches-telegram/brief.md), [0515](../../done/0515-disable-the-humans-vs-nations-mode/brief.md), [0522](../../done/0522-measure-profile-privacy-and-committed-purchase-grants-on-the-profile-server/brief.md)
- **Blocks:** [0518](../0518-verify-0509-live-the-telegram-feedback-message-shows-the-players-yandex-id-and-the-guest-marker/brief.md), [0519](../0519-verify-0515-live-no-humans-vs-nations-lobby-in-the-public-mix-private-lobbies-and-single-player-still-offer-it/brief.md), [0523](../0523-verify-profile-privacy-and-new-citizenship-grants-through-deployed-server-metrics/brief.md)

⚠️ Priority 49 is append rank, NOT a merit ranking — flagged for owner confirmation.

**On merit this belongs directly below `0524`**, because the feedback delivery repair is already closed, and this release is the only remaining open Sprint 9 work and gates Sprint 10 verification. Appended without changing any existing rank.
