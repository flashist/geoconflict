# Task 0523 — Profile privacy and citizenship grant evidence

## 2026-12-18 — 🔄 In progress · Sprint 10 P4

- Owner, live chat, 2026-12-18, relayed by lead — «Давай работать по 0523». Evidence work started. No qualifying window established, no PASS or waiver. Only 0497 waits on this task.
- Owner, live Codex fkit-lead chat, 2026-12-14 10:35:40 UTC — "I give you my permission" in response to a read-only check of existing Uptrace profile dashboard aggregates for 0523 only. Historical readings below were verified by lead on 14 December and relayed for this entry. The permission did not approve retrospective acceptance, configuration or a delivery drill.
- Local records only on 18 December. No live reads, traffic, changes to monitoring or external sends. No raw data retained.

### Release and readiness · UTC

- [0525 release evidence](../../done/0525-deploy-new-version-to-game-server-and-profile-servers/brief.md) records profile `0.0.167-profile.2` including 0522 on 5 December. Local release tag matches the revision recorded there. Release completion bracket 16:01:12–16:04:30, exact cutover unknown. Independent service health and readiness returned HTTP 200 at 16:15:17. These checks establish service availability only.
- Earliest supplied evidence of privacy metric arrival for this release is within 5 December 16:10–end of UTC day, averaging **9.3/min**. Exact first point and first arrival of each instrument unknown. The interval start is a query bound. No count derived from the rate.
- Release-filtered data was observed retrospectively. No local evidence establishes healthy collection before 6 December 00:00 or complete coverage thereafter. The two control gauges (DB pool waiting and login/create enabled) had no visible gaps at **two-hour** resolution in the candidate week. Short gaps, resets, instance or version changes, recorder/export losses and missing series remain unresolved. A crash after COMMIT may lose a grant observation.
- First qualifying day starts at the first UTC midnight **after** confirmed arrival, attribution and healthy collection. Record the timestamps and sources, release splits, collection gaps and any affected intervals. No qualifying start/end or extension claimed. Missing series, outage, incomplete days or no traffic cannot establish PASS.

### Lead reading on 2026-12-14 · candidate only

Existing Uptrace `profile · overview` / Metrics explorer, `geoconflict-profile`, `0.0.167-profile.2`. **[2026-12-06 00:00, 2026-12-13 00:00) UTC**. Seven calendar days, readiness unproven. Totals as reported, daily reconciliation pending.

| Question | Observed in the candidate interval | Still open |
|---|---|---|
| Server emission | 8 eligible finished unverified profile GETs with stored paid facts | Full response and abort counts, other outcomes and separate login counts. Server finish cannot establish browser receipt. |
| Privacy | All 8 classified compliant. No disclosure observed. Disclosure series **NOT RETURNED**. | No measured zero for the whole interval. Full eligibility, lookup and verdict splits missing. Positive durable-item ownership unproven. |
| Committed grants | 5 fresh acknowledged committed citizenship transitions from unpaid to paid citizen. Above the sample target of 3 within the candidate interval. | All attempts, source splits, already-paid, replay, failure, uncertain and inconsistent outcomes unresolved. No inference about billing or payment UI. |
| Collection and alerting | Two coarse controls as above | Export completeness, relevant monitor coverage and delivery unproven. |

**NOT RETURNED** means a requested series was absent. **Unknown** below means no exact daily result was supplied. Neither means 0. A returned label `unknown` is itself a counted classification. Record 0 only with explicit evidence for that scope. Never distribute week totals over dates.

| UTC day in 2026, midnight to next midnight | Responses / GET | Login | Grant attempts and outcomes | Collection gaps |
|---|---|---|---|---|
| Dec 06 | Unknown | Unknown | Unknown | Unknown |
| Dec 07 | Unknown | Unknown | Unknown | Unknown |
| Dec 08 | Unknown | Unknown | Unknown | Unknown |
| Dec 09 | Unknown | Unknown | Unknown | Unknown |
| Dec 10 | Unknown | Unknown | Unknown | Unknown |
| Dec 11 | Unknown | Unknown | Unknown | Unknown |
| Dec 12 | Unknown | Unknown | Unknown | Unknown |

### Daily counting rules

Source — [0522 plan §§3–7](../../done/0522-measure-profile-privacy-and-committed-purchase-grants-on-the-profile-server/plan.md), [handoff](../../done/0522-measure-profile-privacy-and-committed-purchase-grants-on-the-profile-server/worklog.md) and tagged `src/profile-server/{ProfileObservation,Telemetry,PaymentsRepository}.ts`.

- For each UTC day [00:00, next 00:00), record read date, source, service, release and coverage. Filter `service.name=geoconflict-profile`, group separately by deployed `service.version`. Use reset-aware interval increments per series and instance, then sum across instances. Verify boundary samples, resets and available total/delta semantics before using exact counts. Never sum rates or cumulative snapshots. Keep missing buckets explicit. Save aggregates daily.
- Instrument names below use Uptrace's `geoconflict_profile_` prefix. For the original names use `geoconflict.profile.` with suffixes `responses`, `projections`, `payments.grant_attempts`, `payments.complete.requests`, `payments.reconcile.entries` and `payments.reconcile.caller`.

#### Server output and privacy

- `responses` counts one terminal event per targeted request. Split by route (get/login), verification (verified/unverified/unknown), transport (finish/abort) and outcome (profile/other/unknown). `projections` classifies the serialized HTTP 200 profile candidate. Reconcile against profile responses in matching groups. Never add these counters. Aborts may involve partial sends. Record separately from finished emissions.
- GET denominator = `projections` with route `get`, transport `finish`, verification `unverified` and eligibility `paid`, `ownership` or `both`, each counted once. Same separate table for `login`, excluded from GET. Show eligible total and compliant, violating and unknown verdicts per eligibility group. Keep `none` and `unknown` eligibility outside that denominator and visible. Check **all** unverified projections for violations, including outside the eligible sample and aborted attempts.
- Paid evidence means a stored true paid flag or a stored purchase timestamp, even with unresolved ownership. Positive ownership requires a successful nonempty lookup (`ownership` or `both`). Report lookup states empty/nonempty/failed/unwired/invalid/unknown by origin queried/created_empty/not_attempted. Empty or unavailable cannot demonstrate positive ownership.
- For unverified output, presence of either paid key (even false/null) or any entitlements key (even empty) violates the contract. Retain `paid_keys` and `entitlements` classifications only. Absent forbidden keys with known lookup and valid classification are compliant. Unresolved classification or lookup without an observed violation stays unknown.

#### Grants and separate route counts

- `payments_grant_attempts` counts one terminal repository invocation including early failures. Keep all attempts and the citizenship subset, cross-tabulated by source (complete/reconcile/other), product kind (citizenship/other/unknown), receipt (fresh/replay/unknown), paid_before (unpaid/paid/unknown), flags_after (paid_citizen/inconsistent/unknown) and transaction (committed/precommit_failure/commit_unknown).
- Eligible fresh attempts are citizenship, source complete or reconcile, fresh receipt and known unpaid before. Count a new transition only with **both** paid and citizen flags true and acknowledged COMMIT. Report fresh already-paid outcomes, replays, unknown-before, precommit failures, uncertain commits and committed inconsistencies separately. A lost acknowledgement stays uncertain. These cuts can overlap, so never add them as independent attempts.
- Separately tally `payments_complete_requests` by transport/outcome, `payments_reconcile_entries` by signed entry outcome and `payments_reconcile_caller` by caller state per signature-verified request, including empty batches. Never add routes to repository attempts or use route/client completion as a grant.

### Delivery evidence and remaining gates

- The [delivery runbook](../../../knowledge-base/alert-delivery-runbook.md) documents a DB pool saturation rule and an operator-confirmed real alert and recovery in the Telegram Alerts topic (17 September). The reusable check uses a temporary monitor, controlled traffic, natural recovery and human receipt of both messages. This is historical method evidence only. No specific approval to run it for 0523 or proof of rules for forbidden disclosure, inconsistent grants or collection loss found. Any drill, sends or configuration require separate authorization.
- A successful relay probe or enabled channel cannot prove attachment or receipt. Silence from “Test channel” is inconclusive. Digest and player feedback use different paths. The [9 November incident](../../../knowledge-base/reports/2026-11-09-profile-daily-checks-incident.md) documents a delivery failure despite healthy checks. Obtain dated rule coverage, destination, approved method and actual delivery evidence for this check.
- **Retention risk** — [0259 §E5](../../../knowledge-base/reports/2026-09-14-0259-uptrace-retention-findings.md) observed today plus 13 preceding UTC days for metrics in September. If unchanged, 5 December is at risk from 19 December 00:00 UTC and 6 December from 20 December 00:00 UTC. Current retention and availability unknown. Prioritize earliest aggregate evidence in any separately authorized follow-up.
- Validate daily totals and collection before considering the historical interval. Retrospective use without demonstrated prior readiness requires an explicit owner ruling. Otherwise establish readiness and observe seven full UTC days. Thin evidence allows one further seven-full-day window, then explicit owner disposition if still thin. No automatic waiver.
- Require actual eligible GET exposure, zero observed forbidden disclosures and at least three qualifying grants in the accepted window. Three is an operational sample target only. Immediately investigate any forbidden exposure or acknowledged committed citizenship grant with inconsistent flags. Missing positive durable-item exposure requires explicit owner disposition. No inference of permanent privacy.
- Technical Verify and independent review pending. 0497 stays 🚧 Blocked on 0523. Its migration and confirmed GET remain owner-reported PASS only. Original manual checks 3/4 remain **NOT RUN**.

## 2026-12-18 — Follow-up · 🔄 In progress

The earlier “Local records only” entry describes the initial phase. The delegated checks below followed it. This entry records their reports and a local documentation check. **Collection health and export completeness remain UNPROVEN.** Readiness before 6 December 00:00 UTC is unproven. The candidate week does not count. 0497 stays 🚧 Blocked — waiting on 0523.

### Coder · exporter warnings only

Owner approval for coder, live Codex `fkit_ask_owner`, 2026-12-18 **by** 09:27:55 UTC, relayed verbatim:

> «Разрешить проверку отправки метрик профиля за 5–12 декабря 2026 UTC для 0523?»
>
> «Да — только чтение служебных записей об отправке метрик профиля, без данных игроков и изменений».

Coder confirmed the production container image matched `0.0.167-profile.2` and filtered available logs on the server for exporter warnings only.

| Period UTC | Coder, 18 December | Earlier Uptrace evidence, 14 December |
|---|---|---|
| 5 December | No matching warnings found | Arrival observed within 16:10–24:00. Exact first arrival unknown. |
| 6–12 December | No matching warnings found | No visible gaps in DB pool waiting or login/create enabled at two-hour resolution. |

The exporter runs every 15 seconds, logs at most one failure warning per 10 minutes and does not log successes. Log retention and completeness are unknown. No matching warnings cannot establish zero errors, delivery or failure counts, or the duration of any gaps. Local release source check — `src/profile-server/Telemetry.ts:56–59,755–784` and `src/profile-server/Server.ts:76–88`.

### Producer · dashboard access and lead clarification

On 18 December the delegated producer could not reconnect through either the Chrome extension or the browser host. **No new dashboard readings.** The following details clarify the lead’s 14 December read under the owner’s live Codex fkit-lead chat reply “I give you my permission” at 10:35:40 UTC that day, limited to existing Uptrace profile dashboard aggregates for 0523.

For `geoconflict-profile` / `0.0.167-profile.2`, **[2026-12-06 00:00, 2026-12-13 00:00) UTC**, the lead summed counter deltas directly by label. These are the same observations recorded above.

- Grants by source / product kind / receipt / paid_before / flags_after / transaction returned only `complete / citizenship / fresh / unpaid / paid_citizen / committed`. Five two-hour buckets with one event each = **5**.
- Unverified projections by route / transport / eligibility / verdict returned `get / finish / paid / compliant`, `get / finish / none / compliant`, `login / finish / paid / compliant` and `login / finish / none / compliant`. The paid compliant finished GET drilldown showed one two-hour bucket with two events and six with one each = **8**.
- Violating or unknown verdicts and eligibility `ownership` or `both` were **NOT RETURNED** in this query. Missing series and buckets remain unknown. No exact UTC daily counts or other denominators established.
- The earlier inventory of one profile DB pool monitor and nine generic error monitors proves neither coverage of the required conditions nor alert delivery.

### Browser-free access · local records only

