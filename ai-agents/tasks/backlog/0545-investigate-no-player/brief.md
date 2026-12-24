# Investigate missing Yandex player objects on new loads

## ID
0545

## Sprint
Backlog

## Priority
Unscheduled

## Status
🔲 Backlog

## Owner
fkit-coder

## Context

**TECH-01 · Queue 3 · Yandex Games only (475929).** Take with spare capacity. Raise any confirmed widespread failure to play or receive purchases separately for reprioritisation.

Find whether a missing Yandex player object affects a newcomer's ability to start, access a profile or shop. This is upstream of [0375](../0375-investigate-why-the-first-profile-resolve-call-times-out-about-every-10-minutes/brief.md) (profile resolve) and [0474](../0474-investigate-why-about-2-3-percent-of-logged-in-loads-get-no-profile-login-timeouts/brief.md) (profile login timeouts). Neither is a prerequisite. For New on 12–13 versus 19–20 December 2026, timeouts per 100 loads rose from 23.99 to 37.28 and NoPlayer from 17.93 to 28.74. Start share rose from 76.00% to 77.64%. These event counts cannot measure lost players.

## What to build

1. Trace Yandex player acquisition in `src/client/flashist/FlashistFacade.ts` against [0328](../../done/0328-analytics-event-session-platform-degraded-by-cause/brief.md) and the analytics reference. Distinguish on-time success, late success, error and no result by start. A guest with a player object is a separate case.
2. Separate fresh loads and match returns, device types and availability of profile, shop and game start. Distinguish platform timeouts from subsequent server calls. Never subtract `PlatformRecovered` from timeouts. It reports flag recovery.

## Verification steps

- Provide affected-load share and late-success share with explicit denominators and comparable outcomes for each group. Check repeat events and overlap. If only event totals exist, state what cannot be identified.
- Recommend a specific fix only for confirmed impact. Otherwise keep the current behaviour and state the missing evidence. A rising counter alone cannot justify increasing the shared five-second limit.

Before comparing, record one primary metric, minimum useful effect, acceptable guardrail losses, required sample and review date. Avoid simultaneous changes to the same step for the same group. Report rates with 95% confidence intervals. If evidence is insufficient, retain the baseline and state what remains unknown.

## Notes

- **Depends on:** nothing
- **Blocks:** nothing
- Investigation only. Review the evidence with Mark before scoping a remedy.
- Mark’s `geoconflict-backlog-2026-12-22.md`, relayed by Lead on 2026-12-22. Queue 1 IAP → 2A performance and 2B UI → 3 onboarding, retention and launch → later acquisition economics. Use current figures for Yandex Games. Estimate and schedule at planning. Filing only. Proposed variants and test parameters await review.
