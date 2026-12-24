# Durable Items Base: Entitlements Migration, Item Grant Branch, Private Ownership, Already-Owned Refusal — B4 (task 0496)

**Source**: `ai-agents/tasks/done/0496-durable-items-base-entitlements-migration-item-grant-branch-private-ownership-and-already-owned-refusal-b4/brief.md` (`plan.md`, `review.md`, `worklog.md` in the same folder read as supporting evidence)
**Status**: done (agent-closed — not owner-verified)
**Sprint/Tag**: Sprint 9, rank 25 (ADR-035 append rank; on merit directly below `0495`) / task `0496` / build B4 of the shared purchase flow

> **2026-12-19 MSK — 0009 findings and 0530 completion:** B4 provides durable ownership and verified owner view. At 0009 findings Worker checked legacy flares before async Profile resolve, without item ownership. [[tasks/multiplayer-pattern-ownership]] closes that local gap using B4, vouch and internal authentication for exact-item multiplayer authorization before roster fixation; the full list stays private. All six candidates disabled at 0530 completion, no production proof. 0008 catalog hardening is locally Done (agent-closed — not owner-verified), production deployment/validation outstanding; 0011 is locally Done (agent-closed — not owner-verified). Source: `ai-agents/knowledge-base/reports/2026-12-19-0009-upstream-api-and-pattern-entitlements-findings.md` §3.1–3.3; [[tasks/upstream-api-and-pattern-entitlements]]; `ai-agents/tasks/done/0530-enforce-pattern-ownership-from-profile-in-multiplayer/brief.md` — `Status` and `What to build`.

> **2026-12-19 MSK — 0529 local implementation complete, Blocked:** [[tasks/territory-patterns-yandex-iap]] reuses migration 010 for three exact durable products (`territory_pattern_diagonal`, `territory_pattern_mountain_ridge`, `territory_pattern_circuit_board`), each intended at 499 Yan with full paid citizenship. Independent sale and paid-design activation defaults false. Local enabled verified-owner 409, signed recovery after withdrawal, idempotent grants, account separation, unverified profile/inbox privacy (including R5 read counts) and receipt-race handling tested. Post-R1–R6 isolated PostgreSQL 92/92 passed; R7 client corrections reviewed and tested subsequently. No clean current full-unit PASS; 0532 gates public free/paid activation, real catalog and purchaser verification and deployed privacy remain outstanding under 0529. The separate B4v 0497 remains blocked on 0527. Source: 0529 `brief.md` — `2026-12-19 MSK — local implementation complete`; sibling worklog and review (see task page).

> **2026-12-19 MSK** — [[tasks/entitlements-privacy-live-check]] (0497) moved to [[decisions/sprint-11]] P2 and remains blocked on 0527 (P1). See `ai-agents/sprints/sprint-11.md` — `waiting on server-metrics verification in 0527`.

> **2026-11-05 update:** [[tasks/entitlements-privacy-live-check]] (0497) is blocked on 0523 after 0522 build/deploy. Migration and fresh confirmed GET are owner-reported PASS; original unverified-read and test purchase checks remain NOT RUN. Older backlog references below are historical. Source: `ai-agents/tasks/backlog/0497-verify-0496-live-entitlements-migration-applied-and-ownership-stays-private-after-the-b4-deploy/brief.md` — `2026-11-05 — owner-approved acceptance and dependency amendment`.

> 🚀 **2026-10-28 sync (`7a2ef92`) — DEPLOYED 2026-10-27** in profile **`0.0.165-profile.1`**; migration `010` applied
> 14:04:45 UTC. ⚠️ At boot (14:04:36 UTC) the API logged 2 `entitlements lookup failed: relation "player_entitlements"
> does not exist` errors ~10 s before the migrations were recorded; none since → task `0517` on the Backlog board
> ([[tasks/stop-consuming-profile-box-live-check]]). Live check B4v `0497` is still `🔲 Backlog` on [[decisions/sprint-9]].

