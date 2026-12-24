# Verify profile privacy and new citizenship grants through deployed server metrics

**Source**: `ai-agents/tasks/done/0523-verify-profile-privacy-and-new-citizenship-grants-through-deployed-server-metrics/brief.md` — `2026-12-19 МСК — решение владельца`
**Status**: done (agent-closed — not owner-verified)
**Sprint/Tag**: Sprint 10 · task 0523 · P4 (former Sprint 9 append rank 47)

**2026-12-19 MSK** — At the owner’s request, 0523 closed by transfer to **0527, Sprint 11 P1 (Backlog at transfer)**. No verification PASS. 0523 blocks nothing. [[tasks/entitlements-privacy-live-check]] (0497, Sprint 11 P2) remains blocked on 0527.

**2026-12-04 carryover:** At carryover, 0523 was in Backlog on [[decisions/sprint-10]] and blocked only `0497`. The profile release does not establish metric arrival, release attribution or healthy collection; no observation window or result is verified here. Source: `ai-agents/sprints/done/sprint-10.md` — `Addendum — 2026-12-04`.

## Goal
After 0522 deployment and confirmed metric arrival, verify privacy and new citizenship grants with release-attributed aggregate server metrics. This is owner-approved replacement acceptance for 0497, not an observed monitoring result.

## Key Changes
Original monitoring criteria from the 0523 brief under `Verification steps`

- Start seven full UTC days at the first UTC midnight after confirmed arrival, release attribution and healthy collection. Missing series, outages or zero traffic cannot pass; check alert delivery and record gaps and daily aggregates.
- Require eligible successful unverified GET exposure with known stored paid facts or ownership, zero observed forbidden disclosures, and separate compliant, violating and unknown counts; classify login separately. Investigate violations immediately. Missing positive durable-item ownership exposure is unproven and needs owner disposition.
- Require at least three fresh acknowledged committed unpaid-to-paid-and-citizen transitions. Exclude replays, already-paid grants and uncertain commits. Three is an operational sample target, not a confidence guarantee; investigate inconsistent flags immediately.
- The original thin-evidence policy allowed one further seven-day window. Any extension now needs separate owner approval. There is no automatic acceptance. Aggregate metrics do not prove billing, payment-dialog behavior, browser receipt or permanent privacy.

## Outcome
The `0525` release record supplies profile `0.0.167-profile.2` for this check. Passing release smoke does not satisfy the metric-readiness gate or start the observation clock.

**0527 is in progress since 2026-12-19 MSK.** The owner instructed «Начни работу над спринтом 11», relayed by Lead. The board records the start under `Addendum — Sprint 11 started` in `ai-agents/sprints/sprint-11.md`. No observation results, full-day aggregates or PASS are reported by this board update. `0497` remains blocked on verification; `0528` waits for the final assessment regardless of verdict.

**0527 owns the pending check.** It inherits daily aggregate readings for **19–25 December 2026 UTC** and the final assessment, due no earlier than **26 December 2026 at 00:00 UTC (03:00 MSK)**. No new week or extension was approved. Prior 0523 evidence is historical only. Source: `ai-agents/tasks/backlog/0527-verify-0523-weekly-results/brief.md` — `Final assessment no earlier`.

Assess server emission, privacy, citizenship and collection health separately. Keep §5.1 `UNPROVEN`. Shared-channel delivery alone does not establish firing and recovery for each production rule. Technical Verify and independent review remain pending. Refer insufficient evidence to the owner.

**24.12.2026 МСК.** [[tasks/standardize-uptrace-profile-monitors]] (0528) перенесена в Sprint 12 P2, Backlog. 0528 стартует только после общего выпуска 0529+0548–0553 и записи итога 0527 с любым вердиктом. Итог 0527 сам по себе не засчитывает 0497.

## Related
- [[tasks/deploy-new-version-to-game-server-and-profile-servers]] — `0525` profile release handoff
- [[tasks/profile-privacy-grant-telemetry]] — 0522 build
- [[tasks/entitlements-privacy-live-check]] — 0497 amended acceptance
- [[decisions/sprint-9]]
- [[decisions/sprint-11]] — weekly check and current dependency
