# Architecture Overview

**Layer**: shared
**Key files**: `ai-agents/knowledge-base/architecture.md`, `src/core/`, `src/client/`, `src/server/`, `src/profile-server/`

> 📌 **2026-10-26 sync (`4e9160a`):** `architecture.md`'s profile-backend line now marks epic `0213` *"✅ done, closed
> 2026-10-20 (agent-closed — not owner-verified)"* — [[tasks/profile-clean-slate-rebuild-epic]]. No other change to the
> source this run.

## Summary

The evidence-first architecture survey of the whole codebase, written by the architect on **2026-08-08** against branch `dev` at `c8a2041`. Every claim in the source is grounded in a `path:line` reference or an observed command result; where an existing document disagreed with the code, **the code won** and the disagreement was recorded rather than smoothed over. This page is the technical authority for the wiki: where an older page disagrees on a technical fact, this one wins.

The survey is deliberately broad rather than deep — it is an initiation pass, not an exhaustive reference.

Source: `ai-agents/knowledge-base/architecture.md`

## Architecture

### Four tiers, one TypeScript ESM repo

| Tier | Role | TS LOC |
|---|---|---|
| `src/client/` | Lit web components + **Canvas 2D** rendering | 34,365 |
| `src/core/` | shared deterministic game logic — the contract between tiers | 20,915 |
| `src/server/` | Node cluster master + worker game servers | 3,922 |
| `src/profile-server/` | standalone profile/XP backend (Express + Postgres) | 687 |
| `tests/` | Jest suite | 13,261 |

`src/core/` holds `Schemas.ts` (Zod wire types), `game/`, `execution/` (the ~40 intent executions), `configuration/`, and `profile/` (shared XP/citizenship rules). A **coupling wart**: `src/core/GameRunner.ts` and `src/core/game/GameImpl.ts` each import from `src/client/`, so "shared core" reaches back into the client tier in two places.

The fork's divergences from upstream are marked `// Flashist Adaptation` — 79 occurrences across `src/`, plus 154 `flashist_`-prefixed identifiers.

### The tick model

The server is a **relay, not a simulator** — clients execute the game logic. See [[systems/game-loop]] and [[systems/execution-pipeline]] for the pipeline; the survey's own additions are:

- **Turn interval is ~66.7 ms**, not the stock 100 ms — `turnIntervalMs()` returns `100 / flashist_gameSpeedCoef` with the coefficient at `1.5`. See [[decisions/adr-107-turn-interval-1-5x]].
- The main thread drives the worker with a `requestAnimationFrame` **heartbeat pump** — one tick per frame normally, batched while catching up. Catch-up threshold is 30 queued turns; beyond it an overlay shows and rendering is suppressed until the queue drains.
- Worker initialization has a ~~5,000 ms~~ **15,000 ms** timeout (`WORKER_INIT_TIMEOUT_MS`, task `0348`, committed `9cb8ee4` 2026-09-30, not yet released — 📌 *2026-10-08 lint: released since — game `0.0.156`, 2026-10-03 (✔️ `9cb8ee4` is an ancestor of tag `0.0.156`).* — [[tasks/worker-start-failure-reporting]]); an async start crash now fails at once with its real reason, and since `0035` the worker reuses the page's map instead of downloading it again ([[tasks/worker-reuses-page-map]]).
- Clients hash state every 10 ticks; the server takes a **majority vote** and flags minority clients desynced. Out-of-sync clients cannot vote on the winner.
- Singleplayer / tutorial / replay have **no server** — `LocalServer.ts` emulates one in-browser and feeds the same `Turn` objects to the same worker.

### Client tier