> ✅ Closed 2026-10-26. Plan owner-approved 2026-10-24 (OP-1 *"After B2 is done"*, OP-2 *"Leave it alone"*, OP-3
> *"Accept it"*). `npm run test:integration` 14 suites / 203 tests green (`010` applied); `npm run test:scripts:docker`
> 55 passed (13 tables, fingerprint identical); full `npm test` 5042 green on a re-run (run 1: one untraced failure in
> the untouched `tests/server/MasterFeedbackRoutes.test.ts` — now `0500`).
> 🏗️ **2026-10-26 sync (`4e9160a`): committed in `a3c32b4`; `git tag --contains` → none ⇒ NOT deployed.** Live check:
> `0497` (B4v, Sprint 9, `🔲 Backlog`).

## Goal

The generic base for items you buy once ("durable items"), built **standalone** — no real item id exists yet; tested
with a test-only product string that is **not** added to `PAYMENT_PRODUCT_IDS`.

## Key Changes

- **`migrations/010_player_entitlements.sql`** — table `player_entitlements`, PK `(player_id, product_id)`, FK to
  `players` with cascade. Number = next free after `0491`'s `009`.
- `PaymentsRepository.ts` — `durableItemGrant()` factory (`INSERT … ON CONFLICT DO NOTHING`), `listEntitlements()`,
  a registry seam for tests, the item inbox template, ordered post-grant sends.
- `Routes.ts` — `entitlements` read for `GET /v1/profile` and login; **`/intent` → 409 `already_owned`** via the pure
  `intentRefusal(kind, isOwned, callerVerified)` — only for a **verified** caller who owns the item.
- `src/core/profile/PlayerProfile.ts` — optional `entitlements` on the owner (verified) view schema only.
- `PublicProjection.ts` — the unverified view never carries `entitlements` and drops item-purchase inbox messages
  (a "your item is ready" message would also reveal "paid").
- `PlayerProfileView.ts` parses `entitlements` (missing ⇒ unknown, `null`); `CitizenshipCard.snapshot()` fills it.
- **Restore drill**: `verify.sql` and the runbook now cover **13 tables** (`player_rewarded_match_xp` from `009`,
  `player_entitlements` from `010`).

## Outcome

- Ownership is **private** (owner OD-2, *"Private (Recommended)"*) — ADR-116 Decision 4 unchanged.
- ⚠️ **Accepted residual at B4 completion:** the `/intent` 409 route path was deferred to the first item build;
  B4 pins the rule as the pure function (8 cases). 0529 now covers the enabled verified-owner refusal locally; deployed verification remains open.
- ⚠️ **Deploy order:** profile box only after `0491`'s migration `009`. The live restore drill must **STOP** before
  seeding on a box missing `009` or `010` (runbook warning).
- Blocks `0497`, and with `0495` the item builds `0486`, `0010`, `0011` (owner OD-3).

## Related

- [[tasks/multiplayer-pattern-ownership]] — local B4 ownership integration; 0497 live verification remains independent
- [[tasks/entitlements-privacy-live-check]] — 0497 amended verification

- [[systems/shared-purchase-flow]] — the flow
- [[tasks/shared-purchase-flow-design]] — task `0484`, the spec (OD-2)
- [[tasks/purchase-grant-registry]] — task `0492` (B1), the registry this adds a branch type to
- [[tasks/guest-log-in-and-buy]] — task `0495` (B3)
- [[tasks/rewarded-match-xp-grant-route]] — task `0491`, whose migration `009` must deploy first
- [[decisions/adr-116-verified-login]] — Decision 4, extended to item ownership
- [[systems/player-profile-store]] — the store and the restore drill
- [[tasks/profile-backup-restore-reproof-006]] — the drill's table inventory (now 13)
- [[decisions/sprint-9]] — the board (rank 25); `0497` at 26
- [[tasks/stop-consuming-profile-box-s1]] — task `0506`, 2026-10-26: durable items are never consumed either; this code now deploys with S1 (owner: *"Hold it"*)
- [[decisions/adr-129-preserve-confirmed-entitlements-and-degrade-paid-goods-safely]] — ADR-129, standing policy for confirmed entitlements and safe paid-goods fallback.
- [[tasks/territory-patterns-yandex-iap]]
