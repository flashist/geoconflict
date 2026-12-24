# Test one menu entry for hard-to-find cosmetics

## ID
0534

## Sprint
Backlog

## Priority
Unscheduled

## Status
🔲 Backlog

## Owner
fkit-coder

## Context

**IAP-04 · Queue 1 · Yandex Games only (475929).** Start mobile work after the first IAP wave even if product ideas or the sales readout remain.

Start with the existing pattern picker from IAP-01 ([0529](../0529-enable-yandex-iap-for-territory-patterns/brief.md)). Wait for an available priced product and IAP-02 ([0533](../0533-measure-product-funnel/brief.md)) measurement. The decision is whether players need a shorter path to see what they would buy.

## What to build

1. Measure the share of eligible players reaching the priced offer. Set a low-reach threshold before reading results. If reach is sufficient, keep the picker alone and report why.
2. Only if reach is low, evaluate one proposed «Оформление» entry beside appearance settings in the main menu. Show preview, price, contents, «Куплено» and «Выбрано». Keep standalone citizenship available. No interrupting offers during matches or tutorial.

## Verification steps

- Walk guest, signed-in and owner paths on phone and desktop. With the catalogue unavailable the game must still start normally.
- Compare priced reach, purchases, total revenue per active player and match-start share. Keep the extra entry only for a useful improvement within the agreed limits on starts and revenue. More menu opens alone are insufficient.

Before comparing, record one primary metric, minimum useful effect, acceptable guardrail losses, required sample and review date. Avoid simultaneous changes to the same step for the same group. Report rates with 95% confidence intervals. If evidence is insufficient, retain the baseline and state what remains unknown.

## Notes

- **Depends on:** 0533
- **Blocks:** nothing
- Product availability is a phase condition. No need to wait for the entire product line.
- Mark’s `geoconflict-backlog-2026-12-22.md`, relayed by Lead on 2026-12-22. Queue 1 IAP → 2A performance and 2B UI → 3 onboarding, retention and launch → later acquisition economics. Use current figures for Yandex Games. Estimate and schedule at planning. Filing only. Proposed variants and test parameters await review.
