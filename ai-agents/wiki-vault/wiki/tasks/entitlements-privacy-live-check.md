# Verify 0496 live: entitlements migration and ownership privacy

**Source**: `ai-agents/tasks/backlog/0497-verify-0496-live-entitlements-migration-applied-and-ownership-stays-private-after-the-b4-deploy/brief.md`; `ai-agents/tasks/backlog/0497-verify-0496-live-entitlements-migration-applied-and-ownership-stays-private-after-the-b4-deploy/worklog.md`
**Status**: in-progress *(blocked)*
**Sprint/Tag**: Sprint 11 · task 0497 · P2 (former Sprint 9 append rank 26)

**2026-12-19 MSK** — The owner moved 0497 from Sprint 10 P1 to Sprint 11 P2. It remains blocked on verification by **0527** (Sprint 11 P1, Backlog at transfer). Closing 0523 by transfer granted no waiver or automatic unblocking. See the 0497 brief at `Owner approved moving 0497`.

**2026-12-19 MSK — sprint start:** `0527` is now in progress; `0497` remains blocked. Source: `ai-agents/sprints/sprint-11.md` — `Addendum — Sprint 11 started`.

**2026-12-04 carryover:** The December 4 addendum to [[decisions/sprint-10]] listed 0523 as the blocker at that time. The November same-sprint exception below is historical placement. `0522` build and profile release are not `0523` results. The two PASS reports remain owner reports; manual checks 3/4 were not run. Source: `ai-agents/sprints/done/sprint-10.md` — `Addendum — 2026-12-04`.

## Goal
Verify the B4 migration and ownership privacy, preserving owner-run checks and applying the owner-approved 2026-11-05 replacement criteria to the remaining acceptance.

## Key Changes
The owner approved same-Sprint-9 tasks 0522 and 0523 as an exception to the next-sprint verification rule, and approved replacing remaining acceptance while keeping 0497 open until the verification originally assigned to 0523 is complete. At that point 0497 was **blocked** on 0523, which awaited 0522 and its deployed metric arrival; original 0496/0506/0510 and deploy dependencies remain. No TOP NEXT or implementation approval follows. Source: `brief.md` — search for `2026-11-05 — owner-approved acceptance and dependency amendment`.

## Outcome
- Migration applied and a fresh confirmed-login GET are **PASS — owner-run reported**. The GET returned HTTP 200 and an empty entitlements array. No independent live verification; current live versions and exact observation times retain the worklog's provenance limits.
- Original manual unverified-read and Yandex test-listed purchase checks remain **NOT RUN** historically; a later metric verdict cannot retroactively pass them.
- Approved future evidence: seven full UTC days after arrival, release attribution and healthy collection; eligible unverified exposure and zero observed forbidden disclosures; at least three fresh acknowledged committed citizenship transitions. Thin data requires an owner decision. One additional seven-day window would need separate approval. Missing positive durable ownership exposure remains unproven. See [[tasks/profile-privacy-grant-metrics-verification]] for exclusions and limitations. These are criteria, not observed results.
- Technical Verify and independent review remain pending. Source: `worklog.md` — search for `follow-ups filed; acceptance amended on actual owner rulings`.

## Related
- [[tasks/profile-privacy-grant-telemetry]] — 0522 proposed build
- [[tasks/profile-privacy-grant-metrics-verification]] — 0523 transferred verification to 0527
- [[tasks/durable-items-entitlements]] — 0496 build
- [[systems/shared-purchase-flow]]
- [[decisions/sprint-9]]
- [[decisions/sprint-11]] — weekly check and current dependency
