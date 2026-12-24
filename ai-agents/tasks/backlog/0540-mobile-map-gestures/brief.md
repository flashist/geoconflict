# Separate deliberate map orders from touch gestures

## ID
0540

## Sprint
Backlog

## Priority
Unscheduled

## Status
🔲 Backlog

## Owner
fkit-coder

## Context

**UI-02 · Queue 2B · Yandex Games only (475929).** After the first IAP wave, phone performance and UI have equal priority and may run in parallel.

Reduce accidental map orders while keeping familiar controls. Use MOB-01 ([0536](../0536-mobile-baseline/brief.md)) scenarios as available. The first reproducible touch conflict is the unit of work. Delays after an accepted order belong to PERF-01 ([0471](../0471-investigate-late-match-lag-freeze-and-crash-on-weaker-devices/brief.md) or [0467](../0467-investigate-halkidiki-lag-at-1-38-on-mobile-mission-7/brief.md)).

## What to build

1. Check placement, a short tap on neutral land, sword attack, dragging, two-finger zoom, cancel and opening construction on owned land. Include targets near the map edge and obscured by a finger.
2. Record the first repeatable conflict. Test one change at a time to distinguish taps from gestures, make the selected target visible or keep the radial menu in view. Preserve the attack and building mechanics.

## Verification steps

- Pan and pinch send no orders. One deliberate tap never fires twice. Cancel works. Attack and build at screen edges on a phone.
- Compare successful manual attack share and time to first manual attack on matched routes. Keep only a reduction in accidental actions within the agreed limits for success and speed. Keep EXP-01 participants out of concurrent changes to the same step.

Before comparing, record one primary metric, minimum useful effect, acceptable guardrail losses, required sample and review date. Avoid simultaneous changes to the same step for the same group. Report rates with 95% confidence intervals. If evidence is insufficient, retain the baseline and state what remains unknown.

## Notes

- **Depends on:** nothing
- **Blocks:** nothing
- No wait for completion of the baseline. Battle panel layout is separate.
- Mark’s `geoconflict-backlog-2026-12-22.md`, relayed by Lead on 2026-12-22. Queue 1 IAP → 2A performance and 2B UI → 3 onboarding, retention and launch → later acquisition economics. Use current figures for Yandex Games. Estimate and schedule at planning. Filing only. Proposed variants and test parameters await review.
