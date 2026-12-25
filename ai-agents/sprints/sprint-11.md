# Sprint 11

> ## 🔄 In progress — 2026-12-19.

## Status

| Status | Priority | Task | Brief |
|---|---|---|---|
| 🔄 In progress | P1 | Verify 0523 weekly results *(19–25 December UTC daily readings and final assessment. Blocks 0497 in Sprint 11.)* | [`0527-verify-0523-weekly-results`](../tasks/backlog/0527-verify-0523-weekly-results/brief.md) |
| 🚧 Blocked — waiting on server-metrics verification in 0527 (Sprint 11) | P2 | **Verify 0496 live: the entitlements migration applied and ownership stays private after the B4 deploy (B4v)** | [`0497-verify-0496-live-entitlements-migration-applied-and-ownership-stays-private-after-the-b4-deploy`](../tasks/backlog/0497-verify-0496-live-entitlements-migration-applied-and-ownership-stays-private-after-the-b4-deploy/brief.md) |
| ✅ Done (agent-closed — not owner-verified) | P4 | Self-host the upstream OpenFront API dependency (findings phase) — **pull ahead of any cosmetics monetization work** | [`0009-self-host-upstream-openfront-api-dependency`](../tasks/done/0009-self-host-upstream-openfront-api-dependency/brief.md) |
| ✅ Done (agent-closed — not owner-verified) | P5 | Migrate `PrivilegeRefresher` to fail-closed | [`0008-privilege-refresher-fail-closed-migration`](../tasks/done/0008-privilege-refresher-fail-closed-migration/brief.md) |
| ✅ Done (agent-closed — not owner-verified) | P6 | Re-enable territory patterns (Task 9a) | [`0011-re-enable-territory-patterns`](../tasks/done/0011-re-enable-territory-patterns/brief.md) |
| 🚧 Blocked — tester flag confirmed in config v27, awaiting 0527 assessment, authorized combined release and renewed verification on the new version | P7 | Enable Yandex IAP for territory patterns and verify purchaser activation | [`0529-enable-yandex-iap-for-territory-patterns`](../tasks/backlog/0529-enable-yandex-iap-for-territory-patterns/brief.md) |
| ✅ Done (agent-closed — not owner-verified) | P8 | Enforce pattern ownership from the profile server in multiplayer | [`0530-enforce-pattern-ownership-from-profile-in-multiplayer`](../tasks/done/0530-enforce-pattern-ownership-from-profile-in-multiplayer/brief.md) |
| ✅ Done (agent-closed — not owner-verified) | P9 | Verify territory patterns in multiplayer and on weak physical hardware before release | [`0532-verify-territory-patterns-before-release`](../tasks/done/0532-verify-territory-patterns-before-release/brief.md) |
| ✅ Done (agent-closed — not owner-verified) | P10 | Ревью feature flags и "внедрение" их в игру по-умолчанию | [`0547-review-feature-flags-and-game-defaults`](../tasks/done/0547-review-feature-flags-and-game-defaults/brief.md) |
| ✅ Done (agent-closed — not owner-verified) | P11 | Централизовать игровые переключатели и описать их текущее поведение | [`0548-centralize-game-feature-flags`](../tasks/done/0548-centralize-game-feature-flags/brief.md) |
| ✅ Done (agent-closed — not owner-verified) | P12 | Сделать гражданство и вкладку приватных лобби постоянными в клиенте *(локально, остаток → 0555)* | [`0549-make-citizenship-and-private-lobbies-permanent`](../tasks/done/0549-make-citizenship-and-private-lobbies-permanent/brief.md) |
| ✅ Done (agent-closed — not owner-verified) | P13 | Сделать предложение видео за двойной XP постоянным в клиенте *(локально, остаток → 0555)* | [`0550-make-rewarded-match-xp-offer-permanent`](../tasks/done/0550-make-rewarded-match-xp-offer-permanent/brief.md) |
| ✅ Done (agent-closed — not owner-verified) | P14 | Исключить погашение постоянных покупок в Profile Server *(локально, остаток → 0555)* | [`0551-prevent-permanent-purchase-consumption`](../tasks/done/0551-prevent-permanent-purchase-consumption/brief.md) |
| ✅ Done (agent-closed — not owner-verified) | P15 | Убрать паузу создания профиля при входе и обновить эксплуатацию *(локально, остаток → 0555)* | [`0552-remove-profile-login-creation-switch`](../tasks/done/0552-remove-profile-login-creation-switch/brief.md) |
| ✅ Done (agent-closed — not owner-verified) | P16 | Сверить и вывести из обращения старые ключи Яндекс Игр *(локально, остаток → 0555)* | [`0553-retire-obsolete-yandex-game-flags`](../tasks/done/0553-retire-obsolete-yandex-game-flags/brief.md) |
| 🔄 In progress | P17 | Русские стоп-слова для ников других игроков в матче и предупреждения модератору *(отдельно от релиза)* | [`0531-investigate-in-match-display-name-stop-list`](../tasks/backlog/0531-investigate-in-match-display-name-stop-list/brief.md) |

