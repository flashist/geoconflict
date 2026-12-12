# 0526 — Boat landing troop accounting

Research findings, 2026-12-10. **Research only; no gameplay or UI decision approved.**

## Findings and recommendation

**Both reports are confirmed in local deterministic core runs.** Unused landing troops cease to be allocated when the land attack finishes. There is an additional accounting effect: natural completion also **debits free reserve by the floored combat expenditure**, rather than returning survivors. This is not a ship being sunk or a second battle. See the separate A/B ledgers below and `src/core/execution/AttackExecution.ts:171` / `src/core/game/PlayerImpl.ts:843`.

- **A, overcommit:** sending 50,000 raw troops used 5,790.282801980918 in combat, discarded a positive remainder of approximately 44,209.7171980191, then removed another 5,790 from free reserve. Final free reserve: **44,210**, from 100,000. A smaller 20,000 commitment conquered the same island on the same tick with identical combat expenditure, leaving **74,210** free reserve.
- **B, water-separated defender:** the reachable 64-tile island was exhausted while the defender remained alive on a genuinely separate 256-tile island. Combat expenditure: **2,338.2733691812778**; positive remainder: approximately **47,661.7266308187**; extra free-reserve debit: **2,338**; final free reserve: **47,662**. This was not defender elimination. Connecting the defender's land, while keeping 320 defending tiles and the same initial reserves, let the invasion continue and eliminate the defender.

**Recommendation: option 3, preserve unused troops, as the direction for a separate owner-approved design.** The measured accounting has no destination for surviving troops and also charges free reserve again. The main tradeoff is cheaper repeated naval invasions and potentially weaker island/coastal defense. The evidence justifies addressing accounting; it does **not** establish a balanced return policy or authorize implementation. Timing, destination, caps and cancellation abuse remain owner/design decisions. Confidence: **high** for the local accounting; **low** for projected match-balance effects.

**Units:** every ledger uses raw core troop units. The UI divides by ten and abbreviates (`src/client/Utils.ts:27`); 50,000 here is displayed as `5.00K`. Fractional combat losses are real core values; free reserves use integer storage with floor rounding (`src/core/Util.ts:257`). Do not read raw totals as the UI's soldier count.

## Authorization, frame and context

- Caller: `fkit-lead`, driving `fkit-sprint-ship-loop`; fresh architect research worker. Owner absent from this worker.
- Approval relayed verbatim: **“Утвердить план исследования 0526 (Recommended)”**, **2026-12-10 17:49:10 UTC**, live lead-session `fkit_ask_owner` tool form (`AskUserQuestion`). This is caller-supplied authorization, not an independently observed approval in this worker. It unlocks research/report only.
- Approved plan: `ai-agents/tasks/backlog/0526-research-what-happens-to-unused-troops-after-a-boat-landing/plan.md`; `git hash-object` verified **8593812ccb823ee9ae1b7a1bfc22b2ff72fa67b7**. Historical “wait for approval” wording in that file is superseded only by the approval above.
- All source `path:line` references below were read against **HEAD 4d61ded9f673363a31680d8a97d8c23f51371acd**, working tree inspected 2026-12-10. Initial tracked diff: empty. Initial untracked files: the task's `plan.md` and `plan-review.md`; neither belongs to this worker. Package version: **0.0.168** (`package.json:3`); **no deployed-version equivalence established**.
- Runtime: **Node v24.13.0**, installed **tsx 4.20.3** via the Node import loader. No dependency install, server start, external request, production access or live-player action.
- Read the brief, `PROJECT.md`, existing `architecture.md`, and relevant ADRs. ADR-105 keeps compact-map shore defects separate: these probes use explicit valid shore bits, so they establish accounting after a successful landing, not compact-map correctness. ADR-107's tick-rate decision is unchanged; all timings here are simulation ticks, not measured wall time. No relevant settled ADR defining survivor-refund policy was found in the decision search.
- Wiki queried **before probes**, using **fkit-query** (current installed successor to legacy `wiki-query`). Read schema/index and `[[systems/game-overview]]`, `[[systems/execution-pipeline]]`, `[[systems/game-loop]]`; relevant one-hop context: `[[systems/configuration]]`, `[[systems/glossary]]`. Wiki establishes context, not either troop-loss finding. Gap: these pages do not explain the landing remainder and extra debit; this report supplies primary evidence.
- **Note: 3 commit(s) touched `ai-agents/` since the wiki was last synced (`7a5b3fb8a86716ef19c95b93816db7852e646d69`) — this answer may not reflect the latest changes. Consider running /fkit-wiki-sync.** Observed commits: `6b532772`, `b680eb57`, `4d61ded9`; the approved plan's count of 2 was historical. No wiki write or sync performed.
- No dependencies added. The current brief's **Depends on / Blocks** fields both say nothing; Sprint 10 lists 0526 independently at P5 and its addendum says it does not gate the four carryover checks. No Sprint 9 deploy or carryover verification was awaited. **Knock-on: none (checked)** for this research delivery; a future gameplay task is not created here.

## Evidence labels and limits

| Label | Meaning in this report |
|---|---|
| Runtime-observed | Real core implementations executed locally; measurements include state mutations, emitted Player/Unit/Display updates and actual `renderTroops` output. |
| Code-traced | Read source control flow; not a claim that the alternate branch ran. |
| Browser-observed | **None.** No screenshot or actual UI layout/render/reaction-time observation. Equivalent update/format traces are supplied. |
| Hypothesis | Projected incentives, clarity or balance consequences; not measured player behavior. |
| Unverified | Deployed behavior, real-map prevalence, multiplayer/AI/bot outcomes, human comprehension, unexecuted terminal branches and candidate refund implementations. |

The main probes intentionally register **no PlayerExecution**, bots, win checks, structures or other actions. This isolates accounting with **zero regeneration**, no attack merges and no opposing allocations. Supplemental runs register unchanged PlayerExecution for both humans and reconcile its actual rounded growth separately. They are not full-game or network replay tests. Fixed handcrafted initial ownership/reserves replace normal spawn expansion; no repository maps, configuration or tests are edited. Synthetic map geometry is constructed in memory and passed into existing `GameMapImpl` / `createGame`, following the existing setup helper's pattern (`tests/util/Setup.ts`, anchors `new ConfigClass` and `createGame`). Unlike `TestConfig`, the probe uses **unmodified DefaultConfig combat and attack speed**; `tests/util/TestServerConfig.ts` is only a local server stub, and no network method is invoked. Wrappers log calls and forward the original arguments/results without changing game rules.

## Source trace

