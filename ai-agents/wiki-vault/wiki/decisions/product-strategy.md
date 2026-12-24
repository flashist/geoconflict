# Product Strategy

**Date**: 2026-04-16
**Status**: accepted

> **2026-12-19 MSK — owner-directed territory pattern IAP:** 0009 local findings accepted and archived (agent-closed — not owner-verified), current production traffic/runtime/egress/geography UNKNOWN. Q3 added 0530, now Done (agent-closed — not owner-verified) after owner-approved local implementation, all six candidates disabled at 0530 completion, no production proof/build/deploy for 0530. 0008 fail-closed is locally Done (agent-closed — not owner-verified), production deployment/validation outstanding; 0011 is locally Done (agent-closed — not owner-verified); 0529 Backlog is eligible for local work, and 0532 Backlog P9 gates public free and paid pattern activation. Owner-approved six designs (3/3), existing colors and removal of legacy gutter linkage; provenance supports all six; attribution/license notices verified in local build, release compliance and actual rights claims remain release criteria. Exact product choices and rank confirmation pending. The 17 December nickname recommendation below is research history. The approved paid-item rules, P1–P3 and verification gates remain in force. See [[decisions/sprint-11]]. Source — `ai-agents/sprints/sprint-11.md`, `Addendum — 0011 local completion`, `Addendum — task 0532 added out of band` and `Addendum — 0530 planning and provenance findings`; `ai-agents/sprints/plan-index.md`, `Current snapshot — 2026-12-19 MSK`.

> **Перенос 0528.** 24.12.2026 МСК Марк через Lead перенёс 0528 из Sprint 11 P3 в [[decisions/sprint-12]] P2. Статус Backlog. 0528 стартует только после общего выпуска 0529+0548–0553 и записи итога 0527 с любым вердиктом. Sprint 11 закрыть только после общего выпуска 0529+0548–0553 и всех оставшихся проверок спринта, включая итог 0527, проверку 0497 и повторную проверку 0529 на новой версии.

> **2026-12-19 MSK — Sprint 11 started.** The owner instructed «Начни работу над спринтом 11», relayed by Lead. The `Current snapshot — 2026-12-19 MSK` and `Sprint directory` in `ai-agents/sprints/plan-index.md` show [[decisions/sprint-11]] and P1 `0527` in progress. P2 `0497` remains blocked on verification, and P3 `0528` waits for the final assessment regardless of verdict.

> **2026-12-19 MSK — earlier, before the start:** The plan index recorded `select-active` returning `active none` and Sprint 11 in Backlog (now under `History — status at the time of each entry`). The directory lists [[decisions/sprint-9]] and [[decisions/sprint-10]] as archived (agent-closed — not owner-verified). This resolved the December 6 discrepancy. Strategy and experiments policy are unchanged.

> **2026-12-06 sync:** `ai-agents/sprints/plan-index.md` (`Sprint Files`) repoints the Sprint 9 table entry to the archive but still says in progress and omits Sprint 10. Use the actual board banners: [[decisions/sprint-9]] closed 2026-12-05 (agent-closed — not owner-verified); [[decisions/sprint-10]] planned, not started. No strategy or experiments policy changed.

> 📌 **2026-10-26 sync (`4e9160a`) — `plan-index.md`: the Leaderboard row (item 7) now points to Sprint 9.** Its sprint
> cell reads ~~4~~ *(never added to the Sprint 4 plan; sat on `sprint-backlog.md`)* → **9**, with the investigation brief
> `0234` — owner ruling 2026-10-24, *"#3, also bring the leaderboard-related task to the current sprint."* (given in the
> badges talk, [[tasks/leaderboard-badges-talk]]). `0234` is `🔲 Backlog` at Sprint 9 rank 19. The rest of the parked
> paid ideas from the index were decided item by item — see [[tasks/parked-paid-features-discussion]] and
> [[decisions/paid-items-purchase-rules]].

## Context

Geoconflict's primary revenue is ad impressions. The strategic sequence is:
1. Fix retention first — engaged players generate more ad impressions without touching monetization
2. Add monetization — a larger player base makes every monetization feature more effective
3. Compound: Yandex Games promotes higher-revenue titles → better ranking → more DAU → more revenue

