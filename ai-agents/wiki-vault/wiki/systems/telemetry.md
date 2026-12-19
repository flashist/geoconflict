# Telemetry System (OTEL / Uptrace)

**Layer**: server
**Key files**: `src/server/Logger.ts`, `src/server/WorkerMetrics.ts`, `src/server/OtelTracing.ts`, `src/server/GameServer.ts`, `src/server/PrivilegeRefresher.ts`, `src/server/Archive.ts`, `src/client/LocalServer.ts`, `src/client/OtelBrowserInit.ts`, `webpack.config.js`, `build.sh`, `Dockerfile`, `scripts/upload-sourcemaps.js`

## Summary

OpenTelemetry-based server observability. Production server emits logs, metrics, and traces to the Uptrace instance hosted on the dedicated telemetry VPS. The dev server sends nothing to Uptrace — all Uptrace data is production only.

**Uptrace is for:** lag spikes, server errors, resource usage, per-worker correlation.
**Uptrace is NOT for:** player behaviour, funnels, A/B tests, tutorial completion — use GameAnalytics for those (see [[systems/analytics]]).

Sources: `ai-agents/knowledge-base/uptrace-knowledge-base.md`, `ai-agents/knowledge-base/telemetry-recovery-hardening-2026-05-07.md`, `ai-agents/knowledge-base/telemetry-error-priorities-2026-05-07.md`, `ai-agents/knowledge-base/telemetry-retention-review-2026-05-07.md`, `ai-agents/knowledge-base/telemetry-clickhouse-system-log-retention-2026-05-08.md`, `ai-agents/knowledge-base/telemetry-clickhouse-file-log-hardening-2026-05-10.md`, `ai-agents/knowledge-base/plan-fix-archive-endpoint.md`, `ai-agents/knowledge-base/report-archive-endpoint-task-split-2026-06-01.md`, `ai-agents/knowledge-base/telemetry-server-incident-history-2026-06-03.md`, `ai-agents/knowledge-base/monitoring-alert-bot-findings-2026-06-04.md`, `ai-agents/knowledge-base/lobby-map-fetch-investigation-2026-06-03.md`, `ai-agents/tasks/done/0164-enable-client-source-maps/brief.md`

## Architecture

### Logs
- Winston JSON logger (`src/server/Logger.ts`) with `OpenTelemetryTransportV3`
- Active when `OTEL_EXPORTER_OTLP_ENDPOINT` env var is set (prod only)
- All `console.warn()` from anywhere in the process is forwarded to Winston via global interception
- Every log entry carries: `service: "openfront"`, `environment`, `severity`, `timestamp`
- Stack traces embedded directly in message body via `formatError()`. The original reason given was that the Winston OTEL transport drops extra args; **that was narrowed by measurement on 2026-08-27** — a single meta object does survive as log attributes, and only `null`-valued attributes are dropped. Embedding details in the message string remains the safe habit (it is what makes a dropped `null` still readable), but it is no longer true that structured fields are lost. See Gotchas below and [[tasks/worker-crash-recovery-and-quorum-gate]].

### System Metrics (`WorkerMetrics.ts`)
Exported every **15 seconds** via `PeriodicExportingMetricReader`. All metrics carry `worker.id`.

| Metric | Type | Description |
|---|---|---|
| `geoconflict.server.games.total` | Gauge | All games (lobby + started) on this worker |
| `geoconflict.server.games.started` | Gauge | Games actively processing turns |
| `geoconflict.server.clients.connected` | Gauge | WebSocket clients on this worker |
| `geoconflict.server.cpu.usage` | Gauge (0.0–1.0) | CPU utilization ratio (×100 for %) |
| `geoconflict.server.memory.heap.used` | Gauge (bytes) | V8 heap in use |
| `geoconflict.server.memory.heap.total` | Gauge (bytes) | V8 heap total allocated |
| `geoconflict.server.memory.rss` | Gauge (bytes) | Resident set size |
| `geoconflict.server.eventloop.lag` | Gauge (ms) | Event loop lag mean |
| `geoconflict.server.network.bytes_sent` | Counter (bytes) | Cumulative WebSocket bytes sent |
| `geoconflict.server.network.bytes_recv` | Counter (bytes) | Cumulative WebSocket bytes received |
| `geoconflict.server.match.identity` | Counter | 🆕 2026-10-07 (task `0332`, ADR-124; committed `077c9e3`, **not deployed**). Players in started matches 📌 *2026-10-08 lint: deployed since — profile side in `0.0.156-profile.4`, game side in game `0.0.157`, both 2026-10-08 (`0396` worklog); live read still owed — `0405`.* by identity state at match start, label `state` = `guest` / `unresolved` / `verified` / `unverified`; counted once per match **per player** at `start()`; late joiners not counted |