```mermaid
flowchart TD
  I[boat intent] --> T[TransportShipExecution.init]
  T --> D[buildUnit: reserve minus commitment; ship holds cargo]
  D --> L[Completed path: conquer landing tile]
  L --> A[AttackExecution: ship cargo; removeTroops false]
  A --> C[Per-tile combat reduces attack allocation]
  C --> Q[Frontier queue exhausted]
  Q --> R[retreat with zero malus]
  R --> S[allocation minus original commitment becomes negative]
  S --> F[addTroops negative removes free reserve]
  F --> X[delete attack; no survivor allocation remains]
```

1. **Dispatch and debit.** `src/core/execution/ExecutionManager.ts:77` maps a `boat` intent to TransportShipExecution with target, destination, troops and optional source. `src/client/Transport.ts:588` constructs that intent. The probe enters at that same execution boundary, bypassing UI/server ordering. Transport init bounds cargo by free reserve (`TransportShipExecution.ts:99`), selects the shore via `src/core/game/TransportShipUtils.ts` (anchor `export function targetTransportTile`), checks construction/source, then builds the ship (`TransportShipExecution.ts:136`). `src/core/game/PlayerImpl.ts:889` removes cargo from reserve exactly once. Transport costs no gold (`src/core/configuration/DefaultConfig.ts:522`).
2. **Landing is a transfer, not another debit.** On path completion, `src/core/execution/TransportShipExecution.ts:234` directly conquers one landing tile; hostile landing queues AttackExecution with the full cargo and `removeTroops=false` (`TransportShipExecution.ts:239`). It then deletes the ship without the destroyed notification (`TransportShipExecution.ts:248`). Attack init skips debit when that flag is false (`src/core/execution/AttackExecution.ts:108`), and `src/core/game/PlayerImpl.ts:1163` registers the attack. Do not add deleted ship cargo to the new attack and count it twice: they are the **same commitment**, transferred at landing. The first tile is taken without an `attackLogic` call in these runs.
3. **Tick order.** `src/core/game/GameImpl.ts:349` ticks existing executions, then initializes pending executions, emits each player's current update and increments ticks. The ship lands on processed tick 165, its attack initializes that tick, and combat starts on tick 166. `src/core/GameRunner.ts:182` supplies executions during normal turn replay; this probe advances the same core tick directly.
4. **Combat.** Each accepted frontier tile computes attack/defense losses, stores the lower attack allocation, debits the defender, conquers the tile and checks low-territory cleanup (`src/core/execution/AttackExecution.ts`, anchors `const { attackerTroopLoss, defenderTroopLoss, tilesPerTickUsed }` and `this.handleDeadDefender()`). `src/core/configuration/DefaultConfig.ts:735` supplies actual combat math, including troop ratios, plains terrain and defender size. Defender debits are floored individually by `PlayerImpl.removeTroops`; attack allocations remain floating point. Different attacker/defender totals must not be conflated.
5. **Natural end.** In `src/core/execution/AttackExecution.ts:251`, an empty frontier calls `refreshToConquer()` and immediately `retreat()`. It does not wait for water-crossing access. The global refresh does **not** keep this attack alive; in B it also finds no reachable defender land. The 25% explicit-cancel malus is not applied to these natural completions.
6. **Remainder destination and extra debit.** Let original commitment be K, combat expenditure C, positive allocation before cleanup R = K − C. Because `removeTroops=false`, `src/core/execution/AttackExecution.ts:184` sets the allocation to R − K = −C. It passes that negative number to `PlayerImpl.addTroops` (`AttackExecution.ts:191`); `src/core/game/PlayerImpl.ts:843` routes negative addition to `removeTroops`, which floors/clamps it against available reserve (`PlayerImpl.ts:850`). With enough reserve, the extra debit is floor(C). `src/core/game/AttackImpl.ts:47` deletes the attack from both players' lists without transferring troops. **R is removed from accounting, not held in land, another ship, defender reserve or a return queue.** The deleted object's negative troop field is inert diagnostic state, not an active negative army.
7. **Low-territory cleanup.** `src/core/execution/AttackExecution.ts:343` invokes conquerPlayer and spreads conquest once the defender has fewer than 100 tiles. `src/core/game/GameImpl.ts:908` transfers **gold**, not defender or attacker troops. A and the connected B control consume the final 99 tiles without extra per-tile combat. B stays at least 256 tiles and never enters this branch. `src/core/game/PlayerImpl.ts:342` defines alive by territory count; a dead player's residual numeric reserve is not transferred to the attacker.
8. **Merges/opposing attacks.** Attack init can offset opposing attacks (`AttackExecution.ts:128`); outgoing boat attacks are not merged at their initialization because sourceTile is non-null (`AttackExecution.ts:142`). A later ordinary land attack can have a different merge path. None is scheduled here; those effects are not included in the ledgers or proven safe.

**History, not intent proof:** `git log -5 --oneline -- src/core/execution/AttackExecution.ts` returns only the fork's first commit `feea527d`; `git blame -L 170,195` attributes the subtraction/comment to that commit. The comment says startTroops were not removed from owner troops, but the transport path already removed them in buildUnit. This establishes an inherited inconsistency, not an owner decision to charge this amount for balance.

## Reproducible setups and run results

All coordinates inclusive, origin upper-left, raw tile ref = y × 80 + x. Full map **80×40**; mini path map **40×20**, derived by 2× coordinate reduction as used by MiniAStar. Ocean elsewhere; every land tile is plains (magnitude 1); shore flags are calculated from actual neighbors. There is no neutral land, hidden mainland, diagonal isthmus, structure, fallout, alliance, traitor state or third player. Both players are **PlayerType.Human**, IDs `a`/`d`, client IDs `client-a`/`client-d`. Attacker initially owns x=4..11,y=12..19 (**64 tiles**) and 100,000 reserve; defender initially has 10,000 reserve. IDs seed PlayerImpl's PRNG (`src/core/game/PlayerImpl.ts:122`); AttackExecution's fixed seed is **123** (`src/core/execution/AttackExecution.ts:22`). No global random map generation or game seed is used.

Configuration: DefaultConfig, FFA, Singleplayer, Normal map size, Medium difficulty, NPCs disabled, bots=0, infinite gold/troops off, instantBuild off, startGold=0, donations off, isReplay=false. The `gameMap: Asia` enum is a required **configuration label**, not a claim that the Asia asset was loaded. Actual geometry is the in-memory recipe below. Tests' real binary map fixtures were inspected but the small ocean fixture (16×16, 134 land tiles) cannot hold B's disconnected >100-tile survivor plus both coasts; no fixture/map asset was changed.

At ticks 0..150 run empty core ticks to pass 100 spawn ticks + 50 immunity ticks (`DefaultConfig.ts:723`, `DefaultConfig.ts:356`). Before launch, `g.ticks()` is 151. Add TransportShipExecution with target `d`, destination **(24,16)** and explicit source **(11,16)**. Process tick 151 for debit/init, 152..164 for travel, **165 for landing**, then combat/cleanup until actual terminal; process three subsequent ticks. The probe aborts after 10,000 iterations if completion is absent; no run hit that cap. Ledger tick numbers below are the **processed tick**, not post-increment `g.ticks()`.