Source: `ai-agents/sprints/plan-index.md`

> 🆕 **2026-10-16, later — `plan-index.md` (synced from `29811f0`): SPRINT 8 CLOSED; SPRINT 9 IS THE ACTIVE SPRINT.**
> Sprint 8's row reads `✅ Done 2026-10-16` (closed by `/fkit-sprint-done`, agent-closed — not owner-verified; owner
> rulings *"Move all + close Sprint 8 (Recommended)"*, *"At the top (Recommended)"*) and links to `done/plan-sprint-8.md`.
> Sprint 9 reads `🔄 In progress — started 2026-10-16` (*"Start it now (Recommended)"*), **still no name, goal or scope**,
> 9 rows. In the priority table, tasks 8a and 10–15 (all via discussion brief `0343`) now point to Sprint 9. The note
> directly below is history (true for part of 2026-10-16). See [[decisions/sprint-8]] and [[decisions/sprint-9]].
>
> 🆕 **2026-10-16 — `plan-index.md` (synced from `5a12b73`): A SPRINT 9 BOARD EXISTS, NOT STARTED; Sprint 8 is the
> only sprint in progress.** New row: Sprint 9 — no theme name, `🔲 Backlog — created 2026-10-16, not started`, no goal
> or scope (the owner's to plan later). Created on the owner's free-text ruling *"Create Sprint 9 board and move the
> task there"* to hold verify task `0469` (rank 1). Sprint 8 (*Paid Citizenship Perks and More Content*) reads
> `🔄 In progress — started 2026-10-12` — so the *"no sprint is in progress"* line in the 2026-10-09 note below is
> history (true 2026-10-09 → 2026-10-12). See [[decisions/sprint-9]] and [[decisions/sprint-8]].
>
> 🆕 **2026-10-09 — `plan-index.md` (synced from `78f9c7b`): SPRINT 7 CLOSED 2026-10-09; NO SPRINT IS IN PROGRESS.**
> Sprint 7's row reads `✅ Done 2026-10-09` (closed by `/fkit-sprint-done`, agent-closed — not owner-verified; owner
> ruling *"I've commited the files. You can close Sprint 7"*) and links to `done/plan-sprint-7.md`. No row was open at the
> close (`0219` and `0213` had moved to Sprint 8 the same day). ⚠️ **No sprint is `🔄 In progress`** — Sprint 8's banner
> still reads `🔲 Backlog`; starting it is the owner's call. ⚠️ Source drift, not changed here: the Sprint 7 row's notes
> column still says *"No goal set yet"*, though the owner set the goal on 2026-10-02 ([[decisions/sprint-7]]). The
> 2026-09-30 note below is history (true 2026-09-29 → 2026-10-09). See [[decisions/sprint-7]] and [[decisions/sprint-8]].
>
> 🆕 **2026-09-30 — `plan-index.md` (synced from `b434732`): SPRINT 6 CLOSED 2026-09-29; SPRINT 7 IS THE ACTIVE
> SPRINT; a Sprint 8 board exists.** Sprint 6's row reads `✅ Done 2026-09-29` (closed by `/fkit-sprint-done`,
> agent-closed — not owner-verified; owner ruling R1) and links to `done/plan-sprint-6.md`. Sprint 7 reads
> `🔄 In progress since 2026-09-29` (ruling R2) — **still no theme name, no goal**. **Sprint 8 — *Paid Citizenship
> Perks and More Content*** (named 2026-09-29, ruling D) was created 2026-09-29, **not started, no goal**. In the
> priority table, tasks 5b and 5c now point to the Backlog board's discussion brief `0342`, and tasks 8a, 10–15 to
> Sprint 8's `0343`. See [[decisions/sprint-6]], [[decisions/sprint-7]] and [[decisions/sprint-8]].
>
> ~~🆕 **2026-09-28 — SPRINT 6 IS THE ACTIVE SPRINT**~~ *(superseded 2026-09-29 — Sprint 6 closed; the note below is history)*
>
> 🆕 **2026-09-28 — `plan-index.md` (synced from `68303d5`): SPRINT 6 IS THE ACTIVE SPRINT, and a Sprint 7 board
> exists.** Sprint 6's line-3 banner reads `🔄 In progress — 2026-09-26` — owner ruling via `AskUserQuestion`,
> **"Start Sprint 6, then drive (Recommended)"**, driving from `0307` with the owner approving each plan. The
> *"NO SPRINT IS ACTIVE"* note below is **struck at source, kept as history** (true until Sprint 6 started later
> the same day). **Sprint 7** was created 2026-09-27 — **no theme name, no goal, not started** — to receive
> `0027`, `0030`, `0032`, `0219`, `0221`. See [[decisions/sprint-6]] and [[decisions/sprint-7]].
>
> ~~🆕 **2026-09-26, later — `plan-index.md` (synced from `899df29`): NO SPRINT IS ACTIVE.**~~ *(superseded the same day — Sprint 6 started)* Sprint 5 was
> closed that day by `/fkit-sprint-done` *(agent-closed — not owner-verified)*; its line-3 banner reads
> `✅ Done — 2026-09-26` and the board now lives at `ai-agents/sprints/done/plan-sprint-5.md`. Sprint 6 is
> pre-scoped and **not started** (owner ruling; its banner stays `🔲 Backlog`). The source records
> `dashboard.sh select-active` reporting `active none` on 2026-09-26. The plan's *"THE ACTIVE SPRINT IS
> SPRINT 5"* note is **struck, kept as history** — the block directly below was true until the close. See
> [[decisions/sprint-5]] and [[decisions/sprint-6]].
>
> 🆕 **2026-09-26 — `plan-index.md` (synced from `2177ea6`): ~~THE ACTIVE SPRINT IS SPRINT 5~~ *(true until
> Sprint 5 closed later that day)*, and it is now the citizenship launch.** Owner rulings given live in the `fkit lead` session on 2026-09-26:
> - The *"THE ACTIVE SPRINT IS SPRINT 4"* note (2026-09-07) is **struck, kept as history**; Sprint 4 is
>   closed in `done/`. ~~**Sprint 5 is active since 2026-09-26**~~ *(closed later that day)* Sprint 5 carries only the profile/citizenship
>   launch — which **shipped the same day** (release `0.0.154`, see [[tasks/citizenship-go-live]]).
> - **Renames:** Sprint 5 → **Citizenship Launch** (the producer's wording; the owner ruled *that* it is
>   renamed); Sprint 6 → **Full F2P Loop & Social Features**, Sprint 5's former title (*More Content*
>   struck). The map goal stays on Sprint 6.
> - **The seven F2P / social items** in the priority table (Tasks 10, 8a, 11, 12, 14, 13, 15) now read
>   sprint ~~5~~ **6**. See [[decisions/sprint-5]] and [[decisions/sprint-6]].
>
> 📌 **2026-09-25 — `plan-index.md` housekeeping (synced from commit `2df6bbf`):**
> - Its *"the tooling reports Sprint 6 and cannot currently be told otherwise"* note is **struck, not
>   deleted — superseded** by the line-3 status banners (fkit ADR-047, adopted 2026-09-23); the plan
>   records `select-active` returning **Sprint 4** on 2026-09-25. See [[decisions/adr-108-active-sprint-pointer]].
> - Broken links fixed: the Sprint 1–3 and post-Sprint-2 hotfix plans now point into `sprints/done/`;
>   rows added for **Sprint 4b** and **Sprint 4c** (both closed, in `done/`).
> - ⚠️ **`sprints/cancelled-tasks.md` no longer exists** — deleted in commit `6666989` (2026-04-21), not
>   moved; its row now says so and points at `ai-agents/tasks/cancelled/`. [[decisions/cancelled-tasks]]
>   is built from the cancelled briefs themselves, not from that file.