**Profile-server counter, same task** (`src/profile-server/Telemetry.ts`, service `geoconflict-profile`):
`geoconflict.profile.resolve.vouch`, label `outcome` = `verified` / `absent` / `invalid` / `expired` /
`unverified_session` / `other_player` / `other_platform` / `no_secret`. ⚠️ Counted **per resolve, not per player** — one
player can be resolved several times a match (join, late token, credit time, reconnect); the per-player figure is
`geoconflict.server.match.identity`. Both are read after the `0332` deploy by verify task `0405`; they gate nothing
(ADR-124 Decision 8). Source: `ai-agents/knowledge-base/uptrace-knowledge-base.md` (2026-10-07 rows).
See [[decisions/adr-124-join-token]] and [[tasks/join-token-identity-vouch]].

### Slow Turn Spans (`OtelTracing.ts` + `GameServer.ts`)
Emitted only when a turn exceeds `SLOW_TURN_THRESHOLD_MS` (100ms). Zero overhead on normal turns.

Root span: `server.turn.process`
Attributes: `game.id`, `turn.number`, `intents.count`, `clients.active`, `message.size_bytes`, `turn.duration_ms`

Child spans:
- `turn.assembly` — build Turn object, push to history, reset intents array
- `synchronization` — `handleSynchronization()` + `checkDisconnectedStatus()`
- `turn.broadcast` — `JSON.stringify()` + `ws.send()` to all clients

## Key Investigation Workflows

### Lag spike
1. Uptrace → Tracing → search `server.turn.process`
2. Filter by time range → open slow span → identify which child dominated:
   - `turn.broadcast` slow + high clients → serialization / WebSocket backpressure
   - All spans slow + `eventloop.lag` spike → GC pause (check heap growth)
   - All spans slow + high CPU → worker overload (check `games.started` per worker)
   - Every 10th turn `synchronization` slow → hash comparison at high player count

### Error investigation
1. Uptrace → Logs → severity `error` → search by message text or `gameID`
2. Full stack trace is in the message body

### Client Source-Map Symbolication

> # 🔴 CORRECTED 2026-09-14 — CLIENT STACK TRACES ARE NOT SYMBOLICATED, AND NEVER HAVE BEEN
>
> **The deployed Uptrace 2.0.2 has NO source-map upload endpoint.** Every upload this pipeline has ever
> sent was answered **`405 Method Not Allowed`** — byte-identical to the answer for a path that does not
> exist, while a route 2.0.2 *does* register returns a real `400` through the same nginx. ⇒ **the 405 is
> Uptrace's own router.** There is no listing route either.
>
> ⇒ **The upload was REMOVED** (task [[tasks/client-source-map-upload-verification]], `0260`), along with
> its `UPTRACE_SOURCEMAP_DSN` / `PUBLIC_ORIGIN` inputs. **Revisit is task `0264`**, on the Backlog board.
>
> ⛔ **What did NOT change:** maps are still generated as `hidden-source-map`, still **deleted from the
> image**, and the master still **404s `.map` requests as defence in depth**. ⚠️ **And read the
> best-effort note below as the reason this went unnoticed for months, not as live behaviour** — a green
> build was never evidence the upload ran.
>
> **The description below is kept as the record of what was believed and built.**

Production client builds use `hidden-source-map` in `webpack.config.js`, so `.js.map` files are emitted without browser-facing source-map comments. During the Docker build, `scripts/upload-sourcemaps.js` uploads those maps to Uptrace using an optional BuildKit secret from `UPTRACE_SOURCEMAP_DSN`; `build.sh` also passes `PUBLIC_ORIGIN` so the uploaded `minified_url` matches browser stack-trace URLs. The Dockerfile then removes `static/js/*.map` before the runtime image is assembled, and `src/server/Master.ts` 404s `.map` requests as defense in depth.

Uptrace resolution depends on key alignment:

- `service_name` in uploads is hardcoded to `geoconflict-client`.
- `service_version` is `GIT_COMMIT`, matching `ATTR_SERVICE_VERSION` in `src/client/OtelBrowserInit.ts`.
- Browser telemetry explicitly sets `telemetry.sdk.language = "webjs"` because Uptrace only symbolicates browser JavaScript resources tagged that way.
- Upload is best-effort: missing DSN, missing `PUBLIC_ORIGIN`, or upload failures do not block deploys, but those builds' client traces will not resolve.

See [[tasks/s4c-enable-client-source-maps]].