## Addendum — task 0527 added out of band (2026-12-19)

Mark requested a separate check in the next sprint, relayed by Lead on 2026-12-19 MSK.

⚠️ Priority 1 is append rank, NOT a merit ranking — flagged for owner confirmation.

**On merit this belongs directly below 0523**, because it continues the same verification.
This is the first row in Sprint 11.

2026-12-19 МСК — по решению владельца 0527 принимает ежедневные сводки за 19–25 декабря 2026 UTC
и итоговую проверку из 0523. Подведение итогов — не раньше 26 декабря 2026 в 00:00 UTC.
2026-12-19 МСК — по решению владельца («Согласен, перенеси») 0497 перенесена из Sprint 10 в Sprint 11 и остаётся заблокированной до проверки в 0527.

## Addendum — task 0528 added out of band (2026-12-19)

Mark requested version-independent Profile alerts via Lead on 2026-12-19 MSK.
Only one version runs at a time. Wait for the 0527 assessment to preserve observation.
No PASS required for 0528. No extra checks on updates. 0497 remains unchanged.

⚠️ Priority 3 is append rank, NOT a merit ranking — flagged for owner confirmation.

**On merit this belongs directly below 0527**, because the next Profile release could leave privacy and citizenship violations unseen and trigger false missing-metric alerts.

## Addendum — Sprint 11 started (2026-12-19 MSK)

Mark instructed «Начни работу над спринтом 11», relayed by Lead. Started P1 `0527` under its approved observation scope. P2 `0497` remains blocked and P3 `0528` waits for the final assessment. Current ranks retained; no re-ranking decision.


## Addendum — territory patterns and Yandex IAP added out of band (2026-12-19 MSK)

Owner request relayed by Lead: «Добавь в этот спринт задачи по in-app-purchase: паттерн территории - найди такую задачу в беклоге, она где-то есть - суть такая, что нам нужно вернуть этот функционал в игру». Pulled 0009 (findings only), 0008 and 0011 from the canonical Backlog board; filed 0529 for item-specific Yandex catalog registration/approval, durable-item purchase and purchaser activation, since 0011 excludes purchase flow. Scope is territory patterns. See the [17 December report](../knowledge-base/reports/2026-12-17-geoconflict-yandex-iap-potential.md) and the [approved shared purchase-flow spec](../knowledge-base/reports/2026-10-24-design-shared-purchase-flow.md).

⚠️ Priority 4 is append rank, NOT a merit ranking — flagged for owner confirmation.
**On merit this belongs directly below 0528**, because the existing verification/monitoring commitments retain priority and 0009 findings must precede the cosmetics work; the investigation itself has no task dependency.

⚠️ Priority 5 is append rank, NOT a merit ranking — flagged for owner confirmation.
**On merit this belongs directly below 0009**, because its findings are the remaining gate to fail-closed enforcement (ADR-102 trigger met by paid citizenship).

