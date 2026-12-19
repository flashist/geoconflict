# Match Logging

**Layer**: server
**Key files**: `src/server/GameServer.ts`, `src/server/Archive.ts`, `src/server/Logger.ts`, `src/server/Master.ts`

> **2026-12-19 MSK — 0009 findings §2.3:** normal archive reads and writes are gated in the inspected source. 0454 added the `archiveEnabled()` guard to the private-lobby path, deployed in 0.0.165; 0461 (20 October 2026) confirmed RU/EN not-found messages and no archive/commit request in own-site Network. Yandex iframe Network was not directly visible. The September ungated-read and October pre-deploy notes are historical. Current all-worker/browser traffic and absolute zero are UNKNOWN; 0030 remains independent S3/citizen archival. Source: `ai-agents/knowledge-base/reports/2026-12-19-0009-upstream-api-and-pattern-entitlements-findings.md` — `Archive` (§2.3); [[tasks/upstream-api-and-pattern-entitlements]].

## Summary

What is recorded per match, where it goes, and what cannot be retrieved. Investigated 2026-04-07.

Source: `ai-agents/knowledge-base/server-match-logging-state.md`

## Architecture

### Match ID
8-character Base57 string generated in `Master.ts` via `generateID()` (`src/core/Util.ts`). Same ID used on client and server — passed in `GameStartInfo` → stored as `lobbyConfig.gameID`.

### Where Logs Go
- **stdout** — Winston JSON logger (`src/server/Logger.ts`), always active
- **OTEL/Uptrace** — active only when `OTEL_EXPORTER_OTLP_ENDPOINT` is set (prod only)
- **Archive endpoint** — inherited full game record POST via issuer at match end. `archiveEnabled()` is false in inspected code, gating writes and the normal private-lobby archive read (0454, verified historically by 0461; see dated update above). S3-backed citizen-gated archival is postponed; current absolute traffic is unmeasured.
- No local database or file writes

### What Is Logged (stdout/OTEL)

| Event | File:line | Data |
|---|---|---|
| Client (re)joins | `GameServer.ts:177` | `clientID, persistentID, clientIP, isRejoin` |
| Game start sent | `GameServer.ts:471` | `clientID, persistentID` |
| Game ends | `GameServer.ts:774` | `turns.length` in message; `gameID` from logger context |
| Game archived | `GameServer.ts:969` | `gameID, winner` (tuple: `["player", clientID]`, `["team", teamName]`, or `["opponent", opponentName]` for solo clientless winners) |
| Client disconnects | `GameServer.ts:370` | `clientID, persistentID` |
| Max duration exceeded | `GameServer.ts:834` | `gameID` |
| Winner vote received | `GameServer.ts:1128` | winner vote and ratio in message; `clientID` as structured field |
| Winner determined | `GameServer.ts:1141` | winner ratio in message; `winnerKey` as structured field |

### What Would Be Archived
Full `GameEndInfo`: map config, game mode, player list with stats, start/end timestamps, duration, turn count, winner. The current inherited external endpoint is not a reliable retrieval source in production.

## What Is NOT Recorded

- **Player intents/action sequence** — stored in turns and sent to archive, but NOT emitted to logs
- **Tick-by-tick game state** — not stored anywhere
- **Win condition evaluations** — only final result logged
- **Ghost player counts** — no aggregated count (only raw `mark_disconnected` intents in turns)
- **Match start timestamp in logs** — only the archive record has it

## Retrieving Match Data

Given a game ID, you can look up:
- **In Uptrace logs:** join events, game end, winner, turn count (recent matches only)
- **In archive storage:** no reliable production lookup exists until S3-backed archival is implemented

You **cannot** look up: player intent sequence, ghost player counts, intermediate game state.

For active/in-memory games: `GET /api/game/:id` (`Worker.ts:227`) — only works while game is in RAM.

## Gotchas / Known Issues