### Match lookup by game ID
1. Uptrace → Logs → search `gameID` string → shows join/start/end/archive events
2. Uptrace → Tracing → filter `game.id = <gameID>` → shows any slow turns for that match

## Current Error Priorities (2026-05-07)

A 1-hour Uptrace review on 2026-05-07 (14:57-15:57 Moscow time) found the most actionable production error families:

| Priority | Error family | Approx. rate | Severity | Likely fix difficulty | Primary paths |
|---|---:|---:|---|---|---|
| 1 | Cosmetics fetch/config failures | 138.6/min | Medium-high | Low-medium | `src/client/Cosmetics.ts`, `src/server/PrivilegeRefresher.ts` |
| 2 | Singleplayer/local hash crash | 31.0/min | High | Low-medium | `src/client/LocalServer.ts` |
| 3 | Archive endpoint/body-limit failures | 26.6/min | Medium-high | Low for noise cleanup; medium-large for future S3 archival | `src/server/Archive.ts`, `src/server/Worker.ts`, `src/client/LocalServer.ts` |
| 4 | Public lobby/map fetch failures | 9.3/min | Medium | Medium | `src/client/PublicLobby.ts`, `src/core/game/TerrainMapLoader.ts` |
| 5 | Minified client null-id/null-object errors | 1.8/min | Medium | Medium-high | Needs source maps/context |
| 6 | Mobile memory/WebGL rendering failures | 0.4/min | Medium-high for affected users | High | `src/client/graphics/**` |

> 📌 **2026-10-04 — item 5 resolved at its origin (task `0032`, closed agent-closed — not owner-verified).** Its
> clusters B–E were a shared terrain-map cache and a null `myPlayer` in the leaderboard; zero spans for them on
> `0.0.154`–`0.0.156` over ~7 days (re-check run read-only by `fkit-lead`, not owner-verified). Left: a one-client
> Lit burst, a 10-span `.split` group, and the alliance-request `.id` group (backlog `0261`). The same re-check
> confirmed in live data that **`service_version` holds the short commit SHA** (as stated above), and saw three
> large error groups **no task owns**: `reading 'M_ID'` (≈ 8.7 k spans on `0.0.155`), `reading 'addChild'`,
> `reading 'bindFramebuffer'`. See [[tasks/client-null-id-errors]].

Recommended order: fix cosmetics serving and `PrivilegeRefresher` failure handling first to remove the largest telemetry noise source; guard `LocalServer` hash assignment next because it is a direct client crash; then reduce archive noise by disabling or quieting the dead archive path. The archive cleanup is implemented through `archiveEnabled() === false`; after deploy, Uptrace should be checked to confirm the three archive error groups drop. Real S3-backed archival waits for citizenship because match history has no live consumer yet.

## Retention Control

> # 🔴 CORRECTED 2026-09-14 — THE CONFIGURED VALUES ARE INERT. EVERYTHING IS DELETED AT ~14 DAYS.
>
> **Retention *is* running every day — at a fixed ~14 days for every data class**, not the 7 d
> (spans/logs/events) / 90 d (metrics) the repo writes. **Uptrace 2.0.2 without a licence ignores the
> project TTL fields in PostgreSQL.** ⇒ 🚨 **the mechanism described below is INERT AS WRITTEN, and the
> promised 90-day metrics are being deleted at ~14 days.**
>
> ⚠️ **Evidence classes, kept apart: the MECHANISM is measured; the vendor LICENCE GATE is inferred.**
>
> Three things the measurement settled, all of which a reader would otherwise guess wrong:
> - **The daily `retention check` cron is NOT what deletes data.** Deletion is an explicit
>   `ALTER TABLE … DROP PARTITION` issued by **Uptrace's own in-process worker at 00:00 UTC**, on a precise
>   14-day horizon. The repo's 01:15 UTC cron is beside the point.
> - **The telemetry tables carry NO table-level TTL at all**, so *"lazy part expiry"* is not the
>   explanation — **refuted, not merely unlikely**.
> - **The project TTL row is intact and in the right unit** (7 / 7 / 7 / 90, nanoseconds — not the
>   micro-second unit bug warned about elsewhere). **It is read and ignored.**
>
> **Owner ruling 2026-09-14: the ~14 days is ACCEPTED for now**, no box or repo change under that task;
> follow-up `0263` asks whether it is a hard edition cap or configurable. ⚠️ **Until `0263` answers, the
> repo still claims 7 d and 90 d in a place a reader will believe** — a known, accepted, **unfiled** gap.
> Full evidence: [[tasks/uptrace-retention-not-applied]] (`0259`).