⚠️ Priority 6 is append rank, NOT a merit ranking — flagged for owner confirmation.
**On merit this belongs directly below 0008**, because a paid selection needs a trusted entitlement source and fail-closed enforcement.

⚠️ Priority 7 is append rank, NOT a merit ranking — flagged for owner confirmation.
**On merit this belongs directly below 0011**, because its approved pattern set and verified selection path are needed before item-specific purchase activation.

0014, 0495 and 0496 are Done (agent-closed — not owner-verified); 0497 live verification remains open under its existing gate. Owner rulings on the initial candidate set (3 free + 3 paid), existing territory/border colors and removal of legacy gutter-ad coupling are recorded in [0011](../tasks/done/0011-re-enable-territory-patterns/brief.md). At that point, per-design rights/provenance/attribution review remained outstanding; see the subsequent findings update below. Exact prices remain pending in 0529. The approved rule granting full paid citizenship with each paid item remains in force. Catalog registration/approval and purchaser use have yet to be verified. If 0009 discovers additional entitlement-source work, scope it with the owner after findings.

Knock-on: 0009 gates 0008, 0011 and 0529 on Sprint 11 and 0010 on Backlog; 0008 gates 0011 and 0529 on Sprint 11; 0011 gates 0529 and the existing Backlog talk 0481. 0481's existing owner gate explicitly extends to 0529 (properly enabled pattern IAP) and retains its flags/live-sales condition. P1–P3 and the observation scope are unchanged.

2026-12-19 MSK — owner request «Давай начнём работу над задачей 0011», relayed by Lead. Started P4 `0009` (findings phase only). P5 `0008` and P6 `0011` remain blocked; P1 `0527` observation continues.


## Addendum — task 0530 added out of band (2026-12-19 MSK)

Owner ruling Q3, given live on 2026-12-19 MSK and relayed by Lead: «Да, добавить отдельную задачу в спринт 11 (рекомендую)». Scope: trusted profile ownership → multiplayer enforcement for the exact requested pattern/palette, verified internal identity and a minimal private server-to-server entitlement decision. Reuse existing vouch and durable ownership; implementation design still requires approval. See [0009 findings §3.3](../knowledge-base/reports/2026-12-19-0009-upstream-api-and-pattern-entitlements-findings.md) and [0530](../tasks/done/0530-enforce-pattern-ownership-from-profile-in-multiplayer/brief.md).

⚠️ Priority 8 is append rank, NOT a merit ranking — flagged for owner confirmation.
**On merit this belongs directly below 0009**, because trusted ownership must be implemented before 0008 fail-closed, 0011 picker and 0529 paid activation. Actual sequence by dependencies: 0009 → 0530 → 0008 → 0011 → 0529; all in Sprint 11. 0481 on Backlog waits through 0011 and 0529 under its existing owner gate. P1–P3 and the 0527 observation remain independent. No re-ranking.

Owner ruling Q4, given live on 2026-12-19 MSK and relayed by Lead: «Принять findings 0009 и перейти дальше (рекомендую)». Local findings accepted; effective runtime, actual legacy API traffic/egress and recipient geography UNKNOWN. No production proof and no additional production acceptance gate for this residual. Q1/Q2 on initial designs/colors and gutter ad removal stand; per-design rights clearance and item prices/catalogue remain with 0011/0529.


## Addendum — 0530 planning and provenance findings (2026-12-19 MSK)

0009 is ✅ Done (agent-closed — not owner-verified). Lead started the 0530 fkit-coder plan-only consult; P8 is 🔄 In progress, with the implementation plan gate pending owner approval. P5 0008 waits on 0530, P6 0011 waits on 0530 and 0008. The completed [territory-pattern provenance findings](../knowledge-base/reports/2026-12-19-0011-territory-pattern-provenance.md) (§5) support the owner-selected six designs; Architect recommends retaining all six. Attribution and CC BY-SA 4.0 compliance remain delivery criteria before release and paid activation. Individual authorship and absolute legal clearance are unestablished; investigate any actual new rights claim before release of the affected design. P7 0529 follows 0011.