- **Entry point** is `src/client/Bootstrap.ts`, the sole webpack entry, running a three-phase start: immediate analytics → a **bounded 5,000 ms platform gate** (Yandex SDK, player data, flags, language) → dynamic `import("./Main")`. Every custom-element registration sits behind that import, so components *structurally cannot* race platform init. See [[systems/flashist-init]].
- **Three HTML templates, two bundled.** `index.html` and `yandex-games_iframe.html` both get the bundle and carry an identical set of custom elements; `yandex-games_iframe-parent.html` is a bundle-less 12-line wrapper that iframes the real page. The "update both" rule applies to the **two bundled** templates.
- **Rendering is `CanvasRenderingContext2D`.** The ordered layer array has **32 entries** plus a conditional 33rd tutorial layer; `layers/` holds 43 files. Pixi.js appears in exactly **two** files — `StructureIconsLayer` keeps its own offscreen canvas and a Pixi WebGL renderer for structure icons, then composites the result into the main 2D canvas. See [[systems/rendering]].
- **`FlashistFacade.ts`** (~1,200 lines) is the singleton owning everything platform-specific: ~70 analytics event constants, four experiment flags, degraded mode, three late-SDK recovery paths, and language mapping (only `en`/`ru` are ever produced). See [[systems/analytics]].
- **Localization** — 33 language files, **statically bundled**, not fetched. Selection precedence is `localStorage["lang"]` > Yandex-resolved > `navigator.language`. See [[systems/localization]].
- **Two client-side backends are easy to confuse**: the profile/XP/citizenship API, and an upstream OpenFront-style account API used by `AccountModal` / `jwt.ts`. `<account-button>` exists only in `index.html`.
- 🚨 **`windowOrigin` is a document base, not a URL-join base** (§5, added 2026-08-28). `FlashistFacade.windowOrigin` is `origin + pathname`, and on Yandex Games the game is served at `/yandex-games_iframe.html`, so it carries that **document path**. The worker API is mounted at the **host root** in every environment, so concatenating a worker route onto it produces `…/yandex-games_iframe.html/w1/api/…`, which never matches the worker route. **What comes back depends on the verb**: a **non-GET** (PUT/POST — the two calls this defect breaks) **404s**; a **GET** falls through nginx's catch-all to the master's SPA fallback `app.get("*")` and gets **200 with `static/index.html`**, so the caller fails on a JSON parse rather than a network error. **Rule: host-root APIs take a bare root-absolute path.** Keep `windowOrigin` only where the intent is "stay in this document". **Anything built by concatenating onto it is suspect in production, and must be checked at a non-root pathname** — a root-path test cannot tell a real fix from a slash-collapsing one. **The three `HostLobbyModal` sites were fixed and the fix deployed 2026-08-29 in release `362a2f9`; the rule outlives the fix and is the reason this bullet stays.** Two related mechanism points the source doc's §5 now states and this bullet should not blur: for the *invite link*'s trailing-slash variant **the substitution is Express's, not nginx's** (both the `~* \.html$` location and the catch-all `location /` proxy to the same master on port 3000, so nginx never chooses a file — `express.static` misses and `app.get("*")` answers); and the production proof for the worker-route fix is **unreachable**, because the private-lobby buttons sit in a `display: none` row on the Yandex template. See [[decisions/windoworigin-url-join-defect]].

### Game server tier

One binary: `cluster.isPrimary` → master, else worker. Master serves HTTP/API/static; each worker serves HTTP + WebSocket. Prod runs 20 workers, dev/preprod 2.

- **Game placement is deterministic sharding, not load balancing** — `workerIndex(gameID) = simpleHash(gameID) % numWorkers()`. The **client computes the same index independently** to pick its worker URL, so client and server must ship the same worker count and be deployed together.
- **Public lobby scheduling is master-side**: a 100 ms interval polls lobbies and creates one when none is open. The lobby window (`gameCreationRate()`) is **60,000 ms in prod and preprod** (dev overrides it to 5,000 ms). *Changed 2026-10-02 by task `0367`, committed in `2247699` — ~~120,000 ms~~ until then; ⚠️ **not yet deployed** (weekend game-server slot) 📌 *2026-10-08 lint: released since — game `0.0.156`, 2026-10-03 (✔️ `2247699` is an ancestor of tag `0.0.156`).*, and it is framed as a test with a one-number revert. See [[tasks/public-lobby-one-minute]].*
- **Join** caps 3 concurrent clients per IP on public games, kicks a same-`persistentID` client in prod, supports reconnect, and upserts the player's profile.
- **Winner** is decided by a vote counted **by unique IP**. Hard game cap is 3 h.
- **Auth is three independent layers**: player identity (a `PersistentId` UUID is accepted anonymously with no cryptography; otherwise EdDSA-only JWT verification), cosmetic entitlements (**fails open** — see [[decisions/adr-102-privilege-refresher-fails-open]]), and an admin/service header key.
- **Three features are present but switched off**: archiving ([[decisions/adr-104-archiving-disabled]]), matchmaking, and compact maps in the public rotation ([[decisions/adr-105-compact-maps-out-of-rotation]]).
- **Telemetry init is worker-only** — the master exports no metrics and no traces, only logs. See [[systems/telemetry]].
- 🔴 **CORRECTED 2026-09-14 — client stack traces are NOT symbolicated, and the source-map upload has been
  REMOVED.** The architecture doc previously said maps were uploaded to Uptrace at build time keyed by
  `GIT_COMMIT`. **Uptrace 2.0.2 has no upload endpoint** — every upload was answered `405` — so the upload
  and its `UPTRACE_SOURCEMAP_DSN` / `PUBLIC_ORIGIN` inputs are gone (task
  [[tasks/client-source-map-upload-verification]]; revisit is `0264`). ⛔ **Unchanged:** maps are still
  built as `hidden-source-map`, still deleted from the image, and the master still 404s `.map` requests as
  defence in depth.

### Profile backend tier