Uptrace `2.0.2` must keep the `ch_cluster`-based config shape generated by `setup-telemetry.sh`; the old top-level `ch:` retention block can crash startup. Retention is controlled through project-level PostgreSQL TTL fields instead: `spans_ttl`, `logs_ttl`, `events_ttl`, and `metrics_ttl`.

`UPTRACE_RETENTION_DAYS` defaults to 7 for spans, logs, and events. `UPTRACE_METRICS_RETENTION_DAYS` defaults to 90 because metrics are comparatively small and useful for performance trend analysis. `setup-telemetry.sh` writes both values to the `geoconflict` project as nanoseconds, runs `uptrace retention check` once, and installs a daily cron entry that reruns the retention check. A live review on 2026-05-07 found the Uptrace 2.x default project TTL was 28 days for all four data classes, which is too high for high-volume trace/log/event data on the 59 GB telemetry VPS at the previously observed 3-4 GB/day ingest rate.

`build-deploy-telemetry.sh` must require real `UPTRACE_PROJECT_TOKEN`, `UPTRACE_SECRET_KEY`, and `UPTRACE_ADMIN_PASSWORD` values before uploading to the VPS. Dry-run config validation uses separate placeholder variables and must never mutate the real deploy environment.

## ClickHouse System, File Log, and Memory Guardrails

On 2026-05-08, the live telemetry VPS disk increase was traced to ClickHouse internal system logs rather than Uptrace telemetry data. The `uptrace_clickhouse_data` Docker volume was about 44 GB while active Uptrace application tables were under 1 GB. The largest tables were `system.trace_log` (about 30 GB) and `system.text_log` (about 7 GB).

`setup-telemetry.sh` now writes ClickHouse config files that keep internal log tables short-lived, lower `text_log` to warning level, and disable default query/memory profiler sampling so `system.trace_log` does not grow rapidly on the small VPS. During setup it also discovers existing ClickHouse system log tables, applies TTLs to them, and truncates those diagnostic tables by default. Discovery includes numeric suffix tables such as `system.trace_log_0` and `system.text_log_0`, which ClickHouse can leave behind when system log table definitions change. This cleanup must only target ClickHouse `system.*_log` tables; never truncate `uptrace.*` tables and never delete the ClickHouse Docker volume.

On 2026-05-10, a follow-up check found the system-table retention fix was working (`uptrace_clickhouse_data` stayed around 500 MB), but ClickHouse filesystem logs under `/var/log/clickhouse-server` grew to about 933 MB from repeated `MEMORY_LIMIT_EXCEEDED` background-merge stack traces. This was container writable-layer growth, not telemetry table growth.

`setup-telemetry.sh` now also writes `clickhouse-logger.xml`, caps filesystem log rotation, truncates existing ClickHouse file logs on setup/redeploy by default, and writes `clickhouse-memory.xml` so ClickHouse applies the memory headroom setting through server config. The setup recreates ClickHouse/Uptrace/otelcol during redeploy because ClickHouse and Uptrace read mounted config at process startup. `build-deploy-telemetry.sh` propagates these settings to remote redeploys and clean setups.

On 2026-06-03/04, telemetry went down again but the root cause was memory exhaustion, not disk. The VPS was still only about 18% full, but it had roughly 3.8 GB RAM and no swap. Kernel logs after a hard reboot showed 19 OOM-kill events, all killing ClickHouse. The largest table was `system.metric_log` at about 478 MiB while real `uptrace.*` data remained tiny. The durable fix stayed inside the repo-managed telemetry scripts: add a 4 GB swapfile, disable `system.metric_log` and `system.asynchronous_metric_log`, truncate the existing diagnostic table data, and lower ClickHouse's memory ratio to `0.6`.

Current ClickHouse log, memory, and swap settings:

| Variable | Default | Purpose |
|---|---:|---|
| `TELEMETRY_SWAP_SIZE_GB` | 4 | Creates and persists `/swapfile` on the telemetry VPS so the low-RAM host has a cushion instead of hard OOM behavior |
| `CLICKHOUSE_SYSTEM_LOG_RETENTION_DAYS` | 1 | Retention for high-volume internal logs such as `trace_log`, `text_log`, `metric_log`, and `processors_profile_log` |
| `CLICKHOUSE_QUERY_LOG_RETENTION_DAYS` | 3 | Retention for query/part diagnostic logs |
| `CLICKHOUSE_TRUNCATE_SYSTEM_LOGS` | 1 | Clears existing ClickHouse system log tables during setup to recover disk space |
| `CLICKHOUSE_TRUNCATE_FILE_LOGS` | 1 | Clears existing `/var/log/clickhouse-server` file logs during setup/redeploy |
| `CLICKHOUSE_DISABLE_METRIC_LOG` | 1 | Removes ClickHouse `system.metric_log` and `system.asynchronous_metric_log` on the small VPS |
| `CLICKHOUSE_FILE_LOG_LEVEL` | `warning` | Suppresses debug/trace filesystem log spam |
| `CLICKHOUSE_FILE_LOG_SIZE` | `50M` | Rotates each ClickHouse filesystem log at a bounded size |
| `CLICKHOUSE_FILE_LOG_COUNT` | 2 | Keeps a small number of rotated ClickHouse filesystem logs |
| `CLICKHOUSE_MAX_SERVER_MEMORY_USAGE_RATIO` | `0.6` | Written to ClickHouse `max_server_memory_usage_to_ram_ratio`; keeps ClickHouse below the low-RAM host's danger zone now that swap and metric-log disablement are in place |

