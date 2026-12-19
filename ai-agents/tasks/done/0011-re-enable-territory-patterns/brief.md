# Re-enable territory patterns as a paid cosmetic (Task 9a)

## ID
0011

## Sprint
Sprint 11

> Pulled from the Backlog board on 2026-12-19 MSK at the owner’s request, relayed by Lead (territory patterns).

## Priority
6

## Status
✅ Done (agent-closed — not owner-verified)

> **2026-12-19 MSK — local completion.** Closed via `fkit-task-done` by Producer at Lead's request, with the agent-closed marker. Owner approved the [plan](plan.md) verbatim «Да, реализовать 0011 после 0008», then selected live in the Lead session, relayed by Lead, «Да, принять локальные проверки и завести проверку до релиза». [Review](review.md) Status `closed-out`; Round 2 Ready to merge (validation-gated), R1 and supplemental import regression resolved, zero new confirmed defects. Both passes used the same model. A different model is recommended for a broader second opinion. [Worklog](worklog.md): final full unit suite 247/247, 5,604 passed, one Docker-boundary skip; TypeScript, scoped lint, diff check, post-fix isolated build and browser smoke passed. Earlier intermittent failures and retries remain recorded. Six further Solo matches, 24 timed samples, 5,812 pixel comparisons, zero mismatches; original two-pixel anomaly cause unresolved. The owner accepted local evidence for this closure and transferred the outstanding actual two-browser multiplayer match (both views, teams, capture/transfer and incremental repaint), weak physical-device steady/incremental performance, practical memory measurements and anomaly revisit to [0532](../../backlog/0532-verify-territory-patterns-before-release/brief.md) (Sprint 11 P9). Public cosmetic activation, including free patterns/picker and paid offers, waits on 0532; 0529 local work is eligible. DB integration, the Docker harness, production and real SDK/payment verification remain unverified in 0011. Prior checkpoints below are historical.

> **2026-12-19 MSK — implementation started.** Owner approved «Да, реализовать 0011 после 0008», recorded in the [approved plan](plan.md). [0008](../../done/0008-privilege-refresher-fail-closed-migration/brief.md) is ✅ Done (agent-closed — not owner-verified) after local implementation and review. The dependency gate is discharged at task level. Production deployment and validation remain outstanding. Implement the approved plan; 0529 remains Backlog until 0011 is complete.

> **2026-12-19 MSK — historical blocker refresh.** Payment/catalog foundation 0014 and shared purchase flow 0495 (B3) + 0496 (B4) are recorded ✅ Done *(agent-closed — not owner-verified)*; 0497 live verification remains open. The old payment-infrastructure wait is discharged at task level. 0009 local findings were accepted by the owner (Q4, Lead, 2026-12-19 MSK); [0530](../../done/0530-enforce-pattern-ownership-from-profile-in-multiplayer/brief.md) is ✅ Done (agent-closed — not owner-verified); only 0008 fail-closed remains as an open task dependency. ADR-102’s trigger has fired. Owner rulings on the initial candidate set, colors, free/paid split and legacy ad coupling are recorded below. The per-design provenance and licensing evidence is recorded below; attribution and license compliance remain implementation and release criteria. Previous status (2026-09-07): ~~🚧 Blocked — `0009` findings + payment infra + owner rulings (pattern set, ad coupling)~~. The reconciliation below is historical.

📌 **RECONCILED UP FROM THE [Backlog board](../../../sprints/backlog.md) ON 2026-09-07, on an owner
ruling given live in session and relayed through the spawning session.** This brief read
`🔲 Backlog` while the board row read the `🚧 Blocked` value above; the two disagreed, and the owner
ruled that the **board is the live record** — it carries specific, dated reasons, while the brief
looked stale.