| Run / duplicate | Defender geometry | K | Initial 4-/8-neighbor components | Combat calls | Last combat / cleanup tick | Final attacker reserve | Defender reserve / tiles / alive | Result |
|---|---|---:|---|---:|---|---:|---|---|
| A-50 / A-50-repeat | x=24..39,y=8..23 | 50,000 | [256] / [256] | 156 | 182 / 182 | 44,210 | 3,916 / 0 / false | **Confirmed**: positive remainder removed; extra reserve debit. |
| A-20 / A-20-repeat (smaller control) | Same as A-50 | 20,000 | [256] / [256] | 156 | 182 / 182 | 74,210 | 3,916 / 0 / false | Same conquest, combat cost and end tick; 30,000 more free reserve. Not claimed minimal commitment. |
| B-50 / B-50-repeat | Landing x=24..31,y=12..19; remote x=44..59,y=8..23 | 50,000 | [64,256] / [64,256] | 63 | 176 / 177 | 47,662 | 8,047 / 256 / true | **Confirmed** independently of defender elimination. |
| B-connected / repeat (topology control) | B plus x=32..43,y=16 bridge; remove x=59,y=8..19 (12 tiles) | 50,000 | [320] / [320] | 220 | 197 / 197 | 41,835 | 3,168 / 0 / false | Attack crosses the bridge and continues; survivor loss also occurs at natural end. |

All four paired runs compare **complete recorded JSON**, including every tick, original combat result, allocation change, reserve mutation and visible update trace: identical. A second fresh Node process reruns the entire suite and also matches byte-for-byte. No selectively ignored field. The connected control changes only defender terrain/ownership geometry (adding/removing 12 cells), keeping total defender land, both reserves, player types, launch route, troop commitment and seed the same. Geometry necessarily changes frontier shape and path length; it is not a claim to isolate those downstream combat differences.

B topology is stronger than “the drawing looks separate”: BFS measured both **4-neighbor and 8-neighbor** defender components before launch, and [256] after completion; all x=32..43 between its landing island and remote island are ocean initially. Thus no diagonal land connection can explain the result. There is no competing attacker/elimination action, and the remote component is well above the <100 global cleanup threshold. B-connected initially has one 320-tile component by both neighbor rules. The probe's final assertions include defender survival/256 tiles in B and no active boat/attack after either terminal.

## Numeric ledgers

**Columns:** F = attacker free reserve; S = active ship cargo; A = active attack allocation; T/R = cumulative transfer to attack / return to free reserve; C = cumulative actual attacker combat expenditure; Rrm = positive remainder removed at cleanup (cumulative, not extra combat); X = extra reserve debit (cumulative); D = defender free reserve / territory. Landing transfers K from S to A, so returned-to-reserve = **0 throughout the main runs**, and that one internal transfer is counted once. No troops remain allocated after cleanup. A/B values rounded to six decimals in tables; exact float values and mutation evidence follow. Deltas use integer reserves.

### A — 50,000 commitment on a fully reachable defender island

| Phase | Processed tick | F | S | A | C | Rrm | X | T/R | D reserve / tiles |
|---|---|---:|---:|---:|---:|---:|---:|---|---|
| Before launch | 151 (before) | 100000 | 0 | 0 | 0 | 0 | 0 | 0 / 0 | 10000 / 256 |
| After debit | 151 | 50000 | 50000 | 0 | 0 | 0 | 0 | 0 / 0 | 10000 / 256 |
| Before landing | 164 | 50000 | 50000 | 0 | 0 | 0 | 0 | 0 / 0 | 10000 / 256 |
| After landing / attack init | 165 | 50000 | 0 | 50000 | 0 | 0 | 0 | 50000 / 0 | 10000 / 255 |
| Before final combat tick | 181 | 50000 | 0 | 44469.545819 | 5530.454181 | 0 | 0 | 50000 / 0 | 4189 / 106 |
| After last combat, before cleanup | 182 (within tick) | 50000 | 0 | 44209.717198 | 5790.282802 | 0 | 0 | 50000 / 0 | 3916 / 0 |
| After terminal cleanup | 182 | 44210 | 0 | 0 | 5790.282802 | 44209.717198 | 5790 | 50000 / 0 | 3916 / 0 |
| Next tick +1 | 183 | 44210 | 0 | 0 | 5790.282802 | 44209.717198 | 5790 | 50000 / 0 | 3916 / 0 |
| Next tick +2 | 184 | 44210 | 0 | 0 | 5790.282802 | 44209.717198 | 5790 | 50000 / 0 | 3916 / 0 |
| Next tick +3 | 185 | 44210 | 0 | 0 | 5790.282802 | 44209.717198 | 5790 | 50000 / 0 | 3916 / 0 |

On tick 182 the last combat mutation leaves **44,209.717198019105** in attack allocation. It removes the defender's 100th-to-99th tile; automatic cleanup takes the final 99 tiles, then the empty attack queue triggers natural retreat **in the same tick**. No end-of-tick UI update exposes that intra-tick surviving allocation separately. The next recorded allocation mutation is **44,209.717198019105 → −5,790.282801980895**, with attacker reserve still 50,000, defender reserve 3,916 and territory 0. `addTroops(-5790.282801980895)` calls `removeTroops(5790.282801980895)`: reserve **50,000 → 44,210**. The add/remove log entries describe **one nested mutation**, not two debits.

Commitment reconciliation (floating-point tolerance <1e-7):

```text
K = 50,000
C = 5,790.282801980918
returned to reserve = 0
still held by active ship/attack = 0
R removed = 44,209.717198019105
K ≈ C + returned + held + R; unexplained = 0 within tolerance
free reserve: 100,000 − 50,000 − floor(5,790.282801980895) = 44,210
```

Thus **55,790 integer free-reserve units** are gone overall; C is spent inside the original commitment, R is discarded, and 5,790 is a **separate** free-reserve loss. Defender actual combat loss: **10,000 − 3,916 = 6,084**, from 156 individually floored debits. Sum of defender formula losses: **6,135.86836573477**; difference **51.86836573477** is per-debit rounding, not attacker casualties. The dead defender's remaining numeric reserve 3,916 stays on its inactive player record; no troop transfer occurs in conquerPlayer. Territory: **1 free landing + 156 combat + 99 automatic = 256** captured.

Smaller A control: K=20,000; C identical; last positive allocation **14,209.717198019083**; returned=0; held=0; removed remainder=that allocation; extra debit=5,790; **100,000 − 20,000 − 5,790 = 74,210**. Same 256 captured tiles and final tick. This bounded example demonstrates an overcommit penalty without a conquest-speed benefit in this setup, not a general rule that larger attacks never help.