## Addendum — 0530 local completion (2026-12-19 MSK)

P8 0530 is ✅ Done (agent-closed — not owner-verified). Mark approved the implementation plan through Lead («Да, начать реализацию 0530»); Round 3 is Ready to merge, R1–R3 resolved, zero new confirmed defects. Final targeted 623/623 and PostgreSQL 49/49 passed after R3; full unit suite 5,557 passed / 1 Docker skip before R3. See [closed review](../tasks/done/0530-enforce-pattern-ownership-from-profile-in-multiplayer/review.md) and [final evidence packet](../tasks/done/0530-enforce-pattern-ownership-from-profile-in-multiplayer/worklog.md). Bundle build skipped; no production proof, deployment or public pattern activation. Both measured review passes used the same model.

P5 0008 is 🔲 Backlog, eligible because 0009 and 0530 are Done and the first paid entitlement trigger is met. P6 0011 remains 🚧 Blocked — waiting on 0008 fail-closed. P7 0529 remains 🔲 Backlog, waiting on 0011. No task started; existing priorities retained.

2026-12-19 MSK — owner approved the next step («Одобряю следующий шаг») after Lead proposed 0008. P5 0008 is 🔄 In progress for local plan preparation; implementation plan approval is pending.

## Addendum — 0008 local completion and 0011 start (2026-12-19 MSK)

P5 [0008](../tasks/done/0008-privilege-refresher-fail-closed-migration/brief.md) is ✅ Done (agent-closed — not owner-verified). Owner-approved local implementation; [review](../tasks/done/0008-privilege-refresher-fail-closed-migration/review.md) closed-out, Round 1 Ready to merge, zero findings. [Verification](../tasks/done/0008-privilege-refresher-fail-closed-migration/worklog.md): 244/244 suites, 5,572 passed, 1 Docker secret-boundary skip; 6/6 focused suites, 100/100 passed; TypeScript, scoped ESLint and diff checks passed. Both reviewers measured (`gpt-6.2-sol`). Both passes used the same model. A different model is recommended for a broader second opinion. ADR-102 dated amendment complete; ADR-129 accepted. Production deployment and validation remain outstanding.

P6 0011 is 🔄 In progress after 0008 closure, per owner ruling «Да, реализовать 0011 после 0008» in the [persisted approved plan](../tasks/done/0011-re-enable-territory-patterns/plan.md). P7 0529 remains 🔲 Backlog, waiting on 0011. P1–P3 and the 0527 observation scope retain their existing status and dependencies. No re-ranking.


## Addendum — task 0532 added out of band (2026-12-19 MSK)

Mark selected live in the Lead session on 2026-12-19 MSK, relayed by Lead, verbatim **«Да, принять локальные проверки и завести проверку до релиза»**. Accept 0011's bounded local checks for local completion: actual Solo browser gameplay, two local WebSocket peers, team/territory renderer and +2.8% steady render mean at 4× CPU throttle (paused synthetic scene, earlier snapshot). The two-pixel anomaly remains unexplained; six additional matches, 24 timed samples and 5,812 comparisons yielded zero mismatches. See [0011 brief](../tasks/done/0011-re-enable-territory-patterns/brief.md) and its worklog. This does not establish full network browser gameplay or real weak-device performance. 0011 remains 🔄 In progress until coder review closeout and the producer mover.

Filed one [pre-release verification task, 0532](../tasks/done/0532-verify-territory-patterns-before-release/brief.md), 🔲 Backlog, owned by fkit-coder, after 0011. It covers a full real local/authorized staging two-browser match (both views, actual capture/transfer, teams), representative weak physical-device steady and incremental rendering performance, memory if practical, and revisiting the unreproduced anomaly. Public cosmetic release (including free picker/pattern activation) and 0529 public paid activation wait for the verification gate. No production access or actual payments authorized.

