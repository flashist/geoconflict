# Task 0527 — Weekly verification of 0523 results

## 2026-12-19 MSK — 🔄 In progress · Sprint 11 P1

Mark instructed «Начни работу над спринтом 11» on 2026-12-19 MSK, relayed by Lead.
[The sprint](../../../sprints/sprint-11.md) and [task](brief.md) started at their current ranks. 0497 remains blocked pending verification, and 0528 waits for the final assessment regardless of verdict.

### Authority and observation window

The owner approved seven UTC days and replied «Да, только чтение этих сводок» to the scope in the [0523 decision](../../done/0523-verify-profile-privacy-and-new-citizenship-grants-through-deployed-server-metrics/worklog.md#0523-week-scope-20261218). The [approved plan §5](../../done/0523-verify-profile-privacy-and-new-citizenship-grants-through-deployed-server-metrics/monitoring-proposal.md#5-подтвердить-готовность-и-провести-наблюдение) and 0527 brief govern the work.

- Window `[2026-12-19 00:00, 2026-12-26 00:00) UTC`, i.e. 19 December 03:00 to 26 December 03:00 MSK. Final no earlier than 26 December 03:00 MSK. Repeat only the same summaries for this window at final assessment. No extension approved.
- Read-only SSH anonymized summaries on Profile and Uptrace covering privacy, citizenship, rule activity and visible failures. Ordinary SSH sign-in notifications permitted. Per-send proof waived. No player data, raw rows, test sends, server or rule changes, code changes, automation or setup.
- Preserve historical §5.1 `UNPROVEN` and §2 individual rule firing/recovery `UNPROVEN`. Historical §4 shared-channel delivery `PASS` only. The last known release from 0523 was `0.0.167-profile.2`; current release and coverage await observation. The login abort on 15 December remains uncertain and outside these totals. Prior evidence is historical; no weekly acceptance yet.
- Apply §5.2–5.3 using available 30-second interval coverage, release and process-run boundaries, response/projection reconciliation and stored counter deltas. Separate eligible finished unverified GETs and disclosure verdicts from login and aborts. At least three fresh acknowledged unpaid-to-paid-citizen committed transitions required. Distinguish `NOT RETURNED` (established missing series), measured `0` and unknown/unread data. Preserve limits on browser receipt, billing, payment UI, post-COMMIT loss and lasting privacy.

### Initial partial-day check — 2026-12-19 08:34 UTC

Local start and review of documented access/query methods completed. No live aggregate read performed. The [0523 history](../../done/0523-verify-profile-privacy-and-new-citizenship-grants-through-deployed-server-metrics/worklog.md) and [0402 method](../../done/0402-re-read-the-post-0340-login-verification-numbers-in-a-few-days/worklog.md) describe read-only SSH and ClickHouse `--readonly=1` with `SELECT`, matching datapoints to timeseries and aggregating stored deltas, but no ready-to-run bounded query definitions for the approved 0527 metrics, rule activity and Profile lifecycle/failure summaries were located. No matching Profile/Uptrace alias was found in the existing SSH configuration. SSH was not attempted. Network is restricted in this session and no permission expansion was requested. Need an existing vetted summary command/query and an available authorized SSH path for the initial or daily reading. No server data copied or sent.

| Date UTC | Source, query, release | Coverage and gaps | Eligible GETs and disclosures | Grant attempts and qualifying transitions | Rules and visible failures | Conclusion |
|---|---|---|---|---|---|---|
| 2026-12-19 · partial day, initial attempt | Profile and Uptrace · no live query; release unknown | Unknown; no completed intervals read | Unknown | Unknown | Unknown | UNPROVEN; no verified daily totals or measured zeros |

Next daily reading due **2026-12-20 00:00 UTC (03:00 MSK)** for the complete UTC day of 19 December. Record any unavailable coverage explicitly and report verified incidents immediately to Lead for Mark. The observation window has not changed. Technical Verify and independent review remain pending. No task closure or dependency release.

### Initial partial-day check — 2026-12-19 UTC · aggregate read succeeded

**Scope and source.** Owner-approved continuation of the earlier attempt. Read `[2026-12-19 00:00:00, 08:42:30) UTC` only, partial day (1,045 complete 30-second buckets; cutoff floored after a ≥120-second ingestion lag). Both SSH routes exited 0, with strict known-host verification. Uptrace ClickHouse and PostgreSQL commands both exited 0. No player-level records, raw logs, settings changes, sends or writes on either server.

Recovered read-only methods from Architect's 17–18 December Codex sessions cited by Lead (17 December lines 10077/10097, 18 December privacy/grants lines 65–154 and monitor wrapper/definitions lines 67/127). Used the approved existing SSH configuration. Query definitions adapted only to the bounded partial-day window:

- Profile: current single `profile-api` container runtime state/restart count and whether startup predates the window; bounded `docker events` lifecycle actions and `docker logs` aggregated into export-failure, disabled, success and startup-failure markers. Only counts returned.
- Uptrace ClickHouse `--readonly=1`: project 1, `geoconflict-profile`, `geoconflict_profile_` metrics `responses`, `projections`, `payments_grant_attempts`, `payments_complete_requests`, `payments_reconcile_entries`, `payments_reconcile_caller`, `db_pool_waiting`, `login_create_enabled`. Match bounded datapoints to distinct timeseries metadata by `(project_id, metric, fingerprint)`, retain release and instance for grouping only. Per series/time bucket check duplicate rows/positive rows, off-grid timestamps and invalid deltas, count missing intervals between first/last and up to cutoff. Sum stored counter `sum` deltas by release and the fixed classification labels; compare `responses outcome=profile` with `projections` by release, instance, time, route, verification and transport. Gauge range/finite checks on `gauge`. Bounded metric-name existence count for prior export/ingest/loss regex. No cross-day or outside-window datapoints queried.
- Uptrace PostgreSQL with `default_transaction_read_only=on`, 15 s statement timeout: existing Profile rule IDs 13–16 plus aggregate other matching Profile rules, `monitors → alerts → alert_events`, event timestamp within the same half-open window, counts by rule/event name/status and distinct alerts with events. No channel, recipient or notification query or action.

**Coverage and release.** Only `0.0.167-profile.2`, one shared instance by cardinality; 28 distinct series keys in metadata, all 28 populated, no empty release/instance labels. All returned series had every bucket from 00:00:00 through 08:42:00 UTC, including the first and last. No observed internal, leading or trailing missing buckets in these returned series, off-grid buckets, duplicate buckets, duplicate positive rows or invalid (negative, nonfinite, fractional or null) deltas. No visible release change or process restart in this read. Other label combinations remain `NOT RETURNED` (NR).

| Metric | Returned series | Buckets per series / expected | Stored series-buckets | Counter delta total |
|---|---:|---:|---:|---:|
| db_pool_waiting | 1 | 1045/1045 | 1045 | gauge, range 0–0 |
| login_create_enabled | 1 | 1045/1045 | 1045 | gauge, range 1–1 |
| responses | 9 | 1045/1045 | 9405 | 2612 |
| projections | 10 | 1045/1045 | 10450 | 2612 |
| payments_complete_requests | 1 | 1045/1045 | 1045 | 0 |
| payments_grant_attempts | 1 | 1045/1045 | 1045 | 0 |
| payments_reconcile_caller | 3 | 1045/1045 | 3135 | 6 |
| payments_reconcile_entries | 2 | 1045/1045 | 2090 | 6 |

Total 29,260 stored series-buckets. Gauges all finite; DB pool waiting >0 in 0 buckets, login creation enabled >0 in 1,045. Count of matching export/ingest/loss metric names in the project = 0 (no matching series returned by that query; no estimate of lost sends).

**Responses and projections.** All positive responses finished with outcome `profile`. Four matching route/verification/transport groups, 1,045 paired buckets each (4,180 group-buckets), 0 unequal sums, 0 one-sided groups, absolute delta difference 0. Returned abort series (GET verified; login verified/unverified, all outcome `unknown`) measured 0. GET/login unknown-verification `finish/other` measured 0. Other permutations NR. No abort or other/unknown outcome with positive delta.

| Route | Verification | Finished profile responses / projections | Eligibility none | paid | ownership | both | Compliant | Violating / unknown verdict series |
|---|---|---:|---:|---:|---|---|---:|---|
| GET | unverified | 39 / 39 | 39 | 0 | NR | NR | 39 | NR / NR |
| GET | verified | 1266 / 1266 | 1254 | 12 | NR | NR | 1266 | NR / NR |
| login | unverified | 40 / 40 | 40 | 0 | NR | NR | 40 | NR / NR |
| login | verified | 1267 / 1267 | 1255 | 12 | NR | NR | 1267 | NR / NR |

All 2,612 projections have lookup `empty`: 2,547 `queried`, 65 `created_empty` (verified login); unverified login `created_empty` measured 0. Nonempty/failed/unwired/invalid/unknown lookup and `not_attempted` origin NR. Verified projections (2,533) had paid keys `present` and entitlements `empty`. All 79 unverified projections had paid keys and entitlements `absent`, `compliant`; no observed forbidden disclosures, including outside the eligible sample. Violation and unknown verdict series NR; no measured zero inferred for those absent series. Eligibility `unknown` NR. The returned eligible paid GET series is zero, ownership and both NR; thus 0 observed eligible finished unverified GETs (0 compliant observed within eligible sample; violating and unknown eligible verdict series NR). No positive stored ownership exposure. Login has the same lack of eligible exposure and stays separate. Unobserved categories cannot establish a privacy PASS.

**Grants.** All returned grant-attempt deltas = 0. The sole returned classification was `complete / citizenship / fresh / unpaid / paid_citizen / committed` with zero in all 1,045 buckets. Qualifying transitions observed 0 of the required ≥3; `reconcile` qualifying series, replays, already-paid grants, other/unknown product, unknown receipt/before/after, precommit failures, uncertain commits and committed inconsistent flags NR. No positive committed inconsistency in returned data. Complete requests `finish/granted` measured 0; other outcomes/transport NR. Reconcile callers verified 6, unverified 0, none 0; entries held 6 and held_no_caller 0, other outcomes NR. These separate route/entry counts are never added to attempts; equality does not prove nonempty batches or new grants.

**Rules and visible failures.** PostgreSQL returned #13 privacy, #14 citizenship, #15 DB pool missing metric and #16 login-create missing metric, each with 0 bounded alert events and 0 distinct alerts with an event. Other matching Profile rules aggregate also 0 events, 0 alerts with an event. No evidence of individual firing/recovery (§2 stays `UNPROVEN`). Shared-channel historical §4 `PASS` remains limited to the earlier drill. Profile container running, started before cutoff window, lifetime restart count 0, `json-file` log driver; available bounded lifecycle events 0, exporter failure warnings 0, disabled markers 0, export-success markers 0, startup-failure markers 0. Retention/completeness of container events and logs unknown; exporter warnings rate-limited and successes not routinely logged per 0523. No verified incident in this partial read. Missing loss series, zero log markers and contiguous stored buckets cannot prove delivery of every export, detect all silent loss or independently exclude every counter reset; §5.1 remains `UNPROVEN`.

| Date UTC | Source, query, release | Coverage and gaps | Eligible GETs and disclosures | Grant attempts and qualifying transitions | Rules and visible failures | Conclusion |
|---|---|---|---|---|---|---|
| 2026-12-19 partial day, 00:00–08:42:30 | Profile SSH lifecycle/log counts; Uptrace CH stored deltas/coverage + PG bounded rule events; 0.0.167-profile.2 | 1045/1045 buckets in all 28 returned series; 0 observed gaps/duplicates/invalid deltas; remaining labels NR; retention/export completeness unproven | 39 unverified finished GETs; eligible paid 0, ownership/both NR; all 39 compliant, no observed forbidden disclosures; eligible exposure unproven | 0 stored attempts, 0 qualifying observed (complete measured 0, reconcile NR); 6 verified reconcile callers/6 held entries | #13–16 zero recorded events each; 0 visible lifecycle/export/startup-failure markers; no verified incident; firing/recovery unproven | Partial-day only. Server emission observed and reconciled; privacy/citizenship criteria not met; returned-series coverage complete, end-to-end collection health unproven |

Limitations remain browser receipt, billing, payment UI, post-COMMIT loss and lasting privacy. The 15 December login abort uncertainty remains historical and outside this window. No daily or weekly PASS, final verdict, dependency release or task closure. Next complete-day aggregate for 19 December only after 20 December 00:00 UTC with ingestion lag; final assessment no earlier than 26 December 00:00 UTC. Technical Verify and independent review pending.

## 2026-12-24 UTC — daily readings recovered for 19–23 December

**Incident reported to Lead during reading.** Profile recorded one `profile metrics export is failing` warning on 19 December. The earlier partial reading had zero. The full-day count gives neither the failure time nor the number of lost sends. Under [§5.2](../../done/0523-verify-profile-privacy-and-new-citizenship-grants-through-deployed-server-metrics/monitoring-proposal.md#52-начало-и-непрерывность) the export failure interrupts continuity credit. No new window authorized. Two other days showed repeated stored rows as detailed below.

Each date covers [00:00, next 00:00) UTC. The 19 December full day includes the partial reading above once. Reused the same strictly verified, read-only SSH method and query definitions above with only the daily bounds changed. Both SSH routes, ClickHouse and PostgreSQL exited 0 for each day. P/C/G below denotes Profile docker lifecycle and log marker counts, Uptrace ClickHouse project 1 stored deltas and coverage, and Uptrace PostgreSQL bounded rule events. Release was `0.0.167-profile.2` throughout. NR means NOT RETURNED. Counts describe observed data.

| Date UTC | Source, query, release | Coverage and gaps | Eligible GETs and disclosures | Grant attempts and qualifying transitions | Rules and visible failures | Finding |
|---|---|---|---|---|---|---|
| 2026-12-19 | P/C/G · 0.0.167-profile.2 | 28 × 2880, gaps 0, repeats 0 | 1 paid of 143 unverified, all compliant, violations NR | 1 / 1 | #13–16 each 0 events, export warnings 1 | Export failure, continuity interrupted |
| 2026-12-20 | P/C/G · 0.0.167-profile.2 | 28 × 2880, gaps 0, repeats 28 | 1 paid of 206 unverified, all compliant, violations NR | 0 / 0 | #13–16 each 0 events, export warnings 0 | Repeated rows, no repeated positive deltas |
| 2026-12-21 | P/C/G · 0.0.167-profile.2 | 28 × 2880, gaps 0, repeats 0 | 4 paid of 337 unverified, all compliant, violations NR | 0 / 0 | #13–16 each 0 events, export warnings 0 | Eligible GETs observed, no grant |
| 2026-12-22 | P/C/G · 0.0.167-profile.2 | 28 × 2880, gaps 0, repeats 0 | 0 paid of 243 unverified, all compliant, violations NR | 0 / 0 | #13–16 each 0 events, export warnings 0 | No observed eligible GET or grant |
| 2026-12-23 | P/C/G · 0.0.167-profile.2 | 28 × 2880, gaps 0, repeats 28 | 2 paid of 236 unverified, all compliant, violations NR | 1 / 1 | #13–16 each 0 events, export warnings 0 | Repeated rows, no repeated positive deltas |

### Daily evidence

- Every day had one instance by cardinality and 28 distinct populated keys with release and instance labels present. Series counts were responses 9, projections 10, complete requests 1, grant attempts 1, reconcile callers 3, reconcile entries 2 and one per gauge. Each had 2,880 distinct 30-second buckets from 00:00:00 to 23:59:30, 80,640 series-buckets per day. No leading, internal, trailing or boundary gaps, off-grid times, invalid deltas or duplicate positive rows. DB pool waiting stayed 0 and login creation enabled 1, both finite throughout.
- On 20 and 23 December each series had one bucket with multiple rows, 28 affected series-buckets per day. No bucket had more than one positive row. The summaries cannot establish a common timestamp, cause or absence of resets. Stored sums retained as observed.
- Each day all four route/verification groups matched finished profile responses to projections across 11,520 group-buckets. Zero unequal or one-sided pairs and zero absolute delta difference. Below, each GET/login cell is matched total / paid eligibility. Remaining eligibility was none. Ownership, both, unknown eligibility and violating/unknown verdicts were NR. All projections were compliant with empty lookup. Unverified paid keys and entitlements were absent. Verified paid keys were present and entitlements empty. Origin was queried except for the listed created_empty logins. Other lookup/origin classes NR.
- Other gives finish/other with unknown verification for GET / login. Abort gives outcome unknown for verified GET / unverified login / verified login. Other response combinations NR. These counts are outside the matched totals.

| December UTC | GET unverified | GET verified | Login unverified | Login verified | created_empty login unverified / verified | Other | Abort |
|---|---|---|---|---|---|---|---|
| 19 | 143/1 | 5871/47 | 146/1 | 5853/45 | 0/328 | 0/2 |
| 20 | 206/1 | 5705/55 | 209/1 | 5726/54 | 0/280 | 0/1 |
| 21 | 337/4 | 6814/83 | 341/4 | 6869/87 | 0/270 | 2/1 |
| 22 | 243/0 | 7086/75 | 246/0 | 7127/75 | 0/266 | 0/1 |
| 23 | 236/2 | 7183/106 | 237/2 | 7209/107 | 1/242 | 0/3 |

Only `complete / citizenship / fresh / unpaid / paid_citizen / committed` returned for grant attempts. No observed inconsistent committed flags. Reconcile grants, replays, already-paid, other or unknown products, uncertain classifications and failures NR. Complete requests returned only finish/granted. Reconcile callers and entries are separate counts, including caller state none. Their totals cannot distinguish empty batches.

| December UTC | Complete finish/granted | Reconcile callers verified / unverified / none | Entries held / held_no_caller |
|---|---:|---|---|
| 19 | 0/0/3 | 1 | 36/1/0 |
| 20 | 0/0/0 | 0 | 45/1/0 |
| 21 | 0/1/1 | 0 | 35/1/0 |
| 22 | 1/0/1 | 0 | 31/0/0 |
| 23 | 0/0/5 | 1 | 63/1/1 |

Each day #13–16 and other matching Profile rules returned zero bounded events and zero distinct alerts with events. Individual firing/recovery remains UNPROVEN. Channel state unavailable in these summaries. The current single container was running, started before each window, lifetime restarts 0, driver json-file. Each day had zero available lifecycle events, disabled, success and startup-failure markers. No matching export/ingest/loss metric names returned. Event and log retention unknown. Warnings are rate-limited and success is not routinely logged. Continuous stored buckets cannot rule out silent losses or establish every process boundary. Browser receipt, billing, payment UI, post-COMMIT loss and lasting privacy remain outside this evidence.

24–25 December readings remain pending. Final assessment no earlier than 26 December 00:00 UTC (03:00 MSK).

## 2026-12-24 МСК — промежуточная сверка 19–23 декабря UTC · 0527 In progress

Независимо пересчитаны пять полных суток по таблицам P/C/G выше (Profile, Uptrace ClickHouse и PostgreSQL), без повторного учёта части 19-го. Сверка с [0523 §5.2–5.4](../../done/0523-verify-profile-privacy-and-new-citizenship-grants-through-deployed-server-metrics/monitoring-proposal.md#52-начало-и-непрерывность) и [0497](../0497-verify-0496-live-entitlements-migration-applied-and-ownership-stays-private-after-the-b4-deploy/brief.md). NR означает отсутствие серии, измеренный ноль указан отдельно.

- **Серверная отправка.** 67 787 завершённых ответов profile и столько же проекций, все compliant. В 57 600 групповых интервалах расхождений 0. GET без/с проверкой 1 165/32 659, login 1 179/32 784. Отдельно finish/other GET/login 2/8, abort проверенный GET/непроверенный login/проверенный login 1/1/10. Обрыв login 15 декабря остаётся неопределённым вне окна.
- **Приватность.** Из 1 165 непроверенных GET 8 с paid (1+1+4+0+2), 1 157 none. Все 8 compliant, запрещённых раскрытий не наблюдалось. У всех 2 344 непроверенных проекций платные поля и права отсутствовали. Отдельно login с paid 8. Ownership, both, unknown eligibility, violating/unknown verdict и failed/unwired lookup — NR. Положительный случай владения UNPROVEN, требуется решение Марка.
- **Гражданство.** 2 из 2 наблюдаемых попыток подходящие, 19 и 23 декабря, complete, fresh, unpaid → paid_citizen, COMMIT подтверждён. Несогласованных флагов не наблюдалось. До порога 3 не хватает одного перехода. Reconcile grants, повторы, ранее платившие, ошибки и неопределённые COMMIT — NR. Отдельно 2 complete finish/granted, 210/4/1 вызовов reconcile (verified/unverified/none), 222/1 записей held/held_no_caller.
- **Сбор.** 0.0.167-profile.2, по одному экземпляру в сутки, 28 × 2 880 × 5 = 403 200 интервалов рядов, пропусков 0. Повторы в 56 интервалах 20 и 23 декабря без повторных положительных дельт. Причина, сбросы и границы запусков не установлены. Одно предупреждение экспорта 19 декабря прервало зачёт по §5.2. Объём потерь и полнота журналов неизвестны. §5.1 UNPROVEN. По #13–16 событий 0, срабатывание и восстановление каждого по §2 UNPROVEN. Доставка общего канала по §4 подтверждена отдельно, текущее состояние канала недоступно.

Исходное окно 19–25 декабря UTC действует. Открыты сутки 24–25, итог с 26 декабря 03:00 МСК, Technical Verify и независимое ревью. Для нового зачёта нужны повторная готовность и отдельно разрешённая полная неделя. Итогового PASS нет. 0497 Blocked, два PASS со слов владельца сохранены, пункты 3/4 NOT RUN. 0528 ждёт итога и выпуска. Метрики не подтверждают получение браузером, биллинг, платёжный UI, отсутствие потерь после COMMIT и постоянную приватность.
