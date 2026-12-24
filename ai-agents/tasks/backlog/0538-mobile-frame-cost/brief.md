# Test one measured rendering improvement on weaker phones

## ID
0538

## Sprint
Backlog

## Priority
Unscheduled

## Status
🔲 Backlog

## Owner
fkit-coder

## Context

**PERF-03 · Queue 2A · Yandex Games only (475929).** After the first IAP wave, phone performance and UI have equal priority and may run in parallel.

Conditional on MOB-01 ([0536](../0536-mobile-baseline/brief.md)), a review of [0085](../../done/0085-mobile-quick-wins/brief.md) results and evidence that drawing causes the slowdown. The goal is smoother play on weak phones. Keep command delay (PERF-01, [0471](../0471-investigate-late-match-lag-freeze-and-crash-on-weaker-devices/brief.md) and [0467](../0467-investigate-halkidiki-lag-at-1-38-on-mobile-mission-7/brief.md)) and failures (PERF-02, [0537](../0537-mobile-stability-scenarios/brief.md)) separate. The broader [Task 5](../../../sprints/sprint-backlog.md) still requires over 1,500 mobile DAU.

## What to build

1. Profile map, labels, effects, borders and patterns on the same battle segment. Verify the existing phone settings. Set a numerical improvement target from the baseline before implementation.
2. Only with a measured rendering bottleneck and reviewed findings, test one reversible change to the costliest element, such as less frequent decorative updates. Provide a quick disable path. Preserve simulation, enemy visibility, border legibility and recognisability of purchased looks.

## Verification steps

- Compare frame time, proportion of time below 15 fps and command response before and after on equivalent runs. Repeat on an ordinary phone and desktop.
- Keep the change only if it meets the preset target without regressions on either reference device or loss of visual information. Demonstrate rollback. Propose a lightweight mode only for a measured benefit.

Before comparing, record one primary metric, minimum useful effect, acceptable guardrail losses, required sample and review date. Avoid simultaneous changes to the same step for the same group. Report rates with 95% confidence intervals. If evidence is insufficient, retain the baseline and state what remains unknown.

## Notes

- **Depends on:** 0536
- **Blocks:** nothing
- Mark’s `geoconflict-backlog-2026-12-22.md`, relayed by Lead on 2026-12-22. Queue 1 IAP → 2A performance and 2B UI → 3 onboarding, retention and launch → later acquisition economics. Use current figures for Yandex Games. Estimate and schedule at planning. Filing only. Proposed variants and test parameters await review.
