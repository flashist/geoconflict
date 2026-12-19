# Migrate `PrivilegeRefresher` to fail-closed — first paid entitlement trigger met

## ID
0008

## Sprint
Sprint 11

> Pulled from the Backlog board on 2026-12-19 MSK at the owner’s request, relayed by Lead (territory patterns).

## Priority
5

## Status
✅ Done (agent-closed — not owner-verified)

> **2026-12-19 MSK — local completion.** Owner-approved implementation and verification complete. [Review](review.md) closed-out, Round 1 Ready to merge, zero findings. [Worklog](worklog.md) records 244/244 suites, 5,572 passed, 1 Docker secret-boundary skip; focused 6/6 suites, 100/100 passed; TypeScript, scoped ESLint and diff checks passed. Both reviewers measured (`gpt-6.2-sol`). Both passes used the same model. A different model is recommended for a broader second opinion. [ADR-102 dated amendment](../../../knowledge-base/decisions/adr-102-privilege-refresher-fails-open.md) complete; [ADR-129](../../../knowledge-base/decisions/adr-129-preserve-confirmed-entitlements-and-degrade-paid-goods-safely.md) accepted. Production deployment and verification remain outstanding.

> **2026-12-19 MSK — historical local plan preparation.** Owner approved the next step («Одобряю следующий шаг») after Lead proposed 0008. Implementation plan approval is pending.

> **2026-12-19 MSK — trigger met (pre-implementation record).** Paid citizenship went live in September 2026; the [17 December IAP report](../../../knowledge-base/reports/2026-12-17-geoconflict-yandex-iap-potential.md) records actual citizenship purchases. ADR-102’s final trigger is any paid entitlement. The migration is due. On 2026-12-19 MSK the owner accepted local 0009 findings (Q4) and approved [0530](../../done/0530-enforce-pattern-ownership-from-profile-in-multiplayer/brief.md) (Q3) through Lead. The trusted pattern ownership path is now locally implemented and reviewed (✅ Done (agent-closed — not owner-verified)); 0008 is eligible for work. Current `PrivilegeRefresher.get()` still falls back to `FailOpenPrivilegeChecker` in the checkout. Previous status (2026-09-07): ~~🚧 Blocked — needs `0009` findings **and** the first paid entitlement (by design)~~. The reconciliation below is historical.

📌 **RECONCILED UP FROM THE [Backlog board](../../../sprints/backlog.md) ON 2026-09-07, on an owner
ruling given live in session and relayed through the spawning session.** This brief read
`🔲 Backlog` while the board row read the `🚧 Blocked` value above; the two disagreed, and the owner
ruled that the **board is the live record** — it carries specific, dated reasons, while the brief
looked stale.

🚨 **HOW THIS STATUS WAS ESTABLISHED, STATED PLAINLY SO A LATER READER CAN WEIGH IT: it was COPIED
FROM THE BOARD, NOT VERIFIED AGAINST THE WORLD.** ⛔ **Nobody checked this turn whether `0009`'s
findings are still outstanding or whether a paid entitlement now exists.** The owner's reasoning is
**evidence, not proof**, and it was recorded as such at the time it was given.

✅ **What does corroborate it, and is the reason no concrete blocker had to be invented:** this
brief's own *Context* already says the migration is **pre-committed to the first paid cosmetic**
(`adr-102`, owner ruling 2026-08-09) and must **not ship early**. The board's reason and the brief's
own text agree; only the status marker had drifted.

## Owner
fkit-coder

## Context

`PrivilegeRefresher` currently **fails open**: until a valid `cosmetics.json` loads, every worker
allows every cosmetic, and a load failure never discards a known-good checker. The behaviour is
inherited from upstream OpenFront.io — nobody on Geoconflict chose it, they inherited it.

The owner ruled on **2026-08-09** (recorded in `adr-102`): **accept fail-open while cosmetics are
free, and pre-commit to migrating to fail-closed at the first paid cosmetic.** This brief is that
pre-committed migration, written now so the decision does not quietly expire unnoticed.

**Historical rationale for the trigger (2026-08-09).** While every cosmetic is
free, fail-open costs nothing — the worst case is that players see cosmetics they would have been
allowed anyway. Flipping to fail-closed *today* would mean a `cosmetics.json` load failure denies all
cosmetics to all players: a visible, self-inflicted degradation guarding against a risk that does not
yet exist. The moment any cosmetic is **purchasable**, the arithmetic inverts — fail-open becomes a
revenue leak that hands paid goods to non-payers, silently, with no alerting.

⚠️ **`adr-102` records a known accepted gap: there is no alerting for "we are currently serving
fail-open."** Nobody would find out from telemetry. That gap is part of why this migration is
pre-committed rather than left to be noticed later.

**Historical trigger gate (2026-08-09):** ~~This task is blocked by design. It must not be picked up until the trigger fires.~~ The trigger has since fired on paid citizenship; owner accepted the 0009 findings and requires 0530 before this migration.

**The trigger, precisely** (owner ruling 2026-08-09, second ruling of that day): **any paid
entitlement** — anything a player pays real money for that confers an entitlement, whether or not
the cosmetics checker is what gates it.

Fires on: **paid citizenship** (~~99₽~~ 249 Yan (owner changed it in the Yandex console, 2026-09-25)), **Task 9** (re-enable flags — `adr-106`, planned paid
non-country cosmetic), **Task 9a** (territory patterns). Whichever ships first.

