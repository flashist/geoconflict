# Review — 0532

Task: ai-agents/tasks/done/0532-verify-territory-patterns-before-release/brief.md
File(s) under review: tests/util/withSupertest.ts and 22 migrated suites under tests/{profile-server,server,integration} against /private/tmp/0529-r7-final-gm0o58df/copy
Status: closed-out
Coverage: both reviewers measured — primary Codex 0.179.0 focused Jest exit 0, 844/844 plus loopback probes. Fresh fkit_adversarial Codex exit 0, node -e stubbed transport probe passed 115 requests, two bind failures and 18 closures. Child CLI version unreported.

## Reviewer findings

| # | Round | Sev | Location | Claim |
|---|-------|-----|----------|-------|

### Round 1 — primary checkpoint before independent dispatch, 2026-12-21 MSK

- No confirmed defect in the listener migration. Approved plan blob `9cf9407d30b46f5ff38d69a6e1b3a95b97c580d3`. R7 and checkout HEAD `e752b3ad2a1c946864f5fe1069c50d2848d37a59`. R7 copy matched 1,771/1,771 recorded hashes. All 22 worker originals matched R7 byte for byte. Of 1,986 recovery inputs only these 22 suites changed. One new test helper. Both worker SHA-256 lists matched, index diff empty. No production, configuration, dependencies, retry or deadline policy changes.
- Re-ran `compare-final.cjs`, `chains.cjs` and integration `compare.cjs`. Unit 335 original request sites, 351 wrappers, 339 expression chains plus 12 block callbacks, same 844 expanded names. Independently inspected normalized AST differences and custom paths. Shared 400 retains three distinct expected bodies. One listener per 100/70/3 loop, separate calls in ten-way race and both 2,000 ms deadlines retained (`tests/profile-server/Routes.test.ts:919` timeout adapter and `:1170` Promise.all). Six integration files matched after adapter normalization, 90 original sites and 109 static declarations. Checked native status/body dispatch at `tests/integration/NameChange.it.test.ts:129` (`checkedRequest`) and independent listeners in races.
- Independent Node 24.13.0 run under local-only policy excluding occupied TCP ports, 32/32 map entries matched. `npm --ignore-scripts test -- --runInBand --runTestsByPath` with 16 paths from `/private/tmp/0532-unit-MtNO2sJP/paths` exited 0, 16/16 suites, 844/844 passed in 10.406 s, zero skipped. Same two process MaxListenersExceededWarning messages as prior run. No open handles reported. Nested sandbox initially denied startup (71), scoped isolated run succeeded.
- Re-ran both worker probes. 16/16 forced conflicts rejected, 48/48 requests routed correctly, zero competitor hits, 64/64 servers closed with zero connections across success, wrong status, reset and callback throw. Separately forced an occupied port during the actual helper bind in memory. EADDRINUSE propagated before callback, no bound socket. Initial zero-listener assertion failed on Node's built-in setupConnectionsTracking. Compared with a fresh server, same listening handler and zero error handlers, exit 0. See `tests/util/withSupertest.ts:11` (`once`) and `:14` (`finally`).
- NameChange synthetic 4/4, including parallel success, deliberate wrong status/body rejection and four closed listeners. PostgreSQL integration unexecuted, Docker socket absent and no local Postgres tools found. Full run delegated. No inference about all historic failures, device or paint decisions, or release readiness.

### Round 1 — consolidated result

- ✅ Ready to merge for this test-only delta. Zero novel findings, zero suppressed. Recommend coder closeout of the review. No product or release authorization.
- Reviewer and independent read-only adversarial reviewer both used `gpt-6.3-astra` (session metadata and dispatcher provenance). Both passes used the same model. A different model is recommended for a broader second opinion.
- Second pass reported no significant issues. It ran the comparison scripts and measured native expectations and rejection propagation with stubbed transport, peak concurrency 10, zero remaining listeners. No sockets, Jest or DB in that pass. Primary confirmed deliberate rejection handling at `tests/profile-server/ErrorHandler.test.ts:290` (`then` on the partial response).
- Worker evidence in `/private/tmp/0532-unit-MtNO2sJP` and `/private/tmp/0532-integration.l4lRvBwj`. TypeScript and scoped lint recorded exit 0. The Prettier delta for `tests/server/Master.test.ts` matched the R7 formatting differences exactly after removing hunk locations. No new formatting failure.
- Delegated full unit run finished during review. Verified `/private/tmp/0532-final-PD1SfADb` results.txt, full.log and full.json, exit 0, 247/247 suites, 5,682 passed, 0 failed, one Docker boundary skip of 5,683 in 136.453 s. Two existing process listener warnings. Before/after inputs, dependencies, repair, source and index manifests identical. All 23 reviewed files match that run. PostgreSQL remains unmeasured.

## Coder response

| # | Verdict | Defect / Frontier | Action | Status |
|---|---------|-------------------|--------|--------|

2026-12-21 MSK — Round 1 closed. Zero findings, zero suppressed, no response rows or fixes required. The reviewed 23 files match the full unit PASS. PostgreSQL after migration remains unverified. The following owner decisions concern the 0532 verification gate only.

## Accepted residuals (shared, do-not-re-litigate)

Mark, live structured choices relayed by Lead on 2026-12-21 MSK, recorded in `brief.md` § Status (“owner dispositions on local evidence”).

- Weak device substitute — What: «Да, принять локальный замер и зафиксировать ограничение». Accept the M4 Pro CPU-throttled measurements for this candidate. Physical performance and memory remain unverified. · Why (structural): No weak device available. The owner accepted the local comparison despite higher repaint cost and inconclusive FPS variation instead of waiting for hardware. · Re-raise only if: relevant rendering or workload changes invalidate the comparison, or new device, memory or timing evidence shows material degradation.
- Transient incremental paint — What: «Да, принять наблюдаемое расхождение и зафиксировать остаточный риск». Accept the observed temporary interior and border differences. Visible duration and original cause remain unknown. · Why (structural): Both completed matches settled without forced repaint. The owner accepted this bounded risk without requiring a renderer change or a proven cause. · Re-raise only if: differences persist after settling, new evidence shows greater visual impact, or relevant ownership or paint changes invalidate these samples.
