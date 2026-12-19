# Verify 0523 weekly results

## ID
0527

## Sprint
Sprint 11

## Priority
1

## Status
🔄 In progress

## Owner
fkit-producer

## Context

Mark requested a separate final check in the next sprint on 2026-12-19 MSK, relayed by Lead.
[0523](../../done/0523-verify-profile-privacy-and-new-citizenship-grants-through-deployed-server-metrics/brief.md)
closed by transfer on 2026-12-19 MSK without a verification PASS. Keep the earlier
[evidence](../../done/0523-verify-profile-privacy-and-new-citizenship-grants-through-deployed-server-metrics/worklog.md)
as history. 0527 inherits the daily readings and remaining verification for
[19–25 December 2026 UTC](../../done/0523-verify-profile-privacy-and-new-citizenship-grants-through-deployed-server-metrics/worklog.md#0523-week-scope-20261218).

## What to build

During the approved window only, read anonymized summaries on the profile and Uptrace servers
over SSH for privacy, citizenship, rule activity and visible failures. Record dated aggregates
in this task's [worklog.md](worklog.md) for each UTC day per §5.2. Include source, query, release, coverage,
gaps, GETs and disclosures, grant attempts and qualifying transitions, rules, failures and findings.
Attribute owner reports. Report incidents to the owner immediately.

**Final assessment no earlier than 26 December 2026 00:00 UTC (03:00 MSK).** At that stage
only the same summaries for that window may be reread. Write one independent assessment in
this task's worklog. Cite dated sources, reconcile totals
against [§5](../../done/0523-verify-profile-privacy-and-new-citizenship-grants-through-deployed-server-metrics/monitoring-proposal.md)
and give separate verdicts on server emission, privacy, citizenship and collection health.
List unresolved findings and recommend the next decision to Mark.

## Verification steps

1. Account for each UTC day by release. Flag gaps, resets, restarts, release changes and visible
   export failures. Distinguish missing series, unknowns and measured zeros. Incomplete coverage
   or zero traffic cannot pass. Keep the [§5.1 result](../../done/0523-verify-profile-privacy-and-new-citizenship-grants-through-deployed-server-metrics/worklog.md#0523-skip-cycle-proof-20261218)
   `UNPROVEN`. The owner waived per-send proof.
2. Reconcile responses and projections. Require actual finished unverified GETs with stored paid
   facts or ownership and **zero observed forbidden paid-field or entitlement disclosures**.
   Show eligible, compliant, violating and unknown counts. Separate login and aborts. Missing
   positive ownership exposure remains `UNPROVEN` for owner disposition.
3. Report qualifying transitions over all grant attempts. Require **at least three** fresh citizenship
   transitions via complete or reconcile from unpaid to paid citizen with acknowledged COMMIT.
   Report replays, already-paid grants, failures and uncertain commits separately. Exclude them
   and client completions from the qualifying count.
   Escalate any forbidden disclosure or inconsistent paid/citizen flags on a committed citizenship
   grant immediately for investigation.
4. Separate [§4 shared-channel delivery PASS](../../done/0523-verify-profile-privacy-and-new-citizenship-grants-through-deployed-server-metrics/worklog.md#0523-drill-result-20261218)
   from §2 firing and recovery for each production rule, unproven without specific evidence.
   Preserve the 15 December login abort uncertainty outside the totals. State limits on browser
   receipt, billing, payment UI, post-commit loss and lasting privacy.

## Notes

- **Depends on:** 0523 — soft, not hard. Historical evidence only.
- **Blocks:** [0528](../0528-standardize-uptrace-profile-monitors/brief.md) until the final assessment is recorded (any verdict), and [0497](../0497-verify-0496-live-entitlements-migration-applied-and-ownership-stays-private-after-the-b4-deploy/brief.md) in Sprint 11 pending actual verification.
  Preserve its two owner-reported passes and checks 3/4 as `NOT RUN`.
  No automatic closure, waiver or unblocking.
- Technical Verify and independent review remain required. Refer insufficient evidence to the owner.
- Read-only within the approved scope. No player data, server changes, new counters, repeat drill,
  automation, new window or extension.