> # 🔴 SUPERSEDED 2026-09-10 — THIS TIER'S HOST IS LIVE AND RE-PROVISIONED. IT WAS **ADOPTED, NOT WIPED**.
>
> Task `0215` closed `✅ Done (agent-closed — not owner-verified)`. A read-only inventory found the box
> **already live and healthy**, and the **owner ruled ADOPT** — re-provision over it, **no wipe**. The
> only destructive act was destroying the **Postgres data volume** to rotate `POSTGRES_PASSWORD` at
> `initdb`, owner-ruled, with all four tables re-verified at **0 rows at execution time**.
>
> ✅ **Lead-verified independently of the deploy's own banner:** `/health` **200** and `/ready` **200**
> over a **valid** Let's Encrypt certificate. `/ready` is DB-backed
> (`src/profile-server/Routes.ts:198-207`), so it proves the API authenticated to Postgres with the
> **new** password on the **fresh** volume. Migrations `001`–`004` all recorded; the image is
> `@sha256`-digest-pinned; both compose services healthy; swap active with `vm.swappiness=10`; `ufw`
> allowing exactly 22/80/443. The Let's Encrypt certificate was **PRESERVED byte-identical** — that is
> what adopting bought, and it spent **no rate-limit** against the main domain's shared limit. A
> separate task (`0216`) then proved the box can complete a **full ACME HTTP-01 challenge** against LE
> **staging**, hooks and all — 🚨 **capability, NOT monitoring: nothing reads the renewal log**
> (`0219`, open), so a later break fails silently until the certificate expires **2026-11-20**.
>
> 🚨 **WHAT IS STILL NOT TRUE, and these are what mislead now:**
> - **The profile backend is NOT deployed to players, and the game server is NOT wired to it.** 📌 *2026-10-08 lint: now history — `0217` wired the game server 2026-09-26 (release `0.0.152`): real logins and XP credits land in production, and citizenship went live the same day (`0.0.154`).*
>   `0217` is open; **no credit or upsert call path is live** and the profile database holds **zero
>   citizen rows**.
> - ~~🔴 **THE RESTORE PATH HAS NEVER BEEN TESTED.**~~ ✅ **CORRECTED 2026-09-11 — A BACKUP RESTORES.**
>   Task `0218` proved it **twice** against non-empty data: into a throwaway database, and — a first —
>   **into the LIVE database in place**. Both `IDENTICAL` on row counts, per-table content digests,
>   both sequences, schema shape and three behavioural checks. The nightly **schedule fires** too
>   (three independent signals).
>   ⛔ **DO NOT RESTATE THIS AS "BACKUPS WORK".** The **SCHEDULE** and the **DATA** are proven
>   **SEPARATELY, NEVER TOGETHER** — every cron-produced object that has ever existed is a dump of an
>   **empty** database, and the only non-empty backup was **hand-run**. ⛔ The measured recovery times
>   are on **76 rows** and **do not extrapolate**. The **weekly-copy path has never run** against this
>   bucket (`0241`, first attempt Sunday 2026-09-13). ⚠️ **`0218` closed with eight residuals.** See
>   [[tasks/profile-durability-restore-drill]].
> - ⚠️ **`ufw` default-deny-incoming was NOT re-verified** post-deploy (plain `ufw status` does not
>   restate the default policy); it is carried forward from the pre-deploy inventory.
> - ⚠️ **RU residency was verified 2026-09-10** by IP geolocation — Moscow, ASN REG.RU, reverse DNS in
>   reg.ru's cloud domain, three corroborating signals — but **only one geolocation provider actually
>   answered**, and geolocation is **registration/announcement evidence, not a physical-site
>   attestation.**
>
> 🔴 **STORAGE, CORRECTED 2026-09-08 (owner ruling, live in session): the S3 bucket is NOT reused.** A
> **brand-new, clean bucket** was created; this supersedes the 2026-09-04 reuse ruling **as to the
> bucket only** — ✅ **the VPS half is unchanged.** The owner had already deleted the old bucket. **All
> six backup values are new.** ~~🔴 **The old S3 access key still has to be revoked at the provider and
> has not been** — an overwritten local value is a live credential until revoked there (`0222`).~~
>
> 🔒 **STANDING CORRECTED 2026-09-11 — struck above, not deleted. ⛔ IT WAS NOT SATISFIED. CLOSED BY
> OWNER DECISION: the old storage access key will DELIBERATELY NOT be revoked.** Owner, live in the
> lead session, verbatim: *"Forget about the old S3 keys, mark this task as cancelled."* ⛔ **Not
> outstanding work, not a task, not to be re-raised.** ⚠️ **There was no open task to cancel** — the
> revocation was never re-filed as its own brief after `0222` closed, so the ruling is recorded against
> the residual in `0222`'s brief; **`0222` was already `✅ Done` and stays Done — no task file was moved
> and no mover skill was invoked.**
>
> ⛔ **What that decision does NOT change — do not soften any of this into "revoked", "resolved", "no
> longer live" or "no longer a risk":** the key was **NEVER revoked at the provider**; **nobody ever
> established its scope** — **inert** if it was bucket-scoped to the deleted bucket, **reaching the NEW
> backup bucket** if account-wide; and an objection on exactly that point was put to the owner and
> **OVERRULED TWICE**, on **2026-09-10** and **2026-09-11**. ⚠️ **A deliberate decision not to act is
> not the same as the risk not existing.** If an account-wide key on that account is ever found:
> **check the key's policy at the provider first — nothing in this repository can answer it** — and it
> is then a **new owner decision**, not a licence to revoke or to re-file. ⛔ **Do NOT move this to
> `0240`**, which owns the `PROFILE_ID_PEPPER` / obsolete-variable purge **only** and remains open and
> tracked. Full record: [[tasks/profile-cleanup-obsolete-secrets]].
>
> Full record: [[tasks/profile-box-adopt-and-reprovision]] and
> [[tasks/profile-le-certificate-renewal-proof]]. **The block below is kept as the record of the
> period when this was unknown — read it as history, not as current state.**
>
> 🔴 **CORRECTED 2026-09-04 — THIS TIER'S HOST EXISTS, BUT WHAT IS RUNNING ON IT IS UNKNOWN.**
> ⚠️ **This supersedes an earlier same-day annotation here reading "THIS TIER HAS NO RUNNING HOST";
> that overstated the owner's position and is withdrawn.** Owner rulings, both given live in session
> 2026-09-04, **both true and neither discarded**: *"We don't have ANY profile-related VPS yet, we
> would need to have a full-scale setup for it (whatever is needed)"*, then, on a direct follow-up,
> *"We don't need to cancel any billings, the VPS and S3 I created will be reused."* 🔴 **Reconciled:
> a profile VPS and an S3 bucket PHYSICALLY EXIST and are REUSED IN PLACE; provisioning state, what
> runs, and what the bucket holds are UNKNOWN AND UNVERIFIED. Hardware existence and provisioning
> state are two different facts, and only the first is known.** ⛔ **The tier itself was BUILT and is
> sound** — service code, image, provisioning and deploy scripts, backup path, operator runbook. Read
> every statement in this section as *the architecture this tier deploys into*, and as **unverified**
> rather than as an observation of something currently serving traffic; the same correction was
> applied to the topology diagram in `ai-agents/knowledge-base/architecture.md` the same day.
> Owner-ruled remedy: **wipe and rebuild ONTO THE EXISTING RESOURCES, not procure new ones** —
> tracked as `0213`–`0222` plus `0201` on Sprint 4, with `0215` inspecting the box first.
> ⚠️ **A DNS record resolving proves nothing about a server running.** 🔴 **The `api.` subdomain is
> architecturally required, not incidental:** Yandex Games permits only ONE main domain for an iframe
> game, so everything routes through subdomains of it — the owner has ruled to **reuse the existing
> hostname**. Grounding:
> `ai-agents/knowledge-base/reports/2026-09-04-profile-backend-clean-slate-survey.md`.