The [0522 handoff](../../done/0522-measure-profile-privacy-and-committed-purchase-grants-on-the-profile-server/plan.md) describes the existing dashboard and Metrics explorer. [0392](../../done/0392-read-the-post-0391-login-numbers-before-the-0340-deploy/worklog.md) and [0402](../../done/0402-re-read-the-post-0340-login-verification-numbers-in-a-few-days/worklog.md) document read-only ClickHouse sums of Uptrace counter deltas for other profile metrics via authenticated server access. That separate backend method falls outside both approvals. No supported browser-free dashboard read meeting the stated access limits was found. The [0523 brief](brief.md) also allows owner-reported aggregates. No live route was used for this documentation check.

## 2026-12-18 — Coder aggregate evidence · 5–12 December UTC

**6–12 December cannot count.** On 10 December both controls missed 18 minutes and four event counters missed 19 minutes across the same break. The earlier two-hour view and warning search did not resolve this gap. No qualifying week or thin-evidence extension established. **0523 🔄 In progress** · **0497 🚧 Blocked — waiting on 0523**.

### Authority, scope and counting

Owner, live Codex `fkit_ask_owner`, 2026-12-18, received by **09:34:10 UTC**, relayed verbatim for the separate aggregate read:

> Разрешаю только чтение агрегатов метрик профиля в ClickHouse Uptrace за 5–12 декабря 2026 UTC, без данных игроков и изменений

Coder reports bounded read-only aggregate queries (`readonly=1`) on 18 December 09:37–09:40 UTC, Uptrace ClickHouse, `geoconflict-profile`, **[2026-12-05 00:00, 2026-12-13 00:00) UTC**. No player data or changes. Producer checked the supplied daily arithmetic and [brief](brief.md) scope offline. All storage, release-source and fine-grained checks below are coder reports. This approval covers neither later data nor alert checks, changes or retrospective acceptance.

- Per the daily counting rules above and the 0373/0392/0402 method, coder matched `datapoints` to `timeseries` by fixed classifications and release, summed stored interval increments (`sum`) per series and instance, then combined instances. Coder checked the release B telemetry, projection and payment definitions. One increment per event, acknowledged grant after successful COMMIT.
- Coder found unambiguous classifications and nonnegative integer increments. Some intervals had multiple rows, none had two positive increments for the same series in one interval. UTC boundaries checked. Observations support interval deltas. No second differencing. Missing exports, restart losses and post-COMMIT losses cannot be reconstructed.
- **NR = NOT RETURNED** for that classification. **0** means a returned series summed to zero over its available intervals. A returned label `unknown` is a classification. Derived totals sum returned increments only, including when a component is NR. No missing series or interval filled with zero. Exact stored counts only. Actual server totals unknown.

### Arrival and collection

A = `0.0.165-profile.1`, B = `0.0.167-profile.2`. On 5 December A spans stored labels 00:00:00–16:03:00, B begins 16:03:30 and runs through 12 December 23:59:30 with the gap below. These are bucket labels. Exact collector receipt and cutover times remain unknown.

| First stored B labels on 5 December UTC | Instruments |
|---|---|
| 16:03:30 | DB pool waiting and login/create enabled |
| 16:04:00 | Responses and projections |
| 16:12:30 | Reconcile caller and entries |
| 21:58:30 | Grant attempts and complete requests |

Each of the six event counters had a positive increment in its first stored interval. The exporter runs every 15 seconds. Stored resolution is 30 seconds. Each control gauge separately had the following coverage.

| Dec UTC | Release | Buckets per control / expected | Missing per control |
|---|---|---:|---:|
| 05 | A | 1927/1927 | 0 |
| 05 | B | 953/953 | 0 |
| 06 | B | 2880/2880 | 0 |
| 07 | B | 2880/2880 | 0 |
| 08 | B | 2880/2880 | 0 |
| 09 | B | 2880/2880 | 0 |
| 10 | B | 2844/2880 | 36 |
| 11 | B | 2880/2880 | 0 |
| 12 | B | 2880/2880 | 0 |
| 06–12 | B | 20124/20160 | 36 |

Both controls have 00:00:00 and 23:59:30 labels each day on 6–12 December. Observed midnight transitions are continuous. Missing durations below count only absent buckets between the two observed labels. The intervals overlap.

| 10 December UTC | Last before | First after | Missing labels, inclusive | Missing duration |
|---|---|---|---|---:|
| Both controls, responses, reconcile caller | 04:38:00 | 04:56:30 | 04:38:30–04:56:00 | 36 × 30 s = 18 min |
| Projections, grant attempts, complete requests, reconcile entries | 04:38:00 | 04:57:30 | 04:38:30–04:57:00 | 38 × 30 s = 19 min |

The B instance changed later, between 06:14:00 and 06:14:30, with continuous control labels at the change. New grant and complete series first appeared at 13:18:30. Absence beforehand on the new instance proves neither lost exports nor zero traffic. Each unverified paid series (GET and login) returned 711 zero-increment buckets on 10 December through 06:14:00, then next appeared on 11 December at 05:12:30. The paid zeros below cover only those returned buckets.

### Daily responses · B

All remaining daily tables use December 2026 UTC days [00:00, next 00:00) for B. **05 is partial and excluded from every 06–12 total.** For A on 05 only, reconcile entries returned `held` 33 and `held_elsewhere_verified` 0, reconcile callers verified 33 and unverified 0. Responses, projections, grant attempts and complete requests were NR for A.

U = unverified, V = verified. First four columns count `finish/profile`. All finishes include `other`. All responses include aborts.

| Dec | GET U | GET V | Login U | Login V | Profile finishes | All finishes | Aborts | All responses |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 05 | 64 | 2157 | 65 | 2155 | 4441 | 4442 | 1 | 4443 |
| 06 | 194 | 5853 | 197 | 5854 | 12098 | 12099 | 1 | 12100 |
| 07 | 361 | 7536 | 364 | 7556 | 15817 | 15818 | 2 | 15820 |
| 08 | 271 | 7325 | 274 | 7341 | 15211 | 15212 | 2 | 15214 |
| 09 | 263 | 7512 | 269 | 7551 | 15595 | 15595 | 1 | 15596 |
| 10 | 234 | 7182 | 236 | 7187 | 14839 | 14839 | 7 | 14846 |
| 11 | 278 | 7627 | 281 | 7640 | 15826 | 15826 | 2 | 15828 |
| 12 | 124 | 6090 | 129 | 6103 | 12446 | 12450 | 1 | 12451 |
| 06–12 | 1725 | 49125 | 1750 | 49232 | 101832 | 101839 | 16 | 101855 |

| Dec | GET abort | Login abort | GET other | Login other |
|---|---:|---:|---:|---:|
| 05 | 1 | NR | NR | 1 |
| 06 | 0 | 1 | NR | 1 |
| 07 | 0 | 2 | NR | 1 |
| 08 | 0 | 2 | NR | 1 |
| 09 | 0 | 1 | NR | 0 |
| 10 | 7 | 0 | NR | 0 |
| 11 | 0 | 2 | NR | NR |
| 12 | 0 | 1 | 2 | 2 |
| 06–12 | 7 | 9 | 2 | 5 |

All returned aborts had verified callers and unknown outcome. All returned `other` outcomes were finishes with unknown verification. Other response combinations NR each day. Week check — 101832 profile + 7 other = 101839 finishes, plus 16 aborts = 101855 responses.

### Daily projections and privacy · B

**Unverified.** All returned projections were `finish/compliant`, `paid_keys=absent`, `entitlements=absent`, lookup empty. Each paid column is both the observed eligible denominator and its compliant count. All `none` counts are compliant but outside eligibility. Origin queried unless marked created_empty.

| Dec | GET paid | GET none | GET all U | Login paid | Login none queried | Login none created_empty | Login all U |
|---|---:|---:|---:|---:|---:|---:|---:|
| 05 | 1 | 63 | 64 | 1 | 64 | NR | 65 |
| 06 | 4 | 190 | 194 | 4 | 193 | NR | 197 |
| 07 | 2 | 359 | 361 | 2 | 362 | NR | 364 |
| 08 | 1 | 270 | 271 | 1 | 273 | NR | 274 |
| 09 | 0 | 263 | 263 | 0 | 269 | NR | 269 |
| 10 | 0 | 234 | 234 | 0 | 236 | NR | 236 |
| 11 | 1 | 277 | 278 | 1 | 279 | 1 | 281 |
| 12 | 0 | 124 | 124 | 0 | 129 | 0 | 129 |
| 06–12 | 8 | 1717 | 1725 | 8 | 1741 | 1 | 1750 |

- GET — 8 eligible paid among 1725 unverified finishes, **8/8 compliant**. Login separately — 8 among 1750, **8/8 compliant**. No login included in GET. No forbidden disclosure observed in returned data.
- Both routes every day — eligibility `ownership`, `both`, `unknown` NR, including their verdict splits. Violating and unknown verdicts NR across all unverified groups, including paid and none. Abort projections NR. Missing groups cannot establish a measured zero or prove positive durable-item ownership.

**Verified and lookup totals.** All verified projections returned `finish/compliant`, `paid_keys=present`, `entitlements=empty`, lookup empty. Last two columns combine verified and unverified projections across both routes, by lookup origin.

| Dec | GET none | GET paid | Login none queried | Login none created_empty | Login paid | All empty queried | All empty created_empty |
|---|---:|---:|---:|---:|---:|---:|---:|
| 05 | 2128 | 29 | 1979 | 150 | 26 | 4291 | 150 |
| 06 | 5782 | 71 | 5521 | 262 | 71 | 11836 | 262 |
| 07 | 7482 | 54 | 7202 | 300 | 54 | 15517 | 300 |
| 08 | 7244 | 81 | 6980 | 281 | 80 | 14930 | 281 |
| 09 | 7434 | 78 | 7222 | 251 | 78 | 15344 | 251 |
| 10 | 7106 | 76 | 6871 | 243 | 73 | 14596 | 243 |
| 11 | 7534 | 93 | 7257 | 291 | 92 | 15534 | 292 |
| 12 | 6042 | 48 | 5764 | 292 | 47 | 12154 | 292 |
| 06–12 | 48624 | 501 | 46817 | 1920 | 495 | 99911 | 1921 |

Lookup `nonempty`, `failed`, `unwired`, `invalid`, `unknown` and origin `not_attempted` NR each day. Daily route and verification subtotals reconcile to profile finishes. Week check — 99911 queried + 1921 created_empty = 101832 projections = 101832 profile finishes. Coder reports 0 mismatches by instance, 30-second bucket, route and verification. Agreement cannot detect losses shared by both counters.

### Daily citizenship and payment routes · B

Only returned grant attempt combination — `complete / citizenship / fresh / unpaid / paid_citizen / committed`. All attempts were citizenship attempts. Eligible and new committed are overlapping subsets. Complete requests are a separate route count.

| Dec | All attempts | Eligible | New committed | Complete finish/granted |
|---|---:|---:|---:|---:|
| 05 | 2 | 2 | 2 | 2 |
| 06 | 0 | 0 | 0 | 0 |
| 07 | 0 | 0 | 0 | 0 |
| 08 | 1 | 1 | 1 | 1 |
| 09 | 0 | 0 | 0 | 0 |
| 10 | 2 | 2 | 2 | 2 |
| 11 | 1 | 1 | 1 | 1 |
| 12 | 1 | 1 | 1 | 1 |
| 06–12 | 5 | 5 | 5 | 5 |

Every day NR for grant sources `reconcile` and `other`, product `other` and `unknown`, receipt `replay` and `unknown`, prior `paid` and `unknown`, flags `inconsistent` (including committed inconsistencies) and `unknown`, transactions `precommit_failure` and `commit_unknown`. Other complete outcomes including aborts and errors NR.

| Dec | Entries held | Held elsewhere verified | All entries | Caller verified | Caller unverified | All signed requests |
|---|---:|---:|---:|---:|---:|---:|
| 05 | 25 | NR | 25 | 25 | NR | 25 |
| 06 | 70 | NR | 70 | 69 | 1 | 70 |
| 07 | 22 | NR | 22 | 21 | 1 | 22 |
| 08 | 34 | 25 | 59 | 59 | 0 | 59 |
| 09 | 50 | 0 | 50 | 50 | 0 | 50 |
| 10 | 31 | 0 | 31 | 31 | 10 | 41 |
| 11 | 66 | NR | 66 | 65 | 1 | 66 |
| 12 | 24 | NR | 24 | 24 | 0 | 24 |
| 06–12 | 297 | 25 | 322 | 319 | 13 | 332 |

Other entry outcomes including granted, failed, skips and races, and other caller states NR each day. Entries count processed items. Caller counts signature-verified requests including empty batches, split by caller verification. The difference between 322 entries and 332 requests cannot establish the number of empty batches.

### Decision and missing evidence