🚨 **HOW THIS STATUS WAS ESTABLISHED, STATED PLAINLY SO A LATER READER CAN WEIGH IT: it was COPIED
FROM THE BOARD, NOT VERIFIED AGAINST THE WORLD.** ⛔ **Nobody checked this turn whether
[`0009`](../../done/0009-self-host-upstream-openfront-api-dependency/brief.md)'s findings are still
outstanding, whether payment infrastructure now exists, or whether the owner has since ruled on the
pattern set or the ad-suppression coupling.** The owner's reasoning is **evidence, not proof**, and it
was recorded as such at the time it was given.

✅ **What does corroborate it, and is the reason no concrete blocker had to be invented:** this brief's
own *Notes* already list exactly these four dependencies — *"0009 (entitlement origin), Sprint 4
payment infrastructure, an owner decision on the pattern set, and an owner ruling on the
ad-suppression coupling."* The board's reason and the brief's own text name the same four things; only
the status marker had drifted.

## Owner
fkit-coder

## Context

The sibling of `0010`, and the second root of the cosmetics monetization chain. `plan-index.md:88`
assigns Task 9a to Sprint 4 and describes it as a *"high-visibility cosmetic; upsell surface"*, but
like flags it appears in **no** sprint plan document and had **no brief** — it sat on
`sprint-backlog.md` as unsprinted work. **Sprint 5 Task 15** (custom uploaded patterns) depends on it
(`sprint-backlog.md:91`).

**Patterns are the highest-visibility cosmetic in the game.** A flag is a small badge; a territory
pattern colours the player's entire claimed area, so every opponent sees it for the whole match.
That makes it the strongest upsell surface — and also the one where a rendering regression is most
visible.

**The plumbing already exists.** `CosmeticsSchema` (`src/core/CosmeticSchemas.ts:67`) models
`patterns` and `colorPalettes`; `PrivilegeChecker.isPatternAllowed()` (`src/server/Privilege.ts:60`)
and `isColorAllowed()` (`:101`) already gate them; `PatternDecoder` handles rendering. This is a
re-enable and a content decision, not a build from scratch.

⚠️ **Historical ad coupling (legacy gutter ads).** `src/client/GutterAds.ts:35` suppresses gutter ads for a player whose flares include a `pattern:` entry. The owner has ruled to remove this coupling (see below). The [17 December IAP report](../../../knowledge-base/reports/2026-12-17-geoconflict-yandex-iap-potential.md) clarifies that legacy Fuse gutter ads are disabled in the Yandex iframe, while current Yandex interstitial suppression is determined by paid citizenship. Remove the legacy pattern-triggered gutter-ad suppression as part of this task. The approved shared purchase-flow spec already requires paid items to confer full paid citizenship, including the existing interstitial-ad benefit; changing that rule requires a new owner ruling.

**Current evidence (2026-12-17 report):** 31 inherited pattern designs, zero pattern catalog products and zero pattern palettes in the inspected repository; the live Yandex console was not checked. The picker/preview and territory renderer survive, but the match checks legacy `flares` and the old payment path is unsuitable for Yandex. The initial candidate set is owner-approved below, with the completed provenance and licensing findings recorded below. See the report’s graphics inventory and `LICENSE-ASSETS`.

## Owner rulings — 2026-12-19 MSK

Both rulings were given live by the owner and relayed by Lead.

**Q1 — initial pattern set.** Asked «Какой набор узоров выводим первым? Producer предлагает 3 бесплатных (вертикальные и горизонтальные полосы, шахматка) и 3 платных (диагональ, горный хребет, печатная плата). Существующие цвета территории и границ. Каждый дизайн предварительно проверим по происхождению и правам.» Owner, verbatim: **«3 бесплатных + 3 платных (рекомендую)»**.

- Free: `stripes_v` (vertical stripes), `stripes_h` (horizontal stripes), `checkerboard`.
- Paid: `diagonal`, `mountain_ridge`, `circuit_board`.
- Use current territory and border colors, including team colors. Additional palettes are outside the initial scope.
- Each candidate is subject to a documented provenance, licensing and attribution review. Rights clearance is outstanding for the set. Exclude any design whose rights are uncertain and return proposed original replacements to the owner for a decision before including them.