## Monitoring and Alerting Gap

> # ✅ PARTLY CLOSED 2026-09-17/18 — ALERTS NOW REACH A HUMAN. THE GAP IS NARROWER, NOT GONE.
>
> **The delivery half is built and proven.** Uptrace cannot post into a Telegram forum topic, so alerts go
> through a **relay on the profile/admin box** ([[decisions/adr-114-admin-server-alert-relay]], task
> [[tasks/uptrace-alert-delivery-to-telegram]]). A real metric alert has **fired, reached the owner's
> Alerts topic, cleared itself, and produced a ✅ recovery message** — owner-watched. An **hourly liveness
> probe** ([[tasks/alert-path-liveness-probe]]) now guards the channel's worst failure mode and has itself
> been drilled to a real page. **Mechanics, traps and operator procedures: [[systems/alert-delivery]].**
>
> ⛔ **Four things this does NOT close, and each is exactly what a reader will assume it does:**
> - **Only ONE alert rule exists** (`profile · DB pool saturated`). **A proven pipeline with almost
>   nothing feeding it.** A1 **cannot even be built** until the first real player is created.
> - 🚨 **Nothing here watches the GAME box**, and **a fully-down admin box emits no metrics, so no rule
>   fires — wherever the relay lives.** Those two belong to the daily dead-man's-switch ping and to
>   `0033`'s **external heartbeat, which is still not built** — i.e. **the external layer this section
>   recommends is STILL MISSING.**
> - **Sustained delivery is unproven and cannot be proven from inside** — an alert about the alert path
>   travels the alert path. The only non-circular proof is `0283`'s daily beat. ✅ **UPDATED 2026-09-19 —
>   that beat is BUILT, DEPLOYED AND OBSERVED DELIVERING** ([[tasks/name-change-daily-digest]]);
>   ~~unbuilt~~ 📌 **struck, true when written.** ⛔ **It proves TELEGRAM delivery from the admin box and
>   NOTHING about this alert channel** — it never touches the monitoring stack, never crosses the
>   allowlist and never leaves from this box's egress address.
> - 🚨 **A `401`/`403`/`404` reply PERMANENTLY DISABLES the notification channel**, silently. The nginx
>   allowlist answers 403 on a source-IP miss, so **one address change kills alerting for good**.
>   Owner-accepted; the probe catches the **cause** within ~24 h, **not an already-disabled state**
>   (filed as `0285` — built 2026-09-28 as check 13, owner drill still owed: [[tasks/uptrace-channel-state-check]]).
>
> ✅ **The section's own Telegram recommendation was VINDICATED and is now fact**: delivery does reuse the
> existing helper and `TELEGRAM_PROXY_URL`. ⚠️ **But that helper LOSES MESSAGES SILENTLY on a stale pooled
> connection** — reproduced in production 2026-09-17 by restarting the proxy. `0277` fixed it for all
> three consumers, and ⛔ **the player-feedback half is fixed in the tree and UNSHIPPED** until a game
> deploy.
>
> ⚠️ **On-box TLS-expiry checking, listed below as a recommendation, was still missing when it mattered:**
> the telemetry certificate **expired 2026-09-04 and nobody learned of it for ten days** —
> [[tasks/telemetry-cert-expired-renewal-cron]].

The telemetry VPS outage was only discovered 2-3 weeks after it froze. The only existing monitor was an on-box disk-warning cron that appends to a local log file, which cannot alert when the monitored box is unreachable. A future monitoring task should use two independent layers:

- External heartbeat or uptime check from outside the telemetry stack, alerting when the Uptrace dashboard (the public HTTPS entry point on the telemetry VPS) times out or heartbeat pings stop.
- On-box metric checks for disk, RAM, swap presence/usage, OOM-kill events, Docker container health, ClickHouse diagnostic table size, systemd/nginx/docker status, TLS expiry, and sustained CPU load.