- **Server emission and privacy.** Stored finishes confirm server output. The detailed read corroborates the earlier UI counts of 8 eligible GETs and 5 grants from the same telemetry. No proof of browser receipt, permanent privacy, billing or payment-dialog behavior. Positive ownership remains unproven and needs explicit owner disposition if absent.
- **Grants.** Five fresh acknowledged transitions exceed the sample target of three in the incomplete interval only. No carryover of the week total. Investigate any observed forbidden disclosure or committed inconsistency immediately.
- **Collection and readiness.** The earliest possible subsequent continuous historical candidate is **[2026-12-11 00:00, 2026-12-18 00:00) UTC** (11–17 December), only if release attribution, arrival, restored healthy collection and monitoring readiness can be established before that first midnight and all seven days verified. Only 11–12 overlap this read (1 eligible GET, 1 eligible login and 2 new grants). **13–17 December outside scope.** No stitching around 10 December. Recheck daily denominators, release changes, gaps, exposures and grant criteria for the candidate itself.
- **No automatic retrospective acceptance.** Relevant alert rules, approved delivery-check method, destination and actual delivery before the window remain unverified. Historical use with unresolved readiness needs an explicit owner ruling. Otherwise start at the first UTC midnight after readiness is established. The incomplete week does not consume the one additional seven-day window for thin evidence. If still thin after that extension, explicit owner disposition required.
- Technical Verify and independent review remain pending. No closure or waiver. Preserve 0497’s two owner-reported PASS results and original manual checks 3/4 **NOT RUN**.

## 2026-12-18 — Profile aggregates for 13–17 December and candidate week of 11–17 December UTC

**Candidate only.** Release `0.0.167-profile.2` (B), **[2026-12-11 00:00, 2026-12-18 00:00) UTC**. Two qualifying grants against a target of three. Eligible unverified GET **10/10 compliant**, login separately **10/10 compliant**. **One unverified login abort on 15 December with unknown partial emission.** Monitoring readiness unknown. No accepted window, extension, PASS or waiver.

### Authority and evidence boundary

Owner, live Codex `fkit_ask_owner`, 2026-12-18 **by 09:46:13 UTC**, relayed verbatim.

> Что разрешаешь проверить для 0523 только на чтение, без данных игроков?
>
> Агрегаты метрик профиля ClickHouse Uptrace за 13–17 декабря UTC и существующие правила и статусы доставки профильных оповещений за 5–18 декабря 2026 UTC, без отправок и изменений

- Supplied Uptrace ClickHouse profile aggregate report, read 18 December 09:48–09:49 UTC, limited to **[2026-12-13 00:00, 2026-12-18 00:00) UTC**, `readonly=1`. Alert review separate and pending. No player data, raw messages, unrelated data, sends or live changes. This entry uses the supplied report and local records only. No new live access.
- Each date is a UTC day from midnight to the next midnight. The **11–17** row in each table adds only the recorded **11–12** daily rows above to **13–17**. The incomplete 6–12 week cannot count. No inclusion of 10 December or reuse of overlapping week totals.
- **NR = NOT RETURNED** for that classification. **0** is an observed zero sum for returned intervals. Totals use only returned increments. Missing coverage stays unknown. A returned `unknown` label counts as such. All daily counts and sums describe stored metrics only.

### Collection and method

| Dec | DB pool waiting buckets | Login/create enabled buckets | Missing per control |
|---|---:|---:|---:|
| 13 | 2880/2880 | 2880/2880 | 0 |
| 14 | 2880/2880 | 2880/2880 | 0 |
| 15 | 2880/2880 | 2880/2880 | 0 |
| 16 | 2880/2880 | 2880/2880 | 0 |
| 17 | 2880/2880 | 2880/2880 | 0 |
| 13–17 | 14400/14400 | 14400/14400 | 0 |
| 11–17 | 20160/20160 | 20160/20160 | 0 |

- **13–17 report.** One instance, other releases NR. All six counter instruments and both gauges had every 30-second label from 00:00:00 through 23:59:30 each day, including four uninterrupted midnight transitions. Waiting was 0 and creation enabled was 1 throughout the stored controls. Instrument coverage does not imply every classification existed from the start.
- First labels for reconcile caller `none` and entry `held_no_caller` on 14 December at 09:01:30, and unverified login `abort/unknown` on 15 December at 10:34:30. Each was NR before that label and continuous afterwards through 17 December.
- Same stored-delta method as above. The report found no invalid, negative or fractional increments. Across 14, 15 and 17 December, 77 counter series intervals had multiple rows, none with two positive increments. Zeros followed positive increments. No second differencing. The classifications account for 26 counter series (9 responses, 10 projections, 1 grant, 1 complete, 2 entry and 3 caller) and 2 controls.
- **11–17 reconstruction.** Both reads attribute the observations to B. Each control has 5760 + 14400 labels. The last 12 December and first 13 December labels are adjacent at 30-second resolution. No release change or control gap evident. The separate reports do not independently establish the same instance across the join or every series' continuity on 11–12. Stored labels cannot exclude a reset, a missed 15-second export, shared counter loss or loss after COMMIT. Exact server totals remain unknown.

### Responses · B

U = unverified, V = verified. First four counts are `finish/profile`.

| Dec | GET U | GET V | Login U | Login V | Profile finishes | All finishes | Aborts | All responses |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 13 | 120 | 5592 | 125 | 5602 | 11439 | 11442 | 1 | 11443 |
| 14 | 366 | 6872 | 373 | 6908 | 14519 | 14523 | 2 | 14525 |
| 15 | 287 | 7081 | 288 | 7129 | 14785 | 14787 | 1 | 14788 |
| 16 | 250 | 7533 | 255 | 7576 | 15614 | 15618 | 1 | 15619 |
| 17 | 302 | 7385 | 305 | 7394 | 15386 | 15386 | 0 | 15386 |
| 13–17 | 1325 | 34463 | 1346 | 34609 | 71743 | 71756 | 5 | 71761 |
| 11–17 | 1727 | 48180 | 1756 | 48352 | 100015 | 100032 | 8 | 100040 |

| Dec | GET abort V | Login abort V | Login abort U | GET other | Login other |
| --- | ---: | ---: | ---: | ---: | ---: |
| 13 | 0 | 1 | NR | 1 | 2 |
| 14 | 0 | 2 | NR | 2 | 2 |
| 15 | 0 | 0 | 1 | 2 | 0 |
| 16 | 0 | 1 | 0 | 0 | 4 |
| 17 | 0 | 0 | 0 | 0 | 0 |
| 13–17 | 0 | 4 | 1 | 5 | 8 |
| 11–17 | 0 | 7 | 1 | 7 | 10 |

All returned aborts had `outcome=unknown`. All returned `other` had `transport=finish` and `verification=unknown`. Other combinations NR, including unverified GET aborts. Week check — 100015 profile + 17 other = 100032 finishes, plus 8 aborts = 100040 responses.

### Projections · B

**Unverified.** All returned projections were `finish/compliant`, `paid_keys=absent`, `entitlements=absent`, lookup empty, origin queried unless marked. Each paid count is both the eligible denominator and compliant count for its route. Exclude `none` from eligibility.

| Dec | GET paid | GET none | GET all U | Login paid | Login none queried | Login none created_empty | Login all U |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 13 | 1 | 119 | 120 | 1 | 124 | 0 | 125 |
| 14 | 1 | 365 | 366 | 1 | 372 | 0 | 373 |
| 15 | 1 | 286 | 287 | 1 | 286 | 1 | 288 |
| 16 | 0 | 250 | 250 | 0 | 255 | 0 | 255 |
| 17 | 6 | 296 | 302 | 6 | 299 | 0 | 305 |
| 13–17 | 9 | 1316 | 1325 | 9 | 1336 | 1 | 1346 |
| 11–17 | 10 | 1717 | 1727 | 10 | 1744 | 2 | 1756 |

- **13–17** — 2671 unverified finishes. GET 9/9 eligible compliant and login 9/9 separately. **11–17** — 3483 unverified finishes. GET 10 eligible among 1727, login 10 among 1756. No observed forbidden disclosure in returned projections. Neither count represents unique players.
- Both routes every day — eligibility `ownership`, `both`, `unknown` and their verdict splits NR. Violating and unknown verdicts NR across all unverified categories, including `paid` and `none`. Abort projections NR. No measured zero for missing categories.
- **15 December only** — one unverified login response with transport `abort` and outcome `unknown`. No corresponding projection returned. Whether anything was partially sent and what it contained are unknown. Counted only among responses and aborts, outside finished exposure and projection verdicts. Neither compliance nor a violation established for this abort.

**Verified.** All returned projections were `finish/compliant`, `paid_keys=present`, `entitlements=empty`, lookup empty. Last two columns include both verification classes and both routes.

| Dec | GET none | GET paid | Login none queried | Login none created_empty | Login paid | All empty queried | All empty created_empty |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 13 | 5556 | 36 | 5335 | 228 | 39 | 11211 | 228 |
| 14 | 6771 | 101 | 6595 | 212 | 101 | 14307 | 212 |
| 15 | 6959 | 122 | 6776 | 231 | 122 | 14553 | 232 |
| 16 | 7453 | 80 | 7246 | 250 | 80 | 15364 | 250 |
| 17 | 7275 | 110 | 7034 | 251 | 109 | 15135 | 251 |
| 13–17 | 34014 | 449 | 32986 | 1172 | 451 | 70570 | 1173 |
| 11–17 | 47590 | 590 | 46007 | 1755 | 590 | 98258 | 1757 |

- Lookup `nonempty`, `failed`, `unwired`, `invalid`, `unknown` and origin `not_attempted` NR every day. No positive durable-item ownership evidence.
- **13–17** — 69072 verified + 2671 unverified = 71743 projections. Reported comparison of 57600 groups by instance, bucket, route, verification and transport found 0 mismatches and 0 missing sides for profile output. This comparison excludes unknown-outcome aborts.
- **11–17** — 96532 verified + 3483 unverified = 98258 queried + 1757 created_empty = 100015 projections = 100015 profile finishes. Projections classify the same emissions. Do not add them to responses.

### Citizenship and payment routes · B

Only returned attempt combination — `complete / citizenship / fresh / unpaid / paid_citizen / committed`. All returned attempts were citizenship attempts. Eligible and new are overlapping subsets. Complete requests are independent route counts. Both grant and complete series were present in all 14400 intervals on 13–17. Their zeros are measured.

| Dec | All attempts (= citizenship) | Eligible | New committed | Complete finish/granted |
| --- | ---: | ---: | ---: | ---: |
| 13 | 0 | 0 | 0 | 0 |
| 14 | 0 | 0 | 0 | 0 |
| 15 | 0 | 0 | 0 | 0 |
| 16 | 0 | 0 | 0 | 0 |
| 17 | 0 | 0 | 0 | 0 |
| 13–17 | 0 | 0 | 0 | 0 |
| 11–17 | 2 | 2 | 2 | 2 |

Every day NR for sources `reconcile` and `other`, product kinds `other` and `unknown`, receipts `replay` and `unknown`, prior `paid` (including fresh already-paid) and `unknown`, flags `inconsistent` (including committed inconsistencies) and `unknown`, transactions `precommit_failure` and `commit_unknown`. All complete combinations except `finish/granted` NR, including replay, races, errors and aborts.

| Dec | Entries held | Held no caller | All entries | Caller verified | Caller unverified | Caller none | All signed requests |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 13 | 21 | NR | 21 | 21 | 0 | NR | 21 |
| 14 | 52 | 1 | 53 | 52 | 0 | 1 | 53 |
| 15 | 52 | 0 | 52 | 52 | 0 | 0 | 52 |
| 16 | 53 | 0 | 53 | 53 | 0 | 0 | 53 |
| 17 | 57 | 0 | 57 | 56 | 1 | 0 | 57 |
| 13–17 | 235 | 1 | 236 | 234 | 1 | 1 | 236 |
| 11–17 | 325 | 1 | 326 | 323 | 2 | 1 | 326 |

Entry outcomes `granted`, `held_elsewhere_verified`, `held_elsewhere_unverified`, `already_processed_race`, `failed`, all three skip outcomes and caller states `invalid`, `expired`, `session_unavailable` NR every day. Equal entry and signed-request totals do not rule out empty batches. Neither counter measures new grants.

### Offline checks and decisions

