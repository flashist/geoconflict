# Player Profile Store

**Layer**: server
**Key files**: `src/core/profile/PlayerProfile.ts`, `src/profile-server/`, `migrations/006_player_identity.sql`, `migrations/001_player_profiles.sql`, `deploy.sh`, `build-deploy-profile.sh`, `setup-profile.sh`, `profile-checks.sh`

> **2026-12-19 MSK — 0530 local implementation:** the authenticated Profile resolve can return a positive exact-item `patternDecision` for optional `requestedPattern` only after verified vouch and current mapped durable entitlement. `hasMappedEntitlement` checks the mapping and ownership in one SQL snapshot; expiry rechecked after the lookup. Absence covers denial/unknown. Optional authorization wait is bounded to 500 ms from resolve entry, with at most two outstanding optional reads per repository including pool acquisition until settlement. Existing identity/perk response and owner-only entitlement list preserved. The game binds the decision to new admission and freezes appearance. All six candidates disabled at 0530 completion. 0011 subsequently enables three free rules locally; paid three remain disabled. 0529 local work eligible and 0532 gates public activation. No production confirmation or deployment. See [[tasks/multiplayer-pattern-ownership]].

> **2026-11-09 incident — API healthy; maintenance heartbeat failing.** At approximately 07:58–08:02 UTC,
> `/health` and `/ready` returned 200 on `0.0.165-profile.1`; API and Postgres containers were healthy (up 12 days).
> The weekly email's **20.833%** belongs to `profile-daily-checks`, **not API uptime**. The scheduled 08:00 UTC
> run reported **11 OK, 2 failed** and delivered its `/fail` heartbeat: `reboot-required` since November 3 and
> `name-change-digest` since November 5. No repair, restart, reboot or deploy was performed.
> Source: `ai-agents/knowledge-base/reports/2026-11-09-profile-daily-checks-incident.md` — *Finding* / *Evidence*.

> 🚀 **2026-10-28 sync (`7a2ef92`) — DEPLOYED 2026-10-27**: `/health` **`0.0.165-profile.1`**; migrations **`009`–`012`
> all applied 2026-10-27 14:04:45 UTC**; `purchase_holder_sightings` 0 and `player_merges` 0 rows; boot line
> `payments consume-permanent: OFF`. ⚠️ **Start-order gap:** 2 `relation "player_entitlements" does not exist` errors at
> 14:04:36, ~10 s **before** the migrations were recorded — the API served requests first. Cause unknown → task `0517`
> (Backlog board). Source: [[tasks/stop-consuming-profile-box-live-check]]. The "COMMITTED, NOT DEPLOYED" notes below are
> history.

> 🚨 **2026-10-27 sync (`5f93b96`) — live player incident; three new profile-box pieces COMMITTED, NOT DEPLOYED.**
> See [[decisions/incident-2026-10-25-lost-citizenship-player-id-change]]: a paying player's Yandex player ID changed
> twice (2026-10-22, 2026-10-25), so his logins landed on two fresh empty records while his paid citizenship and
> nickname stayed on the old one (outcome A of `0502`, [[tasks/lost-citizenship-cause-checks]]).
> - **Owner-run merge command** (`0503`, [[tasks/profile-merge-tool]], [[decisions/adr-128-owner-run-profile-merge]]):
>   `npm run merge-profiles -- dry-run | commit --into … --from …` inside the profile image, SSH-only, no route, never
>   automatic; `transferPurchase` in `PaymentsRepository.ts` becomes the **second writer of paid state from receipts**;
>   migration **`012_player_merges.sql`** audits every real merge. Runbook: `ai-agents/knowledge-base/profile-merge-runbook.md`.
>   ADR-113's "no merge audit table" is superseded; no tombstone, no `unique (player_id, platform)` still stand.
> - **Stop consuming permanent purchases, server half** (`0506`, [[tasks/stop-consuming-profile-box-s1]],
>   [[decisions/adr-126-permanent-purchases-not-consumed]]): `/complete` answers `consume`, `/reconcile` answers
>   `grantedTokens` / `consumeTokens` / `heldElsewhere` with an optional verified caller; migration
>   **`011_purchase_holder_sightings.sql`**; shadow counters for payload `issuedAt` and entry `status`.
> - **The safety switch is a committed constant** (`CONSUME_PERMANENT_PURCHASES = false` in
>   `src/profile-server/ConsumePermanentSetting.ts`, [[decisions/adr-127-consume-switch-source-setting]]); flip = edit
>   it and its pinning test, commit, redeploy the box. ⚠️ One-way per purchase. Its runbook section is in
>   `profile-backup-restore-runbook.md` (*Payments safety setting*). ⚠️ **There is no dev profile box** — S1 goes to the
>   live box first.
> - **Schema now 15 base tables** (restore-drill inventory, `profile-backup-restore-runbook.md`; a box missing `011` or
>   `012` → STOP before seeding). The junk-profile cleanup gains a `not exists player_merges` clause.
> - **Deploy:** one profile-image deploy will carry the held `0491`/`0492`/`0496` (migrations `009`/`010`), `0506`
>   (`011`) and `0503` (`012`) together — weekend slot unless urgent. `git tag --contains` → none for `baaf2f8`,
>   `962f427` (checked 2026-10-27). Live checks `0511`, `0493`, `0497`; first merge use `0504` waits on Yandex.

> 🏗️ **2026-10-26 sync (`4e9160a`) — the clean-slate epic is CLOSED, and new profile-box code is COMMITTED, NOT
> DEPLOYED.**
> - **Closed 2026-10-20** (agent-closed — not owner-verified, owner ruling *"Yes, close all 5 (Recommended)"*): `0385`
>   (the Postgres digest lock proven on the box — [[tasks/profile-postgres-digest-lock]]), `0219` (P4 operability —
>   [[tasks/profile-p4-operability]]) and epic **`0213`** ([[tasks/profile-clean-slate-rebuild-epic]]). The "still
>   open" notes about them below are history.
> - **Committed, not deployed** (`a3c32b4`; newest profile tag still `0.0.164-profile.2`): migration
>   **`009_player_rewarded_match_xp.sql`** + `POST /v1/profile/rewarded-match-xp` (`0491`,
>   [[tasks/rewarded-match-xp-grant-route]]); the **`PRODUCT_GRANTS`** grant registry, `becamePaidCitizen` on
>   `/complete` and per-entry `/reconcile` isolation (`0492`, [[tasks/purchase-grant-registry]]); migration
>   **`010_player_entitlements.sql`**, private item ownership and the `/intent` 409 (`0496`,
>   [[tasks/durable-items-entitlements]]). ⚠️ Deploy order: `009` before `010`. See [[systems/shared-purchase-flow]].
> - **Restore drill:** `verify.sql` and the runbook now cover **13 tables**; ⚠️ a live drill must **STOP** before seeding
>   on a box missing `009` or `010` ([[tasks/profile-backup-restore-reproof-006]]).
> - **ADR-112 amended 2026-10-24:** the rewarded-ad bonus lives in its own ledger; `xp = Σ match credits + Σ grants +
>   Σ rewarded match bonus` — not checked in code ([[decisions/adr-112-free-xp-grants]]).

> 📌 *2026-10-16 sync, third run (`29811f0`):* profile **`0.0.164-profile.2`** deployed mid-week 2026-10-16 (owner-run; deploy backup + smoke OK,
> `/health` and `/ready` 200 — from `0385`'s worklog, not re-verified by me). Postgres now runs the **digest-locked**
> image (recreated once, data intact, 7 migrations) — [[tasks/profile-postgres-digest-lock]]. `0385`, `0219`, `0213`
> moved to [[decisions/sprint-9]] (ranks 1–3) at the Sprint 8 close; `0219` still waits on `0385`'s step 5 (next nightly
> backup marker, ~02:30Z 2026-10-17), then the close-time V8/V9.

> 📌 *2026-10-16 sync (`32dd5cf`) — this box's outside alarms are now **watched**, by email only.* From `0219`'s worklog
> (owner ran the box commands; `fkit-lead` read Better Stack read-only; relayed — **not re-verified by me**):
> - **Alarms in place:** the daily heartbeat `profile-daily-checks` (fed by `profile-checks.sh`) and two uptime monitors,
>   "Profile API health" (`/health`) and "Profile API ready" (`/ready`) — the monitors already existed (~1 month). All
>   three alert **by email only**: no Telegram, SMS, calls or phone pushes (owner-confirmed 2026-10-16). Email-only is
>   **accepted** by owner ruling 2026-10-15; a faster channel is decision task `0466` ([[decisions/sprint-backlog]]).
> - **Drills, 2026-10-15/16 — each alert seen arriving in the owner's inbox:** failed certificate renewal and the
>   cert-days-remaining threshold (B7 (a)/(c)); service stop → both monitors' down and recovery emails, ≈5 min after the
>   outage began, matching the 5-min confirmation period (B8); stale weekly copy, stale daily marker, and a missing ping
>   (dead-man) (B9). ⚠️ **B7(b) — "no renewal attempt for too long" — owner-skipped, not passed.** ⚠️ The heartbeat's
>   restored grace (3 h) rests on the owner's word; only its period (1 day) was re-read.
> - 🚨 **Gotcha — an open, unacknowledged heartbeat incident mutes later failures.** From 2026-10-07 to 2026-10-15 one
>   incident stayed open (one email on day one); every later daily failure was appended to it **with no new alert**. The
>   daily failures were `reboot-required` (cleared by a kernel-update reboot on 2026-10-15 — both containers healthy after,
>   Postgres image unchanged) plus `daily-backup-object` size mismatches (likely the deploy smoke backup — `0465`, cause
>   not yet confirmed from the box).
> - **No SSL-expiry check in Better Stack** — not available on the free plan; nothing was changed. The compensating
>   control is `profile-checks.sh`'s `cert-days-remaining` (fails under 20 days by default), proven by B7(c).
> - ⛔ `0219` still open — waits on B6/V2 via `0385` after the `0384` deploy ([[decisions/sprint-8]]).

> 📌 *2026-10-15 sync (`930048b`):* **F-C's fix is built, not deployed.** `0384` pins this box's Postgres to
> `postgres:16.15-alpine@sha256:<index digest>` — the build it already runs — in `setup-profile.sh`, the restore drill and
> the backup dry-run (four identical copies; `npm test` fails if they drift) — [[tasks/profile-postgres-digest-lock]],
> [[decisions/adr-120-third-party-images-digest-pinned]] (`proposed`). Committed `d6458d9`, **no deploy tag yet** — until
> the next (weekend-slot) profile deploy the box still resolves the moving `postgres:16-alpine`. On-box check: `0385`.
> The runbook now has an "Updating the pinned Postgres image" procedure (fresh backup in the deploy slot, drill against
> the new reference, hand rollback). ⚠️ The automatic rollback still covers `profile-api` only, not Postgres.

> 📌 *2026-10-15 sync, second run (`aa0973b`):* profile **`0.0.164-profile.1`** deployed 2026-10-15 (for `0449`): SSH alert agent and route, plus `0350`'s operator walk-through `npm run -s name-change:review` (no new env var, route or migration) — not yet run on the box (`0463`). [[tasks/name-change-review-walkthrough]]

> 📌 *2026-10-12 sync: **migration `008` is on the box** — profile deploy 2026-10-10 ~17:45 UTC, mid-week by owner ruling (rollback target `0.0.156-profile.4`; the new version tag was not recorded — a git tag `0.0.161-profile.1` exists, likely this deploy, not confirmed). During the ~40 s restart the game server logged 4 `player resolve failed after retries` (self-healing; none after). First tester-role run passed — [[tasks/tester-roles-live]]. The full backup dry-run ran green over **11 tables** on 2026-10-11 (`0436`, local harness, not the live-box drill) — [[tasks/backup-dryrun-minio-image]]. The "BUILT, NOT on the box" note below is history.*

