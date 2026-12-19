# Rendering

**Layer**: client
**Key files**: `src/client/graphics/GameRenderer.ts`, `src/client/graphics/TransformHandler.ts`, `src/client/graphics/layers/Layer.ts`, `src/client/graphics/layers/`

## Summary

Rendering is a layered canvas pipeline on the client main thread. `GameRenderer` composes world-space and screen-space layers, coordinates DOM-backed Lit components with canvas-drawn layers, and uses `TransformHandler` as the shared camera/zoom abstraction.

**The drawing surface is `CanvasRenderingContext2D`, not Pixi.js.** The 2026-08-08 architecture survey pinned this down: Pixi appears in exactly **two** of the 43 files under `layers/`, where `StructureIconsLayer` keeps its own offscreen canvas and a Pixi WebGL renderer for structure icons and labels, then composites the result into the main 2D canvas with a single `drawImage` — which is why that layer declares `shouldTransform() === false`. `CLAUDE.md` and older wiki revisions calling the renderer "Pixi.js with ~40 layers" are wrong on both counts: the ordered layer array has **32** entries plus a conditional 33rd tutorial layer. See [[systems/architecture-overview]].

## Architecture

### Renderer orchestration
- `createRenderer()` wires the canvas, `GameView`, `EventBus`, `TransformHandler`, `UIState`, and all registered layers
- Many UI surfaces are queried from the DOM and then injected with `game`, `eventBus`, or `transformHandler`
- The renderer owns the animation loop, resize handling, redraw requests, and FPS reporting

### Layer model
- Every layer implements the lightweight `Layer` interface with optional `init`, `tick`, `renderLayer`, `shouldTransform`, and `redraw`
- `GameRenderer.tick()` advances layer-local logic once per processed game update
- `renderGame()` iterates layers in order and toggles the canvas transform only when needed, which keeps world-space layers and screen-space overlays in one ordered pass

### Camera and coordinate system
- `TransformHandler` owns zoom scale, pan offsets, world/screen conversion, camera centering, and smooth go-to animations
- Input and UI systems use it for camera jumps, zoom-to-player, radial-menu placement, and visibility checks

### Mixed UI stack
- Some layers are pure canvas (`TerrainLayer`, `TerritoryLayer`, `UnitLayer`, `FxLayer`)
- Others are Lit-backed UI or overlays that still participate in the same layer ordering (`PlayerPanel`, `EventsDisplay`, `WinModal`, `SettingsModal`)
- Tutorial mode appends `TutorialLayer` conditionally after the normal layer stack is built

## Gotchas / Known Issues

- Layer order is a real dependency; `GameRenderer.ts` explicitly warns that regrouping transformed vs non-transformed layers affects correctness and `context.save()/restore()` churn
- The renderer is decoupled from simulation timing: it reacts to `GameView` updates and can continue animating while no new turns arrive
- Mobile rendering is throttled to 30 FPS through `isMobileRenderingEnabled()`, so visual cadence can differ from desktop even when the underlying game tick rate is unchanged
- Mobile memory/WebGL failures remain a no-sprint backlog item: low-memory `getImageData` / `createImageData` errors and WebGL context failures likely need renderer fallback, allocation guards, and better device context before they can be fixed safely. See [[decisions/sprint-backlog]].
- A missing DOM custom element does not necessarily crash startup; several renderer bindings log errors and keep going
- The compact-map boat interaction investigation ruled out `TransformHandler` coordinate mismatch as the cause: rendering and click hit-testing use the same map-center pivot and `screenToWorldCoordinates()` floors to integer tiles. See [[tasks/compact-map-click-interaction]] for the actual compact terrain shore-bit failure.

### Territory patterns — local evidence, 2026-12-19 MSK

0011 restores the existing `PatternDecoder`/`TerritoryLayer` path with existing territory/border/team colors and default. Real local Solo and earlier paused synthetic browser renderer checks passed within recorded scope. Earlier 13-owner scene with 272,699 owned tiles had matching colors from two constructed viewers and a successful 22-tile synthetic transfer after full repaint. At 4× renderer CPU throttling (M4 Pro), mean steady render was 5.814 → 5.975 ms (+2.8%), full-repaint spike 66 → 74 ms. This was a short paused-scene experiment, with no sustained incremental simulation, representative physical hardware, GPU/thermal or reliable memory delta. Post-fix initial Solo sample had two mismatches (2/241); four clean retry samples plus six further matches (24 timed samples, 5,812 comparisons, zero mismatches) did not reproduce it, cause unresolved. See [[tasks/territory-patterns]] and [[tasks/territory-patterns-pre-release-verification]] for source evidence and the mandatory actual two-browser/weak-device release checks.

## Related

- [[systems/game-overview]] — project-level architecture context
- [[systems/game-loop]] — source of `GameUpdateViewData` consumed by the renderer
- [[tasks/nuke-trajectory-visibility]] — nuke targeting preview thickness tuning in `NukePlanningLayer`
- [[tasks/map-troops-labels]] — `NameLayer` troops `current / max` line and red attacking-troops line
- [[tasks/leaderboard-player-count]] — Lit-backed leaderboard label count derived from `GameView.playerViews()`
- [[tasks/compact-map-click-interaction]] — compact-map radial-menu investigation that ruled out coordinate transform mismatch
- [[decisions/sprint-backlog]] — deferred mobile memory/WebGL rendering failure task
