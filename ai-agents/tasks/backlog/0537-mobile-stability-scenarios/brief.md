# Reproduce mobile crashes and blank screens across match transitions

## ID
0537

## Sprint
Backlog

## Priority
Unscheduled

## Status
🔲 Backlog

## Owner
fkit-coder

## Context

**PERF-02 · Queue 2A · Yandex Games only (475929).** After the first IAP wave, phone performance and UI have equal priority and may run in parallel.

Use MOB-01 ([0536](../0536-mobile-baseline/brief.md)) to identify when phones lose the picture or stop running. Extend scenario coverage around [0031](../0031-mobile-webgl-rendering/brief.md). Its graphics fallback, ImageData allocation handling, device logging and mobile settings remain there. Also check [0252](../0252-in-page-leave-wider-per-game-leak-renderer-transport-lobby-poll/brief.md) for existing cleanup work and [0471](../0471-investigate-late-match-lag-freeze-and-crash-on-weaker-devices/brief.md) for long-match evidence. No duplicate fix or deep renderer rewrite.

## What to build

1. On the baseline devices check map load, background/resume, return from an ad, three consecutive matches and a long match. Compare patterns on and off. Check graphics resources and handlers released between games.
2. For each black screen or termination separate graphics context loss, exhausted memory, simulation failure and ordinary page closure. Record exact reproduction steps, device and available memory readings. Missing exit telemetry alone proves nothing.
3. Match reproduced causes to existing work first. For an uncovered cause, require reproduction and owner review of findings before selecting a targeted correction. The intended outcome is a fix and a repeat check on the affected device. Leave unconfirmed cases as evidence gaps.

## Verification steps

- Record the specific failure and responsible work item. Repeat the same route on the affected physical device after correction. Compare confirmed failures per 1,000 starts and available memory measurements under comparable conditions.
- Count the player problem as resolved only when the correction prevents the reproduced failure without new regressions. Report residual gaps if the device or adequate samples are unavailable.

Before comparing, record one primary metric, minimum useful effect, acceptable guardrail losses, required sample and review date. Avoid simultaneous changes to the same step for the same group. Report rates with 95% confidence intervals. If evidence is insufficient, retain the baseline and state what remains unknown.

## Notes

- **Depends on:** 0536
- **Blocks:** nothing
- Mark’s `geoconflict-backlog-2026-12-22.md`, relayed by Lead on 2026-12-22. Queue 1 IAP → 2A performance and 2B UI → 3 onboarding, retention and launch → later acquisition economics. Use current figures for Yandex Games. Estimate and schedule at planning. Filing only. Proposed variants and test parameters await review.