> 🆕 **2026-10-10 sync — migration `008` and an operator command are BUILT, NOT on the box.** `0425`
> ([[tasks/tester-roles-command]], runbook [[systems/profile-tester-roles]]) adds `migrations/008_tester_role_snapshots.sql`
> (one snapshot row per tester) and an SSH-only `tester-role` command (`show` / `apply` / `restore` of five fixed roles
> on one hand-kept allowlist of testers; every `apply` / `restore` is a production write). Committed `bcc9bf0`; ⚠️ **no
> profile deploy carries it yet** — that deploy (ruled urgent, mid-week) and the first run are verify task `0430` (open).
> The backup restore drill now compares **11** tables (`tester_role_snapshots` added; `verify.sql` and
> `profile-backup-restore-runbook.md` updated) — see [[tasks/profile-backup-restore-reproof-006]].

> 🆕 **2026-10-08 sync — S3b AND THE `0332` VOUCH ARE LIVE: profile `0.0.156-profile.4`** (commit `55598f2`), deployed
> by the owner Thu 2026-10-08, deploy record 06:41:41Z, a mid-week exception; **before** game `0.0.157`
> ([[tasks/authenticated-profile-read-live]], `0396`). A verified paid caller now reads `is_paid_citizen: true`; an
> unverified one still gets the S1 view. No migration changed. Watch: `/health` on `.4`, `/ready` 200, 0 error lines; logins
> over ~18 min `ok` 196 · `stale` 11; vouch counter `verified` 43 · `absent` 84 · no rejected outcome (the real read is
> `0405`). **Counters restarted at 06:41:41Z.** Rollback target `0.0.156-profile.3` (still on the box) — but with the
> `0397` client live, a server rollback also needs the client back or `citizenship_ui` off. ⚠️ Carried: one empty player
> row created under a Console snippet's unreplaced placeholder (not a real player) is still in the DB — removing it is
> the owner's call. Notes below saying S3b / `0332` are *not deployed* were true when written.
>
> 🆕 **2026-10-07 (later) sync (`077c9e3`) — the resolve route can now vouch for a session (task `0332`), committed,
> NOT deployed.** `POST /internal/v1/players/resolve` takes an optional `sessionToken` and replies an optional
> `verified` (new `src/profile-server/SessionVouch.ts`; ADR-124). The session secret stays on this box; the game box
> relays the token and holds it in memory only. New counter `geoconflict.profile.resolve.vouch{outcome}`. Deploy order:
> **this profile server first, then the game image.** Every perk stays open to unverified players. See [[tasks/join-token-identity-vouch]] and [[decisions/adr-124-join-token]].
>
> 🆕 **2026-10-07 sync (`03d027b`) — S3a IS LIVE: the profile server mints `vfy:true`.**
> - ✅ **DEPLOYED Wed 2026-10-07 (owner-run, a second mid-week exception): `0.0.156-profile.3`**, commit `71efd10`
>   (tagged; **`0340` only** — the delta from `.2` was exactly that one commit; `0250` S3b deliberately kept out).
>   Deploy record 07:10:45Z. Watch (~3 min, read-only): `/health` reports `.3`, `/ready` 200, `profile-api` healthy with
>   0 restarts / 0 error lines, `postgres` untouched, `/v1/login` 2xx only, no `sessionRejected`. **Owner's live check:
>   `vfy: true`.** Existing `vfy:false` tokens stay valid, so players become verified at their **next** login.
>   [[tasks/verified-login-enforce-live]] (`0395`), [[tasks/verified-login-enforce]] (`0340`).
> - ⛔ **Rollback target `0.0.156-profile.2`** (the `0391` image, keeps the 24 h window; confirmed still on the box).
>   **Never roll back to a pre-S2 build** — every verified token would turn invalid. ⚠️ Counters restarted at 07:10:45Z.
> - 📊 Before it, `0392` read ≈ 22.75 h of `.2` data: **stale 3.25 %** (was 33.8 %), `id_mismatch` 0.054 % —
>   [[tasks/post-24h-window-login-read]]. ⚠️ The owner's look and approval to enforce came **after** the deploy.
> - 🔑 **Session-secret rotation now also drops every verified session** (ADR-113's 2026-10-07 note); the client's
>   relogin re-verifies with a fresh signed call.
> - 🔨 **Still built, NOT deployed:** `0250` S3b (`6f4ab77`, in no release tag) — **no route reads `verified` in
>   production yet**; its deploy and check are `0396`. ⚠️ The first backup / `profile-checks` run on a new version
>   (2026-10-07 02:00Z / 08:00Z) are not recorded in this window's sources.
>
> 🆕 **2026-10-06 sync (`6f4ab77`) — one profile deploy, two builds waiting.**
> - ✅ **DEPLOYED Tue 2026-10-06 (owner-run, mid-week exception — ADR-122): `0.0.156-profile.2`**, commit `0aef613`
>   (code = `6eef01f`, **`0391` only**). The login signature window is now **24 h with the player id checked first**
>   ([[decisions/adr-121-login-signature-24h-window]], [[tasks/login-signature-24h-window]]); stale-age brackets re-cut.
>   `/health` ok, `/ready` 200, 0 warn / 0 error after deploy; one resolve warn during the restart, **no XP lost**.
>   Rollback target `0.0.156-profile.1` (safe, brings back 900 s). ⚠️ Counters restarted at deploy. Still shadow mode —
>   every session `vfy:false`.
> - 🔨 **Built, NOT deployed:** `0340` S3a — login mints `vfy:true`, `resolveCaller` reports `verified` (`71efd10`;
>   deploy + live check in `0395`; deploy it **alone**) — [[tasks/verified-login-enforce]]; and `0250` S3b — a verified
>   caller sees its own true XP, inbox keys and raw paid facts, everyone else the S1 view (`6f4ab77`; deploy in `0396`,
>   never in the same slot as `0340`) — [[tasks/authenticated-profile-read]]. ⇒ **No player is verified in production.**
> - `0297` closed 2026-10-05 — real purchases proven, construction `decoded_json` (n = 1), `/reconcile` never observed
>   and its check **waived, not verified** — [[tasks/paid-citizenship-test-buy]].
>
> 📝 **2026-10-04 (`72a223d`) — F-C (the unplanned Postgres 16.15 upgrade) now has a decided direction; nothing
> built.** Owner rulings: pin this box's Postgres (and every third-party image on it and on the telemetry box) by
> digest, and make each Postgres upgrade a deliberate, backup-first change with a restore drill against the new image
> — [[decisions/adr-120-third-party-images-digest-pinned]], ⚠️ **status `proposed`** (decision owner-ruled, wording not
> owner-signed). Tasks `0384` (lock) / `0385` (verify) / `0388` (quarterly bump) on the Backlog board, unscheduled.
> ⚠️ Until `0384` deploys, a profile deploy can still upgrade Postgres unchosen; and even after it, **the automatic
> rollback still does not cover Postgres**.
>
> 📌 **2026-10-02 (`957a56b`) — `0250` S1 deploy now on the board too.** The `0250` brief and its Sprint 7 row had
> still said S1 was *"NOT deployed"*; both now carry a dated correction (owner ruling *"Yes, correct it
> (Recommended)"*, from the 2026-10-02 deploy-readiness review): commit `68303d5` is in game tag `0.0.155`, and the
> 2026-09-29 profile deploy ran from a checkout holding it (re-checked by me: `68303d5` is an ancestor of `0.0.155`).
> This page already said S1 shipped (note below). 🚨 **Deployed, NOT verified in use** — the runbook has N2's game
> checks and N3.2 (citizen bell message) as *not reported*. `0250` stays `🚧 Blocked`; S3b waits on `0340`.
> See [[decisions/sprint-7]].
>
> 🆕 **2026-09-30 (`b434732`) — DEPLOYED 2026-09-29, and the first verified-identity code is on the box.**
>
> - **The Sprint 6 store changes above are now deployed** (telemetry → game → profile, 2026-09-29; see
>   [[systems/weekend-deploy-window]]): migration `007` applied; the dismiss route answers 401 without a session;
>   `0312`'s decide command approved one name in production; `0250` S1 and `0322`'s resolve field shipped.
>   ⚠️ The new code served ~11–16 s **before** `007` applied (4 `column … does not exist` errors, none after) —
>   filed as `0346` (apply migrations before the new code serves).
> - **Verified login, shadow mode (task `0325` S2 — [[tasks/verified-login-shadow-mode]], [[decisions/adr-116-verified-login]]):**
>   the login body accepts an optional Yandex `signature`; the session claim `vfy` is widened to a boolean but the
>   server **still mints only `vfy:false`**; each login's signature is classified into the metric
>   `geoconflict.profile.login.verification` (7 outcomes). The purchase key now also serves identity. First
>   minutes: `ok` and `stale` roughly half each — `0339` owns the watch. **S3a (minting `vfy:true`) is `0340`**,
>   gated on `0339` plus an owner approval. 🚨 **2026-10-01: `0339` FAILED — S2 exit not met** (≈ 68 % `ok`,
>   ≈ 32 % `stale` over ≈ 40 h, not falling; cause unknown — [[tasks/verified-login-live-check]]). `0340` waits on
>   `0366` (measure how old `stale` signatures are) first. **`0366` built 2026-10-01** (agent-closed — not
>   owner-verified; committed in `e581824`, **not deployed**): every `stale` login also counts an age bracket,
>   `geoconflict.profile.login.verification.stale_age` (label `bracket`, 8 fixed values) — [[tasks/stale-login-signature-age]].
> - ⛔ **Rollback rule from ADR-116:** once `0340` ships, never roll the profile server straight back to a
>   pre-S2 build — keep an S2-or-later image as the rollback target.
>
> 🆕 **2026-09-28 (`68303d5`) — Sprint 6 changes to the store, all built and committed, NONE recorded as deployed
> or verified live:**
>
> - **Migration `007_name_change_dismiss_and_clear.sql`** (task `0314`): `dismissed_at`, a nullable
>   `new_display_name`, a `cleared` status and a CHECK that a cleared row has no name. New route
>   `POST /v1/profile/name-change-dismiss`; `decision: "clear"` on the internal decide route frees an approved
>   name. **Deploy the profile server before the client.** [[tasks/name-change-dismiss-and-clear]]
> - **Operator decide command inside the image** (`npm run -s name-change:decide`, task `0312`) — the internal
>   token is read from the container and never printed. [[tasks/name-change-operator-decide-command]]
> - **The internal resolve reply carries the approved name** (`displayName`, three states, task `0322`) — the game
>   server swaps it in for other players at ADR-103 trust ([[decisions/adr-115-approved-name-in-matches]]).
> - **Name paths reviewed** (task `0307`): every name query uses placeholders — proven over real Postgres. 🔴
>   The pending name is still readable by anyone who can assert a player's Yandex id (`vfy:false` session).
>   [[tasks/player-name-path-security-review]]
> - **`0250` (authenticated profile read for paid entitlement) — 🚧 Blocked, NOT closed.** Its design report
>   (`ai-agents/knowledge-base/reports/2026-09-27-0250-authenticated-profile-read-design.md`, a proposal by
>   `fkit-architect`) found paid state leaking to any `vfy:false` caller through **four** channels, not one — the
>   profile read's `citizenship_earned_at`, `is_citizen` with `xp < 100`, the tenure-grant reply's true `xp`,
>   and the inbox's `citizenship_paid` template key (the strongest: permanent) — plus a polling residual (L5).
>   It recommends an **"equalized projection"** for unverified callers now, and **verified login** (Yandex signed
>   player data checked at `POST /v1/login`, minting `vfy:true` sessions) later. The client-side SDK purchase
>   read is **dead** — the citizenship purchase is consumed after the grant. Owner rulings 2026-09-27 (verbatim,
>   from the Sprint 6 board): D1 *"Raw facts: paid + date"* · D2 *"Paid only (Recommended)"* · D3 *"New task,
>   above 0250 (Recommended)"* ⇒ verified login filed as **`0325`** · D4 *"Accept all (Recommended)"* · D5 *"Fix
>   all 4 in 0250 (Recommended)"*. **Slice S1 (the leak fix) is built and reviewed** (*Ready to merge*) *(📌 since then:
>   deployed 2026-09-29, not verified in use — see the 2026-10-02 note at the top)* — its
>   known cost: a paid citizen under 100 XP sees **100 / 100** on an unverified read, and
>   `Citizenship:Earned:XP` is **dormant** ([[systems/analytics]]). S1's deploy is owner-run, **client first,
>   then profile server** (reversed, old clients drop the neutral inbox message). **S3b waits on `0325`**, itself
>   blocked on an owner-run S0 test *(superseded 2026-09-29: S0 passed; `0325` closed as the S2 build; S3b now waits on `0340`)*. The report also states that verified login alone does **not** reach the
>   game server — that needs `0332` (Sprint 7). ⚠️ `0250` is not paged (not done); recorded here from its report
>   and board row only.
>
> 🆕 **2026-09-26, later — CITIZENSHIP IS LIVE** (`CITIZENSHIP_CARD_ENABLED: true`, release `0.0.154`,
> [[tasks/citizenship-go-live]]). The store now holds real citizens: the **first paid purchases** (a real
> player's and the owner's test, both 200; `is_paid_citizen` set, processed-purchase row, intent marked
> used — [[tasks/citizenship-paid]]) and the **first earned citizen** (a seeded owner account, one real
> match — [[tasks/after-deploy-production-checks]]; its seed ledger row, game id starting `seed-`, stays
> as an audit record and must be excluded from match counts). A snapshot about 14:47 UTC: 105 purchase
> intents / 97 players, 2 used; 3 citizens (2 paid, 1 earned). 104 tenure grants by about 12:00 UTC.
> ⚠️ Live reconciliation is still unexercised (`0297`); paid state is still derivable from the public
> profile until `0250`. Claims below that the card is off are the pre-launch record.

## Summary

> # 🆕 UPDATED 2026-09-26 — THE GAME SERVER IS WIRED. REAL LOGINS AND REAL XP CREDITS ARE LANDING.
>
> The weekend deploy window ran on **2026-09-26** (release **`0.0.152`**; owner-executed, read by
> `fkit-lead`). ⇒ **The "STILL true" line at the end of the 2026-09-18 block below, and item 1 of the
> 2026-09-10 banner, are now history** (kept as written).
>
> - **XP crediting is live in production.** `PROFILE_INTERNAL_TOKEN` is set on the game side and
>   **equal** to the box's; `player_match_xp_credits` held **13 rows, 5 games, 13 XP** (1 XP per credit,
>   [[decisions/adr-111-xp-economy-rescale]]), **9 players** with XP > 0, **0** error-level profile
>   lines. See [[tasks/profile-p2-wire-game-server]] (`0217`) and
>   [[tasks/profile-identity-s3-game-server-resolve-and-credit]] (`0272`).
> - **Logins are landing.** **41 players / 41 identities** (0 before); the owner saw exactly one
>   `POST /v1/login` per logged-in load and none for guests. See
>   [[tasks/profile-identity-s4-client-login-session]] (`0273`). The identity epic is closed —
>   [[tasks/profile-identity-epic]].
> - 🚨 **The tenure-grant route is live on the box since W3** ⇒ **the ADR-112 claim-on-behalf risk is
>   OPEN from 2026-09-26**; `0268` closes it. See [[tasks/tenure-xp-grant]].
> - **Four secrets now persist on the box** — a deploy without them reuses the stored values and says
>   so; the rotation half has **no live-box evidence** (`0294`). See
>   [[tasks/profile-secret-persistence-value-parity]].
> - ⚠️ **Still NOT true:** players cannot **see** any of it — the citizenship card is still off
>   (`CITIZENSHIP_CARD_ENABLED: false`; the flip is `0065`). Every close above is **agent-closed — not
>   owner-verified**.
> - 👁️ **Watch items from the window:** **F-B** — two `players/resolve` calls stalled past the 10 s
>   timeout (retried, succeeded; no cause known); `credit batch failed after retries` in the game log means
>   **lost XP** and must stay 0. **F-C** — an image prune plus a compose re-pull **upgraded Postgres to
>   16.15 unplanned** (data intact; filed on `0219`, no fix decided). **F-A** — the profile image build is
>   fragile (`canvas` prebuild download; no Python in the base image). See
>   [[systems/weekend-deploy-window]].
>
> # 🆕 UPDATED 2026-09-18 — THIS BOX IS NOW THE PROJECT'S **ADMIN SERVER**, AND ITS SCHEMA WAS RE-KEYED
>
> Four things landed between 2026-09-13 and 2026-09-18 that change how this page must be read. **None of
> them makes the backend reach players** — that is still `0217`.
>
> **1. The identity reshape shipped.** [[decisions/adr-113-internal-player-id]]: profiles now have **our
> own random UUID `player_id`**; platform logins live in `player_identities`; **no public route accepts a
> player id**; `POST /v1/login` issues a **stateless 24 h HMAC session token**. Migration **`006` dropped
> every old table** and re-keyed every child table — 🚩 **`006` is deliberately NOT idempotent and carries
> a guard that refuses if any old table holds a row.** Slices: [[tasks/profile-identity-s1-database-rekeying]]
> (`0270`, deployed 2026-09-15) and [[tasks/profile-identity-s2-login-and-session-token]] (`0271`, proven
> live 2026-09-17). ⚠️ **The login route creates a profile for any id asserted, with NO per-IP limit** —
> owner-accepted, **monitoring instead**. 🔓 **And the token adds no security while identity is
> client-asserted.**
>
> **2. This box is the ADMIN server** — [[decisions/adr-114-admin-server-alert-relay]], owner-ruled. The
> **Uptrace→Telegram alert relay** runs here, behind the same `/internal/` boundary. 🚩 **The box may be
> RENAMED later; "admin" is the role, "profile" is only today's spelling.** See [[systems/alert-delivery]].
>
> **3. ✅ THE RESTORE PATH IS PROVEN ON THE SCHEMA THE BOX ACTUALLY RUNS** —
> [[tasks/profile-backup-restore-reproof-006]] (`0275`, `IDENTICAL`, 2026-09-16), and the **first-ever
> weekly copy was observed** ([[tasks/profile-weekly-backup-copy-verified]], `0241`). ⛔ **Do not read
> either as an RTO** (a 24 KB dump) and ⛔ **the SCHEDULE and the DATA are still proven SEPARATELY, never
> together** — every cron-produced object ever written is a dump of an empty database.
>
> **4. The `/internal/` allowlist had a hole and it is closed** —
> [[tasks/internal-path-case-variant-allowlist-bypass]] (`0276`): case-variant paths skipped the nginx
> allowlist entirely and reached `internalAuth`. ⚠️ **A lost layer, not an open door** — the token always
> fails closed.
>
> ⛔ **What is STILL true: the database holds ZERO real rows, no player has used any of this, and the game
> server is not wired (`0217`).**