**Q2 — legacy ad coupling.** Asked «Убираем старую связь узоров с отключением боковой рекламы OpenFront? Бесплатные узоры не влияют на рекламу. Платный узор, согласно уже принятой спецификации, даёт платное гражданство и его действующие рекламные льготы в Яндекс.Играх.» Owner, verbatim: **«Да, убрать старую привязку (рекомендую)»**.

- Remove the old OpenFront pattern-to-gutter-ad suppression link. Free patterns have no effect on advertising.
- A confirmed paid pattern purchase confers full paid citizenship and its existing Yandex Games advertising benefits under the approved [shared purchase-flow spec](../../../knowledge-base/reports/2026-10-24-design-shared-purchase-flow.md).
- Exact prices, sale product grouping, catalog registration/approval and purchaser verification remain in [0529](../../backlog/0529-enable-yandex-iap-for-territory-patterns/brief.md).

## Completed pattern provenance findings — 2026-12-19 MSK

The [territory-pattern provenance findings](../../../knowledge-base/reports/2026-12-19-0011-territory-pattern-provenance.md), including the public upstream supplement (§5), update the evidence available at Q1. All six exact JSON entries (including names and bitmask keys) match upstream OpenFrontIO commit `822d08bb7cc4d14c75bc0882e326b2a07b10de75` (2025-11-03). The public historical `LICENSE-ASSETS` is byte-identical to the first fork import. It licenses `/resources` under CC BY-SA 4.0 with attribution to OpenFront or OpenFront LLC and excludes external premium API assets and `/proprietary`. No evidence identifies these six repository bitmasks as excluded assets, including the three former `donor` designs. Architect recommends retaining all six. The owner's exact selection in Q1 was conditional on provenance, and the completed findings support retaining that set. Individual authorship and absolute legal clearance remain unestablished. Implement and verify applicable attribution and license obligations before release. Investigate any actual new rights claim and resolve it before including the affected design; return proposed original replacements to the owner for approval where needed.

## ⚠️ Outstanding gates and historical payment blocker

1. **Historical entitlement source: upstream OpenFront API** — `Worker.ts:377`,
   `ApiSchemas.ts:53`. The accepted [0009 findings report](../../../knowledge-base/reports/2026-12-19-0009-upstream-api-and-pattern-entitlements-findings.md) §3.3 identifies the missing trusted path. [0530](../../done/0530-enforce-pattern-ownership-from-profile-in-multiplayer/brief.md) delivered the local verified profile ownership mechanism (✅ Done (agent-closed — not owner-verified)). Current legacy API runtime/traffic/egress/geography remain UNKNOWN; no production proof.
2. **Fail-closed migration [0008](../../done/0008-privilege-refresher-fail-closed-migration/brief.md) completed locally** after 0530 delivered the trusted ownership check. Owner-approved implementation; ✅ Done (agent-closed — not owner-verified). Its review is closed-out. Production deployment and validation remain outstanding.
3. ~~Payment infrastructure must be live (Sprint 4 Yandex payments + catalog approval, externally blocked).~~ Foundation task `0014` and B3/B4 (`0495`, `0496`) are Done. Registration/approval of the **new pattern products** and live purchaser verification belong to `0529`.
4. **Provenance/licensing evidence recorded** in the completed findings above. Attribution and applicable license compliance remain implementation and release criteria; investigate and resolve any actual new rights claim before releasing the affected design.

## What to build

