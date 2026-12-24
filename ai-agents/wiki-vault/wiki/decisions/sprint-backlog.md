# Sprint Backlog

**Date**: 2026-06-03
**Status**: accepted

> **24.12.2026 МСК.** Марк через Lead перенёс [[tasks/investigate-in-match-display-name-stop-list]] (0531) в [[decisions/sprint-11]] P17. Строка `0531-investigate-in-match-display-name-stop-list` в `ai-agents/sprints/backlog.md` отмечена Moved. Статус задачи — Backlog до согласования плана.

> **2026-12-19 MSK — current board delta:** `ai-agents/sprints/backlog.md` has **188 rows, 129 open (128 Backlog, 1 Blocked), 47 Moved, 8 Done and 4 Cancelled**. 0009, 0008 and 0011 moved pointers now target archived briefs; 0008 Sprint 11 P5 is locally Done (agent-closed — not owner-verified), no production validation/deployment. 0011 is locally Done (agent-closed — not owner-verified); 0529 Backlog is eligible for local work, and 0532 Backlog P9 gates public free and paid pattern activation. Source: Sprint 11 board `Addendum — 0011 local completion`. 0010 stays on Backlog with the 0009 findings prerequisite satisfied; other flag gates, 0481 and independent 0527 observation stand. Earlier snapshots below are historical. See [[decisions/sprint-11]] and [[tasks/upstream-api-and-pattern-entitlements]].
>
> **New unranked Backlog 0531:** investigate a configurable stop list for other players’ in-match displayed names. Existing local path uses `GameRunner` (`fixProfaneUsername(sanitize(p.username))` for others) and the English `obscenity` matcher in `src/core/validations/profanity.ts`; self-view uses `sanitize` only. The owner wants display filtering with own-name entry, self-view, change/save, stored name and ordinary join unaffected by the list. Investigation only, including display surfaces, reuse and moderator warnings; replacement, list contents and matching syntax await owner decision. No dependencies or blockers. Source: board row `0531-investigate-in-match-display-name-stop-list` and `ai-agents/tasks/backlog/0531-investigate-in-match-display-name-stop-list/brief.md` — `Context` and `What to build`. See [[decisions/adr-115-approved-name-in-matches]] and [[systems/player-infrastructure]].

> **2026-12-19 MSK — later, territory pattern IAP:** `ai-agents/sprints/backlog.md` now has **187 rows, 128 open (127 Backlog, 1 Blocked), 47 Moved, 8 Done and 4 Cancelled**. The three Moved pointers are `0009` → Sprint 11 P4 (findings only), `0008` → P5 (blocked on 0009; the paid-citizenship trigger has fired), and `0011` → P6 (blocked on findings, fail-closed enforcement and owner rulings). `0529` is new on Sprint 11 P7 for actual purchase activation and use. See [[decisions/sprint-11]] for the current scope and gates. The earlier counts and blocker descriptions below are historical.
>
> `0010` flags remains blocked on Backlog; the board retains its earlier payment-infrastructure wording. `0481` custom uploads remains Backlog. Its brief's `Depends on:` line now includes `0529` as the pattern-IAP portion of the existing gate, in addition to `0010`/`0011` and paid flags live and selling. The Backlog row still carries the October wording for `0481`. Likewise the older roadmap priority table still assigns Task 9a to Sprint 4. Use the current Sprint 11 board and the updated briefs for these placements and gates. Source anchors: the moved rows for `0008-privilege-refresher-fail-closed-migration`, `0009-self-host-upstream-openfront-api-dependency`, `0011-re-enable-territory-patterns` in `ai-agents/sprints/backlog.md`; `ai-agents/sprints/sprint-11.md` — `Knock-on:`; `ai-agents/tasks/backlog/0481-discussion-custom-uploaded-flags-and-patterns-buyer-price-moderation-and-outcome/brief.md` — `pattern IAP portion of the existing gate split out of 0011`.

> **2026-12-19** — `ai-agents/sprints/backlog.md` has 187 rows, 131 open (128 Backlog and 3 Blocked), 44 Moved, 8 Done and 4 Cancelled. The new unranked row `Research what happens to unused troops after a boat landing` returns `0526` to Backlog. The [[systems/boat-landing-troop-accounting]] findings remain available. See `ai-agents/sprints/done/sprint-10.md` under `Addendum — 0526 returned to Backlog`.

> **At `7a5b3fb8`:** `ai-agents/sprints/backlog.md` still has 186 rows / 130 open; `ai-agents/sprints/sprint-backlog.md` still has 25 rows / 21 open. Both repoint Sprint 9 references to `ai-agents/sprints/done/plan-sprint-9.md` (anchors: `Create Sprint 9 board and move the task there` and `Task 7 — Leaderboard: Core System`, respectively). No placement, status or dependency change; `0234` remains an investigation, not leaderboard implementation.

> **Board at `84711328`** — 186 rows, 130 open. Task 0520 adds an unscheduled identity investigation; no implementation or dependency change. Source: `ai-agents/sprints/backlog.md`, row `0520-investigate-yandex-progress-selection-identity-and-session-behavior`.

> 🆕 **2026-10-28 sync (`7a2ef92`) — newest of all.** **`backlog.md`: 185 rows — 126 `🔲 Backlog` · 44 `➡️ Moved` · 8
> `✅ Done` · 3 `🚧 Blocked` · 4 `⛔ Cancelled`; 129 OPEN** (was 183 / 127; counted by me by each row's leading status
> glyph). **2 rows added**, both `🔲 Backlog`, owner `fkit-coder`, depend on nothing:
> - `0514` — stop allowing square brackets `[ ]` in name-change requests (reserved for future clan tags `[XXX]`); remove
>   them from the name hint and the invalid-name message (en + ru). Owner request 2026-10-27, verbatim: *"we need to
>   remove the mentions of [] brackets from the text and we need to NOT ALLOW them now for any name change requests"*.
>   ⚠️ Open at plan approval: a shared rule vs name-change only (shared would decide `0487` before its check; name-change
>   only departs from `0067` ruling (c), like `0360`), the in-game name box, existing bracket names and pending requests.
>   See [[tasks/clans-talk]].
> - `0517` — the profile box served requests before its migrations finished: find why and make the start order safe.
>   Owner ruling 2026-10-28 **"Brief a task on Backlog (Recommended)"**. Seen on the 2026-10-27 deploy: API up 14:04:35
>   UTC, 2 `player_entitlements does not exist` errors at 14:04:36, migrations `009`–`012` recorded 14:04:45; none since.
>   Cause unknown — [[tasks/stop-consuming-profile-box-live-check]].
> - `sprint-backlog.md`: not changed in this window.

> 📌 **2026-10-26 sync (`4e9160a`) — newest of all.** Counted by me by each row's leading status glyph.
> - **`backlog.md`: 183 rows — 124 `🔲 Backlog` · 44 `➡️ Moved` · 8 `✅ Done` · 3 `🚧 Blocked` · 4 `⛔ Cancelled`; 127
>   OPEN** (was 167 / 114). **Closed here** (agent-closed — not owner-verified): `0458` (GameAnalytics spike check 1 —
>   [[tasks/gameanalytics-event-limit-recurring-spikes]]), `0460` ([[tasks/profile-deploy-key-only]]), `0461`
>   ([[tasks/private-lobby-wrong-code-not-found]]). ⚠️ `0463` (verify `0350` on the box) is **still here, open**.
> - **16 rows added**, all `🔲 Backlog`: `0471` (late-match lag / freezes on weaker devices), `0472` (status check to follow
>   a chain of `➡️ Moved` rows), `0473` (spike check 2, due ~2026-11-20), `0474` (why ~2–3 % of logged-in loads get no
>   profile), `0476` (a Team game lost at start to a bot team), `0478` map-voting talk (**on hold**; the owner is thinking
>   of cancelling it, not decided), `0480` coin-economy talk (**on hold**, *"Park it indefinitely"*), `0481` uploaded
>   flags/patterns talk (**waits on `0010`/`0011`**), `0483` style-pack offer talk, `0485` / `0486` nickname styles
>   (investigation / build — [[tasks/nickname-styling-talk]]), `0487` (does a `[ABC]` tag group players today? —
>   [[tasks/clans-talk]]), `0489` badge art, `0490` citizen ★ art ideas ([[tasks/leaderboard-badges-talk]]), `0500` (the
>   intermittent `MasterFeedbackRoutes` test failure — the known supertest flake or not?), `0501` (a logged-in Buy
>   re-checks for an earlier paid-but-not-granted purchase — [[systems/shared-purchase-flow]]).
> - **`sprint-backlog.md`: 25 rows — 21 `🔲 Backlog` · 4 `➡️ Moved`** (was 20 `⬜ No sprint` · 2 `⏸ Parked` · 3 `➡️
>   Moved`). **`⬜ No sprint` and `⏸ Parked` are RETIRED** (owner rulings 2026-10-22: the vocabulary is now fkit's shipped
>   copy; the rows became `🔲 Backlog`, the two formerly parked ones keep their condition in Depends On) —
>   [[systems/agent-conventions]]. **Task 7 — Leaderboard: Core System (`0234`) moved to Sprint 9, rank 19** (owner,
>   2026-10-24). ⚠️ The unbriefed row **"Task 6 — Rewarded Ads: Minimal Version"** is still `🔲 Backlog` although `0488`
>   built that step — `0488`'s brief left it as a producer follow-up ([[tasks/rewarded-video-double-match-xp]]).
> - The rows of this page's older notes that call those two values valid are history.

> 📌 **2026-10-16 sync, third run (newest of all, `29811f0`): board unchanged in rows and statuses — 167 rows, 114 open**
> (re-counted by me). Link repoints only (`plan-sprint-8.md` → `done/plan-sprint-8.md` after the Sprint 8 close) plus
> small notes that `0343` now sits on Sprint 9. ⚠️ `0460`, `0461`, `0463` are **still here** — the Sprint 8 close moved only
> Sprint 8's own open rows. See [[decisions/sprint-8]], [[decisions/sprint-9]].
>
> 🆕 **2026-10-16 sync, second run (`5a12b73`): 167 rows, 114 open.** Re-counted by me by each row's
> leading status glyph: 111 `🔲 Backlog` · 44 `➡️ Moved` · 5 `✅ Done` · 3 `🚧 Blocked` · 4 `⛔ Cancelled` (was 165 / 113).
> Two rows appended, on owner rulings relayed by `fkit-lead` to spawned `fkit-producer`s (⛔ not producer precedent):
> - **New `0468`** — `🔲 Backlog`, unscheduled — *Rename the Custom Game window's title to «Своя Игра» / "Custom Game"
>   to match the start-screen button and the 2026-10-17 news*. From `0426`'s review finding R1 (owner *"Keep text + file
>   a fix task (Recommended)"*): `0166` renamed only the button, so the window it opens still reads "Single Player" /
>   «Одиночная игра». Strings only, en + ru; translation keys, analytics event names and code identifiers are **not**
>   renamed; the *Singleplayer* tab and the stats filter stay as they are; no news edit. Routine fix — routing says
>   Codex, owner decides. Open brief — no vault task page (backlog rule). See [[tasks/news-catch-up-2026-10-17]].
> - **`0469` → `➡️ Moved to Sprint 9`, rank 1** — the live check for `0426` (news in Yandex, Russian, after the weekend
>   deploy). Filed here at `0426`'s close, then moved on the owner's free-text ruling *"Create Sprint 9 board and move
>   the task there"*; the new board was created for it. See [[decisions/sprint-9]].
> - ⚠️ `0460`, `0461`, `0463` — also flagged for "the top of Sprint 9" — **stay here** as `🔲 Backlog`; only `0469`
>   was moved.
>
> 🆕 **2026-10-16 sync (`32dd5cf`): 165 rows, 113 open.** Re-counted by me by each row's leading status
> glyph: 110 `🔲 Backlog` · 43 `➡️ Moved` · 5 `✅ Done` · 3 `🚧 Blocked` · 4 `⛔ Cancelled` (was 162 / 110). Three rows
> appended, all `🔲 Backlog`, unscheduled, filed by spawned `fkit-producer`s on owner words relayed by `fkit-lead` (⛔ not
> producer precedent). Open briefs — summary from the board and the briefs only, no vault task page (backlog rule):
> - **New `0465`** — *Stop the profile deploy's smoke backup from breaking the `daily-backup-object` check* (owner:
>   *"yes, file the follow-up task"*, 2026-10-15; owner `fkit-coder`). The deploy's test backup uploads under the **same
>   date-only name** as the nightly backup but writes its size to a **separate** record, so the morning check can see a
>   size mismatch and fail although no backup is bad — and while that Better Stack incident stays open, new real alerts
>   are muted. Per the brief it is narrower than "every deploy, next morning": the **scheduled** check fails only after a
>   deploy between the 02:30 UTC nightly and the 08:00 UTC check; a later deploy breaks only **manual** check runs before
>   the next nightly (the 2026-10-15 failure was such a manual run). Cause **likely, not yet confirmed from the box** —
>   the brief's first step. Follow-up to `0219`'s accepted build-time residuals R3/R9; weekend-slot deploy; verify task at
>   close.
> - **New `0466`** — *Consider Telegram (or another faster channel) for the profile box's Better Stack alerts* — a
>   **decision task**, owner `fkit-producer`. OWNER RULING 2026-10-15 (free text, verbatim *"we're ok abou the current
>   email-only alerts. We can brief a task to the backlog to think about upgrading it in the future, but now."* — read
>   by the relaying agents as "but not now"): **email-only accepted today**; carries the Telegram part waived from
>   `0219`'s B2/B3. See [[systems/alert-delivery]], [[systems/player-profile-store]].
> - **New `0467`** — *Investigation: a mobile player reports Halkidiki always lags at ~01:38 and they cannot finish
>   "task 7"* (owner request 2026-10-16; owner `fkit-coder`; investigation, not a fix). Build `0.0.164`, Android 10,
>   4 GB, Adreno 610. Producer lead, **unconfirmed**: "task 7" is likely single-player mission 7, which appears to be
>   Halkidiki (one of the larger maps). The brief keeps the player's name out on purpose — so does this page.
> - **`0219`** (on [[decisions/sprint-8]]) — all its alarm drills were done 2026-10-15/16; see that page.

> 🆕 **2026-10-15 sync, third run (`930048b`): 162 rows, 110 open.** Re-counted by me by each row's leading
> status glyph: 107 `🔲 Backlog` · 43 `➡️ Moved` · 5 `✅ Done` · 3 `🚧 Blocked` · 4 `⛔ Cancelled` (was 162 / 112).
> - **`0384` and `0385` moved to [[decisions/sprint-8]]** (ranks 54 / 55, ADR-035 append ranks) on the OWNER RULING
>   *"Build it as 0384 (Recommended)"* (live `AskUserQuestion` in the `fkit lead` session, relayed by `fkit-lead`; ⛔ not
>   producer precedent) — they now carry `0219`'s B6/V2 item. Rows kept as `➡️ Moved`; the old *"not placed here"* clause
>   on `0385` is history. `0384` then closed on Sprint 8 — [[tasks/profile-postgres-digest-lock]].
> - **Stay on this board:** `0386` (telemetry box, five images), `0387` (its check), `0388` (quarterly bump — depends on
>   `0384` **and** `0386`).

> 🆕 **2026-10-15 sync, second run (`aa0973b`): 162 rows, 112 open.** Re-counted by me by each row's
> leading status glyph: 109 `🔲 Backlog` · 41 `➡️ Moved` · 5 `✅ Done` · 3 `🚧 Blocked` · 4 `⛔ Cancelled` (was 160 / 110).
> - **New `0463`** — *Verify 0350 on the profile box: decide waiting name changes with the walk-through command* — filed
>   at `0350`'s close; **goes to the TOP of Sprint 9** (standing build/verify-split rule, owner ruling 2026-09-29); parked
>   here because no Sprint 9 board exists (same as `0460`, `0461`). Its deploy step is already done (`0.0.164-profile.1`,
>   2026-10-15). [[tasks/name-change-review-walkthrough]]
> - **New `0464`** — *Replace real server IP addresses in tracked files with placeholders* — owner ruling *"File a
>   cleanup task (Recommended)"*; 12 older tracked files found during `0449`'s step 10; owner `fkit-coder`; the wiki vault
>   part is a hand-off to `fkit-wiki` (step 4); git history out of scope.

