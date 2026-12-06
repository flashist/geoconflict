# Deploy new version to game server and profile servers

## ID
0525

## Sprint
Sprint 9

## Priority
49

## Status
✅ Done (agent-closed — not owner-verified)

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
- **Depends on:** [0509](../0509-add-the-players-stable-id-to-the-in-game-feedback-message-that-reaches-telegram/brief.md), [0515](../0515-disable-the-humans-vs-nations-mode/brief.md), [0522](../0522-measure-profile-privacy-and-committed-purchase-grants-on-the-profile-server/brief.md)
- **Blocks:** [0518](../../backlog/0518-verify-0509-live-the-telegram-feedback-message-shows-the-players-yandex-id-and-the-guest-marker/brief.md), [0519](../../backlog/0519-verify-0515-live-no-humans-vs-nations-lobby-in-the-public-mix-private-lobbies-and-single-player-still-offer-it/brief.md), [0523](../../backlog/0523-verify-profile-privacy-and-new-citizenship-grants-through-deployed-server-metrics/brief.md)

⚠️ Priority 49 is append rank, NOT a merit ranking — flagged for owner confirmation.

**On merit this belongs directly below `0524`**, because the feedback delivery repair is already closed, and this release is the only remaining open Sprint 9 work and gates Sprint 10 verification. Appended without changing any existing rank.

### Release evidence — 2026-12-05 (MSK, UTC+03:00)

The exact production cutover time is unknown for both releases. The owner accepted the labeled substitutes below: “Accept the labeled times and authorize recording evidence and closing 0525” (live fkit-lead Hermes clarify, ~23:16 MSK, relayed). This authorizes recording and closing 0525 only; it is not producer precedent.

- **Game client/server — `0.0.168`, revision `b23f7b127f91f42c05dad0c595e2dd1a258a562f`; includes `0509` and `0515`.** `19:16:43` MSK is the version commit/tag time, before deployment. `22:58:29` MSK is first independently confirmed live (production API and lobby HTTP 200 on IPv4 retry), not deployment time. **Smoke: PASS.** Owner separately confirmed “I already confirmed the client loaded and a public match started after the deploy” (live fkit-lead Hermes clarify, ~23:02 MSK, relayed).
- **Profile — `0.0.167-profile.2`, revision `77cbc4e917bfdc31f0db80a14a4f3d53a635f5ef`, image `sha256:1dc67256627bdef0f8a66a4d3e7b786e1d098d82d9c0415261faf44f79297453`; includes `0522`.** `19:01:12` MSK pre-setup log to `19:04:30` MSK successful post-setup tag brackets release completion, not exact cutover. **Smoke: PASS.** Independent health and readiness returned HTTP 200 at `19:15:17` MSK. Owner-supplied completion output reported a healthy stack and successful off-box backup smoke; the release wrapper reaches completion after the migration runner and successful off-box backup smoke. Migration and backup were not independently audited.

### Sprint 10 handoff

- **0518 and 0519:** use game `0.0.168`. The general game smoke does not prove Telegram receipt (0518 still needs the separate human receipt) or Humans Vs Nations behavior (0519 feature acceptance not run).
- **0523:** use profile `0.0.167-profile.2`. Release health does not prove metric arrival, attribution to this release, or collection health; establish readiness and then observe seven full UTC days. `0497` still waits on `0523`.

