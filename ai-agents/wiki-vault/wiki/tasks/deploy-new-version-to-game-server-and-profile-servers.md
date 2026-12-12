# Deploy new version to game server and profile servers (task 0525)

**Source**: `ai-agents/tasks/done/0525-deploy-new-version-to-game-server-and-profile-servers/brief.md`
**Status**: done (agent-closed — not owner-verified)
**Sprint/Tag**: Sprint 9 · task 0525 · append rank 49 (not a merit ranking)

## Goal
Track the game client/server and profile-server releases in one window, with separate evidence for each. Leave feature acceptance to Sprint 10.

## Key Changes
- **Game client/server:** `0.0.168`, revision `b23f7b127f91f42c05dad0c595e2dd1a258a562f`, includes `0509` and `0515`. Smoke **PASS**: production API and lobby returned HTTP 200 on IPv4 retry; the owner separately reported that the client loaded and a public match started. On 2026-12-05 MSK (UTC+03:00), `19:16:43` was the version commit/tag time before deployment; `22:58:29` was the first independent live confirmation, not the cutover.
- **Profile:** `0.0.167-profile.2`, revision `77cbc4e917bfdc31f0db80a14a4f3d53a635f5ef`, image `sha256:1dc67256627bdef0f8a66a4d3e7b786e1d098d82d9c0415261faf44f79297453`, includes `0522`. Smoke **PASS**: independent health and readiness checks returned HTTP 200 at `19:15:17` MSK. The `19:01:12` pre-setup log and `19:04:30` successful post-setup tag bracket release completion, not exact cutover. Owner-supplied output reported a healthy stack and successful off-box backup smoke; migration and backup were not independently audited.

## Outcome
- Exact cutover times are unknown for both releases. The owner accepted the labeled substitutes for recording and closing 0525 only; the brief retains the agent-closed marker. See the source heading `Release evidence — 2026-12-05 (MSK, UTC+03:00)`.
- **Sprint 10 handoff:** `0518` and `0519` use game `0.0.168`. The smoke does not establish human Telegram receipt or message contents for `0518`, or Humans Vs Nations behavior for `0519`; feature acceptance was not run by this release task. See [[tasks/humans-vs-nations-live-check]] for the subsequent `0519` results.
- `0523` uses profile `0.0.167-profile.2`. Release health does not confirm metric arrival, release attribution, or healthy collection. Establish readiness before the seven full UTC days of observation. `0497` still waits on `0523`.

## Related
- [[decisions/sprint-9]]
- [[decisions/sprint-10]]
- [[tasks/feedback-message-player-yandex-id]] — `0509`, included in the game release
- [[tasks/disable-humans-vs-nations-public]] — `0515`, included in the game release
- [[tasks/profile-privacy-grant-telemetry]] — `0522`, included in the profile release
- [[tasks/profile-privacy-grant-metrics-verification]] — `0523`, profile release handoff