A standalone service with its own image, VPS, and Postgres; the game server never touches the database. It uses its **own minimal logger** rather than the game server's, deliberately.

> 🆕 **Two corrections, 2026-09-18.** **(1)** *"this tier exports no telemetry"* is **no longer true** —
> the box now emits `geoconflict.profile.*` metrics that the alert rules are written against (see
> [[systems/alert-delivery]]). **(2)** **This box is the project's ADMIN server** by owner ruling
> ([[decisions/adr-114-admin-server-alert-relay]]), and the Uptrace→Telegram **alert relay runs on it**.
> 🚩 **The box may be renamed later — "admin" is the role, "profile" is today's spelling.** Its schema was
> also **re-keyed to an internal player id** by migration `006`
> ([[decisions/adr-113-internal-player-id]]).

Five routes: `/health`, `/ready`, an **unauthenticated** `GET /v1/profile` (rate-limited, with CORS applied before the limiter so even a 429 is readable), and two internal endpoints. `toPublicProfile()` strips the paid-citizen fields and the cross-device linkage token from every response precisely *because* the read is unauthenticated.

Service-to-service auth is two layers: an nginx IP allowlist on `/internal/`, and an application-level bearer token compared with `timingSafeEqual` that **fails closed**. Crediting is a **single SQL statement** (ledger insert with `ON CONFLICT DO NOTHING`, then a gated XP increment), so there is no read-modify-write race. See [[systems/player-profile-store]].

The match-end XP flow funnels all trust through one function — see [[decisions/adr-103-identity-trust-seam]] — and the delivery path is fail-soft with no durable queue — see [[decisions/adr-101-fail-soft-xp-crediting]].

### Deployment

