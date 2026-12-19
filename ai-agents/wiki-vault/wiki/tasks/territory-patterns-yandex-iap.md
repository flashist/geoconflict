# 0529 — Enable Yandex IAP for territory patterns and verify purchaser activation

**Source**: `ai-agents/tasks/backlog/0529-enable-yandex-iap-for-territory-patterns/brief.md`
**Status**: backlog
**Sprint/Tag**: Sprint 11 P7 (append rank pending merit confirmation) / paid pattern products / task 0529

## Goal

Activate the owner-approved paid patterns `diagonal`, `mountain_ridge`, `circuit_board` through the existing Yandex Games shared purchase flow and verify actual buyer use. 0011 restored the local picker/rendering/selection and left paid candidates disabled. Owner-confirmed sale grouping, prices and descriptions remain due. All buyers receive full paid citizenship with the item, including its existing verified-paid interstitial benefit; price above citizenship alone (last confirmed 249 Yan). Existing colors only. Guests log in through the shared continuation before buying.

## Key Changes

- Pending local item preparation: owner confirms sale units/pricing/offer descriptions; map each product exactly to durable item and authorized pattern/palette, refuse unknown IDs/combinations. Verify six-design provenance and the applicable CC BY-SA notices, attribution, change information, ShareAlike and preservation of licensed rights delivered by 0011. Investigate actual new rights claims; only owner-approved original replacements where needed.
- Reuse B3/B4, `durable_item` grant/registry, verified owner view, reconciliation and already-owned refusal, per-product analytics, localized offer/inbox/restart copy and safe Later path. Confirmed authoritative purchase grants exact item plus paid citizenship once. Preserve permanent purchase even if withdrawn; no local ref/legacy flare/unverified payment grants access. Integrate 0530 verified admission, 0008 fallback and 0011 selection/rendering. Existing ADR-129 and OD-2 privacy apply; citizenship purchase remains intact.
- Pending separate owner-authorized console registration and approval/activation: match active catalog, SDK price/currency and product IDs/descriptions to local grant mapping. Real Yandex test buy and actual pattern use visible to peers, same verified account on another device without repurchase, denial for other/unverified account, cancellation/failure, recovery/idempotence and verified owner-only entitlement list. Verify ad behavior and item analytics (new grant vs recovery). Record B4 migration/grant/privacy evidence and residual 0497 concern before enabling sales.

## Outcome

**Local work eligible, task still Backlog.** 0530, 0008, 0011, 0014, 0495 and 0496 are recorded Done. B4v 0497 continues to wait independently on 0527; deployed privacy/ownership proof remains open. The owner ruling «Да, принять локальные проверки и завести проверку до релиза» transferred 0011 release checks to 0532. Local planning/implementation, local catalog/offer/grant preparation and simulated verification may proceed after 0011 closure. **0532 gates public cosmetic release and player-visible activation (including paid offers and real purchaser activation).** Real catalog actions, purchases and production access require separate authorization. Product decisions, registration/approval, real purchaser and deployed privacy/ownership checks remain outstanding; no paid activation, deployment or real purchase recorded. 0481 retains its gate on properly enabled pattern IAP plus live/selling flags.

Source anchors: `brief.md` — `Owner ruling — pre-release verification gate (2026-12-19 MSK)`, `What to build`, `Verification steps`, `Notes`; `ai-agents/sprints/sprint-11.md` — `Addendum — 0011 local completion`.

## Related

- [[tasks/territory-patterns]]
- [[tasks/territory-patterns-pre-release-verification]]
- [[tasks/multiplayer-pattern-ownership]]
- [[tasks/privilege-refresher-fail-closed-migration]]
- [[tasks/durable-items-entitlements]]
- [[systems/shared-purchase-flow]]
- [[decisions/adr-129-preserve-confirmed-entitlements-and-degrade-paid-goods-safely]]
- [[decisions/licensing-compliance]]
- [[decisions/sprint-11]]
- [[tasks/parked-paid-features-discussion]]