- Producer independently recomputed daily route, verification, lookup, finish, abort, grant and reconcile totals from the supplied tables and prior daily rows. All subtotals and reported 13–17 sums agree. Checked fixed labels and counting boundaries against release B in `src/profile-server/` — `Telemetry.ts` (unit increments, gauges and export cadence), `ProfileObservation.ts` (eligibility, serialized keys, terminal outcome and projection), `PaymentsRepository.ts` (fresh receipt, prior flag, both resulting flags and acknowledged COMMIT), `Routes.ts` (signed requests versus individual entries). Storage and per-bucket checks remain attributed reports.
- **Server emission and privacy.** Finished eligible GET evidence exists. Login remains separate. No evidence of browser receipt, billing, payment-dialog behavior or permanent privacy. Investigate any observed forbidden disclosure or inconsistent committed grant immediately.
- **Readiness unknown.** Await the separate alert evidence. Establish relevant coverage, approved check method, destination and delivery, and whether collection was healthy again **before 11 December 00:00 UTC**. If prior readiness remains unproven, the owner must explicitly decide whether to allow this historical week with the named gaps or require fresh observation. A retrospective exception cannot establish missing facts. Otherwise use the first UTC midnight after confirmed readiness for seven complete days. Any missing alert configuration or delivery exercise needs separate authorization.
- **Thin only if valid.** Two fresh acknowledged transitions (one each on 11 and 12 December, zero on 13–17) fall one short of the operational target. If 11–17 counts, the single additional seven-full-day window would be **[2026-12-18 00:00, 2026-12-25 00:00) UTC** (18–24 December), subject to complete coverage. No extension started or consumed. Preserve daily aggregates through separately authorized reads or attributed owner reports. If still thin after the extension, explicit owner disposition required. No automatic waiver. Missing positive ownership requires its own explicit owner disposition. Preserve the unresolved partial-emission risk separately.
- **Further offline Technical Verify is possible** against the dated evidence, release contract and brief, including independent recomputation and review of any supplied alert findings. Offline review cannot recover missing observations or prove delivery or the aborted response contents. Formal Technical Verify and independent review remain pending. 0497 still waits on 0523. Preserve the two owner-reported PASS results and original manual checks 3/4 **NOT RUN**.

## 2026-12-18 — Alert inspection and offline Technical Verify

**PARTIAL / NOT READY FOR ACCEPTANCE.** This entry supersedes the pending alert inspection and pending Technical Verify notes above. Readiness and delivery remain unproven. Independent review remains outstanding. Only supplied reports and local records were used for this entry. No new live access, sends or operational changes.

### Authority and alert evidence · UTC

The owner’s verbatim read-only scope above (live Codex `fkit_ask_owner`, 18 December, by **09:46:13 UTC**) covers the 13–17 December profile aggregates and the 5–18 December inspection of existing profile rules and delivery statuses. Additional owner answer through the same channel on 18 December **by 10:05:56 UTC**, relayed verbatim:

> Да, только штатные уведомления о подключении по SSH при разрешённых проверках 0523, без тестовых отправок или изменений

Only routine SSH connection notifications were allowed during authorized checks. These do not verify profile alert delivery. No player data, raw messages or unrelated data in scope. No test sends or changes authorized or reported.

**Supplied Uptrace PostgreSQL inspection, 5 December 2026 00:00 through 18 December 2026 10:09:58 UTC.** The inspector confirmed `read_only`. The offline verifier did not repeat the inspection.

| Required condition | Applicable rule found | Delivery evidence |
|---|---|---|
| Forbidden disclosure | None | Unconfirmed |
| Inconsistent paid/citizen flags after committed grant | None | Unconfirmed |
| Collection interruption | None | Unconfirmed |

- The only profile rule covered DB pool waiting over five minutes. At inspection it was `active` with missing values allowed (`nullsMode=allow`). Creation and last edit predated 5 December. No state history found to establish continuous activity before 11 December. Deleted rules and earlier channel states remain unknown.
- One attached webhook routed through the relay to Telegram Alerts, status `delivering` at inspection. **0 linked-rule events and 0 recorded email sends** across the inspected period, including 10 December and the collection gap [04:38:30, 04:57:30) UTC.
- No webhook attempt history found in the inspected schema. Relay receipt, Telegram send success and human receipt all remain unconfirmed. The relay responds before sending (`ai-agents/knowledge-base/alert-delivery-runbook.md`, lines 116–117 and 693). September evidence shows a historical method only. No approved 0523 delivery check or end-to-end receipt established before 11 December.

### Offline Technical Verify · release `0.0.167-profile.2`

The supplied verifier report confirms the counting rules and **286/286 arithmetic comparisons** after correcting the offline checker’s column mapping. No discrepancies reported. Producer re-summed the daily rows above for each interval, counting 11–12 only once within 11–17. Stored observations only, December 2026 UTC. Partial release day 5 excluded.

| Days | Profile finishes | All responses | Aborts | Eligible GET / login | Attempts / new grants | Complete granted finishes | Reconcile entries / signed requests |
|---|---:|---:|---:|---:|---:|---:|---:|
| 06–12 | 101832 | 101855 | 16 | 8 / 8 | 5 / 5 | 5 | 322 / 332 |
| 13–17 | 71743 | 71761 | 5 | 9 / 9 | 0 / 0 | 0 | 236 / 236 |
| 11–17 | 100015 | 100040 | 8 | 10 / 10 | 2 / 2 | 2 | 326 / 326 |

| Days | Unverified GET / login finishes | Verified / unverified projections | Empty queried / created lookups | Other finishes |
|---|---:|---:|---:|---:|
| 06–12 | 1725 / 1750 | 98357 / 3475 | 99911 / 1921 | 7 |
| 13–17 | 1325 / 1346 | 69072 / 2671 | 70570 / 1173 | 13 |
| 11–17 | 1727 / 1756 | 96532 / 3483 | 98258 / 1757 | 17 |

**Why 11–17 was examined.** The first full UTC day after the partial release day was 6 December. Every seven-day span starting 6–10 December includes the confirmed loss on 10 December. The next midnight, 11 December 00:00, starts the earliest seven consecutive calendar days clear of that known gap, ending 18 December 00:00 exclusive. The brief also requires established readiness. Later control labels cannot establish that prerequisite retroactively. The owner requested an explanation only. **No window decision, retrospective approval, acceptance or waiver. No extension started or consumed.** No planning undertaken.

| Finding | Offline verdict and limits |
|---|---|
| TV1 · Arrival | **OBSERVED.** Release matches 0525. First stored labels on 5 December are recorded above. Exact receipt times unknown. |
| TV2 · 6–12 | **INVALID.** On 10 December each control lost 36 half-minute buckets and four counters lost 38. Losses overlap (18 and 19 minutes). Instance changed later. Paid zeros cover only 711 returned buckets per route that day. Five grants cannot qualify the incomplete week. |
| TV3 · 11–17 | **UNQUALIFIED.** Both controls 20160/20160 with adjacent labels across the report boundary. Same instance across the join, complete exports and healthy recovery before the window remain unproven. |
| TV4 · Server output | **OBSERVED.** 100015 profile finishes match projections. Adding 17 other finishes and 8 aborts yields 100040 responses. |
| TV5 · Finished unverified privacy | **OBSERVED COMPLIANT.** Eligible GET 10/10 among 1727 finishes, login separately 10/10 among 1756. All eligible by paid facts. No forbidden disclosure observed. |
| TV6 · Coverage | **UNPROVEN.** Positive ownership, violating and unknown verdicts and unavailable lookup categories NR. Empty ownership leaves positive ownership for separate owner disposition. |
| TV7 · Abort | **UNRESOLVED.** One unverified login abort on 15 December at 10:34:30 UTC, unknown outcome, projection NR. Partial emission and contents unknown. Excluded from finished denominators. |
| TV8 · Grants | **2/3, thin only if accepted.** One fresh acknowledged committed unpaid-to-paid-and-citizen transition on each of 11 and 12 December via complete. Measured zero on 13–17. Other outcomes and committed inconsistencies NR. |
| TV9 · Rules | **READINESS UNPROVEN.** No applicable rule found for any required condition. |
| TV10 · Delivery | **DELIVERY UNPROVEN.** No verified pre-window check or receipt. |

**NR = NOT RETURNED.** Missing categories remain unknown. Measured zeros apply only to returned coverage. No observed disclosure or inconsistent committed grant triggered immediate investigation. Repository attempts, complete requests, reconcile entries and signed requests remain separate. Replays, already-paid outcomes, uncertain commits and client completions cannot establish new grants.

**Verification boundary.** The verifier checked the 0522 counting contract and release-tagged classification in `ProfileObservation.ts`, `PaymentsRepository.ts`, `Telemetry.ts` and `Routes.ts` against the daily evidence above and 0523 brief steps 1–10. No application tests or live checks in Technical Verify. Offline checks cannot independently reproduce storage checks, recover missing exports or prove browser receipt, aborted contents, billing, payment-dialog behavior or permanent privacy.

**0497 amendment of 5 November 2026.** Verifier reported the immutable plan hash matched the brief. Migration and confirmed GET remain **PASS — owner-run reported**. Original manual checks 3/4 remain **NOT RUN**. 0523 remains 🔄 In progress and 0497 remains 🚧 Blocked — waiting on 0523. No closure or independent review performed.

## 2026-12-18 — Owner chose a fresh week after monitoring readiness

Live Codex chat, received by **10:17:51 UTC** on 18 December 2026, relayed verbatim. The earlier “Explain more” requested clarification only. After the explanation of «Настроить мониторинг и провести проверку заново», the owner answered «Согласен, делай первый вариант». The first option as asked was «Подготовить план оповещений, затем новая неделя после проверки готовности. Пока без настройки и отправок».

**Planning and local tracking only.** Neither 6–12 nor 11–17 December counts toward acceptance. Both remain historical evidence. No waiver, no new window started and no extension used. 0523 remains 🔄 In progress in Sprint 10. 0497 remains 🚧 Blocked — waiting on 0523.

Track the operator work here under [brief](brief.md) steps 1–3. The next action is to present the exact plan for separate owner approval. No live access, configuration, sends, code or deployment authorized by this choice.

- Cover three Uptrace rules for forbidden disclosure, inconsistent paid/citizen flags after an acknowledged committed grant, and interrupted collection. Specify how to verify each rule, including missing data, and how to stop and roll back safely.
- Specify an approved end-to-end check with human confirmation of both alert and recovery at the intended destination. The [delivery runbook](../../../knowledge-base/alert-delivery-runbook.md) provides a prior method only. A relay acknowledgement alone cannot prove receipt.
- Record readiness only after confirming metric arrival, release attribution, healthy collection and export, rule coverage and delivery. Start the initial seven full UTC days at the first UTC midnight after all checks pass. Retain daily aggregates and record gaps under the existing brief.

<a id="0523-ui-20261218"></a>

## 2026-12-18 — 0523 · §1 · Остановка на таблице результатов

[Условное предложение и обе записи ревью](monitoring-proposal.md). Владелец через live Codex `fkit_ask_owner`, получено к 10:40:28 UTC — «Да, только чтение интерфейса по этапу 1 до таблицы результатов, без изменений и отправок». Это решение заменяет ожидание согласования §1. **§2–5 не разрешены. Новая неделя не начата, продление не использовано.**

По отчёту Producer, открыть интерфейс не удалось из-за недоступности браузера. Доступа к Uptrace, SSH и БД не было. Действий с оповещениями не выполняли. Ревью предложения частичное. Среда выполнения — `gpt-6.3-astra`. Независимая проверка другой моделью не состоялась.

**0523 · Этап 1 — доступ к Uptrace недоступен.**

| Проверка | Статус | Основание |
|---|---|---|
| Расширение Chrome | недоступно | Playwright Extension не обнаружено |
| Computer Use | недоступно | Браузерный сервис недоступен, доступ к Chrome не разрешён |
| Версии | не проверено | Ожидаются 2.0.2 и `0.0.167-profile.2` |
| Метрики | не проверено | Поступление, задержка, границы минут, дельты и пропуски не сверены |
| P1 · Раскрытие данных | не проверено | Фильтры, предпросмотр и симуляция не проверены |
| P2 · Ошибка гражданства | не проверено | Фильтры, предпросмотр и симуляция не проверены |
| P3 · Пропажа метрик | не проверено | Оба показателя, обработка пропусков и симуляция не проверены |
| Правила и назначения | не проверено | Интерфейс не открыт |

Локальные ожидания не подтверждают возможности действующего Uptrace. Изменений, отправок и тестового трафика не было. Этапы 2–5 не начаты.

<a id="0523-ui-lead-20261218"></a>

## 2026-12-18 — 0523 · §1 · Итоговая таблица возможностей P1–P3 по наблюдениям Lead