Telegram delivery should reuse the existing game-server Telegram send path in `src/server/Master.ts` and its `TELEGRAM_PROXY_URL` support. Russian VPSes cannot assume direct `api.telegram.org` access, so a telemetry-hosted monitor must either use the same proxy or relay through infrastructure that can send Telegram messages.

Recommended UX: daily low-noise digest, urgent threshold alerts, recovery notices, and state-change deduplication so a single outage does not spam repeated identical messages.

## Lobby and Map Fetch Investigation

The Sprint 4c lobby/map investigation found that public-lobby `Failed to fetch` / Safari `Load failed` groups were mostly client-side network aborts amplified by logging: `/api/public_lobbies` polled every second and double-logged each outage as `console.error`, while map-menu thumbnail loading fanned one network blip into many manifest fetch failures. `console.error` is captured into Uptrace as ERROR by `src/client/OtelBrowserInit.ts`, but `console.warn` is not captured unless explicitly emitted through OTEL helper code.

The actionable server-side gap was map manifests: `nginx.conf` cached and served stale `.bin`, images, `.js`, `.css`, and `.html`, but `/maps/*.json` manifests fell through to the default backend proxy. A transient backend 503 therefore reached players directly, even though the static manifest asset was present. The fix adds a `/maps/*.json` cache/stale rule, adds map fetch retry/backoff and better URL/status context, and downgrades recoverable lobby/menu fetch aborts to warnings. See [[tasks/s4c-investigate-lobby-map-fetch]].

### Cosmetic catalogue health (0008, 2026-12-19 MSK)

Each worker locally logs `No valid cosmetics catalogue; using default appearance` at the 15 s grace expiry and subsequent failed regular refreshes without a valid checker. Failure reasons are deduplicated and first successful load after failure logs `Privilege checker recovered after cosmetics fetch failure`. Last-good catalogue data remains available on refresh failure. Source: `ai-agents/knowledge-base/decisions/adr-102-privilege-refresher-fails-open.md` — `Per-worker signal and recovery`, `src/server/PrivilegeRefresher.ts` — `warnIfUnavailable` and `recordFailure`. See [[tasks/privilege-refresher-fail-closed-migration]]. Remote telemetry delivery, actual worker processes and monitor configuration remain unverified; independent 0527 observation scope retained.

## Gotchas / Known Issues