> 🆕 **2026-10-15 sync (newest, `48c4285`): 160 rows, 110 open.** Re-counted by me at `HEAD` = `48c4285`, by each row's
> leading status glyph: 107 `🔲 Backlog` · 41 `➡️ Moved` · 5 `✅ Done` · 3 `🚧 Blocked` · 4 `⛔ Cancelled` (was 160 / 111).
> - **`0350` (name-change moderation without copy-and-paste) moved to [[decisions/sprint-8]]**, appended at rank 52 —
>   OWNER RULING given live 2026-10-15, verbatim *"Move the task to the current sprint"* (relayed by the main session to
>   a spawned `fkit-producer`; ⛔ not producer precedent). Status carried over unchanged (`🔲 Backlog`, not started); row
>   kept here as `➡️ Moved`; folder not moved. A second ruling the same day: it **ships on its own** (own weekend
>   profile-server deploy), not with the final Sprint 8 deploy.
> - 📌 **Correction to an older line on this page:** the 2026-09-30 re-count entry below (rows filed 2026-09-29) says
>   `0350` had three shapes, **"none chosen"**. Per the brief, shape **A1** (one interactive command on the profile box) was chosen the same day by owner
>   ruling (Q3). That line is history.
>
> 🆕 **2026-10-14 sync (newest, `2d2ab4a`): 160 rows, 111 open.** Re-counted by me at `HEAD` = `2d2ab4a`, by each row's
> leading status glyph: 108 `🔲 Backlog` · 40 `➡️ Moved` · 5 `✅ Done` · 3 `🚧 Blocked` · 4 `⛔ Cancelled` (was 156 / 108).
> Filed by spawned `fkit-producer`s on owner rulings relayed by `fkit-lead` (⛔ not producer precedent). Open briefs —
> summary from the board only, no vault page:
> - **`0292` CANCELLED** `(agent-closed — not owner-verified)` — absorbed by `0454`
>   ([[tasks/private-lobby-wrong-code-not-found]], [[decisions/cancelled-tasks]]).
> - **`0457`** — host lobby: the copy button copies the **previous** lobby's code while a new lobby is being created
>   (found in `0451`'s plan); *"File in Backlog (Recommended)"* ([[tasks/private-lobby-funnel-events]]).
> - **`0458`** — monitor GameAnalytics for event-volume spikes, read-only in the owner's Chrome — **monitoring only, no
>   solutions named** (owner ruling at `0456`'s close; [[tasks/gameanalytics-event-limit-recurring-spikes]]).
> - **`0460`** — verify `0453`: one profile deploy over the key finishes with no password prompt; **top of Sprint 9** by
>   owner ruling *"Verify task, top of Sprint 9 (Recommended)"* ([[tasks/profile-deploy-key-only]]).
> - **`0461`** — verify `0454` on the live game: a wrong code shows "Lobby not found" (EN + RU) and no archive request
>   is made; top of Sprint 9 under the standing build/verify-split rule.
> - **Dated notes, status unchanged:** `0230` kept open, with the SDK re-send as its open lead; `0226` (the repo is
>   public); `0212`'s row no longer carries the GameAnalytics game ID ([[tasks/gameanalytics-game-id-removed]]).
>   `0446` (game boxes rebuilt from scripts) is still open — see [[tasks/ssh-password-login-off]].
>
> 🆕 **2026-10-13 sync (newest, `dd9a8fd`): 156 rows, 108 open — four SSH/deploy follow-ups filed 2026-10-12; `0447`
> moved to Sprint 8.** Re-counted by me at `HEAD` = `dd9a8fd`, by each row's leading status glyph: 105 `🔲 Backlog` ·
> 40 `➡️ Moved` · 5 `✅ Done` · 3 `🚧 Blocked` · 3 `⛔ Cancelled` (was 152 / 105). All filed by a spawned `fkit-producer`
> on owner rulings given live in the `fkit lead` session, relayed by `fkit-sprint-ship-loop` / `fkit-lead` (⛔ not
> producer precedent). Open briefs — summary from the board only, no vault page:
> - **`0444`** — game deploy: move the secrets off the ssh command line (stage a private 0600 file, like profile and
>   telemetry; today `deploy.sh` puts every game secret in the ssh command string, visible to `ps`). Found while planning
>   `0441`; *"File backlog follow-up (Recommended)"*. Game sibling of `0047` (profile + telemetry). Depends on `0441`.
>   Its item 5 (remove the box-side env file on a failed deploy) is now **required** — ruling on `0447`'s Q1.
> - **`0446`** — game boxes (prod + dev): rebuild from scripts alone — move the hand-set-up parts (fail2ban, `0442`'s
>   sshd settings, anything a survey finds) into the every-deploy root step `setup-game-host.sh` built by `0443`.
>   *"Game box setup from scripts only"*. Depends on `0443`. Four open questions.
> - **`0447`** — game dev's leftover deploy env files + always-cleanup. *"File a task (Recommended)"*, then **moved to
>   [[decisions/sprint-8]]** at rank 43 (*"Move it to the Sprint 8"*) and closed there, repo work only:
>   [[tasks/game-deploy-env-file-cleanup]]. Row kept as `➡️ Moved`.
> - **`0448`** — profile box: give the Postgres container only its own `POSTGRES_*` settings, not the whole
>   `profile.env` (both compose services share one `env_file`, so the database holds the app's tokens). Found by
>   `0443`'s inventory; *"File a task (Recommended)"*. Depends on nothing.
> - 📌 `0435` (re-check the 1-minute lobby numbers) now records the `private_lobbies_all` flip time (2026-10-13, about
>   14:09–14:12 UTC) — from then on `Game:Mode:Multiplayer` counts private-lobby entries too
>   ([[tasks/private-lobbies-everyone-flag-flip]]).
>
> 🆕 **2026-10-12 (`5449571`): 152 rows, 105 open — `0436` and `0437` filed and moved to Sprint 8; `0438`,
> `0439` filed.** Re-counted by me at `HEAD` = `5449571`, by each row's leading status glyph: 102 `🔲 Backlog` ·
> 39 `➡️ Moved` · 5 `✅ Done` · 3 `🚧 Blocked` · 3 `⛔ Cancelled` (was 148 / 103). All four filed 2026-10-11 by a spawned
> `fkit-producer` on owner rulings relayed by `fkit-lead` (⛔ not producer precedent):
> - **`0436`** — the backup dry-run harness's MinIO image fix (*"Close 0430, file a fix task (Recommended)"*), and
>   **`0437`** — the in-match exit confirmation popup (an owner request typed in the session). Both **moved to
>   [[decisions/sprint-8]]** the same day (*"0437 Exit confirm popup (Recommended)"*, *"0436 backup test fix"* — work to do
>   while waiting on Yandex infrastructure) and closed there: [[tasks/backup-dryrun-minio-image]],
>   [[tasks/exit-confirm-popup]]. Their rows here are kept as `➡️ Moved`.
> - **`0438`** — the restore drill seeds no `tester_role_snapshots` row, so a snapshot row's **data** is never compared;
>   found by `0436`'s coder. Routine fix, **low priority**. Owner: *"File it, backlog (Recommended)"*.
> - **`0439`** — the live check of `0437` inside Yandex Games (phone + desktop, after the deploy that carries `0437`). ⚠️
>   **Belongs at the top of the next sprint** (build/verify-split rule) — here only because no next sprint board exists.
>   Also listed in Sprint 8's `0440` (waits on Yandex Games recovering).
> - 📌 `0384` (pin the profile box's Postgres image by digest) now also covers `0436`'s review note that the dry-run
>   tests against the moving `postgres:16-alpine` label — owner ruling 2026-10-12, *"No new task, 0384 covers it
>   (Recommended)"*.
>
> 🆕 **2026-10-10 (latest, `4fb073a`): 148 rows, 103 open — three low-priority follow-ups filed (`0432`, `0434`,
> `0435`).** Re-counted by me at `HEAD` = `4fb073a`, by each row's leading status glyph: 100 `🔲 Backlog` · 37 `➡️ Moved` ·
> 5 `✅ Done` · 3 `🚧 Blocked` · 3 `⛔ Cancelled` (was 145 / 100). All three appended (append order, not merit), each filed
> by a spawned `fkit-producer` on an owner ruling relayed by `fkit-lead` during the Sprint 8 ship loop (⛔ not producer
> precedent); each depends on nothing and blocks nothing:
> - **`0432`** — a stopped `Transport` keeps its `EventBus` listeners and can leave a CONNECTING socket open after a
>   join-over. Found by `0228`'s builder and reviewer ([[tasks/join-lobby-race-fix]]); pre-existing, reasoned from code,
>   bounded by the page reload after each match. Owner: *"File, low-priority backlog"*.
> - **`0434`** — the private-lobby host window keeps polling a lobby that no longer exists (seen live in `0390`: 404 once
>   a second for 2 h 44 min+; [[tasks/private-lobby-idle-end-live]]). The *after* case of `0353`. Owner: *"Close 0390 +
>   file task for (A) (Recommended)"*.
> - **`0435`** — re-check the 1-minute public lobby numbers some time later, **no date**: the owner kept 1-minute lobbies
>   on 2026-10-10 over the 15 % line and closed `0370` without its day-7 read ([[tasks/public-lobby-one-minute-live]]).
>   Compares against `0370`'s **recorded** numbers; notes whether `0428` has turned private lobbies on for everyone (it
>   inflates the GameAnalytics count).
>
> 🆕 **2026-10-09 (latest, `9dd117a`): 145 rows, 100 open — `0376`, `0228`, `0381` moved to Sprint 8.** Re-counted by
> me at `HEAD` = `9dd117a`, by each row's leading status glyph: 97 `🔲 Backlog` · 37 `➡️ Moved` · 5 `✅ Done` · 3 `🚧
> Blocked` · 3 `⛔ Cancelled` (was 145 / 103). The three open items of the private-lobby release gate
> ([[tasks/private-lobby-citizen-perk]]) now read `➡️ Moved to Sprint 8 — priority 27 / 28 / 29` (`0376` / `0228` /
> `0381`), on the owner's ruling typed in the coordinating session, verbatim *"1. Yes move to the Sprint 8 and brief a
> dedicated task for the Sprint 8 to turn the private lobbies on for everybody."* (relayed to a spawned `fkit-producer`;
> ⛔ not producer precedent). The ranks are append positions in gate-item order, not merit ranks. Rows kept as pointers,
> status `🔲 Backlog` unchanged, nothing renumbered. The flip task `0428` was filed on [[decisions/sprint-8]], not here.
>
> 🆕 **2026-10-09 (latest, `78f9c7b`): 145 rows, 103 open — `0415` moved to Sprint 8; `0424` filed.** Re-counted by me
> at `HEAD` = `78f9c7b`, by each row's leading status glyph: 100 `🔲 Backlog` · 34 `➡️ Moved` · 5 `✅ Done` · 3 `🚧 Blocked`
> · 3 `⛔ Cancelled` (was 144 / 103).
> - **`0415`** (no native browser tooltips) → `➡️ Moved to Sprint 8 — priority 20`, owner ruling *"Move 0415 into Sprint
>   8 (Recommended)"* after the owner saw tooltips on `0.0.161` ([[decisions/sprint-8]]). The earlier gap note (*"rule not
>   in the wiki"*) was closed 2026-10-08 by [[systems/yandex-games-platform-rules]].
> - **`0424`** — **deferred investigation**: Yandex returned a different player id for the same account. On 2026-10-08,
>   shortly after game deploy `0.0.160`, the owner's earned test account opened a **new, non-citizen** record. Owner
>   ruling: the incident is **accepted**; the main theory — Yandex returned a new id for that login (an owner password
>   change and a Yandex data-centre fire the same day, both **unverified**) — is **unproven**. Picked up only if more
>   players lose XP / citizenship after re-login. Side effect: no earned-citizen test account, which `0425` on
>   [[decisions/sprint-8]] addresses.
>
> 🆕 **2026-10-08 (latest, `a555111`): 144 rows, 103 open — `0419` filed.** Re-counted by me at `HEAD` = `a555111`, by
> each row's leading status glyph: 100 `🔲 Backlog` · 33 `➡️ Moved` · 5 `✅ Done` · 3 `🚧 Blocked` · 3 `⛔ Cancelled` (was
> 143 / 102). **`0419`** — other small standalone popups (game starting, citizenship restart, tenure grant, reconnect,
> stale build, email subscribe, feedback — the producer's grep, the coder confirms) get the same wider-on-large-screens
> change as `0417` ([[tasks/explainer-popup-wider]]); filed on the owner's plan-gate answer *"File a task for the
> others"*; depends on `0417`'s settled approach. The other edits are `backlog/` → `done/` link repoints in the
> `➡️ Moved` rows of `0382`, `0407`, `0408`, `0409`, all closed on [[decisions/sprint-7]] 2026-10-08.
>
> 🆕 **2026-10-08 (`6f1d737`): 143 rows, 102 open — three filed, five moved to Sprint 7.** Re-counted by me at
> `HEAD` = `6f1d737`, by each row's leading status glyph: 99 `🔲 Backlog` · 33 `➡️ Moved` · 5 `✅ Done` · 3 `🚧 Blocked` ·
> 3 `⛔ Cancelled` (was 137 / 101). All three new rows came out of the 2026-10-08 live checks on `0.0.157`:
> - **`0410`** — the citizenship card shows *"0 / 100"* XP and an empty bar when the profile could not load (found by
>   `0400` check 5a, [[tasks/session-verified-status-line-live]]). Open for the plan gate: hide vs placeholder; sequence
>   with `0407`.
> - **`0411`** — suggest a reload when the experiment-flags fetch timed out: on such a load `citizenship_ui` reads off,
>   so 🔴 **a paid citizen sees interstitial ads** for the session (found during `0398`,
>   [[tasks/paid-citizen-ad-free-live]]). Owner ruling: a non-forced reload line reusing `0397`'s Restart button, only for
>   *fetch failed* — the kill switch must still hide everything.
> - **`0415`** — no native browser tooltips anywhere in the UI (`title` attributes); owner: generic hints are *"forbidden
>   by Yandex.Games rules"*. ⚠️ That Yandex rule is **not in the wiki** — the board itself flags the gap.
>   📌 *2026-10-08 sync: gap closed — now [[systems/yandex-games-platform-rules]] Rule 1, sourced to the owner's own
>   statement of 2026-10-08; no Yandex page is cited, by owner ruling.*
> - ➡️ **Moved to [[decisions/sprint-7]]** (rows kept as `➡️ Moved`): `0407`, `0408`, `0409` (filed here the same day;
>   same-day deploy exception) and `0382`, `0383` (the Yandex invite link and its check; weekend rule).
>
> 🆕 **2026-10-07 (latest, `077c9e3`): 137 rows, 101 open — `0403` filed.** Re-counted by me at `HEAD` = `077c9e3`, by
> each row's leading status glyph: 98 `🔲 Backlog` · 28 `➡️ Moved` · 5 `✅ Done` · 3 `🚧 Blocked` · 3 `⛔ Cancelled` (was
> 136 / 100). `0403` — **Telegram and VK links in the feedback popup**, so players who want a reply can get one; filed on
> an owner request typed in the `fkit lead` session. Owner rulings 2026-10-07: reuse the existing `0141`/`0145` URLs and
> the `telegram_link` / `vk_link` flags; **feedback popup only** (the thank-you screen keeps its 2 s auto-close, no
> links); the moderation-answer gate **removed** (*"No need to, we already show the links."*) — moderation risk
> owner-accepted. Still open, non-blocking: Russian wording, why the April 2026 footer link was removed. Related: `0300`
> ([[features/feedback-button]]). The `0267` brief also got a dated note (its game-server path is now `0332` /
> [[decisions/adr-124-join-token]]); its row did not change. Backlog briefs — not ingested.
>
> 🆕 **2026-10-06 (latest, `036a5c8`): 136 rows, 100 open — `0278` CANCELLED.** Re-counted by me at `HEAD` = `036a5c8`,
> by each row's leading status glyph: 97 `🔲 Backlog` · 28 `➡️ Moved` · 5 `✅ Done` · 3 `🚧 Blocked` · 3 `⛔ Cancelled`
> (was 136 / 101). `0278` (the missing-session surface on the logged-in card) now reads `⛔ Cancelled (agent-closed — not
> owner-verified) (2026-10-06) — superseded by 0397`, on the owner ruling *"Fold into 0397 (Recommended)"* — see
> [[decisions/cancelled-tasks]] and [[tasks/session-verified-status-line]]. Every other change on this board in the window
> is a `0248` link repoint (`backlog/` → `done/`). `0399` was **never** filed here: the owner's *"Sprint 7, small task
> now"* superseded *"File it in the Backlog"* before filing.
>
> 🆕 **2026-10-06 (latest, `6f4ab77`): 136 rows, 101 open — two filed.** Re-counted by me at `HEAD` = `6f4ab77`, by each
> row's leading status glyph: 98 `🔲 Backlog` · 28 `➡️ Moved` · 5 `✅ Done` · 3 `🚧 Blocked` · 2 `⛔ Cancelled` (was
> 134 / 99). Both filed by spawned `fkit-producer`s on OWNER RULINGS relayed by `fkit-lead` (⛔ not producer precedent):
> - **`0393`** — watch paid citizens with login data over 24 h old, then decide on a "reopen the game" message
>   (*"File it (Recommended)"*; the owner ruled **no forced popup**). Starts after `0391` ships (it did, 2026-10-06).
> - **`0394`** — re-login when a player switches Yandex accounts (ADR-121 Decision 3's unbuilt half), investigation first;
>   deferred at `0391`'s plan gate, and ruled **not a gate** for anything (*"I already told you that the described
>   scenario is very rare. Keep the task in the backlog"*). See [[decisions/adr-121-login-signature-24h-window]].
> - Every other change on this board in the window is a link repoint (`backlog/` → `done/`) for `0297`, `0250`, `0340`.
>
> 🆕 **2026-10-04 (latest, `72a223d`): 134 rows, 99 open — FIVE FILED, FIVE MOVED TO SPRINT 7.** Re-counted by me at
> `HEAD` = `72a223d`, by each row's leading status glyph: 96 `🔲 Backlog` · 28 `➡️ Moved` · 5 `✅ Done` · 3 `🚧 Blocked` ·
> 2 `⛔ Cancelled` (was 129 / 99). All edits by spawned `fkit-producer`s on OWNER RULINGS relayed by `fkit-lead`
> (⛔ not producer precedent).
>
> - ➡️ **Moved to [[decisions/sprint-7]] (ruling *"Yes: all 5 ready ones"*), rows kept as `➡️ Moved`:** `0354` → 37,
>   `0380` → 38, `0377` → 39, `0353` → 40, `0374` → 41. ⚠️ Ranks are the **producer's order, not owner-ruled**.
>   `0374`'s *"placement UNRULED"* note is marked resolved. **Still here:** `0376`, `0381`, `0382`, `0383`.
> - 🆕 **Filed, all `🔲 Backlog`, unranked — the digest-pin work of [[decisions/adr-120-third-party-images-digest-pinned]]
>   (ADR-120 is `proposed`: decision owner-ruled, wording not yet owner-signed):**
>   - `0384` — profile box: lock Postgres to one exact image by digest (ruling *"Yes, file a task"*; fixes the unplanned
>     16.15 upgrade recorded on `0219`; weekend-slot deploy). `0385` — its verify, after `0384` deploys.
>   - `0386` — telemetry box: lock **all five** outside images (Postgres, Redis, ClickHouse, Uptrace, OTel collector),
>     rulings *"Include telemetry too"* + *"Lock those 3 too"*. ⚠️ Its folder slug still says "Postgres and Redis" —
>     it predates the widening; **the title is the scope.** `0387` — its verify.
>   - `0388` — quarterly check for a new Postgres minor release on both boxes, backup first (ruling *"Quarterly backlog
>     item"*); depends on `0384` + `0386`; next planned minor release given as 2026-11-12 *(the brief says "verify")*;
>     **three owner questions open in the brief**.
>   - The two verify tasks follow the build/verify rule: placed at the top of the next sprint once their build ships —
>     **not placed now**.
>
> 📌 **2026-10-04 (`b99c1f1`): 129 rows, 99 open — UNCHANGED.** Re-counted by me at `HEAD` = `b99c1f1`
> (now all committed): 96 `🔲 Backlog` · 23 `➡️ Moved` · 5 `✅ Done` · 3 `🚧 Blocked` · 2 `⛔ Cancelled` — the same
> counts this page recorded from the working tree, so the frame warning below is **discharged**. One text fix in this
> window (commit `52c3c42`): the `0376` and `0377` rows now read *"item 2 of ~~5~~ 6"* / *"item 4 of ~~5~~ 6"* (item 6,
> `0199`, added 2026-10-03) — **the "of 5" staleness flagged below is resolved** on the board.
>
> # 📊 RE-COUNTED 2026-10-04 at `HEAD` = `7324c1b` + the uncommitted working tree — TEN ROWS ADDED, ONE CLOSED, ONE CANCELLED
>
> **`backlog.md`: 129 rows — 96 `🔲 Backlog` · 23 `➡️ Moved` · 5 `✅ Done` · 3 `🚧 Blocked` · 2 `⛔ Cancelled`;
> 99 OPEN** (was 119 / 91). Counted by me this run, by each row's leading status glyph. ⚠️ **Frame:** part of this
> board's change is **uncommitted** at the time of this sync (the `0199` close, the `0362` narrowing) — counted from the
> working tree of 2026-10-04. Every edit below is by a spawned `fkit-producer` on an OWNER RULING relayed by `fkit-lead`
> (⛔ not producer precedent).
>
> **Two moved in from [[decisions/sprint-7]] (2026-10-03, postponed indefinitely, unranked here):**
> - **`0027`** New Maps — Community Demand (*"We wil postpone the new maps, don't know for how long…"*). A tracker so
>   player demand (most-requested: Russia, WW2 theatre maps) is not lost; **no map briefs until the postponement
>   lifts**. Related: `0342` item C (free maps, here) and `0343` item A (paid map packs, **on hold** on
>   [[decisions/sprint-8]]).
> - **`0030`** S3-Backed Match Archival (*"we will pospone the Archive Matches tasks…"*). Blocker 1 discharged; the
>   only technical gate left is a new bucket + scoped key + `STORAGE_REGION`. Read path:
>   [[decisions/adr-118-archive-read-through-game-server]].
>
> **Private lobbies — the release gate (OWNER RULING 2026-10-03, *"Hidden + test plan first"*):** the everyone-flag
> added by `0354` stays **off** until six items hold — table on [[tasks/private-lobby-citizen-perk]]. Private lobbies are
> **hidden** in production (owner-attested 2026-10-03, not agent-verified). New gate rows:
> - **`0376`** — owner-run production test: a real citizen hosts **inside the Yandex Games page**, a **non-citizen
>   tester** friend joins **by code inside Yandex** (owner: *"Yes, a tester friend is fine"*), match starts and ends.
>   Depends on `0354` deployed. ~~⚠️ Its board row still says *"item 2 of 5"* — the gate has **six** items since the same
>   day's `0199` ruling.~~ *(Fixed on the board 2026-10-04, `52c3c42`: now "of 6".)*
> - **`0377`** — end abandoned, unstarted private lobbies after a short idle time (`0335` case 3); server-only, in
>   `GameServer.phase()`; grace time (10–15 min suggested) and count start are owner questions. ~~⚠️ Row says *"item 4
>   of 5"* — same staleness.~~ *(Fixed 2026-10-04, `52c3c42`: now "of 6".)*
> - **`0228`** (existing row) — gate item 3 amended: investigate; **fix only if the race is actually reproduced**
>   (*"Only if it's proven"*, *"No, needs a real repro"*), otherwise it drops off the gate.
>
> **Yandex invites — task `0199` CLOSED and its build filed (2026-10-04):**
> - ✅ **`0199`** → `✅ Done (agent-closed — not owner-verified)`; link repointed to `tasks/done/`. Ruling and probe:
>   [[decisions/adr-119-yandex-invite-sdk-link-plus-code]], [[tasks/yandex-invite-link-decision]].
> - **`0380`** (code via the SDK clipboard; `#join=` off on Yandex; code masked with the toggle) → **`0381`** verify;
>   **`0382`** (SDK-built Yandex Games link + `payload`, consume-once; a non-tester friend gets Join) → **`0383`** verify.
>   Gate item 6 is met only when both builds ship **and** both verifies pass (*"Prod checks must pass too"*).
>
> **Payments and operator alerts (2026-10-04):**
> - ⛔ **`0310`** (drop the unused HMAC construction) → **Cancelled, superseded by `0379`** — the owner chose to wait
>   for more samples rather than drop on n = 1. **`0379`** (owner `fkit-lead`): read-only sample collection before
>   every profile redeploy; ask keep-or-drop at **≥ 5 purchases, all `decoded_json`, incl. ≥ 1 `(reconcile)`** or at
>   **~2026-11-01**. See [[tasks/hmac-construction-log-label]], [[decisions/cancelled-tasks]].
> - ✂️ **`0362` narrowed** to the **earned-by-XP** citizenship message only (Citizenship forum topic); its paid half
>   moved to **`0378`** — a Telegram alert for **every completed in-app purchase, any product**, in a separate
>   **Purchases channel** (a channel, not a forum topic: own chat id via a new env var — working name
>   `TELEGRAM_PURCHASES_CHAT_ID` — carried through the profile deploy, harness and config-parity check; same bot, which
>   must be a channel **admin**). Owner: *"…money in one place, game milestones in another."* Fires once per `granted`
>   purchase after commit, never on a replay; Telegram failure never touches the grant; no Yandex id, purchase token,
>   signature or payload. ⚠️ **Owner step:** create the channel, add the bot as admin, put the chat id in the local
>   gitignored profile config. Default content: product id, internal player uuid, already-earned yes/no, route if
>   cheap — **no price** (the server is never told it). Siblings, not dependencies.
>
> ---
>
> # 📊 RE-COUNTED 2026-10-03 at `HEAD` = `bc39b82` — ONE ROW ADDED (`0375`) *(history — superseded above)*
>
> **`backlog.md`: 119 rows — 88 `🔲 Backlog` · 23 `➡️ Moved` · 4 `✅ Done` · 3 `🚧 Blocked` · 1 `⛔ Cancelled`;
> 91 OPEN** (was 118 / 90). Counted by me this run, by each row's leading status glyph.
>
> - `0375` — **investigate why the game server's first profile `resolve` call times out about every 10 minutes.**
>   Filed 2026-10-03 by a spawned `fkit-producer` on an OWNER RULING relayed by `fkit-lead` (ADR-021/037), *"Yes, file a
>   backlog task (Recommended)"*; ⛔ not producer precedent. **Owner placed it on this board, not a sprint.** Seen in the
>   2026-10-03 window: three `attempt 1/3: TimeoutError` lines at 09:40, 09:50, 10:00 UTC, all recovered on retry — the
>   same signature as watch item F-B of 2026-09-26 ([[tasks/profile-identity-s3-game-server-resolve-and-credit]],
>   [[systems/weekend-deploy-window]]). ~10 s extra wait per hit; nothing lost. **Read-only investigation first** — no
>   code, config or box change, and ⛔ **no profile box restart** (the standing `0309` / `0297` §1 rule). The stale
>   keep-alive idea is a **hypothesis, not a finding**. Report goes to `ai-agents/knowledge-base/reports/`.
>
> ---
>
> # 📊 RE-COUNTED 2026-10-02 at `HEAD` = `957a56b` — ONE ROW ADDED (`0374`) *(history — superseded above)*
>
> **`backlog.md`: 118 rows — 87 `🔲 Backlog` · 23 `➡️ Moved` · 4 `✅ Done` · 3 `🚧 Blocked` · 1 `⛔ Cancelled`;
> 90 OPEN** (was 117 / 89). Counted by me this run, by each row's leading status glyph.
>
> - `0374` — **lobby windows end their "joining a lobby" mark when they close, not only when their request settles.**
>   Filed 2026-10-02 by a spawned `fkit-producer` on an OWNER RULING relayed by `fkit-lead` (ADR-021/037), *"File one
>   small task (Recommended)"*; ⛔ not producer precedent. It fixes findings **R1** (`src/client/HostLobbyModal.ts`,
>   the private-lobby create) and **R2** (`src/client/JoinPrivateLobbyModal.ts`, the lobby lookup) of the 2026-10-02
>   deploy-readiness review (range `0.0.155..8a7f8c5`; reviewer-verified correct, severity **low**): if either request
>   hangs and the player closes the window, the mark that `0336` uses to hold back the tenure gift popup stays held, so
>   the popup is **delayed** until the request finally fails (how long: **not measured**). Nothing is lost; no player is
>   blocked. Preferred fix: end the mark at the close; a timeout alone is **not** acceptable — it could open the popup
>   over a still-open lobby window, the very thing `0336` stopped ([[tasks/tenure-popup-never-over-match]]).
>   `src/client/` only; unit-tested, no live check required. **Not for this weekend** (owner). ⚠️ **Placement UNRULED** —
>   the owner named no sprint or rank; on merit low priority, any sprint that next touches the start-screen popups.
>   Open — not paged.
>
> ---
>
> # 📊 RE-COUNTED 2026-10-02 at `HEAD` = `2247699` — ONE ROW ADDED AND MOVED STRAIGHT ON TO SPRINT 7 *(history — superseded above)*
>
> **`backlog.md`: 117 rows — 86 `🔲 Backlog` · 23 `➡️ Moved` · 4 `✅ Done` · 3 `🚧 Blocked` · 1 `⛔ Cancelled`;
> 89 OPEN** (was 116 / 89 — open count unchanged). Counted by me this run, by each row's leading status glyph.
>
> - `0371` — make the profile-deploy-hardening shell harness finish inside its 150 s deadline again. Filed here
>   2026-10-02 at `0367`'s close (owner ruling *"Close + file both tasks (Recommended)"*) with placement unruled, then
>   **moved to Sprint 7 the same day** on owner ruling *"Move into Sprint 7 (Recommended)"* (row now `➡️ Moved to
>   Sprint 7 — priority 34`). Done the same day — see [[tasks/hardening-harness-speedup]].
>
> ---
>
> # 📊 RE-COUNTED 2026-10-01 at `HEAD` = `4f9f857` — SIX ROWS ADDED, ONE MOVED STRAIGHT ON TO SPRINT 7 *(history — superseded above)*
>
> **`backlog.md`: 116 rows — 86 `🔲 Backlog` · 22 `➡️ Moved` · 4 `✅ Done` · 3 `🚧 Blocked` · 1 `⛔ Cancelled`;
> 89 OPEN** (was 110 / 84). Counted by me this run, by each row's leading status glyph. All six filed 2026-10-01 by
> spawned `fkit-producer`s on owner rulings or requests relayed by `fkit-lead` (ADR-021/037; ⛔ not producer precedent):
>
> - `0360` — refuse name-change requests that look like the default guest name (`Anon` + digits), with a clear
>   message on the card. **Not urgent (owner).** Trigger: one such request rejected by hand 2026-10-01. ⚠️ The rule
>   goes on the name-change path only — **not** the shared `usernameRules.ts`, which would break the game's own guest
>   names at join. Seven matching/wording questions left for the plan step.
> - `0361` — a Telegram confirmation when a name change is decided (approve / reject / clear), in the Name Changes
>   topic, sent only after the decision commits; says whether the player's inbox message was written (replacing the
>   owner's manual DB check). A Telegram failure never touches the decision; internal id only, no Yandex id.
> - `0362` — a Telegram notification when a player becomes a citizen (bought or earned), in a **new Citizenship
>   topic** (owner-placed). New env var carried through the profile deploy, harness and config-parity check.
>   ⚠️ **Owner step:** create the topic by hand and put its id in the local, gitignored profile config. Never on a
>   replayed purchase or duplicate credit.
> - `0364` — names lose hyphens and apostrophes in matches; decide who may keep them. Split out of the cancelled
>   `0308` ([[tasks/player-name-lost-space]]); `0308`'s plan is prior analysis — its approval does not carry over.
> - `0365` — block names made of invisible characters, and warn the moderator about look-alike names (the two safety
>   parts of `0308`; part (b) is owner ruling R2, now the home of
>   [[decisions/adr-115-approved-name-in-matches]]'s D6 revisit). Odd-space normalization, replace-instead-of-delete
>   and card cleaning were **dropped** by the owner.
> - `0366` — measure how old `stale` login signatures are; filed after [[tasks/verified-login-live-check]] (`0339`)
>   failed, then **moved to Sprint 7 the same day** (row now `➡️ Moved to Sprint 7 — priority 30`).
>   📝 *Later, `e581824`:* `0366` closed done on Sprint 7 ([[tasks/stale-login-signature-age]]); this board's
>   `➡️ Moved` row now links to its `done/` folder. Row counts unchanged (116 rows, 89 open — re-counted at `e581824`).
> - **`sprint-backlog.md`: unchanged** this window.
>
> ---
>
> # 📊 RE-COUNTED 2026-10-01 at `HEAD` = `49a419d` — FIVE ROWS ADDED; `0310`'S GATE RE-POINTED TO `0297` *(history)*
>
> **`backlog.md`: 110 rows — 81 `🔲 Backlog` · 21 `➡️ Moved` · 4 `✅ Done` · 3 `🚧 Blocked` · 1 `⛔ Cancelled`;
> 84 OPEN** (was 105 / 79). Counted by me this run, by each row's leading status glyph.
>
> - **Five new `🔲 Backlog` rows, all filed 2026-09-30** by spawned `fkit-producer`s on owner rulings or requests
>   relayed by `fkit-lead` (ADR-021/037; ⛔ not producer precedent):
>   - `0352` — after leaving a started match, the public-lobby card stays stuck on the old lobby (`0s`, clicks do
>     nothing). Found during [[tasks/worker-reuses-page-map]]'s Verify; pre-existing. Suspected cause is **the
>     verifier's reading, not re-verified**: `Main.ts` stops the lobby polling at game start and `handleLeaveLobby`
>     never restarts it.
>   - `0353` — the host window polls for players before a lobby exists and throws an uncaught error every second.
>     Found during [[tasks/host-create-leaves-public-lobby]]'s Verify; pre-existing; console noise, not
>     player-visible.
>   - `0354` — show private lobbies to testers by default, plus an "everyone" remote flag, empty by default (owner
>     request). ⚠️ Setting the everyone-flag is gated on revisiting `0335` cases 1 and 3
>     ([[tasks/lobby-close-leftovers-investigation]]).
>   - `0357` — the game server's telemetry reports its real version, not a hard-coded `"1.0.0"` (owner *"Yes, file
>     it"*, `0355`'s Q7). Open owner question: whether the browser's version (today the commit) should line up too.
>   - `0359` — decide registry clean-up (retention) rules so a server version number is never reused — ADR-117's
>     open point (owner *"File a task for it"*); decision only, owner `fkit-architect`. **No registry clean-up
>     exists today — nothing breaks yet.** See [[decisions/adr-117-server-deploy-version-names]].
> - **`0310` (drop the unused HMAC construction) — gate re-pointed**, owner ruling *"Re-point to 0297
>   (Recommended)"*: ~~depends on `0309`~~ — `0309` closed with **no result** ([[tasks/hmac-construction-log-label]]),
>   so `0310` now waits for the construction label recorded in `0297`'s worklog after the deploy and a real purchase.
>   ⚠️ Starting before that could reject paid purchases.
> - **`sprint-backlog.md`: 25 rows, unchanged** (20 `⬜ No sprint` · 2 `⏸ Parked` · 3 `➡️ Moved`) — only `0035`'s
>   brief link now points at `done/`.
>
> ---
>
> # 📊 RE-COUNTED 2026-09-30 at `HEAD` = `b434732` — SIX ROWS ADDED, `0309` MOVED TO SPRINT 7; `0035` LEFT `sprint-backlog.md` FOR SPRINT 7 *(history)*
>
> **`backlog.md`: 105 rows — 76 `🔲 Backlog` · 21 `➡️ Moved` · 4 `✅ Done` · 3 `🚧 Blocked` · 1 Cancelled;
> 79 OPEN** *(was 99 / 74 — ⚠️ this run's glyph count of the `68303d5` file gives 98 rows plus the one
> `⛔ Cancelled` row = 99, so the two counts agree)*. Counted by me this run, by each row's leading status glyph.
>
> - **Six new `🔲 Backlog` rows, all filed 2026-09-29** by spawned `fkit-producer`s on owner rulings or requests
>   relayed by `fkit-lead` (ADR-021/037; ⛔ not producer precedent):
>   - `0342` — **discussion brief: three parked features NOT tied to paid citizenship** (server restart UX, mobile
>     warning screen, free historical maps), made from [[decisions/sprint-6]]'s brief-less rows. It first held six;
>     owner ruling C moved leaderboard rewards, coin economy and clans to `0343` on [[decisions/sprint-8]].
>   - `0344` — investigate why single-player mission progress resets (e.g. level 123 back to 1); findings only,
>     cause unknown; informs `0345`.
>   - `0345` — keep single-player mission progress on the server for logged-in players (epic `0304`'s
>     mission-progress slice; depends on `0305` + `0306`). Owner ruling 2026-09-29: **the higher level wins**
>     (supersedes the earlier *"server always wins"* suggestion).
>   - `0346` — **profile deploy: apply migrations before the new code serves requests.** Evidence from the
>     2026-09-29 profile deploy: the new code served ~11–16 s before migration `007` applied, logging 4
>     `column … does not exist` errors, none after. See [[systems/weekend-deploy-window]].
>   - `0349` — investigate the new client error *"n.data.split is not a function"* — ~0.3/min in Uptrace since
>     the `0.0.155` deploy; **not in our bundles** per `fkit-coder` (owner: *"File a task now anyway"*).
>   - `0350` — name-change moderation without copy-and-paste (approve or reject in one step). Three shapes named by
>     the owner, **none chosen**.
> - **`0309` moved to [[decisions/sprint-7]] (rank 20)** — owner, verbatim: *"Move 0297 and the task that it
>   depends on to the Sprint 7, make sure the 0297 has the correct status (blocked) by the corresponding task."*
>   **`0310` stays here** — `0297` does not wait on it.
> - The moved rows for `0248` and `0301` now point to Sprint 7 (they followed `0340` there); the `0326` / `0327`
>   rows and the `0290` row's `0286` link use the closed paths.
> - **`sprint-backlog.md`: 25 rows — 20 `⬜ No sprint` · 2 `⏸ Parked` · 3 `➡️ Moved`** (was 21 / 2 / 2). **`0035`
>   (worker init timeout — give the worker the map the page already loaded) moved to Sprint 7, rank 24**, on the
>   owner's reconnect ruling *"Rejoin + fix the timeout (Recommended)"*.
>
> ---
>
> # 📊 RE-COUNTED 2026-09-28 at `HEAD` = `68303d5` — TWO ROWS ADDED (`0319`, `0320`), TWO MOVED TO SPRINT 6 (`0326`, `0327`)
>
> **`backlog.md`: 99 rows — 71 `🔲 Backlog` · 20 `➡️ Moved` · 4 `✅ Done` · 3 `🚧 Blocked` · 1 Cancelled;
> 74 OPEN** *(was 95 / 72)*. ⚠️ Counted by me this run, by each row's leading status glyph.
> `sprint-backlog.md` did not change in this window.
>
> - **Two new rows, both `🔲 Backlog`, filed 2026-09-27** by spawned `fkit-producer`s on owner rulings
>   relayed by `fkit-lead` (ADR-021/037; not paged — backlog briefs are not paged):
>   - **`0319` — close the forged-login name-change hole (`0067` residual (b)) once player identity is
>     verified.** Owner: *"File a small new task"*. Background: [[tasks/player-name-path-security-review]]
>     re-stated residual (b) as **still open** (a `vfy:false` login lets anyone who knows a player's Yandex id
>     act as that player on the name-change routes).
>   - **`0320` — investigate: single-player accepts a max timer of 0** — does the game end at once, and should
>     anything be fixed?
> - **Moved to [[decisions/sprint-6]] by owner ruling (2026-09-28), rows kept here as `➡️ Moved` pointers:**
>   `0326` (the citizenship card applies only the newest profile read — *"Yes, into Sprint 6 (Recommended)"*,
>   placed just before `0318`'s follow-ups; [[tasks/citizenship-card-newest-profile-read]]) and `0327`
>   (closing a joined private-lobby window leaves the lobby — *"End of Sprint 6 (Recommended)"*;
>   [[tasks/private-lobby-close-leaves-lobby]]). Both are now ✅ Done there.
>
> ---
>
> # 📊 RE-COUNTED 2026-09-26 (later still) at `HEAD` = `899df29` — `0026` AND `0029` MOVED FROM `sprint-backlog.md` TO `backlog.md`
>
> **`backlog.md`: 95 rows — 69 `🔲 Backlog` · 18 `➡️ Moved` · 4 `✅ Done` · 3 `🚧 Blocked` · 1 Cancelled;
> 72 OPEN** *(was 93 / 70)*. **`sprint-backlog.md`: still 25 rows — 21 `⬜ No sprint` · 2 `⏸ Parked` · 2
> `➡️ Moved`** *(was 23 `⬜ No sprint` · 2 `⏸ Parked`)*. ⚠️ Counted by me this run, by each row's leading
> status glyph. The source's own sentence now reads *"all 25, of which 21 are still open here"* — it counts
> the 21 `⬜ No sprint` rows as open and does not say how it treats the 2 `⏸ Parked` rows (the vault's
> 2026-09-08 count called all 25 open). Recorded, not resolved.
>
> - **`0026` (fix compact-map shore generation) and `0029` (in-game hint display on match-start and win
>   screens) moved to `backlog.md`**, appended at the bottom (ADR-035). **AUTHORITY:** two owner rulings
>   given live in the `fkit lead` session via `AskUserQuestion` on 2026-09-26, relayed by `fkit-lead` to a
>   spawned `fkit-producer` (ADR-021/037); ⛔ not producer precedent. Verbatim: *"Move those tasks to the
>   backlog task"* (read as `backlog.md`) and *"Use '🔲 Backlog'"*.
> - ⚠️ **They land as `🔲 Backlog`, NOT `⬜ No sprint`** — a **narrow exception for these two tasks only** to
>   the 2026-09-08 *"carry the markers across verbatim, never flatten"* ruling, so the rows show in
>   `/fkit-status Backlog`. **That ruling still stands for the rest of `0001`'s bulk move**, and `0001`'s
>   brief records that these two already moved.
> - The old rows on `sprint-backlog.md` are kept as `➡️ Moved to Backlog` pointers (original text kept);
>   their `## Items` sections are kept as history with a moved note. Status, priority and dependencies
>   unchanged. `0026` still depends on nothing and is the prerequisite for returning compact maps to
>   public matchmaking ([[decisions/adr-105-compact-maps-out-of-rotation]]); `0029` still waits on `0028`.
> - Other changes this window are link paths only (`plan-sprint-5.md` → `done/`, Sprint 5 closed —
>   [[decisions/sprint-5]]).
>
> ---
>
> # 📊 RE-COUNTED 2026-09-26 (later) at `HEAD` = `2177ea6` — FIVE ROWS ADDED, TWO MOVED TO SPRINT 6
>
> **`backlog.md`: 93 rows — 67 `🔲 Backlog` · 18 `➡️ Moved` · 4 `✅ Done` · 3 `🚧 Blocked` · 1 Cancelled;
> 70 OPEN** *(was 88 / 67)*. ⚠️ Counted by me this run, by each row's leading status glyph.
>
> - **Moved to [[decisions/sprint-6]] by owner ruling:** `0248` (ad-free for paid citizens — now rank 10
>   there, placed *"BEFORE the citizenship popup"*) and `0250` (authenticated profile read — rank 9, pulled
>   in above `0248`, which is hard-blocked on it). Both rows stay here as `➡️ Moved` pointers (ADR-035).
> - **Five new rows, all `🔲 Backlog`, all filed 2026-09-26 by spawned `fkit-producer`s** (ADR-021; not
>   paged — backlog briefs are not paged):
>   - **`0304` — EPIC: keep logged-in players' settings and progress on our server, not on the device.**
>     The owner placed it **here, not the next sprint**: *"rather a big task and we need to be careful
>     about … databases and migrations"*. Trigger: `0296`'s second-device check — the Tutorial was offered
>     again and the announcements bell dot lit on a phone signed in to the same account
>     ([[tasks/after-deploy-production-checks]]). The game uses **no** Yandex cloud save (checked).
>     Children **`0305`** (list and classify every piece of per-player state kept on the device — read-only
>     plus owner rulings) → **`0306`** (design the server-side store — table, migration, API, first-login
>     merge, rollout; design only, with `fkit-architect`). Implementation children are filed only after
>     `0306`'s design is owner-reviewed.
>   - **`0309` — record which of the two Yandex HMAC constructions a real purchase matches** (log a label on
>     success, read it after the next real purchase) → **`0310` — drop the unused construction** (depends on
>     `0309`). Both are `0297` §1 follow-ups: the first real purchases proved the secret value, not which
>     construction matched ([[tasks/citizenship-go-live]]).
>
> ---
>
> # 📊 RE-COUNTED 2026-09-26 at `HEAD` = `8f1f76b` — ONE ROW ADDED, `0300`
>
> **`backlog.md`: 88 rows — 64 `🔲 Backlog` · 16 `➡️ Moved` · 4 `✅ Done` · 3 `🚧 Blocked` · 1 Cancelled;
> 67 OPEN** *(was 87 / 66)*. ⚠️ Counted by me this run, by each row's leading status glyph. Every other
> change to the board in this window is a link path (Sprint 4's plan moved to `sprints/done/`).
>
> **`0300` — feedback delivery fails, but the player is still told "sent": decide what they should see,
> then build it.** `🔲 Backlog`, filed 2026-09-26 by a spawned `fkit-producer` on an **owner ruling**
> (*"File a backlog brief"*), relayed by `fkit-lead` (ADR-021); ⛔ not producer precedent. The owner ruled
> **that it be filed, on this board** — **not** the player-facing behaviour, the rank or the owner. It
> comes from `0061`'s residual 4 ([[tasks/feedback-telegram-delivery-failure]]). **An owner decision comes
> first** — A report the failure (the client's error path already exists and never runs, because the
> server always answers 200) / B keep a local copy / C a server-side durable queue / D accept the loss and
> keep the log — plus what "delivered" means when both the webhook and Telegram are configured. Three
> framing corrections in the brief: an `http_error` from Telegram gets **no** retry (lost after one
> attempt); the webhook leg is silent too; and the `Feedback:Submitted` analytics event over-counts
> feedback that actually arrived. Producer's read: **Low** (rare since the retry shipped, and every
> failure is logged) — not owner-ruled. Not paged (backlog briefs are not paged); see
> [[features/feedback-button]].
>
> ---
>
> 📌 **2026-09-25 (`2df6bbf`) — counts unchanged (87 rows, 66 open; re-counted).** One cell edit: the
> `0248` row (suppress interstitials for paid citizens) now reads ~~99 ₽~~ **249 Yan** (owner changed
> the price in the Yandex console 2026-09-25). See [[tasks/yandex-catalog-registration]].
>
> ---
>
> # 📊 RE-COUNTED 2026-09-24 at `HEAD` = `6eeceeb` — ONE ROW ADDED, `0299`
>
> **`backlog.md`: 87 rows — 63 `🔲 Backlog` · 16 `➡️ Moved` · 4 `✅ Done` · 3 `🚧 Blocked` · 1 Cancelled;
> 66 OPEN** *(was 86 / 65 at `0d39e4d`; unchanged at `b3ee5de`)*. ⚠️ Counted by me this run, by each
> row's leading status glyph.
>
> **`0299` — tiered ad-impression analytics** (`Ad:Interstitial:{Guest,Free,EarnedCitizen,PaidCitizen}`),
> `🔲 Backlog`, filed 2026-09-24 by a spawned `fkit-producer` on an **owner ruling** (*"New task, close
> 0020"*), relayed by `fkit-lead` (ADR-021); ⛔ not producer precedent. Split from `0020`, which closed on
> the tier-free baseline — see [[tasks/analytics-p1-ad-impression-baseline]]. **Waits on `0250`** (paid
> tier) **and the `0273` client deploy plus a tier cache** (earned tier). The `0203` row (`➡️ Moved` to
> Sprint 4 since 2026-09-12) is unchanged apart from a link path; `0203` itself **closed 2026-09-24** —
> see [[tasks/config-parity-guard-pre-arming-gate]].
>
> ---
>
> # 📊 THE BACKLOG BOARD RE-COUNTED 2026-09-22, LATER THE SAME DAY, at `HEAD` = `0d39e4d`
>
> **`backlog.md`: 86 rows — 62 `🔲 Backlog` · 16 `➡️ Moved` · 4 `✅ Done` · 3 `🚧 Blocked` · 1 Cancelled;
> 65 OPEN.** *(Was 85 / 64 open at `6934226`, the block below.)* ⚠️ **Counted by me this run, at this
> SHA** — this is the **second** sync of 2026-09-22 and it covers only what landed after the first.
>
> **ONE row was added, `🔲 Backlog`, filed 2026-09-22 by a spawned `fkit-producer` with no owner
> channel (ADR-021) on an owner ruling relayed by `fkit-lead` — and ⛔ it is not paged** (the backlog
> rule: a task is not paged until it is done or cancelled). Its substance:
>
> - **`0294`** — *prove a rotated value overwrites the persisted one on the **LIVE** profile box;
>   `0220` §8 step 3.* Shown that the weekend deploy window's **third** profile deploy existed **only**
>   to satisfy `0220`'s verification step 3, and that **no brief said WHICH of the four values to
>   rotate**, the owner chose **"Skip it now, file it separately"** — so that *"`0220` closes with a
>   recorded, deliberate gap rather than an unnoticed one."* ⚠️ **The owner ruled the ACTION only** —
>   the Backlog board is the producer's filing default since the owner named none; **board, rank, owner
>   field and method are all the producer's call** and overturnable in one edit. ⛔ Not producer
>   precedent.
>   🚨 **RECORD THE REASON THE STEP EXISTS — it nearly did not survive.** The owner's **first** instinct
>   was *"rotate nothing, we don't know why the step exists"*, and they **revised it once shown the
>   reason.** `0220` verification step 3: *"A deploy WITH a new value overwrites the persisted one.
>   Persistence must not become a trap where a rotated secret cannot be applied."* **The failure it
>   guards:** if persist-or-reuse always prefers the box's stored value, then **the day a key leaks and
>   a new one is deployed, the box silently keeps the old one** — the operator believes a compromised
>   credential was replaced when it was **not**, and **nothing says otherwise** (no error, no warning,
>   no failed check). ⛔ **Never write this up as "a redundant third deploy."**
>   ⚠️ **ONE STEP DEFERRED, NOT "UNVERIFIED" — both halves or the record is wrong.**
>   ✅ **Already proven, so nobody re-does it:** `tests/scripts/profile-deploy-hardening.test.sh`
>   (**T13 — rotation**, verified present in the tree 2026-09-22) drives the real
>   `persist_or_reuse_secret()` and asserts the overwrite, the reuse of the **new** value on a following
>   blank deploy, the other three persist files **byte-unchanged**, and **no value leaking into deploy
>   output** — gated by `npm test`. 🚨 **NOT proven and it is the whole task: there is ZERO live-box
>   evidence — every T13 assertion runs against STUBS.** ⛔ Do not report the property as fully proven,
>   and ⛔ do not report it as entirely unproven.
>   🚩 **THE METHOD IS DELIBERATELY UNSETTLED**, because each of the four candidates has a production
>   consequence: `YANDEX_PAYMENTS_SECRET` would ⛔ **replace the real Yandex key the owner set** (which
>   `0065`'s open `0195` condition rests on) and break `0065` steps 1–4; `FEEDBACK_TELEGRAM_TOKEN` and
>   `TELEGRAM_PROXY_URL` are live feedback delivery; `FEEDBACK_TELEGRAM_CHAT_ID` would misroute feedback
>   to a different room. 📌 **Rotating `TELEGRAM_PROXY_URL` — a URL, not a secret — to a different valid
>   https value and back was OFFERED AND NOT TAKEN.** ⛔ **It is NOT the chosen method**; it is recorded
>   because it answers the obvious objection — ✅ **this task needs NO real credential.** **Whoever picks
>   it up decides, and should put the choice to the owner first.**
>   ⚠️ **Every window deploy constraint applies**, above all: ⛔ `PROFILE_INTERNAL_ALLOW_IPS` must carry
>   the **full** list — **APPEND, never replace**. See [[systems/weekend-deploy-window]].
>   **Blocks nothing today** — ⚠️ **but `0220` cannot honestly claim its verification step 3 until this
>   runs, and that must be restated at `0220`'s close.**
>   ⚠️ **Tradeoff accepted knowingly:** this board has a demonstrated hold-forever failure mode.
>   📌 **Pull it into a sprint the next time a profile deploy is scheduled** — it costs one extra deploy
>   then, and a whole slot of its own later.
>
> ---
>
> ### 📊 The previous count, kept as the record — 2026-09-22 at `6934226`
>
> **`backlog.md`: 85 rows — 61 `🔲 Backlog` · 16 `➡️ Moved` · 4 `✅ Done` · 3 `🚧 Blocked` · 1 Cancelled;
> 64 OPEN.** *(Was 83 / 62 open at `7eebaf3`.)* ⚠️ **Counted by me this run, at this SHA.**
>
> **Two rows were added this window, both `🔲 Backlog`, both filed 2026-09-22 by a spawned
> `fkit-producer` with no owner channel (ADR-021) on owner rulings relayed by `fkit-lead` — and
> ⛔ neither brief is paged** (the backlog rule: a task is not paged until it is done or cancelled).
> Their substance is recorded here so they are not invisible:
>
> - **`0292`** — *the client-side archive **read** bypasses `archiveEnabled()`; `0159`/ADR-104 darkened
>   the **server** leg only.* The owner, shown a finding a spawned `fkit-architect` turned up while
>   resolving an unrelated `0009`/`0030` contradiction, chose **"File it separately"**.
>   📌 **That contradiction has since been SETTLED — `0009` does NOT block `0030` and the blocker count
>   stays TWO** (architect verdict, owner-accepted, 2026-09-22; ⚠️ **accepted, not proven — ~90 %
>   technical / ~70 % intent**). ⛔ **It has no bearing on `0292`, which was and remains a separate
>   task.** Full record: [[decisions/sprint-4]].
>   ⚠️ **THE OWNER RULED ONLY *THAT IT BE FILED SEPARATELY*** — not the board, not the rank, not the
>   severity; **all three are the producer's call** and overturnable in one edit.
>   **What it is:** `archiveEnabled()` is a hard `false` with exactly **two** consumers —
>   `src/server/Archive.ts` (the write) and `src/client/LocalServer.ts`.
>   **`src/client/JoinPrivateLobbyModal.ts` is not one of them:** its `checkArchivedGame()` fetches the
>   `/game/<lobbyId>` **read** side of the very endpoint the server stopped POSTing to, **ungated**.
>   ⚠️ **BENIGN — no user impact, no failure observed:** the 404 is handled as `"not_found"` and the
>   player sees the ordinary `private_lobby.not_found` message. ⛔ **Not an incident, not a user-facing
>   bug.** ⚠️ **It fires only for lobby IDs that are NOT currently active** — `checkActiveLobby()`
>   returns first for a live lobby — so a **producer's own correction to the hand-over**: the framing
>   *"fires on every private-lobby-ID entry"* was **over-stated**; defect unchanged, volume lower.
>   ✅ **DESTINATION QUESTION ANSWERED on the LIVE PRODUCTION DEPLOYMENT — IT IS OUR OWN
>   INFRASTRUCTURE**, measured by `fkit-lead` with a read-only `GET /api/env`: `apiBaseUrl` and
>   `jwtIssuer` both classified **own infra**, `gameEnv` `prod`, `publicProtocol` `https`.
>   🔒 **Classification only — no endpoint, host, domain or URL recorded anywhere.** ⇒ **no third-party
>   traffic and no 152-ФЗ question; severity stays BENIGN.** ⚠️ **Ceiling: one reading, one moment, TWO
>   fields, PROD ONLY** — dev and preprod unmeasured, and it says **nothing** about identity,
>   entitlements or matchmaking, so ⛔ **`0009` finding 1 is NOT discharged.**
>   **Why it is worth a task, neither reason about today:** it is **live outbound traffic ADR-104
>   intended to stop**, so a reader of that ADR or `0009` would wrongly conclude the path is dark; and
>   **`0030` must repoint this exact call** — its verification item 2 cannot be satisfied without it.
>   **Effort:** small — one guard in one client file, ⛔ **reusing `archiveEnabled()`, never a second
>   flag.** ✅ **Its escape condition — *"if the destination resolves to upstream, re-raise the board"* —
>   WAS CHECKED AND DID NOT FIRE**, so this board is **confirmed correct on severity grounds**; ⛔ do not
>   re-open it on that ground. ⚠️ **The other tradeoff is unchanged and accepted knowingly: this board
>   has a demonstrated hold-forever failure mode**, so a benign task can sit here indefinitely — the
>   *severity* argument for moving it died, not every argument. See
>   [[decisions/adr-104-archiving-disabled]] and [[systems/match-logging]].
> - **`0293`** — *two silent board-record failures: the third `➡️ Moved` row nobody revisits, and
>   `dashboard.sh`'s greedy move-target parse.* Shown both findings, the owner chose **"File it as a
>   task"** over three alternatives they were offered and **declined** — *fix it now*, *fold it into
>   `0050`*, and *leave it* — reasoning that **neither blocks anything today, but both are silent and
>   both will recur**. ⚠️ **The owner ruled the ACTION and the BOARD; they did NOT rule the rank, the
>   owner field, or WHICH FIX IS RIGHT** — the fix is deliberately left open.
>   🟢 **HONEST FRAMING FIRST: NOTHING IS BLOCKED and NO BOARD IS WRONG TODAY.** The two rows that
>   exposed it were corrected 2026-09-22 and every board verifies clean. **What earns it a task is
>   recurrence, not damage.** Both findings share one property, which is why they are **one** brief:
>   each is a record or a parse that goes wrong with **no symptom** — no error, no warning, no failed
>   check — producing a **confident wrong answer**. ⛔ **Splitting them would bury the second.**
>   - **FINDING 1 — a sprint→sprint move updates TWO records when there are THREE.** The procedure
>     updates the sprint plan's Status cell and the brief's `## Sprint`; those agree, so the checker
>     stays silent on the **sprint** boards. A task originally pulled from **this** board carries a
>     **third** record here — its moved-row — and **nothing in the procedure revisits it.** It surfaced
>     by luck: the checker was run against `backlog.md` **specifically**, which `/fkit-status` does
>     **not** do when reporting an active sprint. **Measured blast radius 2026-09-22, as measured and
>     NOT larger: 2 of the 5 tasks moved to Sprint 5 that day went stale** — `0061` and `0238`, both
>     since fixed. ⚠️ **`0285`, `0289` and `0030` were spared ONLY because they have no row on this
>     board at all**, never having been pulled through it — **verified by grep, not assumed.**
>     ⛔ **Do not read "3 of 5 were fine" as a low base rate:** the correct reading is *every
>     Backlog-originated task is exposed, and only those are.*
>   - **FINDING 2 — `dashboard.sh`'s move-target derivation is GREEDY.** Its leading `.*` matches the
>     **LAST** marker in a Status cell, so a row recording its own move history in that column reports
>     the **wrong target with no error** (the trailing `head -1` cannot help — the cell is one line).
>     🚨 **Reproduced directly, and the result is counter-intuitive, which is the trap:** writing the row
>     the way a careful author would — canonical marker **leading**, struck history after — parses as the
>     **STALE** sprint; getting it right requires burying the live marker at the **end** of the cell,
>     which reads worse. **An author cannot get both a readable row and a correct parse.** Nobody has hit
>     it only because every live moved row happens to carry exactly one marker — **nothing checks that,
>     and nothing tells an author it matters.**
>   - ⚠️ **THE EXISTING MITIGATION IS A WORKAROUND, NOT A FIX:** the 2026-09-22 repair put struck history
>     in the **Task** column (unparsed) and asserted one marker per row — that **constrains every future
>     author**, is written down nowhere they would look, and **is enforced by nothing.**
>   - **What to build is DELIBERATELY UNSETTLED** — three options for finding 1 (the move procedure
>     checks all boards · the checker spans boards · `/fkit-status` widens what it reads), and **finding
>     2 is not fixed by any of them.** ⛔ **Whoever picks it up decides, and should put the choice to the
>     owner first.** 🚨 **IT TOUCHES FKIT'S OWN SKILL FILES, WHICH NO RULING TODAY AUTHORIZED ANYONE TO
>     EDIT** — get that authorization explicitly before writing code.
>   - 📌 **Related to `0050` but ⛔ DELIBERATELY NOT MERGED INTO IT** — the owner was offered exactly that
>     and **declined**: `0050` is about a **field's VALUE** being unparseable (`## Sprint` holding prose);
>     this is about a **whole record nobody revisits** plus a parser **silently preferring the wrong one
>     of two valid-looking markers**. ⇒ **Fixing either completely leaves the other untouched.**
>   - **Effort: not estimated** — it depends entirely on which option is chosen and they differ
>     substantially; ⛔ **do not quote a figure.**
>
> 🔧 **Two existing moved-rows on this board were RETARGETED the same day, Sprint 4 → Sprint 5:** `0061`
> and `0238`. Both now name **Sprint 5** in their Status cell, with the earlier Sprint 4 promotion
> **struck, not deleted, because it genuinely happened.** ⚠️ **These are the two stale rows finding 1
> above is about** — they are the evidence, not a separate change.
>
> 📌 **Three rows here were link-path fixes only** (`0248`, `0249`, `0250`): `0014`'s brief moved
> `backlog/` → `done/`, so their hrefs were repointed. Nothing else changed on them.
>
> ---
>
> ### 📊 The previous count, kept as the record — 2026-09-21 at `7eebaf3`
>
> **`backlog.md`: 83 rows — 59 `🔲 Backlog` · 16 `➡️ Moved` · 4 `✅ Done` · 3 `🚧 Blocked` · 1 Cancelled;
> 62 OPEN.** *(Was 81 / 60 open at `ceb5454`.)*
>
> **Two rows added in that window**, both `🔲 Backlog`, both filed by a spawned `fkit-producer` on owner
> rulings relayed by `fkit-lead` — and ⛔ neither brief is paged:
>
> - **`0288`** — *alert rule **A4**: p95 of login latency > 750 ms for 10 min.* Filed **2026-09-19**, one of
>   the six named monitoring gaps [[tasks/profile-identity-s5-monitoring-and-creation-switch]] (`0274`)
>   closed carrying. ⚠️ **A4 is the ONE of the six deferred rules that got a task of its own** — A1, A2, A3
>   and A6 are **deferred for want of login traffic with NO task at all**, and **only A5 exists today.**
> - **`0290`** — *`setup.sh` calls `apt` where the other two deploy scripts call `apt-get`, and `apt` has no
>   stable CLI for scripts.* Filed **2026-09-20**. ⚠️ **Related to but NOT the same as `0286`** (Sprint 4),
>   which is the missing `DEBIAN_FRONTEND=noninteractive` that was **observed blocking a real deploy three
>   times**; this one is the **command choice itself**. ⛔ **Do not merge them on the strength of both being
>   about `apt`.**
>
> 📌 **Also worth knowing, though it is not a row on this board: `0289`** (*prove a Telegram alert arrives
> after an idle period* — `0274`'s amendment A1) was filed **2026-09-19 onto the Sprint 4 board**, not here.
> See [[decisions/sprint-4]].

> # 📊 THE BACKLOG BOARD RE-COUNTED 2026-09-19 at `HEAD` = `ceb5454`
>
> **`backlog.md`: 81 rows — 57 `🔲 Backlog` · 16 `➡️ Moved` · 4 `✅ Done` · 3 `🚧 Blocked` · 1 Cancelled;
> 60 OPEN.**
>
> **One row was added this window: `0287`** — *`setup-profile.sh`'s `PROFILE_IMAGE` digest-pin check is not
> anchored, so a newline-bearing value passes validation and injects arbitrary compose keys.* Split out of
> [[tasks/setup-profile-heredoc-root-command-execution]]'s review as finding **R4**, on an owner ruling
> that ruled **only that it gets its own task** — ⛔ **not the board, not the rank, and NOT the severity.**
> 🔴 **THE TWO REVIEWERS DISAGREE ON SEVERITY AND BOTH VIEWS STAND — Codex `HIGH`, this project's
> `fkit-reviewer` `LOW`** (operator input to an already-root script sits **inside** the trust boundary).
> ⛔ **Unresolved on purpose — the owner rules it.** **Pre-existing**, measured identical through `0282`'s
> old unquoted here-document and its fixed quoted one.
>
> ➡️ **One row left for Sprint 4 and is kept here, naming its destination: `0283`** (the daily
> name-change digest — [[tasks/name-change-daily-digest]]). ⛔ **The PROMOTION is the PRODUCER'S CALL, NOT
> an owner ruling** — the owner ruled the *requirement* and the *zero-count behaviour*, never the board or
> the rank. It discharged this row's own standing recommendation, *"promote to Sprint 4 the moment `0277`
> ships"*, which `0277`'s close on 2026-09-17 satisfied. **It then closed on 2026-09-18 and was observed
> delivering in production on 2026-09-19.**
>
> 🔧 **CORRECTION to the previous count.** The 2026-09-18 entry read **81 rows / 56 `🔲 Backlog`** at
> `00fe479`. **Re-derived from that exact commit: it was 80 rows / 56 Backlog / 59 open.** The row total
> was **over by one**; the Backlog figure was right. ⛔ **The 2026-09-19 figures above are the counted ones,
> not the old total plus one.** *(Was 48 / 37 open when last counted on 2026-09-08.)* ⚠️ **The `➡️ Moved` rows are kept, not deleted** —
> a row that left for Sprint 4 still shows here, and **now names its destination explicitly** (the wording
> changed from a bare `➡️ Moved` to `➡️ Moved to Sprint 4` during this window, which is a **readability fix,
> not a re-ranking**).
>
> **Filed onto this board 2026-09-13 → 2026-09-15** (each with its authority stated, and **several ruled by
> the owner only as *"file it"* — the board and rank are the producer's**):
> `0251` async worker message-handler throws never reach the main thread · `0252` in-page leave leaks the
> renderer, canvas, rAF loop and Transport listeners per game · `0254` a non-root deploy user for the
> profile box · `0255` telemetry compose restart policy · `0256` a server kick leaves `reconnect-session`
> in localStorage · `0258` **nothing reads the certbot renewal log** · `0261` the unfixed null-error
> remainder · `0262` the game box's otel-collector has **never exported host metrics** and its container
> log is unrotated · `0263` is Uptrace's ~14-day retention a hard edition cap · `0264` revisit client
> source-map symbolication · `0267` investigate verifying the player's platform identity · `0268` remove
> the tenure XP claim logic ~60 days after release.
>
> ✅ **Closed off this board:** [[tasks/profile-weekly-backup-copy-verified]] (`0241`) — the first-ever
> weekly backup copy, observed.
>
> ➡️ **Pulled INTO Sprint 4 by owner rulings in this window** (authority split, because it differs per
> row): `0257` (**board AND rank owner-ruled**), `0259` and `0260` (**board only — the rank stays the
> producer's**), `0061` (**the owner overturned THEIR OWN 2026-08-23 Backlog ruling**, on the grounds that
> its stated reason — *"an investigation with no known fix"* — no longer held once the failure was
> reproduced), and `0203`.
>
> 🚩 **The hold-forever failure mode this board has is now named in evidence, not just suspected:** `0061`
> sat here from 2026-08-23 until 2026-09-17 **because nothing forced a re-look**. That precedent is cited
> by name in two later briefs arguing where they should sit.

## Context

`ai-agents/sprints/sprint-backlog.md` collects defined work that is worth doing but has no assigned sprint home. These items should not be implemented until they receive a sprint assignment and, where needed, a full task brief.

> ⚠️ **There are now TWO unsprinted boards, and both must be read to see all unsprinted work** (as of 2026-08-08).
>
> A second board, `ai-agents/sprints/backlog.md`, was added as the default home for any brief filed without a named sprint. Its filename is deliberately **not** `sprint-*` — the status tool finds the active sprint by globbing `sprint-*.md`, so a board of explicitly unscheduled work must stay outside that glob or it can be reported as the active sprint. The older `sprint-backlog.md` (~23 entries, described below) **is** inside that glob, which is the defect being retired.
>
> Its Priority column reads `—` on every row: the board is **unranked by design**, and needing a rank is the signal to pull the task into a sprint. See [[systems/agent-conventions]].
>
> 📌 **UPDATED 2026-09-08 — the OLDER board (`sprint-backlog.md`) changed in four ways, all on owner rulings given live in session. Counted directly at `HEAD` = `f7d28eb`: 25 rows, 23 `⬜ No sprint` + 2 `⏸ Parked`, ALL 25 OPEN.** The *"~23 entries"* figure at the top of this block is **superseded, not deleted**.
>
> **(1) ✅ Its two non-canonical status values were RATIFIED, then WIDENED the same day.** `⬜ No sprint` and `⏸ Parked` are no longer drift — they are **board-level exceptions to the canonical vocabulary**, first ratified as valid on `sprint-backlog.md` **alone** and then, **later the same day, widened to `backlog.md` as well.** 🚨 **The source records the widening as a DELIBERATE RE-SCOPING of a same-day ruling, not as what was always meant**, and keeps the narrow wording struck rather than deleted. **Why:** task `0001` retires `sprint-backlog.md`, and under the narrow wording those rows could only reach `backlog.md` by being **flattened to `🔲 Backlog`** — destroying the distinction just ruled worth keeping. Full treatment on [[systems/agent-conventions]]. ⚠️ **Neither value is rendered by `/fkit-status`**, and ratifying them did not change that.
>
> **(2) ➕ Two rows appended (`0026`, `0029`) — SUPERSEDING a recorded 2026-08-14 reconciliation decision that deliberately did NOT add them.** `0026` (fix compact-map shore generation in the Go map generator) and `0029` (in-game hint display on match-start and win screens) were **board-invisible**: each had a brief but appeared in **no sprint file's table at all**, so nothing rendered them and no status run could see them — the same class as `0022`, `0020`, `0024` and `0028`. ⛔ **The 2026-08-14 note is KEPT on `plan-sprint-5.md` *(since 2026-09-26 at `sprints/done/plan-sprint-5.md` — Sprint 5 closed)* as the record of *why* they were parked — superseded rather than deleted.** Both briefs declare `Sprint 5` in their own `## Sprint` field, but that plan carries **no brief-linked rows** and its scope statement excludes both, so this board — *"defined and worth doing but not assigned to any currently planned sprint"* — is the accurate home; the same handling `0027` got for Sprint 6. ⚠️ **Neither was added to the Sprint 5 plan**, and **status, priority and dependencies are untouched — this is visibility only.** Their briefs' `Low` / `Medium` ranks do **not** appear here; this board has no Priority column and the rank lives in the brief. **Rows were appended, not inserted** (ADR-035), which places them below the two `⏸ Parked` rows — position-by-append, **not** a grouping judgement. See [[decisions/adr-105-compact-maps-out-of-rotation]].
>
> **(3) 📝 Task 7 (Leaderboard: Core System) was BRIEFED as `0234` — as an INVESTIGATION, and that is deliberate.** It was **the one unbriefed row on this board with a known downstream dependency** (Sprint 5's Leaderboard Rewards row depends on it), which is why only it was briefed. 🚨 **This is emphatically NOT an implementation brief, and it carries an explicit instruction not to write implementation briefs off it.** The reason: **the entire source material is two lines in `plan-index.md` plus this board's own Items section**, and **six decisions that change what gets built are unmade** — ranking metric, scope, reset cadence, render surface, backing store, and anti-cheat posture. ⚠️ **The `1–2 weeks` effort figure is the estimate for the WHOLE IMPLEMENTATION, not the investigation; it predates every open question and is unvalidated.** ⛔ **Status and priority unchanged — briefing schedules nothing.** ✅ **Verified not a duplicate** of `0161` (done — a human player count in a "Players Only" label) or `0210` (a policy decision about the existing **Yandex platform** leaderboard); both were read and the verdict recorded so it is not re-derived. See [[tasks/leaderboard-player-count]] and [[tasks/singleplayer-leaderboard-reporting-policy]].
>
> **(4) ℹ️ The remaining unbriefed rows stay unbriefed BY CHOICE, not by oversight** — an explicit owner decision of 2026-09-08. Only Task 7 was briefed, because only it has a known downstream dependency.
>
> 🚨 **TWO of this board's rows are RESIDUE — duplicates of work already tracked and briefed on `backlog.md`.** `Task 9 — Re-enable Flags` duplicates `0010` (whose title literally reads *"(Task 9)"*) and `Task 9a — Re-enable Territory Patterns` duplicates `0011` (*"(Task 9a)"*); both `0010`/`0011` carry live `🚧 Blocked` statuses with dated reasons on the newer board. ⇒ **The true unique blind spot is 23 rows, not 25.** ⛔ **Consolidating Task 9 / Task 9a across as new rows during `0001` would CREATE duplicates** — they must be dropped or merged, and their `## Items` prose checked for context worth folding into `0010`/`0011` before anything is discarded.
>
> **Eleven tasks are filed on the new board** as of 2026-08-09. `0001`–`0004` were written during project initiation (2026-08-08) and are toolkit/process migrations rather than game work; `0005`–`0011` came out of the open-questions interview and its follow-ups on **2026-08-09**, each authorised by an owner ruling recorded in that session.
>
> | ID | Task | Status on the board |
> |---|---|---|
> | `0001` | Consolidate unsprinted work onto `backlog.md` and **retire `sprint-backlog.md`** | 🔲 Backlog |
> | `0002` | Migrate `tasks/backlog/` to the task-folder convention | 🔲 Backlog |
> | `0003` | Migrate `tasks/done/` and `tasks/cancelled/` to the task-folder convention | 🔲 Backlog |
> | `0004` | Reconcile legacy status markers in the sprint plans to the canonical vocabulary | 🔲 Backlog |
> | `0005` | `ADMIN_TOKEN`: fail closed on a missing secret, and compare in constant time | 🔲 Backlog |
> | `0006` | Investigation: `SLOW_TURN_THRESHOLD_MS` vs the 66.7 ms turn interval | 🔲 Backlog |
> | `0007` | Investigation: blast radius of the `src/core` → `src/client` imports | 🔲 Backlog |
> | `0008` | Migrate `PrivilegeRefresher` to fail-closed | 🚧 **Blocked by design** — needs `0009` findings **and** the first paid entitlement |
> | `0009` | Self-host the upstream OpenFront API dependency (findings phase) | 🔲 Backlog — **pull ahead of any cosmetics monetization work** |
> | `0010` | Re-enable flags as a paid non-country cosmetic (Task 9) | 🚧 Blocked — `0009` findings + payment infra + owner decision on the design set |
> | `0011` | Re-enable territory patterns (Task 9a) | 🚧 Blocked — `0009` findings + payment infra + owner rulings (pattern set, ad coupling) |
>
> Execution order for the migration set is **0002 → 0003 → 0001 → 0004** — dependency order, *not* ID order. `0005`–`0009` are independent of it and of each other. IDs were allocated when each brief was written; ordering lives in each brief's `**Depends on:**` line. The board is **unranked by design**, so there is no rank to raise — the owner's ruling is that `0009` is **pulled into a sprint ahead of any cosmetics monetization work**, and that ordering takes effect at pull time.
>
> **None of these eleven briefs have wiki task pages**: the wiki does not page a task until it is done or cancelled. They are summarized here instead. Task `0001` is what eventually collapses these two boards back into one.
>
> **What the new briefs are about, in one line each:**
>
> - **`0005`** — `ADMIN_TOKEN` has two defects, one of which is the real one: a missing or empty value silently falls back to a literal placeholder committed to a **public** repo, so a secret whose absence degrades to a known public value reports itself as protected. The `!==` non-constant-time comparison at all five check sites is the minor second. The profile server's `InternalAuth` already does both correctly and is the pattern to copy.
> - **`0006`** — the slow-turn threshold (100 ms) is *larger than the turn interval* (66.7 ms), leaving a 33 ms band where the server is falling behind and telemetry is silent. Investigation, not a fix: the naive answer of setting it to 66.7 may trade a blind band for alert noise, and the right value depends on the current distribution. See [[decisions/adr-107-turn-interval-1-5x]].
> - **`0007`** — `src/core/GameRunner.ts:1` and `src/core/game/GameImpl.ts:1` import from `src/client/`, undermining the deterministic shared tier that makes hash-based desync detection meaningful. Both inherited from upstream. Owner's ruling was "investigate the blast radius first" — a type-only symbol is a two-line fix and a lint rule; real runtime code needs proper scoping.
> - **`0008`** — the pre-committed fail-closed migration from the [[decisions/adr-102-privilege-refresher-fails-open]] ruling, filed now so the commitment is a scheduled task rather than a promise inside a document. **Deliberately blocked** on two conditions, not one.
> - **`0009`** — identity, archive, and matchmaking still point at an external OpenFront-style service. Owner's ruling: **to be self-hosted eventually** — not a dead leftover, not a permanent dependency. It **grew teeth on 2026-08-09**: cosmetic entitlements (`flares`) come from that upstream API, so it blocks the cosmetics monetization path, not just the archive task. ⚠️ If the call is live it is also a 152-ФЗ question, since the compliance position rests on all infrastructure being RU-resident — **not an accusation that it is live; that is the first thing the task must determine.**
> - **`0010`** — flags as a paid **non-country** cosmetic. The `/flags/*.svg` 404 is **by design** (see [[decisions/adr-106-flags-suppressed]]); do not "fix" it by restoring legacy country flags. Yandex Games bans real-country flags and names, so whatever ships must be non-country designs only.
> - **`0011`** — territory patterns, the highest-visibility cosmetic in the game and the strongest upsell surface. The plumbing already exists (`CosmeticsSchema`, `isPatternAllowed()`, `isColorAllowed()`, `PatternDecoder`) — a re-enable and a content decision, not a build from scratch. ⚠️ **Patterns already control ad revenue:** `src/client/GutterAds.ts:35` suppresses ads for any player holding a `pattern:` flare, so granting a pattern removes that player's gutter ads **today**, before anyone deliberately decided to link the two. Whoever scopes this must rule on whether that coupling is intended.
>
> **The cosmetics monetization chain.** `0010` and `0011` are the **root** of a dependency chain two later sprints already assume is done:
>
> ```
> 0009 (entitlement origin)  →  0010 flags + 0011 patterns
>                                    ↓
>                     Sprint 5 Task 8a (nickname styling)
>                     Sprint 5 Task 15 (custom uploaded flags/patterns)
>                                    ↓
>                     Sprint 6 paid map packs (purchase surface)
> ```
>
> Until 2026-08-09 neither root had a brief, a sprint, or an owner — the chain rested on nothing. `plan-index.md:87-88` assigns both to Sprint 4, but neither appears in the Sprint 4 plan document. Both are now briefed and blocked, which is honest; previously they were invisible. See [[decisions/sprint-5]] and [[decisions/sprint-6]].

> **Board evolution since 2026-08-09** (the eleven-row snapshot above is history, kept as written):
>
> - **Every legacy flat-named brief now lives in an ID-prefixed task folder** (`0012`–`0040` cover the migrated items already described in prose below — personal inbox is `0012`, profile-store epic `0013`, catalog registration `0014`, sec10/sec11 are `0015`/`0016`, citizenship earned/paid `0017`/`0018`, mobile WebGL `0031`, 152-ФЗ compliance `0048`, and so on).
> - **2026-08-14 scoping** added `0043`–`0048` (defense-post range visibility, infinite-gold/no-nukes rotation, VPS registry credential hygiene, feedback contact-field removal — since done, deploy transport secret hygiene, and the 152-ФЗ compliance task).
> - **`0048` scope grew by owner ruling (2026-08-21):** the email-subscribe modal's 152-ФЗ exposure — flagged during `0046` as **larger** than the removed feedback contact field — is folded into `0048` as an in-scope item (consent/privacy-policy/retention/deletion, or drop the feature; the drop-vs-consent product call waits for the findings). Rejected alternatives: a separate task; dropping the feature now.
> - **Project-heal (2026-08-10) added `0050`–`0053`** — sprint-field reconciliation, a bare-legacy-identity sweep of the knowledge-base (`0051`), the wiki-vault legacy-filename follow-up (`0052`, owner-ruled to run after `0003`), and tracking the upstream fkit `dashboard.sh` `PLAN_SPRINT` resolution defect (`0053`, handed to the fkit maintainer — not this repo's fix to make).
> - **The 2026-08-22 outage** ([[decisions/incident-2026-08-22-public-lobbies-outage]]) filed `0057`–`0059` here; `0057` was promoted into Sprint 4 the same day (owner-ruled to run before `0056`), its row kept as `➡️ Moved`; it **closed 2026-08-26** on the Sprint 4 board — see [[tasks/worker-routing-dead-worker-investigation]]. `0058` (`Worker.ts` missing `server.on("error")` — refuted as the outage's cause) and `0059` (precompile the server for prod instead of `ts-node/esm` — the leading unproven hypothesis for the worker death; owner-ruled 2026-08-23 to stay here) remain. Under the ruled 18/20 quorum the misroute exposure `0057` sizes is up to ~2-in-20 (~10%), not the earlier 1-in-20 estimate.
> - **The outage config-drift sweep (2026-08-23)** added `0061` (prod Telegram feedback delivery dead and silent — the "needs `TELEGRAM_PROXY_URL`" diagnosis is disproven, so it is an investigation; strongest promotion candidate on this board), `0062` (filed here, **verified same day as blocking `0017`/`0018`, promoted to Sprint 4** — row kept as `➡️ Moved`), and `0064` (a deploy-time config parity guard). **`0064` is the surviving guard task**: a near-duplicate, `0072`, was approved from the 2026-08-24 interview and cancelled the same day, its specifics merged in — see [[decisions/cancelled-tasks]]. ⚠️ **`0064` ships only after `0062` AND `0063` land**; armed earlier it would correctly fail every deploy on their known gaps. 🔧 **Updated 2026-08-30: `0063` has landed** — fixed and deployed in release `362a2f9` ([[tasks/prod-api-env-https-apex]]). `0062`'s deploy-script fix shipped in the same release **with the token deliberately left blank**, so a `0064` presence check would pass on a variable that is doing nothing — the guard must assert **non-empty**, not merely present.
> - **`0063`'s investigation reframed the auth question and filed two briefs here (2026-08-24).** There is **no auth service on this origin** — no login routes, no JWT signing, and the JWKS URL serves the SPA HTML — so the Discord/token login UI is dead code. `0069` is the **product decision**: build an auth service someday, or commit to Yandex-only and remove the surface. `0070` is the `TokenLoginModal` silent failure (`TokenLoginModal.ts` has its alert commented out, so failures are invisible); whether it is restore-or-remove **follows `0069`'s ruling**, so do not build it first.
> - **`0199` filed 2026-08-28 — the first product question routed here out of a closing review ledger.** (`0198`'s path fix has since **deployed** in `362a2f9`; the host question this brief carries is untouched by that and remains unruled.) A private-lobby invite shared from the Yandex build takes the recipient **outside the portal iframe**; the question is portal-relative vs standalone invite. Surfaced during `0198` (which fixed the **path** on that same line and deliberately left the **host** open), and owner-ruled the same day that it must not stay as an undecided note in a closing ledger. **Backlog / Unscheduled at producer rank, owner-confirmed as explicitly not a Sprint 4 item** — nothing is broken for players, and the shape of the fix is unknown. An investigation-and-decision task: no `src/` change is permitted by its own verification. See [[decisions/yandex-invite-portal-boundary]].
> - **Two 2026-09-01 additions, both out of the Sprint 4 close-out batch, and both about the SAME blind spot: nothing runs the shell test harnesses.** `0201` — **nothing runs the shell test harnesses, so they can rot unnoticed.** Filed from `0195`: `tests/scripts/profile-deploy-hardening.test.sh` was broken for roughly two months because there is **no npm script, no `npm test` reach** (the jest config matches TypeScript only), **no git hook, and no CI at all** that ever runs it. The brief deliberately **frames the problem and does not pick the gate** — npm script vs `npm test` vs pre-push vs CI is an **owner ruling at the plan gate**, and CI is a materially bigger change than the rest. Producer's rank, **not** an owner ruling. `0202` — **the deploy harness prints ✅ for assertions an early abort satisfies vacuously**: 13 vacuous pass lines across seven blocks, verified on a clean worktree. ⚠️ **The filing claim did not fully hold** — four of those blocks already carry distinguishing-message assertions and those are what caught the breakage, so **no block was fully false-green: the defect is LATENT, not realized**, and the parallel drawn to `0196` is weaker than filed. Priority **`Low` — an owner ruling of 2026-09-01**, superseding the producer's earlier Low–Medium rank. 📌 **`0202` is OPEN, not cancelled** — the owner ruled it *down*, not *out*. Both trace back to `0060`, whose own note records that nothing checks its change automatically. See [[tasks/yandex-payments-secret-forwarding]] and [[tasks/container-log-retention]].
> - **Two further 2026-08-24 additions.** `0071` — map label density tuning at mid-zoom: the owner judged `0041`'s shipped labels too cluttered at mid-zoom, which is exactly the tuning pass `0041`'s own clutter flag anticipated; `src/client/` only, and the owner's eye is the acceptance gate. `0073` — remove inert upstream HTML leftovers (audit §H3: commented `og:` / googletag / Publift fragments plus a dead Steam link); deletion-only, and footer mentions stay per the `0066` ruling.
>
> - 📌 **2026-09-02 — four board-invisible briefs made visible here, one new brief filed, one row started, one stale gate cleared.** All on owner rulings given live in session.
>   - **`0023`** (Streamer Program — verified streamer status and in-game customization), **`0024`** (UX: faster access to quick messages), **`0028`** (hint videos — content production) and **`0043`** (defense-post range: show a faint area for already-built posts) each had a brief but appeared in **no sprint file at all**. Rows were **appended, not inserted** (ADR-035); the rows change nothing about the briefs. ⚠️ **`0024` had NO `## Sprint` heading at all** — it went `## ID` → `## Priority` with the "no sprint assigned" text buried inside the Priority line; the heading was created in the same pass on owner Ruling B, reading `Backlog — unscheduled`. That is the only brief change; Priority, Status and Owner are untouched.
>   - **`0028` is LIVE THIS WEEK but deliberately NOT marked `🔄 In progress`** — it is content production the owner still owns entirely for Version A (Russian captions plus voice-over), running alongside an agent-assisted capture track, so an in-progress marker on an engineering board would misreport who is doing what. **Four production decisions were ruled:** format is **MP4, not GIF** (the brief left this open; **GIF cannot meet both the 1000 px width and the under-2 MB budget — measured**, so the choice is closed), **the HUD stays in frame**, the **first batch is topics #2, #3, #4, #5** (conquering territories, empty territory, bots vs nations vs players, terrain types), and topics **#1, #7 and #8** (boats, trade routes, capturing enemy trading ships) are **explicitly DEFERRED to their own spike, not dropped**. A feasibility spike confirmed unattended agent capture works. ⚠️ **Topic #6** (construction price progression) carries **no ruling either way** — it is in neither the first batch nor the deferred set. `0028` feeds `0029-hint-videos-in-game`, which cannot begin until 3–4 clean assets exist — a *Blocks* fact, not a *Depends on* fact; `0028` depends on nothing.
>   - **`0203` filed** — the ten-item pre-arming gate for the config parity guard, split out of `0064` because the gate is bigger than `0064`'s remaining scope implies and keeping it there would turn a shippable unit into a long-running container. Filed **here rather than on Sprint 4 deliberately**: no owner ruling scheduled it, and it cannot start until `0064`'s report-only production run has happened, so a Sprint 4 row would assert a commitment nobody made. `Medium–low` is the producer's rank. Detail — including the R1 client blind spot, the undispositioned R4, R12 and its unresolved `env_file` question — on [[decisions/config-parity-failure-class]].
>   - **`0201` moved to `🔄 In progress`, and its plan-gate decision is RULED: fold the shell harnesses into `npm test`** (the brief's candidate 2). The other three candidates are **rejected** — its own npm script, a pre-push hook, and **CI explicitly: the owner is not introducing a CI platform for this.** Phase 1 is therefore closed before the task starts. ⚠️ Candidate 2's cost is **not waived**: the harness runtime must be **measured** first, and the in-or-out call on `scripts/test-check-docker-secret-boundary.sh` — which requires Docker — is still open in the brief.
>   - **Sequencing ruled for the `0201`/`0202` pair: `0201` goes FIRST, `0202` second, and `0202` stays `Low`.** Both briefs record a *preference* for `0202` first (a gate is worth more over assertions that mean what they say); **the owner ruled against it.** 📌 **Recorded so neither point is re-raised — do not re-litigate either.**
>   - 🔧 **`0047` (sec13): the "After T4g (PR #125) merges" gate was STALE and is CLEARED.** Struck rather than deleted so the correction is auditable. `T4g` resolves to board task `0183-profile-04g-argv-concurrency-hardening` (title ends `(T4g)`, PR #125), which is **already in `ai-agents/tasks/done/`** — re-checked the same day. **Nothing open blocks `0047`.** The remaining "land alongside `sec12`" note is a coordination suggestion, **not** a prerequisite.

## Decision

Keep no-sprint work separate from active sprint plans so the active roadmap does not imply these tasks are approved for immediate implementation.

Current no-sprint items include rewarded ads minimal version, leaderboard core, citizen-only private lobbies and spectating, flag and territory-pattern re-enablement, Monitoring & Alert Bot Phase 1/Phase 2, mobile memory/WebGL rendering failures, security follow-ups sec10/sec11/sec12/sec13, 152-ФЗ notification/consent work, Worker Init Timeout map-transfer work, the no-nukes bot SAM launcher fix, two staged bot anti-SAM nuke tactics, forcing no-nukes rules when infinite gold appears in public rotation, removing the dead FuseTag polling loop, and fixing `GutterAds` listener lifetime. Parked items include deep mobile rendering optimization and Microsoft Clarity session recordings.

The degraded-mode citizenship-card UX task is no longer no-sprint backlog as of 2026-07-02. It moved into Sprint 4 because earned and paid citizenship should not launch while Yandex SDK timeout/failure sessions still see a dead auth CTA in the citizenship funnel. See [[decisions/sprint-4]] and [[tasks/citizenship-card-guest-cta-no-sdk]].

The monitoring alert bot phases were added on 2026-06-04 after the telemetry VPS freeze/outage findings. Phase 1 is the near-term incident-prevention slice: external dead-man's-switch heartbeat, telemetry-VPS on-box disk/RAM/swap/OOM/container checks, shared Telegram helper, Russia-proxy routing, and digest/dedup/recovery alert UX. Phase 2 follows only after Phase 1 is deployed and proven, adding game-server VPS coverage plus slower-degradation hygiene such as ClickHouse/file-log growth attribution, TLS/certbot checks, sustained CPU load, backup health, predictive disk growth, and game-server availability heuristics.

The mobile memory/WebGL rendering task was moved out of Sprint 4c on 2026-06-03. It has visible Uptrace signal around low-memory `getImageData` / `createImageData` failures and WebGL context failures, but its fix likely requires profiling, device-specific testing, graceful renderer fallback, and better device context in error logs. It should be scheduled only once mobile crash/performance data is clearer.

Worker Init Timeout is a medium-priority join-path hardening task. The brief records that the Web Worker redundantly re-downloads the already-preloaded map binary during join, creating a latent 5-second timeout risk and wasting about 5.6 MB per match start; the preferred fix is to transfer loaded terrain buffers into the worker, raise the timeout as a fallback, and clean up timed-out workers.

The no-nukes bot SAM launcher fix is a small gameplay-efficiency backlog task. In matches where nukes are disabled, bots still build SAM launchers even though no nuke can exist; the intended fix is to skip the SAM spawn path in `FakeHumanExecution.handleUnits()` when silos are disabled.

The bot anti-SAM work is deliberately split into two no-sprint tasks. The first investigates radius-aware hydrogen-bomb scoring and offset targets outside the 70-tile SAM range but inside the H-bomb's 80-tile total-destruction radius. The second depends on that refactor and adds coordinated `(SAM level + 1)` atom-bomb salvos to exhaust interception capacity. Both affect `FakeHumanExecution`, require `src/core/` tests plus live real-map validation, and should decide difficulty gating before implementation.

The redirected infinite-gold public-rotation task keeps `infiniteGold` in the four-option weird-setting pool but pairs it with `disabledUnits: [UnitType.MissileSilo]`. This preserves the unlimited-economy novelty while removing public nuke spam; the overall weird-mode chance remains 20% across four options.

Two side bugs from the app-bootstrap investigation are now no-sprint backlog items. `initializeFuseTag` starts a perpetual 100ms polling loop even though the Fuse ad script is commented out in both HTML templates. `GutterAds.hide()` removes its `userMeResponse` listener while the element remains connected, so after the first game/lobby leave it stops reacting to login-state changes.

The 152-ФЗ compliance item was deferred out of Sprint 4 on 2026-06-28 with risk explicitly accepted. The prior hash-based avoidance plan was invalidated: hashing the Yandex ID does not remove the notification/consent obligation. The backlog task should produce a v2 findings document and likely cover Roskomnadzor operator notification, consent/privacy-policy text, display-name handling, email-subscribe PII, and future archive PII surfaces. See [[decisions/personal-data-152fz-compliance]].

The sec12/sec13 deploy-security items came from profile-deploy hardening reviews. sec12 narrows registry credential blast radius on public boxes through scoped pull-only credentials and isolated/logout Docker config. sec13 closes transport-layer secret hygiene gaps across profile and telemetry deploys: telemetry local EXIT-trap cleanup parity and 0600 remote env-file creation.

## Consequences

- Backlog task files such as `ai-agents/tasks/backlog/0031-mobile-webgl-rendering/brief.md` remain source briefs, not wiki task pages, until the work is assigned or completed.
- Sprint 4c no longer carries mobile WebGL rendering as an active stabilization item. The lobby/map-fetch investigation shipped; client null-ID triage remains a separate Sprint 4 follow-up that should use deployed symbolicated traces.
- Monitoring & Alert Bot Phase 1 should be treated as unusually high-value no-sprint ops work because it protects the observability stack that stabilization depends on; Phase 2 should not leapfrog Phase 1.
- Deep mobile rendering optimization remains parked until mobile DAU consistently exceeds 1,500, but the WebGL/memory task can be scheduled earlier if crash data justifies it as a targeted stability fix.
- Worker Init Timeout should not block production releases by itself, but before shipping its fix, validate the join path on a valid-TLS host because the dev bare-IP host with a certificate error is not representative of production browser caching.
- The no-nukes SAM fix is backlog, not active sprint work; it should still get `src/core/` tests because it changes bot build execution.
- The H-bomb offset-targeting investigation must land before the multi-nuke saturation task; neither has a sprint home, and synthetic-map tests alone are insufficient for their spatial targeting claims.
- The infinite-gold adjustment is a public-match quality task: keep the mode, force nukes off for that public modifier, and leave the four-option probability split unchanged.
- The FuseTag and GutterAds tasks are independent cleanup bugs from [[tasks/app-bootstrap-single-entry-point]]; they should not be bundled into the bootstrap refactor retroactively.
- The 152-ФЗ backlog item is a conscious accepted-risk deferral, not a resolved legal gate. Do not revive the cancelled Yandex-ID hash implementation as a compliance fix unless new legal findings establish a real benefit.
- sec12/sec13 are hardening follow-ups for live deployment paths; sec12 is more release-adjacent because it concerns registry credentials on the live profile box. 🔧 **Corrected 2026-09-02: sec13 (`0047`) is no longer gated.** Its recorded "After T4g (PR #125) merges" prerequisite was stale — T4g (`0183`) is already done — so `0047` is startable whenever it is scheduled. It stays `Low` priority and post-release, and it is **not** a citizenship/profile go-live blocker.
- 📌 **UPDATED 2026-09-03 — this board's win-condition set changed three ways.** **(1) `0206` LEFT it:** promoted into Sprint 4 on an owner ruling given live in session, its row here **kept as `➡️ Moved`, not deleted** — ~~⚠️ **scheduled is not started**, it sits on Sprint 4 as `🔲 Backlog`~~ ✅ **planned, built, reviewed and CLOSED later the same day** as `✅ Done (agent-closed — not owner-verified)`. 🔴 **Nothing was run live and the XP loss is not fully closed** — see [[decisions/sprint-4]] and [[decisions/clientless-leader-win-policy]]. **It also spawned four briefs, and ALL FOUR are on THIS board, all `🔲 Backlog` and all unscheduled** — `0207`, `0208` (measure incidence — 📌 **widening now SETTLED: Part A multiplayer clientless-leader, Part B Singleplayer award incidence, not to be merged**; see [[tasks/measure-clientless-leader-and-solo-awards]]), `0209` (define what `placement` means, then fix the literal `1` — [[tasks/placement-semantics-literal-one]]) and `0210` (Singleplayer reports nothing to the platform leaderboard, owner-ruled — [[tasks/singleplayer-leaderboard-reporting-policy]]). 🔧 **Correction to this lint's own earlier note: `0210`'s row IS on the board** — verified directly at `ai-agents/sprints/backlog.md` line 59, with `0208` at `:57` and `0209` at `:58`. An earlier read of this file missed it; that read was wrong. **(2) `0205` STAYS, and its premise is now CONFIRMED** by a headless deterministic simulation on the real World map (bot team on top **12/12**, `setWinner` **0/12**, guard proven **causal** 3/3, the 95 % route crossed at ≈ 7–10 minutes on the shipped public config, and the defect **passivity-dependent**). ⚠️ **Simulator, not production — frequency in the field is still unmeasured**, and the sweep's "active" players were `FakeHumanExecution` at Medium, better than a casual human, so **the real crossover is probably higher than 40 %.** Its **Low–Medium rank was WEIGHED AND HELD** against that evidence on an owner ruling — busy lobbies are safe, so the trigger stays private and quiet lobbies; **not inertia**. See [[tasks/teams-bot-team-win-stall]]. **(3) `0207` was APPENDED** 2026-09-03 (ADR-035: appended, not inserted) — a **comment-only** correction to `WinModal.buildPlayerParticipation`, which claims AI players are skipped from participation when the skip is on `clientID === null` and therefore **includes** them. Harmless today, a trap for whoever plans `0206`. 📌 **`0206` was planned and shipped the same day, BEFORE this was fixed, and did not trip on it** — the shipped predicate carries no `PlayerType.AiPlayer` exclusion, as ADR-110 requires. **The trap now aims at `0205`.** See [[tasks/winmodal-participation-comment-correction]].
- 📌 **UPDATED AGAIN 2026-09-04 — this board's win-condition set changed THREE more ways, and all three matter.**
  **(1) 🔴 `0206` WAS REVERTED.** Owner ruling, live in session. **Its behaviour is not in the game and was NEVER DEPLOYED.** It is still `✅ Done` and still in `tasks/done/` — **correctly, the work was done** — but the **effect** was reverted. **The plan's PREMISE was disproved by measurement**; ⛔ it was **not** buggy and did **not** cause the stall. 🔴 **The XP loss it was scheduled to close is STILL OPEN AND STILL LIVE**, and was **measured**: `ending game with 11203 turns` → `archiving game`, **no `handleWinner`, no `creditMatchXp`**, and a **Nation at 100.0 % of the map with the match still not ending.** See [[tasks/ffa-clientless-leader-fallback-award]].
  **(2) 📌 `0208` AND `0211` LEFT THIS BOARD** — both promoted into Sprint 4 on 2026-09-04, their rows here **kept as `➡️ Moved`, not deleted**. **`0211`** ([[tasks/credit-participation-xp-elimination-or-match-end]]) is `0206`'s replacement — credit participation XP at **elimination OR match end**, covering **survivors** and **Team mode**, with **Singleplayer explicitly OUT**; rank `Medium–High`, **the producer's**, the owner having ruled **scheduling only**. **`0208`** was **re-ranked `Medium` → `High`** — 🔴 **the instruction to raise it is an OWNER RULING, the value `High` is the PRODUCER'S judgement**; ⛔ do not restate it as "the owner ranked it High". 🔴 **ORDERED: `0208` must be deployed and collecting data before `0211` SHIPS** — ✅ **planning and building `0211` in parallel is explicitly fine, only the ship is ordered**, and ⚠️ **neither task is `🚧 Blocked`.** ✅ **SATISFIED AND SPENT 2026-09-11:** `0208` was measured and closed, the owner cleared the gate, and then **ruled `0211` be BUILT** — it now reads `🔄 In progress` on Sprint 4, ⚠️ **with no session owning it, no plan approved and no code written.** 🚨 **Its ship destroys `0208`'s pre-fix denominator permanently — knowingly accepted, ⛔ not a gap to close later.** 📌 **Same day, `0205` — still on THIS board, `🔲 Backlog` and unscheduled — was RE-RANKED on an owner ruling, AND THE VALUE WAS SIGNED OFF THE SAME DAY:** ✅ **the rank in force is `Medium`** (~~🟡 producer proposes `Medium`, ⛔ **rank in force still `Low–Medium`**~~ struck, not deleted). ⛔ **Three authorship layers, never flattened:** the owner ruled **THAT** it be re-ranked (the *"frequency is unmeasured"* premise being false) · the producer proposed the **VALUE `Medium`** · the owner **SIGNED `Medium` OFF**. ⛔ Never *"the owner ranked it `Medium`"*, never *"the producer set it to `Medium`"*. ⛔ Status, scope and folder unchanged — **rank only.**
  **(3) 🔴 TEAM MODE HAS THE SAME XP LOSS.** `checkWinnerTeam()` carries the **same guard shape** as `checkWinnerFFA()`, so a bot-team-led match stalls and loses its XP identically — **found at the revert, unnoticed across `0022`, `0206` and `0205`.** ⚠️ Reported, **not re-verified by symbol**. ⛔ **`0205`'s status, scope and rank are UNCHANGED** — the owner has not ruled on them, and `0211` does **not** merge with, replace or gate it.
  **Still on this board and unscheduled: `0205`, `0207`, `0209`, `0210`.**
- 📌 **The winner predicate for `0205` and `0206` was ruled 2026-09-03 — ADR-110, accepted, ONE POLICY across both modes:** an AI player may be declared winner; `clientID() !== null` stays, with **no `PlayerType.AiPlayer` exclusion**. 🔴 **UPDATED 2026-09-04: that predicate now exists in NO shipped code** — `0206` reverted, `0205` unbuilt. **The ADR is unaffected as a policy and is NOT superseded**; it is a live policy awaiting its first implementation. 🔴 **It carries a KNOWN EXPIRY** — the owner accepted it knowing a durable, player-visible winner surface is **planned**, so it **must be re-examined before any leaderboard, match history, announcements feed, share card or similar ships.** Never cite it as settled-forever. See [[decisions/adr-110-ai-winner-allowed]]. **Nations and Bots stay excluded**, and the **all-Nations team** case was deliberately **deferred to `0205`'s plan time** — a decision with a known shape, not an oversight.
- ~~**`0205` and `0206` are the win-condition pair filed 2026-09-02 out of `0022`, both `🔲 Backlog` and unscheduled.**~~ **(Struck 2026-09-03 as to `0206` only — see the two entries above. The rest of this entry still stands.)** `0205` is the **Teams** half (risk 2, split out on ruling **R4**); `0206` is the **FFA** half (the timer/threshold award declined for `0022` on ruling **R2**, plus review finding **R1** accepted as a residual). 🚨 **`0206` is the one that matters operationally: until it ships, an FFA match led by a bot or a Nation at the win threshold silently loses the whole match's match-end XP for every player, in production.** ~~✅ **`0206` SHIPPED 2026-09-03 into the repo** — 🔴 but nothing was deployed, so that sentence still describes production today~~ 🔴 **STRUCK 2026-09-04 — `0206` WAS REVERTED AND NEVER DEPLOYED, so it is not even in the repo. That sentence describes production, and it is now the whole story.** ⚠️ **And the case the award "still missed" — every clientful player eliminated — turned out to be *the* case, not a corner case.** Their branch scope was ruled **once for both — timer AND territory threshold** — deliberately, so `checkWinnerFFA()` and `checkWinnerTeam()` cannot end up with inconsistent policies. ⚠️ **Two conditions ride with that ruling:** it is a materially larger behaviour change than the deferred timer-only option and must be **planned as such**, and it **must be re-checked against the tutorial first-place-for-losing bug before shipping** — a hard verification step, because widening to the threshold branch removes the tutorial safety a timer-only award carried. ⚠️ **Open sub-questions remain on both and must be settled in the plan:** `0205` — tie-breaking between level human teams, and whether "human team" means "not `ColoredTeams.Bot`" or "has at least one real client"; ~~`0206` — whether the match should **end** on the threshold branch (which would remove the "a human could still win later" property `0022`'s guard exists to preserve), the ranking measure, and tie-breaking.~~ ✅ **All three were ANSWERED and BUILT 2026-09-03.** 🔴 **But all three were REVERTED 2026-09-04 and are NOT in the code:** the match does **not** end on the award path, and there is no `smallID` tie-break — the sort is plain `numTilesOwned()` descending again. **Only the tile-count ranking survives, because it predates `0206`.** ⚠️ **Reachability was structural reasoning, not measurement** — 🔴 **and one occurrence has now been OBSERVED (2026-09-04): a Nation at 100.0 % of the map, the match never ending, nobody credited.** ⚠️ **One observed match is NOT a rate.** ~~`0206` shipped WITHOUT its phase-1 measurement, and the pre-fix baseline is now permanently unmeasurable.~~ ✅ **REVERSED — the baseline is MEASURABLE AGAIN**, because `0206` never deployed; it is **`0211` shipping** that would destroy it. The measurement is `0208`, **whose scope IS now settled** (Part A / Part B, not to be merged). ℹ️ **`0205` was filed as `0204` and renumbered the same day on an owner ruling** (ID collision with a carry-check hook task reserved elsewhere in the toolkit). **`0204` has no task folder in this repo; never conflate it with the Teams task.** See [[decisions/clientless-leader-win-policy]].
- **`0201` and `0202` are the test-harness pair filed 2026-09-01** and should be read together: `0201` is *nothing runs these scripts*, `0202` is *and when they do run, some of what they print is meaningless*. Neither is player-facing. `0201`'s gate choice is an **owner ruling deferred to its plan gate**, so do not pick one while writing the plan; `0202` is **`Low` by owner ruling and open, not cancelled**, and its own filing claim was **partly refuted at filing time** — the false-green class is latent rather than realized, which is exactly why it ranks Low.
- Degraded-mode citizenship-card UX has moved back into Sprint 4 and should not be treated as unassigned no-sprint work.
- 📌 **UPDATED 2026-09-07 — five rows arrived on `backlog.md` and two Sprint 4 rows changed direction. ⛔ Nothing from this day is deployed.**
  **(1) ⬅️ `0230` MOVED HERE OFF SPRINT 4**, owner ruling given live, verbatim: *"We don't have the same problem today, move the task into the backlog sprint, we will get back to it if the problem repeats."* It is the investigation into the **unexplained 3–4 Sep GameAnalytics per-user event spike**. 🚨 **RECORDED AS DEFERRED, CAUSE UNKNOWN — it is NOT resolved, NOT explained, NOT ruled out, NOT done and NOT cancelled.** Reopen condition, in the owner's terms: **if the problem repeats.** ⛔ **Do not read the move as the problem being fixed** — the metric is quiet, not solved, and it **already went quiet once on its own (5 Sep, 162.79) with zero code written**, which is exactly why *"the banner is gone"* may never be accepted as evidence. Everything in the brief stays live: 4 Sep hit **1,324.33 events/user (265 % of the 500 limit)** and **would still breach at ~1,176 (235 %)** even after `0224`'s ≥5× `Performance` cut; the spike is `Player` (~34×) and `Experiment` (~45×); **four hypotheses are on the table with NONE verified.** The Sprint 4 row is kept as a pointer reading `➡️ Moved to Backlog board` — **not deleted, not flipped to Done or Cancelled** (the `0201` / `0227` precedent). ⚠️ Its `Medium–High` label is the **producer's**; this board is unranked, so its Priority cell reads `—`. See [[tasks/gameanalytics-per-user-event-limit]].

  📌 **Added 2026-09-08 — the governance detail, because it is the kind of thing that gets mis-summarised.** `0230` had an **earlier same-day owner ruling fixing its POSITION on the Sprint 4 board**; the move-off **superseded** it. ⛔ **The earlier ruling is KEPT, NOT DELETED, AND WAS NOT A MISTAKE** — struck-don't-delete, the `0227` precedent. **What changed is the owner's assessment of urgency, not the record.** ⚠️ **The ADR-035 lift the owner granted for that one positioning move is SPENT and is NOT precedent for anything.** ⛔ **Nothing about the move is a board reassignment plus anything else:** the brief's status stays `🔲 Backlog`, the folder did not move on disk (neither `/fkit-task-done` nor `/fkit-task-cancelled` was run), and **nobody has started it.**
  **(2) ➡️ `0227` LEFT this board for Sprint 4** on an owner ruling — after the owner had **confirmed `Backlog` for it earlier the same day**, when the brief covered one site rather than three. ⚠️ **The earlier confirmation was not a mistake; the input changed.** The lead put the changed cost back to the owner **explicitly stating the severity class did NOT change** — bounded, non-accumulating, more work rather than more urgency — and the owner promoted it anyway. **An owner judgement, not a producer re-rank.** Its row here is kept as `➡️ Moved`. It then closed the same day with **site A unfixed and unfixable** — see [[tasks/crashed-game-teardown-seam]].
  **(3) Three new rows, all `🔲 Backlog`, all unscheduled, all filed 2026-09-07 out of the `0224`/`0225`/`0227` audit:** **`0226`** — `DEPLOY_ENV` fails open to `prod`, so any build outside the sanctioned `build-deploy.sh` → `build.sh:129` path silently writes into production analytics; **board placement is an OWNER RULING** (*this gets its own brief, on the Backlog board — NOT Sprint 4*), producer's merit rank `Medium–High`. ⚠️ **`0226` does not close `0224`** — it removes a mechanism, it does not identify the spike's cause. **`0228`** — `handleJoinLobby()` leaves a stale `gameStop` across three awaits; the owner ruled **only** that it gets a task, **not** which board. 🔴 **Its rank is low for one reason and it is not "small change": NOBODY HAS SHOWN THIS ACTUALLY HAPPENS** — the interleaving is *possible*, not demonstrated, and *"unreachable, closed"* is a legitimate outcome. **`0229`** — a double `onJoin` inside the async `createClientGame` window constructs a **second `ClientGameRunner`**; F3's root cause, likewise **reachability unproven**, board and rank both the producer's.
  **(4) `0223` sits here from 2026-09-05** — the pre-commit hook does not exist, so `lint-staged` never runs and formatting is enforced nowhere. ✅ **Q1 was RULED 2026-09-07: commit a `.husky/pre-commit` hook** (option A). Options B (fold `prettier --check` into `npm test`), C (CI) and D (delete the dead declarations) were put to the owner and **not chosen**. ⛔ **Q2 (check scope / `.prettierignore`), Q3 (the drifted-file backlog) and Q4 (a prettier config file) are STILL OPEN** — the ruling settles the mechanism and nothing else, and is **not** approval of a repo-wide `--check` gate or `--write`.
  **(5) ✅ A THREE-TASK STATUS CONFLICT WAS SETTLED BY RULING, NOT BY INVESTIGATION.** A routine board-vs-brief drift check found the board rows for `0008`, `0010` and `0011` reading `🚧 Blocked` with specific dated reasons while each task's own brief read `🔲 Backlog`. It was recorded **without changing anything**, because `🚧 Blocked` is **a claim about the world** and must not be set or cleared from an inference about which record looks more authoritative. **The owner ruled 2026-09-07: reconcile the three briefs UP TO THE BOARD**, each carrying that row's own specific reason **verbatim rather than flattened** to a generic "blocked". 🚨 **NOTHING WAS VERIFIED AGAINST THE WORLD** — nobody checked whether `0009`'s findings are still outstanding, whether payment infrastructure exists, or whether any pending owner decision has since been made. **The owner's reasoning — that the board carries specific dated reasons and reads as the live record while the briefs looked stale — is evidence, not proof.** ✅ The board rows are **unchanged**; only the three briefs moved, and only to match. ✅ **COMMITTED in `5913ac2` — an earlier note here reading "uncommitted in the working tree" is spent.**

  ✅ **Confirmed 2026-09-08 by reading the three briefs:** each now carries the reconciled status **with its board reason verbatim**, and each states the provenance in its own words — *"it was **COPIED FROM THE BOARD, NOT VERIFIED AGAINST THE WORLD**"*, with an explicit *"nobody checked this turn"* line. ⛔ **That distinction must survive every future summary of these three tasks: they are `🚧 Blocked` because a board row and an owner ruling say so, NOT because anyone confirmed the blocker still holds.** 📌 Each brief also records what **corroborates** the status without proving it — `0008`'s own *Context* already pre-commits the migration to the first paid cosmetic (ADR-102), and `0010`/`0011`'s named blockers are concrete and already in their own text. **The board's reason and each brief's own content agree; only the status marker had drifted.**

  📌 **Backlog board size, counted directly at `HEAD` = `5913ac2` on 2026-09-08: 48 rows, 37 open** (34 `🔲 Backlog` + 3 `🚧 Blocked`), plus 6 `➡️ Moved to Sprint 4` pointers, 2 other `➡️ Moved`, 2 done and 1 cancelled. ✅ **Matches the producer's dated figure exactly — zero drift.** ✅ **Re-counted at `HEAD` = `f7d28eb` on 2026-09-08 and UNCHANGED at 48 / 37** — that day's later documentation work did not touch this board.

- 📌 **UPDATED 2026-09-08 (later the same day) — `0001`'s route was RULED, and its stated rationale was REFUTED and REWRITTEN.** Both matter, and they point in opposite directions.
  **(1) ✅ `0001` is the owner's CHOSEN ROUTE for the `/fkit-status` blind spot.** Ruling given live in session: **ship `0001`; HOLD on locally patching `/fkit-status`.** The trail is worth keeping — a board-visibility sweep found `sprint-backlog.md` unreachable, the producer referred it as a **tooling** question, an **fkit-architect assessment** scoped it, and the owner ruled on that assessment. ⚠️ **`0001`'s status and priority are UNCHANGED (`🔲 Backlog` / `Unscheduled`): the owner ruled the ROUTE, not the SCHEDULE.** Reasoning is recorded in [[decisions/adr-108-active-sprint-pointer]], **amended in place rather than superseded**.
  **(2) 🚨 `0001`'s Context claimed the wrong reason for its own existence, and the claim was REFUTED BY A LIVE RUN — not by argument.** The brief asserted that `sprint-backlog.md` matches a `sprint-*.md` glob and is therefore *"eligible to be picked up and reported as the active sprint."* ⛔ **False.** Run 2026-09-08, `select-active` reports it as `identity="Backlog"`, and the selector explicitly *"never falls back to a `Backlog`-identity board"* — **it cannot be selected as the active sprint.** ✅ **The old claim is STRUCK AND VISIBLE in the brief, not deleted.** **The real defect is FILE SELECTION**: the status skill names only `ai-agents/sprints/backlog.md`, singular, and `sprint-backlog.md` appears **nowhere** in it — so **no documented command reaches those 23 rows**, which is worse than being merely absent from the default run. ⚠️ **The task is still worth doing; the rationale changed, not the conclusion.**
  🚨 **`0001` fixes REACHABILITY, not RENDERING — do not let it read as a complete fix.** The two ratified status values are still not rendered by the dashboard, so **after `0001` ships, `backlog.md` will carry values `/fkit-status` does not render. The blind spot follows the rows onto the surviving board.**
  ⚠️ **Two premises corrected by the same assessment, recorded so they are not re-derived:** the non-canonical values do **not** hide rows (all 25 render with their status cells verbatim; the marker lookup's default arm is a **bucket, not a drop** — **degraded, not invisible**), and the default run omitting unscheduled work is **the contract, not a bug** — `backlog.md`'s own 34 open rows are not in the default run either.

- ✅ **UPDATED 2026-09-08 — the board-invisible-brief gap flagged by earlier vault runs is now CLOSED for seven briefs.** `0012`, `0015`, `0016`, `0035`, `0036`, `0045` and `0047` each gained a `## Sprint` heading; three of them (`0035`, `0036`, `0045`) are exactly the briefs a prior wiki run flagged as having **no `## Sprint` heading at all** and left unfixed on the correct ground that **editing a brief is the producer's job, not the wiki's**. The producer has now done it. ⚠️ **The values are DERIVED, NOT ASSIGNED, and every one of the seven says so in its own text** — each was read off sources that already agreed (the brief's own `## Priority` line and/or its existing board row), and each is marked **visibility-only**. ⛔ **No task was scheduled, re-ranked or moved by this**, and six of the seven read *"Sprint backlog — no sprint home yet"*; only `0012` derives an actual sprint (`Sprint 4`).

- 📌 **UPDATED 2026-09-10 — two briefs filed onto `backlog.md`, and one row on it flipped to a `➡️ Moved` pointer.**
  - **`0235` — standardize the npm build/deploy script names on colon namespacing, and make the names say they BUILD, not just deploy.** Filed by a spawned producer on an owner request given live in session. 🔴 **Owner ruling 2026-09-10: do this AFTER `0215` completes, not before** — and `0215` closed the same day, so that dependency is now discharged.
  - **`0237` — close the three test-quality residuals routed out of `0236`.** `0236`'s round-2 review produced four findings, all **low**; the owner's stopping rule routed three of them out. 🚨 **ROUTED OUT, NOT DROPPED** — each carries its re-raise condition in `0236`'s review ledger. See [[tasks/citizenship-kill-switch-coverage]].
  - **`0238` — the citizenship kill switch's REMOTE-half launch gate — was filed here and PROMOTED INTO SPRINT 4 later the same day**, on an owner ruling given live in session. Its row here is kept as a `➡️ Moved to Sprint 4 — priority: unranked` pointer, not deleted. ⛔ **It gates flipping `CITIZENSHIP_CARD_ENABLED` to `true`, and neither `0236` nor `0217` discharges it.**
  - ⚠️ **`0230` is unchanged and still reads DEFERRED, CAUSE UNKNOWN** — it came here off Sprint 4 on 2026-09-07 and nothing since has explained, fixed or cancelled it.

- 📌 **A THIRD BRIEF LANDED ON `backlog.md` LATER ON 2026-09-10 — `0239`, and the same ruling that filed it said DO NOT START IT.**
  **`0239` — measure, then scope, the bare `:NNN` citation population across `ai-agents/`.** Filed on an owner ruling given live in session and relayed through the spawning session. ⛔ **Filed is not scheduled; scheduled is not started.** Priority reads `Unscheduled` — **the producer's label, not an owner rank.** 🔒 **Appended per ADR-035** — no row moved, nothing renumbered, no closed row touched; **bottom-of-board means "added last", not a rank.**
  📊 **Measured 2026-09-10 against `589249c` plus that day's uncommitted sweep: ~3,450 full-path citations across 241 files (vault excluded), of which ~2,186 are BARE `:NNN` refs** — the form convention 10 bans — with only **12** files carrying a declared citation frame and **~35 citations (~1 %) ever actually verified.**
  🚨 **`2,186` IS A HAZARD MEASUREMENT, NOT A DEFECT COUNT. HOW MANY ARE ACTUALLY WRONG HAS NEVER BEEN MEASURED, AND MEASURING IT IS STEP 1.** ⛔ **Do not read this as 2,186 broken citations.**
  🔴 **Why it is not theoretical:** on 2026-09-10 a bare `` `:147-153` `` written inside `0182`'s brief was resolved to the **wrong file by three separate readers (producer, lead and owner)**; the claim it supported was flagged **UNSOURCED**; **the owner ruled a RETRACTION**; and **verified true evidence came one step from deletion** — stopped only because the producer searched outside the cited file before executing, after which the owner **withdrew** the ruling. See [[tasks/postgres-backup-routine]].
  ⛔ **NOT A CARELESSNESS PROBLEM** — every 2026-09-10 defect came from careful people following a procedure with an ambiguity in it; the sweeping producer produced two itself. ⚠️ **And the vault's apparent error was NOT its own** — its numbers were right at `589249c` and moved only because of the producer's later uncommitted frame block; see [[systems/agent-conventions]] for the source-level contradiction this flags.
  ✅ **Recommended first step, and it GATES the rest: sample 30–50 bare refs at random and measure the real error rate** — at 2 % this is cleanup, at 30 % a live hazard. Report **wrong-file** and **unresolvable** counts **separately and first**. 📌 Because the convention bans *new* bare refs, the set should **stop growing**, so ✅ **"do nothing, deliberately" is a live, defensible option that does not get worse with time** — recorded as genuinely live, not as a strawman. ⛔ **Not folded into `0004`** (different owner, different first step, its own gate), and ⛔ **the vault is excluded from its scope** — `fkit-wiki`'s surface, ADR-005.

## Related

- [[tasks/investigate-in-match-display-name-stop-list]] — 0531 → Sprint 11 P17, Backlog до согласования плана (24.12.2026 МСК).

- [[tasks/tutorial-abandonment-platform-segmentation]] — task `0212`, the filed-but-unscheduled investigation into why the tutorial's completion rate reads 9.8 %, and the six code-read corrections that say the headline is probably overstated
- [[decisions/product-strategy]] — retention-first roadmap and mobile DAU gate for deep mobile work
- [[decisions/sprint-4]] — sprint that deferred 152-ФЗ compliance with accepted risk
- [[decisions/sprint-4c]] — sprint that deferred mobile WebGL rendering to the no-sprint backlog
- [[systems/project-operations]] — sprint/task workflow and rule that work needs a sprint home before implementation
- [[systems/rendering]] — likely technical area for WebGL fallback and ImageData allocation fixes
- [[systems/telemetry]] — monitoring alert bot context and telemetry outage history
- [[systems/flashist-init]] — source investigation that identified the FuseTag and GutterAds side bugs
- [[tasks/app-bootstrap-single-entry-point]] — completed bootstrap task that produced the side-bug backlog items
- [[tasks/mobile-quick-wins]] — prior mobile rendering reductions that may not be enough for low-memory devices
- [[systems/player-profile-store]] — live profile-box context for sec12/sec13 and compliance deferral
- [[decisions/personal-data-152fz-compliance]] — deferred 152-ФЗ notification/consent track
- [[tasks/personal-data-compliance-investigation]] — Sprint 4 investigation that led to the deferred compliance backlog item
- [[tasks/citizenship-card-guest-cta-no-sdk]] — completed Sprint 4 follow-up that exposed the remaining degraded-mode citizenship-card gap
- [[systems/project-brief]] — the project brief that points at both unsprinted boards
- [[decisions/fkit-transfer-blueprint]] — the toolkit migration tasks `0001`–`0004` belong to
- [[decisions/sprint-8]] — `0343`, the paid-citizenship discussion brief; `0342` (here) is its not-paid sibling
- [[decisions/sprint-7]] — `0309` and `0035` moved there 2026-09-29
- [[decisions/adr-102-privilege-refresher-fails-open]] — the ruling that produced tasks `0008`, and named `0010` / `0011` as trigger-firing entitlements
- [[decisions/adr-107-turn-interval-1-5x]] — the 66.7 ms interval behind task `0006`'s threshold blind band
- [[decisions/adr-106-flags-suppressed]] — the suppression task `0010` reverses into a paid non-country cosmetic
- [[tasks/licensing-asset-audit]] — task `0025`, the audit that filed `0073` onto this board; `0073` owns the audit's one still-open finding (H3)
- [[decisions/licensing-compliance]] — the compliance posture behind `0073`'s H3 residual and the ShareAlike constraint on `0010` / `0011` paid cosmetics
- [[decisions/sprint-6]] — paid map packs, the far end of the cosmetics monetization chain
- [[systems/architecture-overview]] — risks R4 (`0005`), R5 (`0008`), R7 (`0007`), and the open questions these briefs answer
- [[systems/player-infrastructure]] — the system-level record of the live upstream-sourced `flares` path that gave task `0009` its teeth
- [[decisions/incident-2026-08-22-public-lobbies-outage]] — the outage that filed `0057`–`0059` and the config-drift sweep behind `0061`/`0062`/`0064`
- [[decisions/cancelled-tasks]] — where the cancelled duplicate guard task `0072` and its merged specifics are recorded
- [[tasks/master-lobbies-worker-exit-diagnostics]] — the shipped Sprint 4 half of the outage track these follow-ups orbit
- [[tasks/feedback-remove-contact-field]] — the done task whose owner flag folded the email-subscribe 152-ФЗ exposure into `0048`
- [[decisions/yandex-invite-portal-boundary]] — task `0199`, filed on this board 2026-08-28 at producer rank with the owner confirming the placement
- [[tasks/prod-api-env-https-apex]] — task `0063`, whose reframe filed `0069` and `0070` onto this board; fixed and deployed 2026-08-29
- [[decisions/config-parity-failure-class]] — task `0203`, the ten-item pre-arming gate filed onto this board 2026-09-02, and the `0064` guard it gates
- [[tasks/supertest-profile-server-flake]] — task `0200`, whose close-out filed the `0201`/`0202` shell-harness pair onto this board
- [[tasks/yandex-payments-secret-forwarding]] — task `0195`, whose close filed `0201` onto this board and recorded an input into `0064`
- [[tasks/container-log-retention]] — task `0060`, whose note records that nothing automatically checks its change — the gap `0201` and `0202` address
- [[tasks/dependency-declaration-sweep]] — task `0196`, the Sprint 4 sibling of this board's `0050`/`0051`/`0053` hygiene sweeps; it swept the briefs filed here too
- [[decisions/clientless-leader-win-policy]] — the win policy governing `0205` and `0206`, both filed onto this board 2026-09-02 (`0206` moved to Sprint 4 on 2026-09-03)
- [[decisions/adr-110-ai-winner-allowed]] — the winner-predicate ruling both carry, **with its known expiry**
- [[tasks/teams-bot-team-win-stall]] — task `0205`, still on this board, premise confirmed by simulation and rank held 2026-09-03
- [[tasks/winmodal-participation-comment-correction]] — task `0207`, appended to this board 2026-09-03
- [[tasks/win-check-clientless-leader-guard]] — task `0022`, whose close filed `0205` and `0206` here and left the FFA XP loss for `0206` to close
- [[tasks/ffa-clientless-leader-fallback-award]] — task `0206`, promoted off this board into Sprint 4 and closed there, then 🔴 **REVERTED 2026-09-04 — never deployed**; its row here reads `➡️ Moved`
- [[tasks/credit-participation-xp-elimination-or-match-end]] — task `0211`, `0206`'s replacement, filed here 2026-09-04 and **promoted into Sprint 4 the same day**; its row here reads `➡️ Moved`
- [[tasks/measure-clientless-leader-and-solo-awards]] — task `0208`, widened by owner ruling to two halves that must not be merged; 🔄 **promoted off this board into Sprint 4 on 2026-09-04 and raised to `High`**; its row here reads `➡️ Moved`
- [[tasks/placement-semantics-literal-one]] — task `0209`, on this board, definition ruled and ready to plan
- [[tasks/singleplayer-leaderboard-reporting-policy]] — task `0210`, on this board, ruled and ready to plan
- [[tasks/gameanalytics-per-user-event-limit]] — task `0224`, whose close filed `0226` and `0230` onto this board; `0230` then came here off Sprint 4 as **deferred, cause unknown**
- [[tasks/crashed-game-teardown-seam]] — task `0227`, promoted off this board into Sprint 4 on 2026-09-07 and closed there with site A unfixed; its row here reads `➡️ Moved`
- [[tasks/orphaned-performance-monitors-lobby-rejoin]] — task `0225`, whose close filed `0228` and `0229` onto this board
- [[systems/client-game-teardown]] — where `0228`, `0229` and the Sprint 4 siblings `0231`/`0232`/`0233` sit in the teardown map, and which of them are reasoned rather than observed
- [[decisions/adr-108-active-sprint-pointer]] — the ADR that names task `0001` as the owner's chosen route (ruled 2026-09-08), and separates the two independent `/fkit-status` blind spots
- [[systems/agent-conventions]] — the status vocabulary that ratified this board's `⬜ No sprint` and `⏸ Parked` values, then widened them to `backlog.md` the same day
- [[decisions/sprint-5]] — the plan whose 2026-08-14 reconciliation note is superseded as to `0026` and `0029`, and kept as the record of why they were parked
- [[decisions/adr-105-compact-maps-out-of-rotation]] — the ADR whose exit `0026` (compact-map shore regeneration) is; that brief became board-visible here on 2026-09-08
- [[tasks/leaderboard-player-count]] — task `0161`, verified 2026-09-08 as **NOT** a duplicate of Task 7 / `0234`
- [[tasks/singleplayer-leaderboard-reporting-policy]] — task `0210`, likewise verified as a different, narrower question
- [[tasks/citizenship-kill-switch-coverage]] — task `0236`, whose close filed `0237` onto this board and `0238` through it into Sprint 4
- [[tasks/profile-box-adopt-and-reprovision]] — task `0215`, whose close discharges `0235`'s owner-ruled dependency
- [[tasks/postgres-backup-routine]] — the near-deletion of a true claim that caused `0239` to be filed onto this board
- [[decisions/adr-101-fail-soft-xp-crediting]] — the "silent" wording corrected in the same 2026-09-10 pass that produced `0239`
- [[tasks/profile-weekly-backup-copy-verified]] — task `0241`, filed on this board by owner ruling and now closed
- [[tasks/telemetry-cert-expired-renewal-cron]] — task `0257`, pulled into Sprint 4 with both board and rank owner-ruled
- [[tasks/uptrace-retention-not-applied]] — task `0259`, board owner-ruled, rank producer's
- [[tasks/client-source-map-upload-verification]] — task `0260`, same split; its revisit `0264` was filed back onto this board
- [[systems/alert-delivery]] — where `0258`'s "nothing reads the renewal log" gap and `0263`'s retention question both point
- [[tasks/name-change-daily-digest]] — task `0283`, filed here and **promoted to Sprint 4 on the producer's call** once `0277` shipped; its row stays as `➡️ Moved to Sprint 4`
- [[tasks/setup-profile-heredoc-root-command-execution]] — task `0282`, whose review split finding **R4** onto this board as `0287` (the unanchored `PROFILE_IMAGE` check, severity **unresolved on purpose**)
- [[decisions/adr-104-archiving-disabled]] — the ADR task `0292` corrects the reach of: it darkened the **server** archive leg only, and a client **read** is still live
- [[decisions/archive-archival-strategy]] — the phase split `0292` sits inside; `0030` must repoint that same client read
- [[systems/match-logging]] — where the still-live archive read is recorded against what a match actually retains
- [[decisions/sprint-5]] — where `0061` and `0238`'s moved-rows on this board now point, after the 2026-09-22 retarget
- [[tasks/archive-endpoint-failures]] — task `0159`, whose switch covered the archive writes only; the client read it left ungated is this board's `0292`
- [[systems/weekend-deploy-window]] — the deploy window that cut its third profile deploy and filed the removed step onto this board as `0294`; ⚠️ pull `0294` in only when a profile deploy is already scheduled
- [[tasks/config-parity-guard-pre-arming-gate]] — task `0203`, filed on this board 2026-09-02, pulled to Sprint 4 2026-09-12, closed 2026-09-24
- [[tasks/analytics-p1-ad-impression-baseline]] — task `0020`, whose tier events were split to this board as `0299`
- [[tasks/feedback-telegram-delivery-failure]] — task `0061`, whose residual 4 (the silent-failure product decision) was filed on this board as `0300`
- [[features/feedback-button]] — the feature `0300` would change
- [[tasks/profile-secret-persistence-value-parity]] — task `0220`, whose deliberately-unrun verification step 3 is this board's `0294`
- [[tasks/after-deploy-production-checks]] — task `0296`, whose second-device check triggered this board's epic `0304`
- [[tasks/citizenship-go-live]] — task `0065`, whose first real purchases left the HMAC-construction question this board's `0309` → `0310` answer
- [[tasks/hmac-construction-log-label]] — task `0309` (closed 2026-09-30, no result); `0310`'s gate now points at `0297`
- [[tasks/worker-reuses-page-map]] — task `0035`, once a `sprint-backlog.md` row (now a Moved pointer); its Verify found `0352`
- [[tasks/host-create-leaves-public-lobby]] — task `0333`, whose Verify found `0353`
- [[tasks/lobby-close-leftovers-investigation]] — task `0335`: case 1 folded into `0228`, case 2 noted on `0252`, and the gate on `0354`'s everyone-flag
- [[decisions/adr-117-server-deploy-version-names]] — ADR-117, whose follow-ups `0357` and `0359` sit here
- [[tasks/profile-deploy-version-tags]] — task `0355`, whose Q7 became `0357`
- [[tasks/player-name-lost-space]] — task `0308` (cancelled 2026-10-01), source of `0364` and `0365`
- [[tasks/verified-login-live-check]] — task `0339` (failed 2026-10-01), source of `0366`
- [[tasks/stale-login-signature-age]] — task `0366`, filed here 2026-10-01 and moved to Sprint 7 the same day; done
- [[tasks/hardening-harness-speedup]] — task `0371`, filed here 2026-10-02 and moved to Sprint 7 the same day; done
- [[tasks/tenure-popup-never-over-match]] — task `0336`, whose popup gate `0374` (filed here 2026-10-02, open) fixes for a hung lobby request
- [[tasks/profile-identity-s3-game-server-resolve-and-credit]] — task `0272`: its watch item F-B recurred 2026-10-03 and is now investigation task `0375` (filed here, open)
- [[decisions/adr-120-third-party-images-digest-pinned]] — ADR-120 (proposed, 2026-10-04): the decision behind `0384`–`0388`, filed on this board
- [[tasks/profile-postgres-digest-lock]] — task `0384`, moved to Sprint 8 and closed there 2026-10-15
- [[decisions/adr-121-login-signature-24h-window]] — `0393` (the >24 h residue) and `0394` (its unbuilt Decision 3) live here
- [[tasks/login-signature-24h-window]] — task `0391`, which filed `0394` and feeds `0393`
- [[tasks/session-verified-status-line]] — task `0397`, into which this board's `0278` was folded (cancelled 2026-10-06)
- [[tasks/session-verified-status-line-live]] — task `0400` (2026-10-08): its check 5a filed `0410` here
- [[tasks/paid-citizen-ad-free-live]] — task `0398` (2026-10-08): the flags-timeout load filed as `0411` here
- [[systems/yandex-games-platform-rules]] — the rule behind `0415` (Rule 1), `0010` (Rule 2) and the `0403` VK placement (Rule 3)
- [[tasks/explainer-popup-wider]] — task `0417`, whose plan gate filed `0419` here
- [[tasks/join-lobby-race-fix]] — task `0228` (moved to Sprint 8, done 2026-10-10); side finding `0432` filed here
- [[tasks/private-lobby-idle-end-live]] — task `0390`; its side finding `0434` filed here
- [[tasks/public-lobby-one-minute-live]] — task `0370`; its recheck `0435` filed here
- [[tasks/no-native-tooltips]] — task `0415`, filed here 2026-10-08, moved to Sprint 8, done 2026-10-09
- [[tasks/backup-dryrun-minio-image]] — task `0436`, filed here 2026-10-11, moved to Sprint 8, done 2026-10-11; its follow-up `0438` filed here
- [[tasks/exit-confirm-popup]] — task `0437`, filed here 2026-10-11, moved to Sprint 8, done 2026-10-11; its live check `0439` filed here
- [[tasks/game-deploy-env-file-cleanup]] — task `0447`, filed here 2026-10-12, moved to Sprint 8, done 2026-10-13 (repo only); `0444` item 5 made required by its ruling
- [[tasks/deploy-ssh-key-login]] — task `0441`; its follow-ups `0444` and `0446` filed here 2026-10-12
- [[tasks/ssh-security-alerts]] — task `0443`; its inventory produced `0447` and `0448`, and `0446` builds on its root step
- [[tasks/private-lobbies-everyone-flag-flip]] — task `0428`; its flip time recorded in `0435`
- [[tasks/ssh-password-login-off]] — task `0442` (Sprint 8); `0446` here moves its sshd settings into the root step
- [[tasks/profile-deploy-key-only]] — task `0453` (Sprint 8); its verify `0460` sits here
- [[tasks/private-lobby-funnel-events]] — task `0451` (Sprint 8); `0457` found in its plan
- [[tasks/private-lobby-wrong-code-not-found]] — task `0454` (Sprint 8); `0292` absorbed, verify `0461` here
- [[tasks/gameanalytics-event-limit-recurring-spikes]] — task `0456` (Sprint 8); `0458`, `0230`, `0226` here
- [[tasks/gameanalytics-game-id-removed]] — task `0459` (Sprint 8); edited the `0212` row
- [[tasks/name-change-review-walkthrough]] — task `0350`, moved from this board; its verify `0463` is parked here
- [[tasks/news-catch-up-2026-10-17]] — task `0426` (Sprint 8); its fix task `0468` is filed here, its verify `0469` moved to Sprint 9
- [[decisions/sprint-9]] — created 2026-10-16 to receive `0469` from this board
- [[tasks/nickname-styling-talk]] — task `0477`: filed `0483`, `0485`, `0486` here (2026-10-24)
- [[tasks/clans-talk]] — task `0479`: filed check `0487` here
- [[tasks/leaderboard-badges-talk]] — task `0482`: filed `0489`, `0490` here; moved `0234` to Sprint 9
- [[tasks/rewarded-video-double-match-xp]] — task `0488`: built the step the old *Task 6* row describes; the row is not updated
- [[systems/shared-purchase-flow]] — follow-up `0501` filed here
- [[tasks/parked-paid-features-discussion]] — task `0343`: the talks `0478`, `0480`, `0481` that ended up on this board
- [[tasks/approved-name-in-multiplayer-matches]] — 0322 shared matcher and moderator warning relevant to 0531