**There is no CI/CD** — no `.github/` directory. Every deploy is a local shell script: build an image locally, push, SSH to the target, run a remote script. Three independent fleets (game, profile, telemetry), all on reg.ru VPS in Moscow, so 152-FZ data residency is satisfied. 🔴 **CLARIFIED 2026-09-04: the profile box EXISTS and is reused in place, but whether the profile stack is stood up on it is UNVERIFIED** (owner ruling; see the banner in *Profile backend tier*). ⚠️ *This withdraws an earlier same-day annotation here reading "TWO fleets stand, not three — the profile fleet does not exist"; that overstated the owner's position.* The game and telemetry fleets are known to be running. The profile deploy pipeline below is **sound machinery whose current state on the box is unknown** until `0215` inspects it. RU residency is unchanged and binds the rebuild too. 🔴 **SHARPENED 2026-09-07 — a third owner position that ADDS to the second:** *"I have the VPS, but I need to re-du the setup of it from the scratch, probably all the keys"* [sic — redo]. ✅ **Existence confirmed twice; settled.** 🚨 **Nothing on the box may be assumed working or trusted** — the installed state is being wiped whatever inspection finds, so what `0215` reads about provisioning is **inventory, not a gate**; hardware/plan facts (vCPU, RAM, disk, region, IP, provider) still gate a resize. ⚠️ *"probably all the keys"* is the owner's own hedge, **not** a settled rotate-everything instruction. See [[systems/player-profile-store]].

- **Game** — secret hygiene is a hard gate: a name check, then an authoritative per-layer **byte scan of the built image**, then re-tag and identity assert, and only then push. The container runs nginx and node together under supervisord. Three proxy tiers exist on a game box (host nginx → container nginx → node); the container nginx is **baked into the image**, so its edits ship via the build, not the provisioning script. See [[decisions/registry-image-policy]] and [[decisions/vps-credential-leak-response]].
- **Profile** — digest-pinned deploys, secrets staged so none reaches remote argv, a 120 s health gate requiring both services healthy, and digest-pinned automatic rollback that must itself pass the same gate. Migrations run only after the gate passes. Backups are encrypted **before leaving the box**. See [[tasks/postgres-backup-routine]]. 🔴 **2026-09-04: this pipeline has no target — no profile box exists, and no backups are running.** ⚠️ The pipeline is also **less complete than "well hardened" suggests**: **no container log rotation** (`setup-profile.sh` never writes `daemon.json`, the compose file declares no `logging:` block — the exact class that filled the game prod disk), **no image prune**, **no monitoring or alerting of any kind**, **no OS baseline hardening**, and a `restart: on-failure` policy that — unlike the game box's `--restart=always` — does **not** bring containers back after a bare Docker daemon restart.
- **Telemetry** — a config dry-run validated locally before the box is touched; the Uptrace UI is loopback-only, reachable by SSH tunnel. **Two Postgres instances exist and are easy to confuse** — the profile application DB and Uptrace's metadata DB. **Only the former is backed up.**

### Build, run, test

`npm run dev` / `build-dev` / `build-prod` / `gen-maps`; `npm test` (unit, excludes integration), `npm run test:integration` (needs a real Postgres), `test:coverage`, `perf`; `lint` / `format` / `check:docker-secret-boundary`; `migrate`; and the three deploy scripts.

**Observed on the survey (2026-08-08):** 82 suites, **621 tests passed in 2.57 s**. The two integration test files were **not** exercised — they need a live Postgres. Coverage thresholds are set deliberately low (statements 21%, branches 16%). TypeScript is ESM, target ES2020, `strictNullChecks` on but **not full `strict`**.

**Test-toolchain facts established by task `0197` (2026-08-30)** — three of them replace beliefs that were repeated across several documents:

- **`npm run test:integration` is the only supported invocation**, and `CLAUDE.md`'s `### Integration tests (real Postgres)` subsection is the **single source of truth** for it (two task worklogs disagree on the database name; prefer the doc). `--runInBand` is baked in and load-bearing — the suites share one database and race over migrations on a cold one. A `globalSetup` guard fails the run immediately with an explicit message when `TEST_DATABASE_URL` is unset, replacing a failure mode that read like a total code regression in under half a second.
- **There is deliberately no `--forceExit`, and the suite does not hang.** The "hangs ~10 minutes on open `pg` handles" belief was **folklore** — every pool is already closed, `--detectOpenHandles` reports zero, and the suite exits by itself in ~3–4 s warm *and* cold. **A future hang is a real regression; do not add the flag back.** 📌 *2026-10-09: this is the **integration** suite's rule and it stands. The **unit** run (`npm test`, `test:coverage`) now carries `--detectOpenHandles --forceExit` by owner ruling, and all three full-run scripts share a project-wide lock so only one full run goes at a time — task `0427`, [[tasks/jest-full-run-lock]]. `npm test` also runs 1 jest worker since 2026-10-08 ([[tasks/jest-worker-cap]]).*
- **A rare jest-worker `SIGSEGV` is an upstream V8 garbage-collector bug and is not repository-fixable** (~1 in 170 runs; five byte-identical `ClearStaleLeftTrimmedPointerVisitor` stacks). No mitigation was bought, by owner ruling, so **a red run stays ambiguous** — re-run explicitly and record both results. **The Node pin (`.nvmrc` exact `24.13.0`, `engines` range `>=24.13.0 <25`) is for reproducibility only and is NOT a mitigation** — it pins to the very major the crash was reproduced on, and it does not reach the Docker images, which build from the floating `node:24-slim`. A separate and far more frequent flake (~5.3 %) in the four `supertest` profile-server suites is task `0200`.
- This is also where **R2's "no CI, one host" risk below stops being abstract**: `0197` could not test the machine-local hypothesis at all, because there is no second machine to test it on.