### B — reachable land exhausted; defender survives across ocean

| Phase | Processed tick | F | S | A | C | Rrm | X | T/R | D reserve / tiles |
|---|---|---:|---:|---:|---:|---:|---:|---|---|
| Before launch | 151 (before) | 100000 | 0 | 0 | 0 | 0 | 0 | 0 / 0 | 10000 / 320 |
| After debit | 151 | 50000 | 50000 | 0 | 0 | 0 | 0 | 0 / 0 | 10000 / 320 |
| Before landing | 164 | 50000 | 50000 | 0 | 0 | 0 | 0 | 0 / 0 | 10000 / 320 |
| After landing / attack init | 165 | 50000 | 0 | 50000 | 0 | 0 | 0 | 50000 / 0 | 10000 / 319 |
| Before final combat tick | 175 | 50000 | 0 | 47810.190299 | 2189.809701 | 0 | 0 | 50000 / 0 | 8171 / 260 |
| After last combat (end of tick) | 176 | 50000 | 0 | 47661.726631 | 2338.273369 | 0 | 0 | 50000 / 0 | 8047 / 256 |
| After terminal cleanup | 177 | 47662 | 0 | 0 | 2338.273369 | 47661.726631 | 2338 | 50000 / 0 | 8047 / 256 |
| Next tick +1 | 178 | 47662 | 0 | 0 | 2338.273369 | 47661.726631 | 2338 | 50000 / 0 | 8047 / 256 |
| Next tick +2 | 179 | 47662 | 0 | 0 | 2338.273369 | 47661.726631 | 2338 | 50000 / 0 | 8047 / 256 |
| Next tick +3 | 180 | 47662 | 0 | 0 | 2338.273369 | 47661.726631 | 2338 | 50000 / 0 | 8047 / 256 |

At processed tick **176**, the final combat leaves **47,661.72663081872** attacking troops, defender reserve **8,047**, defender territory **256**, defender alive. The next tick **177** ends the attack because its reachable frontier is exhausted. The cleanup mutation is **47,661.72663081872 → −2,338.2733691812828**; reserve is still 50,000 immediately before `addTroops` removes **2,338**, yielding **47,662**. No return ship, pending survivor allocation or further change appears over the next three ticks. The remote 256 tiles remain the same connected component under both neighbor rules.

```text
K = 50,000
C = 2,338.2733691812778
returned to reserve = 0
still held by active ship/attack = 0
R removed = 47,661.72663081872
K ≈ C + returned + held + R; unexplained = 0 within tolerance
free reserve: 100,000 − 50,000 − floor(2,338.2733691812828) = 47,662
```

Total integer free-reserve drop: **52,338**. Defender actual loss: **1,953** (10,000 → 8,047); sum of formula losses **1,977.3787506325175**; rounding difference **24.3787506325175**. Territory: **1 landing + 63 combat = 64** captured; no automatic elimination. The remote army is not absorbing the attacker remainder.

Connected B control: K=50,000; C=**8,165.672127710949**; final positive allocation **41,834.32787228907**; cleanup field **−8,165.672127710932**; returned=0; held=0; R removed=41,834.32787228907; extra free debit=**8,165**; **100,000 − 50,000 − 8,165 = 41,835**. Defender actual loss **6,832**, formula sum **6,948.853001100154**, rounding difference **116.853001100154**, residual inactive reserve **3,168**. Territory **1 landing + 220 combat + 99 automatic = 320**. This control proves the disconnected frontier constrained B, while showing that the accounting problem is not limited to disconnected defenders.

### Growth, caps, rounding and concurrent actions

The isolated main-run F equation has no regeneration, cap truncation, other actions, opposing attacks or merge terms. Initial attacker reserve is below DefaultConfig's 64-tile cap, and no city exists. `PlayerImpl.addTroops` itself imposes **no maximum cap** (`src/core/game/PlayerImpl.ts:843`); normal growth is capped in `src/core/configuration/DefaultConfig.ts:962`. No refund cap policy can be inferred from those facts.

Two additional real-core runs register PlayerExecution for both players before the transport. This keeps normal per-tick growth, gold and cluster processing (`src/core/execution/PlayerExecution.ts:28`, `PlayerExecution.ts:74`); growth executes before the transport/attack on each combat tick. Results are runtime-observed local corroboration, **not production or playtests**. Their full traces are emitted by the same probe. Counts below stop at terminal cleanup, not three ticks later:

| Run | Attacker actual rounded growth G | Combat C | Extra free debit X | Terminal F reconciliation | Defender actual growth | Defender actual combat loss | Terminal defender reserve / tiles |
|---|---:|---:|---:|---|---:|---:|---|
| A-growth | 13,120 | 5,790.282801980918 | 5,790 | 100,000 − 50,000 + 13,120 − 5,790 = **57,330** | 6,758 | 9,647 | 10,000 + 6,758 − 9,647 = **7,111** / 0 |
| B-growth | 10,778 | 2,338.2733691812778 | 2,338 | 100,000 − 50,000 + 10,778 − 2,338 = **58,440** | 5,990 | 2,873 | 10,000 + 5,990 − 2,873 = **13,117** / 256 |

C happens to match the isolated runs here because these inputs remain in the same combat-ratio clamp region; **not** a claim that regeneration can never change combat expense. Three post ticks grow attacker reserves to **58,800 / 59,751** respectively, while the unused attack allocation still does not return. B defender reserve reaches **13,847**, with 256 tiles; A's dead defender remains 7,111. These additions are not refunds. Actual growth is the observed integer reserve increment, separating cap/rounding from formula rates. Gold accrual/conquest updates in the supplemental runs do not transfer troops.

## What players can see

**Equivalent runtime update/format trace, not browser-observed.** The probe records emitted Player/Unit/Display updates and invokes the existing `renderTroops` function. Current UI code consumes those same fields:

- `src/core/game/PlayerImpl.ts:127` emits free reserve and outgoing/incoming attack allocations; `src/core/game/GameImpl.ts:376` emits player updates every tick. `src/core/game/UnitImpl.ts:123` emits ship cargo and active status. A ship's deletion update still contains its historical cargo, but `isActive=false`; it is not retained allocation.
- `src/core/game/GameView.ts:535` applies player data; `GameView.ts:565` applies unit updates, removes inactive units from the grid and schedules deletion. `GameView.ts:678` filters unit lists to active units.
- `src/client/graphics/layers/ControlPanel.ts:173` shows free reserve / maximum and `ControlPanel.ts:198` shows the prospective commitment based on the selected ratio. It does not combine committed troops into free reserve.
- `src/client/graphics/layers/EventsDisplay.ts:249` derives attack/boat lists from current state. `EventsDisplay.ts:783` renders attack troop count; `EventsDisplay.ts:861` renders boat cargo with a cancel action. `src/client/graphics/layers/NameLayer.ts:390` separately sums outgoing attack troops in the red annotation; `NameLayer.ts:399` hides it once the sum is absent.