⚠️ Priority 9 is append rank, NOT a merit ranking — flagged for owner confirmation.
**On merit this belongs directly below 0011**, because it takes the remaining release verification from 0011 and must precede public cosmetic activation. 0529 local planning and implementation remain eligible after 0011 closes and may proceed while 0532 is pending. 0481 still waits on the existing properly enabled IAP condition through 0529. P1–P3, including 0527's observation scope, and 0531 on Backlog retain their existing scheduling. No re-ranking or new work started.

## Addendum — 0011 local completion (2026-12-19 MSK)

P6 [0011](../tasks/done/0011-re-enable-territory-patterns/brief.md) is ✅ Done (agent-closed — not owner-verified), closed by Producer via `fkit-task-done` at Lead's request. Owner approved the [plan](../tasks/done/0011-re-enable-territory-patterns/plan.md) verbatim «Да, реализовать 0011 после 0008», then selected live in the Lead session, relayed by Lead, «Да, принять локальные проверки и завести проверку до релиза». [Review](../tasks/done/0011-re-enable-territory-patterns/review.md) Status `closed-out`; Round 2 Ready to merge (validation-gated), R1 and supplemental import regression resolved, zero new confirmed defects. Both passes used the same model. A different model is recommended for a broader second opinion. [Worklog](../tasks/done/0011-re-enable-territory-patterns/worklog.md): final 247/247 unit suites, 5,604 passed, one Docker-boundary skip; TypeScript, scoped lint, diff check, isolated post-fix build and browser smoke passed. Previous intermittent failures and retries remain recorded. Six further Solo matches, 24 timed samples, 5,812 pixel comparisons, zero mismatches; original two-pixel anomaly cause unresolved.

P9 [0532](../tasks/done/0532-verify-territory-patterns-before-release/brief.md) retains the owner-accepted deferred actual two-browser multiplayer match (both views, capture/transfer, team colors, incremental rendering), weak physical-device steady and incremental performance, memory if practical, and anomaly revisit. Public cosmetic activation, including free picker/patterns and paid offers, waits on this pre-release verification. P7 [0529](../tasks/backlog/0529-enable-yandex-iap-for-territory-patterns/brief.md) remains 🔲 Backlog, eligible for local planning/implementation after 0011. No production verification, deployment, public activation, actual payment or new work start.

## Addendum — 0529 bounded local verification ruling (2026-12-19 MSK)

Mark selected live in the Lead session, relayed by Lead, verbatim **«Да, принять локальную реализацию и повторить полный прогон в 0532»**. Bounded local verification accepted conditional on final code review. The earlier full run passed 247/247 suites before R1–R6; the three final post-R1–R6 runs passed 245/247, 246/247 and 245/247 suites. All targeted retries passed; one tenure-grant assertion also failed on exact HEAD. The individual causes remain unestablished and no clean full run of the combined post-R1–R6 source was obtained. Prior 92/92 DB tests, 11/11 local browser checks, local builds, TypeScript and scoped lint passed. See [0529 worklog](../tasks/backlog/0529-enable-yandex-iap-for-territory-patterns/worklog.md) for the evidence and limitations.

P7 [0529](../tasks/backlog/0529-enable-yandex-iap-for-territory-patterns/brief.md) remains 🔄 In progress; Lead is correcting the separately reproduced R7 defect, and local implementation verification awaits the R7 result and final review. P9 [0532](../tasks/done/0532-verify-territory-patterns-before-release/brief.md) remains 🔲 Backlog, with the exact current release candidate's full unit-suite PASS now required in addition to its existing multiplayer, weak-device and anomaly checks before public free/paid pattern activation. Real catalog approval, actual purchaser activation, deployed ownership/privacy and separate owner authorizations remain with 0529. Existing ranks and task dependencies retained; no additional task or release action authorized.

## Addendum — 0529 local implementation complete (2026-12-19 MSK)

