# Execution Pipeline

**Layer**: core
**Key files**: `src/core/Schemas.ts`, `src/client/Transport.ts`, `src/core/execution/ExecutionManager.ts`, `src/core/game/GameImpl.ts`, `src/core/game/GameUpdates.ts`

## Summary

The execution pipeline is the deterministic path from player action to state mutation. A client-side UI event becomes a typed `Intent`, the shared core converts that intent into an `Execution`, and `GameImpl.executeNextTick()` advances those executions to emit `GameUpdate`s for rendering and UI.

## Architecture

### 1. Input to intent
- Client UI code emits domain events such as `SendAttackIntentEvent`, `SendSpawnIntentEvent`, or `BuildUnitIntentEvent`
- `Transport` converts those events into typed intent payloads and wraps them in `ClientIntentMessage`
- `src/core/Schemas.ts` defines the discriminated-union intent schema shared by client and server

### 2. Intent to execution
- The server stores intents inside `Turn.intents`
- During replay, `Executor.createExecs()` maps each intent to an execution class
- Examples:
  - `attack` → `AttackExecution`
  - `spawn` → `SpawnExecution`
  - `build_unit` → `ConstructionExecution`
  - `mark_disconnected` → `MarkDisconnectedExecution`

### 3. Execution to state changes
- `GameRunner` adds the new executions to the game before the tick runs
- `GameImpl.executeNextTick()` initializes newly-added executions, ticks all active executions, and lets them mutate players, alliances, units, tiles, and messages
- Executions call back into game/state objects, which emit structured `GameUpdate`s such as `Tile`, `Unit`, `Player`, `AllianceRequestReply`, `Win`, and `Hash`

### 4. State changes to view updates
- `GameRunner` packages the emitted updates into `GameUpdateViewData`
- Tile updates are packed into a `BigUint64Array` for cheaper transfer to the main thread
- `GameView` applies those updates and the rendering/UI layers consume them on the next frame

## Gotchas / Known Issues

- The pipeline depends on shared schemas; adding a new action means updating schema, transport, execution dispatch, and usually UI trigger code
- Some execution names are historical: AI players currently reuse `FakeHumanExecution` through `ExecutionManager.aiPlayerExecutions()`
- `player.setHasActed(true)` is applied for most gameplay intents inside `ExecutionManager`, so changing that rule affects win-condition and ghost-player behavior
- `GameUpdate`s are the supported downstream contract; bypassing them for ad hoc UI state would break replay/catch-up assumptions
- A hostile landing transfers ship cargo to an attack. The extra reserve debit observed in `0526` happens when that attack runs out of reachable land. See [[systems/boat-landing-troop-accounting]].

## Related

- [[systems/game-overview]] — broader architecture context
- [[systems/glossary]] — which entity runs which execution class: `BotExecution` for bots, and **`FakeHumanExecution` for both Nations and AI players**
- [[systems/game-loop]] — where the pipeline is scheduled per tick
- [[systems/networking]] — how intents enter the system
- [[systems/clans]] — clan-aware team assignment runs inside `GameImpl.addPlayers()` before gameplay executions tick
- [[tasks/solo-win-condition-fix]] — win-condition execution now surfaces solo opponent victories to the client
- [[systems/architecture-overview]] — the intent-to-execution path in the wider survey
- [[tasks/win-check-clientless-leader-guard]] — task 0022's guard in `WinCheckExecution`, which suppresses the `Win` update entirely when the leader has no `clientID`
- [[decisions/clientless-leader-win-policy]] — why a suppressed `Win` update silently costs the whole match's XP. 🚨 **Still live and fixed nowhere as of 2026-09-04**; the planned fix is no longer an award but `0211`, which credits participation **independently of any winner**
- [[tasks/teams-bot-team-win-stall]] — task `0205`, the Team-branch form: the guard returns above `active = false`, so `checkWinnerTeam()` retries forever and no `Win` update is ever emitted (measured 2026-09-03, in a simulator)
- [[decisions/adr-110-ai-winner-allowed]] — which players a restored `Win` update **would** be allowed to name. 🔴 **The ADR is `accepted` and NOT superseded, but as of 2026-09-04 it rules on a predicate that exists in NO shipped code** — no `Win` update is restored on this path today
- [[tasks/ffa-clientless-leader-fallback-award]] — task `0206`, which restored the `Win` update on the FFA clientless-leader path by awarding a fallback winner — 🔴 **REVERTED 2026-09-04 on an owner ruling and NEVER DEPLOYED. The `Win` update is NOT restored; the `0022` guard's early `return` is what this path does today.** ⛔ Its `Status: done` records the WORK, not a live effect — read its STOP box. ⚠️ The revert deliberately kept one ADR-110 comment in `WinCheckExecution.ts`, so that file is **not** byte-identical to its pre-`0206` state
