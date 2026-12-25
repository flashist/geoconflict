# 0548 — Centralize game feature flags

**Source**: `ai-agents/tasks/done/0548-centralize-game-feature-flags/brief.md` — `## What to build` and `agent-closed — not owner-verified`. Same folder: `plan.md` — `0548 · Sprint 11 · P11`, `worklog.md` — `Повторный полный прогон · Lead` and `Независимое ревью и уточнение описаний`.
**Status**: done (agent-closed — not owner-verified)
**Sprint/Tag**: Sprint 11 P11 / game feature flags

**Состояние после 0548 · 24.12.2026.** The catalog below records the 0548 baseline. Local changes 0549–0553 remove `citizenship_ui`, `private_lobbies_all`, `rewarded_video`, `CITIZENSHIP_CARD_ENABLED`, `CONSUME_PERMANENT_PURCHASES` and `PROFILE_LOGIN_CREATE_ENABLED`. The tester marker and pattern offer gate remain. See [[tasks/verify-combined-release-and-retire-yandex-flags]] for pending checks.

## Goal

Give maintainers one place to find each switch, its default and its readers before retiring it. Preserve the existing decisions at each call site.

## Key Changes

`src/core/configuration/GameFeatureFlags.ts` is the catalog. `export const experiments =` defines eight Yandex keys. `src/client/flashist/FlashistFacade.ts` retains the `flashistConstants` interface and the runtime checks.

- `public async checkExperimentFlag(` returns true immediately in dev for six checks. Elsewhere only the exact string `enabled` passes. The keys are `email_subscribe_button`, `telegram_link`, `vk_link`, `citizenship_ui`, `private_lobbies_all` and `rewarded_video`. The first three control the subscription button and links on the start and win screens.
- `protected async loadExperimentFlags(` leaves a call without SDK uncached. Once the SDK exists, concurrent and later reads share one request per facade. A null result becomes an empty object. Failure or the request's five-second timeout leaves flags unavailable until reload. A request can still finish after the overall startup deadline.
- В реестре 0548 от 24 декабря `isTerritoryPatternsPurchaseUiEnabledSync()` проверяет загруженное значение `territory_patterns_purchase_ui` на точное `enabled` даже в dev, без нового запроса. На тот момент `canShowPatternOffers()` дополнительно проверял доступность Яндекса, деградацию SDK и состояние интерфейса гражданства.
- С 25.12.2026 в локальной версии `territory_patterns_purchase_ui` открывает весь выбор узоров на главном экране, включая белый квадрат предпросмотра, бесплатные и уже купленные узоры. Нужны точное `enabled` и готовый SDK Яндекса с объектом игрока, в том числе гостя. Иначе весь выбор скрыт даже в dev. Сохранённый узор применяется при наличии прав, покупки восстанавливаются. В текущем коде `bindPatternPickerVisibility()` использует `canShowPatternOffers()` для всего блока. Источники — `ai-agents/tasks/done/0548-centralize-game-feature-flags/worklog.md`, запись от 25 декабря, и `src/client/ProductClientConfig.ts`.
- `player_message_targets` requires a string even in dev. `src/client/PlayerMessage.ts` — `export function parsePlayerMessageTargets` splits on commas, trims and drops empty entries. Matching is case-sensitive. The facade's `const EXPERIMENT_FLAGS_NOT_LOGGED` excludes this field from the one-time `Experiment:*` events.
- `export const features =` sets `CITIZENSHIP_CARD_ENABLED` to true. False stops the card and the facade's `public async isCitizenshipSurfacesEnabled()` before the remote check, including in dev. `export const testerMarker =` maps local `geoconflict_tester` equal to `"1"` to SDK `tester=1`. In `src/client/PrivateLobbyAccess.ts`, `export async function isPrivateLobbyRowEnabled` requires citizenship UI and either the marker or `private_lobbies_all`. Joining is open. `public isCreateLocked()` requires citizenship outside client dev. `src/server/Worker.ts` — `citizens_only` enforces the creator check at start. The bypass requires both dev config and explicit `GAME_ENV=dev` in `src/server/GameServer.ts` — `return env === GameEnv.Dev && gameEnvSetting === "dev"`.
- `src/client/graphics/layers/WinModal.ts` — `private async refreshRewardedOffer` checks the video flag and citizenship UI before applying offer eligibility. `private startRewardedClaim` begins on reward and blocks another claim in that match even on failure. Closing before reward permits another attempt.

Local and server settings in the catalog:

- `export const serverFeatures =` defaults matchmaking and archive to false. AI is off in base and preprod, on in dev and prod. Human priority is true.
- `export const saleEnabled =` enables citizenship and all three paid pattern products. `export const patternAccessEnabled =` enables all six patterns. `src/core/PatternAccess.ts` — `export function canSelectPattern` allows three free patterns and requires verified ownership for the three paid ones independently of sale and offer visibility.
- The catalog re-exports two declarations from `src/core/profile/ProfileFeatureFlags.ts` to keep the profile server independent of game configuration. `export const CONSUME_PERMANENT_PURCHASES` is false. `export const PROFILE_LOGIN_CREATE_ENABLED` names the boot setting, which defaults to allowing creation. `src/profile-server/Server.ts` retains the literal `process.env.PROFILE_LOGIN_CREATE_ENABLED` read for config parity.
- Dev mode and mobile optimizations start false. `export const focusLocked =` stays false regardless of the saved setting. The source scan found no active reads of `private_lobbies`, `join_more_ads` or `mobile_rendering`, and no active calls to `enableMobileRenderingOpts` or the three pattern `isUiEnabled` callbacks. Player preferences, match settings, entitlements and environment selection remain separate.

## Outcome

On 2026-12-24 the full before and after runs each passed 247/247 suites and 5,705 tests with one Docker skip. These runs supersede the incomplete-copy results. The worklog's `18 сценариев SDK` comparison matched locally. TypeScript, lint, dev and prod builds and config parity passed for the transfer. Both prod builds reported two size warnings.

Two independent reviews found no regressions. After comment edits, 377 of 378 TypeScript files were byte-identical to the tested copy. The registry's code and TypeScript AST matched with documentation excluded. Lint and type checks passed again and the follow-up review reported no remaining defects. Tests and builds were for the transfer before those edits. The brief records closure after the worklog's intermediate status.

No live SDK, console, payment, ad, database, Docker or deployment verification. The catalog records code defaults only.

## Related

- [[tasks/territory-patterns-yandex-iap]] — 0529, видимость выбора узоров.

- [[systems/flashist-init]] — SDK timing, flag reads and late recovery.
- [[tasks/review-feature-flags-and-game-defaults]] — 0547 records Mark’s decisions for future versions. The 0548 catalog describes the baseline.
- [[tasks/verify-combined-release-and-retire-yandex-flags]] — Проверки общего выпуска и сверка правил.