| Phase | Raw update evidence | Existing formatter output / UI consequence (code-traced) |
|---|---|---|
| Before commitment | F=100,000, no boat/attack | Free reserve `10.0K`. |
| Debit/travel, A and B | F=50,000; active Unit troops=50,000; outgoingAttacks=[] | Free reserve `5.00K`; boat row `5.00K`. |
| Landing tick 165 | F=50,000; ship update inactive with historical troops=50,000; outgoing attack=50,000 | Boat row disappears; attack row/red count `5.00K`. This is a transfer, not a second debit. |
| A tick 181 | F=50,000; outgoing attack=44,469.545819403895 | Free `5.00K`; attack `4.44K`. |
| A tick 182 end | F=44,210; outgoingAttacks=[]; no active boat | Free `4.42K`; attack annotation disappears. Conquest event reports **gold only**. |
| B tick 176 | F=50,000; outgoing attack=47,661.72663081872 | Free `5.00K`; attack `4.76K`. |
| B tick 177 end | F=47,662; outgoingAttacks=[]; no active boat | Free `4.76K`; attack annotation disappears. **DisplayEvent list empty** at completion. |

The natural-end branch calls `retreat()` with zero malus, so its conditional cancelled/deaths notification is skipped (`src/core/execution/AttackExecution.ts:176`). No explicit survivor-loss/free-reserve-debit explanation is generated there. A has a generic gold-conquest event; B has no end message. A's before-cleanup surviving allocation exists only within tick 182, so normal end-of-tick updates skip that exact value. Abbreviation/flooring also hide small differences; no inference that a human notices or understands the amounts is established. Browser layout, animation, timing, actual click-to-intent ratio and screenshots remain **unverified**; no local UI bundle was built or served under the report-only boundary. The supported equivalent trace avoids claiming screen observation from code alone.

## Relevant alternate terminal branches — code-traced, not executed

| Branch | Source/destination and accounting read from code | Coverage / limitation |
|---|---|---|
| Invalid target/ref, missing shore, boat cap or failed construction check | Transport init returns before buildUnit debit (`src/core/execution/TransportShipExecution.ts:53`, `TransportShipExecution.ts:74`, `TransportShipExecution.ts:101`). No launched commitment to refund. | Unexecuted. |
| Cancel boat before landing | `src/core/execution/BoatRetreatExecution.ts` (anchor `unit.orderBoatRetreat()`) sets retreat; `src/core/game/UnitImpl.ts:298` stores the flag. Transport changes destination to own shore; own-shore completion returns cargo to **free reserve**, deletes boat (`TransportShipExecution.ts:191`, `TransportShipExecution.ts:223`). If no valid return source exists, it credits cargo immediately (`TransportShipExecution.ts:203`). | Unexecuted; route timing, capture and destruction during retreat unmeasured. Distinct from cancelling a landed attack. |
| Path not found | Cargo credited to free reserve, boat deleted (`src/core/execution/TransportShipExecution.ts:261`). | Unexecuted; no claim about every pathfinder failure. |
| Landing destination now owned by attacker / target friendly | Own destination credits cargo (`TransportShipExecution.ts:223`). Friendly-target branch after the initial conquer credits cargo (`TransportShipExecution.ts:234`). | Unexecuted; friendship/ownership races outside the focused cases. |
| Ship destroyed | `src/core/game/UnitImpl.ts:251` deletes ship; optional destroyer stats record its cargo, no reserve refund. `TransportShipExecution.ts:171` stops if boat inactive. | Unexecuted; no full weapons/naval audit. |
| Explicit cancel after landing | `src/core/execution/RetreatExecution.ts` (anchors `cancelDelay = 20`, `this.player.executeRetreat`) delays completion; AttackExecution pauses while retreating then calls retreat(25) against a player (`AttackExecution.ts:210`). Code formula with removeTroops=false is R−K−0.25R, so it can debit free reserve beyond ordinary completion too. | Unexecuted; formula is static, not a measured cancellation ledger. No numeric claim about races or retreat timing beyond source. |
| Alliance created during land attack | `src/core/execution/AttackExecution.ts:229` calls zero-malus retreat. Same subtraction path for a boat-origin attack. | Unexecuted. |
| Attack troop exhaustion / attack deleted by another action | Below 1 troop deletes allocation without retreat (`AttackExecution.ts:245`); already inactive attack stops (`AttackExecution.ts:224`). | Unexecuted; no refund asserted, possible fractional/overshoot behavior unmeasured. |
| Target missing or removed | Missing player ID is rejected in transport/attack init (`TransportShipExecution.ts:53`, `AttackExecution.ts:52`); a failed attack init after landing does not itself credit the cargo. Losing all territory does not remove the player object: A demonstrates retained object, zero tiles/alive=false and empty-frontier cleanup. Transport retains original targetID, while its landing tile may have changed owner. | A runtime covers target **elimination**, not actual player-object removal or a third-party ownership race. Those races are code-traced concerns, unexecuted and not a new fix scope. |

## Exactly three alternatives

Balance/behavior effects in this matrix are **hypotheses**, except numeric current-state observations explicitly identified. None is an implementation choice made by this report.

