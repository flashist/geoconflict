# Keep the menu and purchase path usable on narrow screens

## ID
0539

## Sprint
Backlog

## Priority
Unscheduled

## Status
🔲 Backlog

## Owner
fkit-coder

## Context

**UI-01 · Queue 2B · Yandex Games only (475929).** After the first IAP wave, phone performance and UI have equal priority and may run in parallel.

Players should be able to start a game and complete a purchase without inaccessible buttons or unintended input. Coordinate with IAP-01 ([0529](../0529-enable-yandex-iap-for-territory-patterns/brief.md)) and IAP-04 ([0534](../0534-test-cosmetics-entry/brief.md)) as paths become available. Start with current screens. [0419](../0419-other-small-standalone-popups-use-more-width-on-larger-screens/brief.md) covers wider standalone popups on large screens. Preserve [0421](../../done/0421-citizenship-explainer-popup-shorter-text-so-the-buy-button-shows-without-scrolling-on-phones/brief.md)'s shorter citizenship text. [0422](../../cancelled/0422-verify-0421-live-the-shorter-citizenship-popup-on-a-real-phone-inside-yandex-games/brief.md) was folded into [0420](../../done/0420-verify-sprint-7-popup-start-screen-and-private-lobby-fixes-live-one-checklist/brief.md).

## What to build

1. Follow launch to mission and online match, then the pattern picker, sign-in, test-mode purchase and return from the system window. Use authorized test paths only. Record unavailable cases explicitly.
2. Cover 320, 360, 390 and 430 CSS px widths, low height, portrait and landscape where supported. Include cutouts, browser bars, keyboard, long text and rotation.
3. Isolate reproducible failures and correct only the narrow-screen flow affected. Keep separate defects independently verifiable. Do not wait for all products or change purchase rules.

## Verification steps

- All primary actions, price, purchase contents, close and back remain usable without horizontal scrolling or overlap. Touching a modal must never activate the game beneath.
- Provide before/after screenshots of each corrected screen and repeat on a physical phone. Retain only changes that clear the reproduced obstruction and preserve the other paths.

Before comparing, record one primary metric, minimum useful effect, acceptable guardrail losses, required sample and review date. Avoid simultaneous changes to the same step for the same group. Report rates with 95% confidence intervals. If evidence is insufficient, retain the baseline and state what remains unknown.

## Notes

- **Depends on:** nothing
- **Blocks:** nothing
- Use MOB-01 ([0536](../0536-mobile-baseline/brief.md)) as available. Device inspection can start independently.
- Mark’s `geoconflict-backlog-2026-12-22.md`, relayed by Lead on 2026-12-22. Queue 1 IAP → 2A performance and 2B UI → 3 onboarding, retention and launch → later acquisition economics. Use current figures for Yandex Games. Estimate and schedule at planning. Filing only. Proposed variants and test parameters await review.