- `BasicTracerProvider` v2 has no `.register()` — use `trace.setGlobalTracerProvider(provider)` instead
- **Winston OTEL transport: a single meta object survives; a `null`-valued attribute does not.** Corrected 2026-08-27 from an earlier, broader claim that the transport "silently drops extra arguments". **Measured** during task `0056`'s verification 4a — worker deaths observed in Uptrace in the dev environment, 2026-08-27: fields passed as a **single object** (`workerIndex`, `clusterId`, `pid`, `signal`, `restartsInWindow`, `windowMs`, `missingWorkerIndices`, `readyCount`, `numWorkers`, `quorum`) **all arrived as log attributes**. The one exception observed: **an attribute whose value is `null` is dropped from the attribute set** — `code: null` on a signal death was absent, while the message text still carried it. This is why the belt-and-braces habit of also embedding key values in the message string is worth keeping. **Not covered by that observation:** the multi-argument form (extras landing under `Symbol(splat)`) was never exercised in the run — the claim that it drops them is a code reading, not an observation. See [[tasks/worker-crash-recovery-and-quorum-gate]].
- Uptrace free-text search did not match the `0056` worker-death log lines; **attribute filters did**. If a line you know was emitted cannot be found, try filtering on an attribute before concluding it never arrived.
- `OTEL_EXPORTER_OTLP_ENDPOINT` absent in dev → no telemetry data for dev environments
- ~~Client source maps resolve only when `UPTRACE_SOURCEMAP_DSN`, `PUBLIC_ORIGIN`, `GIT_COMMIT`, uploaded `service_name`, uploaded `service_version`, and client OTEL resource attributes line up. A successful build with missing upload configuration still deploys, but minified client stacks stay unresolved.~~ 📌 *2026-10-08 lint: struck — client source maps never resolve: the deployed Uptrace 2.0.2 has no upload endpoint, and `0260` removed the upload (`scripts/upload-sourcemaps.js` no longer exists). See the source-map section above.*
- `setup-telemetry.sh` must not generate top-level `ch:` config for Uptrace `2.0.2`; that config shape crashes Uptrace on startup and can surface externally as nginx `502 Bad Gateway`
- Do not rely on Uptrace 2.x default retention. On 2026-05-07 the live project default was 28 days; repo-managed setup should keep `UPTRACE_RETENTION_DAYS=7` for spans/logs/events unless the VPS disk size or ingest volume changes, and keep `UPTRACE_METRICS_RETENTION_DAYS=90` for longer performance trends.
- Uptrace project TTL fields are nanoseconds. Dividing by `86400000000000.0` should show `7.000...` for a 7-day TTL; `0.007` means the script used microseconds and is wrong.
- If `/var/lib/docker/volumes/uptrace_clickhouse_data` grows while active `uptrace.*` tables are small, check ClickHouse `system.*_log` tables first. `system.trace_log`, `system.text_log`, and suffixed variants such as `system.trace_log_0` can dominate disk if query profiling and verbose text logging are left at defaults.
- If `docker system df -v` shows ClickHouse container writable-layer growth while the `uptrace_clickhouse_data` volume is small, check `/var/log/clickhouse-server` inside the container. Repeated ClickHouse errors can create large filesystem logs even when telemetry tables are healthy.
- If the telemetry host is unreachable over HTTPS, SSH, ping, and the provider console, suspect a host-level wedge such as OOM/thrashing rather than an nginx-only 502. After reboot, check previous-boot kernel logs for OOM kills before assuming disk exhaustion.
- Disk-only monitoring is insufficient. The June 2026 outage had healthy disk usage; memory, swap, OOM-kill events, container health, and external reachability must be first-class alert signals.
- `uptrace retention check` can fail from ClickHouse memory exhaustion even when project TTL fields are correct. The warning `ch.max_execution_time can't be empty` means the Uptrace `ch_cluster` replica config is missing `max_execution_time`, but that warning is separate from the memory failure.
- Local ClickHouse filesystem tar backups are disabled because they can fill the 59 GB telemetry VPS disk. Preserve the `uptrace_clickhouse_data` Docker volume; do not use `docker compose down --volumes`, `docker volume prune`, or manual volume deletion as a recovery step.
- Weekly PostgreSQL backups remain enabled and are pruned after 14 days, preserving two weekly metadata restore points while keeping local backup storage conservative on the 59 GB telemetry VPS. The disk warning cron only writes to `/var/log/disk-warnings.log`; it is not an active notification.
- The cosmetics, `LocalServer` hash, and archive rates in "Current Error Priorities (2026-05-07)" are a historical baseline; their Sprint 4c fixes have shipped. Re-query current Uptrace data before choosing new cleanup work.
- Sprint 4c turns the current error-priority list into a short stabilization sprint before the May 15, 2026 travel pause.
- Archive failures should not be fixed by adding local disk storage. The accepted split is to clear telemetry noise now by no-oping archive writes through `archiveEnabled()`, then defer S3-backed citizen archival until the player profile and citizenship track exists; see [[decisions/archive-archival-strategy]].

## Related

