# Worklog — 0522-measure-profile-privacy-and-committed-purchase-grants-on-the-profile-server

## Progress
Local R1 implementation; no commit, push, deployment, or closure. Scope: src/profile-server/{Telemetry,Server,Routes,PaymentsRepository,ProfileObservation}.ts; tests/profile-server/{Telemetry,RouteMetrics,PaymentsRoutes,PaymentsRepository,ProfileObservation}.test.ts and tests/integration/PaymentsRepository.it.test.ts.

## Owner-decision log
Process-review under the driver’s relayed 2026-12-03 plan-R1 approval (not independently verified). All six findings verified CORRECT; no frontier or reopened decision. R1: isolated frozen recorder properties behind an independent proxy target; localized no-throw facade required by §5. R2: captured the established GET/login verification before later reads; §3 labels only, no authentication change. R3: added eligible GET and existing/created login assertions using the real Express replacer and toJSON, including lookup origin and read counts; named §6 test gap. R4: added complete branch, abort, reconcile denominator, sync-recorder and async-export failure assertions; named §6 test gap, no payment policy change. R5: added a test-local forwarding client that fails after the real intent update to check all rolled-back state and exactly one precommit_failure; explicitly required §6 PostgreSQL case. R6: appended dated-by-sequence verification evidence rather than replacing earlier runs; documentation only.
R7 only, live owner approval relayed by fkit-lead via clarify (2026-12-04), not independently verified. Verified CORRECT: a missing intent yielded undefined and passed not.toBeNull(). Applied the exact approved one-line string assertion; mechanical, test-only, no production change.

## Problems encountered

## Lessons learned

## Open questions

## Review ledger

## Verification evidence
Five targeted suites passed, 235 tests. TypeScript, changed-file lint, formatting and diff checks passed. Final full-suite run: 5459 passed, 2 failed (SessionRoutes missing-player intent; RouteMetrics query-suffix case), open TCP handle. Integration NOT RUN: documented throwaway container absent; destructive schema reset not attempted against an unidentified database. Independent stateful review pending.
Run order matters. The original 5459/5461 and integration NOT RUN above describe the initial worker only. Later PRE-FIX results relayed by lead: targeted 235 passed, default 5461/5461, serial PostgreSQL 16 241/241 across 15 suites. Prior 0496 403 did not recur in that run; cause not established. POST-FIX this worker: first targeted run on Node 22.19.0 had 2 suffix status mismatches (244 passed); on supported Node 24.13.0 final targeted 247/247 in five suites. Final full default serial: 5472 passed, 1 failed (PaymentsRoutes verified empty reconcile, expected 200, received 401); cause not established. tsc --noEmit, changed-TS ESLint/Prettier and git diff --check passed. No new DB run authorized: R5 implemented but not behaviorally verified. No production or live checks. Prior reviewer coverage remains PARTIAL (same reported model, Codex reasoning-only).
R7: ran the lost COMMIT acknowledgement case exactly once via the integration script, by file and test name. Fresh loopback-only PostgreSQL 16: effective database, role, cluster identifier and version matched the owned container before schema reset. 1 selected test passed, 34 skipped by filter, exit 0. Removed only the owned container and its tmpfs data; verified container absent and former listener refused connection. No retry or full-suite run. R5's historical proof-pending note is superseded by the prior relayed 242/242 PostgreSQL result, not today's run. Owner accepted the prior default run (5470 passed, 3 failed, exit 1) plus separate passes of those three cases; not a single green full run, cause undetermined.

## Verification steps

## Files touched

## Residuals and deferrals
0523: geoconflict.profile.responses → geoconflict_profile_responses; geoconflict.profile.projections → geoconflict_profile_projections; geoconflict.profile.payments.complete.requests → geoconflict_profile_payments_complete_requests; geoconflict.profile.payments.grant_attempts → geoconflict_profile_payments_grant_attempts. Full label enums, UTC windows and denominator recipe in unchanged R1 plan §§3–7. Use reset-aware daily totals across instances restricted to deployed service.version and geoconflict-profile. Do not sum rates or cumulative snapshots. Privacy denominator: finished unverified GET with positive eligibility; partition ownership, unknowns and aborts separately. New citizenship: committed fresh citizenship receipt from complete/reconcile, unpaid before and paid_citizen after. Never add complete/reconcile counts to repository counts. Lost ACK, export failure, crash, missing series, browser receipt and later ownership are not verified. 0523 and 0497 remain open; no live checks.

## Recommended follow-up tasks

## Commit state
