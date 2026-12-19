# Standardize Uptrace Profile monitors #13–16 across releases

## ID
0528

## Sprint
Sprint 11

## Priority
3

## Status
🔲 Backlog

## Owner
fkit-coder

## Context

Mark confirmed on 2026-12-19 MSK via Lead that only one Profile version runs at a time.
The [0523 setup](../../done/0523-verify-profile-privacy-and-new-citizenship-grants-through-deployed-server-metrics/monitoring-proposal.md#0523-silent-plan)
pins alerts to one release. After a version change, violations on the new version could go
unseen while the old version appears silent. Mark replaces that per-release policy for
these four monitors only. Preserve the weekly observation unchanged through the final
assessment in 0527, regardless of its verdict.

## What to build

Update the four existing Uptrace monitors in place. Keep `service_name=geoconflict-profile`,
the `geoconflict_profile_` metrics and the existing notification channel, recipients and
recovery delivery. Remove release filters, version grouping and version-specific titles.
Keep `service_version` on telemetry for analysis. Future releases require no monitor edits,
copies or extra checks.

| Monitor | Preserve |
|---|---|
| #13 Privacy | Any `projections` with `verification=unverified` and `verdict=violating` across GET/login and all outcomes. |
| #14 Citizenship | Any `payments_grant_attempts` with `product_kind=citizenship`, `transaction=committed` and `flags_after=inconsistent`, including previously paid users. |
| #15 Missing metric | Five consecutive minutes without `db_pool_waiting`. |
| #16 Missing metric | Five consecutive minutes without `login_create_enabled`, independent of #15. |

For #13 and #14 keep the threshold above zero in the last completed minute. Empty
results do not fire and do not establish zero violations.

## Verification steps

Run once at implementation, for example by safely replaying anonymous aggregates.

1. Check the saved IDs, service scope, queries, grouping, titles and unchanged delivery
   settings. Confirm other services can neither trigger violations nor conceal missing data.
2. Switch sequentially from version A to B with continuous data and unchanged rules.
   Confirm no false silence or lingering A alert, B is monitored and both versions remain
   distinguishable in analysis.
3. For #13 and #14 show firing and recovery on both sides of the switch. Verified or
   compliant projections, consistent grants and unconfirmed commits must stay quiet.
4. Omit each heartbeat separately, then both. Four missing minutes stay quiet. At five,
   only the missing signals alert. A measured zero counts as present. Restore one at a
   time and verify independent recovery.
5. Record aggregate evidence and any unproven behavior separately. Prior shared-channel
   delivery alone cannot prove individual rule behavior.

## Notes

- **Depends on:** [0527](../0527-verify-0523-weekly-results/brief.md) — final assessment recorded, any verdict. No PASS required.
- **Blocks:** nothing. No change to 0497 or its acceptance criteria.
- No deployment gates, parallel-release scheme, release automation or per-update verification.
  This brief grants no server access, live edits or test sends.
