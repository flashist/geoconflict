# Enable Yandex IAP for territory patterns and verify purchaser activation

## ID
0529

## Sprint
Sprint 11

## Priority
7

> ⚠️ Priority 7 is append rank, NOT a merit ranking — flagged for owner confirmation.
> **On merit this belongs directly below 0011**, because its approved pattern set and working entitlement-checked picker are required to activate and verify purchases.

## Status
🔲 Backlog

## Owner
fkit-coder

## Context

Owner request relayed by Lead on 2026-12-19 MSK: «Добавь в этот спринт задачи по in-app-purchase: паттерн территории - найди такую задачу в беклоге, она где-то есть - суть такая, что нам нужно вернуть этот функционал в игру». `0011` restores the approved pattern picker, rendering and entitlement-checked selection and explicitly excludes buying. This separately shippable follow-on activates the actual paid offer in Yandex Games using existing B3/B4, with purchaser verification in the same task.

The [17 December IAP report](../../../knowledge-base/reports/2026-12-17-geoconflict-yandex-iap-potential.md) found 31 inherited designs and zero pattern catalog products or pattern palettes in the inspected code. The live console was not checked. The approved [shared purchase-flow spec, revision 2](../../../knowledge-base/reports/2026-10-24-design-shared-purchase-flow.md) §2, §4.2, §9.1 and §11 govern item builds. Every paid item is available to all player categories, confers full paid citizenship (including the existing interstitial-ad benefit), and costs more than paid citizenship alone (last confirmed 249 Yan). The guest logs in through Yandex first; the existing flow continues into buying. Ownership is private to the verified owner view (OD-2), and the restart prompt retains Restart now / Later (OD-1, RP-1).

The foundation tasks `0014`, `0495`, `0496` are recorded Done; B4 live verification `0497` is still blocked on `0527`. Treat deployed ownership/privacy as unverified until substantiated. Catalog registration/approval of this item and actual purchaser activation remain outstanding. Initial designs, colors, free/paid split and legacy gutter-ad coupling are resolved with the owner in `0011`; exact product grouping and prices remain owner decisions within the approved pricing rule. Live catalog access remains unverified.

The completed [territory-pattern provenance findings](../../../knowledge-base/reports/2026-12-19-0011-territory-pattern-provenance.md) (§5) record exact matches of all six owner-selected entries in upstream commit `822d08bb7cc4d14c75bc0882e326b2a07b10de75` (2025-11-03) and byte-identical historical `LICENSE-ASSETS`. `/resources` is licensed under CC BY-SA 4.0; external premium API assets are excluded, and there is no evidence that these repository bitmasks are excluded. Architect recommends retaining all six, including the three paid designs. Individual authorship and absolute legal clearance remain unestablished. Verify the applicable attribution and license compliance delivered by 0011 before activating sales; investigate any actual new rights claim before including the affected design.

## Owner ruling — pre-release verification gate (2026-12-19 MSK)

Mark selected live in the Lead session, relayed by Lead, verbatim **«Да, принять локальные проверки и завести проверку до релиза»**. [0532](../0532-verify-territory-patterns-before-release/brief.md) inherits the outstanding full two-browser network match, weak physical-device performance and pixel-anomaly revisit from 0011. Local planning and implementation of 0529 can proceed after 0011 closes under its existing dependencies, including local catalog/offer/grant preparation and simulated verification. Public cosmetic release, player-visible picker/pattern activation and live paid offer activation/publishing must wait for 0532's release verification gate. Treat this as a phase-specific gate, including the public activation in step 2 below and real purchaser activation in step 4; it is not a hard dependency of local work. Owner catalog decisions, console actions, production access and actual test purchases require their existing separate authorization. This ruling grants none of those actions and does not waive the real purchaser or privacy checks below.

## What to build