See [[tasks/test-suite-reliability-investigation]].

### Two lobby traps that look alike (§9, added 2026-08-28)

Both present as "lobbies are broken locally", and each has a symptom the other does not:

| What you see | Cause |
|---|---|
| Public lobby list **empty**, private lobby works | Something squatting port **3001** killed worker 0; `Worker.ts` swallows the `EADDRINUSE`, so the master never schedules public lobbies. Not a code bug — find and kill the squatter (a Remotion render is a known one). |
| Private lobby **Start Game does nothing** (and settings silently revert to defaults), public list fine | The `windowOrigin` URL-join defect above — task `0198`. |

**In production the symptom was the path-prefix failure, not a doubled slash.** ⚠️ **Updated 2026-08-30: the second row's cause is FIXED and the fix is deployed (`362a2f9`), so it is no longer the first thing to suspect.** The row stays because the *discrimination* is the useful part — if private Start Game stops working again, check the URL shape at a **non-root** pathname before anything else, since a root-path test cannot tell a real fix from a slash-collapsing one. See [[decisions/windoworigin-url-join-defect]].

## Gotchas / Known Issues

### Ranked risks

| # | Risk |
|---|---|
| **R1** | **Client-asserted Yandex identity is the basis for XP crediting.** Anyone able to craft a join message can claim another player's id. Known, documented, deliberately scoped — blocked on the Yandex IAP secret key. The seam is one function, so the fix is cheap once the key exists. See [[decisions/adr-103-identity-trust-seam]]. |
| **R2** | **No CI, and the game deploy has no health gate or rollback.** Lint/tests/type-checks run only pre-commit on staged files. The **profile** pipeline is well hardened; the **game** pipeline deploys by mutable tag with no gate and no rollback. The asymmetry is the debt. |
| **R3** | **Mobile rendering fragility.** Production telemetry shows recurring out-of-memory `getImageData` and "no WebGL" errors on low-memory devices. Crashed users generate no further events, so the measured rate **understates** the impact. |
| **R4** | **The admin token defaults to a literal placeholder** and is compared non-constant-time. The profile server's internal auth does both correctly and is the model to copy. |
| **R5** | **Privilege refresher fail-open (historical, locally remediated)** — conditional acceptance expired on any paid entitlement; paid citizenship met the trigger. At 0009 findings legacy JWT `flares` lacked verified Profile ownership. 0530 local trusted exact-pattern admission and 0008 catalogue hardening are Done (agent-closed — not owner-verified) (2026-12-19 MSK). Default appearance until valid catalogue (15 s grace / 5 s retry / 3 s timeout), last-good retention, per-worker logging; ordinary join preserved. 0011 is locally Done (agent-closed — not owner-verified); 0529 Backlog is eligible for local work, and 0532 Backlog P9 gates public free and paid pattern activation. Historical prod config OWN INFRA; current runtime/traffic/egress/geography UNKNOWN. No production migration validation or activation. See [[decisions/adr-102-privilege-refresher-fails-open]], [[tasks/upstream-api-and-pattern-entitlements]] and [[decisions/sprint-11]]. |
| **R6** | **XP crediting has no durable queue** — a profile-backend outage is silent, unrecoverable XP loss. See [[decisions/adr-101-fail-soft-xp-crediting]]. |
| **R7** | **Coupling and consistency papercuts** — `src/core/` imports from `src/client/` twice; OTEL `service.name` is `"openfront"` while metrics are `geoconflict.server.*`; the **master exports no metrics or traces**, so lobby scheduling is unobserved; one worker route returns no response at all on two paths, hanging the caller until timeout; changing the worker count reshuffles every in-flight game. |
| **R8** | **Test coverage is thin where it matters least visibly** — `src/client/graphics/`, the largest and most crash-prone surface, is barely covered. The pure profile rules are well covered; the pattern is right, it just has not spread. |
| **R9** | **Local-only deploy credentials and no staging box.** All three pipelines depend on env files and SSH keys that exist only on the owner's machine. Bus-factor 1. |

### Documented-but-stale — claims other documents get wrong

Each was verified against the code and should be corrected in its source document.

