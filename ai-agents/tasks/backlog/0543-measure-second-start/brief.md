# Measure first to second match starts per UTC day

## ID
0543

## Sprint
Backlog

## Priority
Unscheduled

## Status
🔲 Backlog

## Owner
fkit-coder

## Context

**RET-01 · Queue 3 · Yandex Games only (475929).** Take with spare capacity. Raise any confirmed widespread failure to play or receive purchases separately for reprioritisation.

Establish how many players return for a second game. No visible change. Reuse the confirmed fresh start in `src/client/MatchStartAnalytics.ts`. Existing [0146](../../done/0146-analytics-p0-game-mode-segmentation/brief.md) mode totals include tutorials in Solo and private starts in multiplayer. [0150](../../done/0150-analytics-p0-session-match-count/brief.md) counts by session. Preserve all historical series and meanings.

## What to build

1. Per UTC day and available segment count active players, players starting at least one regular match and those starting at least two distinct regular matches. Separate tutorial, mission, custom Solo, public and private. Report tutorial-to-regular transition separately. State inclusion rules explicitly.
2. Prefer existing analytics. If local counting is needed, survive menu reloads and handle multiple tabs and UTC rollover. Send no identifiers in events. Label browser-only coverage and count missing observations from unavailable storage separately.
3. Verify reliable cross-reload recognition of the next confirmed non-tutorial start for RET-02 ([0544](../0544-solo-exit-experiment/brief.md)). Its ten-minute same-tab outcome remains a separate measure.

## Verification steps

- Check menu reload, concurrent tabs, reconnect, replay, storage failure and UTC rollover. A single match cannot become two. Validate with one and three starts for two players. Mean starts are two, while second-start share is 50%.
- Accept the daily report only when the numerator (at least two distinct starts) and denominator (at least one) reproduce by segment and gaps are explicit. Record whether the reload check passed independently.

Before comparing, record one primary metric, minimum useful effect, acceptable guardrail losses, required sample and review date. Avoid simultaneous changes to the same step for the same group. Report rates with 95% confidence intervals. If evidence is insufficient, retain the baseline and state what remains unknown.

## Notes

- **Depends on:** nothing
- **Blocks:** 0544
- Mark’s `geoconflict-backlog-2026-12-22.md`, relayed by Lead on 2026-12-22. Queue 1 IAP → 2A performance and 2B UI → 3 onboarding, retention and launch → later acquisition economics. Use current figures for Yandex Games. Estimate and schedule at planning. Filing only. Proposed variants and test parameters await review.
