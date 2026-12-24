# Test a one-time Solo tab return after a Solo result

## ID
0544

## Sprint
Backlog

## Priority
Unscheduled

## Status
🔲 Backlog

## Owner
fkit-coder

## Context

**RET-02 · Queue 3 · Yandex Games only (475929).** Take with spare capacity. Raise any confirmed widespread failure to play or receive purchases separately for reprioritisation.

One Solo exit experiment, absorbing the earlier proposal. RET-01 ([0543](../0543-measure-second-start/brief.md)) must establish reliable start tracking through reload. Its daily rate cannot answer this question. Returning players averaged 2.122 then 2.015 Solo starts per active per day over 22 October–18 November and 19 November–16 December 2026. December weeks stabilised. The cause of November's change is unknown.

## What to build

1. Recheck `WinModal._handleExit()` → `StartScreenTabStorage` → `StartScreenTabs`. The current handler requests multiplayer after a bounded wait for any pending reward claim. Verify which tab actually opens.
2. At the first eligible Solo result exit during the test, randomise browsers once, stably 50/50. A keeps the usual landing tab. B opens Solo once. Multiplayer stays one tap away. Preserve manual choices and the next independent visit. Start nothing automatically.
3. Distinguish tutorial, mission and ordinary Solo. Specify eligibility before assignment. Leave early exits, invites, spectating, replays, reconnects, online and private matches, reward waits and ads unchanged. Without reliable storage use normal behaviour outside the test.
4. Record once each the exit before navigation, menu readiness with actual tab, and first confirmed non-tutorial start with mode and elapsed time. A marker must survive the same-tab reload and expire ten minutes from exit.

## Verification steps

- Verify exit delivery in both groups, double click, close without starting, lost storage, another tab, expiry, stable assignment and one-time landing. A missing menu or start must not remove an enrolled browser.
- The primary rate is the share of all enrolled participants who start any next non-tutorial match in the same tab within ten minutes of exit. Keep page closers in the denominator. Compare public match share, play time, D1 and revenue per participant where available.
- Report B minus A in percentage points with uncertainty and a decision. Adopt B only for a useful overall lift within guardrails. Merely shifting public starts to Solo cannot win.

Before comparing, record one primary metric, minimum useful effect, acceptable guardrail losses, required sample and review date. Avoid simultaneous changes to the same step for the same group. Report rates with 95% confidence intervals. If evidence is insufficient, retain the baseline and state what remains unknown. Proposed minimum is two full weeks and the calculated sample size, both required before calling the test.

## Notes

- **Depends on:** 0543
- **Blocks:** nothing
- The prerequisite is the reload-safe measurement, independent of daily reporting windows.
- Mark’s `geoconflict-backlog-2026-12-22.md`, relayed by Lead on 2026-12-22. Queue 1 IAP → 2A performance and 2B UI → 3 onboarding, retention and launch → later acquisition economics. Use current figures for Yandex Games. Estimate and schedule at planning. Filing only. Proposed variants and test parameters await review.