| Alternative | Attack cost / overcommit incentive | Repeated invasions | Island / coastal defense | Balance / exploit risk | Clarity, confidence and gaps |
|---|---|---|---|---|---|
| **1. Keep current behavior** | Observed natural-end cost is K + extra floor(C) from free reserve; entire positive remainder disappears. A-20 saves 30,000 versus A-50 for identical conquest. Hypothesis: rewards precise commitment and punishes overcommit. | Hypothesis: expensive successive landings; larger commitments drain reserves faster even if little combat was needed. | Hypothesis: each exhausted island/component acts as a costly stop, especially B's 64-tile target with a 256-tile survivor; may discourage island pressure. | Preserves existing relative behavior but retains extra-debit inconsistency and unexplained allocation loss. No evidence it was deliberately balanced or that live players exploit it. | Current fields show disappearance without explanation. High confidence in local accounting, low in desired balance or player understanding; no production match/version evidence. |
| **2. Clarify troop losses without changing accounting** | Same K + extra floor(C), same overcommit penalty; explaining only combat losses would be inaccurate. Must distinguish battle expense, discarded survivors, and extra free-reserve debit if retained. | Same mechanical cost; hypothesis: informed players send smaller/repeated commitments. | Same direct defensive strength; hypothesis: better understanding changes invasion choices despite unchanged math. | Avoids accounting change but can normalize an unintended debit; UI wording must not promise survivors return. No measured comprehension benefit. | Could explain commitment, final accounting and unreachable-frontier end. Hypothesis: clearer mental model. High confidence math unchanged, low/medium confidence clarity improves; needs actual wording/UI/user checks, separately approved. |
| **3. Preserve unused troops — recommended direction** | For a *bounded illustration only*, if all R were returned to usable reserve and extra debit removed, A-50's net free cost would approach C≈5,790.28 instead of 55,790; B≈2,338.27 instead of 52,338 (rounding policy unresolved). Larger commitments still tie up reserve and may improve combat ratios/speed; current overcommit destruction incentive would reduce. | Hypothesis: much cheaper repeated invasions, quicker redeployment, more coast pressure. Real transport travel or delayed return could constrain reuse, but neither is selected here. | Hypothesis: weak small-island “tax” disappears and disconnected ownership no longer destroys a whole unused commitment; defenders may need more active naval/shore response. No quantified win-rate effect. | Must avoid minting/refunding twice, cancelling to dodge loss, repeated refund/merge abuse and bypassing reserve/ship capacity. Existing boat cap is 3 (`DefaultConfig.ts:720`), but that alone does not constrain refunded land survivors. Removing extra debit and refunding R are both material accounting changes. | Consistent survivor accounting may be easier to explain, but timing/destination still need visible states. High confidence it changes measured costs; low confidence in balance. No candidate implementation, exploit testing or playtest result. |

For option 3, **unresolved choices**, not decisions: immediate free-reserve credit versus a return ship versus a new on-map holding/garrison representation; return to origin versus current coast versus another destination; when survivors become spendable; what happens if the source is lost or the owner dies; whether reserve caps, boat slots/cargo capacity or a delay constrain the return; how fractional troops are rounded; whether cancellation has a different loss policy; and how attack merges, opposing allocations and idempotent cleanup prove no double refund. An instant-reserve numeric illustration is not a recommendation for instant global movement. The synthetic runs do not support a product claim that any specific timing keeps islands balanced.

## Reproduction commands, checks and failures

From the pinned checkout, save the exact Appendix probe to `/tmp/geoconflict-0526/probe.mts` (disposable; no repository file), then:

```sh
mkdir -p /tmp/geoconflict-0526
node --version
node --import ./node_modules/tsx/dist/loader.mjs /tmp/geoconflict-0526/probe.mts > /tmp/geoconflict-0526/results.json
node --import ./node_modules/tsx/dist/loader.mjs /tmp/geoconflict-0526/probe.mts > /tmp/geoconflict-0526/results-repeat.json
cmp /tmp/geoconflict-0526/results.json /tmp/geoconflict-0526/results-repeat.json
shasum -a 256 /tmp/geoconflict-0526/probe.mts /tmp/geoconflict-0526/results.json
```

Final commands above: **exit 0**. Probe has 4 base/control scenarios × 2 paired runs + 2 growth scenarios = **10 simulations per process**; two processes = **20 simulations**, all original-core runs. Assertions check identical complete paired traces, main reserve equations, growth-separated terminal reserve equations for both sides, B's 8-neighbor topology and survivor, empty active attack/ship lists, the positive allocation before cleanup, identical A combat cost and expected combat-call counts. `cmp` verifies entire outputs across fresh processes. This is a disposable measurement probe, not a new persistent test/harness.

Earlier failures, retained rather than reported as passed checks:

- `node_modules/.bin/tsx --version` printed tsx 4.20.3 then failed **EPERM** trying to listen on a local IPC pipe in the sandbox. No approval escalation/network access was requested; invoking the installed tsx **Node import loader** avoids that CLI listener and successfully runs the same original TS modules.
- Initial enriched update tracing hit **TypeError: Do not know how to serialize a BigInt** when adding gold-bearing DisplayEvent data. The resulting empty JSON caused a downstream Python JSONDecodeError. Fixed only the disposable probe serialization with a BigInt-to-string replacer; reran the complete suite twice successfully. No game code changed.
- Exploratory shell searches for nonexistent `tests/*Ship*`, `tests/Transport*`, a nested Sprint 10 glob, and historical layer/file names produced zsh “no matches found” / file-not-found errors. Followed with `rg --files`, the actual `EventsDisplay`/`NameLayer` files and `ai-agents/sprints/sprint-10.md`; these misses are not evidence of absent behavior.

**NOT RUN — owner disposition X1:** `npm test -- tests/Attack.test.ts tests/AttackStats.test.ts tests/PlayerImpl.test.ts`. The approved plan expressly requires skipping this optional command: npm pretest unconditionally runs `generate-map-nation-counts`, whose generator writes tracked `src/core/game/MapNationCounts.json`; this violates the report-only boundary and risks local changes. Verified hook in `package.json` (anchors `"pretest"` and `"generate-map-nation-counts"`) and writer in `scripts/generate-map-nation-counts.js` (anchor `fs.writeFileSync`). **Skipped tests are not passed tests.** No direct Jest bypass was substituted. Existing test source was read as context, not executed as case proof.

Also **NOT RUN**, as approved: full npm test, build, lint, DB integration, production/deploy checks. No source change warrants them under this scope. No persistent test file, source/test/config/map edit, commit/push, external message, task/sprint status change, or wiki write. Final report scope/anchor/secret/arithmetic checks are described below; no gameplay validation claim follows from a documentation check.

## Acceptance review and remaining uncertainty

| Approved item / brief acceptance | Disposition and evidence |
|---|---|
| 1. Wiki first; pin code/version/diff/config/map/seed/players/ticks/commands | **Complete.** Authorization/frame and setup sections; source frame and actual synthetic recipe pinned. Deployed equivalence explicitly unverified. |
| 2. Trace launch → landing → combat → cleanup/refund and client updates | **Complete.** Source trace, numeric mutation evidence and UI field path. No automatic refund assumed. |
| 3A. Overcommit, duplicate and smaller commitment control | **Complete, runtime-observed.** A-50/A-20 and full-trace duplicate comparisons; identical conquest demonstrated. |
| 3B. Disconnected defender, duplicate and connected control | **Complete, runtime-observed.** B retains 256 tiles; both neighbor topologies tested; connected control retains matched initial tile count/reserves. |
| 4. Separate A/B ledgers, commitment/reserve reconciliation, defender loss separation | **Complete.** Before/debit/pre/post landing, intra-tick last combat, terminal and +1/+2/+3 ticks; growth supplemental runs; source/destination/removal explicit. Alternate branches labelled unexecuted. |
| 5. Player visibility | **Complete with limitation.** Existing emitted updates plus actual formatter are the permitted equivalent trace. Browser screenshots/rendering/human understanding and production behavior **unverified**. |
| 6. Exactly three alternatives, incentives/defense/balance/clarity, recommendation | **Complete.** One matrix; measured versus projected effects separated. Return implementation choices left unresolved. Owner alone decides product changes. |
| 7. One report, reproducible probe, checks and skips | **Complete.** This file only; full probe below. Named optional npm tests skipped on X1; other exclusions explicit. Documentation/source-anchor/arithmetic/scope audit completed before handoff. |

