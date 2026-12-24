# Geoconflict — Execution Plan Index

## Strategic Logic

The current primary revenue source is ad impressions (interstitial and sticky-banner ads). Every improvement that keeps players in the game longer, brings them back for another match, or converts curious new players into active ones **directly increases ad revenue without touching the monetization system**. Fixing retention first is therefore the correct sequence — a larger, more engaged player base also makes every future monetization feature more effective.

Additionally, Yandex Games promotes titles that generate more revenue per player. This means that once monetization features are added, improvements to engagement and session length compound: better retention → higher revenue per player → better Yandex ranking → more DAU → more revenue.

---

## Experiments Policy

Yandex Games provides a built-in A/B experiments API (https://yandex.ru/dev/games/doc/ru/sdk/sdk-config) that allows features to be tested on a subset of players before full rollout.

**Default rule: if a feature is additive and does not break backward compatibility, it must be tested via the Yandex experiments API before full rollout.**

A feature is considered suitable for experiments if:
- It adds something new without removing or changing existing behavior for players who are not in the experiment group
- The previous experience remains fully intact for the control group
- Running two versions in parallel does not create fairness issues or support complexity

Features are **excluded** from experiments if:
- They are part of the analytics/measurement layer itself (experimenting on the tool you use to measure results is circular)
- Rolling back or maintaining two parallel versions would require disproportionate additional engineering work
- The change affects all users uniformly by nature (e.g. rendering performance fixes)
- The feature involves an economy or pricing model where two parallel versions would create player fairness issues

---

## Sprint Files

### Current snapshot — 2026-12-19 MSK, pattern verification updated 2026-12-21 MSK

[Sprint 11](sprint-11.md) is 🔄 **In progress** since 2026-12-19 MSK. Mark instructed «Начни работу над спринтом 11», relayed by Lead. P1 `0527` is 🔄 **In progress**.

[Sprint 9](done/plan-sprint-9.md) closed on 2026-12-05 and [Sprint 10 — Carryover verification](done/sprint-10.md) on 2026-12-19. Both are archived *(agent-closed — not owner-verified)*.

- **P1** [`0527`](../tasks/backlog/0527-verify-0523-weekly-results/brief.md) takes over the 19–25 December UTC daily readings and final assessment from [`0523`](../tasks/done/0523-verify-profile-privacy-and-new-citizenship-grants-through-deployed-server-metrics/brief.md), which closed by transfer **without a PASS**.
- **P2** [`0497`](../tasks/backlog/0497-verify-0496-live-entitlements-migration-applied-and-ownership-stays-private-after-the-b4-deploy/brief.md) moved from Sprint 10 P1 and remains 🚧 **Blocked — waiting on `0527`**.

- **P4** [`0009`](../tasks/done/0009-self-host-upstream-openfront-api-dependency/brief.md) is ✅ **Done (agent-closed — not owner-verified)** (local findings accepted by owner Q4, 2026-12-19 MSK via Lead). Effective runtime, actual legacy API traffic/egress and recipient geography UNKNOWN; no production proof. See [findings](../knowledge-base/reports/2026-12-19-0009-upstream-api-and-pattern-entitlements-findings.md).
- **P5** [`0008`](../tasks/done/0008-privilege-refresher-fail-closed-migration/brief.md) is ✅ **Done (agent-closed — not owner-verified)** (owner-approved local implementation, review closed-out, Ready to merge, zero findings). ADR-102 dated amendment complete; ADR-129 accepted. Production deployment and validation remain outstanding.
- **P6** [`0011`](../tasks/done/0011-re-enable-territory-patterns/brief.md) is ✅ **Done (agent-closed — not owner-verified)** after the owner-approved local implementation («Да, реализовать 0011 после 0008», [approved plan](../tasks/done/0011-re-enable-territory-patterns/plan.md)) and live ruling «Да, принять локальные проверки и завести проверку до релиза». Review closed-out, Round 2 Ready to merge (validation-gated); local evidence accepted, 0532 gate discharged for this candidate. [Provenance findings](../knowledge-base/reports/2026-12-19-0011-territory-pattern-provenance.md) recorded; attribution/license compliance required before release.
- **P7** [`0529`](../tasks/backlog/0529-enable-yandex-iap-for-territory-patterns/brief.md) is 🚧 **Blocked — awaiting separately authorized catalog registration/approval, actual test purchase and deployed ownership/privacy checks**. Local implementation complete, sales disabled.
- **P8** [`0530`](../tasks/done/0530-enforce-pattern-ownership-from-profile-in-multiplayer/brief.md) is ✅ **Done (agent-closed — not owner-verified)** (owner-approved local implementation; Round 3 Ready to merge, R1–R3 resolved, zero new confirmed defects). Trusted profile ownership → multiplayer enforcement, before 0008; no production proof, deployment or public pattern activation. P4–P8 are append ranks flagged for owner confirmation; see Sprint 11 addendum. Execution dependencies: 0009 → 0530 → 0008 → 0011 → 0529. P1–P2 remain independent.
- **P9** [`0532`](../tasks/done/0532-verify-territory-patterns-before-release/brief.md) is ✅ **Done (agent-closed — not owner-verified)**. Two completed matches and full unit run passed. Owner accepted the local substitute for weak hardware and transient paint differences. No public activation authorized.

[Sprint 12](sprint-12.md) — **P2** [`0528`](../tasks/backlog/0528-standardize-uptrace-profile-monitors/brief.md) remains 🔲 **Backlog**. On 24.12.2026 MSK Mark decided via Lead to move 0528 from Sprint 11 P3 to Sprint 12 P2. Уточнение Марка через Lead, 24.12.2026 МСК. Старт 0528 только после общего выпуска и записи итога 0527 с любым вердиктом. До старта Sprint 12 P1 0555 самостоятельно готовит и проверяет замену #16 по шагу 4 и плану 0552, переключает сигнал до выпуска по отдельному разрешению и передаёт итог для последующей унификации в 0528.

Sprint 11 закрыть только после обновления серверов в общем выпуске 0529+0548–0553 и завершения всех оставшихся проверок спринта, включая итог 0527, проверку 0497 и повторную проверку 0529 на новой версии. Итог 0527 сам по себе не засчитывает 0497. При нехватке доказательств по 0497 требуется решение Марка.

- **Sprint 11 P17** [`0531`](../tasks/backlog/0531-investigate-in-match-display-name-stop-list/brief.md) — 24.12.2026 МСК Марк через Lead перенёс исследование из Backlog и после исследования поручил подготовить и добавить русские стоп-слова в общий фильтр ников других игроков в матче и предупреждения модератору. Работа разрешена сейчас. 🔲 **Backlog** до начала реализации. Отдельно от выпуска, без зависимостей и блокировок. P17 по порядку добавления, приоритет ждёт подтверждения.

### History — status at the time of each entry

> **2026-12-19 MSK — Sprint 11 started.** Before Mark’s instruction, `select-active` returned `active none` and Sprint 11 was 🔲 Backlog. The owner instructed «Начни работу над спринтом 11», relayed by Lead. The sprint and P1 `0527` moved to 🔄 In progress. Current ranks and dependency gates were retained.

> **2026-10-16 — Sprint 9 opening ranks.** The news-date fix [`0470`](../tasks/done/0470-fix-the-dates-on-the-two-newest-news-entries-to-2026-10-16/brief.md) joined at rank 9 after [`0469`](../tasks/done/0469-verify-0426-live-the-2026-10-17-news-entries-show-in-yandex-russian-after-the-weekend-deploy/brief.md), [`0343`](../tasks/done/0343-discussion-parked-features-tied-to-paid-citizenship/brief.md) and [`0455`](../tasks/done/0455-build-the-private-lobby-funnel-and-dashboard-in-gameanalytics-and-confirm-the-0451-events-arrive/brief.md) at ranks 6–8.
>
> ▶️ **2026-10-16, later — SPRINT 9 STARTED.** [Sprint 9](done/plan-sprint-9.md)'s line-3 banner now reads `🔄 In progress — 2026-10-16`. OWNER RULINGS given live via `AskUserQuestion` on 2026-10-16 in the same Claude Code session, relayed by it to a spawned `fkit-producer` (ADR-021/037); ⛔ not producer precedent — *"Start it now (Recommended)"*. The ⚠️ *"No sprint is `🔄 In progress` now"* line in the note directly below is history.
>
> ✅ **2026-10-16, later — SPRINT 8 CLOSED.** [Sprint 8](done/plan-sprint-8.md) was closed by `/fkit-sprint-done` *(agent-closed — not owner-verified)* — banner `✅ Done — 2026-10-16` — and its five open rows moved to [Sprint 9](done/plan-sprint-9.md) at the top, by owner-ruled order: `0385` 1, `0219` 2, `0213` 3, `0452` 4, `0449` 5; then `0469` 6, `0343` 7, `0455` 8. OWNER RULINGS given 2026-10-16 in a Claude Code session, relayed by it to a spawned `fkit-producer` with no owner channel (ADR-021/037); ⛔ not producer precedent. Typed by the owner, verbatim *"Can we move all the tasks tha require wait for certain time to Sprint 9?"*; then live `AskUserQuestion`: *"Move all 5 waiting tasks (0452, 0449, 0385, 0219, 0213) to Sprint 9 — and close Sprint 8?"* → **"Move all + close Sprint 8 (Recommended)"**; *"Where should the 5 go on Sprint 9?"* → **"At the top (Recommended)"** — option text: *"They finish within about 24 hours, so they go first: 0385 → 0219 → 0213, then 0452, 0449, then 0469, 0343, 0455."*. ⚠️ **No sprint is `🔄 In progress` now** — Sprint 9's banner still reads `🔲 Backlog`; starting it is the owner's call, not made here. The notes below are history.
>
> ➡️ **2026-10-16, later — `0455` MOVED Sprint 8 → [Sprint 9](done/plan-sprint-9.md)**, appended at rank 3 (ADR-035 append rank, ~~**not owner-ruled**~~ owner-confirmed later the same day: "Keep slot 3 (Recommended)"). OWNER RULING typed live by the owner in a Claude Code session on 2026-10-16, relayed by that session to a spawned `fkit-producer` with no owner channel (ADR-021/037); ⛔ not producer precedent. Verbatim *"I think we need to move the 0455 task to the next sprint, because it requires few days of analytics after deploy."*. Not a close; no banner touched.
>
> ➡️ **2026-10-16, later — `0343` MOVED Sprint 8 → [Sprint 9](done/plan-sprint-9.md)**, appended at rank 2 (ADR-035 append rank, ~~not owner-ruled~~ owner-confirmed later the same day: "Keep slot 2 (Recommended)"). OWNER RULING typed live by the owner in a Claude Code session on 2026-10-16, relayed by that session to a spawned `fkit-producer` with no owner channel (ADR-021/037); ⛔ not producer precedent. Verbatim *"Move the task 0343 to the next sprint"*; the relaying session resolved "next sprint" = Sprint 9. Not a close; no banner touched. The "one row" in the note below is spent.
>
> 📌 **2026-10-16 — SPRINT 9 BOARD CREATED, NOT STARTED.** [Sprint 9](done/plan-sprint-9.md)'s line-3 banner reads
> `🔲 Backlog — 2026-10-16`. **OWNER RULING given in the `fkit lead` session on 2026-10-16** (free text in reply to an
> `AskUserQuestion`), relayed by `fkit-lead` to a spawned `fkit-producer` (ADR-021/037); ⛔ not producer precedent —
> *"Create Sprint 9 board and move the task there"*. It holds one row, verify task `0469` (for `0426`), at rank 1. No
> name, goal or scope yet — the owner will plan them later. [Sprint 8](done/plan-sprint-8.md) is still the only
> `🔄 In progress` sprint; its banner was not touched.
>
> ▶️ **2026-10-12 — SPRINT 8 STARTED.** [Sprint 8](done/plan-sprint-8.md)'s line-3 banner now reads `🔄 In progress — 2026-10-12`.
> **OWNER RULING given live via `AskUserQuestion` in the `fkit lead` session on 2026-10-12**, relayed by `fkit-lead` to a
> spawned `fkit-producer` (ADR-021/037); ⛔ not producer precedent — *"Mark it started (Recommended)"*. The ⚠️ *"No sprint is
> `🔄 In progress` now"* line in the note directly below is history: true 2026-10-09 → 2026-10-12.
>
> ✅ **2026-10-09 — SPRINT 7 CLOSED.** [Sprint 7](done/plan-sprint-7.md) was closed by `/fkit-sprint-done`
> *(agent-closed — not owner-verified)* — banner `✅ Done — 2026-10-09`. No row was open at the close, so none was
> relocated (`0219` and `0213` had already moved to [Sprint 8](done/plan-sprint-8.md) by owner ruling the same day).
> **OWNER RULING 2026-10-09, typed live in the coordinating session and relayed to a spawned `fkit-producer`
> (ADR-021/037); ⛔ not producer precedent** — *"I've commited the files. You can close Sprint 7"*. ⚠️ **No sprint is
> `🔄 In progress` now** — Sprint 8's banner still reads `🔲 Backlog`; starting it is the owner's call, not made here.
> The ✅ note directly below is history: true 2026-09-29 → 2026-10-09.
>
> ✅ **2026-09-29 — SPRINT 6 CLOSED; SPRINT 7 IS IN PROGRESS.** [Sprint 6](done/plan-sprint-6.md) was closed by
> `/fkit-sprint-done` *(agent-closed — not owner-verified)* — banner `✅ Done — 2026-09-29` — and its three open rows
> (`0339`, `0341`, `0289`) moved to [Sprint 7](done/plan-sprint-7.md) at 25–27. Sprint 7's banner now reads
> `🔄 In progress — 2026-09-29`. **OWNER RULINGS R1 + R2, live 2026-09-29 in the `fkit lead` session via
> `AskUserQuestion`, relayed by `fkit-lead` to a spawned `fkit-producer` (ADR-021/037); ⛔ not producer precedent** —
> *"Close now, move 3 to Sprint 7"* and *"Yes, start Sprint 7 now (Recommended)"*. The 🔄 note directly below is
> history: true 2026-09-26 → 2026-09-29.
>
> 🔄 **2026-09-26 — SPRINT 6 IS IN PROGRESS.** [Sprint 6](done/plan-sprint-6.md)'s line-3 banner now reads
> `🔄 In progress — 2026-09-26` (was `🔲 Backlog — 2026-09-23`). **OWNER RULING given live in the `fkit lead`
> session via `AskUserQuestion` on 2026-09-26, relayed by `fkit-lead` to a spawned `fkit-producer` (ADR-021/037);
> ⛔ not producer precedent** — answer: *"Start Sprint 6, then drive (Recommended)"*, driving from `0307` with the
> owner approving each task's plan before any code. Supersedes the struck note directly below and an earlier
> same-day start attempt the owner stopped before anything was written. No row, rank or brief changed.
>
> ~~📌 **2026-09-26, later — NO SPRINT IS ACTIVE.** Sprint 5 was closed that day by `/fkit-sprint-done`
> *(agent-closed — not owner-verified)*: its line-3 banner reads `✅ Done — 2026-09-26` and the board now lives
> in [`done/plan-sprint-5.md`](done/plan-sprint-5.md). [Sprint 6](done/plan-sprint-6.md) is pre-scoped and **not
> started** (owner ruling; its banner stays `🔲 Backlog`). Checked 2026-09-26: `dashboard.sh select-active`
> reports `active none`. *(Correction recorded 2026-09-26 at the owner's request, relayed by `fkit-lead` to a
> spawned `fkit-producer`.)*~~ *(Struck 2026-09-26, not deleted — true until Sprint 6 started later the same
> day. The Sprint 5 close it records still stands.)*
>
> ~~🔄 **THE ACTIVE SPRINT IS SPRINT 5 — started 2026-09-26** (owner ruling, live via `AskUserQuestion`, relayed
> to a spawned `fkit-producer`): it now carries only the profile/citizenship launch; its other rows moved to
> Sprint 6 the same day.~~ Sprint 4 is closed (`done/`). *(Struck 2026-09-26, not deleted — true until Sprint 5
> closed the same day.)*
>
> ~~🔴 **THE ACTIVE SPRINT IS SPRINT 4** — owner ruling given live in session **2026-09-07**, verbatim:
> *"The active sprint is the Sprint 4!"*~~ *(history — superseded 2026-09-26)*
>
> ~~🚨 **The tooling reports Sprint 6 and cannot currently be told otherwise.** `dashboard.sh
> select-active` takes the **highest** open sprint identity, and plans 4, 5 and 6 are all
> legitimately open. **Ask for status by name — `/fkit-status Sprint 4`.** Background and the
> designed-but-unshipped fix:~~
> [ADR-108](../knowledge-base/decisions/adr-108-owner-set-active-sprint-pointer.md).
>
> 📌 **SUPERSEDED (owner ruling; recorded 2026-09-25) — the struck text above is no longer true.** The line-3
> status banners (fkit ADR-047, adopted 2026-09-23) replaced it. `dashboard.sh select-active` now reads each
> board's banner, and only Sprint 4's reads `🔄 In progress`, so it reports **Sprint 4**. Checked 2026-09-25:
> `active file="plan-sprint-4.md" identity="Sprint 4"`. A plain `/fkit-status` works, and asking by name is no
> longer needed. The owner ruled ADR-108 *"superseded in part"*; the architect is updating ADR-108 itself.
> Struck, not deleted: it was true when written. Same treatment as boards 4, 5 and 6 on 2026-09-23.

### Sprint directory

| File | Sprint | Goal or scope |
|------|--------|------|
| ~~`cancelled-tasks.md`~~ *(dead link removed: target gone)* | — | ~~Documents cancelled/reverted tasks with reasons~~ ⛔ **File no longer present** (recorded 2026-09-25): it was deleted from `ai-agents/sprints/` in commit `6666989` (2026-04-21) and was not moved anywhere. Cancelled task briefs live under [`../tasks/cancelled/`](../tasks/cancelled/). |
| [hotfix-post-sprint2.md](done/hotfix-post-sprint2.md) | Post-Sprint 2 Hotfix | Experiment flag analytics, tutorial skip button, UI tap analytics, mobile hit area bug, win condition bug |
| [plan-sprint-1.md](done/plan-sprint-1.md) | Sprint 1 — Stop the Bleeding | Reduce ghost rate and crash-driven abandonment |
| [plan-sprint-2.md](done/plan-sprint-2.md) | Sprint 2 — Fix Onboarding | Convert new players into players who complete at least one full match |
| [plan-sprint-3.md](done/plan-sprint-3.md) | Sprint 3 — Deepen Retention | Infrastructure quality and UX; mobile performance parked |
| [plan-sprint-4.md](done/plan-sprint-4.md) | Sprint 4 — First Monetization Layer *(closed; in `done/`)* ~~🔴 **ACTIVE**~~ | Revenue streams, leaderboard, citizen tier |
| [plan-sprint-4b.md](done/plan-sprint-4b.md) | Sprint 4b — Interim Game Variety Update *(closed; in `done/`)* | Intermission while the citizenship track paused: compact maps, Duos/Trios/Quads modes, weird-setting modifiers in public matchmaking |
| [plan-sprint-4c.md](done/plan-sprint-4c.md) | Sprint 4c — Production Stabilization *(closed; in `done/`)* | Reduce the top production error families from the 2026-05-07 Uptrace telemetry review |
| [plan-sprint-5.md](done/plan-sprint-5.md) | **Sprint 5 — Citizenship Launch** ~~Full F2P Loop & Social Features~~ *(renamed 2026-09-26, owner ruling)* ~~🔄 **ACTIVE since 2026-09-26**~~ ✅ **Done 2026-09-26** *(closed by `/fkit-sprint-done`, agent-closed — not owner-verified; in `done/`)* ~~*(pre-scoped, not in work)*~~ | ~~Long-term engagement and monetization systems~~ Now the profile/citizenship launch only (owner ruling 2026-09-26); the F2P / social items moved to Sprint 6 |
| [plan-sprint-6.md](done/plan-sprint-6.md) | Sprint 6 — Full F2P Loop & Social Features ~~More Content~~ *(renamed 2026-09-26, owner ruling — takes Sprint 5's former title)* ~~*(pre-scoped, not in work)*~~ ~~🔄 **In progress since 2026-09-26**~~ ✅ **Done 2026-09-29** *(closed by `/fkit-sprint-done`, agent-closed — not owner-verified; owner ruling R1; in `done/`)* *(owner ruling; see the 🔄 note above)* | Additional content; ~~**the board the tooling wrongly reports as active — see the note above**~~ *(superseded; see the 📌 note above)*; since 2026-09-26 also the 16 rows moved out of Sprint 5 (owner ruling) |
| [plan-sprint-7.md](done/plan-sprint-7.md) | Sprint 7 *(no theme name yet — the owner has not named it)* ~~🔲 **Backlog — created 2026-09-27, not started**~~ ~~🔄 **In progress since 2026-09-29**~~ *(owner ruling R2)* ✅ **Done 2026-10-09** *(closed by `/fkit-sprint-done`, agent-closed — not owner-verified; owner ruling 2026-10-09; in `done/`)* *(owner ruling, verbatim: *"Move the tasks 0027, 0030, 0032, 0219, 0221 to the Sprint 7"*)* | ⚠️ No goal set yet (owner's call). Holds the five rows moved out of Sprint 6 on 2026-09-27: `0027`, `0030`, `0032`, `0219`, `0221` |
| [plan-sprint-8.md](done/plan-sprint-8.md) | **Sprint 8 — Paid Citizenship Perks and More Content** *(named 2026-09-29, owner ruling D)* ~~*(no theme name yet)*~~ ~~🔄 **In progress — started 2026-10-12**~~ ✅ **Done 2026-10-16** *(closed by `/fkit-sprint-done`, agent-closed — not owner-verified; five open rows moved to Sprint 9; owner rulings "Move all + close Sprint 8 (Recommended)", "At the top (Recommended)")* — earlier: *(OWNER RULING, live `AskUserQuestion` in the `fkit lead` session, relayed by `fkit-lead`; ⛔ not producer precedent: "Mark it started (Recommended)")* ~~🔲 Backlog — created 2026-09-29, not started~~ *(owner ruling, relayed by `fkit-lead`: split Sprint 6's 11 brief-less rows into two discussion briefs — paid-citizenship items to Sprint 8, the rest to the Backlog board; then ruling C moved leaderboard rewards, coin economy and clans to Sprint 8 too)* | ⚠️ No goal set yet (owner's call). ~~Holds one discussion brief~~ *(spent 2026-10-16: moved to [Sprint 9](done/plan-sprint-9.md) on owner ruling "Move the task 0343 to the next sprint")* — [`0343`](../tasks/done/0343-discussion-parked-features-tied-to-paid-citizenship/brief.md): paid map packs, nickname styling, map voting, premium replays, custom uploaded flags, leaderboard rewards, coin economy, clans. Its twin [`0342`](../tasks/backlog/0342-discussion-parked-features-not-tied-to-paid-citizenship/brief.md) (restart UX, mobile warning, free historical maps) is on the [Backlog board](backlog.md) |
| [plan-sprint-9.md](done/plan-sprint-9.md) | Sprint 9 — ✅ **Done 2026-12-05** *(agent-closed — not owner-verified)* | 49 rows at close, none open. Four release checks moved to [Sprint 10](done/sprint-10.md). |
| [sprint-10.md](done/sprint-10.md) | Sprint 10 — Carryover verification — ✅ **Done 2026-12-19** *(agent-closed — not owner-verified)* | Verify the Sprint 9 game and profile releases. Three rows closed and two moved. |
| [sprint-11.md](sprint-11.md) | Sprint 11 — 🔄 **In progress** since 2026-12-19 | P1 `0527` is 🔄 **In progress** on the weekly results. P2 `0497` is 🚧 **Blocked — waiting on `0527`**. P4 `0009` is ✅ **Done (agent-closed — not owner-verified)** (findings phase). P5 `0008` is ✅ **Done (agent-closed — not owner-verified)** (owner-approved local implementation reviewed; production deployment and validation outstanding). P6 `0011` is ✅ **Done (agent-closed — not owner-verified)** (owner-approved local implementation and validation disposition; review closed-out; 0532 gate discharged for this candidate). P7 `0529` is 🚧 **Blocked — awaiting separately authorized catalog registration/approval, actual test purchase and deployed ownership/privacy checks**. P8 `0530` is ✅ **Done (agent-closed — not owner-verified)** (local implementation reviewed; no production proof, deployment or public activation). P9 `0532` is ✅ **Done (agent-closed — not owner-verified)** with owner-accepted hardware and paint limitations. Закрытие только после общего выпуска и всех оставшихся проверок, включая 0527, 0497 и 0529. |

---

## Complete Priority Table

| # | Item | Effort | Experiments | Primary Benefit | Sprint |
|---|------|--------|-------------|-----------------|--------|
| 1 | Analytics — session & match event tracking | 1–2 days | ❌ Excluded | Informs everything else, baseline measurement | 1 |
| 2 | Tab crash reconnection | Already implemented | ✅ Test | Reduces ghost rate, more ad impressions | 1 |
| 2a | Reconnection analytics instrumentation | 0.5–1 day | ❌ All users | Measures whether reconnection is actually working and being used | 1 |
| 2b | In-game feedback button | 2–3 days | ❌ All users | Opens player feedback channel before further changes ship | 1 |
| 2c | Automatic device & environment info collection | 1–2 days | ❌ All users | Enriches feedback reports with device context for bug reproduction | 1 |
| 2d | Additional analytics events — session depth & spawn behavior | 1–2 days | ❌ All users | Enables funnel construction; measures spawn confusion and session drop-off | 1 |
| 2e | Performance monitoring events (FPS & memory sampling) | 2–3 days | ❌ All users | Measures rendering performance by device class; gates Task 5 decision | 1 |
| 2f | Device type & platform OS analytics events | Already implemented ✅ | ❌ All users | Enables device- and OS-segmented funnels | 1 |
| 2g | New vs returning player analytics event | 0.5 days | ❌ All users | Enables new/returning segmentation in funnels | 1 |
| 2h | Sentry integration — error & crash monitoring | 0.5 days | ❌ All users | Captures JS errors and stack traces; establishes crash baseline before Task 3 | 1 |
| 2i | Microsoft Clarity — session recordings & heatmaps | ⏸ Deferred (after Task 3 stable) | ❌ All users | Qualitative diagnosis — deferred until mobile perf confirmed stable | 1→3 |
| 2j | Spawn behavior anomaly investigation | ✅ Complete | ❌ Excluded | Root cause: touch-only event listener on desktop. Fix deployed. Real ghost rate: ~20% on both platforms. | 1 |
| 3 | Mobile quick wins (retina off, 30fps cap, FX reduction) | 2–3 days | ❌ Excluded | Reduces crash abandonment, more ad impressions | 1 |
| 4 | Tutorial — guided first bot match | 1–2 weeks | ✅ Test | Biggest new player conversion lever | 2 |
| 4a | Auto-spawn — automatic starting location on join | 1–2 days | ❌ All users | Eliminates zero-action abandonment at match start | 2 |
| 4b | Zoom to territory — name click + auto-zoom on spawn | 1–2 days | ❌ All users | Single function: name click zoom, find-me button, auto-zoom on spawn | 2 |
| 4e | Spawn indicator visibility improvement | 1 day | ❌ All users | Expanding ring pulse in player's territory color; fades after 3–4s; depends on 4b | 2 |
| 4c | Auto-expansion for inactive players | 2–3 days | ❌ All users | Gives ghost players a minimal foothold; multiplayer only; fully deterministic | 2 |
| 5 | Deep mobile rendering optimization | ⏸ Parked | ❌ Excluded | Parked: desktop is core audience. Revisit if mobile DAU > 1,500. | — |
| HF-1 | Experiment flag analytics | 2–3 hours | ❌ Excluded | Hotfix: fire Experiment:Tutorial:Enabled/Disabled at flag eval point; unblocks control group funnels; establishes convention for all future experiments | Hotfix |
| HF-2 | Tutorial skip button — inline link | 1–2 hours | ❌ Excluded | Hotfix: add secondary skip link below "Got it" in each tooltip modal; reduces silent tab-close exits | Hotfix |
| HF-3 | UI tap analytics — UI:Tap:{ElementId} | 2–3 hours | ❌ Excluded | Hotfix: establish convention; V1 instruments TutorialSkipCorner and TutorialSkipInline only | Hotfix |
| HF-4 | Mobile control panel hit area bug | 1–2 hours | ❌ Excluded | Critical: transparent container area blocks right half of map on mobile; pointer-events fix | Hotfix |
| HF-5 | Win condition detection bug | ~~1–3 days~~ | ❌ Excluded | ⛔ Cancelled & reverted — ghost-bot logic too entangled, contradicting test instructions. See cancelled-tasks.md | Hotfix |
| HF-6 | Auto-spawn failure — player stuck unable to place | 1–2 days | ❌ Excluded | Critical: auto-spawn may corrupt spawn state on failure, blocking manual placement too; investigation + fix; especially severe in tutorial | Hotfix |
| — | Humans vs Nations re-enable | 0.5 days | ❌ All users | Re-enable existing mode; AI fills empty slots so safe at current DAU; investigate disable mechanism first | 3 |
| — | Feedback — attach match history | ~~1 day~~ | ❌ Excluded | ⛔ Cancelled & reverted — too many moving parts. Replaced by simpler task below. See cancelled-tasks.md | 3 |
| — | Feedback — attach last match IDs (simple) | 2–3 hours | ❌ Excluded | Read last 3 game IDs from existing localStorage['game-records'] and attach to feedback payload. No new writes. | 3 |
| 5b | Server restart UX — notification & auto-refresh | 2–3 days | ❌ Excluded | Eliminates silent freeze on deployments; Part B ships first | ~~3~~ ~~6~~ Backlog board — discussion brief [`0342`](../tasks/backlog/0342-discussion-parked-features-not-tied-to-paid-citizenship/brief.md) *(2026-09-29, owner ruling)* |
| 5c | Mobile warning screen | 0.5 days | ❌ All users | Sets honest expectations for mobile players; improves Yandex retention signals | ~~3~~ ~~6~~ Backlog board — discussion brief [`0342`](../tasks/backlog/0342-discussion-parked-features-not-tied-to-paid-citizenship/brief.md) *(2026-09-29, owner ruling)* |
| 5d | Server performance investigation & Sentry instrumentation | 2–3 days | ❌ Excluded | Investigates lag reports from desktop users; threshold-based Sentry transactions on server turn processing | 3 |
| 6 | Rewarded ads — minimal version | 2–3 days | ✅ Test | Yandex algorithm boost, first monetization signal | 4 |
| 7 | Leaderboard — core system | 1–2 weeks | ✅ Test | Replaces buggy Yandex built-in, drives Yandex login conversion | ~~4~~ *(never added to the Sprint 4 plan; sat on `sprint-backlog.md`)* → 9 — investigation brief [`0234`](../tasks/done/0234-leaderboard-core-system-definition/brief.md) *(2026-10-24, owner ruling "#3, also bring the leaderboard-related task to the current sprint.")* |
| 8 | Citizen tier — supporter membership system | 1–2 weeks | ✅ Experiment | Three paths; paid citizens get no interstitials; all citizens get full emoji set; non-citizens get 5-10 core emojis only | 4 |
| 8b | Private lobbies — citizens only | 1–2 weeks | ❌ Citizens only | Directly requested by players; creates friend-invite conversion loop | 4 |
| 8c | Spectating — citizens only | 1 week | ❌ Citizens only | Watch any live public match; zero match balance impact | 4 |
| 8d (A) | Announcements — global changelog re-enable | 1–2 days | ❌ Excluded | Re-enable existing OpenFront feature; JSON-driven; no backend; seed with Sprint 1–2 features | 2 |
| 8d (B) | Announcements — personal citizen inbox | 2–3 days | ❌ Excluded | Citizen-only; server-side; triggered by admin actions (nickname review, citizenship grant) | 4 |
| 9 | Re-enable flags | 1 week | ✅ Test | Identity feature, drives Yandex login, upsell surface | 4 |
| 9a | Re-enable territory patterns | 1 week | ✅ Test | High-visibility cosmetic; upsell surface | 4 |
| 10 | Leaderboard — rewards layer | 3–5 days | ✅ Test | Competitive motivation, social proof, long-term prestige | ~~5~~ ~~6~~ *(moved 2026-09-26, owner ruling)* → ~~Backlog board — `0342`~~ ~~8~~ → 9 — discussion brief [`0343`](../tasks/done/0343-discussion-parked-features-tied-to-paid-citizenship/brief.md) *(2026-09-29, owner rulings; repointed the same day by ruling C)* → 9 *(2026-10-16, owner ruling "Move the task 0343 to the next sprint")* |
| 8a | Nickname styling system | 1–2 weeks | ✅ Test | ARPU upsell for nickname buyers, social visibility | ~~5~~ ~~6~~ *(moved 2026-09-26, owner ruling)* → ~~8~~ → 9 — discussion brief [`0343`](../tasks/done/0343-discussion-parked-features-tied-to-paid-citizenship/brief.md) *(2026-09-29, owner ruling)* → 9 *(2026-10-16, owner ruling "Move the task 0343 to the next sprint")* |
| 11 | Coin economy + rewarded ads full version | 3–4 weeks | ❌ Excluded | Core F2P engagement loop | ~~5~~ ~~6~~ *(moved 2026-09-26, owner ruling)* → ~~Backlog board — `0342`~~ ~~8~~ → 9 — discussion brief [`0343`](../tasks/done/0343-discussion-parked-features-tied-to-paid-citizenship/brief.md) *(2026-09-29, owner rulings; repointed the same day by ruling C)* → 9 *(2026-10-16, owner ruling "Move the task 0343 to the next sprint")* |
| 12 | Clans | 3–4 weeks | ✅ Test | Long-term retention, social monetization | ~~5~~ ~~6~~ *(moved 2026-09-26, owner ruling)* → ~~Backlog board — `0342`~~ ~~8~~ → 9 — discussion brief [`0343`](../tasks/done/0343-discussion-parked-features-tied-to-paid-citizenship/brief.md) *(2026-09-29, owner rulings; repointed the same day by ruling C)* → 9 *(2026-10-16, owner ruling "Move the task 0343 to the next sprint")* |
| 14 | Map voting for verified players | 1–2 weeks | ✅ Test | Verified tier participation mechanic | ~~5~~ ~~6~~ *(moved 2026-09-26, owner ruling)* → ~~8~~ → 9 — discussion brief [`0343`](../tasks/done/0343-discussion-parked-features-tied-to-paid-citizenship/brief.md) *(2026-09-29, owner ruling)* → 9 *(2026-10-16, owner ruling "Move the task 0343 to the next sprint")* |
| 13 | Replay access as premium feature | 3–5 days | ❌ Excluded | ARPU increase, needs tier system from Task 11 first | ~~5~~ ~~6~~ *(moved 2026-09-26, owner ruling)* → ~~8~~ → 9 — discussion brief [`0343`](../tasks/done/0343-discussion-parked-features-tied-to-paid-citizenship/brief.md) *(2026-09-29, owner ruling)* → 9 *(2026-10-16, owner ruling "Move the task 0343 to the next sprint")* |
| 15 | Custom uploaded flags & patterns — paid citizens only | 2–3 weeks | ❌ Excluded | Unique in-match appearance; requires moderation infrastructure; V1 flags only | ~~5~~ ~~6~~ *(moved 2026-09-26, owner ruling)* → ~~8~~ → 9 — discussion brief [`0343`](../tasks/done/0343-discussion-parked-features-tied-to-paid-citizenship/brief.md) *(2026-09-29, owner ruling)* → 9 *(2026-10-16, owner ruling "Move the task 0343 to the next sprint")* |
