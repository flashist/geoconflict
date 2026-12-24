# Test the second tutorial hint for a first manual capture

## ID
0542

## Sprint
Backlog

## Priority
Unscheduled

## Status
🔲 Backlog

## Owner
fkit-coder

## Context

**EXP-01 · Queue 3 · Yandex Games only (475929).** Take with spare capacity. Raise any confirmed widespread failure to play or receive purchases separately for reprioritisation.

A separate follow-up to [0212](../0212-investigate-tutorial-abandonment-by-platform-segment/brief.md). Use its investigation of tutorial populations and verify current event semantics before testing. The player should learn to capture land manually. No expansion of that investigation, no revival of cancelled [0120](../../cancelled/0120-tutorial-action-pause/brief.md) and no simultaneous UI-02 ([0540](../0540-mobile-map-gestures/brief.md)) attack changes for the same participants.

## What to build

1. Verify actual controls and form comparable groups. Change only the second hint. A keeps current text. Proposed B on phone is «Коснись свободной земли у своей границы, затем нажми меч в центре меню». On desktop use «Щёлкни левой кнопкой по свободной земле у своей границы».
2. Distinguish first display, dismissal, manual order and successful capture. Primary rate is the share of all first-time viewers of hint two who manually capture at least one new tile within the first minute of available control. Start timing after dismissal when control is available. Keep pre-dismissal exits in the denominator. Exclude starting tiles and automatic expansion.

## Verification steps

- Test exit before dismissal, delayed control, automatic expansion, an order with no capture and a qualifying manual capture. Separate hint seven dismissal, skip and win even when they set the same local flag.
- Report group counts and effect by phone and desktop, skip share, transition to the first regular game and D1. Recommend B only for a useful lift in the primary rate with guardrails met. Otherwise retain A.

Before comparing, record one primary metric, minimum useful effect, acceptable guardrail losses, required sample and review date. Avoid simultaneous changes to the same step for the same group. Report rates with 95% confidence intervals. If evidence is insufficient, retain the baseline and state what remains unknown. Proposed minimum is two full weeks and the calculated sample size, both required before calling the test.

## Notes

- **Depends on:** 0212
- **Blocks:** nothing
- Review findings and event coverage before the experiment. No change to the underlying attack.
- Mark’s `geoconflict-backlog-2026-12-22.md`, relayed by Lead on 2026-12-22. Queue 1 IAP → 2A performance and 2B UI → 3 onboarding, retention and launch → later acquisition economics. Use current figures for Yandex Games. Estimate and schedule at planning. Filing only. Proposed variants and test parameters await review.