### Yandex in-app purchases — research, 2026-12-17

The report recommends tracing citizenship purchases before changing price or expanding the catalog. Nickname styling is the first proposed new item after the readability investigation (`0485`). This research leaves the accepted strategy and [[decisions/paid-items-purchase-rules]] unchanged.

- **Code at `bb1da7b1`.** Only `citizenship` is registered. The profile can grant permanent items, but match servers still check legacy `flares` for territory patterns. The report found 31 patterns and no link to profile entitlements. Resolve ownership (`0009`) before selling cosmetics. The live catalog, remote settings and checkout were not rechecked.
- **Historical evidence.** The last confirmed citizenship price was 249 Yan in September. From 28 October through 5 November, [[tasks/purchase-rewarded-metrics-2026-11]] counted 450 starts, 376 abandonments and 4 grant responses across the game. Abandonment includes errors and possible delayed grants. Subtracting both outcomes leaves a gap of 70 events. These events cannot establish lost orders, player conversion, price sensitivity or payouts.
- **Illustrative economics.** Assuming 10,000 eligible signed-in viewers over 30 days and a provisional 499 Yan style, the low, base and high scenarios change gross sales by −248, +1,748 and +4,742 Yan. A style replacing citizenship adds only 250 Yan. An existing payer adds 499 Yan without further ad loss. Actual reach, repeat demand and net income remain unknown.
- **Proposed check.** Reconcile confirmed payments, new grants, recoveries, tests and refunds over matching UTC periods. Pause expansion if charges and grants disagree. Measure the change in purchase and ad payouts less added costs per 10,000 viewers over 30 days, separating first and repeat buyers. Check lost ads over 90 days too.