- [[tasks/uptrace-channel-state-check]] — task `0285`: the probe reads the monitoring stack's own `notif_channels.status`, read-only
- [[systems/game-overview]] — overall project context
- [[systems/project-operations]] — environment and operational boundaries for production-only observability
- [[systems/configuration]] — OTEL endpoint/auth and environment config gates
- [[decisions/sprint-3]] — sprint where OTEL metrics and slow-turn spans were implemented (5d-A/B)
- [[decisions/sprint-4c]] — production stabilization sprint based on the current Uptrace error priorities
- [[decisions/sprint-backlog]] — no-sprint queue that holds the monitoring alert bot phases
- [[decisions/archive-archival-strategy]] — archive noise cleanup and deferred S3 archival decision
- [[decisions/vps-credential-leak-response]] — incident response that also repaired telemetry setup drift
- [[systems/analytics]] — player behaviour tracking (GameAnalytics), complementary
- [[systems/server-performance]] — performance investigation using these spans
- [[systems/match-logging]] — what is and isn't logged per match
- [[tasks/cosmetics-serving]] — Sprint 4c fix for the highest-rate cosmetics error family
- [[tasks/local-server-hash-guard]] — Sprint 4c guard for the singleplayer/local hash crash family
- [[tasks/archive-endpoint-failures]] — Sprint 4c archive telemetry noise cleanup
- [[tasks/s4c-enable-client-source-maps]] — Sprint 4c source-map upload pipeline for client error symbolication
- [[tasks/s4c-investigate-lobby-map-fetch]] — Sprint 4c investigation and fix for public lobby and map manifest fetch errors
- [[systems/architecture-overview]] — telemetry wiring and its master-process blind spot
- [[decisions/adr-104-archiving-disabled]] — the archive switch that removed the loudest error family
- [[decisions/adr-107-turn-interval-1-5x]] — why the slow-turn threshold no longer matches the turn interval
- [[tasks/worker-crash-recovery-and-quorum-gate]] — task `0056`, which measured what the winston OTEL transport actually delivers as attributes
- [[decisions/incident-2026-08-22-public-lobbies-outage]] — the outage whose 150 MB shared log budget nearly cost the investigation window, and the track that produced the corrected transport claim
- [[decisions/sprint-4]] — the sprint carrying that outage track
- [[tasks/prod-api-env-https-apex]] — task `0063`, whose last deploy pending was discharged here: **OTEL normalizes the dot in `openfront.host` to an underscore, so the Uptrace attribute to group on is `openfront_host`**
- [[tasks/container-log-retention]] — task `0060`: container-log retention now lives in `update.sh`, and shipping logs off-box through the existing otel-collector was **explicitly left out of scope** — the pieces exist, the work does not
- [[systems/alert-delivery]] — 🆕 how an alert actually reaches a human: the relay, the topics, the 403 channel-disable trap, the liveness probe and the alert rules A1–A6
- [[decisions/adr-114-admin-server-alert-relay]] — the ADR placing that relay on the admin box rather than here or on the game box
- [[tasks/uptrace-alert-delivery-to-telegram]] — task `0277`, which made delivery possible at all
- [[tasks/alert-path-liveness-probe]] — task `0284`, the guard on the silent-permanent channel disable
- [[tasks/name-change-daily-digest]] — task `0283`, the only non-circular proof that **Telegram** delivery is alive. ⛔ **It deliberately touches nothing in this stack**, so it proves nothing about alert delivery — deployed and observed delivering 2026-09-19
- [[tasks/telemetry-cert-expired-renewal-cron]] — task `0257`: the certificate expired 2026-09-04, ten days of dark client telemetry, and a renewal cron that could never succeed
- [[tasks/uptrace-retention-not-applied]] — task `0259`: the configured 7 d / 90 d are inert; everything is dropped at ~14 d
- [[tasks/client-source-map-upload-verification]] — task `0260`: Uptrace 2.0.2 has no upload endpoint, so the symbolication pipeline never worked and was removed
- [[tasks/profile-identity-s5-monitoring-and-creation-switch]] — task `0274`: the nine `geoconflict_profile_*` series exported into this stack, the `profile · overview` dashboard, and 🚨 **the fact that `setup-telemetry.sh` seeds NO dashboard, monitor or notification channel — a rebuild of this box deletes all of it and nothing in the repo recreates it**
- [[systems/weekend-deploy-window]] — this box is deployed **first** in that window (**W2**), deliberately: it is where the deploy-hang defect was observed and the box with no dependent task riding it. ⚠️ It also records the accepted cost of the `0219` split — **the TLS-certificate fuse stays UNWATCHED**, on dates reported and never verified
- [[decisions/adr-117-server-deploy-version-names]] — ADR-117 (2026-09-30): `0356` will version telemetry deploys as `<base>-telemetry.<N>`; `0357` will replace the game server's hard-coded `service.version` `"1.0.0"`
- [[tasks/telemetry-deploy-version-tags]] — task `0356` (done 2026-10-01, agent-closed, **not deployed**) 📌 *2026-10-08 lint: deployed since — telemetry `0.0.155-telemetry.1`, 2026-10-03, verified by `0363`.*: telemetry deploys are named `<base>-telemetry.<N>`, refuse on uncommitted shipped files, write a `deployed-version` marker on the box and a local deploy record, and git-tag after success. The Uptrace UI does **not** show this version
- [[tasks/telemetry-deploy-version-tags-production-check]] — task `0363` (closed 2026-10-03): the first tagged telemetry deploy, `0.0.155-telemetry.1` at `204f931` — tag, box marker and local record agree; the Uptrace UI loads with post-deploy data
- [[tasks/client-null-id-errors]] — task `0032` (closed 2026-10-04): item 5 of the 2026-05-07 priority table, fixed at the origin; its re-check proved client ingest live with data and that `service_version` holds the commit SHA
- [[decisions/adr-120-third-party-images-digest-pinned]] — ADR-120 (proposed, 2026-10-04): all five outside images on this box are to be pinned by digest (`0386`/`0387`)
- [[decisions/adr-124-join-token]] — ADR-124 (2026-10-07): the two identity counters (`geoconflict.server.match.identity`, `geoconflict.profile.resolve.vouch`)
- [[tasks/join-token-identity-vouch]] — task `0332`, which added them (committed, not deployed) 📌 *2026-10-08 lint: deployed since — profile side in `0.0.156-profile.4`, game side in game `0.0.157`, both 2026-10-08 (`0396` worklog); live read still owed — `0405`.*