P7 0529 is 🚧 Blocked — local implementation complete, awaiting 0532 and authorized catalog/purchaser verification. Three products at 499 Yan each are implemented locally with working defaults disabled, individual durable ownership and paid citizenship. [Review](../tasks/backlog/0529-enable-yandex-iap-for-territory-patterns/review.md) closed-out, Round 3 Ready to merge (validation-gated), all seven defects resolved; final R7 targeted 463/463, independent 352 tests plus 12 fixture cases, two production builds and 5/5 browser scenarios passed. The full-suite instability remains documented and its clean current-candidate run is deferred by owner ruling to 0532. See [worklog](../tasks/backlog/0529-enable-yandex-iap-for-territory-patterns/worklog.md). No real catalog, purchaser, deployment, or public activation evidence yet. P9 stays Backlog; task 0529 remains open.

## Addendum — 0532 verification complete (2026-12-21 MSK)

P9 0532 is ✅ Done (agent-closed — not owner-verified). [Review](../tasks/done/0532-verify-territory-patterns-before-release/review.md) closed-out with zero findings. The [verification record](../tasks/done/0532-verify-territory-patterns-before-release/worklog.md) shows 247/247 suites passed, 5,682 tests passed, one Docker skip and zero reported open handles after the approved test-only listener repair. All 395 production files matched R7. Two local two-browser matches ended with 50 and 99 opposing tiles captured respectively. All final samples matched without forced repaint. Mark accepted the throttled M4 Pro comparison and recurring transient paint differences. Weak physical performance, memory, cause and visible duration remain unverified. Docker was unavailable for a PostgreSQL rerun. Earlier 0529 results were 92/92 before R7.

The 0532 gate is discharged for this candidate. Relevant changes require fresh evidence including a full unit rerun. P7 0529 remains 🚧 Blocked — awaiting separately authorized catalog registration/approval, actual test purchase and deployed ownership/privacy checks. No production access, real catalog action, purchase or public activation authorized.

## Addendum — task 0547 added out of band (2026-12-24 MSK)

Mark requested a feature flag review via Lead. Filed one decision brief for the full inventory, per-flag recommendations and rollout order. The review adds no dependencies. The 0529 tester gate stays in place.

Mark confirmed the placement of 0547 with Lead on 2026-12-24 MSK — «Оставь P10». The task stays at P10.

## Addendum — task 0548 added out of band (2026-12-24 MSK)

Марк через Lead поручил собрать игровые переключатели в одном месте и перечислить используемые. 0548 отвечает за каталог в коде и сохранение поведения. Отчёт 0547 готовится параллельно.

⚠️ Priority 11 is append rank, NOT a merit ranking — flagged for owner confirmation.

По смыслу 0548 следует сразу за 0547. Каталог позволит находить потребителей каждого ключа перед будущим удалением флагов. Зависимостей между задачами нет.

## Addendum — tasks 0549–0553 added out of band, original plan (2026-12-24 MSK)

Марк через Lead выбрал «В текущий» для реализации [решений 0547](../tasks/done/0547-review-feature-flags-and-game-defaults/report.md). Первоначальное решение касалось оформления задач. Порядок выпусков и внешних проверок после итоговой оценки 0527 и проверки 0529 на основном выпуске — 0549, 0550, проверка каналов связи, 0551, 0552, 0553. Два выпуска Profile Server раздельны. 0552 ждёт проверки выпущенной 0551. Очистка ждёт всех соответствующих выпусков, проверки старых клиентов и аналитики. Выпуски, мониторинг, аналитика и консоль требуют отдельных разрешений. Сохранить тестовый режим 0529.

Марк через Lead, 24.12.2026 МСК — «Давай делать задачи 0549-0553 сейчас, мы обновим сервера в субботу, как планировали». На единый план ответил «Да, реализовать все пять локально по этому плану». 0549 — локальная работа начата 24.12.2026 15:14 МСК. Локальный порядок — 0549, 0550, проверка каналов связи, 0551, 0552, 0553.

Локальная работа только в `/private/tmp/geoconflict-0549-uktsnnvr/candidate` на базе 0548 с сохранением её изменений. Проверить каждый этап и сохранить версии для отката. Субботний выпуск — проверенный `e0e74817`. 0549 — постоянные гражданство и лобби с сохранением прав. 0550 — видео за XP без отдельного флага и с защитой от повторного начисления. 0551 — постоянные покупки без погашения. 0552 — создание профиля при входе без паузы, обновление скриптов и подготовка мониторинга. 0553 — очистка старых упоминаний в коде и локальная сверка ключей.