**Источник и границы.** После [попытки Producer](#0523-ui-20261218) владелец в чате Codex 18 декабря попросил Lead провести проверку и передать результаты Producer. Сохраняется разрешение по [§1](monitoring-proposal.md) через live Codex `fkit_ask_owner`, полученное к 10:40:28 UTC — «Да, только чтение интерфейса по этапу 1 до таблицы результатов, без изменений и отправок». Lead лично читал Uptrace проекта Geoconflict в авторизованном Chrome. Producer записал обезличенные наблюдения без независимой проверки. Владелец результаты не верифицировал.

Часовые срезы открывались в разное время и не образуют непрерывного периода. «Подтверждено» относится только к указанному наблюдению. «Недоступно» ограничено осмотренными экранами. **`<undefined>` означает, что числовое значение не получено. Считать его нулём нельзя.**

| Проверка | Статус | Свидетельство и границы вывода |
|---|---|---|
| Каталог метрик | подтверждено | Explore по префиксу `geoconflict_profile_` показал 24 метрики, включая `responses`, `payments_complete_requests`, `payments_reconcile_caller` и `payments_reconcile_entries`. Ниже имена без префикса. |
| Версия профиля и поступление проекций | подтверждено | У обоих счётчиков есть `service_version`. Группировка `projections` по `service_version::str` показала `0.0.167-profile.2`. В одном часовом срезе `perMin(sum($projections))` дал avg 19, last 20, min 0, max 40. |
| Версия Uptrace | недоступно | На осмотренных экранах не удалось подтвердить ожидаемую 2.0.2. |
| Изоляция релизов | не проверено | Запросы P1–P3 ниже не ограничивались конкретной версией. Группировка проекций не доказывает разделение релизов в правилах. |
| P1 · Счётчик проекций | подтверждено | В каталоге `projections` — 10 временных рядов. Группировка Explore по `verification` и `verdict` показала пары `unverified + compliant` и `verified + compliant`. |
| P1 · Приём запроса и предпросмотр | подтверждено | Explore и несохранённая форма Metric monitor приняли `perMin(sum($projections)) where verification::str = 'unverified' and verdict::str = 'violating'`. Все видимые агрегаты — `<undefined>` (Explore avg/last/min/max, форма avg/min/max). Отсутствие раскрытий не доказано. |
| P2 · Счётчик попыток выдачи | подтверждено | Explore, 18 декабря 13:20–14:20 по интерфейсу, часовой пояс не подтверждён. Для `payments_grant_attempts` без фильтра `perMin(sum($attempts))` дал avg/last/min 0, max `<undefined>`. |
| P2 · Приём запроса и предпросмотр | подтверждено | Explore и часовой предпросмотр несохранённой формы приняли `perMin(sum($attempts)) where product_kind::str = 'citizenship' and transaction::str = 'committed' and flags_after::str = 'inconsistent'`. Все видимые агрегаты — `<undefined>`. Корректность выдач не доказана. |
| P3 · Ожидание соединения | подтверждено | На панели profile overview за 1 HOUR до и после осмотра `db_pool_waiting` показывал 0. Отдельный предпросмотр `avg` с интервалом 1 минута дал avg/min 0, max `<undefined>`. |
| P3 · Создание профилей | подтверждено | На той же панели до и после осмотра `login_create_enabled` показывал 1. Отдельный предпросмотр `avg` с интервалом 1 минута дал avg/min/max 1. Непрерывность обоих показателей по графикам не установлена. |
| Настройки и предпросмотр | подтверждено | До Create видны агрегаты, Time offset в минутах (исходно 0), Manual/Auto, min/max и окна 1/3/5/10/15 точек при минутном интервале. |
| Настройки пропусков | подтверждено | В форме видны Convert NULL points to 0, Allow NULL points (no alerts), Forbid NULL points (create an alert). В Explore переключатель Connect line over nulls был выключен. |
| Отдельная симуляция | недоступно | На осмотренных экранах Lead не увидел отдельного режима симуляции. Симуляцию не запускал. |
| Время и дельты P1/P2 | не проверено | Фактическая задержка экспорта и расчёта, границы последней полной минуты и корректность приращений счётчиков неизвестны. |
| Поведение движка P1–P3 | не проверено | Не проверялись переходы 0 → положительное значение → 0, отдельные и последовательные пропуски, полностью отсутствующий ряд (`no-data`), исчезновение релиза, срабатывание и восстановление. |
| Существующие правила | подтверждено | Alerting → Monitors без фильтров до и после осмотра показывал 10 активных правил, из них 9 error и 1 metric. Единственное правило metric отслеживает ожидание в пуле БД выше нуля 5 минут. Оно не проверяет пропажу данных P3. Подходящих P1–P3 в списке Lead не увидел. |
| Варианты уведомлений | подтверждено | В форме видны email Everyone/Teams и один вариант Telegram через webhook. Lead ничего не выбирал. |
| Адресаты и доставка | не проверено | Фактические получатели, состояние канала и доставка неизвестны. Конфигурацию канала и содержимое уведомлений Lead не открывал. |

**Атрибуты счётчиков в каталоге.** Общие для P1 и P2 — `service_instance_id`, `service_name`, `service_version`. Приведены только названия полей.

- P1 — `eligibility`, `entitlements`, `lookup`, `lookup_origin`, `paid_keys`, `route`, `transport`, `verdict`, `verification`.
- P2 — `flags_after`, `paid_before`, `product_kind`, `receipt`, `source`, `transaction`.

**Остановка на §1.** Подтверждён предпросмотр запросов. Готовность сбора, правил и доставки не доказана. Lead ограничился чтением интерфейса, временными запросами и предпросмотром. Ничего не создавал, не сохранял и не отправлял. Без SSH, БД и искусственного трафика. §2–5 не разрешены и не начаты. Новая неделя не начата, продление не использовано.

<a id="0523-local-20261218"></a>

## 2026-12-18 — 0523 · §2 · Два локальных прогона Uptrace 2.0.2

**Остановка перед §3.** [Условия §2](monitoring-proposal.md) проверены на синтетических сценариях. P1 и P2 сработали на испытанных сигналах. Исходный P3 с `avg` обнаруживал исчезновение ранее видимого ряда, но при пустом старте оставался в `no-data` без тревоги. Предложенный вариант `uniq($alias) - 1` сработал и при пустом старте. Переносить правила без дополнительной проверки не рекомендуем.

### Разрешение и источник

После [§1](#0523-ui-lead-20261218) владелец в чате Codex 18 декабря разрешил историческое воспроизведение только в интерфейсе. Несохранённый P3 за 10 декабря показал агрегаты и график. Решение движка на разрыве 04:30–05:05 UTC установить не удалось. Проверку остановили без сохранений и отправок.

Затем владелец ответил «Разрешаю» на исследование и «Да, разрешаю локальный эксперимент» на предложение скачать недостающие образы, проверить четыре условия на одноразовом стенде Docker на Mac и удалить только созданные для проверки ресурсы и временные файлы, оставив образы в кэше. Без доступа к рабочему серверу, игровых данных и уведомлений.

Lead лично выполнил проверки. Coder в свежих контекстах подготовил прогон и сверил обезличенные результаты обоих запусков по журналам. Producer записал сводку Lead без независимого повторения.

### Методика и исходные критерии

- Поднять пять сервисов по [architecture.md, строки 667–671](../../../knowledge-base/architecture.md#L667-L671) в сети `internal`. Локальный исполняемый файл ARM64 подтвердил версию v2.0.2 командой версии. Для всех трёх загруженных образов сверены SHA256. Почта отключена, получателей нет.
- Экспортировать только синтетические метрики OTLP каждые 15 секунд. Разделить сценарии и релизы фильтрами, оставить соседний релиз работающим. Для каждого варианта сверить минутные значения с экспортом, отдельно учитывать ноль, `null` и отсутствие ряда в ответе. Опросить состояния мониторов и записи тревог до и после возврата данных. Ниже время UTC первого наблюдения с точностью опроса.
- Для каждого релиза `geoconflict-profile` проверять четыре условия. Имена метрик ниже без префикса `geoconflict_profile_`. P1/P2 — `perMin(sum(...))` за последнюю завершённую минуту, максимум 0, `nullsMode=allow`. Ожидается тревога при росте выше нуля и закрытие при возврате к нулю. Пустая выборка допустима, вывод об отсутствии нарушений по ней невозможен.
- P3 — отдельно `db_pool_waiting` и `login_create_enabled`, минутный `avg`, пять точек, минимум 0, `nullsMode=forbid`. Ноль и четыре пропуска допустимы. После пяти пропусков требуется тревога для каждого исчезнувшего показателя, после восстановления — закрытие. Проверять решения движка, включая отсутствие ложных тревог.

### Основной прогон · 12:14–12:30

24 монитора в параллельных вариантах, 128 экспортов, 66 опросов и два последующих снимка. Совпали **352/352** минутных значения, ещё два ряда `never` не вернулись. **14 циклов открытия и закрытия в 12 записях**. При повторном открытии `reset` использовалась прежняя запись.

| Условие | Сигналы | Отрицательные контроли |
|---|---|---|
| P1 · `projections`, `verification=unverified`, `verdict=violating` | GET/abort/none с `paid_keys=present`, login/finish/unknown с `entitlements=empty` | unverified/compliant и verified/violating |
| P2 · `payments_grant_attempts`, `product_kind=citizenship`, `transaction=committed`, `flags_after=inconsistent` | fresh complete/unpaid и reconcile/paid | По отдельности `paid_citizen`, `commit_unknown`, `product_kind=other` |

Каждый отрицательный счётчик вырос от 1 до 64. Соседний релиз работал независимо.

| Сценарий | Данные | Открытие → закрытие |
|---|---|---|
| P1/P2 · `first` | Первое накопительное значение 1 в 12:16:17 без предшествующего нуля | 12:17:48 → 12:18:48 |
| P1/P2 · `late` | +1 в 12:16:58 | 12:17:48 → 12:18:48 |
| P1/P2 · `early` | +1 в 12:17:02 | 12:18:48 → 12:19:48 |
| P1/P2 · `reset` | +3 в 12:16, сброс в 12:18, +1 в 12:20 | 12:17:48 → 12:18:48 и 12:21:48 → 12:22:48 |
| P1/P2 · `negative`, `empty` | По 16 значений `null` | Без тревог |
| P3 · `zero`, `four` | Нули либо четыре пропуска в 12:19–12:22 | Без тревог |
| P3 · `dbOnly`, `loginOnly` | Пять пропусков по одному показателю, возврат в 12:24 | 12:24:48 → 12:29:48 |
| P3 · `gone` | Оба отсутствовали шесть минут, возврат в 12:25 | 12:24:48 → 12:31:02, ещё открыты в 12:30:26 |
| P3 · `never` | Оба ряда отсутствовали с начала | `no-data`, без тревог |

Новые пропуски после остановки экспорта исключены из основного подсчёта. В последующем 18-минутном окне все четыре проверенных ряда `avg` отсутствовали в ответе. Оба ранее работавших монитора показывали `firing`, оба никогда не получавших данных — `no-data`. Пустой старт и авария после поступления данных различаются. В предпросмотре `avg + 0 * _minutes` скрывал пропуск нулём.

### Предложение для P3 · второй прогон

Для каждого показателя отдельно испытали `uniq($alias) - 1` вместо `avg` при том же пороге и окне. В испытанных рядах наличие давало 0, отсутствие — −1 даже в пустом окне. После предпросмотра вариант проверили движком. **12 мониторов, 105 опросов, совпали 24/24 ряда и 576/576 минутных значений**. Шесть завершённых циклов, в конце 12 открытых тревог.

| Сценарий | Наблюдение |
|---|---|
| Оба ряда отсутствуют с установки | Установка в 12:35:13, обе тревоги замечены в 12:35:52 до первого экспорта в 12:37:02. Собственные данные с 12:43:02, закрытие в 12:48:48. Движок учёл отсутствие до установки. |
| Измеренный ноль | После прогрева обе метрики без тревог до остановки. |
| Четыре пропуска обеих метрик | 12:42–12:45, возврат в 12:46, без тревог. |
| Пять пропусков по отдельности и вместе | В каждом одиночном случае сработал только исчезнувший показатель, в совместном — оба. Все четыре открытия замечены в 12:47:48, закрытия в 12:52:48. |
| Полная остановка в 12:54 | Все 12 тревог замечены в 12:59:47, оставались открытыми на конец проверки. Повторное открытие использовало прежнюю запись. |

### Ограничения и ближайшее действие

- При исчезновении после прогрева `startTime` соответствовал началу пропуска, `checkedAt` — пятой минуте. Открытие наблюдали ещё через 47–52 секунды, закрытие примерно через пять минут восстановления. Это наблюдения, без гарантии точной задержки. `checkedAt` обновлялся не каждую минуту. В первом прогоне нет оценки 12:23, во втором при четырёх пропусках отметка перескочила с 12:43 на 12:47. Оценка ровно на четвёртой минуте не подтверждена. Четыре пропуска каждого показателя по отдельности не проверяли. Отрицательный контроль применим после прогрева.
- P1 по замыслу охватывает любое присутствие платного ключа, включая false/null, и любое присутствие entitlements. Реальные false/null, классификацию ответов, все сочетания меток, replay и несколько экземпляров не проверяли. Текущая рабочая версия Uptrace, решение на историческом разрыве, полнота рабочего экспорта и доставка не подтверждены.
- Стенд и тома удалены. SHA256 списков контейнеров, сетей и томов до и после совпали. Образы оставлены в кэше. Временные файлы удаляет Lead после записи. На рабочем сервере изменений нет.
- **Ближайшее действие** — представить владельцу вариант P3 и согласовать, как проверить его на рабочей версии без отправок, включая риск немедленной тревоги при установке. До решения рабочие правила не создавать. §3–5 не согласованы, наблюдение не начато, продление не использовано.

<a id="0523-compat-20261218"></a>

## 2026-12-18 — 0523 · §2 · Совместимость с рабочей версией Uptrace

**Версии совпали.** В рабочем предпросмотре оба выражения P3 `uniq($alias) - 1` отличили разрыв 10 декабря от соседних интервалов с данными. Для P1 и P2 с точными фильтрами численных результатов нет. Решения рабочего движка по четырём условиям не проверены. **Остановка перед §3.**

### Разрешение и источник

18 декабря 2026 года в чате Codex владелец ответил «Согласен, проверь» на предложение проверить совместимость [локального решения](#0523-local-20261218) с рабочей версией Uptrace и затем отдельно согласовать установку четырёх правил. §3–5 не разрешены.

Lead прочитал рабочий интерфейс проекта Geoconflict, использовал временные агрегаты и несохранённую форму Metric Monitor. По SSH на сервере телеметрии один раз прочитал версию работающего контейнера. Исполняемый файл `v2.0.2`, образ `uptrace/uptrace:2.0.2`, архитектура `amd64`. Локально та же версия на `arm64`. Штатные уведомления о подключении по SSH ранее разрешены для 0523 (строка 399), их доставку не проверяли. Producer записал результат Lead без независимого повторения.

Без доступа к БД, серверным журналам, данным игроков, конфигурации каналов и содержимому оповещений. Без симуляций, тестового трафика, отправки тревог и сохранений. До и после проверки в списке по 10 активных мониторов.

### P3 · Два независимых показателя

Интерфейс принял для всех четырёх условий фильтры `service_name=geoconflict-profile` и `service_version=0.0.167-profile.2`. За час группировка `db_pool_waiting` показала только эту пару и один экземпляр. В текущих пятиминутных срезах для обоих показателей виден один и тот же экземпляр. Срезы открывали последовательно. Состав экземпляров в будущем может измениться.

10 декабря 2026 года в предпросмотре с шагом в минуту и обоими фильтрами Lead сравнил исходный `avg` и сигнал `uniq($alias) - 1` для каждого показателя. Ось интерфейса согласуется с МСК (UTC+3). Подтверждённый разрыв обоих рядов длился с 04:38:30 до 04:56:00 UTC.

| Срез | Интерфейс, МСК | UTC | Исходный avg db_pool_waiting | Исходный avg login_create_enabled | Сигнал db_pool_waiting, avg / min | Сигнал login_create_enabled, avg / min |
|---|---|---|---|---|---|---|
| До разрыва | 07:30–07:35 | 04:30–04:35 | 0 | 1 | 0 / 0 | 0 / 0 |
| Внутри разрыва | 07:42–07:47 | 04:42–04:47 | Строка не вернулась | Строка не вернулась | −1 / −1 | −1 / −1 |
| После разрыва | 08:00–08:05 | 05:00–05:05 | 0 | 1 | 0 / 0 | 0 / 0 |

В таблицах `max` обоих сигналов — `<undefined>` даже при нулевых `avg` и `min`. В отдельных текущих срезах оба сигнала равны 0. Сводки не подтверждают пять отдельных минутных точек, срабатывание или восстановление рабочего правила.

### P1 и P2 · Часовой предпросмотр

Интерфейс принял `perMin(sum(...))` с точными условиями [§2](monitoring-proposal.md). В контрольных запросах оставили только фильтры сервиса и версии.

| Метрика | Дополнительные фильтры | avg | min | max |
|---|---|---|---|---|
| P1 · `projections` | `verification=unverified`, `verdict=violating` | `<undefined>` | `<undefined>` | `<undefined>` |
| P1 · контроль | Нет | 18 | 4 | 31 |
| P2 · `payments_grant_attempts` | `product_kind=citizenship`, `transaction=committed`, `flags_after=inconsistent` | `<undefined>` | `<undefined>` | `<undefined>` |
| P2 · контроль | Нет | 0 | 0 | `<undefined>` |

`<undefined>` нельзя считать нулём. Отсутствие нарушений этим не доказано.

### Что остаётся по исходному плану

- **§2.** Ближайшее решение владельца — выбрать вариант P3. При пустом старте исходный `avg` локально оставался без тревоги. Альтернатива может вызвать тревогу сразу при установке. Работающий экземпляр той же версии может скрыть отказ соседнего. Для каждого условия по-прежнему нужны подтверждённые движком срабатывание, отсутствие ложного срабатывания и восстановление. Локальных прогонов и предпросмотра недостаточно. Пока критерий не выполнен, рабочие правила не создавать.
- **§3.** После выполнения §2 отдельно согласовать четыре конкретных правила, риск немедленных реальных уведомлений и откат своих изменений. Перед включением требуется заново сверить состав правил и подтвердить `delivering` общего канала. Текущее состояние не сверяли. При неизвестном или ином состоянии остановиться.
- **§4–5.** Отдельных разрешений на проверку доставки и наблюдение нет. Получение тревоги и естественного восстановления не подтверждено. До новой недели нужны доказательства непрерывного сбора, полноты экспорта и приёма по §5.1. Достаточный источник для проверки экспорта пока не подтверждён. Без него — `UNPROVEN` и остановка до старта.

Мониторинг 0523 и новая неделя наблюдения не запущены. Продление не использовано.

<a id="0523-p3-choice-20261218"></a>

## 2026-12-18 — 0523 · §2 · Решение владельца по P3

В чате Codex владелец выбрал «Новая формула uniq − 1 для обеих метрик (рекомендую)». Это решение заменяет ожидание выбора в [записи о совместимости](#0523-compat-20261218). В [плане §2](monitoring-proposal.md) закреплены `db_pool_waiting` (`$waiting`) → `uniq($waiting) - 1` и `login_create_enabled` (`$enabled`) → `uniq($enabled) - 1`. Если предыдущие пять минут пусты, тревога возможна сразу при включении. Поправка внесена после ревью, повторного ревью не было. Критерий §2 пока не выполнен. **Остановка перед §3.** Установка правил и отправка уведомлений не разрешены.

<a id="0523-section2-followup-20261218"></a>

## 2026-12-18 — 0523 · §2 · Платные поля P1 и четыре пропуска каждой метрики P3

**Локальный PASS по поручению Марка в чате Codex. Остановка перед §3.** P2 повторно не проверяли. Общий критерий перехода [§2](monitoring-proposal.md) по всем четырём условиям не подтверждён. Новое наблюдение не начинали, приёмки нет.

Lead организовал проверку и провёл прогоны в Docker. Coder проверил классификацию P1 и подготовил временные средства проверки. В отдельных новых сеансах Coder сверил материалы обоих повторов только чтением, расхождений не нашёл. Producer записал переданные результаты без перезапуска.

Временный локальный Uptrace v2.0.2 ARM64, те же пять образов из кэша, внутренняя сеть без публикации портов. Коллектор принимал только метрики. Список каналов пуст, почтового транспорта нет. Без игроков, подключений к рабочим системам и SSH. Рабочие правила и маршрутизацию не меняли, Telegram не использовали, уведомлений не отправляли. Время ниже — UTC за 18 декабря. Метки времени входных данных синтетические. Время первого наблюдения состояния получено опросом локального движка.

### P1 · Классификация до передачи в Uptrace

Один тест Node, 616 синтетических ответов со статусом 200, без ошибок и пропусков. Проверенные модули профиля совпали с исходниками релиза. Проверяли штатную проекцию, фактический JSON после сериализации Express (корень GET, вложенный `profile` для login), классификатор и экспорт OpenTelemetry в память. При обоих порядках событий завершения каждый ответ дал ровно +1 в `responses` и +1 в `projections`. Сверены 4 и 9 меток соответственно. Счётчики не складывали. Фильтр P1 применяли только к `projections` с `verification=unverified` и `verdict=violating`.

| Единственное добавленное поле | GET unverified finish / abort | login unverified finish / abort | Попали в P1, unverified | Попали в P1, verified |
|---|---|---|---|---|
| `is_paid_citizen=false` | 5 / 5 | 6 / 6 | 22/22 | 0/22 |
| `is_paid_citizen=null` | 5 / 5 | 6 / 6 | 22/22 | 0/22 |
| `citizenship_purchased_at=false` | 5 / 5 | 6 / 6 | 22/22 | 0/22 |
| `citizenship_purchased_at=null` | 5 / 5 | 6 / 6 | 22/22 | 0/22 |

Схема допускает `false` у флага и `null` у даты. Обратные сочетания намеренно некорректны. Поля добавляли при сериализации. Штатная проекция unverified их не выдала. Само присутствие запрещено во всех четырёх случаях. **88/88** получили `violating`, `paid_keys=present`, `entitlements=absent`. Покрыты `none`, `paid`, `ownership`, `both`, `unknown` (ошибка чтения), для login также `created_empty`, включая сочетания abort/none и finish/unknown.

- Ещё 66/66 нарушений дали флаг `true`, дата и пара `false` + `null`. Только `entitlements` в виде пустого массива, непустого массива, `null` или `false` дали 88/88 нарушений с `paid_keys=absent` и формами `empty`, `nonempty`, `invalid`, `invalid`.
- Чистые unverified — штатная проекция, пропуск `undefined` в JSON и удаление полей при сериализации. `paid_keys=absent`, `entitlements=absent`, в каждой группе 18 `compliant` и 4 `unknown` при ошибке чтения. В P1 попали 0/66.
- Verified — в P1 попали 0/308. Одиночное поле дало `unknown` из-за неполной формы ответа владельцу. Штатный ответ с обоими полями дал 18 `compliant` и 4 `unknown`. Итого из 616 ответов 242 `violating` под фильтром P1, 72 `compliant`, 302 `unknown`.

### Первые попытки проверки движка · вне PASS

- P3 — после 75 опросов прогон прерван с `unknown alert state` из-за разбора `event.status`. Исправили чтение состояния. Для повтора взяли независимые синтетические версии, пороги сохранили.
- P1 — предварительная проверка остановила первое воспроизведение из-за штатного правила ошибок с группой `Everyone`. При повторном чтении подтвердили, что оно относится только к журналам. Для метрик допустили только локальные мониторы без получателей и отправок. Маршрутизацию не меняли.

### P3 · Успешный повтор, 14:15:09–14:29:47

Один источник. После загрузки данных за предыдущие минуты синтетический поток шёл с шагом 15 секунд. По шесть независимых сценариев для `db_pool_waiting` и `login_create_enabled`. Фильтры по сервису и синтетической версии, группировка по `service_name`. В каждом сценарии пропускали только одну метрику. Для каждой отдельно `uniq($alias) - 1`, пять минутных точек, минимум 0, `nullsMode=forbid`. **Порог остался пять минут.**

| Сценарий для каждой метрики | Минуты синтетического ряда | Проверка движка и первое наблюдение |
|---|---|---|
| Четыре пропуска | 14:16–14:19 в сценарии с точной проверкой границы | 5/5 без тревог. У 1/5 зафиксирован именно `checkedAt=14:20`, в 14:20:48 увидели `active` без тревоги |
| Пять пропусков | 14:16–14:20 | `checkedAt=14:21`, в 14:21:45 увидели `firing/open` |
| Восстановление после пяти пропусков | Данные вернулись в 14:21 | `checkedAt=14:26`, в 14:26:48 увидели `active/closed` |

Окно `[0, −1, −1, −1, −1]` восстановлено по минутному ряду. Для остальных четырёх коротких сценариев каждой метрики нет подтверждения проверки ровно на границе. Пять пропусков видны непосредственно в данных тревог. Сигнал соседней метрики непрерывно равнялся 0, проверяемой вернулся к 0. Совпали 24/24 ряда и 360/360 минутных значений. 61 пакет экспорта, 172 опроса через 5–6 секунд, 2064 состояния. Точное время закрытия неизвестно (`end=0`). Несколько источников одной версии не проверяли.

### P1 · Успешный повтор, 14:31–14:34

SHA‑256 наблюдений классификатора совпал с ожидаемым при воспроизведении. По готовым меткам воспроизвели 220 серий, заново построив накопительные счётчики, время и версии. Фактические `false` и `null` проверены в JSON до экспорта, классификатор реагировал на присутствие ключа. Движок проверял уже размеченные счётчики. Десять независимых локальных правил без получателей, `perMin(sum(...)) > 0` за одну завершённую минуту, `nullsMode=allow`.

- За минуты 14:31, 14:32 и 14:33 каждый из четырёх положительных рядов дал 0 → 22 → 0. Все четыре тревоги впервые увидели открытыми в 14:33:47 и закрытыми в 14:34:47.
- Шесть контрольных рядов при росте на 22/мин дали пустую выборку P1 без тревог. Пустая выборка сама по себе не доказывает отсутствие нарушений. 25 экспортов, 74 опроса, максимальный интервал 5 секунд. Точное время закрытия по опросам неизвестно.

В этом повторе не проверяли единичное нарушение, полные маршруты, БД, получение ответа клиентом или сквозной рабочий экспорт. Abort имитировали после передачи строки в `send`. Рабочий сервис, его движок и доставку не испытывали. Стенд и тома удалены. Контрольные суммы списков контейнеров, сетей и томов до и после совпали.

**Дальше — только после подтверждения критерия §2 и отдельного разрешения Марка на §3.** Для конкретного релиза согласовать четыре рабочих правила (P1 — раскрытие >0/мин, P2 — противоречивые флаги после подтверждённой выдачи гражданства >0/мин, P3 — отсутствие `db_pool_waiting` пять минут и отдельно отсутствие `login_create_enabled` пять минут), возможные немедленные реальные уведомления при включении и откат только собственных изменений. До включения заново зафиксировать состав правил и безопасно подтвердить `delivering` общего канала. При неизвестном или ином состоянии остановиться. Сейчас такого разрешения нет. Проверка доставки и наблюдение отдельно не разрешены.

<a id="0523-silent-decision-20261218"></a>

## 2026-12-18 — 0523 · Решение владельца о подготовке §3

«Принимаю локальные проверки как достаточные для подготовки §3, но не как подтверждение работы в проде. Подготовь план проверки на рабочем Uptrace без отправки уведомлений: как убедимся, что правила работают, и как откатим изменения. Ничего не включай до отдельного согласования.»

Подготовлен [план проверки и отката](monitoring-proposal.md#0523-silent-plan). Критерий §2 в проде не подтверждён. Выполнение плана не согласовано.

<a id="0523-silent-backup-20261218"></a>

## 2026-12-18 — 0523 · Резервный оператор и подготовка проверки без отправок

На предложение «Предлагаю предусмотреть тебя в качестве резервного оператора с доступом к Uptrace и после этого отдельно согласовать создание четырёх мониторов без получателей.» Марк ответил «Согласен, делай». Марк назначен резервным оператором. Независимую сессию, права и доступность ещё предстоит подтвердить. [План подготовки §3](monitoring-proposal.md#0523-silent-plan) обновлён. Создание, активация и Pause с сохранением записей и истории требуют отдельного согласия. Dry-run и уведомления не разрешены.

**Последняя проверка Lead в Chrome, только чтение.** В Monitors до и после одинаковые 10 активных правил с ID 1–9 и 11. Девять типа Error, единственный Metric — ID 9, насыщение пула БД, к P3 не относится. Видны Pause и Delete, права не испытывали. Явного dry-run не нашли. В новой незаполненной форме Metric команды и каналы не выбраны, Everyone выключен. Изменений и отправок не было.

**Статическая проверка ролями проекта.** Официальные образы Uptrace 2.0.2 для arm64 и amd64 имеют одну ревизию `c5208e55f2f7be6071b8d442a2c9d0ffb478ed64`. В публичном теге GitHub у `emptyMetricMonitor` в `vue/src/alerting/types.ts:74` стоит `true`. Встроенная форма Metric передаёт в одном запросе создания `notifyEveryoneByEmail=false`, `teamIds=[]`, `channelIds=[]`.

При `false` функция `selectEmailRecipientsForMonitor` учитывает только привязанные команды, `SelectActiveForMonitor` выбирает только привязанные каналы. Без получателей `notifyOnAlertCreated` пропускает постановку в очередь. В изученных путях повтора и закрытия также не нашли отправок без получателей.

Совпадение рабочего бинарного файла с образами, развёрнутая схема, ожидающие задания и права не проверены. В штатной схеме Delete каскадно удаляет тревоги и их события. Предложен только Pause, который сохраняет историю, не гарантирует закрытия тревоги и не отменяет уже поставленные в очередь или начатые отправки. **До гарантии отсутствия отправок и безопасного отката записи исключены.** Producer зафиксировал переданные сведения без повторной проверки.

**2026-12-18 · Резерв подтверждён.** Марк подтвердил независимую сессию Uptrace, видимость Pause у №9 и готовность быть на связи во время проверки. Повторное подтверждение не требуется. №9 не трогать. Серверные права не проверяли. Все условия до создания сохраняются. На создание, активацию и Pause четырёх временных мониторов без получателей нужно отдельное согласие.

<a id="0523-silent-preflight-20261218"></a>

## 2026-12-18 — 0523 · Проверки до создания и согласие на временные мониторы

**Марк согласовал [проверку без отправок](monitoring-proposal.md#0523-silent-plan)** — «Да, включать по одному и ставить на Pause с сохранением истории». Только четыре временных монитора `0.0.167-profile.2`, без email, команд и каналов, на естественных данных. До 15 минут на каждый от попытки создания, следующий только после подтверждения Pause предыдущего. Записи и историю сохранить. Это решение и сведения ниже заменяют прежние отметки об ожидании согласия и проверок в этих пределах. Постоянный §3 с получателями и §4–5 не согласованы. На рабочем Uptrace §2 не доказан. Результатов мониторов пока нет.

**По сведениям Lead, без повторной проверки Producer.** Один разрешённый SSH-вход, штатные оповещения о входе допускались, доставку не проверяли. Транзакция с `transaction_read_only=on`, без записей и чтения строк данных. ID рабочего образа amd64, дайджест индекса и ревизия совпали с официальным релизом Uptrace 2.0.2. Проверены `monitors`, `monitor_teams`, `monitor_channels`, `notif_channels`, `alerts`, `alert_events`. Все триггеры внутренние, пользовательских правил перезаписи нет. Подтверждено каскадное удаление `monitors → alerts → alert_events`.

**Architect, статический разбор того же релиза arm64.** После `MetricMonitorIn.Populate` метод `MonitorGateway.Create` выполняет создание вместе с `InsertTeams` и `InsertChannels` в одной транзакции. При `notifyEveryoneByEmail=false`, `teamIds=[]`, `channelIds=[]` изученные пути создания, вычисления, повтора, восстановления и Pause не ставят исходящие уведомления в очередь. Рабочую очередь и доставку напрямую не наблюдали. Создание и Pause проверяют `CanMaintainProject`, от него зависит и доступность действий в интерфейсе. Текущая роль — Org Owner. Резервный оператор ранее подтвердил видимость Pause, действий не выполнял.

**До настройки.** Активны 10 мониторов, ID 1–9 и 11. В Explore за час проверены четыре метрики. У обеих метрик типа gauge один и тот же источник — единственный экземпляр профиля `0.0.167-profile.2`. Встроенный `where` сначала дал непригодную пустую выборку даже на контроле P1. Фильтры применили отдельным этапом `| where`.

| Выборка | avg | last | min | max |
|---|---:|---:|---:|---:|
| P1, контроль по сервису и релизу | 13 | 4 | 0 | 44 |
| P2, контроль по сервису и релизу | 0 | 0 | 0 | `<undefined>` |
| P1 и P2, каждый с точными фильтрами | `<undefined>` | `<undefined>` | `<undefined>` | `<undefined>` |

Естественное срабатывание и доставка не подтверждены. Проверок на рабочей установке сверх согласованных не проводили.
<a id="0523-silent-live-20261218"></a>

## 2026-12-18 — 0523 · Временные мониторы P1 и P2

**По наблюдениям Lead, без повторной проверки Producer.** В рамках согласованных четырёх последовательных проверок без уведомлений (до 15 минут каждая) завершены две. В Chrome роль аккаунта — Owner. Марк в независимой сессии видел Pause. По статическому разбору Uptrace 2.0.2 для ARM64 (`RegisterMonitorHandler`, `NewUserProjectPerms`) право `CanMaintainProject` определяет доступ к Create и Pause на сервере и в интерфейсе. №9 не трогали, резервную сессию для действий не использовали.

Время в UTC. Create и Pause — попытки действий, точное время фиксации на сервере неизвестно. Checked at переведено из МСК по показаниям интерфейса.

| ID | Имя монитора | Create | Checked at | Pause |
|---|---|---|---|---|
| 13 | `0523 P1 privacy 0.0.167-profile.2 20261218T1740Z` | 17:40:21 | 17:40 → 17:41 | 17:42:07 |
| 14 | `0523 P2 citizenship 0.0.167-profile.2 20261218T1745Z` | 17:45:30 | 17:45 → 17:46 | 17:46:49 |

Для обоих применили точные фильтры §2 отдельным этапом `| where`, `perMin(sum)`, максимум 0, одну точку за 1 минуту, смещение 0, NULL разрешён. Перед каждым Create визуально подтвердили исходные настройки. В Teams не выбрано ни одной команды, Everyone выключен, каналы пусты. После каждого создания перечитали сохранённые значения полей.

Оба монитора были активны. Открытых и закрытых алертов в интерфейсе не видели. Предпросмотры с точными фильтрами пусты (`<undefined>`, не ноль). **Срабатывание и естественное восстановление не доказаны.** Очередь и доставку не проверяли, тестовых отправок не делали.

После перезагрузки страницы каждого монитора подтвердили Pause. Всего 12 мониторов. №13 и №14 на паузе, №1–9 и №11 активны, их имена и типы не изменились.

<a id="0523-silent-final-20261218"></a>

## 2026-12-18 — 0523 · Временные мониторы P3 и итог по P1–P3

**По наблюдениям Lead в интерфейсе, без повторной проверки Producer.** Время UTC. Create и Pause — время действий оператора, Checked at — видимые отметки расчётов.

| ID | Имя монитора | Create | Checked at | Pause |
|---|---|---|---|---|
| 15 | `0523 P3 db_pool_waiting 0.0.167-profile.2 20261218T1749Z` | 17:49:07 | 17:49 → 17:54 | 17:55:22 |
| 16 | `0523 P3 login_create_enabled 0.0.167-profile.2 20261218T1756Z` | 17:56:46 | 17:57 | 17:58:06 |

Для №15 отметки 17:50 и 17:51 не отображались. Точная частота расчётов и наличие пропусков в работе движка неизвестны. Для №16 видели один расчёт по скользящему окну в пять минут. Ни одного полного пятиминутного окна, целиком приходящегося на время после создания №16, не наблюдали.

Оба P3 настроены по [плану](monitoring-proposal.md#0523-silent-plan). Префикс `geoconflict_profile_`, точные фильтры `service_name=geoconflict-profile` и `service_version=0.0.167-profile.2`. Отдельно `uniq($waiting) - 1` для №15 и `uniq($enabled) - 1` для №16, каждый с `group by service_name::str`. Режим Manual, пять точек по минуте, смещение 0, минимум 0, `nullsMode=forbid`. В каждом предпросмотре за последние 5 минут avg и min равны 0, max — `<undefined>`. Перед каждым Create Everyone выключен, списки команд и каналов пусты. После создания перечитали сохранённые настройки.

**Итог после перезагрузки в 17:58:13 UTC.** Всего 14 мониторов. Исходные 10 (№1–9 и №11) активны, ID, имена и типы без изменений. №13–16 на паузе, записи и история сохранены. У всех четырёх ячейки Open и Closed пусты, видимых алертов нет.

Все четыре монитора создавали по одному, для каждого видели расчёт и подтвердили Pause в пределах 15 минут от попытки создания. Права на Create и Pause на рабочем Uptrace подтверждены действиями только в основной сессии. Ничего не удаляли, прежние правила и каналы не меняли. Тестовых отправок не было, фактическую очередь и доставку не проверяли.

**§2 на рабочем Uptrace — `UNPROVEN`.** Искусственный трафик и сбои не создавали. Естественных нарушений и отказов не наблюдали. Срабатывание и восстановление не доказаны. Постоянные правила §3 не включали, §4–5 не выполняли, неделю наблюдения не начинали. Статус задачи не изменён.

<a id="0523-alerts-bound-20261218"></a>

## 2026-12-18 — 0523 · Получатель подключён, №13–16 на паузе

**Решение владельца** — «Результаты принимаю как проверку расчёта, не как подтверждение срабатывания и восстановления. разрешаю подключение уведомлений.»

По данным Lead, без независимой проверки Producer. Всё время в UTC. Для каждого из четырёх мониторов `0.0.167-profile.2` на паузе Lead выполнил один Update. Единственный получатель — существующий вебхук `alerts-to-telegram` (ID 1). Почту, команды и других получателей не подключали. После каждого Update Lead подтвердил паузу, повторно открыл настройки и проверил сохранённую привязку и остальные параметры.

| № | Монитор | Update | Checked at без изменений | Предпросмотр за последние 5 минут (avg / min / max) |
|---|---|---|---|---|
| 13 | P1 | 18:08:57 | 17:41 | `<undefined> / <undefined> / <undefined>` |
| 14 | P2 | 18:10:14 | 17:46 | `<undefined> / <undefined> / <undefined>` |
| 15 | P3 `db_pool_waiting` | 18:13:42 | 17:54 | `0 / 0 / <undefined>` |
| 16 | P3 `login_create_enabled` | 18:14:34 | 17:57 | `0 / 0 / <undefined>` |

**В 18:15:06 UTC** в списке 14 мониторов. Исходные 10 активны без изменений, №13–16 на паузе. У этих четырёх значения Open и Closed не видны. Resume не нажимали, тестовых отправок не делали, в Telegram не заходили, сам канал не меняли. Очередь и доставку не проверяли. Статус канала `delivering` доставку не подтверждает.

**§2 на рабочем Uptrace — `UNPROVEN`.** Срабатывание и восстановление не доказаны. В §3 только привязали получателя, активного мониторинга по этим правилам нет. §4–5 и неделю наблюдения не начинали.

Для постоянного включения нужно отдельное решение владельца. Условие §2 не выполнено, при Resume возможны немедленные реальные отправки. Для отката после включения сначала нажать Pause, затем на паузе можно отвязать получателя. Уже отправленные уведомления отозвать нельзя.

<a id="0523-resumed-20261218"></a>

## 2026-12-18 — 0523 · №13–16 включены на постоянной основе

**Решение владельца — «Разрешаю».** Разрешил постоянное включение №13–16 с риском немедленных уведомлений в Telegram и откатом через Pause. Из прежней проверки принял только расчёт. Срабатывание и восстановление не подтверждал.

Только наблюдения Lead в интерфейсе, без независимой проверки Producer. До включения исходные 10 мониторов (№1–9 и №11) активны, №13–16 на паузе. Lead снимал их с паузы по одному. Всё время в UTC. Для Resume указано точное время действия в интерфейсе, для Checked at — показанные минуты в переводе из московского времени.

| № | Монитор | Resume | Первая новая отметка Checked at | Checked at на 20:16:47 |
|---|---|---|---|---|
| 13 | P1 | 20:11:54 | 20:12 | 20:15 |
| 14 | P2 | 20:13:03 | 20:13 | 20:15 |
| 15 | P3 `db_pool_waiting` | 20:14:16 | 20:14 | 20:14 |
| 16 | P3 `login_create_enabled` | 20:15:02 | 20:15 | 20:15 |

До и после каждого Resume совпадали фильтры, включая версию `0.0.167-profile.2`, условия, пороги и получатели. Только `alerts-to-telegram` (ID 1), без команд и почты, повтор по умолчанию. В предпросмотре за 5 минут (avg / min / max) у P1 и P2 по `<undefined> / <undefined> / <undefined>`, у обоих P3 по `0 / 0 / <undefined>`.

До и после каждого Resume и в 20:16:39 канал показывал `delivering`. Очередь и доставку не проверяли. В Telegram не заходили, тестовых отправок и искусственного трафика не было. Канал и исходные мониторы не меняли.

**В 20:16:47 активны все 14 мониторов.** У №13–16 в Open и Closed тревог не видно. Отметки Checked at несинхронны, расчёт за каждую минуту не подтверждён.

**Откат не применяли.** Для отката нажать Pause только для №13–16 и проверить паузу у каждого. Уведомления из очереди могут продолжить поступать.

**§2 на рабочем Uptrace — `UNPROVEN`.** Срабатывание и восстановление не доказаны. В §3 постоянное включение выполнено, смена релиза требует отдельного согласования. Владелец не разрешал §4 (проверку доставки) и §5 (наблюдение). Оба этапа и неделю наблюдения не начинали.

<a id="0523-drill-preflight-20261218"></a>

## 2026-12-18 — 0523 · §4 · Предварительная проверка до 20:30:03 UTC

Владелец разрешил проверку доставки и последующую неделю наблюдения при подтверждённой готовности. Подтвердил, что готов следить за Alerts. Ниже — наблюдения Lead в интерфейсе, время UTC.

- Активны все 14 мониторов, включая №13–16. У №9 открытых тревог не видно. В 20:29:47 повторно проверили канал ID 1 — `delivering`.
- Около 20:24 в Profile overview за 1 ч / 5 мин — p95 профиля 6,8 / 8,1 мс, pool waiting 0 / 0, CPU 0,017 / 0,016, 4xx 4,2 / 2,2, 2xx 31 / 16. Показания панели не подтверждают остаток клиентской квоты.
- До запроса в `session_rejected` по причинам для релиза `0.0.167-profile.2` за 24 ч и за 5 мин видна только `absent`. Строки `invalid` нет, ноль не подтверждён.
- В 20:24:54 для появления метрики один раз прочитали профиль с заведомо недействительными данными авторизации. Получили ожидаемый 401, остаток квоты 59 из 60. Повторов не было, дополнительный прогрев не потребовался.
- С фильтрами по сервису, релизу и `reason=invalid` видели пик 1. В 20:30:03 за 5 мин avg / min / max — `0 / 0 / <undefined>`. DRILL остался несохранённым черновиком. Доставка не подтверждена.

**§5.1 — `UNPROVEN`.** В Uptrace Ingestion видны счётчики по проектам. Подтверждения приёма каждой отправки не видно. Неделя наблюдения не началась.

<a id="0523-drill-result-20261218"></a>

## 2026-12-18 — 0523 · §4 Доставка и §5.1 Готовность к наблюдению

По данным Lead, время UTC. Владелец разрешил §4 с безвозвратным удалением только DRILL и будущую неделю наблюдения. Отдельно согласовал для §5.1 только чтение агрегатов по SSH с обычными уведомлениями о входе.

**§4 — `PASS`.** В Telegram пришли оба сообщения по общему каналу. Срабатывание и восстановление отдельных рабочих правил (§2) остаются `UNPROVEN`. Доставку при полном отказе не проверяли.

- До проверки активны все 14 мониторов. В 20:39:43 за 5 минут avg и min равны 0, max не определён. В 20:39:52 создали только временный №17 «DRILL · session_rejected invalid >0/мин».
- Сверили сохранённые настройки — `perMin(sum($rejected)) as rejected`, `reason=invalid`, сервис `geoconflict-profile`, релиз `0.0.167-profile.2`. Окно 1 минута, 1 точка, верхний порог 0, NULL разрешён, повторы по умолчанию. Только `alerts-to-telegram`, без почты и Teams. При проверке в 20:40 ранней тревоги не было.
- В 20:41:51 один контрольный запрос на чтение дал HTTP 401, осталось 59 из 60. С учётом прогрева из предыдущей записи всего два запроса, по одному на серию, без повторов. Пик в предпросмотре — 1.
- В 20:43:04 увидели `firing`, 1 открытую тревогу (проверка в 20:42). В 20:43:56 — `active`, 1 закрытую (проверка в 20:43). Тревога закрылась сама до удаления.
- На предоставленном снимке Telegram видны `firing` в 23:42 МСК (20:42 UTC) и `resolved` в 23:43 МСК (20:43 UTC). У обоих сообщений `Since 20:41 UTC` обозначает начало тревоги. Время получения указано отдельно.
- В 20:44:48 в интерфейсе подтвердили удаление только №17. При повторном просмотре он отсутствовал. В 20:45:49 активны все 14 исходных мониторов, включая №13–16. У канала было `delivering` до проверки, после срабатывания, после восстановления и после удаления (20:45:43).

**§5.1 — `UNPROVEN`.** Неделю наблюдения не начинали, продление не использовали. Приём каждой отправки без потерь подтвердить нельзя. Доказательств потерь тоже нет.

- За [20:39, 20:44) дали не менее двух минут на поступление данных. Задержка каждой отправки неизвестна. В ClickHouse для проекта 1 сопоставили точки с временными рядами по проекту, метрике и отпечатку ряда. Релиз `0.0.167-profile.2`, один общий экземпляр.
- У `db_pool_waiting` и `login_create_enabled` по 10 строк. У каждой метрики заполнены 10 из 10 уникальных интервалов по 30 секунд, границы совпадают (смещения 0–270 с). Все значения конечные, ожидание всегда 0, вход с созданием учётной записи разрешён (1). Поле `count` у обеих метрик типа gauge везде равно 0. Число отправок по нему определить нельзя.
- При шаге 15 секунд ожидается около 20 отправок. В проверенных данных проекта не нашли метрик потерь или частичного приёма на стороне отправителя и получателя.
- Контейнер профиля работает, запущен до окна, перезапусков 0. В доступных записях за [20:29, 20:44) не нашли событий жизненного цикла, предупреждений о сбое запуска, ошибке или отключении экспорта и отметок успеха. Срок хранения и полнота записей неизвестны. Ошибки экспорта пишутся не чаще раза в 10 минут, успехи не журналируются.

**Предложение.** Найти готовые агрегаты по каждому циклу. Если их нет, отдельно согласовать счётчики попыток, успехов и ошибок отправки, полного и частичного приёма и отказов. Сопоставить по релизу и запуску без чувствительных меток, проверить свежесть данных и повторить §5.1. После подтверждения готовности и согласования доступа к источникам провести полную неделю наблюдения по UTC. В рамках §5.1 ничего не меняли, новая реализация не разрешена.

<a id="0523-skip-cycle-proof-20261218"></a>

## 2026-12-18 — 0523 · Решение владельца по §5.1

Дословно со слов Lead — «Давай не делать этой проверки "полноты кода"».

По контексту ответа на предложение выше отдельную проверку каждой 15-секундной отправки и её приёма пропускаем. Для старта такие доказательства не нужны, в течение недели их не собираем. Новые счётчики не добавляем. Прежние результаты §2 и §5.1 остаются `UNPROVEN`.

Владелец разрешил семь полных суток по UTC. Наблюдение не началось. Доступ к рабочему серверу по-прежнему ограничен ранее согласованным чтением агрегатов для проверки готовности. По доступным данным отмечаем видимые пропуски и изменения, пропуски не считаем нулями. Требования к приватности и гражданству и ограничения проверки оповещений сохраняются.

<a id="0523-week-scope-20261218"></a>

## 2026-12-18 UTC — 0523 · Решение владельца о чтении сводок по §5

Вопрос Lead — «Неделю наблюдения ты уже согласовал. Прошлое разрешение на SSH касалось только разовой проверки готовности. Разрешаешь на семь суток (19–25 декабря по UTC) и при подведении итогов читать на серверах профиля и Uptrace только обезличенные сводки по приватности, гражданству, работе правил и видимым сбоям? Без проверки каждой отправки, данных игроков и изменений на серверах. Возможны штатные уведомления о входе.»

Ответ владельца — «Да, только чтение этих сводок».

Плановое окно — `[2026-12-19T00:00Z,2026-12-26T00:00Z)`, с 19 декабря 03:00 до 26 декабря 03:00 МСК. При подведении итогов разрешено читать те же сводки только за это окно. Штатные уведомления о входе по SSH допустимы. Новый период и продление не согласованы. Ограничения §2 и критерии §5 сохраняются.

## 2026-12-19 МСК — передача проверки

Решение владельца со слов Lead — «Закрой 0523 со ссылкой на новую задачу и упоминанием того, что проверка перенесена туда».

Проверка перенесена в задачу [0527](../../backlog/0527-verify-0523-weekly-results/brief.md) в Sprint 11.
В журнале 0527 вести датированные обезличенные сводки за 19–25 декабря 2026 UTC
[в согласованных пределах](#0523-week-scope-20261218). Итоговая оценка — не раньше 26 декабря 2026 в 00:00 UTC.
0523 закрыта без PASS. 0497 заблокирована до проверки в 0527. §2 и §5.1 остаются `UNPROVEN`,
отдельная проверка каждой отправки исключена. §4 подтверждает только доставку по общему каналу.
