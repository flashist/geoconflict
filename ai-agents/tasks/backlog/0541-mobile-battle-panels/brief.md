# Keep battle targets and actions visible on small screens

## ID
0541

## Sprint
Backlog

## Priority
Unscheduled

## Status
🔲 Backlog

## Owner
fkit-coder

## Context

**UI-03 · Queue 2B · Yandex Games only (475929).** After the first IAP wave, phone performance and UI have equal priority and may run in parallel.

Keep map targets and essential commands in view during battle. Reuse the UI-01 ([0539](../0539-narrow-screen-purchase-path/brief.md)) small-screen matrix independently of its fixes. Assess separately from UI-02 ([0540](../0540-mobile-map-gestures/brief.md)) gesture changes.

## What to build

1. In real play check border visibility, adjusting the army fraction sent, finding home territory, building a city, diplomacy and exit. Record which panels obscure the target or required control and how often.
2. Address the most frequent reproducible overlap first. Consider collapsing secondary panels or increasing primary hit areas only where the observed obstruction warrants it. Leave gesture semantics intact.

## Verification steps

- Record a short phone walkthrough completing all listed actions without rotating the device or accidentally acting on the map. Panels and hints must never obscure both target and confirmation.
- Repeat on desktop. Keep the change only if the priority overlap is removed with all actions accessible and no desktop regression.

Before comparing, record one primary metric, minimum useful effect, acceptable guardrail losses, required sample and review date. Avoid simultaneous changes to the same step for the same group. Report rates with 95% confidence intervals. If evidence is insufficient, retain the baseline and state what remains unknown.

## Notes

- **Depends on:** nothing
- **Blocks:** nothing
- Mark’s `geoconflict-backlog-2026-12-22.md`, relayed by Lead on 2026-12-22. Queue 1 IAP → 2A performance and 2B UI → 3 onboarding, retention and launch → later acquisition economics. Use current figures for Yandex Games. Estimate and schedule at planning. Filing only. Proposed variants and test parameters await review.