| Claim | Where | What the code shows |
|---|---|---|
| "Pixi.js rendering", "~40 layers" | `CLAUDE.md`, `geoconflict-overview.md` | **Canvas 2D**; Pixi in 2 of 43 layer files; **32** ordered layers |
| "turns at ~1000 ms intervals" | `CLAUDE.md` | **~66.7 ms** — off by ~15× |
| "Duos/Trios/Quads are disabled" | `CLAUDE.md`, `geoconflict-overview.md` | **All three are live** in the public rotation, private host lobby, and singleplayer |
| "React client" | `docs/project-status.md` | **Zero** React imports; the UI is **Lit** |
| "HTTPS/TLS pending" | `docs/project-status.md` | TLS is provisioned on all three fleets |
| Deploy targets are **Hetzner** boxes | `setup.sh`, `update.sh` comments | All VPS are **reg.ru, Moscow** |
| `/wiki-ingest`, `/wiki-query`, `/wiki-lint` are the slash commands | `CLAUDE.md` | The installed skills are `fkit-wiki-ingest`, `fkit-query`, `fkit-wiki-lint`, `fkit-wiki-sync` |
| "All 18 unit types" | `geoconflict-overview.md` | The enum has **17** members |
| "Two HTML templates" | `MEMORY.md` | **Three** outputs; the third is a bundle-less wrapper |

Spot-checked and **still accurate**: the 32-map enum; the intent→execution pipeline description; the critical-files table; `Bootstrap.ts` as the single entry with its 5 s gate; the analytics-event naming convention; the two-layer nginx model; the telemetry OOM root cause.

### Open questions for the owner

Nine, unanswered as of the survey and **not guessed at**: whether the upstream OpenFront API is a live third-party dependency; whether the non-Yandex web build is still a shipped surface; whether `staging` is retired; whether silent XP loss is acceptable; whether the Yandex secret key is still the sole identity blocker; whether the privilege checker should flip to fail-closed before cosmetics are purchasable; whether a real admin token is set in prod; whether more settled choices should be retro-recorded as ADRs; and whether the core→client coupling is worth breaking.

**Three have since been answered, and several produced briefs:**

- **Question 8 (retro-record ADRs)** — partly answered: ADR-101 through ADR-107 were retro-recorded on 2026-08-08.
- **Question 6 (cosmetics monetization timing / R5)** — **ANSWERED, owner, 2026-08-09.** Fail-open conditionally accepted while nothing is sold; the trigger was ruled three times (wide → narrow → wide again), final any paid entitlement. Paid citizenship met it. **2026-12-19 MSK:** findings 0009 accepted; 0530 local trusted ownership is closed; 0008 is locally Done (agent-closed — not owner-verified), production deployment/validation outstanding. See [[decisions/adr-102-privilege-refresher-fails-open]] and [[decisions/sprint-11]].
- **Question 1 (upstream OpenFront API)** — owner, 2026-08-09: eventually self-host. **2026-12-19 MSK:** phase 1 local findings accepted; current effective runtime in all environments/workers, actual legacy traffic/egress and recipient geography UNKNOWN. Separate identity, entitlement, archive and matchmaking conclusions in [[tasks/upstream-api-and-pattern-entitlements]]. Historical production API-base and issuer classified OWN INFRA; normal archive read/write and legacy matchmaking gated in inspected code. No current production proof. 0530 reuses Profile for ownership; no legacy API rebuild needed for patterns. Source: `ai-agents/knowledge-base/reports/2026-12-19-0009-upstream-api-and-pattern-entitlements-findings.md` §1–3 and `ai-agents/tasks/done/0009-self-host-upstream-openfront-api-dependency/brief.md` — owner acceptance.
  🚩 **READ Q1's SECOND CLAUSE AS THE CONDITIONAL IT IS — it has already produced one false dependency.** In the source document (`ai-agents/knowledge-base/architecture.md` §13 Q1) this question also says *"This determines whether R2 and the archive task are blocked on an external party"*. **That sentence was flattened into a flat "Blocks" and gave task `0009` a declared dependency on `0030` that does not exist.** ✅ **Corrected 2026-09-22:** an architect investigation, **accepted by the owner**, returned **`0009` does NOT block `0030`** — ⛔ **the determination was never run**, and 🔄 **`0030` REPLACES the archive POST with an S3 write, so it removes that leg from `0009`'s scope rather than waiting on it; the arrow points the other way.** **The discriminator:** citizen-gating reads `is_citizen` from the **profile server**, not from upstream flares / `PrivilegeChecker` — **had it keyed off the latter, the dependency would be real.** ⚠️ **Accepted, not proven — ~90 % on the technical verdict, ~70 % on intent**, because ⛔ code cannot establish what *"Blocks"* meant to its author on 2026-08-09. 🚨 **THE SEEDING SENTENCE IS STILL IN `architecture.md` BY DELIBERATE OWNER CHOICE** — they were offered the correction and **declined** — so **expect to meet it again and do not re-derive the dependency from it.** ⚠️ **This does NOT touch the `0008` / `PrivilegeRefresher` dependency on `0009` recorded under *Ranked risks* above — that one is real and unchanged.** **2026-12-19 update:** the historical findings dependency was discharged by owner acceptance; 0530 local implementation is also closed; 0008 is locally Done (agent-closed — not owner-verified), production deployment/validation outstanding. See [[decisions/sprint-4]].
