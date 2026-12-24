# Measure each product from priced offer to use

## ID
0533

## Sprint
Backlog

## Priority
Unscheduled

## Status
🔲 Backlog

## Owner
fkit-coder

## Context

**IAP-02 · Queue 1 · Yandex Games only (475929).** Start mobile work after the first IAP wave even if product ideas or the sales readout remain.

Prepare alongside IAP-01 ([0529](../0529-enable-yandex-iap-for-territory-patterns/brief.md), Sprint 11). A player should be able to obtain and use the item offered. This measurement changes no offer or benefit. First live report only after sales open. [0516](../../done/0516-verify-the-2026-10-27-purchase-and-rewarded-ad-deploys-through-gameanalytics-metrics-read-on-or-after-2026-11-03/brief.md) covered earlier aggregate signals, which cannot establish an ordered journey.

IAP-01 reference for coverage only. Local sales default off. Registration is authorized but awaits console access. Record registration, in-game availability and confirmed sale separately. For each of `territory_pattern_diagonal`, `territory_pattern_mountain_ridge` and `territory_pattern_circuit_board` (499 Yan each, permanent plus paid citizenship), reconcile SDK ID, price and currency, grant, Solo and multiplayer application, restart persistence and restoration. Owners must see no repeat offer. Existing paid citizens should see that only the pattern is added. Retain [0011](../../done/0011-re-enable-territory-patterns/brief.md) and [0530](../../done/0530-enforce-pattern-ownership-from-profile-in-multiplayer/brief.md) decisions. [0532](../../done/0532-verify-territory-patterns-before-release/brief.md) cleared only the reviewed candidate. Relevant changes need fresh verification including the full unit run. [0497](../0497-verify-0496-live-entitlements-migration-applied-and-ownership-stays-private-after-the-b4-deploy/brief.md) after [0527](../0527-verify-0523-weekly-results/brief.md) is separate. Preserve all 0529 purchaser, deployed ownership/privacy and release permissions.

IAP-03 coverage for later planning. [0485](../0485-investigate-nickname-styles-one-shared-name-drawing-path-and-a-reusable-readability-approval-solution/brief.md) investigates drawing and readability first. [0486](../0486-build-nickname-styles-paid-name-looks-behind-a-feature-flag/brief.md) must still be split after findings and owner review. The proposal is to preview approved backgrounds, borders and text colours separately on one's own name. Check long and Cyrillic names, map colours, badges and team identity on map, leaderboard, diplomacy and results, including small screens. Trace preview, purchase, apply, remove and restore after restart. Preserve legibility, combat parity, the shared login and paid citizenship rules, and saved rights when the flag hides styles and sales. No style A/B test. About 499 Yan per style remains provisional. Packs stay with [0483](../0483-discussion-nickname-style-pack-offer-whether-to-sell-one-and-at-what-price/brief.md). Neither product brief gains a dependency here.

## What to build

1. Map existing events in `src/client/ProductClientConfig.ts` and the analytics reference. Add only proven gaps. Count players by product from available priced impression through click, login when needed, payment start, confirmed grant and actual match use. For citizenship end at confirmed paid status.
2. Break out phone/desktop, guest/signed-in and none/earned/paid citizenship where reliable. Show unlinked audiences separately. Separate cancellations, technical failures, restoration, owner tests and refunds. Never send payment data or player names to analytics.
3. Produce a repeatable report for 7 and 28 full days with each step's numerator, eligible denominator and missing coverage. Use actual Yandex developer proceeds. Never infer roubles from Yan.

## Verification steps

- Demonstrate distinct cancel, failure, new purchase, restored ownership and match use paths. A restore must not inflate new purchases. Verify login transitions and paid status with controlled cases.
- Retain the report when both windows can be reproduced and counts reconcile to the scenarios. Label unavailable live periods explicitly. Include style purchase and use when available.

Before comparing, record one primary metric, minimum useful effect, acceptable guardrail losses, required sample and review date. Avoid simultaneous changes to the same step for the same group. Report rates with 95% confidence intervals. If evidence is insufficient, retain the baseline and state what remains unknown.

## Notes

- **Depends on:** nothing
- **Blocks:** 0534, 0535
- Mark’s `geoconflict-backlog-2026-12-22.md`, relayed by Lead on 2026-12-22. Queue 1 IAP → 2A performance and 2B UI → 3 onboarding, retention and launch → later acquisition economics. Use current figures for Yandex Games. Estimate and schedule at planning. Filing only. Proposed variants and test parameters await review.