⚠️ **This wording replaced a narrower one earlier the same day, and the reason matters.** The first
attempt defined the trigger around what the cosmetics checker gates — "an IAP for a specific
cosmetic". Tracing the code showed `PrivilegeChecker.isAllowed()` (`src/server/Privilege.ts:16`) and
`CosmeticsSchema` (`src/core/CosmeticSchemas.ts:67`) gate **only patterns, colors, and flag
layers/colors**. Paid citizenship grants ad removal and the full emoji set — **neither goes through
this checker**. So the narrow trigger would not have fired at the launch of the first thing the
project sells, and this pre-commitment would have sat inert. **Do not re-narrow it to "cosmetics"
without re-checking that trace.**

**Historical roadmap correction (2026-08-09):** there is no "Sprint 5 cosmetics store". On 2026-12-19, 0011 was pulled into Sprint 11; 0010 remains on Backlog. `plan-index.md` assigns Tasks 9 and
9a to Sprint 4, but **neither appears in the Sprint 4 plan document** — both sit unsprinted on
`sprint-backlog.md`, blocked on payment infrastructure. `plan-sprint-5.md:150` records that Sprint 5's
cosmetics work depends on 9 and 9a shipping first.

## ⚠️ Dependency discovered 2026-08-09 — entitlements come from the upstream API

`Worker.ts:377` reads `flares = result.player.flares`. The entitlement list originates from the
**upstream OpenFront user API** (`ApiSchemas.ts:53`) — **not** from Geoconflict's profile server, and
not from Yandex.

- Selling a cosmetic through Yandex IAP requires the entitlement to originate from **Geoconflict's
  own** infrastructure. Making the checker fail closed while it is fed by a third-party identity
  service is a materially different and larger problem than "invert a boolean".
- `GutterAds.ts:35` already suppresses ads for any player whose flares contain a `pattern:` entry —
  so the project's primary revenue source is **already** gated on upstream-supplied data.
- **Not verified:** current upstream API traffic, effective runtime, egress and recipient geography remain UNKNOWN in the [0009 findings report](../../../knowledge-base/reports/2026-12-19-0009-upstream-api-and-pattern-entitlements-findings.md). The owner accepted the local findings with that residual on 2026-12-19 MSK (Q4, relayed by Lead); no production proof or additional production acceptance gate.
  Do not assume either way.

**Consequence for this task:** the findings are accepted and [0530](../../done/0530-enforce-pattern-ownership-from-profile-in-multiplayer/brief.md) is ✅ Done (agent-closed — not owner-verified). Apply ADR-102 catalogue availability policy to the trusted source. Denial of unavailable/unverified paid appearance must preserve ordinary join and approved free/default fallback, including startup grace and last-known-good catalogue behavior.

## What to build

1. **Invert the failure policy** so that an absent or invalid `cosmetics.json` denies a cosmetic
   rather than granting it — for **paid** cosmetics. Free cosmetics should not be collateral damage
   of a load failure; establish whether the data model can distinguish them, and if it cannot, say so
   before building, because that changes the shape of the fix.

2. **Add a startup grace window** — the shape `adr-102` pre-committed to. Workers start before the
   first successful load; denying everything during normal startup would be a self-inflicted outage
   every deploy. Define the window, and define what happens when it expires with no valid load.
   **State both explicitly; do not leave the expiry behaviour implicit.**

3. **Keep the last known-good checker on a refresh failure.** A transient refresh error must not
   discard a checker that was working. The failure being closed applies to *never loaded*, not to
   *loaded once and refresh failed*.

4. **Add the missing alerting.** The state "this worker is serving without a valid cosmetics
   checker" must be visible in telemetry — a metric or log the monitoring lane can alert on. This is
   the gap `adr-102` recorded; closing it here is part of the migration, not optional polish.

5. **Update `adr-102`** to record that its pre-committed trigger fired and the migration shipped —
   route that through `fkit-architect`, do not hand-edit the ADR.

## Verification steps

1. Unit: with no `cosmetics.json` ever loaded and the grace window expired, a **paid** cosmetic is
   **denied**.
2. Unit: within the grace window, behaviour is the documented startup behaviour (state which, and
   test it) — a deploy does not deny cosmetics to live players.
3. Unit: a checker that loaded successfully and then hits a refresh failure **retains** the last
   known-good state — it does not fall back to denying.
4. Unit: free cosmetics behave per the decision in step 1, and there is a test asserting it either
   way so the choice is pinned.
5. Telemetry: a worker running without a valid checker emits the new signal; a worker with a valid
   checker does not. Verified by test, not by inspection.
6. Integration across workers: the policy is consistent on every worker, not just worker 0 — the
   architect's survey notes games are sharded by `simpleHash(gameID) % numWorkers`, so a per-worker
   inconsistency would present as a player-specific bug that is painful to reproduce.
7. Full suite green: `npm test`.
8. `adr-102` updated to reflect the shipped migration.

## Notes

- **Depends on:** 0530 (trusted pattern ownership implementation, Done).
- Accepted 0009 findings are the prerequisite of 0530.
- **Trigger met:** the other condition, the first paid entitlement going live, was met by paid citizenship in September 2026 (ADR-102; 17 December IAP report).
- **Blocks:** 0011, 0529 (fail-closed enforcement before enabling paid patterns).

- Authority: owner ruling 2026-08-09, recorded in `adr-102`. This brief exists so the pre-commitment
  is a scheduled task rather than a promise in a document.
- **When pulling this into a sprint, re-read `adr-102` first** — if the monetization shape changed in
  the meantime, the trigger condition may need restating before the work starts.
- Sequence *before* the first paid cosmetic is announced to players, not after. Shipping the leak and
  patching it later means paid goods were already given away.
