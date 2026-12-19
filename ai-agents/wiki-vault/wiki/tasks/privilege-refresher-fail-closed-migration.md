# PrivilegeRefresher fail-closed migration

**Source**: `ai-agents/tasks/done/0008-privilege-refresher-fail-closed-migration/brief.md`
**Status**: done (agent-closed — not owner-verified)
**Sprint/Tag**: Sprint 11, P5 · task 0008

## Goal
Apply ADR-102’s pre-committed fail-closed migration after paid citizenship met its any-paid-entitlement trigger in September 2026. Preserve ordinary play and confirmed ownership under ADR-129 while failing closed on unavailable paid appearance. Accepted local 0009 findings and locally completed 0530 trusted exact-pattern ownership were prerequisites.

## Key Changes
Owner-approved local implementation recorded on 2026-12-19 MSK. Source: `ai-agents/knowledge-base/decisions/adr-102-privilege-refresher-fails-open.md` — `Amendment — 2026-12-19 MSK` (0008 local implementation).

- Each worker's `src/server/PrivilegeRefresher.ts` uses 15 s startup grace, 5 s retries (0/5/10 s plus shared sub-second jitter), a 3 s total headers/body request budget and regular refresh (180 s default plus jitter) after success or grace expiry. Concurrent loads share an in-flight promise. Anchors: `STARTUP_GRACE_MS`, `STARTUP_RETRY_MS`, `REQUEST_TIMEOUT_MS`, `refreshNow`.
- `src/server/Privilege.ts` — `DefaultAppearancePrivilegeChecker` permits ordinary join with empty cosmetics and resolves no pattern until valid catalogue data exists, including throughout grace and after expiry. Even approved free selections need rendering data. Missing, disabled or unverified paid selections fall back to default; valid catalogue data requires separate trusted authorization for paid use.
- `src/server/PrivilegeRefresher.ts` — `CosmeticsSchema.safeParse`, `new PrivilegeCheckerImpl`: retain the last known-good validated checker after HTTP/network/body/JSON, schema, pattern decode/key mismatch or timeout failures. Missing individual entries use default appearance.
- `warnIfUnavailable`, `recordFailure`, `reportedUnavailable`: each worker warns `No valid cosmetics catalogue; using default appearance` at grace expiry and later failed regular refreshes without a checker; failure reasons are deduplicated. First successful load after failure logs `Privilege checker recovered after cosmetics fetch failure` and clears the failure state.
- Retain 0530 Q5/Q6 and ADR-129: verified exact paid admission, valid bound authorization through roster fixation, fresh authorization for new session/account/match, frozen started-match appearance and ordinary reconnect under existing identity rules. Temporary fallback preserves durable ownership without repurchase. Six candidates remained disabled at 0008 completion; valid-catalogue legacy colors and flag suppression continued.

## Outcome
- **Local closure, 2026-12-19 MSK:** Done (agent-closed — not owner-verified). Full `npm test` 244/244 suites, 5,572 passed, 1 Docker secret-boundary skip (5,573 total); flag SVG test returns early. Focused 6/6 suites, 100/100 tests passed; TypeScript, scoped ESLint and diff checks passed. Recorded evidence in the brief `2026-12-19 MSK — local completion` and ADR-102 dated amendment. Review closed-out, Round 1 **Ready to merge**, zero confirmed defects. Primary and fresh adversarial passes executed local checks/probes, both `gpt-6.2-sol`. Both passes used the same model. A different model is recommended for a broader second opinion.
- **Delivery limits:** production deployment, actual worker processes, live-server/browser behavior, DB integration, remote telemetry delivery/monitor configuration, Docker and full unscoped lint remain outside recorded verification. No public activation. Current upstream runtime/traffic/egress/geography UNKNOWN. ADR-102 conditional acceptance and closeout shield expired; ADR-129 remains accepted.
- **Next dependency:** 0011 is locally Done (agent-closed — not owner-verified); 0529 Backlog is eligible for local work, and 0532 Backlog P9 gates public free and paid pattern activation. Actual paid products and purchaser verification remain in 0529. Independent 0527 weekly observation and its 0497/0528 dependencies remain in force. Source: `ai-agents/sprints/sprint-11.md` — `Addendum — 0011 local completion`.

## Related

- [[decisions/adr-102-privilege-refresher-fails-open]] — dated implementation amendment and trigger
- [[decisions/adr-129-preserve-confirmed-entitlements-and-degrade-paid-goods-safely]] — standing paid-goods policy
- [[decisions/sprint-11]] — P5 done and P6 implementation underway
- [[tasks/multiplayer-pattern-ownership]] — 0530 trusted authorization and continuity
- [[tasks/upstream-api-and-pattern-entitlements]] — 0009 accepted findings and residuals
- [[systems/player-infrastructure]] — identity, cosmetics and per-worker fallback
- [[systems/telemetry]] — worker warning and recovery signal
- [[tasks/cosmetics-serving]] — earlier cosmetics-serving fix and historical fail-open behavior
- [[tasks/territory-patterns]]
- [[tasks/territory-patterns-yandex-iap]]