1. **Use the six designs and existing colors approved above**, supported by the completed provenance findings. Implement and record CC BY-SA 4.0 compliance before release: attribution to OpenFront or OpenFront LLC, license notices, change information, ShareAlike for distributed adaptations and preservation of recipients’ licensed rights without additional restrictions. Investigate any actual new rights claim. Exclude designs with unresolved rights or third-party marks/characters (including `openfront_qr`, `openfront`, `grogu`, `grogu_head` from the initial offer); return proposed original replacements to the owner for a decision where needed. Record evidence of the owner-approved set and delivered license compliance before shipping.
2. **Re-enable the pattern selection path** through the existing `PatternDecoder` pipeline and the
   `PlayerPattern` model. `DefaultPattern` (`CosmeticSchemas.ts:92`) is the existing no-pattern
   fallback — preserve it for players with no entitlement. Use the trusted Geoconflict-owned entitlement source implemented by `0530`, with `0008` fail-closed enforcement. The picker reads the verified owner view; stored refs are preferences, and multiplayer authorization is performed by 0530. The server must resolve the selected pattern/palette against durable ownership or the approved free set; a legacy flare or client selection alone cannot establish a new paid entitlement. Use existing rendering/preview and selection persistence.
3. **Remove the legacy pattern-based gutter-ad suppression** per the owner's ruling above. Free patterns must have no advertising effect. Preserve the approved Yandex paid-citizenship ad benefit for paid pattern purchases.
4. **Wire the picker UI into both HTML templates** — `src/client/index.html` **and**
   `src/client/yandex-games_iframe.html`. The Yandex one is what production serves.
5. **All user-visible strings via `translateText()`**, keys in **both** `en.json` and `ru.json`.
6. **Do not build the purchase flow here** — ship the approved picker, rendering and entitlement-checked selection as a standalone unit using the trusted mechanism implemented by `0530` and hardened by `0008`. Keep public paid offers disabled until `0529` registers/approves the Yandex products, connects them to the existing shared purchase flow and verifies the purchaser can use the pattern. Scope is territory patterns only.

## Owner ruling — local verification acceptance and pre-release gate (2026-12-19 MSK)

Mark selected live in the Lead session, relayed by Lead, verbatim **«Да, принять локальные проверки и завести проверку до релиза»**. Accept the bounded local evidence in the [worklog](worklog.md) for 0011 local completion: actual Solo browser gameplay, two local WebSocket peers (GameServer harness), team/territory renderer (synthetic paused browser scene), and +2.8% mean steady render time at 4× CPU throttle (5.814 → 5.975 ms on that earlier snapshot). These checks do not establish real two-browser network gameplay or low-end physical-hardware performance. The full real local/authorized staging two-browser match (both views, player-to-player capture/transfer and teams), representative weak physical-device steady and incremental performance, memory if practical, and anomaly revisit transfer to [0532](../../backlog/0532-verify-territory-patterns-before-release/brief.md). The original two-pixel anomaly remains unexplained: six additional local matches, 24 timed samples, 5,812 comparisons, zero mismatches after the earlier clean retry. No root cause established.

For verification steps 1, 5 and 9 below, accept the documented local scope now and discharge the transferred real-match and physical-device portions through 0532 before public release or player-visible activation (including free patterns/picker and paid offers). The ruling leaves other implementation and verification criteria and coder review closeout in force. 0011 remains 🔄 In progress until the authorized mover after review closeout. No production access or actual purchase authorized. 0529 local planning and implementation may proceed once 0011 closes; its public release/activation waits on 0532.

## Verification steps

1. An entitled player can select a pattern; it renders across their **whole territory** and is
   visible to other players in the same match.
2. An unentitled player cannot select a gated pattern — enforced server-side via
   `PrivilegeChecker.isPatternAllowed()`, not merely hidden in the UI.
3. A player with no pattern renders `DefaultPattern` correctly — no visual regression for the
   majority of players who own nothing.
4. **Ad-suppression behaviour matches the owner's decision**, asserted by a test: granting or selecting a pattern
   does not suppress legacy gutter ads through the old pattern linkage. Free patterns have no
   advertising effect. Paid citizenship retains its existing Yandex interstitial benefit; paid
   purchase end-to-end verification belongs to `0529`.
5. Pattern rendering is correct at territory edges and after territory changes hands mid-match —
   the visually risky cases.
