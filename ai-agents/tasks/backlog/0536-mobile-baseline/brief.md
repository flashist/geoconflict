# Measure mobile losses and define repeatable phone checks

## ID
0536

## Sprint
Backlog

## Priority
Unscheduled

## Status
🔲 Backlog

## Owner
fkit-coder

## Context

**MOB-01 · Queue 2A + 2B · Yandex Games only (475929).** After the first IAP wave, phone performance and UI have equal priority and may run in parallel.

Shared baseline for performance and usability. Mark suspects substantial phone losses. Size and causes remain unknown. Players see no change during measurement. Separate technical stalls from control errors. Reuse available evidence from [0085](../../done/0085-mobile-quick-wins/brief.md), [0212](../0212-investigate-tutorial-abandonment-by-platform-segment/brief.md), [0031](../0031-mobile-webgl-rendering/brief.md), [0467](../0467-investigate-halkidiki-lag-at-1-38-on-mobile-mission-7/brief.md), [0471](../0471-investigate-late-match-lag-freeze-and-crash-on-weaker-devices/brief.md) and [0532](../../done/0532-verify-territory-patterns-before-release/brief.md). The throttled Mac comparison leaves real phone performance and memory unverified. UI inspection may run in parallel.

## What to build

1. For the latest 28 complete days, show mobile share of new and active users, match starts as a share, placement, first manual attack, next-day return (D1), minutes and developer revenue per active, plus available purchase data. Compare new and returning players separately. Break out Android, iOS and tablets where possible.
2. Check how analytics actually assigns `mobile` and `tablet` against [0082](../../done/0082-device-type-analytics/brief.md) and current sources. State units and denominators, keep loads distinct from users and incompatible systems separate. Mark gaps as unknown. Express the desktop gap per 1,000 newcomers without assuming it is recoverable.
3. Specify a repeatable route on an available budget or midrange Android and an iPhone, preferably iPhone 11 class. Log device, game version, browser, orientation, map, mode, participant count and duration. Compare first launch, tutorial, short mission, loaded 30–35 minute game and menu return. Label emulation separately.

**PERF-01 evidence for the existing investigations.** [0471](../0471-investigate-late-match-lag-freeze-and-crash-on-weaker-devices/brief.md) covers visible play with delayed attacks or construction after 30–35 minutes. [0467](../0467-investigate-halkidiki-lag-at-1-38-on-mobile-mission-7/brief.md) covers reported Halkidiki stalls near 01:38. Verify the map and alleged mission 7 first. Compare early and late touch-to-UI and touch-to-command-application times, network delay where relevant, simulation lag, frame rate and long stalls. Reuse those investigations. No second investigation or implementation here.

## Verification steps

- Deliver reproducible baseline values, devices still untested, first problematic stage and one priority scenario each for performance and UI. Check whether the existing deep rendering threshold of over 1,500 mobile DAU still applies with the owner. Keep the [legacy Task 5](../../../sprints/sprint-backlog.md) gate intact. Measurement and narrow fixes are separate.
- Record the PERF-01 comparison protocol here. Future fixes do not gate this baseline. After owner review of the relevant findings, check for an existing remedy and file one dependent fix per uncovered independent cause. Preserve the 0471 decision on where to build. One shared cause warrants one fix. Compare before and after on the same device and scenario with at least three runs for comparison, typical delay and p95 given enough commands. Retain only measured improvement without lost or duplicate orders. If unreproduced, document conditions and missing signal. Never claim resolution from a failed reproduction.

Before comparing, record one primary metric, minimum useful effect, acceptable guardrail losses, required sample and review date. Avoid simultaneous changes to the same step for the same group. Report rates with 95% confidence intervals. If evidence is insufficient, retain the baseline and state what remains unknown.

## Notes

- **Depends on:** nothing
- **Blocks:** 0537, 0538
- The cited tasks supply context as available. None must close to begin this baseline.
- Mark’s `geoconflict-backlog-2026-12-22.md`, relayed by Lead on 2026-12-22. Queue 1 IAP → 2A performance and 2B UI → 3 onboarding, retention and launch → later acquisition economics. Use current figures for Yandex Games. Estimate and schedule at planning. Filing only. Proposed variants and test parameters await review.
