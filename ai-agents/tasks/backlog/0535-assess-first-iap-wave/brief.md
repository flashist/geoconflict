# Assess the first 28 days of new product sales

## ID
0535

## Sprint
Backlog

## Priority
Unscheduled

## Status
🔲 Backlog

## Owner
fkit-producer

## Context

**IAP-05 · Queue 1 · Yandex Games only (475929).** Start mobile work after the first IAP wave even if product ideas or the sales readout remain.

After IAP-02 ([0533](../0533-measure-product-funnel/brief.md)) and 28 full sales days, recommend the next release to Mark. No player-facing change here. The owner’s 19 November–16 December 2026 reference is about ₽1,911 of ₽79,369 (2.4%) from purchases. Paid citizenship can reduce ad income. Assess the whole game.

## What to build

1. Compare 28 complete days before and after launch with matching weekdays. Record holidays, traffic mix, versions, launch boundaries and any incomplete coverage. Use actual Yandex developer revenue and show added costs.
2. Report revenue per product, new payers, other products bought by previous payers, changes in standalone citizenship sales and advertising, and total revenue per daily active player. Include product use. A period comparison is directional. Without a comparable control the causal effect is unknown.

## Verification steps

- Reconcile periods and totals to the sources and document denominators. Give a numerical recommendation, uncertainties and conditions for revisiting it.
- Low reach points to IAP-04 ([0534](../0534-test-cosmetics-entry/brief.md)). For payment drop-off isolate the specific failure. Consider expansion only with sustained demand and use plus acceptable overall economics. After IAP-03 ([0485](../0485-investigate-nickname-styles-one-shared-name-drawing-path-and-a-reusable-readability-approval-solution/brief.md) → [0486](../0486-build-nickname-styles-paid-name-looks-behind-a-feature-flag/brief.md)), use the existing neutral flag candidate [0010](../0010-re-enable-flags-paid-non-country-cosmetic/brief.md) with its original gates. No new price, pack or category is approved.

Before comparing, record one primary metric, minimum useful effect, acceptable guardrail losses, required sample and review date. Avoid simultaneous changes to the same step for the same group. Report rates with 95% confidence intervals. If evidence is insufficient, retain the baseline and state what remains unknown.

## Notes

- **Depends on:** 0533
- **Blocks:** nothing
- This readout does not hold up mobile work.
- Mark’s `geoconflict-backlog-2026-12-22.md`, relayed by Lead on 2026-12-22. Queue 1 IAP → 2A performance and 2B UI → 3 onboarding, retention and launch → later acquisition economics. Use current figures for Yandex Games. Estimate and schedule at planning. Filing only. Proposed variants and test parameters await review.