- Structured fields passed as second argument to `log.info()` (e.g. `{ clientID, persistentID }`) may not appear as attributes in Uptrace — only the message string is guaranteed. See [[systems/telemetry]].
- File-line references in the log events table were re-verified against `src/server/GameServer.ts` on 2026-06-06; the active-game lookup reference was re-verified against `src/server/Worker.ts` on 2026-06-06.
- Sprint 4c archive investigation found production `Not Found` errors because the geoconflict server does not currently expose the inherited `/game/:gameID` route used by `Archive.ts`; singleplayer archive uploads also hit body-size and browser `keepalive` limits. The accepted and implemented short-term path is to no-op archive writes through `archiveEnabled()`, then defer S3-backed citizen archival until match history has a consumer. See [[tasks/archive-endpoint-failures]] and [[decisions/archive-archival-strategy]].
- 🔴 **THE ARCHIVE READ IS STILL LIVE — "archiving is off" is true of the WRITES only (corrected 2026-09-22).** `src/client/JoinPrivateLobbyModal.ts`'s `checkArchivedGame()` issues `fetch(\`${getApiBase()}/game/${lobbyId}\`)` with **no `archiveEnabled()` guard**, taking a 404 it handles as `"not_found"`. ⚠️ **Benign: no user impact, no failure observed** — the player just sees the ordinary `private_lobby.not_found` message; ⛔ not an incident and not a user-facing bug. ⚠️ **It fires only for lobby IDs that are NOT currently active** — `checkActiveLobby()` runs first and returns for a live lobby — so a typo, a stale link or a finished game reaches it; an earlier *"fires on every entry"* framing was **over-stated**. ✅ **Destination is our own infrastructure, not a third party**, measured on the live production deployment 2026-09-22 (read-only `GET /api/env`; `apiBaseUrl` and `jwtIssuer` both classified own-infra). 🔒 **Classification only — no host, domain or URL recorded.** ⚠️ **Ceiling: one reading, one moment, two fields, prod only** — dev and preprod unmeasured, and it says nothing about identity, entitlements or matchmaking. Tracked as task **`0292`**; `0030` must repoint this same call before match history can be read back. See [[decisions/adr-104-archiving-disabled]] and [[decisions/sprint-backlog]].
  - 📌 *2026-10-14 sync — corrected, the text above kept as history:* the "benign — the 404 is handled as not-found" reading was **wrong for production**. Nothing serves `/game/<id>`, so production answered **200 with the site's HTML page** (the Master's page catch-all); `.json()` threw and a player who typed a wrong private-lobby code saw the **generic error**, not "not found" (found by task `0451`'s review, one read-only request, 2026-10-13). Task `0454` ([[tasks/private-lobby-wrong-code-not-found]]) put the read **behind `archiveEnabled()`** — no request while it is false — committed `2d2ab4a`, **not deployed** (live check `0461`). `0292` was cancelled as absorbed by `0454`.
- 140 returning users reported `null` build version (as of 2026-04-09) — likely sessions before `configureBuild()` was wired, unrelated to logging

## Related

- [[systems/game-overview]] — overall project context
- [[systems/telemetry]] — OTEL/Uptrace infrastructure this logging flows into
- [[systems/server-performance]] — performance context for `endTurn()` / turn logging
- [[tasks/solo-win-condition-fix]] — solo opponent winners can be archived as explicit opponent winners
- [[tasks/archive-endpoint-failures]] — Sprint 4c archive telemetry cleanup
- [[decisions/archive-archival-strategy]] — deferred S3-backed citizen archival decision
- [[decisions/adr-104-archiving-disabled]] — why no game records are retained today, and the client **read** its switch never covered
- [[decisions/sprint-backlog]] — where task `0292`, the ungated client archive read, is filed
- [[decisions/sprint-5]] — where `0030`, the archival task that would make match records retrievable, ~~is now scheduled~~ was scheduled (📌 2026-10-03: **postponed indefinitely**, now on the Backlog board)
- [[decisions/adr-118-archive-read-through-game-server]] — 🆕 how archived records will be read once `0030` restarts: through the game server, bucket private
- [[tasks/private-lobby-wrong-code-not-found]] — task `0454`: the client archive read gated (not deployed)