> # 🔴 READ FIRST — UPDATED 2026-09-10. THE BOX IS LIVE. THE BACKEND IS **NOT** REACHING PLAYERS.
>
> **Task `0215` closed 2026-09-10** (`✅ Done (agent-closed — not owner-verified)`). A read-only
> inventory found the box **already live and healthy**, and the **owner ruled ADOPT** — re-provision
> in place, **NO WIPE**. The only destructive act was destroying the **Postgres data volume** to
> rotate `POSTGRES_PASSWORD` at `initdb`, owner-ruled, with all four tables re-verified at **0 rows at
> execution time**. **The banner below is the record of the period when this was unknown — read it as
> history.**
>
> ## ✅ What is now verified (lead-verified, independently of the deploy's own banner)
>
> - `/health` → **200**, body `{"status":"ok"}`, over a **valid** Let's Encrypt certificate (no `-k`).
> - `/ready` → **200**, body `{"status":"ready"}`. It is **DB-backed**, so this proves the API
>   authenticated to Postgres with the **new** password on the **fresh** volume.
> - **All four migrations recorded** — `001`–`004`, applied fresh in one pass.
> - Both compose services healthy; image **`@sha256`-digest-pinned**; swap active with
>   `vm.swappiness=10`; `ufw` allowing **exactly** 22/80/443; no DB password or env path in any process
>   argv; the obsolete `.id_pepper` removed.
> - Every regenerable secret is **new** — `age` keypair (custody **proven** by decrypting a copy
>   retrieved *from storage*), an explicitly-generated `PROFILE_INTERNAL_TOKEN` recorded for `0217`,
>   a new scoped S3 key, a new `POSTGRES_PASSWORD`, and `PROFILE_ID_PEPPER` **deleted**.
> - The Let's Encrypt certificate was **PRESERVED byte-identical** — no rate-limit spent against the
>   main domain's shared limit. Task `0216` separately proved the box can complete a **full ACME
>   HTTP-01 challenge** against LE **staging**, hooks and all.
> - RU residency verified 2026-09-10 by IP geolocation (Moscow, reg.ru, three corroborating signals).
>
> ## 🚨 What is STILL NOT TRUE — these are what will mislead you now
>
> 1. 🔴 **THE PROFILE BACKEND IS NOT DEPLOYED TO PLAYERS, AND THE GAME SERVER IS NOT WIRED TO IT.** 📌 *2026-10-08 lint: now history — `0217` wired the game server 2026-09-26 (release `0.0.152`): real logins and XP credits land in production, and citizenship went live the same day (`0.0.154`).*
>    `0217` is **open**. **No credit or upsert call path is live**, and the profile database holds
>    **zero citizen rows** — so `client.isCitizen` cannot become `true` anywhere.
> 2. ~~🔴 **THE RESTORE PATH HAS NEVER BEEN TESTED.**~~ ✅ **CORRECTED 2026-09-11 — A BACKUP RESTORES.
>    Proven twice by task `0218`** against non-empty data: into a throwaway database, and — **for the
>    first time ever** — **into the LIVE database in place**. Both `IDENTICAL` on row counts, content
>    digests, both sequences, schema shape and three behavioural checks. The nightly **schedule** also
>    fires, on three independent signals.
>    ⛔ **DO NOT SHORTEN THIS TO "BACKUPS WORK". The SCHEDULE and the DATA are proven SEPARATELY,
>    NEVER TOGETHER** — every cron-produced object that has ever existed is a dump of an **empty**
>    database; the only non-empty backup was **hand-run**. ⛔ The measured RTOs (0.374 s / 0.435 s) are
>    on **76 rows** and **do not extrapolate**; the **weekly-copy path has never run** (`0241`, first
>    attempt Sunday 2026-09-13); backup history in this bucket is **thin** — two objects before the
>    drill, only one cron-produced. ⚠️ **`0218` closed with EIGHT residuals — not a clean sweep.**
>    Full record: [[tasks/profile-durability-restore-drill]].
> 3. 🔴 **`0216` PROVED CAPABILITY, NOT MONITORING.** **Nothing reads the certificate renewal log**
>    (`0219`, open), so a break between now and the twice-daily renewal window (~2026-10-21) fails
>    **silently** until the certificate expires **2026-11-20**.
>    📌 *2026-10-09 sync: `0219`'s G3/G4 deferral is **LIFTED** (owner ruling *"Yes, un-pause in Sprint 8 (Recommended)"*): `0219` moved to Sprint 8 (rank 24, `🔄 In progress`) to switch on and test the server-down and backups-stopped alarms. Until that is done the fuse is **still unwatched**, and Sprint 8 is not started ([[decisions/sprint-8]]).*
>    📌 *2026-10-16 sync: the fuse is now **watched, by email**: `profile-checks.sh` reads the renewal log, and `0219`'s
>    B7 drill (2026-10-15) made a failed renewal and the cert-expiry threshold fire on purpose — both alerts seen arriving
>    in the owner's inbox. ⚠️ B7(b) (no renewal attempt for too long) owner-skipped, not passed. "Fails silently" above is
>    history. See the 2026-10-16 note at the top of this page.*
> 4. 🔴 **Two silent barriers still sit on the credit path** and neither reveals the other: the
>    persisted `/opt/profile/.internal_token` now holds a **stale, superseded** value that a
>    blank-valued future deploy would silently re-adopt (→ 401 on every credit call, XP **lost, not
>    queued**) — flagged to `0220`; and the `/internal/` nginx allowlist is **still the June game-prod
>    egress IP** (→ a silent 403 behind that 401) — `0217` owns verifying it.
> 5. ⚠️ **`ufw` default-deny-incoming was NOT re-verified** post-deploy; it is carried forward from the
>    pre-deploy inventory. **B4's historical half — has a backup ever completed before? — stays
>    UNKNOWN**, answered forward rather than backward.
>
> 🔴 **STORAGE, CORRECTED 2026-09-08 (owner ruling): the S3 bucket is NOT reused.** A **brand-new,
> clean bucket** was created; this supersedes the 2026-09-04 reuse ruling **as to the bucket only** —
> the **VPS half is unchanged**. The owner had already deleted the old bucket. **All six backup values
> are new.** ~~`0222`'s question **reshaped and is still UNANSWERED and the owner's**, and **the old S3
> access key still has to be revoked at the provider.**~~
>
> ✅ **BOTH CLAUSES CORRECTED — struck above, not deleted.** **(1) `0222`'s question was ANSWERED AND
> CLOSED 2026-09-10:** the owner abandoned the old bucket entirely and had **already deleted it**, and
> 🚨 **the premise was RETRACTED — the bucket was EMPTY and always had been, so the "permanently
> unreadable objects" it was about NEVER EXISTED** (⛔ objects only; the lost old `age` private identity
> is unchanged). **(2) 🔒 THE REVOCATION IS CLOSED BY OWNER DECISION, 2026-09-11 — ⛔ IT WAS NOT
> SATISFIED.** Owner, live in the lead session, verbatim: *"Forget about the old S3 keys, mark this task
> as cancelled."* The revocation will **deliberately not be done**. ⛔ **Not outstanding work, not a
> task, not to be re-raised.** ⚠️ **There was no open task to cancel** — it was never re-filed as its
> own brief after `0222` closed, so the ruling is recorded against the residual in `0222`'s brief;
> **`0222` was already `✅ Done` and stays Done — no task file moved, no mover skill invoked.**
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
> 📌 **Sprint 4 work order for the remaining phases, OWNER-RULED 2026-09-10: `0218` → `0219` → `0217`.**
> 🚨 **This runs P2 after P3 and P4 — the epic's own P-numbering is deliberately inverted. ⛔ Do not
> "fix" it back.** Reasoning in [[decisions/sprint-4]].
> ✅ **`0218` RAN AND CLOSED 2026-09-11** (`✅ Done (agent-closed — not owner-verified)`, eight
> residuals). **`0219` is next.**
>
> 🚨 **`0219` NOW READS AS FULLY BLOCKED ON ANY DEPENDENCY-AWARE VIEW. IT IS NOT.** On an owner ruling
> of **2026-09-11**, task **`0241`** (verify the first-ever weekly backup copy) was made a **canonical
> `Depends on` entry** of `0219` — the producer had deliberately left it as prose, was overruled, and
> ⛔ **the ruling changed the RECORDED FORM of the dependency and nothing else.** **What `0241`
> actually gates is ONE HALF OF ONE ITEM:** the **weekly-copy** half of `0219`'s backup-freshness
> work. ✅ **Container log rotation, image prune, the external uptime check and the DAILY-object half
> of backup freshness are all startable today.** ⛔ **Do not park the whole task on the strength of a
> "blocked" badge — that is the exact failure this note exists to prevent.** Practical scale: `0241`
> becomes actionable **Sunday 2026-09-13** and is a single observation taking minutes.
>
> Full records: [[tasks/profile-box-adopt-and-reprovision]],
> [[tasks/profile-le-certificate-renewal-proof]], [[tasks/profile-durability-restore-drill]].
>
> 🔴 **READ FIRST — HARDWARE EXISTS; ITS STATE IS UNKNOWN (owner-ruled 2026-09-04).**
> ⚠️ **This banner SUPERSEDES an earlier same-day annotation on this page that read "THERE IS NO
> PROFILE HOST". That wording overstated the owner's position and has been withdrawn.** Two owner
> rulings, both given live in session on 2026-09-04, are **both true and neither is discarded**:
> first *"We don't have ANY profile-related VPS yet, we would need to have a full-scale setup for it
> (whatever is needed)"*; then, on a direct follow-up, *"We don't need to cancel any billings, the VPS
> and S3 I created will be reused."* The reconciliation that stands, and the wording to reuse:
>
> 🔴 **A profile VPS and an S3 bucket PHYSICALLY EXIST and are REUSED IN PLACE. What is on them —
> provisioning state, what runs, what the bucket holds — is UNKNOWN AND UNVERIFIED. Hardware
> existence and provisioning state are two different facts, and only the first one is known.**
>
> ⛔ **The backend WAS built** — the service code, the Docker image, `setup-profile.sh` (~1,025 lines,
> provisions a bare box *and* deploys the stack; **idempotent and safe to re-run**),
> `build-deploy-profile.sh`, the backup script with a scripted restore path, and a complete operator
> runbook **all exist and are sound**. ⚠️ **Every "on the real box", "200/TLS verified", "503s in
> production" statement on this page and on every page it links to is UNVERIFIED — not disproven, and
> no longer claimable.** 🔴 **ONE OF THEM HAS SINCE BEEN ACTIVELY DISPROVEN, 2026-09-19 — the payments
> "every `/v1/payments/*` route 503s" claim.** A read-only check on the box found a **non-empty**
> `YANDEX_PAYMENTS_SECRET` (length 32, content never read) and **404, not 503**, on a missing sub-path
> under the prefix. ⚠️ **That settles presence only — correctness unproven, no real purchase exercised,
> ~~provenance unverified~~** ✅ **PROVENANCE ANSWERED 2026-09-20 — OWNER-ATTESTED: the owner set the real
> Yandex per-game key themselves** (*"that's the real Yandex key, I set it."*, given live via
> `AskUserQuestion`). 🚨 **OWNER-ATTESTED, NOT REPO-VERIFIED — a deploy leaves no artifact in git, so
> nothing here can confirm it; same standing as the 2026-09-12 key-issuance ruling.** ⛔ **It still does
> NOT show the value is correct and it clears NOTHING — no signed payload, no real purchase.** ⇒ ⚠️ **the
> claim moves from *unverified* to *wrong*, not to *fine*, and the 🔒 length-only rule is unchanged.** 🔴 **"Clean slate" now means WIPE AND REBUILD ONTO THE EXISTING RESOURCES,
> not procure new ones** — tasks **`0213` (epic) through `0222`, plus `0201`**, all on Sprint 4, with
> `0215` inspecting the existing box before anything else. The owner's own *"I think I am completely
> lost here about what was done and what wasn't"* **is** the honest state of the provisioning, and
> **that uncertainty is itself the fact recorded here** — not a claim in either direction. Grounding:
> `ai-agents/knowledge-base/reports/2026-09-04-profile-backend-clean-slate-survey.md` (§0 the
> reconciliation, §5 the UNKNOWN-state table, §13 the correction to the corrections).
> ⚠️ **Stated as inference, not fact:** match-end XP crediting has **almost certainly never worked in
> production** — `0062` exists precisely because `PROFILE_INTERNAL_TOKEN` never reached the production
> game server. Nobody measured it; do not upgrade it to a measurement.
>
> ---
>
> ### 🔴 THIRD OWNER POSITION, 2026-09-07 — it SHARPENS the reframe above, it does not replace it
>
> **Owner, verbatim, given live in session:** *"I have the VPS, but I need to re-du the setup of it from the scratch, probably all the keys"* [sic — *"re-du"* = **redo**].
>
> **Three dated positions now exist and ALL THREE are kept:**
>
> | Date | Position | Standing |
> |---|---|---|
> | 2026-09-04 (first) | *"We don't have ANY profile-related VPS yet"* | ⛔ **Superseded.** Do not act on it — and do not read it as a lie; it is recorded and dated. |
> | 2026-09-04 (second) | *"the VPS and S3 I created will be reused"* — *"Both exist — reuse them in place"* | ✅ **Stands.** |
> | **2026-09-07** | **The VPS exists — AND its setup and keys are to be redone from scratch** | ✅ **Current. It ADDS to the second; it does not replace it.** |
>
> - ✅ **The box's EXISTENCE is confirmed a second time. That fact is settled.**
> - 🚨 **Nothing currently ON the box may be assumed working, correct, or trusted.** *"What is on them is UNKNOWN"* was a statement of ignorance; **this makes it a directive** — the installed state is being wiped regardless of what inspection finds.
> - ⇒ **`0215`'s verification splits, and only half stays load-bearing.** **Hardware / plan facts** — vCPU, RAM, disk, region, IP, provider — ✅ **still gate a resize**; a redo does not change the machine's spec. **Installed / provisioned state** — what runs, what config is present, what secrets sit there — ⚠️ **downgraded to INVENTORY, not a gate.** Record it (the owner's *"I am completely lost about what was done"* still deserves an answer), but **build no decision on it — it is about to be erased.**
> - ⚠️ **"probably all the keys" is the OWNER'S OWN HEDGE and is reproduced as such.** It is **not** a settled instruction to rotate every key. Key re-issue and old-credential revocation are already scoped: `0218` (the new `age` keypair and its custody) and ~~`0222` (revoke the old access key **at the provider**, not merely overwrite it locally)~~ 🔒 **CORRECTED 2026-09-11 — struck, not deleted: `0222`'s revocation is CLOSED BY OWNER DECISION and will DELIBERATELY NOT be done.** ⛔ **It was NOT satisfied** — the key was **never revoked at the provider** and **nobody ever established its scope**. See [[tasks/profile-cleanup-obsolete-secrets]] and the storage banner at the top of this page.
> - **No new brief was created for this ruling** — `0213`'s P1–P7 chain already covers *wipe, re-provision in place, re-issue*.
> - ~~📌 **The `0222` old-bucket-objects decision is UNAFFECTED and still OPEN.** Redoing the box's keys says nothing about the fate of the pre-existing encrypted objects in the reused bucket, whose `age` private identity has no recorded home.~~ ✅ **CLOSED 2026-09-10 — struck, not deleted.** The owner abandoned and had **already deleted** the old bucket, and 🚨 **the premise was RETRACTED: the bucket was EMPTY and always had been — those objects NEVER EXISTED.** ⛔ **Retraction covers the objects only** — the lost old `age` private identity is unchanged, and that is luck, not a control. See [[tasks/profile-cleanup-obsolete-secrets]].
>
> ### 🚩 `PROFILE_INTERNAL_TOKEN` IS DELIBERATELY BLANK IN PRODUCTION — and the local `.env.prod` is not
>
> ⚠️ **Recorded 2026-09-04 as a design input, not a defect report.** `0062`'s fix forwards the variable correctly (`deploy.sh:312`), but **the owner intentionally blanks its value before a prod release** to keep citizenship logic switched off until citizenship is ready and the profile VPS work is done. Owner, verbatim: *"I probably will keep it blank again, because the citizenship is not fully ready to be deployed yet and we need to do some additional work in terms of the profile VPS setup."* ⇒ **"forwarded but empty" is, for this one variable, an *intended* state right now**, and a naive non-empty check would fight it. `0064`'s guard must distinguish *required non-empty* from *deliberately blank for now*.
>
> 🚩 **The mirror risk is the more dangerous one, and it aims at whoever runs the next production deploy.** The local `.env.prod` currently holds a **non-empty** value, so **a deploy run as things stand would push a real token and silently re-enable profile upsert and match-XP crediting in production, ahead of citizenship go-live.** ⚠️ **Blanking it is a manual step with no automated guard.** ⛔ **`npm run check:config-parity` does NOT catch this** — Phase 1 compares variable **names only**, and this variable *is* forwarded correctly. Catching a value that is present when it should be blank is a **Phase 2** concern and does not exist yet. `0054`'s client flag hides the citizenship *card*, not the server-side crediting.
>
> ⇒ **`0062`'s D2 check ran 2026-09-04 against the live prod container and read the token EMPTY — that result is INCONCLUSIVE**, because the owner blanked it deliberately. **The fix has never been exercised with a real value.** `0017` and `0065` therefore wait on **citizenship readiness + the profile VPS work**, ⛔ **not** on someone running `0062`'s verification.
>
> 🔄 **UPDATED 2026-09-23 — `0062`, `0017` and `0012` are CLOSED `(agent-closed — not owner-verified)`** on an owner ruling, as built + reviewed. ⛔ **Nothing about this store's production state changed** — their production checks moved to task `0296` (Sprint 5): **section A** after the deploy window that sets the token non-empty, **section B** after the `CITIZENSHIP_CARD_ENABLED` flip owned by `0065` §6. `0065` now waits on `0296` and `0195`. The forget-risk above now sits at the top of `0296`. See [[tasks/forward-profile-internal-token]].

The player profile store is the Sprint 4 backend foundation for persistent XP, citizenship state, display names, and future paid entitlements. ~~It runs as a dedicated profile API and Postgres stack on a reg.ru VPS at `api.geoconflict.ru`~~ 🔴 **CORRECTED 2026-09-04 — whether that stack is running is UNVERIFIED; see the banner above.** The VPS and the DNS record exist and are being reused; what is provisioned on the box is unknown until `0215` inspects it. ⚠️ **A DNS record resolving proves NOTHING about a server running** — DNS resolution is not a health check. The system is **designed and scripted** to run as a dedicated profile API and Postgres stack on a reg.ru VPS, and the wipe-and-rebuild stands exactly that shape up again **on the existing box**; game servers call the API instead of connecting to Postgres directly.

🔴 **The `api.` subdomain is architecturally required, not incidental (owner, 2026-09-04):** Yandex Games permits only **ONE main domain** for an iframe game, so everything must route through subdomains of that domain. The profile API is therefore **structurally required** to live on a subdomain of the game's domain. The owner has ruled to **reuse the existing hostname** rather than cut a new one; this is not a convenience choice and should not be re-opened as one.

Sources: `ai-agents/knowledge-base/s4-preexisting-infra-impact-2026-06-24.md`, `ai-agents/tasks/done/0185-profile-05-backend-db-api/brief.md`, `ai-agents/tasks/done/0188-profile-06-match-end-crediting/brief.md`, `ai-agents/tasks/done/0189-postgres-backup-routine/brief.md`, `ai-agents/knowledge-base/profile-backup-restore-runbook.md`, `ai-agents/tasks/done/0191-citizenship-xp-progress-ui/brief.md`

## Architecture

- **Shared contract**: [[tasks/profile-schema-contract]] defines `PlayerProfile` v1 and `migrateProfile()` in `src/core/profile/PlayerProfile.ts`.
- **Dedicated host**: T4 slices built the profile-service liveness endpoint, public API URL config, Docker image, VPS provisioning, digest-based deploy, on-box compose lifecycle, secret scan, deploy hardening, game-server env propagation, and operator bring-up. 🔴 **2026-09-04: all of that MACHINERY exists and is sound; whether any of it is currently STOOD UP on the host is UNVERIFIED.** The host exists and is reused in place; its provisioning state is unknown until `0215` inspects it. The scripts are the asset the wipe-and-rebuild reuses — see the banner in *Summary*.
- **DB/API**: T5 adds Postgres migrations, a `PlayerProfileRepository`, client `GET /v1/profile`, internal `POST /internal/v1/credit`, and DB-backed `GET /ready`.
- **Match-end crediting**: [[tasks/profile-match-end-crediting]] adds the game-server T6 path that accepts client participation summaries, applies server-side qualification, and calls the internal profile credit endpoint fail-soft.
- **Backups**: [[tasks/postgres-backup-routine]] adds the T8 daily `pg_dump -Fc` path, age encryption, verified off-box S3 upload, restore command, retention, and machine-readable backup marker.
- **Profile read UI**: [[tasks/citizenship-xp-progress-ui]] reads the public `GET /v1/profile` projection from the client citizenship card and maps it to the XP/citizenship view model.
- **Storage strategy**: [[decisions/profile-storage-strategy]] chose typed Postgres columns plus `extra jsonb`, with `xp bigint`, `persistent_id text`, DB-level paid/citizenship invariants, and future-aware tables for names/cosmetics.
- **Payments endpoints**: [[tasks/yandex-payments-implementation]] (0019) added `POST /v1/payments/yandex/{intent,complete,reconcile}` to the profile server, with migration 002 (`purchase_intents`, `processed_purchases`), HMAC signature verification, and the sole-authority rule that only a verified purchase token can set `is_paid_citizen` — `upsertProfile` and `/internal/v1/credit` never touch paid state. Fail-closed 503 until `YANDEX_PAYMENTS_SECRET` is provisioned — **that code behaviour is unchanged and still correct**. 🔴 **CORRECTED 2026-09-19: the BOX is no longer in that state.** A non-empty value (length 32, content never read) is present in the running container, a `POST` to a non-existent sub-path under `/v1/payments/` on the loopback answers **404, not 503**, and `payments endpoints disabled` appears **0 times** in the logs. 🚨 **Presence is ALL that settles** — the value's correctness is unproven and **no real purchase was exercised**; ⚠️ **provenance unverified — NOT evidence that `0014` issued the per-game key.**
- **Personal inbox (task `0012`, built 2026-08-26, closed 2026-09-23 agent-closed — not launched; see [[tasks/personal-inbox]])**: migration `003_player_messages.sql` adds `player_messages` (`id bigserial` PK, FK `yandex_player_id` → `player_profiles` `ON DELETE CASCADE`; `template_key` + `template_params jsonb` for system sends rendered client-side from `inbox.templates.<key>`, or literal `title` / `body` for admin sends; `sent_at`, `read_at`; check constraints `chk_message_content` — template **or** title+body — and `chk_read_after_sent`). Routes: `GET /v1/messages?yandexPlayerId=` and `PATCH /v1/messages/read` (both unauthenticated, on the ADR-103 client-asserted-ID funnel, sharing the 60 req/min limiter; **`403 not_citizen`** for non-citizens **and** missing profiles, gated in SQL) plus internal `POST /internal/v1/messages/send`. **`InboxRepository.ts` is the only reader and writer of that table**, and both post-commit citizenship seams — `PlayerProfileRepository.afterCitizenshipEarned` and `PaymentsRepository.afterPaidPurchaseGranted` — send through its `InboxSender` interface, which **contractually never throws**, so an inbox failure cannot break a grant. See [[features/announcements]].
- **Name change (task `0067`, built 2026-08-28; code deployed 2026-08-29 in release `362a2f9`, but nothing about it has run — the UI has still never been seen in a browser, `CITIZENSHIP_CARD_ENABLED` is `false`, and `PROFILE_INTERNAL_TOKEN` was deliberately left blank so the game server's profile calls no-op)**: migration `004_name_change.sql` adds `rejection_reason` + `decided_at` to `player_name_history`, a **partial unique index** enforcing one pending request per player, and a latest-request index. Routes: `POST /v1/profile/name-change-request` and `POST /v1/profile/name-change-cancel` (player, citizen-gated **in SQL**, 30/min per IP) plus internal `POST /internal/v1/name-change/decide` (`internalAuth`, no CORS). `NameChangeRepository.ts` is the data layer; `src/core/validations/usernameRules.ts` is the dependency-free extraction that lets the profile server share the in-game validator; `src/core/notifications/TelegramNotifier.ts` is the shared operator-notification helper. `PublicPlayerProfileSchema` gains an optional `name_change` projection, and `GET /v1/profile` **degrades rather than 500s** if that lookup fails, because it drives the whole citizenship card. See [[tasks/citizenship-name-change]].
- **Citizen flag on the game path (task `0068`, built 2026-08-28; code deployed 2026-08-29 in `362a2f9` — no profile writes reach the DB in production yet, so no player is a citizen there to flag)**: `upsertProfile` on the game server now returns the profile row's `is_citizen`, which `GameServer` attaches to `Client` and freezes onto the match roster at `start()` and onto the 1 Hz lobby-poll payload at `gameInfo()`. **The profile server's SQL is the sole authority for that flag** — never a value read back off a game record. See [[tasks/citizen-verified-icon]].
- **Runtime boundary**: game servers should credit via the profile API using service auth and IP allowlisting; they should not hold direct profile DB credentials.
- **Guest path**: the T2/T7 guest-first flow is cancelled. Profile XP is authenticated-only through the T6 server-side crediting path.

## Gotchas / Known Issues

### 2026-11-09 — two maintenance failures with healthy API monitors

Source: `ai-agents/knowledge-base/reports/2026-11-09-profile-daily-checks-incident.md` — *Pending reboot*,
*Telegram proxy failure*, *Next actions and verification* (read-only live observations, not re-run by the wiki).

- `/var/run/reboot-required` dates to **2026-11-03 06:38:58 UTC**. Running kernel `7.0.0-38-generic`;
  installed `7.0.0-42-generic`. Automatic reboot is deliberately disabled on this single-server deployment;
  the check correctly remains failed until a maintenance reboot clears it.
- The digest's last successful delivery was **November 4, 04:00 UTC**; its success marker was **123 hours old**,
  beyond the 26-hour limit. Cron ran, but notification delivery failed. Container probes found the configured
  Telegram proxy unreachable while direct HTTPS worked; details and delivery-proof limits: [[systems/alert-delivery]].
- Other November 9 checks passed: daily backup marker and matching off-box object, weekly copy, renewal
  attempt/errors, certificate validity, off-box configuration, disk use (22%), player growth, alert-path reachability
  and the monitoring channel's `delivering` record. The last two **do not prove Telegram delivery**.
- Next: inspect and restore proxy reachability; schedule a short maintenance reboot; then verify actual Telegram
  delivery and a fresh digest marker, run the checker for a success heartbeat, and confirm Better Stack closure.
  **Proxy-host cause and exact Better Stack incident state/closure remain unverified**; its live UI was not opened.
  The earlier open-incident/later-failure trap recorded above remains relevant, without proving it happened this time.

### Earlier findings

- The Yandex ID carried through match join is still an unsigned client-provided value. Earned-XP crediting must either accept that risk for non-monetary XP or add signed identity plumbing; paid state relies on Yandex Payments HMAC verification, implemented in 0019 but not yet live-verified (no secret key until catalog approval). 📌 *2026-10-08 lint: now history — the key is on the box (owner-set, 2026-09-20), paid citizenship went live 2026-09-26, and `0297` proved real purchases (closed 2026-10-05; HMAC construction `decoded_json`, n = 1; reconciliation and catalog checks waived by the owner, not verified).*
- `PROFILE_API_URL` has to be present in the game-server deploy environment or `/api/env.profileApiUrl` stays empty. T4h is the completed fix for that deploy gap.
- Profile outages must not stop active matches. T6 keeps match-end crediting fail-soft: after bounded retries, credits may be dropped rather than blocking winner handling or cleanup.
- The duplicate backup-task conflict is resolved as of 2026-06-29 and canonical T8 is now done. Off-box backup activation is fail-closed: missing or partial `PROFILE_BACKUP_*` config keeps first deploys on local weekly dumps, but an already off-box-configured box refuses a silent downgrade unless `PROFILE_BACKUP_DISABLE_OFFBOX=1` is explicit.
- ✅ **UPDATED 2026-09-11 — READ THIS BEFORE THE HISTORY BELOW IT.** Task `0218` ran the durability drill: **a backup RESTORES against non-empty data — proven twice**, into a throwaway database and **into the live database in place**, both `IDENTICAL` on counts, content digests, both sequences, schema shape and three behavioural checks. The nightly **schedule fires** too, on three independent signals. ⛔ **But the SCHEDULE and the DATA are proven SEPARATELY, NEVER TOGETHER** — every cron-produced object that has ever existed is a dump of an **empty** database, and the only non-empty backup was **hand-run**. ⛔ The RTOs are on **76 rows** and **do not extrapolate**; the **weekly-copy path has never run** (`0241`); backup history in this bucket is **thin** and was **misread once already**. **Nothing still reads the backup-freshness marker** — `0219` owns that and is open. Full record: [[tasks/profile-durability-restore-drill]]. **The original entry is kept below as history.**
- ~~The first restore drill used an empty production DB. Restore mechanics were verified, but a non-empty data round-trip should be rerun once real profiles/entitlements exist.~~ 🔴 **2026-09-04: WHETHER ANY BACKUP IS RUNNING IS UNKNOWN.** ⚠️ *(This corrects an earlier same-day annotation here that asserted "NO BACKUPS ARE RUNNING — there is no box to run them on"; the box exists, so that assertion was an overstatement.)* The box and the bucket exist and are reused in place; whether a backup has ever completed, and when, is one of the UNKNOWN fields `0215` must read (`last-backup.json`), as is what objects the bucket holds. ~~The drill's own command line no longer works (it predates the restore path's default-deny guard).~~ ⛔ **REFUTED BY EXECUTION 2026-09-11: the CURRENTLY DOCUMENTED drill line ran verbatim and succeeded**, default-deny override included. The narrower true claim — that the *2026-07-01* drill's line differed from what is documented now — was **overstated** into "the documented line is broken". 🔧 **Two REAL runbook defects were found instead:** a **docker network name that does not exist on the box**, and a live-recovery example that **embedded the real database password in a URL**. Both fixed; the password-free local-socket target is now the documented form. The survey also records that **nothing reads the backup-freshness marker and no monitoring or alerting of any kind exists**, so a backup that stops would be invisible while retention keeps pruning. The durability phase (`0218`) owns proving restore against non-empty data, and Q3 — **who holds the new `age` private key, where it lives, and where the second copy is** — must be answered **before the first backup runs**.

  🚨 **STALE AS WRITTEN — CORRECTED 2026-09-11 BY THIS LINT. READ THIS BEFORE THE PARAGRAPH BELOW IT.** Three of its premises are dead: **(1)** the bucket is **NOT reused** — a **brand-new, clean bucket** was created (owner ruling **2026-09-08**, superseding the 2026-09-04 reuse ruling **as to the bucket only**; ✅ the **VPS half is unchanged and still reused in place**); **(2)** the old bucket's encrypted objects **NEVER EXISTED** — premise **RETRACTED, not superseded**, 2026-09-10: the owner had already deleted the old bucket and it **was EMPTY and always had been**; **(3)** **`0222` IS CLOSED** (`✅ Done (agent-closed — not owner-verified)`), so the *"purge or keep?"* decision is **history, not a live owner decision.** 🔒 **And the old S3 access key's revocation is CLOSED BY OWNER DECISION 2026-09-11 — DELIBERATELY NOT DONE.** ⛔ **It is NOT "revoked", NOT "resolved", NOT "no longer live", and NOT outstanding work** — the key was never revoked at the provider and its scope was never established; the objection was **OVERRULED TWICE**. ⛔ **A decision not to act is not the risk not existing.** ⚠️ **DO NOT EXTEND THE RETRACTION BEYOND THE OBJECTS: the lost OLD `age` private identity is UNCHANGED and was protecting nothing — that is luck, not a control.** See [[tasks/profile-cleanup-obsolete-secrets]] and [[tasks/profile-durability-restore-drill]]. **The original paragraph is kept below as history, struck, not deleted.**

  ~~🔴 **The `age`-key question is RE-OPENED as a live owner decision (2026-09-04).** ⚠️ *(It had been recorded on this page's first same-day pass as closed by the clean-slate ruling — that was premature and is corrected here rather than quietly dropped.)* **Because the bucket is reused rather than replaced, any pre-existing encrypted objects are still sitting in it.** Those objects were encrypted to an `age` recipient whose private identity **has no recorded home** — every reference in the repo is policy: no vault, no entry, no custodian, no second copy, no readability check — and **when asked on 2026-09-04 what the `age` key was, the owner did not know.** ⇒ **Without that private identity those objects are permanently unreadable**, and they are dead weight in a bucket that is being paid for. The open decision — **purge them, or keep them pending a search for the old key?** — is tracked in **`0222`**. Everything about the **new** key stays with `0218`.~~ ⚠️ **One clause SURVIVES the strike intact: *"when asked on 2026-09-04 what the `age` key was, the owner did not know."* That is the design defect `0218` existed to close, and it stands.**
- 152-ФЗ compliance is unresolved after the hash-based avoidance plan was cancelled. See [[decisions/personal-data-152fz-compliance]].
- 🚨 ~~**Every payments route returns 503 on the real box (verified 2026-08-28, task `0195`)**~~ 🔴 **REFRAMED 2026-09-04 — "verified on the real box" is UNVERIFIED: nobody has confirmed what is running on that box.** ⚠️ *(This corrects an earlier same-day annotation here that said "there is no real box" — the box exists; what is on it is unknown.)* ⛔ **`0195`'s CODE FIX STANDS and is NOT under question**; what is corrected is only its *production narrative*. The route behaviour below is what the code does with an empty variable, and it holds wherever a box carries an empty value. Original text, kept:
  **Every payments route returns 503 (verified 2026-08-28, task `0195`)**: `build-deploy-profile.sh`'s staged-export block omits `YANDEX_PAYMENTS_SECRET`, so `setup-profile.sh`'s `${YANDEX_PAYMENTS_SECRET:-}` writes it **empty** into `profile.env` and the `paymentsEnabled` middleware 503s `/v1/payments/*` wholesale — true since `0019` shipped. `example.env.profile` does not document the variable at all, so an operator has no way to learn it is a deploy input. **Third instance of the config-parity class and the first outside `deploy.sh`** — see [[decisions/config-parity-failure-class]]. Blocks `0065`. 🔧 **Updated 2026-09-02 — the DEPLOY SCRIPT is fixed; the ROUTES STILL 503.** `0195` shipped 2026-09-01 (the variable joins the staged-export block; `example.env.profile` now documents it) and closed as **built + Deferred Live Tail, agent-closed and not owner-verified**. ~~**`0014` has not issued the per-game key**, so the value lands **empty** on the box and `/v1/payments/*` correctly keeps failing closed. **A profile deploy carried out today changes nothing observable here.**~~ 🔴 **STRUCK 2026-09-19 — FALSE OF THE BOX AS IT STANDS.** Verified read-only that day by `fkit-lead` on an owner ruling: a `POST` to a deliberately non-existent sub-path under `/v1/payments/` on the **loopback** answered **404, not 503**, so the `paymentsEnabled` middleware — mounted across the whole prefix ahead of every handler — **passed**; `YANDEX_PAYMENTS_SECRET` is **present in the running container, length 32** (⛔ length only, the value was never read into any log, file or transcript); and the startup warning `payments endpoints disabled` appears **0 times** in that container's logs. 🚨 **STATE THE LIMIT EXACTLY: this settles "is a non-empty value there" and NOTHING MORE.** It does **not** show the value is *correct*, and **no real purchase was exercised** — ⛔ **a page that now says "payments work" is as wrong as the one that said "they 503".** ~~⚠️ **Provenance UNVERIFIED — nothing here shows `0014` issued a per-game key; a 32-character placeholder would present identically.**~~ ✅ **ANSWERED 2026-09-20 — struck, not deleted; the placeholder worry was the right question and it was PUT TO THE OWNER. OWNER-ATTESTED: the owner set the real Yandex per-game key themselves** (*"that's the real Yandex key, I set it."*). 🚨 **OWNER-ATTESTED, NOT REPO-VERIFIED — a deploy leaves no artifact in git; same standing as the 2026-09-12 key-issuance ruling.** ⛔ **It settles *"is it there"* and nothing more — correctness still unproven, still no signed payload and no real purchase, so "payments work" is still as wrong as "they 503".** ⛔ **The fail-closed CODE is untouched:** an empty secret still 503s the prefix, `verifySignedPayload()` still returns null on an empty secret, and `POSTGRES_PASSWORD` is still required and fails closed. See [[tasks/yandex-payments-secret-forwarding]].
- 🚨 **The pending, unmoderated requested name is publicly readable (task `0067`, UNMITIGATED)**: `GET /v1/profile` is unauthenticated and enumerable by a non-secret player id, and `toPublicProfile` returns `name_change.requested_name` — whatever was submitted, before any operator sees it. **This passes no gate at all.** The moderation gate reviews a name before it is APPLIED, never before it is PUBLISHED. Owner-ruled to keep the field so a player can see their own request. Do not describe it as mitigated or bounded.
- ⚠️ **`is_citizen` is served on the unauthenticated lobby-poll endpoint `GET /api/game/:id` (task `0068`, residual R3)** — accepted **only while the flag stays purely cosmetic, and VOID the moment anything of value is gated on it**, at which point the exposure must be re-decided.
- ✅ **Double-crediting is ALREADY IMPOSSIBLE at the database layer — VERIFIED against the real schema 2026-09-04**, not against a doc comment. `player_match_xp_credits` carries
  **`primary key (game_id, yandex_player_id)`**; the insert is `ON CONFLICT … DO NOTHING`, and — the load-bearing part — **the XP increment is gated on the insert having happened**, in **one statement**, so there is no window between them. A duplicate is not merely "not inserted": **it does not increment XP.** ✅ **Proven by integration test against real Postgres, including the CONCURRENT case.**
  ⚠️ **Three conditions ride with it:** (1) 🔴 **both crediting paths must use the SAME `gameId`** — a derived key like `${gameId}:elim` would defeat the primary key entirely, and it is **the single easiest way to get this wrong**; (2) it is a **correctness** guard, not an efficiency one — an in-memory latch is still worth having, but ⛔ **must not be described as the double-credit fix**; (3) it does **not** protect against a **changed Yandex id** — a late `update_identity` between two credits yields two different keys and **both succeed.** Narrow, but real.
- 🔴 **The server does not know when a player is eliminated — there is NO channel for it.** Elimination is computed **client-side**; the server is a **turn relay, never a simulator**. It is a *state transition*, not an event: there is **no `PlayerDied` update**, and death is observable only via `PlayerUpdate.isAlive` — where `isAlive()` is literally *"owns ≥ 1 tile"*. ⚠️ **This is the central design problem for [[tasks/credit-participation-xp-elimination-or-match-end]] (`0211`)**, not a detail to route around. 📌 An eliminated player **stays fully connected** (the death modal offers "spectate"), which is why they still pass the not-disconnected gate at the moment of death.
- 🔴 **`creditMatchXp` has exactly ONE call site, inside `handleWinner` (`src/server/GameServer.ts:1199`).** ⇒ **No winner ⇒ no crediting, ever.** ⚠️ **Decoupling it is the substance of `0211`.**
  ⛔ **`GameServer.end()` is the WRONG seam for that** — `phase()` requires `noActive`, and `selectMatchCredits` excludes anyone absent from `activeClients`, so crediting hooked there **would award ZERO in every match that ends the normal way.** *"It would look implemented and do nothing."* **Structural, not a preference.**
- 🚨 **The whole crediting path is a no-op in production (verified 2026-08-23, task `0062`)**: `deploy.sh` never forwards `PROFILE_INTERNAL_TOKEN`, so `ProfileApiClient.isConfigured()` is false and both `upsertProfile()` and `creditMatch()` silently no-op (the miss is logged at `debug`, invisible in prod logs); the profile server independently fails **closed** on the empty token. Net effect: **no profile row is ever created and no XP is ever credited in production** — this blocks earned (`0017`) and paid (`0018`) citizenship. The fix is one line in `deploy.sh`. 🔄 *2026-09-23: `0062` closed as built + reviewed (agent-closed — not owner-verified); whether the token actually reaches production is now `0296` A1–A4, still unrun with a real value.* Found by the 2026-08-22 outage config-drift sweep; see [[decisions/incident-2026-08-22-public-lobbies-outage]].

### 🔲 The clean-slate epic's operability tail — `0219`, `0220`, `0221` — SCOPED, NOT STARTED *(📌 heading is history: `0221` closed 2026-10-01, see below)*

**Added 2026-09-08. All three are `🔲 Backlog` on the Sprint 4 board, part of the `0213` clean-slate
epic. ⛔ Nothing has been built, measured or verified — these are BRIEFS.** They are recorded here
because the epic's other members (`0213`, `0215`, `0218`, `0222`) already are, and these three were
the only ones the vault had never mentioned at all.

**`0219` — P4, operability (`High`, the producer's rank).** Four verified gaps on the profile box:

- 🔴 **G1 — no container log rotation.** `setup-profile.sh` never writes `daemon.json` and the compose
  file declares no `logging:` block ⇒ Docker's **unbounded `json-file`** default. 🚨 **This is the
  exact mechanism that filled the game production disk** and truncated assets mid-transfer — **not
  hypothetical; it has already happened once on this project, on a different box.**
- **G2 — no image prune.** The previous image is retained for rollback (correctly); **nothing removes
  older ones.** A disk warning past 60 % is logged to a file and **nothing pages on it.**
- 🔴 **G3 — no monitoring or alerting of ANY kind.** ✅ **No OTEL is DELIBERATE** (the profile server
  uses its own minimal logger) — ⛔ **do not "fix" that by adding OTEL.** But there is **no external
  uptime check**, and 🚨 **nothing reads `last-backup.json`** — the backup path writes a freshness
  record and **no consumer exists**; cron mails root only if an MTA is installed, and **nothing
  installs one.**
- ⚠️ **The compound failure is the point: a backup that stops is INVISIBLE while the 14-day prune keeps
  deleting.** Three weeks later there is no backup and no signal there ever stopped being one.
- ✅ **Mirror the game box, do not design something new** — `update.sh` already solves rotation and
  prune.

🚨 **`0241` IS A CANONICAL `Depends on` OF `0219` AS OF 2026-09-11 — AND `0219` IS *NOT* FULLY
BLOCKED.** The owner ruled, live in session, that the gate be **formalised** on the board; the
producer had deliberately kept it as prose precisely because the canonical form marks the whole row
unpullable. ⛔ **The ruling changed the RECORDED FORM of the dependency and nothing else** — status,
priority, sprint and folder are unchanged.

| `0219` item | Gated by `0241`? |
|---|---|
| **G1** container log rotation | **No — startable today.** |
| **G2** image prune | **No — startable today.** |
| **G3** external uptime check + renewal-log reader | **No — startable today.** |
| **G4** backup freshness, **DAILY**-object half | **No — startable today.** |
| **G4** backup freshness, **WEEKLY**-copy half | 🚨 **YES — do not build or ship it until `0241` answers.** |

**Why the gate exists:** the weekly-copy path has **never executed** against the current bucket
(`0218` observed the weekly prefix empty on 2026-09-11). **A freshness monitor built on a producer
that does not work manufactures confidence, which is worse than no monitor.** ⚠️ **Practical cost is
small** — `0241` becomes actionable **Sunday 2026-09-13** and is a single observation taking minutes.
🚨 **The failure this note exists to prevent is a reader seeing `0219` "blocked", not knowing why, and
parking the entire task for no reason.**

**`0220` — P5, secret persistence and value parity (`Medium-High`, the producer's rank).**
🔴 **`0195`'s finding was BROADER than `0195` recorded.** `0195` established that
`YANDEX_PAYMENTS_SECRET` has no on-box persistence, so a deploy from a machine lacking the value
**silently overwrites a working value with an empty one**. ⚠️ **The architect verified 2026-09-04 that
three more variables behave the same way** — the two Telegram feedback variables and the Telegram
proxy URL. 🚨 **`0195`'s recorded scope was one variable; the real scope is four.** ⛔ **`0195`'s fix
stands and is not reopened — its FINDING was narrower than the defect.** ✅ **`POSTGRES_PASSWORD` is
EXEMPT and must stay so** — it is required and **fails closed**, which is the stronger behaviour and
is deliberate; ⛔ **do not "fix" it into the persist-or-reuse pattern.** **The dangerous shape is that
the deploy SUCCEEDS** and the feature stops working silently — the same family as `0062`, `0063` and
`0195`, **now seen four times.** ⛔ **This task does NOT arm `0064`'s guard** — arming is `0064`'s,
after all ten of `0203`'s pre-arming items land. **Hard sequencing; do not shortcut it.** *📌 2026-09-24:
arming moved to `0298` (Sprint 5, split out of `0064` 2026-09-23); `0064` and `0203` are both closed and
`--enforce` is still wired nowhere — see [[tasks/deploy-time-config-parity-guard]].*

**`0221` — P6, OS baseline hardening (`Medium`, the producer's rank).** `setup-profile.sh` provisions
swap, Docker, ufw, nginx and TLS but **no OS security baseline**: no `unattended-upgrades`, no
`fail2ban`, no sshd hardening, and 🚨 **no non-root deploy user — the deploy runs as root.**
⚠️ **The non-root user is where this task can balloon** — it touches the whole deploy path; **scope it
deliberately or split it out.** ⚠️ **G7, the restart-policy divergence:** the profile box uses
`restart: on-failure`, the game box `--restart=always`. **`on-failure` does NOT bring containers back
after a Docker DAEMON restart** (systemd covers a reboot, not the daemon restarting under it), so the
profile box has a recovery hole the game box does not. **Aligning to `unless-stopped` is a
RECOMMENDATION, not a ruling** — put it to the owner if the plan disagrees. **G8, no graceful
shutdown:** no SIGTERM handler, the pool is never closed. ✅ **Severity LOW and stated as such — do not
inflate it:** the credit ledger's idempotency primary key means a dropped-and-retried credit cannot
double-credit, so **the consequence is a dropped request, not corrupted data.** ⚠️ An
**unattended reboot on a single-box service is an unattended outage** — surface that choice rather
than picking silently.

📌 **2026-10-01 — `0221` CLOSED** `(agent-closed — not owner-verified)`; the owner ran every live check. What shipped:
`unattended-upgrades` security-only with **automatic reboot off**; a fail-closed `fail2ban` sshd jail; an sshd drop-in
(password auth off, root `prohibit-password`, pinned in a `Match all` block); compose **`restart: unless-stopped` +
`init: true`** (G7); and a graceful SIGTERM drain that closes the pool (G8). 🚨 **The non-root deploy user was split
out to `0254` (owner ruling Q8) — the deploy still runs as root.** ⚠️ **Two residuals accepted by the owner, not
passed:** after a Docker *daemon* restart the app came back because the **systemd `profile` unit recreated the
containers**, not because of `unless-stopped`; and the SIGTERM drain was seen to close cleanly but **no in-flight request
was seen completing**. G8 stays LOW only while the credit ledger's idempotency key exists. See
[[tasks/profile-os-baseline-hardening]].

## Related

- [[tasks/multiplayer-pattern-ownership]] — positive-only private exact-pattern decision and bounded optional lookup

- [[tasks/profile-postgres-digest-lock]] — task `0384`, this box's Postgres pinned by digest (built 2026-10-15, not deployed)
- [[tasks/name-change-dismiss-and-clear]] — task `0314`, migration `007` and the clear decision
- [[tasks/name-change-operator-decide-command]] — task `0312`, the decide command shipped in the profile image
- [[tasks/player-name-path-security-review]] — task `0307`, the name-path SQL proof and residual (b)
- [[decisions/adr-115-approved-name-in-matches]] — the resolve reply's `displayName` and the trust level it runs at
- [[tasks/approved-name-in-multiplayer-matches]] — task `0322`, which added `displayName` to the resolve reply
- [[systems/player-infrastructure]] — pre-S4 identity/customization substrate
- [[tasks/profile-cleanup-obsolete-secrets]] — task `0222`, the cleanup phase; 🔒 carries the standing that the **old** storage access key will **deliberately NOT be revoked** — ⛔ closed by owner decision, **not** revoked and **not** scope-established
- [[systems/configuration]] — `/api/env` and `PROFILE_API_URL` runtime/deploy configuration
- [[tasks/profile-schema-contract]]
- [[tasks/player-profile-store-investigation]]
- [[tasks/profile-api-url-config]]
- [[tasks/profile-deploy-hardening]]
- [[tasks/profile-game-server-deploy-env]]
- [[tasks/profile-backend-db-api]]
- [[tasks/profile-match-end-crediting]]
- [[tasks/postgres-backup-routine]]
- [[tasks/citizenship-xp-progress-ui]]
- [[tasks/yandex-payments-implementation]] — the 0019 payments endpoints and paid-flag grant path hosted here
- [[tasks/yandex-payments-secret-forwarding]] — task `0195`, the deploy gap that 503s those payments routes; fixed in the repo 2026-09-01 — 🔴 **and as of 2026-09-19 the on-box 503 STATE IS GONE** (a non-empty secret is present). ✅ **Provenance ANSWERED 2026-09-20 — OWNER-ATTESTED, NOT repo-verified: the owner set the real Yandex key themselves.** ⚠️ **Presence only: correctness unproven, no signed payload and no real purchase exercised.** ✅ **`0065`'s blocker count stays THREE — now owner-CONFIRMED, not a producer's conservative choice**
- [[tasks/supertest-profile-server-flake]] — task `0200`, the flake in this service's route test suites; confirmed as a host-level socket-accept loss, not a repository defect
- [[decisions/profile-storage-strategy]]
- [[decisions/profile-deploy-hardening-review-loop]]
- [[decisions/sprint-4]]
- [[features/announcements]] — the popup surface the task-0012 personal inbox attaches to
- [[decisions/adr-103-identity-trust-seam]] — the client-asserted-ID funnel the inbox read routes share
- [[decisions/sprint-backlog]]
- [[decisions/cancelled-tasks]]
- [[tasks/personal-data-compliance-investigation]]
- [[systems/project-brief]] — citizenship as the product's supporter tier
- [[systems/glossary]] — the three player IDs this store depends on: XP participation is keyed by **`clientID`**, not the PII `persistentID`
- [[systems/architecture-overview]] — the profile backend tier in the wider survey
- [[decisions/adr-101-fail-soft-xp-crediting]] — why crediting drops XP rather than blocking a match
- [[decisions/adr-103-identity-trust-seam]] — the single unverified-identity funnel this store is keyed on
- [[decisions/adr-111-xp-economy-rescale]] — the `1 XP` / `100 XP` rescale. ✅ **SHIPPED 2026-09-12 inside `0211`.** 🚨 **It bore directly on the rows in THIS store — any row already at ≥ 100 XP would become a citizen immediately** (owner-ruled **accepted** 2026-09-11, ⛔ **NO MIGRATION TO BE WRITTEN**) — ✅ **and it COST NOTHING: the live database was queried at close and held `player_profiles` 0 rows, `max(xp)` 0.** ⚠️ **A POINT-IN-TIME reading, not a standing guarantee** — it stops holding once `0217` wires crediting, **but the rescale shipped first.** ⛔ **The no-migration rule still stands: a future implementer who spots it ESCALATES.** ⚠️ 🔴 **Nothing has shipped** — the constants still read `1000` / `10` (verified 2026-09-11)
- [[decisions/incident-2026-08-22-public-lobbies-outage]] — the sweep that exposed the `0062` token-forwarding gap making crediting a prod no-op
- [[tasks/citizenship-name-change]] — 0067's name-change endpoints, migration 004, and the unmitigated pending-name exposure
- [[tasks/citizen-verified-icon]] — 0068's `is_citizen` propagation from `upsertProfile` onto the frozen roster and lobby poll
- [[decisions/config-parity-failure-class]] — the class behind both `0062` and `0195`, the two gaps that keep this store inert in production
- [[decisions/clientless-leader-win-policy]] — a **third**, independent way this store gets no data: an FFA match led by a bot or a Nation sends no `winner` message, so `creditMatchXp` is never called at all. **Live, unfixed** (🔴 **`0206` was reverted 2026-09-04**), and **not** the `0062` config gap. 🔴 **MEASURED 2026-09-04** — a Nation at 100.0 % of the map, the match never ending, `archiveGame` with no `winner` attribute and no player stats. **Team mode has the same defect**
- [[tasks/win-check-clientless-leader-guard]] — task 0022, which found and traced that path
- [[decisions/adr-110-ai-winner-allowed]] — an AI winner is **credited nothing** here (it fails three independent gates in `selectMatchCredits`); what the award does is **unblock crediting for every real player** ⚠️ **CARRY THE QUALIFIER: only where a LIVING CLIENTFUL player exists to award to.** Where every clientful player is already eliminated, `players()` filters to `isAlive()`, no winner can be named and nothing is unblocked. 🔴 **Dropping this qualifier is exactly how ADR-110's false Consequences bullet came to be written — see [[decisions/adr-110-ai-winner-allowed]].** ⚠️ Its reasoning is contingent on crediting never becoming winner-dependent, and it **carries a known expiry**
- [[tasks/teams-bot-team-win-stall]] — task `0205`, the Team-mode form of the same missed-crediting path
- [[tasks/winmodal-participation-comment-correction]] — task `0207`; the participation list is harmless for AI players **only** because of this store's frozen-start-roster gate
- [[tasks/ffa-clientless-leader-fallback-award]] — task `0206`, the award built to let `creditMatchXp` run in a clientless-leader FFA match. 🔴 **REVERTED 2026-09-04, never deployed — and it was a NO-OP in the case that actually loses the XP**
- [[tasks/credit-participation-xp-elimination-or-match-end]] — task `0211`, **the replacement**: credit at **elimination or match end**, independent of any winner. ✅ **SHIPPED AND CLOSED 2026-09-12** (~~its ship is ordered behind `0208`~~ 📌 **struck — that ordering was SATISFIED, then spent**). ⛔ **NOT deployed, and closed with NO end-to-end proof that crediting works** — an owner-side manual live check remains outstanding
- [[tasks/measure-clientless-leader-and-solo-awards]] — task `0208`, which **had to be** deployed and collecting data **before** `0211` shipped, or the pre-fix denominator would be destroyed. ✅ **The ordering was HONOURED** — `0208` deployed, collected 4–10 Sep and closed 2026-09-11; `0211` shipped 2026-09-12. 🔴 **The denominator is now gone anyway — that was the accepted price, paid on schedule**
- [[tasks/profile-box-adopt-and-reprovision]] — task `0215`, which adopted and re-provisioned this store's host, regenerated every secret, and left the restore path unproven until `0218`
- [[tasks/profile-durability-restore-drill]] — task `0218`, closed 2026-09-11: **a backup restores**, proven twice against non-empty data including **into the live database in place** — ⛔ **and the schedule and the data are proven only SEPARATELY**, with eight residuals carried
- [[tasks/profile-le-certificate-renewal-proof]] — task `0216`, which proved the host's TLS renewal capability but not its monitoring
- [[tasks/citizenship-kill-switch-coverage]] — task `0236`, the client-side kill switch for the surfaces this store feeds
- [[decisions/adr-113-internal-player-id]] — the internal `player_id`, platform identities, the login endpoint and the v1 session token
- [[decisions/adr-112-free-xp-grants]] — free-XP grant rules; `player_xp_grants` is the marker table `006` creates
- [[decisions/adr-114-admin-server-alert-relay]] — the ruling that makes this box the project's admin server
- [[systems/alert-delivery]] — the alert relay that now runs here, and the `/internal/` boundary it inherits
- [[tasks/profile-identity-s1-database-rekeying]] — task `0270`: migration `006`, the re-keying, the runner-based integration harness
- [[tasks/profile-identity-s2-login-and-session-token]] — task `0271`: `POST /v1/login` and the Bearer session token, proven live
- [[tasks/profile-backup-restore-reproof-006]] — task `0275`: restore re-proved `IDENTICAL` on the `006` schema with non-empty data
- [[tasks/profile-weekly-backup-copy-verified]] — task `0241`: the first-ever weekly copy, observed from the scheduled run
- [[tasks/internal-path-case-variant-allowlist-bypass]] — task `0276`: case-variant `/internal/` paths bypassed the nginx allowlist
- [[tasks/uptrace-alert-delivery-to-telegram]] — task `0277`: the alert relay now mounted on this box
- [[tasks/alert-path-liveness-probe]] — task `0284`: the marker and daily check that guard it, both living here
- [[tasks/name-change-daily-digest]] — task `0283`: a daily cron on this box counts `player_name_history` pending rows and sends one Telegram message; its success-only marker is `profile-checks.sh` **check 12**. ✅ Observed delivering 2026-09-19, both messages reading `Waiting for review: 0` — consistent with this store holding no real data yet
- [[tasks/setup-profile-heredoc-root-command-execution]] — task `0282`: `setup-profile.sh` ran its own compose-file comments as **root** on every deploy of this box; pre-existing, fixed and now gated by the hardening harness
- [[tasks/profile-identity-s5-monitoring-and-creation-switch]] — task `0274`: this service's OTEL metrics, the `PROFILE_LOGIN_CREATE_ENABLED` creation switch (`503 creation_paused`), the junk-cleanup runbook, and the `profile-checks.sh` disk / growth backstop
- [[tasks/citizenship-card-fail-closed-degraded-sdk]] — task `0291`: the client kill switch that hides four citizenship surfaces now fails **closed** under a degraded SDK too. ⛔ **It hides UI only and does NOT stop this service crediting XP — not a legal or moderation takedown mechanism**
- [[tasks/yandex-catalog-registration]] — task `0014`, which issued the per-game payments secret this store's payments routes fail closed without
- [[systems/weekend-deploy-window]] — the ordered window that deploys this box **twice** (secrets set, then blank); ⚠️ **each deploy recreates BOTH containers, postgres included, and overwrites today's daily backup object**, and ⛔ no profile deploy may run 02:00–03:15 UTC
- [[tasks/forward-profile-internal-token]] — task `0062`, the token-forwarding fix that decides whether this store receives anything in production
- [[tasks/citizenship-earned]] — task `0017`, the earned-citizenship grant inside the credit transaction
- [[tasks/personal-inbox]] — task `0012`, the `player_messages` table and inbox routes
- [[systems/analytics]] — the citizenship and inbox events that fire off this store's data
- [[tasks/tenure-xp-grant]] — task `0253`, the tenure-grant route and check rows
- [[tasks/container-log-retention]] — task `0060`, container log retention — the profile box's log-rotation sibling
- [[tasks/profile-p2-wire-game-server]] — task `0217`: the game server wired to this box; real credits landed 2026-09-26
- [[tasks/profile-identity-s3-game-server-resolve-and-credit]] — task `0272`: `/internal/v1/players/resolve` and credit by `playerId`
- [[tasks/profile-identity-s4-client-login-session]] — task `0273`: the client login session and Bearer calls; legacy fallback removed
- [[tasks/profile-identity-epic]] — epic `0266`, the identity reshape of this store, closed 2026-09-26
- [[tasks/profile-secret-persistence-value-parity]] — task `0220`: persist-or-reuse for four secrets in this box's env file
- [[tasks/game-prod-egress-ip-allowlist]] — task `0295`: the game server's egress address in this box's `/internal/` allowlist
- [[tasks/verified-login-shadow-mode]] — task `0325`: the login signature check in shadow mode, deployed 2026-09-29
- [[decisions/adr-116-verified-login]] — the first verified identity: signed player data at login, carried as `vfy`
- [[tasks/profile-deploy-version-tags]] — task `0355` (2026-09-30, not yet deployed) 📌 *2026-10-08 lint: deployed since — profile `0.0.156-profile.1`, 2026-10-03, tagged and verified by `0358`.*: `/health` returns `{status, version, commit}` and telemetry `service.version` is the baked version name, not `"1.0.0"`
- [[tasks/verified-login-live-check]] — task `0339`: the login-verification counter read live; S2 exit not met (2026-10-01)
- [[tasks/stale-login-signature-age]] — task `0366`: new counter `geoconflict.profile.login.verification.stale_age` on `/v1/login` (done 2026-10-01, not deployed) 📌 *2026-10-08 lint: deployed since — profile `0.0.156-profile.1`, 2026-10-03 (✔️ `e581824` is an ancestor of that tag; that deploy verified by `0358`).*
- [[tasks/profile-os-baseline-hardening]] — task `0221` (P6): OS baseline, `unless-stopped` + `init`, graceful shutdown; closed 2026-10-01 with two owner-accepted residuals
- [[decisions/sprint-7]] — the board holding `0250` (rank 17; S1 deployed 2026-09-29, S3b waits on `0340`)
- [[decisions/adr-120-third-party-images-digest-pinned]] — ADR-120 (proposed, 2026-10-04): this box's Postgres is to be pinned by digest (`0384`/`0385`); upgrades become deliberate and backup-first (`0388`)
- [[tasks/login-signature-24h-window]] — task `0391`, the 24 h login window (deployed 2026-10-06, `0.0.156-profile.2`)
- [[tasks/verified-login-enforce]] — task `0340`, S3a (built, not deployed) 📌 *2026-10-08 lint: deployed since — profile `0.0.156-profile.3`, 2026-10-07 (`0395`).*
- [[tasks/authenticated-profile-read]] — task `0250`, S1 live / S3b built, not deployed 📌 *2026-10-08 lint: S3b deployed since — profile `0.0.156-profile.4`, 2026-10-08; owner's live check passed both halves (`0396`).*
- [[tasks/paid-citizenship-test-buy]] — task `0297`, the live payments checks (closed 2026-10-05)
- [[decisions/adr-121-login-signature-24h-window]] — the login window decision
- [[decisions/adr-122-stale-login-gate-owner-judgment]] — the owner-judgment gate before each `verified` deploy
- [[tasks/verified-login-enforce-live]] — task `0395`: S3a deployed 2026-10-07 as `0.0.156-profile.3`, `vfy: true` live
- [[tasks/post-24h-window-login-read]] — task `0392`: the post-`0391` login numbers (stale 3.25 %)
- [[decisions/adr-123-login-numbers-monitored-not-gate]] — 2026-10-07: the login-verification counters are monitored, not a deploy gate
- [[decisions/adr-124-join-token]] — ADR-124 (2026-10-07): the resolve route vouches for a session token; the secret stays on this box
- [[tasks/join-token-identity-vouch]] — task `0332`, the vouch build (committed, not deployed; profile first) 📌 *2026-10-08 lint: deployed since — profile side in `0.0.156-profile.4`, game side in game `0.0.157`, both 2026-10-08 (`0396` worklog); live read still owed — `0405`.*
- [[tasks/authenticated-profile-read-live]] — task `0396` (closed 2026-10-08): deployed `0.0.156-profile.4` (S3b + `0332` vouch)
- [[systems/yandex-games-platform-rules]] — Rule 4: why the profile API sits on the `api.` subdomain
- [[decisions/sprint-8]] — `0219` (rank 24, G3/G4 un-paused 2026-10-09) and the epic `0213` (rank 25)
- [[systems/profile-tester-roles]] — the SSH-only tester-role command and its runbook (migration `008`)
- [[tasks/tester-roles-command]] — task `0425`, which built it
- [[tasks/tester-roles-live]] — task `0430`, profile deploy of migration `008` and the first tester-role run
- [[tasks/backup-dryrun-minio-image]] — task `0436`, the backup dry-run green on the 11-table schema
- [[tasks/name-change-review-walkthrough]] — task `0350`, the operator walk-through command in the profile image
- [[decisions/sprint-9]] — `0385`, `0219`, `0213` at ranks 1–3 since the 2026-10-16 Sprint 8 close
- [[tasks/profile-clean-slate-rebuild-epic]] — epic `0213`, closed 2026-10-20
- [[tasks/profile-p4-operability]] — task `0219`, closed 2026-10-20
- [[systems/shared-purchase-flow]] — 2026-10-26: the grant registry, entitlements and private item ownership on this box
- [[tasks/rewarded-match-xp-grant-route]] — task `0491`: migration `009` and the rewarded-ad XP route (not deployed)
- [[tasks/purchase-grant-registry]] — task `0492` (B1): grant registry, per-entry reconcile (not deployed)
- [[tasks/durable-items-entitlements]] — task `0496` (B4): migration `010`, entitlements (not deployed)
- [[tasks/leaderboard-core-system-definition]] — task `0234` (2026-10-28): proposed `player_match_results`, per-period projection and trophies tables here — a design, nothing built
- [[decisions/adr-129-preserve-confirmed-entitlements-and-degrade-paid-goods-safely]] — ADR-129, standing policy for confirmed entitlements and safe paid-goods fallback.