- **Question 9 (core→client imports)** — owner's ruling was "investigate the blast radius first", not fix and not leave: task `0007`.
- **Question 7 (`ADMIN_TOKEN` in prod)** — still unanswered as a *deployed-value* question, but the code-side defects are briefed as task `0005` (fail closed on a missing secret; constant-time compare).

The remainder stay open. See [[decisions/sprint-backlog]] for all eleven briefs these produced.

## Related

- [[tasks/multiplayer-pattern-ownership]] — 0530 local pattern enforcement evidence

- [[systems/project-brief]] — the product counterpart; what the game is and who it is for
- [[systems/game-overview]] — game-design reference
- [[systems/glossary]] — the vocabulary this survey's terms resolve to in code (`PlayerType`, `Team`, the two team-assignment paths, the three player IDs)
- [[systems/game-loop]] — the tick and turn-replay path in detail
- [[systems/execution-pipeline]] — intent → execution → GameUpdate
- [[systems/networking]] — worker routing and the WebSocket/HTTP surface
- [[systems/rendering]] — the layer model and camera
- [[systems/flashist-init]] — the bootstrap gate and degraded mode
- [[systems/telemetry]] — OTEL wiring and its gaps
- [[systems/player-profile-store]] — the profile/XP backend
- [[systems/player-infrastructure]] — the pre-S4 identity/customization substrate; carries R5's upstream `flares` dependency at the system level
- [[systems/configuration]] — `GAME_ENV`, `/api/env`, runtime config
- [[systems/server-performance]] — turn-cost analysis
- [[decisions/adr-101-fail-soft-xp-crediting]], [[decisions/adr-102-privilege-refresher-fails-open]], [[decisions/adr-103-identity-trust-seam]], [[decisions/adr-104-archiving-disabled]], [[decisions/adr-105-compact-maps-out-of-rotation]], [[decisions/adr-106-flags-suppressed]], [[decisions/adr-107-turn-interval-1-5x]], [[decisions/adr-109-worker-index-placement-contract]] — the settled choices this survey surfaced
- [[decisions/sprint-backlog]] — the original eleven briefs, including the ones this survey's risks and open questions produced (`0005` R4, `0006`, `0007` R7, `0008` R5, `0009`)
- [[decisions/windoworigin-url-join-defect]] — the §5 URL-join rule and the §9 trap table added to this survey on 2026-08-28
- [[tasks/private-lobby-start-url]] — task `0198`, the task that produced that §5 rule and §9 table; closed 2026-08-30 on local proof only
- [[tasks/test-suite-reliability-investigation]] — task `0197`, source of the test-toolchain facts in the build/run/test section and of R2's concrete cost
- [[tasks/prod-api-env-https-apex]] — task `0063`, whose deploy (`362a2f9`) is the release this survey's post-2026-08-28 deploy notes refer to
- [[tasks/supertest-profile-server-flake]] — task `0200`, which ran into the same "no CI, one host" ceiling this survey records; its "not a repository defect" verdict rests on refutation, not on a second machine
- [[tasks/profile-durability-restore-drill]] — task `0218`, closed 2026-09-11: **a backup restores**, proven twice against non-empty data (live database included) — ⛔ **and the schedule and the data are proven only SEPARATELY**; the measured recovery times **do not extrapolate**
- [[tasks/profile-box-adopt-and-reprovision]] — task `0215`, which turned this survey's biggest UNKNOWN into a verified live host: the profile box was **adopted, not wiped**
- [[tasks/profile-le-certificate-renewal-proof]] — task `0216`, which proved the box's TLS renewal **capability, not its monitoring**
- [[systems/alert-delivery]] — how a monitoring alert reaches a human: the relay on the admin box, and the traps that make it fail silently
- [[decisions/adr-114-admin-server-alert-relay]] — the profile box is the admin server
- [[decisions/adr-113-internal-player-id]] — the internal player id and login/session reshape of the profile tier
- [[tasks/client-source-map-upload-verification]] — task `0260`, the source-map correction recorded above
- [[tasks/worker-start-failure-reporting]] — task `0348` (2026-09-30): the worker start limit is now 15 s
- [[tasks/worker-reuses-page-map]] — task `0035` (2026-09-30): the worker reuses the page's map
- [[tasks/public-lobby-one-minute]] — task `0367` (2026-10-02): the public lobby window cut 120 s → 60 s
- [[tasks/public-lobby-one-minute-live]] — task `0370`: the 60,000 ms public lobby window kept by owner ruling 2026-10-10
- [[tasks/profile-clean-slate-rebuild-epic]] — epic `0213`, closed 2026-10-20
