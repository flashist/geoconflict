# Review — 0522-measure-profile-privacy-and-committed-purchase-grants-on-the-profile-server

Task: ai-agents/tasks/done/0522-measure-profile-privacy-and-committed-purchase-grants-on-the-profile-server/brief.md
File(s) under review: 0522 working tree against 427d61c4: profile-server observer, routes, payments repository, telemetry, server wiring, changed unit/integration tests and task worklog
Status: closed-out
Coverage: reasoning-only second opinion — Round 2, codex-cli 0.174.0, gpt-6.1-terra, read-only, exit 0; both passes inspected source, neither ran tests. Hermes reviewer and post-fix coder: gpt-6.2-astra. Verdict: changes requested — one low test defect (R7), none blocking. R1–R6 original failure conditions addressed. R5's pending marker predates relayed PostgreSQL 242/242. Owner accepted testing: targeted 247/247; default 5470 passed, 3 failed, 0 skipped (exit 1); the three passed individually without changes. No cause established.

## Reviewer findings
| # | Round | Sev | Location | Claim |
|---|---|---|---|---|
| R1 | 1 | medium | src/profile-server/Telemetry.ts:411 (`new Proxy(metrics, …)` ) | With a frozen recorder, method access throws TypeError before the wrapper's try. Even HTTP finish can throw. Guard without proxying the recorder's own immutable properties; exercise the finish path with a frozen recorder. |
| R2 | 1 | low | src/profile-server/Routes.ts:886 (`profileContext`) | Verification is already known after resolveCaller, but a missing profile or close during later reads records unknown. Capture the verification enum when established, independently of projection context; likewise for login after verification. |
| R3 | 1 | medium | tests/profile-server/RouteMetrics.test.ts:49 (`/v1/login`); tests/profile-server/ProfileObservation.test.ts:67 (`JSON.stringify(body)`) | R1 plan §6 requires successful eligible GET/login and real Express serializer checks. GET here returns 401, login uses unwired payments, and the helper receives already-serialized strings; wrong eligibility, lookup origin or pre-serialization classification can pass. |
| R4 | 1 | medium | tests/profile-server/RouteMetrics.test.ts:74 (`parser_rejected`) | Only parser rejection asserts the real complete request counter. Plan §6 requires branch/denominator and telemetry-failure checks: wrong labels for grant/replay/race/429/503 or incorrect counts can pass existing HTTP assertions; exporter-failure isolation is also unproved. |
| R5 | 1 | medium | tests/integration/PaymentsRepository.it.test.ts:173 (`no players row to flag`) | The rollback case fails before changing flags, with no intent or recorder. It does not prove plan §6's rollback of a fresh receipt and changed flags, unused intent, and one precommit_failure observation on the same attempt. |
| R6 | 1 | low | worklog.md § Verification evidence | “Integration NOT RUN” and “Final full-suite run: 5459 passed, 2 failed” describe older runs. Preserve that history but distinguish the relayed 5461/5461 default and serial PostgreSQL 16 241/241 across 15 suites; prior 0496 403 did not recur, cause not established. |
| R7 | 2 | low | tests/integration/PaymentsRepository.it.test.ts:129 (`?.usedAt).not.toBeNull()` ) | The lost-COMMIT-ack test passes its used-intent check if findIntent returns null: optional chaining yields undefined, which is not null. Assert an existing intent with a populated usedAt so disappearance fails. This affects the test, not evidence of a production grant failure. |

## Coder response
| # | Verdict | Defect / Frontier | Action | Status |
|---|---|---|---|---|
| R1 | CORRECT | Defect | Isolated facade target; frozen throwing recorder exercised through HTTP finish. | ✅ done |
| R2 | CORRECT | Defect | Captured verification at GET/login resolution; exercised missing profile and paused login. | ✅ done |
| R3 | CORRECT | Defect (required tests) | Exercised eligible GET and existing/created login via real Express replacer/toJSON; checked origin and read counts. | ✅ done |
| R4 | CORRECT | Defect (required tests) | Added exact complete outcomes, separate reconcile/attempt counts, abort and recorder/exporter failure checks; targeted suite passed. Full default has an unresolved empty-reconcile 401. | ✅ done |
| R5 | CORRECT | Defect (required test) | Late precommit rollback test added; prior relayed PostgreSQL 16 integration run (242/242) supersedes the earlier proof-pending note. Not rerun for R7. | ✅ done |
| R6 | CORRECT | Defect (documentation) | Separated historical worker results, relayed pre-fix runs and current post-fix evidence in the worklog. | ✅ done |
| R7 | CORRECT | Defect (test only) | Required a string usedAt so a missing intent or null timestamp fails. Named lost-COMMIT-ack case passed once on fresh PostgreSQL 16; 34 filtered, exit 0. | ✅ done |

## Accepted residuals (shared, do-not-re-litigate)
