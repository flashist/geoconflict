# Standardize Uptrace Profile monitors #13–16 across releases

## ID
0528

## Sprint
Sprint 12

## Priority
2

> ⚠️ Priority 2 is append rank, NOT a merit ranking — flagged for owner confirmation.

## Status
🔲 Backlog

## Owner
fkit-coder

## Context

On 24.12.2026 MSK Mark decided via Lead to move 0528 from Sprint 11 P3 to Sprint 12 P2 («Перенеси задачу в следующий спринт»). The task remains in Backlog.

Марк через Lead, 24.12.2026 МСК — «Перенеси 0528 в следующий спринт (мы сделаем её после обновления сервера), а текущий спринт закончим, когда обновим сервер и проверим все задачи из текущего спринта, которые ждут этого».

Start only after both the combined server release (0529+0548–0553) and the recorded final assessment of 0527, regardless of verdict.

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
| #16 Missing metric | Five consecutive minutes without the replacement signal agreed under 0555, independent of #15. |

After the release, use the verified #16 signal and evidence recorded in [0555, step 4](../0555-verify-combined-release-and-retire-yandex-flags/brief.md#verification-steps). Limit 0528 to standardizing the four rules across versions. Keep the replacement signal and leave the retired `login_create_enabled` metric out.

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

- **On merit:** as ranked
- **Depends on:** completed combined server release (0529+0548–0553) and [0527](../0527-verify-0523-weekly-results/brief.md) — final assessment recorded, any verdict. No PASS required.
- **Blocks:** nothing. No change to 0497 or its acceptance criteria.
- No deployment gates, parallel-release scheme, release automation or per-update verification.
  This brief grants no server access, live edits or test sends.