The report’s `5–17 декабря` row predates the handoff. On 19 December `0523` closed without a PASS and `0527` took over the weekly check. Even a verified server grant cannot establish revenue. See `ai-agents/sprints/sprint-11.md` under `Addendum — task 0527 added out of band`.

Source — `ai-agents/knowledge-base/reports/2026-12-17-geoconflict-yandex-iap-potential.md`. See `Что уже умеет оплата и где разрыв`, `Что известно о спросе и деньгах`, `Сколько может добавить один стиль` and `Три приоритета и правила проверки`.

## Decision

**Retention before monetization.** Sprint order follows this logic:
- **Sprint 1** — Stop the Bleeding (ghost rate, crashes, analytics baseline)
- **Sprint 2** — Fix Onboarding (tutorial, auto-spawn, UX clarity)
- **Sprint 3** — Deepen Retention (infra quality, UX fixes, observability)
- **Sprint 4** — In-App Monetization & Citizenship (citizenship, Yandex payments, player profile store) — **the current sprint as of 2026-08-08**
- **Sprint 4b** — Interim Game Variety Update (compact maps, Duos/Trios/Quads, weird-setting modifiers while Sprint 4 core work is paused)
- **Sprint 4c** — Production Stabilization (top Uptrace error families before Mark's May 15 travel pause)
- **Sprint 5** — ~~Full F2P Loop (coin economy, clans, cosmetics, social features)~~ **Citizenship Launch** *(renamed and re-scoped 2026-09-26, owner ruling; ~~active since that day~~ started and ✅ **closed the same day** (agent-closed — not owner-verified) — its F2P / social items moved to Sprint 6)*
- **Sprint 6** — ~~More Content~~ **Full F2P Loop & Social Features** *(renamed 2026-09-26; pre-scoped, **not started** — no sprint is active as of 2026-09-26)* — historical multiplayer maps, paid campaign map packs, and since 2026-09-26 the F2P / social items (coin economy, clans, cosmetics, social features)

## Experiments Policy

**Default rule:** if a feature is additive and does not break backward compatibility, test via Yandex A/B experiments API before full rollout.

**Excluded from experiments:**
- Analytics/measurement layer itself (circular)
- Changes requiring disproportionate engineering to maintain two versions
- Uniform changes by nature (rendering fixes, performance)
- Economy/pricing (player fairness)

## Key Analytics Data (measured Sprint 3, March 2026 — five months stale as of 2026-08-08)

> ⚠️ **These figures are a March 2026 snapshot and have not been re-measured since.** They are kept because the *shape* they describe — desktop-dominant, mobile small and low-retention, iOS near-zero return — still drives the desktop-first scope rule in [[systems/project-brief]]. Do not quote the absolute numbers as current DAU or session length without a fresh measurement.

- **Desktop:** ~3,500 DAU, returning players 37–40 min/session, new players 20–25 min/session
- **Mobile:** ~700 DAU, returning players 20 min/session, new players 11 min/session
- Mobile iOS shows near-zero return rate
- Ghost rate: ~20% on both platforms (players who never spawn)

Mobile deep optimization remains parked — desktop is the core audience. Revisit broad deep mobile rendering work if mobile DAU exceeds 1,500, while narrower mobile memory/WebGL crash handling can be scheduled from [[decisions/sprint-backlog]] once crash/performance data is clearer.

## Consequences

- **Task ordering is intentional** — do not skip retention work to ship monetization early
- **Feature flags/experiments preferred** for all additive features
- **Mobile warning screen moved** from Sprint 3 to Sprint 6, where it supports a content-led acquisition push on mobile
- **Sprint 4b and Sprint 4c were intermissions**, not monetization pivots: Sprint 4b preserved player-facing momentum, while Sprint 4c cleaned production errors, both while citizenship and payments work waited out the owner's May–June 2026 travel window. That window has passed and Sprint 4 has resumed.
- **Licensing shapes monetization defensibility** — GeoConflict can monetize, but AGPL and CC BY-SA obligations mean the durable moat is live operations, Yandex integration, localization, community, and iteration speed rather than exclusive control of forked code or modified OpenFront resource assets.

## Related

- [[tasks/multiplayer-pattern-ownership]] — local prerequisite for territory pattern rollout

- [[decisions/sprint-7]] — created 2026-09-27, started 2026-09-29 and closed 2026-10-09 (agent-closed — not owner-verified)
- [[decisions/sprint-8]] — *Paid Citizenship Perks and More Content*, created 2026-09-29, ~~not started~~ ~~in progress since 2026-10-12~~ ✅ closed 2026-10-16 (agent-closed — not owner-verified), no goal
- [[decisions/sprint-9]] — created and started 2026-10-16 (9 rows at that snapshot); archived 2026-12-05
- [[decisions/sprint-10]] — carryover verification, archived 2026-12-19 with three rows closed and two moved
- [[decisions/sprint-11]] — In progress since 2026-12-19 MSK. P1 `0527` is in progress on the 19–25 December UTC check transferred from `0523` without a PASS. P2 `0497` moved from Sprint 10 P1 and remains blocked on `0527`. На старте 0528 занимала P3. С 24.12.2026 — [[decisions/sprint-12]] P2, Backlog.

- [[decisions/sprint-1]] — stop the bleeding
- [[decisions/sprint-2]] — fix onboarding
- [[decisions/sprint-3]] — deepen retention (done)
- [[decisions/sprint-4]] — first monetization layer (~~**current**~~ closed 2026-09-26)
- [[decisions/sprint-4b]] — interim public-match variety during the Sprint 4 pause
- [[decisions/sprint-4c]] — production stabilization during the same pause
- [[decisions/sprint-backlog]] — no-sprint backlog for defined work that needs a sprint home
- [[decisions/sprint-5]] — ~~full F2P loop~~ the citizenship launch (~~**active since 2026-09-26**~~ started and closed 2026-09-26, agent-closed — not owner-verified)
- [[decisions/sprint-6]] — content expansion after payments/cosmetics infrastructure exists; since 2026-09-26 also the full F2P loop and social features (closed 2026-09-29, agent-closed — not owner-verified)
- [[decisions/cancelled-tasks]] — work cancelled with reasons
- [[systems/analytics]] — analytics infrastructure built in Sprint 1
- [[systems/producer-workflow]] — producer prioritization and decision-boundary rules derived from this strategy
- [[systems/project-operations]] — operational handbook for team roles, release workflow, and roadmap constraints
- [[decisions/licensing-compliance]] — AGPL/source access and asset-license constraints that affect monetization strategy
- [[tasks/mobile-quick-wins]] — Task 3 mobile optimizations; Task 5 gate conditions documented here
- [[tasks/citizenship-go-live]] — task `0065`, the 2026-09-26 citizenship launch that Sprint 5 was re-scoped around
- [[tasks/parked-paid-features-discussion]] — task `0343` (2026-10-24): the parked paid ideas, one outcome each
- [[decisions/paid-items-purchase-rules]] — 2026-10-24: the rules every paid item follows
- [[tasks/leaderboard-badges-talk]] — task `0482`: moved the leaderboard investigation `0234` to Sprint 9
- [[tasks/leaderboard-core-system-definition]] — task `0234` closed 2026-10-28: Task 7's "1–2 weeks" does not hold (≈ 3–4 weeks [arch EST]); its `✅ Test` flag is replaced by ship-to-all + off switch