1. Have the owner confirm the initial sale units within the owner-approved paid pattern set from `0011` (existing colors only), prices and offer descriptions. Use the documented provenance findings and verify 0011 has delivered the required attribution and license compliance, including CC BY-SA 4.0 notices, change information, ShareAlike where applicable and preservation of recipients’ licensed rights. Investigate any actual new rights claim and use only owner-approved original replacements where needed. Record product approval and retain evidence of license compliance. Preserve the existing paid-citizenship and privacy rulings; if the owner wants a different policy, obtain an explicit change before building it.
2. Deliver Yandex Games catalog registration and applicable approval/activation for every initial paid pattern product. The owner performs or authorizes console actions. Record the product IDs, descriptions, currency/price via SDK, confirmed registration and approval/availability evidence. Keep sale availability and the active console catalog consistent. Each product maps unambiguously to its approved pattern/palette entitlement and ownership rule; unknown IDs and combinations are refused.
3. Plug each item into the §4.2 checklist of the approved shared flow: product definition and `durable_item` grant, client configuration, offer state, localization (RU/EN), inbox and post-purchase restart copy and per-product analytics. Reuse the existing coordinator, verified server grant, permanent entitlement storage, reconciliation, guest login continuation and already-owned guard. The Yandex picker from `0011` is the purchase entry point. Ensure the purchased right reaches the trusted multiplayer ownership check from `0530`, fail-closed enforcement from `0008` and selection/rendering path from `0011`, survives reload/device change, and is never granted on the basis of a local selection or unverified payment. Preserve ownership even if the offer is withdrawn.
4. Verify a real approved test purchase and actual in-game use on the Yandex path, with owner/operator assistance as required. Record current live evidence for the item and report any outstanding B4 privacy/ownership concern before enabling sales. Reuse the existing shared flow and durable entitlements; scope is initial territory patterns only.

## Verification steps

1. For every approved sale unit, compare the owner-confirmed active Yandex catalog entry, SDK price/currency, product definition, durable grant and pattern/palette mapping. Record approval and availability or the specific outstanding console gate; do not present a product for sale before the matching catalog entry is available. Before activation verify the provenance-supported designs and delivered attribution/license compliance from 0011, including preservation of recipients’ CC BY-SA rights.
2. From the actual Yandex picker, show the correct unlocked/locked/already-owned states. Exercise the shared guest login-and-buy path, verified non-citizen/earned/paid citizen paths, cancellation and payment failure. A confirmed purchase grants the exact item AND paid citizenship once. Unknown IDs and unverified claims are refused, an already-owned item is not offered for repurchase, repeated reconciliation does not duplicate grants. Check the item-specific restart prompt and safe Later path.
3. After a successful purchase, select the acquired design/approved palette and join a match. Show it across the buyer's territory to other players. Reopen and sign into the same verified account on another device and show ownership and selectable/useable pattern without repurchase. A different or unverified account cannot select the gated design, including by forging local refs/legacy flares. The fallback/free design remains usable as approved.
4. Confirm permanent ownership remains available only to its verified owner in profile responses; public/unverified/other-profile reads reveal no ownership list. Validate the item on the deployed B4 migration/grant path and report the evidence, including any residual wait on `0497`. Verify the existing paid-citizen interstitial behavior and the removal of legacy pattern-based gutter-ad suppression required by `0011`. Verify the ordinary citizenship purchase remains intact.
5. Verify the existing item analytics expose offer, login, attempt, confirmed payment, grant/recovery and selection/use through the relevant supported events, distinguishing a new grant from recovery. Record test/real purchase evidence without private identifiers or payment payloads. Run relevant existing grant, offer, reconciliation and privacy checks, plus the item-specific grant coverage specified in §4.2; record results and any unavailable live verification.

## Notes

- **Depends on:** 0530, 0008, 0011, 0014, 0495, 0496
- **Dependency context:** 0530 (trusted ownership implementation following accepted 0009 findings), 0008 (fail-closed), 0011 (approved design set, selection and server enforcement), 0014 (payment/catalog foundation, Done), 0495 (B3, Done), 0496 (B4, Done). Owner catalog actions and exact prices are outstanding; `0497` is a separate open live-verification task, not the OD-3 build gate.
- **Release gate:** [0532](../0532-verify-territory-patterns-before-release/brief.md) must pass before public cosmetic release/activation; 0529 local planning and implementation retain the existing task dependencies above. Record the verification evidence before activating/publishing.
- **Blocks:** 0481 (only the existing owner-ruled requirement that pattern IAP be built and enabled properly; flags/live sales condition remains recorded in 0481).
- No separate shared-flow rebuild, flags or custom upload work is part of this brief. The public paid pattern feature is complete only when the catalog, verified grant and actual use checks pass. No console, deploy or purchase actions were taken when filing.