Remaining uncertainties: real-map and deployed prevalence; behavior for Bots/AiPlayers/FakeHumans, neutral wilderness and full multiplayer replay; very low reserves where the extra debit clamps; combat-exhaustion/retreat/alliance/third-party target-change/merge races; future return timing/capacity/rounding policy and abuse resistance; player understanding, island win rates and repeat-invasion frequency. None requires guessing a product decision to finish this research. A future accounting design needs owner sign-off and should record a newly chosen return policy as an ADR rather than let it be settled in an implementation consult.

**What's next?** Lead reviews this report with the owner; any gameplay/UI follow-up requires a separate approved task/design. If retained as project knowledge, fkit-wiki should ingest this report; this worker makes no wiki write or lifecycle move.

## Appendix — exact disposable probe

The generated map recipe, assertions, full tick traces, allocation mutations, growth events, UI update/format evidence and duplicate comparisons are all in this one temporary file. No other probe source is needed. It imports original repo modules by absolute file URL derived from cwd and never calls a network API. SHA-256 values follow the code.

```typescript
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
const root = process.cwd();
const load = (p: string) => import(pathToFileURL(`${root}/${p}`).href);
(globalThis as any).localStorage = {getItem: () => null};
const {GameMapImpl} = await load('src/core/game/GameMap.ts');
const {createGame} = await load('src/core/game/GameImpl.ts');
const {DefaultConfig} = await load('src/core/configuration/DefaultConfig.ts');
const {TestServerConfig} = await load('tests/util/TestServerConfig.ts');
const {UserSettings} = await load('src/core/game/UserSettings.ts');
const {PlayerInfo, PlayerType, UnitType, GameType, GameMode, GameMapType, GameMapSize, Difficulty} = await load('src/core/game/Game.ts');
const {GameUpdateType} = await load('src/core/game/GameUpdates.ts');
const {TransportShipExecution} = await load('src/core/execution/TransportShipExecution.ts');
const {PlayerExecution} = await load('src/core/execution/PlayerExecution.ts');
const {renderTroops} = await load('src/client/Utils.ts');
console.debug = () => {};
const json=(v:any)=>JSON.stringify(v,(_,x)=>typeof x==='bigint'?x.toString():x);
function run(kind: string, commitment: number, regen = false) {
  const W=80,H=40, own=new Map<number,string>();
  const rect=(x1:number,y1:number,x2:number,y2:number,id:string)=>{
    for(let y=y1;y<=y2;y++) for(let x=x1;x<=x2;x++) own.set(y*W+x,id);
  };
  rect(4,12,11,19,'a');
  if(kind==='A') rect(24,8,39,23,'d');
  else {
    rect(24,12,31,19,'d'); rect(44,8,59,23,'d');
    if(kind==='B-connected') {
      rect(32,16,43,16,'d');
      for(let y=8;y<20;y++) own.delete(y*W+59);
    }
  }
  function map(scale:number) {
    const w=W/scale,h=H/scale, land=new Set<number>();
    for(const t of own.keys()) land.add(Math.floor(Math.floor(t/W)/scale)*w+Math.floor((t%W)/scale));
    const bytes=new Uint8Array(w*h).fill(32);
    for(const t of land) {
      const x=t%w,y=Math.floor(t/w);
      const shore=[[x-1,y],[x+1,y],[x,y-1],[x,y+1]].some(([a,b])=>a>=0&&b>=0&&a<w&&b<h&&!land.has(b*w+a));
      bytes[t]=128+(shore?64:0)+1;
    }
    return {gm:new GameMapImpl(w,h,bytes,land.size),sha:createHash('sha256').update(bytes).digest('hex')};
  }
  const full=map(1),mini=map(2);
  const cfg=new DefaultConfig(new TestServerConfig(),{
    gameMap:GameMapType.Asia,gameMapSize:GameMapSize.Normal,gameMode:GameMode.FFA,
    gameType:GameType.Singleplayer,difficulty:Difficulty.Medium,disableNPCs:true,
    donateGold:false,donateTroops:false,bots:0,infiniteGold:false,startGold:0,
    infiniteTroops:false,instantBuild:false,
  },new UserSettings(),false);
  const g:any=createGame([],[],full.gm,mini.gm,cfg);
  const a:any=g.addPlayer(new PlayerInfo('attacker',PlayerType.Human,'client-a','a'));
  const d:any=g.addPlayer(new PlayerInfo('defender',PlayerType.Human,'client-d','d'));
  for(const [t,id] of own) (id==='a'?a:d).conquer(t);
  a.setHasSpawned(true);d.setHasSpawned(true);a.setTroops(100000);d.setTroops(10000);
  while(g.ticks()<cfg.numSpawnPhaseTurns()+cfg.spawnImmunityDuration()+1) g.executeNextTick();
  const components=(diagonal=false)=>{
    const left=new Set<number>(d.tiles()),sizes:number[]=[];
    while(left.size) {
      const stack=[left.values().next().value as number];left.delete(stack[0]);let n=0;
      while(stack.length) {const t=stack.pop()!;n++;
        for(const q of (diagonal?g.neighborsWithDiag(t):g.neighbors(t))) if(left.delete(q)) stack.push(q);
      } sizes.push(n);
    } return sizes.sort((a,b)=>a-b);
  };
  const initial={components4:components(),components8:components(true),attackerTiles:a.numTilesOwned(),defenderTiles:d.numTilesOwned(),terrainSHA:full.sha,miniSHA:mini.sha};
  const events:any[]=[], combats:any[]=[], allocations:any[]=[], traces:any[]=[];
  let attack:any,ship:any;
  for(const [p,who] of [[a,'a'],[d,'d']] as any) for(const method of ['addTroops','removeTroops']) {
    const original=p[method].bind(p);
    p[method]=(amount:number)=>{const before=p.troops();const result=original(amount);
      events.push({tick:g.ticks(),who,method,amount,before,after:p.troops()});return result;};
  }
  const origLogic=cfg.attackLogic.bind(cfg);
  cfg.attackLogic=(...args:any[])=>{const result=origLogic(...args);combats.push({tick:g.ticks(),tile:args[4],...result});return result;};
  const origCreate=a.createAttack.bind(a);
  a.createAttack=(...args:any[])=>{
    attack=origCreate(...args);
    for(const method of ['setTroops','delete']) {
      const original=attack[method].bind(attack);
      attack[method]=(...xs:any[])=>{
        const before=attack.troops(),result=original(...xs);
        allocations.push({tick:g.ticks(),method,before,after:attack.troops(),reserve:a.troops(),defenderReserve:d.troops(),defenderTiles:d.numTilesOwned(),active:attack.isActive()});
        return result;
      };
    }
    return attack;
  };
  const origBuild=a.buildUnit.bind(a);
  a.buildUnit=(...args:any[])=>{ship=origBuild(...args);return ship;};
  const snapshot=(phase:string,updates?:any)=>{
    const pu=updates?.[GameUpdateType.Player]?.find((p:any)=>p.id==='a');
    const units=updates?.[GameUpdateType.Unit]?.map((u:any)=>({isActive:u.isActive,troops:u.troops}));
    const row={phase,tick:g.ticks(),processedTick:updates?g.ticks()-1:null,reserve:a.troops(),cargo:ship?.isActive()?ship.troops():0,
      attack:attack?.isActive()?attack.troops():0,rawAttack:attack?.troops()??null,active:attack?.isActive()??false,
      defenderReserve:d.troops(),defenderTiles:d.numTilesOwned(),defenderAlive:d.isAlive(),attackerTiles:a.numTilesOwned(),
      casualties:combats.reduce((s,c)=>s+c.attackerTroopLoss,0),
      defenderFormulaLoss:combats.reduce((s,c)=>s+c.defenderTroopLoss,0),
      displayEvents:updates?.[GameUpdateType.DisplayEvent]??[],
      playerUpdate:pu?{troops:pu.troops,attacks:pu.outgoingAttacks.map((x:any)=>x.troops)}:null,unitUpdates:units??[],
      display:{reserve:renderTroops(a.troops()),cargo:renderTroops(ship?.isActive()?ship.troops():0),attack:renderTroops(attack?.isActive()?attack.troops():0)}};
    traces.push(row);return row;
  };
  snapshot('before-launch');
  if(regen) g.addExecution(new PlayerExecution(a),new PlayerExecution(d));
  const boat=new TransportShipExecution(a,'d',g.ref(24,16),commitment,g.ref(11,16));
  g.addExecution(boat);
  let landed=false,finished=false;
  for(let i=0;i<10000;i++) {
    const hadShip=ship?.isActive(),hadAttack=attack?.isActive();
    const updates=g.executeNextTick();
    let phase=i===0?'after-debit':'tick';
    if(hadShip&&!ship.isActive()){phase='landing';landed=true;}
    if(hadAttack&&!attack.isActive()){phase='terminal';finished=true;}
    snapshot(phase,updates);
    if(finished) break;
  }
  assert(landed&&finished,`run did not finish: ${kind}`);
  for(let i=1;i<=3;i++) snapshot(`post-${i}`,g.executeNextTick());
  const terminal=traces.find(x=>x.phase==='terminal');
  const combatLoss=combats.reduce((s,c)=>s+c.attackerTroopLoss,0);
  const lastCombatTick=combats.at(-1).tick;
  const reserveRemoval=events.filter(x=>x.who==='a'&&x.method==='removeTroops').reduce((s,x)=>s+x.before-x.after,0);
  const result={kind,commitment,regen,initial,combatCount:combats.length,lastCombatTick,combatLoss,
    cleanup:events.filter(x=>x.tick===terminal.processedTick&&x.who==='a'),reserveRemoval,
    finalComponents4:components(),finalComponents8:components(true),
    rows:traces.filter((x,i)=>x.phase!=='tick'||x.processedTick===lastCombatTick||(traces[i+1]?.phase==='landing')||(traces[i+1]?.phase==='terminal')),
    traces,events,combats,allocations};
  if(!regen) {
    assert.equal(terminal.reserve,100000-commitment-Math.floor(combatLoss));
    assert.equal(reserveRemoval,commitment+Math.floor(combatLoss));
  }
  const untilTerminal=events.filter(e=>e.tick<=terminal.processedTick);
  const growth=(who:string)=>untilTerminal.filter(e=>e.who===who&&e.method==='addTroops'&&e.amount>0).reduce((s,e)=>s+e.after-e.before,0);
  const dLoss=untilTerminal.filter(e=>e.who==='d'&&e.method==='removeTroops').reduce((s,e)=>s+e.before-e.after,0);
  assert.equal(terminal.reserve,100000-commitment+growth('a')-Math.floor(combatLoss));
  assert.equal(terminal.defenderReserve,10000+growth('d')-dLoss);
  assert.equal(a.outgoingAttacks().length,0);
  assert.equal(a.units(UnitType.TransportShip).length,0);
  assert.equal(allocations.at(-2).method,'setTroops');
  assert(Math.abs(allocations.at(-2).before-(commitment-combatLoss))<1e-7);
  if(kind==='B') {assert.deepEqual(initial.components8,[64,256]);assert.equal(terminal.defenderTiles,256);assert(terminal.defenderAlive);assert.deepEqual(components(true),[256]);}
  return result;
}
const all=[];
for(const [kind,amount] of [['A',50000],['A',20000],['B',50000],['B-connected',50000]] as const) {
  const first=run(kind,amount),second=run(kind,amount);
  assert.equal(json(first),json(second));
  all.push({...first,duplicateIdentical:true});
}
assert.equal(all[0].combatLoss,all[1].combatLoss);
assert.equal(all[0].combatCount,156);assert.equal(all[2].combatCount,63);assert.equal(all[3].combatCount,220);
const supplementary=['A','B'].map(kind=>run(kind,50000,true));
console.log(json({node:process.version,attackSeed:123,runs:all,supplementary}));
```

Probe SHA-256: `7515f77965828fef8b8945c4f494e2e7fa04d8e9243b4e98442c5f7feed858f8`.

Complete results JSON SHA-256 (both process runs): `4a96d6fa7d0559bd857c546285ece94b4ea48c6e2147241ad87cf9ce6cbf3bfb`. Output is reproducibly regenerated; the disposable JSON is not a repository artifact.

Map-byte SHA-256 pins (same bytes for each pair):

| Geometry | Full 80×40 terrain | Mini 40×20 terrain |
|---|---|---|
| A | `d41e7ef419af080692ac8c4e6e89f4dbdd87686b504ea13f48664780e3958c1d` | `cea6c0da44461f0dfe23ebf903e6f51375ef4148fca3d4961bacfba0034a6ef9` |
| B | `1787322521047d8d64111719e3f895b804d6922a5cdc27926030b42dab09124a` | `a9841f1eada5ddddc1244423c276be146379093f1bcd7695aa6e8f45739cc260` |
| B-connected | `060fff194d9fbea58319eb12c53fcff8e2517a1718e74c84e936bf4ffb0e1683` | `4ddb171f6e0f178b346458458f2148e02a56398fa31131f4e66c81d8c9d5bddc` |