6. Picker present in **both** rendered templates (grep `static/`, not just the source).
7. Every new string resolves in `en` and `ru`; no hardcoded literals in the diff.
8. Renders correctly at the **360×430** minimum Yandex viewport.
9. Performance: no measurable frame-rate regression on a low-end device with many patterned
   territories on screen. ⚠️ Patterns are full-territory fills, so this is the one cosmetic with a
   plausible rendering-cost impact — and mobile WebGL/memory failures are already a known live issue.
10. `npm test` green; `npm run lint` clean.
11. Verify every included design against the completed provenance findings and record release attribution, license notices, change information and applicable CC BY-SA 4.0 compliance. Investigate any actual new rights claim, exclude unresolved designs and obtain owner approval of any original replacements. Check the specified free/paid split and existing territory/border colors (including team colors), with no additional palettes. Approved free designs and gated paid designs are selectable only as allowed. Verified ownership enables the same design in a fresh session; a forged local choice or legacy flare cannot unlock the paid design. Check team readability and territory boundaries. Paid purchase end-to-end verification is in `0529`.
12. **Account-confirmation notice before picker activation.** Update and verify the existing [0397](../../done/0397-show-players-whether-their-session-is-verified/brief.md) “Not confirmed” notice in EN/RU to explain that paid territory patterns are unavailable for new multiplayer admission until the account is confirmed, with purchases retained. Evaluate and record whether unverified non-citizens are affected, given that all paid items confer paid citizenship; extend the notice to them if affected. This is required before player-visible activation under the [ADR-124 amendment](../../../knowledge-base/decisions/adr-124-join-token-profile-server-vouches-for-the-game-servers-identity-funnel.md#amendment--2026-12-19-msk-0530-verified-only-paid-pattern-admission) and [0530 approved plan](../../done/0530-enforce-pattern-ownership-from-profile-in-multiplayer/plan.md), which defers picker/sales/UI activation.

## Notes

- **Depends on:** 0530, 0008, 0014, 0495, 0496
- **Dependency context:** 0530 (trusted ownership, following accepted 0009 findings, Done), 0008 (fail-closed enforcement, Done locally), 0014 (payment/catalog foundation, Done), 0495 + 0496 (B3 and B4 of the shared purchase flow, Done), with the completed per-design provenance/licensing findings recorded above and attribution/license compliance required before release. The pattern set, colors, free/paid split and legacy ad coupling are owner-ruled above. OD-3, OWNER RULING 2026-10-24, verbatim **"Full flow, B3 + B4 (Recommended)"**, live `AskUserQuestion` in the lead session, relayed by `fkit-lead` to a spawned `fkit-producer` (ADR-021/037); ⛔ not producer precedent. Replaces the earlier wait on the design task, whose spec is now approved; quoted in the shared purchase-flow spec §9.1. The foundation tasks are discharged; the new catalog and purchase work is `0529`.
- **Blocks:** 0532, 0529, 0481 (the custom-uploads talk, which waits on this task by OWNER RULING 2026-10-24, relayed by `fkit-lead` to a spawned `fkit-producer`; ⛔ not producer precedent: *"Should be taken into work only after flags/patterns are re-enabled and in-apps for them are built/enabled properly."*). The pattern IAP part of that existing gate is satisfied by 0529; 0481 stays on Backlog.

- Sibling of `0010` (flags). Reuse the existing common entitlement and purchase plumbing. The owner requested patterns only for Sprint 11; the flags task remains on Backlog.
- Initial split is the owner-selected three free and three paid, supported by the completed provenance findings above; attribution/license compliance remains a release criterion. Public paid offers remain gated by `0529`; all public territory-pattern release/activation also requires [0532](../../backlog/0532-verify-territory-patterns-before-release/brief.md).
- Effort from `plan-index`: ~1 week. Predates the `0009` and ad-coupling discoveries; treat as a floor.
- Related: `adr-102` (the entitlement checker and its fail-open behaviour), `0009`, `0010`.