Новые выпуски, рабочий мониторинг и удаление ключей Яндекса — только после итоговой оценки 0527, проверки 0529 на основном выпуске и отдельного согласования Марка. 0552 выходит после проверки выпущенной 0551. Удаление правил ждёт проверки всех четырёх выпусков, старых клиентов и аналитики.

0549

⚠️ Priority 12 is append rank, NOT a merit ranking — flagged for owner confirmation.
**On merit this belongs directly below 0529**, because the 0529 purchase checks are the baseline for changing citizenship and lobby visibility together.

0550

⚠️ Priority 13 is append rank, NOT a merit ranking — flagged for owner confirmation.
**On merit this belongs directly below 0549**, because the offer uses the citizenship status checks established there.

0551

⚠️ Priority 14 is append rank, NOT a merit ranking — flagged for owner confirmation.
**On merit this belongs directly below 0550**, because the client checks precede isolated Profile verification.

0552

⚠️ Priority 15 is append rank, NOT a merit ranking — flagged for owner confirmation.
**On merit this belongs directly below 0551**, because the 0551 snapshot supplies the baseline for isolated login checks.

0553

⚠️ Priority 16 is append rank, NOT a merit ranking — flagged for owner confirmation.
**On merit this belongs directly below 0552**, because the final check follows the combined release checks and retirement of old clients.

24.12.2026 МСК — 0549–0553 In progress. Локальная реализация завершена. Общий итоговый Jest проверяет Lead отдельно. Проверка выпуска и внешние операции ждут отдельного согласования Марка.

## Актуальный план выпуска — 24.12.2026 МСК

**Решение Марка через Lead, 24.12.2026 МСК.** «Закрой эти задачи, добавь в следующий спринт задачу по проверке». После записи In progress выше закрыта только локальная реализация 0549–0553. [Общий прогон Lead](../tasks/done/0553-retire-obsolete-yandex-game-flags/worklog.md) на отдельном кандидате дал 246/246 наборов, 5 623 теста и 109/109 проверок PostgreSQL. Результат на проде не подтверждён.

Все незавершённые этапы плана ниже переданы в [0555](../tasks/backlog/0555-verify-combined-release-and-retire-yandex-flags/brief.md) (Sprint 12, Backlog). Предрелизные проверки идут по готовности до старта Sprint 12. В 0555 самостоятельно подготовить замену #16 и собрать данные 0529, проверить точную версию, откат, мониторинг и работу после выпуска, затем сверить ключи и при отдельном разрешении вывести лишние правила. 0528 и 0529 закрываются независимо от 0555.

Марк через Lead, 24.12.2026 МСК — «я не хочу создавать отдельную ветку, всё будет в текущей ветке и будет обновлено на сервак вместе с другими изменениями». Начат перенос общего проверенного кандидата 0548–0553 в основную рабочую ветку `fkit-codex-2` поверх `e0e74817`, без отдельной ветки и без коммита. По указанию Марка прежние два выпуска Profile 0551 и 0552 заменены общим выпуском 0529+0548–0553. Выпуск требует отдельного согласования. Внешних операций по этому решению не проводили.

Порядок проверок сохраняется. 0549 → 0550 → каналы связи → 0551 → 0552 → 0553. Два снимка 0551 и 0552 остаются для изолированных проверок. На точной версии повторить применимые проверки 0532 и полный прогон unit. После финального итога 0527 за 19–25 декабря UTC сверить фактическую прежнюю версию Profile, сохранить её для отката с отключённым погашением постоянных покупок и отдельно проверить паузу создания профилей при входе. При активной паузе или неизвестном режиме остановиться. По [плану мониторинга 0552](../tasks/done/0552-remove-profile-login-creation-switch/monitoring.md) по шагу 4 задачи 0555 после отдельного разрешения Марка до выпуска перевести #16 с удаляемой метрики `geoconflict.profile.login.create_enabled` на другой проверенный сигнал и проверить доставку. Мониторинг пока без изменений.

