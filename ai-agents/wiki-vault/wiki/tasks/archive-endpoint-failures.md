# Archive Endpoint Telemetry Noise

**Source**: `ai-agents/knowledge-base/plan-fix-archive-endpoint.md`, `ai-agents/knowledge-base/report-archive-endpoint-task-split-2026-06-01.md`, `ai-agents/tasks/done/0159-reduce-archive-telemetry-noise/brief.md`
**Status**: done
**Sprint/Tag**: Sprint 4c / stabilization

> **2026-12-19 MSK — 0009 findings §2.3:** normal archive reads and writes are gated in the inspected source. 0454 added the `archiveEnabled()` guard to the private-lobby path, deployed in 0.0.165; 0461 (20 October 2026) confirmed RU/EN not-found messages and no archive/commit request in own-site Network. Yandex iframe Network was not directly visible. The September ungated-read and October pre-deploy notes are historical. Current all-worker/browser traffic and absolute zero are UNKNOWN; 0030 remains independent S3/citizen archival. Source: `ai-agents/knowledge-base/reports/2026-12-19-0009-upstream-api-and-pattern-entitlements-findings.md` — `Archive` (§2.3); [[tasks/upstream-api-and-pattern-entitlements]].

## Goal

Reduce the production archive error groups without building storage yet. Match history is intended for citizen users, but citizenship is not implemented, so no live feature can consume archived records in the near term.

## Key Changes

The archive work was split on 2026-06-01, then the Sprint 4c noise-reduction half was implemented:

- `src/core/configuration/DefaultConfig.ts` now exposes a centralized `archiveEnabled()` switch, currently `false`, with a comment pointing the future re-enable to `0030-archive-s3-backed-citizen-gated` (`src/core/configuration/DefaultConfig.ts:311-314` — the comment names the task folder, **not** the pre-`0002` flat filename `s4-archive-s3-backed-citizen-gated.md` this page carried until 2026-09-02).
- `src/server/Archive.ts` returns before validating or POSTing game records when archival is disabled, so multiplayer and worker-routed singleplayer archive calls no longer hit the non-existent inherited endpoint.
- `src/client/LocalServer.ts` returns before compressing or uploading singleplayer records when archival is disabled, avoiding the browser `keepalive` body cap and downstream 413 noise.
- No S3 storage, disk storage, new archive routes, or body-limit changes were introduced.
- 🔴 **THE TWO BULLETS ABOVE ARE THE WHOLE OF WHAT THIS TASK GATED — corrected 2026-09-22.** `archiveEnabled()` has exactly **two** consumers, `src/server/Archive.ts` and `src/client/LocalServer.ts`, and both are **writes**. The **read** of the same endpoint was never put behind the switch: `src/client/JoinPrivateLobbyModal.ts`'s `checkArchivedGame()` still issues `fetch(\`${getApiBase()}/game/${lobbyId}\`)` in production, ungated. ⚠️ **Benign — no user impact, no failure observed** (the 404 is handled as `"not_found"`), and it fires **only for lobby IDs that are not currently active**. ✅ Destination measured 2026-09-22 as **our own infrastructure**, classification only. Tracked as task **`0292`**; full detail in [[decisions/adr-104-archiving-disabled]].
  - 📌 *2026-10-14 sync — corrected, the text above kept as history:* the "benign — the 404 is handled as not-found" reading was **wrong for production**. Nothing serves `/game/<id>`, so production answered **200 with the site's HTML page** (the Master's page catch-all); `.json()` threw and a player who typed a wrong private-lobby code saw the **generic error**, not "not found" (found by task `0451`'s review, one read-only request, 2026-10-13). Task `0454` ([[tasks/private-lobby-wrong-code-not-found]]) put the read **behind `archiveEnabled()`** — no request while it is false — committed `2d2ab4a`, **not deployed** (live check `0461`). `0292` was cancelled as absorbed by `0454`.
- **Out of scope now:** no S3, no disk storage, no new `Master.ts` archive routes, and no body-limit increase just to accept data the server will not store.
- **Later with citizenship:** implement S3-compatible archive read/write through `DefaultConfig.storageEndpoint()` / `storageBucket()` / `storageAccessKey()` / `storageSecretKey()`, and gate archival to citizen games only.
- Keep the code shape easy to re-enable for the later S3 implementation, and keep richer archive failure logging available for that future path.

## Outcome

The code-side cleanup is complete. The investigation found three production archive failure groups, totaling about 26.6 logs/min in the 2026-05-07 Uptrace window:

- Server archive 404s from `archive()` POSTing to `${config.jwtIssuer()}/game/:id`, which resolves to the game host and has no matching route.
- Browser-side singleplayer `Failed to fetch` errors caused by `keepalive: true` hitting the browser's roughly 64 KB body cap before the request leaves the client.
- Server-side singleplayer 413s because Express's default `express.json()` limit is enforced on the decompressed gzip body.

The earlier disk-on-master approach is rejected. It would create unbounded single-VPS disk growth, require extra route/body-limit/auth surface, and diverge from the S3-compatible storage config that already exists. The accepted path is documented in [[decisions/archive-archival-strategy]].

Production verification is still the delivery gate: after deployment, Uptrace should show the `Not Found`, `Failed to fetch`, and `PayloadTooLargeError` archive groups disappearing or dropping sharply.

## Related

- [[decisions/archive-archival-strategy]]
- [[decisions/sprint-4]]
- [[decisions/sprint-4c]]
- [[systems/telemetry]]
- [[systems/match-logging]]
- [[decisions/adr-104-archiving-disabled]] — the decision record behind this cleanup
- [[decisions/sprint-backlog]] — where task `0292`, the client archive read this task did not gate, is filed
- [[tasks/private-lobby-wrong-code-not-found]] — task `0454`: the client archive read gated; the "benign" claim corrected