После отдельно разрешённого выпуска на новой версии повторно проверить 0529 в тестовом режиме. Проверить квадрат предпросмотра и выбор узоров при запуске и после матча по [п. 10 задачи 0555](../tasks/backlog/0555-verify-combined-release-and-retire-yandex-flags/brief.md#verification-steps). Сверить SDK обеих групп с v27, каталог, цену и валюту (цель 499 Yan), тестовую покупку, выдачу, приватность, восстановление и применение. При открытом вопросе остановиться. Удалять флаги 0553 в консоли только после проверки общего выпуска, ухода старых клиентов и завершения зависимостей аналитики. Доступ к удалённым системам, выпуск, проверки на проде, настройки, мониторинг, аналитика, консоль, публикация, удаление правил, реальные покупки и публичная продажа требуют отдельных разрешений Марка.

## Addendum — 0528 moved (24.12.2026 MSK)

24.12.2026 МСК Марк через Lead решил перенести 0528 из Sprint 11 P3 в Sprint 12 P2. «Перенеси задачу в следующий спринт». [0528](../tasks/backlog/0528-standardize-uptrace-profile-monitors/brief.md) остаётся в Backlog и ждёт записанного итога 0527 с любым вердиктом. Согласование #16 по плану 0555 проходит до общего выпуска, даже если Sprint 12 ещё не начат.

## Уточнение условий старта 0528 и закрытия Sprint 11 — 24.12.2026 МСК

Марк через Lead, 24.12.2026 МСК — «Перенеси 0528 в следующий спринт (мы сделаем её после обновления сервера), а текущий спринт закончим, когда обновим сервер и проверим все задачи из текущего спринта, которые ждут этого».

Sprint 11 закрыть только после обновления серверов в общем выпуске 0529+0548–0553 и завершения всех оставшихся проверок спринта, включая итог 0527, проверку 0497 и повторную проверку 0529 на новой версии. Итог 0527 сам по себе не засчитывает 0497. При нехватке доказательств по 0497 требуется решение Марка.

0528 стартует только после общего выпуска и записи итога 0527 с любым вердиктом. 0555 самостоятельно до старта Sprint 12 ведёт подготовку, по шагу 4 и плану 0552 проверяет замену #16 и после отдельного разрешения переключает сигнал до выпуска. Итог передаёт в 0528 для последующей унификации #13–16.

## Addendum — 0531 moved from Backlog (24.12.2026 MSK)

Марк через Lead, 24.12.2026 МСК — «Давай займёмся задачей 0531 - скажи мне какие там сейчас стоп-слова и как работает логика, переведи задачу в текущий спринт».

[0531](../tasks/backlog/0531-investigate-in-match-display-name-stop-list/brief.md) перенесли в Sprint 11 со статусом 🔲 Backlog. На этом этапе план исследования ждал согласования.

⚠️ Priority 17 is append rank, NOT a merit ranking — flagged for owner confirmation.
**On merit this belongs directly below `0527`**, because Mark requested the filter investigation now and planning can proceed alongside daily monitoring while the release checks wait.

### Расширение 0531 после исследования — 24.12.2026 МСК

Марк через Lead поручил «Можешь подготовить список стоп-слов для русского языка и добавить его в игру?» Работа по 0531 разрешена сейчас. Подготовить список и расширить общий фильтр для отображения ников других игроков в матче и предупреждения модератору. Сохранить английский фильтр, собственное отображение, ввод и сохранение ника. Без новых интерфейсов, изменений лобби и проверки прав. Выпуск вне задачи.

P17, 🔄 In progress. Зависимостей и блокировок нет. 24.12.2026 fkit-coder начал реализацию 0531 по прямому запросу Марка через Lead. Марк поручил команде выбрать слова. Покажем ему итоговый список и правила срабатывания фильтра для проверки. Согласовывать каждое слово до реализации не требуется.
