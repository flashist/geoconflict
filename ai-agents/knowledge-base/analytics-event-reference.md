# Geoconflict — Analytics Event Naming Convention & Reference

## Convention

All analytics event strings use `Category:Action` or `Category:Subcategory:Value` format, with PascalCase segments separated by colons. No underscores, no screaming snake case.

**Examples of correct format:**

- `Game:Start`
- `Session:Heartbeat:05`
- `Performance:FPS:Above30`
- `Player:Eliminated`

All future events must follow this convention. The TypeScript enum serves as the single source of truth — event strings are never written inline in game code, always referenced through the enum.

> **Migration note:** Event strings were migrated from `SCREAMING_SNAKE_CASE` values (e.g. `"GAME_START"`) to the `Category:Action` format (e.g. `"Game:Start"`) on 2026-03-01. Historical data collected before this date appears under the old names in the analytics dashboard.

---

## Complete Event Reference

### Session Events

| Enum Key                        | Event String                                        | When Fired                                                                                                                                                                                                                                                                                |
| ------------------------------- | --------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SESSION_MATCHES_PLAYED`        | `Session:MatchesPlayed`                             | Once per session, **before** `Session:Start`, when a previous session's pending entry is consumed from localStorage; **value** = integer match starts recorded in that prior session (0 if no matches played). Fires once per tab that closed; multi-tab sessions produce one event each. |
| `SESSION_START`                 | `Session:Start`                                     | Once per session, at the very start of bootstrap (Phase 1, before SDK/platform init blocks). Top step of all funnels.                                                                                                                                                                     |
| `SESSION_HEARTBEAT`             | `Session:Heartbeat:05`, `Session:Heartbeat:10`, ... | Every 5 minutes while player is active. Stops on inactivity or tab close.                                                                                                                                                                                                                 |
| `SESSION_FIRST_ACTION`          | `Session:FirstAction`                               | Once per session, on first meaningful interaction on the start screen.                                                                                                                                                                                                                    |
| `SESSION_PLATFORM_INIT_TIMEOUT` | `Session:PlatformInitTimeout`                       | When a stage of the blocking platform init (Yandex SDK init, or player-data/experiment-flags loading) exceeds the 5s deadline and the app continues in degraded mode (default flags, localStorage username, browser language, no ads). Fires at most once per boot (latched): a stage-1 and a stage-2 deadline on the same boot log **one** event (task 0328 corrected the old "once per stage" wording). |
| `SESSION_PLATFORM_DEGRADED_FIRST_PART` | `Session:PlatformDegraded:{Cause}` | At most **once per page load**, on the Yandex template only, when the Yandex platform is degraded: SDK, player or flags missing (task 0328). ⚠️ **Not a count of hidden citizenship cards:** the card hides only when the flags are missing, so `NoPlayer`, and a `ScriptTimeout` / `InitTimeout` whose flags arrived before the check, fire with the card shown. Measured at the card's own decision point — the game-init gate — after awaiting the same experiment-flags load the card awaits, so flags that are merely slow do **not** count. Not fired on a healthy boot or on the standalone web page. `{Cause}` is appended at the call site from a closed list, first match wins — see *Platform degraded causes* below. **Value:** `1` when this page load follows a match exit (a `sessionStorage` marker written by `changeHref(rootPathname)`, read and removed on every boot), `0` otherwise — so count = degraded loads, sum = degraded loads after a match. `reloadApp()` (the 0303 restart) is not a match exit and never sets the marker |
| `SESSION_PLATFORM_RECOVERED` | `Session:PlatformRecovered` | At most once per page load, when `Session:PlatformDegraded:*` already fired **with the flags missing** and the flags then arrived late (late-SDK recovery, task 0328). These are the loads task 0329 (card re-checks on late recovery) would rescue. Not fired when the flags were already present at the check. Since task 0330 it can also follow `ScriptFailed`: a loader download retry that succeeds after the 5 s deadline (a background retry, or a quick retry still downloading at 5 s) leads here when `YaGames.init()` then succeeds and the flags arrive after the check. **Value:** the same 0/1 after-match value as the degraded event |
| `SESSION_SDK_LOADER_RETRY_FIRST_PART` | `Session:SdkLoaderRetry:{Outcome}` | At most **once per page load**, on the Yandex template only, and only when the **first** download of the Yandex SDK loader script failed (its `onerror` ran) — task 0330. The download (never `YaGames.init()`) is retried at about +0.5 s and +1.5 s inside the 5 s platform-init deadline, then quietly at about +5 s / +15 s / +45 s in the background, then it stops (5 retries at most). `{Outcome}` is appended at the call site from a closed list: `Recovered` — a retry loaded the loader before the 5 s deadline, so no `ScriptFailed` fires for that load; `RecoveredLate` — a retry loaded it after the deadline, when the boot had already gone degraded (`ScriptFailed` still fires if the check finds anything missing; if `YaGames.init()` then succeeds, the existing late-recovery path runs, see `Session:PlatformRecovered`); `GaveUp` — every retry failed (or the loader tag was missing, value `0`). **Value:** the number of re-downloads made (1–5; `0` only for a missing loader tag). Carries no ids, hosts or URLs. Not fired when the first download succeeded, nor on the standalone web page. ⚠️ **`Recovered` / `RecoveredLate` count loader downloads, not platform recovery:** `YaGames.init()` can still reject or hang after either — read `Session:PlatformDegraded:*` / `Session:PlatformRecovered` for that. ⚠️ **Outcomes undercount failures, and the save rate reads high:** `GaveUp` fires only after the last background retry, about 67 s after the first failure (longer if the downloads are slow, never if one stalls — no per-attempt timeout, by design), so a page closed before then sends **no** `Session:SdkLoaderRetry:*` event. Outcome totals therefore fall short of first-failure pages, and (`Recovered` + `RecoveredLate`) / all outcomes is **higher** than the true save rate |
| `LONG_SESSION_REFRESH_DUE` | `Session:LongSessionRefresh:Due` | At most **once per page load**: the page has been open **23 h** (wall clock since page load, `LONG_SESSION_REFRESH_AFTER_MS`; owner ruling 2026-10-07, task 0404) and the check ran with the tab **visible** (a 60 s timer, plus every return of the tab to visible — so a laptop that slept or a tab hidden for days fires on wake). **Value:** whole minutes since page load (≥ 1380; higher when the tab was hidden past 23 h). The popup itself may still wait — for the start screen, or for a payment/login dialog — so `Due − Shown − PreemptedByStaleBuild` ≈ pages that reached the threshold but never got the popup (a match started and its exit reloaded the page, or the tab was closed while waiting). Everyone — guests included. No ids |
| `LONG_SESSION_REFRESH_SHOWN` | `Session:LongSessionRefresh:Shown` | At most **once per page load**: the forced "please refresh the game" popup (task 0404; the long-session message of `<stale-build-modal>`, no close button) actually **appeared**. Only on the start screen — **never** in a lobby, a join being set up, or a match (by design; unlike `Build:StaleDetected`'s popup, which shows mid-match) — and never while a Yandex payment flow (`runProductPurchase`, intent through `/complete`) or the Yandex login dialog is open. **Value:** whole minutes since page load. **Not fired** when the stale-build popup was already up (see `PreemptedByStaleBuild`): one popup, the stale message wins. If the stale-build popup appears while this one is up, the message switches to stale; `Shown` stays counted and that press logs `UI:ClickStaleBuildRefresh`, not `Refresh` |
| `LONG_SESSION_REFRESH_PRESSED` | `Session:LongSessionRefresh:Refresh` | The player pressed the long-session popup's refresh button — fired right before the reload. The reload keeps the query string and **drops the URL hash** (so a leftover `#join=` / `#refresh` is never replayed), writes **no** match-exit marker (so these reloads stay out of `Session:PlatformDegraded`'s after-match value and `SignatureAge:AfterMatch`), and writes its own marker read by the next boot as the `AfterRefreshPopup` boot kind of `Profile:Login:SignatureAge:*`. The popup has no other control, so `Shown − Refresh` ≈ tabs closed instead of refreshed (plus popups switched to the stale message). No value |
| `LONG_SESSION_REFRESH_WAITED` | `Session:LongSessionRefresh:Waited` | Additional to `Shown`, only when the popup **could not show at once** at `Due` — it waited for the player to come back to the start screen and/or for a payment/login dialog to close. **Value:** whole minutes from `Due` to `Shown` (0 = under a minute). Count = popups that had to wait; mean value = how long players waited. A wait that ended in a page reload (match exit) or a closed tab sends nothing |
| `LONG_SESSION_REFRESH_DEFERRED_BY_DIALOG` | `Session:LongSessionRefresh:DeferredByDialog` | At most once per page load: after `Due`, the popup was held back at least once because a Yandex payment flow or the Yandex login dialog was open on the start screen. Answers how often the dialog deferral actually matters. No value |
| `LONG_SESSION_REFRESH_PREEMPTED_BY_STALE_BUILD` | `Session:LongSessionRefresh:PreemptedByStaleBuild` | At most once per page load: the long-session popup was due and clear to show, but the stale-build popup (`Build:StaleDetected`) was already up, so it was **not** shown (no `Shown`). Answers how often the two popups overlap. Not fired for the opposite order (long-session first, stale second — see `Shown`). No value |

> **Platform degraded causes (task 0328, owner ruling 2026-09-28).** Checked in this order; the first that
> applies is the one reported:
>
> 1. `ScriptFailed` — the Yandex SDK loader script failed to load (its `onerror` ran) **and** the quick download
>    retries (task 0330) had not recovered it **before the 5 s deadline**. A load that a quick retry saved inside the
>    deadline is classified by what is still missing, if anything (`NoPlayer`, `NoFlags`, …), not as `ScriptFailed`;
>    count those saves with `Session:SdkLoaderRetry:Recovered`. A save after the deadline (a background retry, or a
>    quick retry still downloading at 5 s) still reads `ScriptFailed` if anything is still missing at the check, even when it
>    lands before the check: the boot had already gone degraded because of the download.
> 2. `ScriptTimeout` — the loader was still downloading when the 5 s platform-init deadline hit.
> 3. `InitFailed` — `YaGames.init()` rejected.
> 4. `InitTimeout` — the loader had loaded but `YaGames.init()` had not settled at the 5 s deadline.
> 5. `NoSdk` — the loader loaded but left no SDK (for example, the page is not inside Yandex's frame).
> 6. `NoPlayer` — SDK present, no player object.
> 7. `NoFlags` — SDK present, experiment flags missing.
>
> A timeout whose SDK, player and flags all arrived before the check is **not** degraded.
> The card is hidden only when the flags are missing. `NoPlayer` always fires with the card shown, and so
> does a `ScriptTimeout` / `InitTimeout` whose flags arrived before the check but whose player did not.
> A deadline that hit only stage 2 (player/flags) is not reported as a timeout — it reads as `NoPlayer` or
> `NoFlags`.
> The event does not fire if the app chunk never loads (no gate, so no card either).

### Device & Platform Segmentation Events

Fired once per session immediately after `Session:Start`, in this order:

| Enum Key                  | Event String            | When Fired                                                                                                                                                                                                                                                                                                         |
| ------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `DEVICE_MOBILE`           | `Device:mobile`         | Device class is mobile                                                                                                                                                                                                                                                                                             |
| `DEVICE_DESKTOP`          | `Device:desktop`        | Device class is desktop                                                                                                                                                                                                                                                                                            |
| `DEVICE_TABLET`           | `Device:tablet`         | Device class is tablet                                                                                                                                                                                                                                                                                             |
| `DEVICE_TV`               | `Device:tv`             | Device class is TV/console                                                                                                                                                                                                                                                                                         |
| `PLATFORM_ANDROID`        | `Platform:android`      | OS is Android                                                                                                                                                                                                                                                                                                      |
| `PLATFORM_IOS`            | `Platform:ios`          | OS is iOS                                                                                                                                                                                                                                                                                                          |
| `PLATFORM_WINDOWS`        | `Platform:windows`      | OS is Windows                                                                                                                                                                                                                                                                                                      |
| `PLATFORM_MACOS`          | `Platform:macos`        | OS is macOS                                                                                                                                                                                                                                                                                                        |
| `PLATFORM_LINUX`          | `Platform:linux`        | OS is Linux                                                                                                                                                                                                                                                                                                        |
| `PLATFORM_OTHER`          | `Platform:other`        | OS is unrecognized (ChromeOS, etc.)                                                                                                                                                                                                                                                                                |
| `PLAYER_NEW`              | `Player:New`            | Player's very first session ever                                                                                                                                                                                                                                                                                   |
| `PLAYER_RETURNING`        | `Player:Returning`      | Every session after the first                                                                                                                                                                                                                                                                                      |
| `PLAYER_DAYS_PLAYED`      | `Player:DaysPlayed`     | Once per session, immediately after `Player:New/Returning`; **value** = integer cumulative unique calendar days the game was opened (local time, not UTC; a gap of N days still increments by 1, not N)                                                                                                            |
| `PLAYER_YANDEX_LOGGED_IN` | `Player:YandexLoggedIn` | Player is authenticated with Yandex; fires asynchronously after player auth resolves (when SDK ready within 1-second window)                                                                                                                                                                                       |
| `PLAYER_YANDEX_GUEST`     | `Player:YandexGuest`    | Player is in Yandex guest mode (SDK ready, player object fetched, not authorized), or the session is on a non-Yandex/standalone platform (no SDK script)                                                                                                                                                           |
| `PLAYER_YANDEX_UNKNOWN`   | `Player:YandexUnknown`  | On the Yandex platform, but auth state could not be determined by the platform-init deadline: SDK init exceeded the 1-second window, the SDK script failed to load, `YaGames.init()` rejected, or `getPlayer()` did not settle (or rejected) in time. Exactly one `Player:Yandex*` event fires per booted session. For the cause, see `Session:PlatformDegraded:*`. Since task 0330 the 1-second window starts once the loader has actually loaded, including after a download retry, so a retried-then-loaded boot is not counted as unknown for that reason alone. |

Full session-start sequence:

```
Session:MatchesPlayed (0..N, from prior session) → Session:Start → Device:[class] → Platform:[os]
→ Player:New/Returning → Player:DaysPlayed
→ Player:YandexLoggedIn / Player:YandexGuest / Player:YandexUnknown  (async, after player auth)
```

### Game Events

Fired for first real match starts only. Reconnect handshakes and archived replay views do not emit these events.

| Enum Key                | Event String            | When Fired                                                                   |
| ----------------------- | ----------------------- | ---------------------------------------------------------------------------- |
| `GAME_START`            | `Game:Start`            | First real, non-replay, non-reconnect match start                            |
| `GAME_MODE_MULTIPLAYER` | `Game:Mode:Multiplayer` | Immediately after `Game:Start` for public or private multiplayer lobbies. Unchanged by task 0451: private starts **also** fire `PrivateLobby:MatchStarted:*` right after it (see *Private Lobby Events*) |
| `GAME_MODE_SOLO`        | `Game:Mode:Solo`        | Immediately after `Game:Start` for solo mode, missions, and tutorial matches |
| `GAME_END`              | `Game:End`              | Match ends for any reason                                                    |
| `GAME_WIN`              | `Game:Win`              | Player wins the match                                                        |
| `GAME_LOSS`             | `Game:Loss`             | Player loses the match                                                       |
| `GAME_ABANDON`          | `Game:Abandon`          | Player explicitly abandons                                                   |
| `PLAYER_ELIMINATED`     | `Player:Eliminated`     | Player is eliminated mid-match                                               |

### Match Duration Events

| Enum Key         | Event String     | When Fired                                                                                                  |
| ---------------- | ---------------- | ----------------------------------------------------------------------------------------------------------- |
| `MATCH_DURATION` | `Match:Duration` | Fired alongside `Game:End`; value = integer seconds from fresh `Game:Start` to the player's match end event |

### Match Loss Events

| Enum Key                  | Event String             | When Fired                                     |
| ------------------------- | ------------------------ | ---------------------------------------------- |
| `MATCH_LOSS_OPPONENT_WON` | `Match:Loss:OpponentWon` | Solo loss screen shown because an opponent won |

### Win Condition Events

Spec: `ai-agents/tasks/done/0208-measure-clientless-leader-at-win-condition-in-production/brief.md`.

| Enum Key              | Event String                                                                                                                                                                                                             | When Fired                                                                                                                                                                                                                                                                              |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `MATCH_WIN_CONDITION` | **FFA:** `Match:WinCondition:{FfaPublic\|FfaPrivate}:{Threshold\|Timer}:{Bot\|Nation\|AiPlayer\|Human}`<br>**Team:** `Match:WinCondition:{TeamPublic\|TeamPrivate}:{Threshold\|Timer}:{BotTeam\|NationsTeam\|HumanTeam}` | Once per client-match, the first time the win condition is met — the territory threshold is crossed or the lobby timer expires. **Value:** integer percent of non-fallout land held by the leader at that moment. Fired for **every** leader, whether or not a winner is then declared. |

**The two leaf sets are disjoint — do not read the grammar as a cross-product.** FFA emits only
`Bot|Nation|AiPlayer|Human` (one per `PlayerType`) and team mode emits only
`BotTeam|NationsTeam|HumanTeam` (one per team kind); the branch that emits the event picks the leaf set.
So there are **7 leader leaves, not 7 per mode**, giving **28** grammatically reachable event ids
(`4 FFA + 3 team` × 2 lobby types × 2 branches) — not the 56 a cross-product reading suggests. Of those
28, the **seven** `…Public:…:Timer` ids are **also unreachable** — every leader leaf of both modes
(`FfaPublic:Timer:{Bot|Nation|AiPlayer|Human}` = 4, `TeamPublic:Timer:{BotTeam|NationsTeam|HumanTeam}` = 3),
because public lobbies carry no `maxTimerValue` (see the branch note below). That leaves `28 − 7` =
**21** ids that can actually appear.

⚠️ **Build dashboards from the reachable set, not from the grammar.** A panel per cross-product leaf
would show 35 permanently-empty series, which reads as telemetry loss — or, worse, as evidence that the
clientless case does not occur. That is the exact opposite of what this event is for.

**Fired at the decision point, not at the guard.** The event is emitted inside `WinCheckExecution`'s
`if (thresholdMet || timerMet)` block and **above** the clientless-leader guard, so it counts the case
the guard turns away _and_ keeps working once the guard is removed (tasks `0205` / `0211`) — at which
point the same number stops meaning "how often we stall" and starts meaning "how often the fallback
award fires."

**It carries its own denominator.** The leader-kind leaf covers every leader, so the clientless rate is
`(Bot + Nation + BotTeam + NationsTeam) / all` from one event, with no cross-event join.

**`NationsTeam` is a clientless leaf — do not read it as human.** In the `Humans Vs Nations` team mode
every FakeHuman nation is placed on one team of its own (`ColoredTeams.Nations`), so a leading Nations
team is **100 % clientless**. Task 0515 takes that mode **out of the public rotation**, from the game
deploy that ships it (owner ruling 2026-10-28). It is **still offered** in private lobbies (host-selectable,
NPCs deliberately enabled), so `TeamPrivate:…:NationsTeam` keeps arriving. Single player offers it too but
never emits this event (`winConditionAnalyticsEventName` drops `Singleplayer`). A game deploy stops every
running game, so a `TeamPublic:…:NationsTeam` sample after that deploy is most likely a late-delivered event
from a game played before it. The operator-only, admin-token public create (`POST /api/create_game/:id`)
also still accepts the mode, though today only the master calls it, with playlist configs.
Per the collect-all-builds rule nothing is filtered. Every other team configuration mixes nations into the
coloured teams, where `HumanTeam` is a fair label. Leaving `NationsTeam` out of the numerator above
understates the clientless rate in exactly the mode that produces the most of it.

**The `AiPlayer` leaf is ADR-110's re-raise-trigger measurement**
(`ai-agents/knowledge-base/decisions/adr-110-ai-player-may-be-declared-winner.md`): a
`PlayerType.AiPlayer` carries a real `clientID`, never enters the clientless guard, and may legitimately
be declared the winner. This leaf is how often that actually happens.

**Threshold and timer are never pooled.** Public lobbies carry no `maxTimerValue`, so a `Timer` sample is
**private-lobby-only by construction**. Reading the two branches as one population produces a meaningless
denominator.

**Singleplayer, missions and tutorials emit nothing.** They have no public or private lobby leaf, and are
dropped client-side rather than folded into a multiplayer leaf.

> **The denominator is client-matches, not matches.** The multiplier varies with lobby size and with
> how many clients stay to the end, so **absolute counts are uninterpretable** and skew toward large,
> well-attended lobbies. **Read only the ratio against total ended client-matches.**

The natural denominator, `Game:Mode:Multiplayer`, is already per-client-match, so numerator and
denominator sit on the same population and the **ratio** is sound. A single emitter was deliberately
**not** elected: a clientless leader leads precisely because humans died or left, so any election would
pick the client most likely to be gone and under-count the exact population being measured.

**Known under-counts — read the number as a lower bound:**

1. **Clients that are gone emit nothing.** The event is emitted by clients, and the simulation is driven
   off `requestAnimationFrame`, so a closed tab emits nothing. In the stall population humans are
   frequently dead or gone. The direction of the bias is known (under-count); the magnitude is **not**
   establishable without a server-side observer, which is out of scope for `0208`.
2. **Reconnects are suppressed.** A reconnecting client re-simulates from turn 0 with a fresh latch and
   would fire again, while `Game:Start` is not re-fired on reconnect. Suppressing keeps numerator and
   denominator on the same population, at the cost of losing a client that genuinely was present at the
   crossing. Reconnects are rare, so this is small either way.
3. **Matches that end with no winner where the threshold and timer were never met** — everyone quits, or
   the 3-hour cap expires on fragmented territory — are counted by nothing here. That is a different
   question with a different measurement site.

### Leaderboard Award Events

Spec: `ai-agents/tasks/done/0208-measure-clientless-leader-at-win-condition-in-production/brief.md`
(Part B).

| Enum Key                  | Event String                                                                                | When Fired                                                                                                                                                                                    |
| ------------------------- | ------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `MATCH_LEADERBOARD_AWARD` | `Match:Leaderboard:Award:{Participation\|PlacementWon\|PlacementLost}:{Solo\|SoloTutorial}` | A Singleplayer match reports points to the platform leaderboard, at the site where the report is made. **Value:** the points the attempt carried — 1 for participation, 10/5/2 for placement. |

**This counts attempts, platform failures included.** The event is emitted after the platform call has
settled, whatever it returned — and also when it rejects, which is exactly what a platform failure
looks like from here. So the value is points _attempted_, never points confirmed as banked. A rise in
this number is not evidence that any player's leaderboard score moved.

**Multiplayer emits nothing.** The measurement is Singleplayer-scoped on purpose: a leaked multiplayer
row would pollute the numbers `Match:WinCondition` exists to produce. The platform award itself is
unchanged in every mode — whether Singleplayer _should_ report at all is task `0210`, and this event
exists to measure the rate before that guard lands.

**Tutorials are marked, not dropped.** `Game:Mode:Solo` covers solo, missions and tutorials together,
so the tutorial share cannot be recovered from it after the fact — subtracting `Tutorial:Started`
over-subtracts, because that event fires before the match starts. The `SoloTutorial` leaf is what makes
this number comparable to `0210`'s non-tutorial scope.

**Five of the six ids are reachable today, not six.** `Match:Leaderboard:Award:PlacementLost:SoloTutorial`
**cannot currently fire.** Tutorials are hard-coded FFA (`Main.ts`) and `LocalServer` forces
`disableNPCs` on for them, so a clientless leader in a tutorial hits `0022`'s guard in
`WinCheckExecution` and returns before `setWinner` — no `Win` update is produced, and the placement
path never runs. Only a human win reaches it. **Build dashboards from the five, and do not read the
sixth's permanent zero as telemetry loss.** ⚠️ The leaf is deliberately kept, not deleted: it becomes
reachable the moment `0205` / `0211` removes that guard, and the composer is swept across all six on
purpose so removing the guard needs no analytics change.

✅ **CONFIRMED IN PRODUCTION DATA, 2026-09-11 — this was previously a CODE-DERIVED PREDICTION ONLY.**
The `0208` award-kind × mode cross-tab (`Match:Leaderboard:Award`, 4–10 Sep 2026, grouped by Event id 04,
with and without the Event id 05 = `Solo` filter) reads `PlacementLost` as **2.53K in both columns** —
so the `SoloTutorial` contribution over the full 7-day window is **exactly zero**, independently of the
code reading above. ⚠️ **This confirms the zero is real TODAY; it does NOT make it permanent and does
NOT license deleting the leaf** — the paragraph above stands unchanged. ⚠️ **These are award ATTEMPTS,
platform failures included, never points confirmed banked.**

**Won/lost is decided from the winner tuple's shape, all of it.** `GameImpl.makeWinner()` emits
`["player", …]`, `["team", …]`, `["opponent", …]`, or nothing at all. **Singleplayer Team mode is
user-selectable**, so a solo win arrives as a _team_ tuple whenever the player picked Teams — reading
only the `player` shape reported those wins as `PlacementLost` carrying the first-place value. The
predicate handles every shape (`humanWonPlacement`). `WinModal.isSoloOpponentWin()`'s extra
`isAlive()` / `!hasShownDeathModal` conditions are **not** reused: they are the same bias that makes
`Match:Loss:OpponentWon` a lower bound.

**Won/lost is fused into the award-kind segment** because `Match:Leaderboard:Award` is already three
segments and GameAnalytics allows five. There is no room for a sixth dimension, and one must not be
added.

**Points, not placement.** `placement` never leaves the browser — the reporter passes only `points` to
the platform and `placement` reaches nothing but a `console.debug`. Measuring `placement` would measure
a value that never reaches the platform. Its own defect is task `0209`.

> **The denominator here is matches, not client-matches** — the opposite of `Match:WinCondition` above.
> **Do not copy that event's client-match caveat onto this one.** Singleplayer runs one client against
> the in-browser `LocalServer`, and both call sites are latched once per `ClientGameRunner`
> (`hasReportedParticipation`, `hasProcessedWin`) and already skip replays.

⚠️ **One unverified residual.** A mid-match reload builds a fresh `ClientGameRunner` and resets both
latches. Singleplayer appears unable to resume — the reconnect session has two writers
(`saveReconnectSession`, called from `joinLobby` on the server's `start` and again from the runner on
`start`, task `0347`), and both are skipped when the transport is local; resuming would in any case
need a server-side game that never existed — but that is static analysis, not a play-test. If
a reload is ever shown to double-count participation, it belongs here.

⚠️ **Accepted residual — a broken analytics SDK can mask the platform error.** The event is emitted in
a `finally`, and `flashist_logEventAnalytics` reports its own failures through
`flashist_logErrorToAnalytics`, which calls `GameAnalytics.addErrorEvent` unguarded. If that throws, it
replaces the platform rejection that was propagating. **Accepted by the owner, 2026-09-04, and
deliberately not fixed:** it only bites when the analytics SDK is already broken, and swallowing there
would trade a rare mislabelled error for a permanently silent one.

### Spawn Events

| Enum Key                              | Event String                       | When Fired                                                                                                                                                                                                               |
| ------------------------------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `MATCH_SPAWN_CHOSEN`                  | `Match:SpawnChosen`                | Player actively selected a spawn location                                                                                                                                                                                |
| `MATCH_SPAWN_AUTO`                    | `Match:SpawnAuto`                  | Player was auto-placed (Task 4a mechanic)                                                                                                                                                                                |
| `MATCH_SPAWNED_CONFIRMED`             | `Match:Spawned`                    | Server-confirmed spawn is reflected in client state for the first time; value = positive integer seconds from `Game:Start` to confirmed territory ownership                                                              |
| `MATCH_SPAWN_MISSED_TIMING_RACE`      | `Match:SpawnMissed:TimingRace`     | Fired once when spawn phase ends, player never placed, and auto-spawn intent was sent (timing race — intent rejected by server)                                                                                          |
| `MATCH_SPAWN_MISSED_NO_ATTEMPT`       | `Match:SpawnMissed:NoAttempt`      | Fired once when spawn phase ends, player never placed, and auto-spawn never even ran                                                                                                                                     |
| `MATCH_SPAWN_RETRY_AFTER_CATCHUP`     | `Match:SpawnRetryAfterCatchup`     | Auto-spawn was blocked during catch-up and then deferred and retried after catch-up ended — fires at intent-send time, not on confirmed server placement. Always fires together with `Match:SpawnAuto` in the same tick. |
| `MATCH_SPAWN_MISSED_CATCHUP_TOO_LONG` | `Match:SpawnMissed:CatchupTooLong` | Catch-up lasted longer than the entire spawn phase — player never placed, no recovery path (Problem 2, not yet fixed)                                                                                                    |

### Reconnection Events

| Enum Key                 | Event String            | When Fired                                            |
| ------------------------ | ----------------------- | ----------------------------------------------------- |
| `RECONNECT_PROMPT_SHOWN` | `Reconnect:PromptShown` | Reconnection prompt appears after detected disconnect |
| `RECONNECT_ACCEPTED`     | `Reconnect:Accepted`    | Player taps "Reconnect"                               |
| `RECONNECT_DECLINED`     | `Reconnect:Declined`    | Player taps "Leave"                                   |
| `RECONNECT_SUCCEEDED`    | `Reconnect:Succeeded`   | Reconnection completes successfully                   |
| `RECONNECT_FAILED`       | `Reconnect:Failed`      | Reconnection attempt fails                            |

**Since task `0347` (no event added or changed):**

- **The prompt can also follow a failed match start.** The reconnect session is now saved as soon as
  the server's `start` reaches the lobby, before the worker is built. So a refresh after a worker start
  failure (or a failed map load before the worker) now offers Rejoin, where before it offered nothing.
- **`Reconnect:Succeeded` does not prove the player got back in.** It fires when `/api/game/<id>/active`
  said the game is active and the rejoin was sent. The rejoin runs the same worker start, which can fail
  again; that shows up as `Worker:InitFailed` after `Reconnect:Succeeded`. This was already true before
  `0347` — clarified here, not changed.
- ⚠️ **A rejoin-after-failed-start match never emits `Game:Start`.** `Game:Start` is suppressed on a
  reconnect (see *Game Events*), and the first attempt never reached the runner, so for such a match
  neither attempt counts it. `Game:End` still fires for it — **more than once**, against zero
  `Game:Start`: once with `Game:Abandon` when the page is refreshed after the failed start (the lobby's
  `onJoin` already marked the match started, so `beforeunload` logs the abandon; this part predates
  `0347`), and again when the rejoined match ends. `Match:Duration` and `Match:Spawned` do not fire at
  all (both need the `Game:Start` time, which was never set). **Accepted by the owner, 2026-09-30: left
  as is, documented here.**
- ⚠️ **Known limitation — a late rejoin can land as a spectator.** Rejoin puts the player back into the
  same match, but if they rejoin after the spawn phase (~20 s: 300 turns × 66.7 ms) they never placed a
  spawn, so they can only watch. **Accepted by the owner for `0347`, 2026-09-30: documented, not
  widened.**

### Feedback Events

| Enum Key                  | Event String            | When Fired                             |
| ------------------------- | ----------------------- | -------------------------------------- |
| `FEEDBACK_BUTTON_OPENED`  | `Feedback:ButtonOpened` | Player opens the feedback form         |
| `FEEDBACK_SUBMITTED`      | `Feedback:Submitted`    | Player submits feedback                |
| `SUBSCRIBE_BUTTON_OPENED` | `Subscribe:Opened`      | Player opens the email subscribe modal |
| `SUBSCRIBE_SUBMITTED`     | `Subscribe:Submitted`   | Player submits email subscription      |

### Player Message Events

The one-player message popup (task `0507`, `<player-message-modal>`): shown only to a player whose current name is
listed in the Yandex flag `player_message_targets`. **No event ever carries the player's name or the flag value.**

| Enum Key | Event String | When Fired |
| --- | --- | --- |
| `PLAYER_MESSAGE_SHOWN` | `PlayerMessage:Shown` | At most **once per page load**: the popup appeared, on the start screen and not over a Yandex payment or login dialog. No value |
| `PLAYER_MESSAGE_CLOSED` | `PlayerMessage:Closed` | The player pressed the popup's Close button. Not fired when a match start closes it. No value |
| `PLAYER_MESSAGE_CLICK_TELEGRAM` | `PlayerMessage:ClickTelegram` | The player tapped the Telegram link (opens in a new tab; the popup stays open). No value |
| `PLAYER_MESSAGE_CLICK_VK` | `PlayerMessage:ClickVk` | The player tapped the VK link (opens in a new tab; the popup stays open). No value |

### UI Events

| Enum Key                       | Event String                | When Fired                                                                                                                                                                                                                                                                                                                                                                |
| ------------------------------ | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `UI_CLICK_MULTIPLAYER`         | `UI:ClickMultiplayer`       | Player clicks the JOIN button on a specific multiplayer lobby entry (fires once per join attempt, debounced)                                                                                                                                                                                                                                                              |
| `UI_CLICK_SINGLE_PLAYER`       | `UI:ClickSinglePlayer`      | Player clicks the single player button                                                                                                                                                                                                                                                                                                                                    |
| `UI_CLICK_MISSION`             | `UI:ClickMission`           | Player clicks a specific mission                                                                                                                                                                                                                                                                                                                                          |
| `UI_CLICK_STALE_BUILD_REFRESH` | `UI:ClickStaleBuildRefresh` | Player clicks the REFRESH button on the stale build modal                                                                                                                                                                                                                                                                                                                 |
| `UI_CLICK_STALE_BUILD_CONTACT` | `UI:ClickStaleBuildContact` | Player clicks the "Contact support" link on the stale build modal                                                                                                                                                                                                                                                                                                         |
| `ANNOUNCEMENTS_OPENED`         | `Announcements:Opened`      | Player opens the announcements popup                                                                                                                                                                                                                                                                                                                                      |
| `ANNOUNCEMENTS_CLOSED`         | `Announcements:Closed`      | Player closes the announcements popup                                                                                                                                                                                                                                                                                                                                     |
| `INBOX_OPENED`                 | `Inbox:Opened`              | A citizen selects the Personal tab inside the announcements popup (task 0012). Fires on every selection of that tab; the tab exists only when `GET /v1/messages` succeeded (citizen confirmed server-side), so guests and non-citizens never fire it. Gated behind `CITIZENSHIP_CARD_ENABLED` (the inbox fetch never runs while the card is unlaunched)                   |
| `INBOX_LOAD_FAILED`            | `Inbox:LoadFailed`          | The inbox fetch (`GET /v1/messages`) FAILED — network error, 5xx, 5 s timeout, or a body that fails schema validation (task 0012). Once per failed load (initial load, bell-open refresh, post-reconcile refresh). NOT fired on 403 (the ordinary non-citizen / no-profile answer), nor when the profile API is unconfigured, nor for guests. Same gate as `Inbox:Opened` |

#### UI:Tap events

| Element ID constant                     | Full event string                 | When fired                                                                                                                                                                                                                                                                                                                                                                  |
| --------------------------------------- | --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `uiElementIds.announcementsBell`        | `UI:Tap:AnnouncementsBell`        | Player clicks or taps the announcements bell on the start screen                                                                                                                                                                                                                                                                                                            |
| `uiElementIds.announcementsTabGlobal`   | `UI:Tap:AnnouncementsTabGlobal`   | Citizen taps the Global tab inside the announcements popup (task 0012). Fires on every tap, including re-taps on the already-active tab. The tab strip is rendered only when the personal inbox is available (citizen confirmed server-side), so guests/non-citizens never fire it                                                                                          |
| `uiElementIds.announcementsTabPersonal` | `UI:Tap:AnnouncementsTabPersonal` | Citizen taps the Personal tab inside the announcements popup (task 0012). Same semantics as `AnnouncementsTabGlobal`; each tap also fires `Inbox:Opened`                                                                                                                                                                                                                    |
| `uiElementIds.telegramLinkStartScreen`  | `UI:Tap:TelegramLinkStartScreen`  | Player clicks the Telegram link on the start screen                                                                                                                                                                                                                                                                                                                         |
| `uiElementIds.telegramLinkGameEnd`      | `UI:Tap:TelegramLinkGameEnd`      | Player clicks the Telegram link on the game-end screen                                                                                                                                                                                                                                                                                                                      |
| `uiElementIds.vkLinkStartScreen`        | `UI:Tap:VkLinkStartScreen`        | Player clicks the VK link on the start screen                                                                                                                                                                                                                                                                                                                               |
| `uiElementIds.vkLinkGameEnd`            | `UI:Tap:VkLinkGameEnd`            | Player clicks the VK link on the game-end screen                                                                                                                                                                                                                                                                                                                            |
| `uiElementIds.telegramLinkHeldElsewhere` | `UI:Tap:TelegramLinkHeldElsewhere` | Player taps the Telegram link under the "you already bought this on another game profile" line (task 0510, ADR-126). One id for both surfaces: the citizenship card and the explainer popup |
| `uiElementIds.vkLinkHeldElsewhere` | `UI:Tap:VkLinkHeldElsewhere` | Player taps the VK link under the same line. Same semantics as `TelegramLinkHeldElsewhere` |
| `uiElementIds.tutorialSkipBtnCorner`    | `UI:Tap:TutorialSkipBtnCorner`    | Player clicks the corner skip button during tutorial                                                                                                                                                                                                                                                                                                                        |
| `uiElementIds.tutorialSkipBtnInline`    | `UI:Tap:TutorialSkipBtnInline`    | Player clicks the inline skip link during tutorial                                                                                                                                                                                                                                                                                                                          |
| `uiElementIds.multiplayerTab`           | `UI:Tap:MultiplayerTab`           | Player taps the Multiplayer tab on the start screen. Fires on every tap, including re-taps on the already-active tab; restoring the persisted tab on page load does not fire                                                                                                                                                                                                |
| `uiElementIds.singleplayerTab`          | `UI:Tap:SingleplayerTab`          | Player taps the Singleplayer tab on the start screen. Same semantics as `MultiplayerTab`                                                                                                                                                                                                                                                                                    |
| `uiElementIds.privateTab`               | `UI:Tap:PrivateTab`               | Player taps the Private tab on the start screen (task 0412). Same semantics as `MultiplayerTab` (every tap incl. re-taps; restoring the stored tab on load, or the late switch when the tab appears, does not fire). The tab exists only when the private-lobby rule is on (citizenship surfaces AND (tester OR `private_lobbies_all`)), so other players never fire it |
| `uiElementIds.citizenshipLoginToEarn`   | `UI:Tap:CitizenshipLoginToEarn`   | Guest player taps the "Войти в Яндекс" login CTA on the citizenship card (start screen). Note: supersedes the `UI:Tap:CitizenLoginCta` string mentioned in `0191-citizenship-xp-progress-ui` — the citizenship funnel spec (`0021-analytics-p1-citizenship-funnel`) is authoritative                                                                                        |
| `uiElementIds.purchaseCitizenship`      | `UI:Tap:PurchaseCitizenship`      | Player taps the "Buy Citizenship" button on the citizenship card (State 2, non-citizen), before the purchase flow starts and before the Yandex payment frame opens. Constant registered in 0019; button wired in 0018. Note: supersedes the `UI:Tap:CitizenshipBuy` string in `0021-analytics-p1-citizenship-funnel` §2 — this reference + the 0018 brief are authoritative |
| `uiElementIds.purchaseCitizenshipExplainer` | `UI:Tap:PurchaseCitizenshipExplainer` | Player taps the Buy button **inside the "What is citizenship?" explainer popup** (task 0301). Fires before the purchase flow starts; the existing `Purchase:Started/Completed/Abandoned:Citizenship` events follow, unchanged. The popup buys through the citizenship card, so a tap while a purchase from the card (or the popup) is already running fires **nothing** and does nothing (one shared latch, checked before this event is logged — the same as a repeat tap on the card's own button). Separate from the card's own `UI:Tap:PurchaseCitizenship`, so the popup's share of purchases is countable |
| `uiElementIds.purchasePaidCitizenshipExplainer` | `UI:Tap:PurchasePaidCitizenshipExplainer` | An **earned** citizen taps the "Buy paid citizenship" button inside the explainer popup (task 0409). Shown only when the session is verified and the verified read says "not paid" (the card's `citizen_buy` offer). Fires before the purchase flow starts; the same shared latch applies (a tap while a purchase is already running fires nothing). `Purchase:Started/Completed/Abandoned:Citizenship` follow unchanged and do **not** tell an upgrade from a first purchase — this tap is how upgrades are counted |
| `uiElementIds.citizenshipLoginExplainer` | `UI:Tap:CitizenshipLoginExplainer` | A guest taps the login button **inside the explainer popup** (task 0301). Shown only when a login can work (Yandex context, SDK not degraded) — the card's own rule. The login restart funnel (`Profile:Login:Restart:*`) follows exactly as for the card's `UI:Tap:CitizenshipLoginToEarn`. Not fired while a Yandex auth dialog is already open |
| `uiElementIds.purchaseLoginCitizenshipExplainer` | `UI:Tap:PurchaseLoginCitizenshipExplainer` | A guest taps **"Log in and buy — {price}"** inside the explainer popup (task 0495, ADR-125). Shown only when a login can work **and** the catalog has a price; the plain login button (`UI:Tap:CitizenshipLoginExplainer`) stays underneath it. Fires before the login dialog opens; the `Purchase:Login:*` / `Purchase:Continue:*` events follow (see *Citizenship Events*). The same shared purchase latch applies: a tap while a purchase is already running fires nothing. The **Buy** button the popup shows after `Purchase:Continue:NeedsTap` or a failed purchase in that flow logs the existing `UI:Tap:PurchaseCitizenshipExplainer` |

> **UI:Tap convention:** `UI:Tap:{ElementId}` is the standard pattern for tracking specific UI element interactions. The prefix is `flashistConstants.analyticEvents.UI_TAP_FIRST_PART`. Element IDs are registered in `flashistConstants.uiElementIds` (PascalCase, descriptive). Fire via `FlashistFacade.instance.logUiTapEvent(flashistConstants.uiElementIds.yourElement)`. This is opt-in — only elements listed in this document are instrumented.

### Citizenship Events

Part of the citizenship funnel (`ai-agents/tasks/done/0021-analytics-p1-citizenship-funnel/brief.md`).

| Enum Key                                | Event String                                                 | When Fired                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| --------------------------------------- | ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PURCHASE_STARTED_CITIZENSHIP`          | `Purchase:Started:Citizenship`                               | The paid-citizenship flow opens the Yandex payment frame (`purchaseCatalogItem` about to be called) — the last client-controlled moment (task 0018; spec `0021` §3). NOT fired when the flow dies earlier (no Yandex id, or the server `/intent` call fails): the frame never opened, so no Started and no Abandoned                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `PURCHASE_COMPLETED_CITIZENSHIP`        | `Purchase:Completed:Citizenship`                             | The profile server confirmed the grant (`POST /v1/payments/yandex/complete` returned success) — never on the client-side `purchase()` callback alone (task 0018; spec `0021` §4). Since task 0510 (ADR-126) the client consumes the purchase **only** when the server's answer carries `consume: true` — never for a permanent product unless the server's safety setting is on, and never on a box older than 0506; a consume that does happen is best-effort and a failure does not un-fire this                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `PURCHASE_ABANDONED_CITIZENSHIP`        | `Purchase:Abandoned:Citizenship`                             | A started flow ended without a Completed: the player closed the payment frame, the SDK rejected, `purchase()` resolved without a signature, or the server `/complete` call failed (task 0018; spec `0021` §5 — cancel and failure both count as abandoned). Exactly one of Completed/Abandoned per started flow. Known residual (0021-as-written): a real payment whose `/complete` failed logs Abandoned even though next-session reconciliation later lands the grant                                                                                                                                                                                                                                                                                                                                                                   |
| `PURCHASE_LOGIN_REQUESTED_CITIZENSHIP` | `Purchase:Login:Requested:Citizenship` | A guest's "Log in and buy" (task 0495, ADR-125) is about to open the Yandex login dialog. Exactly one of `Login:Succeeded` / `Login:Cancelled` follows (a thrown dialog — not expected — logs neither). No value |
| `PURCHASE_LOGIN_SUCCEEDED_CITIZENSHIP` | `Purchase:Login:Succeeded:Citizenship` | The login dialog reported success. **No reload follows here** (ADR-125): the flow refreshes payments, logs in to the profile server, reconciles pending purchases and re-reads the profile, then goes on by itself (`Continue:Ready`) or stops for a tap (`Continue:NeedsTap`). No value |
| `PURCHASE_LOGIN_CANCELLED_CITIZENSHIP` | `Purchase:Login:Cancelled:Citizenship` | The login dialog did **not** report success — closed, failed, or no SDK. The player stays a guest; nothing reloads. On this path it replaces `Profile:Login:Restart:Cancelled` (which only the plain login button logs). No value |
| `PURCHASE_LOGIN_PROFILE_FAILED_CITIZENSHIP` | `Purchase:Login:ProfileFailed:Citizenship` | After a successful login the profile could not be loaded: the profile-server login returned no session, **or** the re-read after it failed (task 0495 deviation 9). The popup shows "couldn't load" with a Restart game button; the flow never reloads by itself and never hands off. No value |
| `PURCHASE_CONTINUE_READY_CITIZENSHIP` | `Purchase:Continue:Ready:Citizenship` | The flow went on to the purchase **by itself** after the login — the fresh read offers a buy, within `AUTO_CONTINUE_DEADLINE_MS` (15 s). **Value:** ms from the login dialog closing to this point (the B5 live check, task 0498, reads it to set the deadline). Fires before `/intent`, so a `NeedsTap` can still follow if the deadline passes during `/intent`; `Purchase:Started` follows only once the payment frame really opens. Not fired on a tap that continues the flow |
| `PURCHASE_CONTINUE_NEEDS_TAP_CITIZENSHIP` | `Purchase:Continue:NeedsTap:Citizenship` | The flow stopped and asks for one more tap: the deadline passed (during login-to-profile, reconcile, the read, or `/intent`), the reconcile failed, timed out or reported a paid purchase it could not grant (never a second payment window by itself), the payments refresh after the login failed or timed out (review R2), a newer profile read was still in flight, a held-elsewhere answer from the reconcile where the read still offers Buy (another product is the one held; task 0510), **or the popup was closed before the payment window opened** (then the login restart follows at once). Once per stop. No value |
| `PURCHASE_BLOCKED_ALREADY_OWNED_CITIZENSHIP` | `Purchase:Blocked:AlreadyOwned:Citizenship` | In a "Log in and buy" flow, the fresh read after the login says the player already owns it (or `/intent` answered 409). The popup shows "You are already a citizen."; no payment frame. No value |
| `PURCHASE_BLOCKED_EARLIER_PURCHASE_PENDING_CITIZENSHIP` | `Purchase:Blocked:EarlierPurchasePending:Citizenship` | In a "Log in and buy" flow, a **tap** that continues it (after `Continue:NeedsTap` or a failed purchase) re-runs the reconcile first, and the server reported a paid purchase it could not grant (`failedCount > 0`). The popup shows "Your earlier purchase is still being processed — restart the game later."; **no payment frame** (review R1, owner ruling 2026-10-26). The login restart follows after the end-line delay. A re-check that itself fails or times out does **not** fire this — the payment goes on. No value |
| `PURCHASE_HELD_ON_OTHER_PROFILE_CITIZENSHIP` | `Purchase:HeldOnOtherProfile:Citizenship` | The purchase reconcile (the boot pass or a "Log in and buy" re-check) answered that citizenship was paid for on **another** profile of this verified Yandex login (`heldElsewhere`, task 0510, ADR-126). For a player who would otherwise see Buy, the card and the explainer then show no Buy button, only the "write to us" line with Telegram/VK links. ⚠️ **It does not mean the line was shown:** it also fires for a player who already owns citizenship on this profile (for example, re-bought it here — the old purchase is still held by the lost profile), who sees his citizen state and no line, and does so on every page load while that old purchase stays unconsumed. No event counts who saw the line; the closest signals are `Blocked:OtherProfile` (a purchase tap that hit it) and the two `UI:Tap` link ids. **At most once per page load** (the client's held-elsewhere list only grows), whichever pass saw it first. Needs a logged-in page and a box with task 0506; a `vfy:false` session never gets the answer. No value |
| `PURCHASE_BLOCKED_OTHER_PROFILE_CITIZENSHIP` | `Purchase:Blocked:OtherProfile:Citizenship` | A purchase tap (logged-in, or a "Log in and buy" flow) ended on "held on another profile" instead of a payment window (task 0510, ADR-126): the offer said held elsewhere when the tap was handled, or the guest flow's fresh read after its reconcile did. No payment frame, no `Purchase:Started`. In a guest flow the login restart follows after the end-line delay, as for `Blocked:AlreadyOwned`. No value |
| `CITIZENSHIP_SURFACE_SEEN`              | `Citizenship:Seen`                                           | Once per page load, when the citizenship card on the start screen is rendered and actually visible (after game init completes — not during the Yandex preload curtain, and not while the card is hidden). The whole card is gated by the `citizenship_ui` experiment flag — players in the disabled cohort never see the card and never fire this event (their cohort anchor is `Experiment:citizenship_ui:{value}`). ⚠️ **Known risk — may under-count; see the note under this table**                                                                                                                                                                                                                                                                                                                                                  |
| `CITIZENSHIP_EARNED_XP`                 | `Citizenship:Earned:XP`                                      | ⚠️ **DORMANT from the task 0250 S1 _profile-server_ deploy until the S3b client AND the S3b profile server are both live — on old and new clients alike (owner ruling D4).** An unverified profile read carries `citizenship_earned_at: null` for every player (paid and earned citizens are equalized), so it can never observe the transition: an old client sees `""` forever and never fires; an S1 client does not run the detection at all. **From S3b (task 0250) it fires on verified reads only** — a `vfy:true` session (a genuine Yandex signature at login, task 0340) gets the owner view, which the client recognises by the presence of `is_paid_citizen`. An unverified session (no / stale / failed signature) still never fires and touches no storage (an accepted under-count, D4). Storage uses a fresh key prefix (`geoconflict_citizenship_earned_at_v2:`) so the old prefix's `""` values cannot fire a false Earned event. Definition: once per account+device, when a re-fetched **verified** server profile first shows `citizenship_earned_at` set after a previous verified observation without it — i.e. the first client observation of the server-side 100-XP earned-citizenship grant (task 0017; spec `0021` §6). **Never for a citizen whose purchase came first:** the server also stamps `citizenship_earned_at` when a PAID citizen crosses 100 XP, so the event fires only if the player is not paid, or paid with `citizenship_purchased_at` strictly after `citizenship_earned_at` (earned first, paid later — even between two page loads). Paid with the purchase at/before the earn, or with no purchase date, is suppressed (leans to under-counting); the date is still stored, so it never fires later either. Fires from `loadPlayerProfileView()` (profile re-fetch on page load / post-match return), never from the local XP display. Keyed on `citizenship_earned_at` (not `is_citizen` — the paid grant sets that too). Known accepted residual (owner ruling 2026-08-23), unchanged: under-counts a grant first observed on a fresh device/cleared storage. Gated behind `CITIZENSHIP_CARD_ENABLED` (the only caller is the citizenship card's profile load) |
| `CITIZENSHIP_TENURE_GRANT_CLAIMED`      | `Citizenship:TenureGrant:Claimed`                            | The profile server **granted** the one-time tenure XP grant — `POST /v1/profile/tenure-grant` answered 200 `granted` (task 0253; ADR-112 as amended 2026-09-15). Never before the server answer. **Value:** the XP awarded (3–50). Fires from `maybeClaimTenureGrant()` (`src/client/TenureGrantClaim.ts`); the thank-you modal opens right after, from the citizenship card — or once the player is back on the start screen, never over a lobby or match; a match start closes it (task 0336)                                                                                                                                                                                                                                                                                                                                           |
| `CITIZENSHIP_TENURE_GRANT_REJECTED`     | `Citizenship:TenureGrant:Rejected:{BelowMinimum\|Duplicate}` | The server recorded the one-time check without granting; the suffix is added at the call site (the `MATCH_LEADERBOARD_AWARD` pattern). A closed list of two reasons (closes ADR-112 open question 3). `BelowMinimum` = fewer than 3 days, so a final 0-XP check was recorded. `Duplicate` = the player was already checked — in practice only two tabs racing. No modal for either                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `CITIZENSHIP_TENURE_GRANT_CLAIM_FAILED` | `Citizenship:TenureGrant:ClaimFailed`                        | A tenure-grant claim got no usable server answer: network error, 10 s timeout, any non-200 (a 404 while the route is not yet on the box, 400, 401 after the one re-login, 5xx), or a 200 body that does not parse. **Two cases.** If the failure came **before** the server recorded the check (no connection, a refusal, an error the server rolled back), nothing was written: the next page load's login still says `pending` and the claim is **retried**. If it came **after** the server committed (a timeout, a dropped connection, a gateway error or a 200 the client could not read), the check row exists and XP may have been granted: the next login says `done`, so there is **no retry and no popup**. A "ClaimFailed, never Claimed" player is therefore **not** necessarily ungranted — `player_xp_grants` is the record |
| `CITIZENSHIP_RESTART_PROMPT_SHOWN`      | `Citizenship:RestartPrompt:Shown`                            | The "restart to apply" popup actually appeared (task 0303) — after a server-confirmed citizenship purchase (dispatched by `runProductPurchase()` in `src/client/ProductPurchase.ts` after the grant, task 0494), or after the player closed the tenure-gift thank-you popup when that gift made them a citizen. Fires when the popup is **shown**, not when it is only waiting: a grant made while in a lobby waits until the player is back on the start screen, and is dropped (no event) if the match starts first — the page reloads after the match anyway. At most once per page load — a popup that re-appears after a refused Restart (see `Restart`) does not log it again. **Never** fired by session-start reconciliation (decided in the 0303 plan). Behind the citizenship kill switch. **Not split by source:** gift-triggered count ≈ `Shown` − `Purchase:Completed:Citizenship` (approximate: a purchase whose waiting popup was dropped by a match start has a Completed but no Shown) |
| `CITIZENSHIP_RESTART_PROMPT_RESTART`    | `Citizenship:RestartPrompt:Restart`                          | The player tapped **Restart now** on that popup — fired right before the page reload (`reloadApp()`). Not fired if the reload is refused because the player is in a lobby or match. That is reachable only when the grant landed while a lobby join from the start screen was still setting up, so the popup appeared as the player entered the lobby; the popup then hides and re-appears when the player is back on the start screen (or is dropped if the match starts first) — no `Shown` is logged again (0303 review R3). Separate from the login restart funnel (`Profile:Login:Restart:*`) on purpose |
| `CITIZENSHIP_RESTART_PROMPT_LATER`      | `Citizenship:RestartPrompt:Later`                            | The player tapped **Later** — the only way to dismiss the popup (no outside-click or Esc close). The popup is not offered again that page load; everything catches up at the next match end (which reloads) or the next launch. The pre-match close of the popup logs nothing |
| `CITIZENSHIP_STATUS_UNVERIFIED`         | `Citizenship:Status:Unverified`                              | The citizenship card's "not confirmed" line was shown (task 0397): an authoritative read of a **citizen** that was not the verified owner view (`0250` S3b). At most once per page load. Counts unverified citizens **paid and earned together** — it cannot count paid ones alone, on purpose (the unverified view hides paid; ADR-116 Decision 4). Unverified non-citizens see nothing and log nothing. Behind the citizenship kill switch. No ids, no paid flag, no value |
| `CITIZENSHIP_STATUS_READ_FAILED`        | `Citizenship:Status:ReadFailed`                              | The citizenship card's "couldn't load your profile" line was shown (task 0397): a logged-in player whose profile read failed (`isAuthoritative: false` — failed login, timeout, non-200, …). At most once per page load. **Includes** the "still not working" variant shown after a restart from that line's button, and a failure of the card's re-read after a late Yandex login (0278, folded into 0397). Behind the citizenship kill switch. No ids, no value |
| `CITIZENSHIP_STATUS_RESTART`            | `Citizenship:Status:Restart`                                 | The player pressed **Restart game** on the "couldn't load" line (task 0397, owner ruling Q3) — fired right before the page reload (`reloadApp()`). **Not** fired on a press refused because the player is in a lobby, a join being set up, or a match (nothing reloads then). Separate from the login restart funnel (`Profile:Login:Restart:*`) and from `Citizenship:RestartPrompt:Restart` on purpose. Behind the citizenship kill switch. No ids, no value |

> **Counting the tenure-grant events (task 0253): use UNIQUE USERS, not event counts.** `ClaimFailed`
> fires **once per page load** until the check lands, so one player can fire it many times.
> `Claimed` and `Rejected:*` fire at most once per player — the server row is the one-time marker,
> and a later login says `done` so no claim is sent — **unless two tabs race**, which can produce one
> `Claimed` plus one `Rejected:Duplicate`. The claim runs only after a successful `POST /v1/login`
> that reports `grantChecks.tenure = pending`, so guests, degraded boots and failed logins fire none
> of them. All three are gated behind `CITIZENSHIP_CARD_ENABLED` **and** the `citizenship_ui` flag
> (the task 0236 combined gate), so none can fire before `0065` flips the card.

> **⚠️ Not live yet.** Every event in this table is gated behind
> `flashistConstants.features.CITIZENSHIP_CARD_ENABLED: false`
> (`src/client/flashist/FlashistFacade.ts:182`), checked first thing in
> `CitizenshipCard.connectedCallback()` before any analytics call. **As of 2026-09-02 no citizenship
> event has ever fired for a real player.** Flipping that flag _is_ the citizenship relaunch.

> **⚠️ Known risk (logged 2026-09-02, owner ruling R3 — deliberately NOT fixed): `Citizenship:Seen`
> may under-count on a slow first paint.** > `maybeReportSeen()` runs exactly once, from `connectedCallback()` after `await this.updateComplete`
> (`src/client/CitizenshipCard.ts:114`, `:141-149`). If `isCardVisible()` is false at that one moment
> — the Yandex preload curtain still up, or a slow first paint on a low-end device — it returns
> without firing and is **never retried**: there is no observer and no re-check on a later render, so
> the impression is silently dropped for that page load.
>
> **Direction of error — read the funnel accordingly: this UNDER-counts impressions, which INFLATES
> every downstream conversion rate.** Tap rate, purchase rate and earn rate all carry impressions in
> the denominator, so each reads **better than reality** by however much is dropped. It cannot err the
> other way. Treat citizenship conversion percentages as an **upper bound** until this is measured.
>
> **Unproven.** This is a code-reading conclusion, not an observation. Confirming or ruling it out
> needs a real Yandex Games context — the preload curtain is precisely what local dev lacks — so it
> cannot be settled before citizenship goes live. **Recommended follow-up:** a separate brief, filed
> by the producer once the first live day of `Citizenship:Seen` volume exists to judge whether it
> matters at all. Spec: `0021-analytics-p1-citizenship-funnel`.

> **Recorded as obsolete — `UI:Tap:CitizenshipLearnMore` (dropped 2026-09-02, owner ruling R2). Do not
> re-add it.**
> Originally specified in `0021` §2 as the sixth citizenship funnel event, against a "Learn more" /
> details link on the citizenship card. **That surface was never designed and does not exist.** The
> shipped card has exactly three states — guest (lock + login CTA), authorized non-citizen (XP
> progress + buy CTA), citizen (CITIZEN badge, bar full) — with no room for a fourth affordance. The
> event was spec'd for a UI that was not built; it was **not** stranded by a task that closed. A grep
> for `CitizenshipLearnMore` / `LEARN_MORE` / `learnMore` across `src/` and `tests/` returns nothing.
>
> **Accepted cost, stated plainly: the funnel has no "researched it but didn't buy" signal.** The
> chain runs impression → CTA tap → purchase started → completed/abandoned, so a player who
> considered citizenship and declined is indistinguishable from one who never engaged past the
> impression. If a Learn-more surface is ever designed, the event returns **with** it — and only then.
>
> **Addendum 2026-10-06 (task `0301`): the Learn-more surface now exists, and its signal is
> `Citizenship:Explainer:Opened:CardLink`, not the dropped string.** The citizenship card carries a
> "What is citizenship?" link that opens the explainer popup. `UI:Tap:CitizenshipLearnMore` is **still
> not re-added** — the explainer has its own per-source events (below). The accepted cost above — "no
> researched-but-didn't-buy signal" — is **closed**: a player who opened the explainer and did not buy
> is now distinguishable from one who never engaged past the impression.

### Citizenship Explainer Events

The "What is citizenship?" popup (task `0301`). One *opened* event per source; it fires only when the popup actually
opens — never while the citizenship kill switch is off (the popup refuses to open). Taps inside the popup are the
`UI:Tap:*Explainer` rows under *UI:Tap events*.

| Enum Key / Id | Event String | When Fired |
| --- | --- | --- |
| `CITIZENSHIP_EXPLAINER_OPENED_FIRST_PART` + `citizenshipExplainerSources.cardLink` | `Citizenship:Explainer:Opened:CardLink` | The popup opened from the "What is citizenship?" link on the citizenship card. The link shows in every card state except "checking" (owner ruling Q2, 2026-10-06), so guests, non-citizens, citizens and players whose profile read failed can all fire it |
| `CITIZENSHIP_EXPLAINER_OPENED_FIRST_PART` + `citizenshipExplainerSources.instructions` | `Citizenship:Explainer:Opened:Instructions` | The popup opened from the link in the Citizenship section at the top of Instructions. That section is shown only when the citizenship surfaces are on at load; a late flag recovery (`0329`) does not reveal it for that load |
| `CITIZENSHIP_EXPLAINER_OPENED_FIRST_PART` + `citizenshipExplainerSources.lockedFeature` + `:` + `lockedFeatureIds.privateLobby` | `Citizenship:Explainer:Opened:LockedFeature:PrivateLobby` | The popup opened from a tap on the **locked** Create Lobby button, right after `LockedFeature:Tap:PrivateLobby`. Five colon parts — the GameAnalytics maximum, as `Profile:Login:SignatureAge:*`. Later locked perks add their own `lockedFeatureIds` suffix. Unreachable in a local dev build (Create is never locked there) |

> **Fired through** `FlashistFacade.logCitizenshipExplainerOpenedEvent(sourceSuffix)` from
> `CitizenshipExplainerModal.show()`; callers open the popup only via `openCitizenshipExplainer()` in
> `src/client/CitizenshipExplainer.ts`. Each `show()` that opens fires once, so re-opening counts again.
> **Funnel reading:** Opened → `UI:Tap:PurchaseCitizenshipExplainer` (or, for an earned citizen, `UI:Tap:PurchasePaidCitizenshipExplainer`, task 0409) → `Purchase:Started/Completed/Abandoned:Citizenship`.
> **Guest funnel (task 0495):** Opened → `UI:Tap:PurchaseLoginCitizenshipExplainer` → `Purchase:Login:Requested` →
> `Purchase:Login:Succeeded` → `Purchase:Continue:Ready` → `Purchase:Started` → `Purchase:Completed` (all `:Citizenship`).
> Side exits: `Login:Cancelled`, `Login:ProfileFailed`, `Continue:NeedsTap`, `Blocked:AlreadyOwned`, `Blocked:EarlierPurchasePending`, `Blocked:OtherProfile`.
> There is **no** `Purchase:Blocked:CannotVerify:Citizenship`: the citizenship rule never answers "cannot verify"
> (an unknown reads as owned), so the event could never fire. Item products get their own when they ship.
> The purchase events are not split by surface; the tap events are.

### Locked Feature Events

A citizen perk shown **locked** to a non-citizen (task `0302`). One event per tap on the locked control.

| Enum Key / Id                                                   | Event String                   | When Fired                                                                                                                                                                                                                                                                                                                                          |
| --------------------------------------------------------------- | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `LOCKED_FEATURE_TAP_FIRST_PART` + `lockedFeatureIds.privateLobby` | `LockedFeature:Tap:PrivateLobby` | Player taps the **locked** "Create Lobby" button on the Multiplayer tab. The button is locked for anything but a confirmed citizen — guest, non-citizen, profile still loading or unreadable. Fires before the citizenship explainer popup opens (task 0301; the popup itself does nothing while the citizenship kill switch is off), and before its `Citizenship:Explainer:Opened:LockedFeature:PrivateLobby`. Never fires for a citizen, and never while the row is hidden — citizenship surfaces off (testers included, and on a degraded boot), or a non-tester while the `private_lobbies_all` flag is not `enabled` (task `0354`) |

> **Convention:** `LockedFeature:Tap:{FeatureId}`. Prefix `flashistConstants.analyticEvents.LOCKED_FEATURE_TAP_FIRST_PART`; ids in
> `flashistConstants.lockedFeatureIds` (PascalCase). Fire only through `onLockedFeatureTap(featureId)` in
> `src/client/LockedFeature.ts`, which `FlashistFacade.logLockedFeatureTapEvent()` backs. Later perks add their own id. The
> "explainer opened" event that follows a locked tap is `Citizenship:Explainer:Opened:LockedFeature:{FeatureId}` — see
> *Citizenship Explainer Events* (task `0301`).

### Private Lobby Events

The private-lobby usage funnel (task `0451`). All 16 fire only through `src/client/PrivateLobbyAnalytics.ts`,
which maps each fixed bucket to its enum key through a lookup table — no name is ever built from a string.
**No lobby code, invite link, game ID, client ID or name goes into any name or value**; the only values are an
HTTP status (`Start:Failed`) and match seconds (`MatchEnded`). Nothing fires on a timer or per tick — the host
window's 1 s player poll sends no event.

| Enum Key | Event String | When Fired | Does NOT Fire | Value |
| --- | --- | --- | --- | --- |
| `PRIVATE_LOBBY_CREATED` | `PrivateLobby:Created` | Host window (`HostLobbyModal.open()`): the create request answered OK **and** the same opening of the window is still open — the moment `join-lobby` is sent for the host | Window closed or reopened before the answer; create failed | — |
| `PRIVATE_LOBBY_CREATE_FAILED` | `PrivateLobby:CreateFailed` | The create request rejected: HTTP not OK, network error, or the config read failed. Fires even if the window was already closed (it measures a server/network failure) | On success | — |
| `PRIVATE_LOBBY_INVITE_COPIED_LINK` | `PrivateLobby:InviteCopied:Link` | The host's **first successful** invite copy in this opening, and what was copied was a link: the Yandex portal link with the code as `payload` (task 0382), or the standalone `#join=` link | A failed copy; 2nd and later copies in the same opening; a copy begun before this opening's lobby exists; a copy that settles after the window closed | — |
| `PRIVATE_LOBBY_INVITE_COPIED_CODE` | `PrivateLobby:InviteCopied:Code` | As above, but the bare code was copied (Yandex before the portal link is known) | As above | — |
| `PRIVATE_LOBBY_INVITE_COPY_FAILED` | `PrivateLobby:InviteCopyFailed` | The host's **first failed** invite copy in this opening (task 0380's copy-failed state: both the SDK copy and the browser copy failed). Its own once-per-opening latch, separate from `InviteCopied`, so a failure followed by a successful retry counts both | 2nd and later failures in the same opening; before this opening's lobby exists; settling after the window closed | — |
| `PRIVATE_LOBBY_START_TAPPED` | `PrivateLobby:Start:Tapped` | The host's Start tap is let through (before the ad) | A second tap while a start is in flight; the button is disabled below 2 players | — |
| `PRIVATE_LOBBY_START_FAILED` | `PrivateLobby:Start:Failed` | A Start attempt ended in the inline "start failed" line: the settings save was not OK, `start_game` was not OK (e.g. 403 `citizens_only`, task 0416), or a request threw | The window closed or reopened during the attempt | HTTP status; **0** when a request threw |
| `PRIVATE_LOBBY_MATCH_STARTED_HOST` | `PrivateLobby:MatchStarted:Host` | A fresh private match start, fired right **after** `Game:Start` and `Game:Mode:Multiplayer` (both unchanged), for the client the host window created the lobby with. Count = number of private matches started | Reconnect, replay, a repeat `start` message (the same gate as `Game:Start`); public and solo matches | — |
| `PRIVATE_LOBBY_MATCH_STARTED_GUEST` | `PrivateLobby:MatchStarted:Guest` | As above, for every other player in the match. Count = guest players | As above | — |
| `PRIVATE_LOBBY_MATCH_ENDED` | `PrivateLobby:MatchEnded` | The end of a match whose fresh start was private — in the same once-per-match branch as `Match:Duration`, right after it. Covers a finish (win modal) and a leave (`Game:Abandon` path) | Public or solo matches; a reconnected or replayed match (no logged start); a tab simply closed mid-match (same as `Game:End`) | Match seconds (same as `Match:Duration`) |
| `PRIVATE_LOBBY_LEFT_HOST` | `PrivateLobby:Left:Host` | The host closes the lobby window themselves (✕, click outside, Escape) while in the lobby | A successful Start's close; the match-start close; a close before the lobby exists; a tab close | — |
| `PRIVATE_LOBBY_LEFT_GUEST` | `PrivateLobby:Left:Guest` | A guest closes the Join window themselves while in the lobby | The match-start / programmatic closes and the standalone hash reset; a close before joining; a tab close | — |
| `PRIVATE_LOBBY_JOINED_LINK` | `PrivateLobby:Joined:Link` | Join window (`JoinPrivateLobbyModal`): the lookup found the lobby, the window is still open, this opening had not joined yet — fires as `join-lobby` is sent. The window was opened **with a code**: a Yandex invite payload, or a standalone `#join=` link | The host (never goes through this window); the archived-game/replay branch; a second overlapping lookup in the same opening; a reconnect or a refresh back into a lobby (that rejoins through the reconnect banner); a Yandex invite seen again after a reload (`claimInviteCode` suppresses it) | — |
| `PRIVATE_LOBBY_JOINED_CODE` | `PrivateLobby:Joined:Code` | As above, but the player typed or pasted the code and pressed Join | As above | — |
| `PRIVATE_LOBBY_JOIN_FAILED_NOT_FOUND` | `PrivateLobby:JoinFailed:NotFound` | A guest's lookup says the lobby does not exist, window still open: our game worker's `/exists` answered OK with `exists: false` and the archive step after it did not open a replay (whether the archive then answered 404, an HTTP error, or a page that is not JSON), **or** the archive itself answered 404. While archiving is off (ADR-104) there is no archive step, so production decides on the worker's answer alone (task 0454; before it, the archive was asked and answered the site's HTML page). Once per Join press — no latch. The player sees the matching "not found" line (task 0454; before it, the generic error line) | A text that is not a code at all (no lookup is made); the window closed mid-lookup; a replay that opened (archive found the game); a version mismatch | — |
| `PRIVATE_LOBBY_JOIN_FAILED_ERROR` | `PrivateLobby:JoinFailed:Error` | A guest's lookup errored, window still open: the worker's `/exists` failed — a network failure, a config-read error, an HTTP error (even with a JSON body), or a body that is not JSON — and the archive did not answer 404. Once per Join press — no latch | A wrong code the worker answered `exists: false` for (that is `NotFound`, see above); **a version mismatch** (an archived game from another build — not a failed lobby join); the window closed mid-lookup; a replay that opened (archive found the game) | — |

> **Private-lobby funnel** (in order, and the event that marks each step):
> 1. Private tab — `UI:Tap:PrivateTab`
> 2. Create — `PrivateLobby:Created` (attempts = `Created` + `CreateFailed`). Non-citizens drop out at
>    `LockedFeature:Tap:PrivateLobby` instead.
> 3. Invite copied — `PrivateLobby:InviteCopied:{Link|Code}` (`InviteCopyFailed` = the copy did not work)
> 4. Friend joined — `PrivateLobby:Joined:{Link|Code}` (`JoinFailed:{NotFound|Error}` = a join press that failed)
> 5. Host Start — `PrivateLobby:Start:Tapped` (minus `Start:Failed`)
> 6. Private match started — `PrivateLobby:MatchStarted:Host` (= private matches) / `:Guest` (= guest players)
> 7. Match ended — `PrivateLobby:MatchEnded`
>
> `PrivateLobby:Left:{Host|Guest}` marks people who gave up while waiting in the lobby.

> **Gating.** The Create and Join buttons live in the private row, shown only when citizenship surfaces are on AND
> (tester OR `private_lobbies_all` is `enabled`, task `0354`). Create needs a confirmed citizen, except on a local dev
> build. ⚠️ **`Joined:Link` can come from players whose row is hidden**: an invite always opens the Join window
> (owner ruling (a)), so `Joined:Link` is not limited to the flag cohort.

> **Accepted residuals (task 0451):**
> - **Standalone only:** the `#join=` hash is never stripped, so refreshing a standalone page still showing `#join=CODE`
>   reopens and rejoins (new clientID) — a second `Joined:Link`. It is a real rejoin. The Yandex build ignores `#join=`.
> - **`Joined:*` = join sent, not confirmed connected.** There is no client-side "lobby joined" confirmation before the
>   match starts.
> - **`JoinFailed:NotFound` is decided by our worker's `exists: false`, not by the archive.** A wrong code is checked
>   against live lobbies. **While archiving is off (ADR-104) there is no archive step at all** — task 0454 put the
>   archive lookup (`getApiBase()`/game/<code>) behind `archiveEnabled()`. Before 0454 that lookup ran and, on
>   production, answered **200 with the site's HTML page** (the Master's page fallback), so it threw — checked in
>   review R1 (2026-10-13). **The player's message now matches the event** (task 0454): `NotFound` shows the "not
>   found" line, `Error` the generic error line. Once archiving is on again (task 0030), an archive answer that fails
>   after the worker said `exists: false` still shows "not found" and counts `NotFound`, not `Error`.
> - **A hash-change leave, a kick and a tab close** send no `Left`.
> - **`InviteCopied` = "the host copied at least once"**, not the number of copies; if the host copies the code first
>   and the link later, it counts as `Code`.
> - **Host role** is a remembered last-created clientID in `PrivateLobbyAnalytics.ts`; guest clientIDs are fresh per
>   join, so the comparison is exact. A host reconnect is skipped by the reconnect gate.
> - **Event budget:** 16 new distinct names (about +14 % on a design-event cardinality of ~103–118; the limit status
>   of that watched metric is unknown). At most about 7 events per host lobby cycle and about 3 per guest.

### Profile Session Events

The client's login session against the profile backend (task `0273`, S4; ADR-113). One
`POST /v1/login` per logged-in page load, fired from `src/client/ProfileSession.ts`.

⚠️ **Unlike the citizenship events above, these are NOT gated by
`CITIZENSHIP_CARD_ENABLED`.** The login runs on every logged-in page load regardless of that
flag, so these six are the FIRST profile events that will fire for real players — from the S4
game deploy onward, with the citizenship card still hidden. Nothing about them is
player-visible.

| Enum Key                           | Event String                       | When Fired                                                                                                                                                                                     |
| ---------------------------------- | ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PROFILE_LOGIN_SUCCEEDED`          | `Profile:Login:Succeeded`          | `POST /v1/login` returned 200 with a token that parsed. Once per page load per account. Never fired for a guest, for a player with no Yandex id, or when `profileApiUrl` is empty / unreadable |
| `PROFILE_LOGIN_CREATED`            | `Profile:Login:Created`            | **In addition to** Succeeded, when the server reports `created: true` — the login created the player row. The closest thing to a "new profile" counter                                         |
| `PROFILE_LOGIN_FAILED_TIMEOUT`     | `Profile:Login:Failed:Timeout`     | The login did not answer within 5 s and was aborted                                                                                                                                            |
| `PROFILE_LOGIN_FAILED_UNAVAILABLE` | `Profile:Login:Failed:Unavailable` | The server answered **503** — today `session_unavailable` (no usable `PROFILE_SESSION_SECRET`), later also S5's `creation_paused`. The client cannot tell them apart and does not try          |
| `PROFILE_LOGIN_FAILED_ERROR`       | `Profile:Login:Failed:Error`       | Network failure, any other non-2xx, or a 200 body that failed the schema                                                                                                                       |
| `PROFILE_SESSION_RELOGIN`          | `Profile:Session:Relogin`          | A held token was rejected with 401 (expired past its 24 h TTL, or the box's session secret changed) and a fresh login was started for it. The request is retried once with the new token       |

> **⚠️ A failed login is final for that page load (owner ruling D3, 2026-09-16).** Exactly one
> `Failed:*` event fires per load: the session latches and never retries, so a second
> `Failed:*` in the same load is impossible. Read the ratio of `Failed:*` to
> `Player:YandexLoggedIn` as the share of logged-in loads that got **no profile at all** — not
> as a retry-adjusted error rate. `Profile:Session:Relogin` is **not** a retry of a failed
> login; it only ever follows a token that had worked.

### Profile Login Signature Events

Yandex signed player data for the profile login (task `0325`, S2 — shadow mode; owner rulings
D1 + D2, 2026-09-29). Each login asks the facade once for `getPlayer({ signed: true })`'s
signature (`takeYandexPlayerSignature()` in `src/client/flashist/FlashistFacade.ts`) and sends
it with `POST /v1/login`. The server only **counts** what it proves for now (server metric
`geoconflict.profile.login.verification`, not in this doc).

- **At most one of these four per take.** A take happens once per login — so once per page load,
  plus once per `Profile:Session:Relogin`. Task `0372` adds, on the same take, at most one
  `Profile:Login:SignatureAge:*` event and (first take of the page load only) at most one
  `Profile:Login:Signature:Refetch:*` event — see _Profile Login Signature Age Events_ below. The
  Refetch events share this section's `Profile:Login:Signature:` prefix but are **not** among the
  four: exclude them when counting takes.
- **Guests fire none**, and neither does a load with no SDK.
- **Not gated by `CITIZENSHIP_CARD_ENABLED`**, like the session events above.
- ⛔ They carry nothing but their name, plus the ms held on `Ready` (task `0372`) and a wait in ms on
  `Waited` / `Timeout`. **Never the signature.**
- **No wait limit on a slow answer (owner ruling D1).** Only a call still silent 60 s after login
  asked counts as failed. That is `Timeout`, the event that sizes the hang problem. A real
  failure falls back at once. In every non-`Ready`/`Waited` case the login is still sent, just
  without a signature, so it is unverified. It is never refused.

| Enum Key                          | Event String                      | When Fired                                                                                                                                                                                                                                                                                                                 |
| --------------------------------- | --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PROFILE_LOGIN_SIGNATURE_READY`   | `Profile:Login:Signature:Ready`   | The boot pre-fetch (started right after the plain `getPlayer()`) had already finished when login asked, and was at most 300 s old (held exactly 300 s still counts). No wait at all. **Value** (task `0372`, A3): ms held — `askedAt − fetchedAt` of the pre-fetch, 0–300 000. Before the `0372` build it carried no value |
| `PROFILE_LOGIN_SIGNATURE_WAITED`  | `Profile:Login:Signature:Waited`  | Login waited for the signed call and it answered with a usable signature. **Value:** ms waited, counted from when login asked. A relogin, a held signature over 300 s old, and a degraded boot that recovered late all make a fresh call, so they land here                                                                |
| `PROFILE_LOGIN_SIGNATURE_TIMEOUT` | `Profile:Login:Signature:Timeout` | The 60 s hang safety net fired: the signed call never answered. **Value:** ms waited (≈ 60 000 by construction; the count is what matters). The late answer, if any, is thrown away                                                                                                                                        |
| `PROFILE_LOGIN_SIGNATURE_FAILED`  | `Profile:Login:Signature:Failed`  | The signed call threw, returned no string, or returned an empty or over-long one (over `SIGNATURE_MAX` = 2932, which the server would refuse with 400). If the boot pre-fetch had already failed, fires when login asks; otherwise fires when the failed answer comes back while login waits                               |

> **Reading them.** `Timeout` ÷ (all four) is the share of logged-in logins lost to a hung signed
> call. `Waited`'s value spread shows how long the call really takes on slow connections. Before
> this task's S3a gate, compare the sum of `Timeout` + `Failed` with the server's `absent` count.
> Their difference is roughly the old client bundles still in circulation.

### Profile Login Signature Age Events

Client diagnostics for the ~1 in 3 profile logins the server called `stale` before task `0391`
(task `0372`; the reading is task `0373`). Since `0391` (ADR-121, 24 h window) the server's `stale`
share is expected to drop to ≈ 2.5 %. **Analytics only: login sends exactly the signature it sent
before, at the same moment.** Fired from `takeYandexPlayerSignature()` in
`src/client/flashist/FlashistFacade.ts`; the pure helpers are in `src/client/SignatureAgeAnalytics.ts`.

#### A1 — `Profile:Login:SignatureAge:<BootKind>:<Label>`

- **Fires once on every take that returns a signature** — the `Ready` and `Waited` paths, so the boot
  login **and every relogin**. Never on `Timeout` / `Failed`, never for a guest or with no SDK. Counting
  relogins too kept it comparable with the server's ~32 % `stale` share before the `0391` deploy, which
  also counts them.
- **No value.** The label is the bracket; the raw age never leaves the client.
- **`<BootKind>`**: `AfterMatch` when this page load follows a match exit (`bootFollowsMatchExit`, the
  same flag as `Session:PlatformDegraded`, task `0328`); else `AfterRefreshPopup` when it follows a press
  of the long-session refresh popup (`Session:LongSessionRefresh:Refresh`, task `0404` — its own
  `sessionStorage` marker, a bare `"1"`, read and removed on every boot); else `FirstBoot`. `AfterMatch`
  wins if both markers are present, which normal flow cannot produce. **What `AfterRefreshPopup` answers:**
  whether a refresh inside the same Yandex tab gets new signed data — `PastOver24h` there means Yandex
  handed back the same old signed data, so that player came back **unverified**; `Past6h24h` or younger
  means inside ADR-121's 24 h window, so verified. `AfterRefreshPopup` events exist only from the `0404`
  deploy on; before it those boots read as `FirstBoot`.
- **`<Label>`**: the age of the signature's own `issuedAt` against the **device clock**, bracketed with
  **the edges the server used under task `0366`** (900 s window). ⚠️ **Since task `0391` (ADR-121) the
  server's window is 24 h and its past brackets are re-cut; these client labels stay frozen on `0366`'s
  edges** so the series stay comparable over time. Only the future side (300 s limit, 900 s split) still
  matches the server, and a test checks that side against the server's function.
- ⚠️ **Device-clock caveat.** A wrong device clock shows up in the far `Future*` / `Past*` labels and
  can label as stale a signature the server finds fresh. Before reading anything else, check that the
  client's non-`Fresh` share is close to the server's ~32 % — **for data before the `0391` deploy
  only**; after it, the server's `stale` counts only notes over 24 h old, so the two no longer match.
- Five colon parts — the GameAnalytics maximum (each part ≤ 64 chars), already used by
  `Profile:Login:Restart:Suppressed:InMatch`.

| Client label    | Server bracket under `0366` (retired by ADR-121 for ages < 24 h) | Meaning (age = device now − `issuedAt`)                                                                                                              |
| --------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Fresh`         | the pre-ADR-121 15-min window, not the server's `ok`             | at most 900 s old **and** at most 300 s ahead (both inclusive)                                                                                       |
| `Future5m15m`   | `future_5m_15m`                                                  | 300 s < ahead ≤ 900 s                                                                                                                                |
| `FutureOver15m` | `future_over_15m`                                                | ahead > 900 s                                                                                                                                        |
| `Past15m20m`    | `past_15m_20m`                                                   | 900 s < age ≤ 1 200 s                                                                                                                                |
| `Past20m30m`    | `past_20m_30m`                                                   | ≤ 1 800 s                                                                                                                                            |
| `Past30m1h`     | `past_30m_1h`                                                    | ≤ 3 600 s                                                                                                                                            |
| `Past1h6h`      | `past_1h_6h`                                                     | ≤ 21 600 s                                                                                                                                           |
| `Past6h24h`     | `past_6h_24h`                                                    | ≤ 86 400 s                                                                                                                                           |
| `PastOver24h`   | `past_over_24h` (split by ADR-121 into three)                    | > 86 400 s                                                                                                                                           |
| `Unreadable`    | — (client-only)                                                  | `issuedAt` could not be read: no dot, bad base64, not JSON, not an object, `issuedAt` missing or not a finite number, or longer than `SIGNATURE_MAX` |

| Enum Key                                                  | Event String                                          |
| --------------------------------------------------------- | ----------------------------------------------------- |
| `PROFILE_LOGIN_SIGNATURE_AGE_FIRST_BOOT_FRESH`            | `Profile:Login:SignatureAge:FirstBoot:Fresh`          |
| `PROFILE_LOGIN_SIGNATURE_AGE_FIRST_BOOT_FUTURE_5M_15M`    | `Profile:Login:SignatureAge:FirstBoot:Future5m15m`    |
| `PROFILE_LOGIN_SIGNATURE_AGE_FIRST_BOOT_FUTURE_OVER_15M`  | `Profile:Login:SignatureAge:FirstBoot:FutureOver15m`  |
| `PROFILE_LOGIN_SIGNATURE_AGE_FIRST_BOOT_PAST_15M_20M`     | `Profile:Login:SignatureAge:FirstBoot:Past15m20m`     |
| `PROFILE_LOGIN_SIGNATURE_AGE_FIRST_BOOT_PAST_20M_30M`     | `Profile:Login:SignatureAge:FirstBoot:Past20m30m`     |
| `PROFILE_LOGIN_SIGNATURE_AGE_FIRST_BOOT_PAST_30M_1H`      | `Profile:Login:SignatureAge:FirstBoot:Past30m1h`      |
| `PROFILE_LOGIN_SIGNATURE_AGE_FIRST_BOOT_PAST_1H_6H`       | `Profile:Login:SignatureAge:FirstBoot:Past1h6h`       |
| `PROFILE_LOGIN_SIGNATURE_AGE_FIRST_BOOT_PAST_6H_24H`      | `Profile:Login:SignatureAge:FirstBoot:Past6h24h`      |
| `PROFILE_LOGIN_SIGNATURE_AGE_FIRST_BOOT_PAST_OVER_24H`    | `Profile:Login:SignatureAge:FirstBoot:PastOver24h`    |
| `PROFILE_LOGIN_SIGNATURE_AGE_FIRST_BOOT_UNREADABLE`       | `Profile:Login:SignatureAge:FirstBoot:Unreadable`     |
| `PROFILE_LOGIN_SIGNATURE_AGE_AFTER_MATCH_FRESH`           | `Profile:Login:SignatureAge:AfterMatch:Fresh`         |
| `PROFILE_LOGIN_SIGNATURE_AGE_AFTER_MATCH_FUTURE_5M_15M`   | `Profile:Login:SignatureAge:AfterMatch:Future5m15m`   |
| `PROFILE_LOGIN_SIGNATURE_AGE_AFTER_MATCH_FUTURE_OVER_15M` | `Profile:Login:SignatureAge:AfterMatch:FutureOver15m` |
| `PROFILE_LOGIN_SIGNATURE_AGE_AFTER_MATCH_PAST_15M_20M`    | `Profile:Login:SignatureAge:AfterMatch:Past15m20m`    |
| `PROFILE_LOGIN_SIGNATURE_AGE_AFTER_MATCH_PAST_20M_30M`    | `Profile:Login:SignatureAge:AfterMatch:Past20m30m`    |
| `PROFILE_LOGIN_SIGNATURE_AGE_AFTER_MATCH_PAST_30M_1H`     | `Profile:Login:SignatureAge:AfterMatch:Past30m1h`     |
| `PROFILE_LOGIN_SIGNATURE_AGE_AFTER_MATCH_PAST_1H_6H`      | `Profile:Login:SignatureAge:AfterMatch:Past1h6h`      |
| `PROFILE_LOGIN_SIGNATURE_AGE_AFTER_MATCH_PAST_6H_24H`     | `Profile:Login:SignatureAge:AfterMatch:Past6h24h`     |
| `PROFILE_LOGIN_SIGNATURE_AGE_AFTER_MATCH_PAST_OVER_24H`   | `Profile:Login:SignatureAge:AfterMatch:PastOver24h`   |
| `PROFILE_LOGIN_SIGNATURE_AGE_AFTER_MATCH_UNREADABLE`      | `Profile:Login:SignatureAge:AfterMatch:Unreadable`    |
| `PROFILE_LOGIN_SIGNATURE_AGE_AFTER_REFRESH_POPUP_FRESH` | `Profile:Login:SignatureAge:AfterRefreshPopup:Fresh` |
| `PROFILE_LOGIN_SIGNATURE_AGE_AFTER_REFRESH_POPUP_FUTURE_5M_15M` | `Profile:Login:SignatureAge:AfterRefreshPopup:Future5m15m` |
| `PROFILE_LOGIN_SIGNATURE_AGE_AFTER_REFRESH_POPUP_FUTURE_OVER_15M` | `Profile:Login:SignatureAge:AfterRefreshPopup:FutureOver15m` |
| `PROFILE_LOGIN_SIGNATURE_AGE_AFTER_REFRESH_POPUP_PAST_15M_20M` | `Profile:Login:SignatureAge:AfterRefreshPopup:Past15m20m` |
| `PROFILE_LOGIN_SIGNATURE_AGE_AFTER_REFRESH_POPUP_PAST_20M_30M` | `Profile:Login:SignatureAge:AfterRefreshPopup:Past20m30m` |
| `PROFILE_LOGIN_SIGNATURE_AGE_AFTER_REFRESH_POPUP_PAST_30M_1H` | `Profile:Login:SignatureAge:AfterRefreshPopup:Past30m1h` |
| `PROFILE_LOGIN_SIGNATURE_AGE_AFTER_REFRESH_POPUP_PAST_1H_6H` | `Profile:Login:SignatureAge:AfterRefreshPopup:Past1h6h` |
| `PROFILE_LOGIN_SIGNATURE_AGE_AFTER_REFRESH_POPUP_PAST_6H_24H` | `Profile:Login:SignatureAge:AfterRefreshPopup:Past6h24h` |
| `PROFILE_LOGIN_SIGNATURE_AGE_AFTER_REFRESH_POPUP_PAST_OVER_24H` | `Profile:Login:SignatureAge:AfterRefreshPopup:PastOver24h` |
| `PROFILE_LOGIN_SIGNATURE_AGE_AFTER_REFRESH_POPUP_UNREADABLE` | `Profile:Login:SignatureAge:AfterRefreshPopup:Unreadable` |

#### A2 — `Profile:Login:Signature:Refetch:<Result>`

Does a second Yandex call return a newer signature? Both `issuedAt` values come from Yandex, so **no
clock is involved**.

- **Only when** A1's label is one of the six `Past*` (more than 900 s old) — not `Fresh`, not
  `Future*`, not `Unreadable`.
- **Only on the page load's first take** — never on a relogin, even a past-stale one (a guest's take
  also counts as the first). **At most one extra `getPlayer({ signed: true })` per page load, never
  retried.** No cross-load cap (owner ruling 2026-10-02).
- **Login is not held up.** The second call is started inside the take, just before it returns, and is
  not awaited — only the synchronous start of the Yandex SDK call runs first; login sends the
  **original** signature (owner ruling 2026-10-02) and the comparison happens alongside. The second
  signature is used only for the comparison and dropped — never sent, stored, logged or returned.
- **No value.** Exactly one event per comparison started — unless the player leaves the page before it
  answers (within the 60 s net), in which case nothing is counted.

| Enum Key                                 | Event String                             | When Fired                                                                                                                                                                     |
| ---------------------------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `PROFILE_LOGIN_SIGNATURE_REFETCH_NEWER`  | `Profile:Login:Signature:Refetch:Newer`  | The second signature's `issuedAt` is strictly later than the first's                                                                                                           |
| `PROFILE_LOGIN_SIGNATURE_REFETCH_SAME`   | `Profile:Login:Signature:Refetch:Same`   | Equal `issuedAt`                                                                                                                                                               |
| `PROFILE_LOGIN_SIGNATURE_REFETCH_OLDER`  | `Profile:Login:Signature:Refetch:Older`  | Strictly earlier — not expected; kept as its own label (owner ruling Q1, 2026-10-02) so it never hides inside another                                                          |
| `PROFILE_LOGIN_SIGNATURE_REFETCH_FAILED` | `Profile:Login:Signature:Refetch:Failed` | The call threw, returned no usable signature (none, empty, over `SIGNATURE_MAX`), one whose `issuedAt` is `Unreadable`, or stayed silent for 60 s (its late answer is ignored) |

> **Reading them (task `0373`).** `Newer` ≫ `Same` ⇒ a second call on the same page would fix the
> stale logins. `Same` dominant ⇒ it would not. Note `Same` cannot tell Yandex's servers reusing the
> signed data from the Yandex SDK caching it inside the page — either way, a same-page refetch would not
> fix it, which is the question the fix turns on. A2's sample includes some loads whose device clock is
> wrong (A1 flagged them past-stale; the server may have found them fresh), and A2 does not carry A1's
> label (no room in five parts).
>
> ⚠️ **Yandex call limit.** Yandex documents 20 player calls per 5 minutes; whether the plain and signed
> `getPlayer` count is unclear. A2 adds at most one call per page load. If the limit ever bites, the
> extra call is counted `Failed`, or a later load's own signed or plain call may fail instead — handled
> paths, but bounded rather than zero.

### Profile Login Restart Events

The restart after an in-page login (task `0273`, owner ruling D3). The citizenship card's
guest CTA is the only surface that can open the Yandex auth dialog, and a login that happens
mid-load leaves the page with no session token — so the page is reloaded and the whole start
sequence runs again with the player logged in. `src/client/GameRestart.ts`.

⚠️ **Gated by `CITIZENSHIP_CARD_ENABLED: false`** — the login button does not exist anywhere
today, dev included, so none of these can fire until the `0054` launch flip.

| Enum Key                                      | Event String                                 | When Fired                                                                                                                                                               |
| --------------------------------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `PROFILE_LOGIN_RESTART_REQUESTED`             | `Profile:Login:Restart:Requested`            | The player tapped the card's login button and the Yandex auth dialog reported success. Exactly one of the four outcomes below follows. **On the "Log in and buy" path (task 0495, ADR-125)** it fires at the **hand-off** — when that flow ends without a grant (after its end line, or when the popup closes) — not when the dialog succeeds; a flow that ends in a grant, or in "couldn't load", never logs it |
| `PROFILE_LOGIN_RESTART_PERFORMED`             | `Profile:Login:Restart:Performed`            | The page is being reloaded (`window.location.reload()`, whole url kept)                                                                                                  |
| `PROFILE_LOGIN_RESTART_CANCELLED`             | `Profile:Login:Restart:Cancelled`            | The dialog did NOT report success — closed, failed, or no SDK. No reload; the card stays guest. Fires _instead of_ Requested, not after it                               |
| `PROFILE_LOGIN_RESTART_SUPPRESSED_IN_MATCH`   | `Profile:Login:Restart:Suppressed:InMatch`   | A lobby or match was running, or (since task 0495, review R3) a join was still being set up, so the reload was refused. The card re-reads its profile instead. Expected to be ~0: the match canvas covers the card, so the button is unreachable; a "Log in and buy" hand-off timer that fires during a join lands here too |
| `PROFILE_LOGIN_RESTART_SUPPRESSED_LATCHED`    | `Profile:Login:Restart:Suppressed:Latched`   | This page load already restarted once — the sessionStorage latch is set. The card re-reads its profile instead                                                           |
| `PROFILE_LOGIN_RESTART_SUPPRESSED_NO_STORAGE` | `Profile:Login:Restart:Suppressed:NoStorage` | `sessionStorage` is missing or threw, so the once-per-load cap cannot be enforced and no reload happens. Private mode / iframe storage policy. The card re-reads instead |

> **Reading these:** `Requested` = `Performed` + `Suppressed:InMatch` + `Suppressed:Latched` +
> `Suppressed:NoStorage`.
> A rising `Suppressed:Latched` means players are pressing login again on a page that reloaded
> and still shows them as a guest — i.e. the login is not sticking, which is worth
> investigating, not a bug in the latch.
> `Suppressed:NoStorage` is the size of the population that can never get the restart at all;
> for them the login button behaves exactly as it did before S4 (a profile re-read only).

> ⚠️ **`Suppressed:NoStorage` is a deliberate, owner-approved deviation from the approved plan
> §3.6, which named five restart events** (owner ruling, 2026-09-16, review round 1 finding R4).
> Added because `0274` (S5) builds monitoring on these events, and the two storage-less paths
> otherwise fired a `Requested` with **no** outcome event at all — unexplainable on a dashboard,
> and hiding exactly the population most likely to be affected.

### Performance Events

Sampled every 300 seconds during active gameplay via a `setInterval` independent of the render loop
(`SAMPLE_INTERVAL_MS`, `src/client/PerformanceMonitor.ts`). Raised from 60 s on 2026-09-06 (task
`0224`) to stay under GameAnalytics' 500-events-per-user-per-day limit.

⚠️ **The monitor is match-scoped, not page-scoped** — it starts at game start and stops on
win/leave/unload. The first sample therefore lands 300 s _after the match begins_, so **any match
shorter than 5 minutes now emits no `Performance:*` events at all.** Expect the realised drop to be
**more than 5×**, not exactly 5×; that is the design, not an anomaly.

⚠️ **Samples are only computed over a continuously-visible window.** Hiding the tab suspends
`requestAnimationFrame`, so the sampling window is restarted on every `visibilitychange`. A sample
that would have spanned a hidden period is not emitted with a stale window.

| Enum Key                    | Event String                | When Fired                                                                                         |
| --------------------------- | --------------------------- | -------------------------------------------------------------------------------------------------- |
| `PERFORMANCE_FPS_AVERAGE`   | `Performance:FPSAverage`    | Current average FPS value (will be passed into the analytic event as the value parameter)          |
| `PERFORMANCE_FPS_ABOVE30`   | `Performance:FPS:Above30`   | Current FPS ≥ 30                                                                                   |
| `PERFORMANCE_FPS_15TO30`    | `Performance:FPS:15to30`    | Current FPS between 15 and 30                                                                      |
| `PERFORMANCE_FPS_BELOW15`   | `Performance:FPS:Below15`   | Current FPS < 15 — crash risk zone                                                                 |
| `PERFORMANCE_MEMORY_HIGH`   | `Performance:Memory:High`   | Heap **usage** above 80% of the limit — heavily constrained, crash risk (Chrome only, best-effort) |
| `PERFORMANCE_MEMORY_MEDIUM` | `Performance:Memory:Medium` | Heap **usage** between 50% and 80% of the limit — moderate pressure                                |
| `PERFORMANCE_MEMORY_LOW`    | `Performance:Memory:Low`    | Heap **usage** at or below 50% of the limit — healthy                                              |

🚨 **`High` and `Low` describe heap USAGE, not headroom — `High` is the bad one.** The three rows
above were **inverted in this document until 2026-09-06** (task `0224`): `High` was described as
"healthy" and `Low` as "heavily constrained — crash risk", which is the exact opposite of what the
code emits. The code is the source of truth (`src/client/PerformanceMonitor.ts`: `ratio =
usedJSHeapSize / jsHeapSizeLimit`; `> 0.8` → `High`, `> 0.5` → `Medium`, else → `Low`).

**Historical data is unaffected** — the emitted event names always meant what the code says; only
this document's gloss was wrong. If you previously read a rise in `Performance:Memory:High` as good
news, re-read it: it is memory pressure.

### Build Version Events

| Enum Key               | Event String          | When Fired                                                                                                                                                                                                             |
| ---------------------- | --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `BUILD_STALE_DETECTED` | `Build:StaleDetected` | Client is running an older build than the server. Fired at most once per session. **Value:** minutes since page load (integer). `0` = detected on startup (CDN/cache issue). `>0` = detected mid-session (zombie tab). |

### Worker Initialization Events

Fired once per game session attempt, before gameplay starts.

| Enum Key              | Event String         | When Fired                                                              |
| --------------------- | -------------------- | ----------------------------------------------------------------------- |
| `WORKER_INIT_SUCCESS` | `Worker:InitSuccess` | Web Worker initialized successfully; game will start                    |
| `WORKER_INIT_FAILED`  | `Worker:InitFailed`  | Worker construction or initialization failed; error modal shown to user. Not logged when the player had already left the join (task 0035). |
| `WORKER_INIT_FAILED_CAUSE_FIRST_PART` | `Worker:InitFailedCause:{Cause}` | Fires right after `Worker:InitFailed`, once per failure (task 0348). Not logged when the player had already left the join (task 0035). `{Cause}` is appended at the call site from a closed list: `Timeout` — the worker gave no answer within the 15 s start limit (`WORKER_INIT_TIMEOUT_MS`); `Crash` — anything else: the worker script failed to load, an error thrown straight away (worker `error` event), an async start failure reported by the worker (`init_failed` — e.g. the config fetch or the runner build; a map download only on the no-page-map fallback), or `new WorkerClient` itself throwing. **Value:** whole seconds from the worker start to the failure, so "crashed at once" reads apart from "crashed after a slow step" (e.g. a slow config fetch; a slow map download only on the no-page-map fallback). `Worker:InitFailed` count = failures, and the cause totals add up to it. ⚠️ **History:** before task 0348 an async start crash was only reported after the (then 5 s) limit, as a timeout, so older `Worker:InitFailed` data cannot be split into crash and timeout. |

### Tutorial Events

Fired during the tutorial match (only for players who see the tutorial experiment).

| Enum Key                             | Event String                  | When Fired                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ------------------------------------ | ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `TUTORIAL_STARTED`                   | `Tutorial:Started`            | Tutorial match begins. **Value:** lifetime attempt count (1 = first ever attempt, 2 = second, etc.), persisted in `localStorage` under `tutorialAttemptCount`. Use this to separate first-time abandonment from repeat attempts. (**Historical note:** before `Experiment:Tutorial:Enabled` shipped, this event served as an imperfect proxy for experiment group assignment; data from that period has no `Experiment:Tutorial:*` events — use `Tutorial:Started` as the cohort anchor for historical comparisons. Events fired before the attempt-count change carry no value.) |
| `TUTORIAL_TOOLTIP_SHOWN_FIRST_PART`  | `Tutorial:TooltipShown:` + N  | Tooltip N appears (N = 1–7); string is built at runtime by appending the tooltip number                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `TUTORIAL_TOOLTIP_CLOSED_FIRST_PART` | `Tutorial:TooltipClosed:` + N | Tooltip N is dismissed by the player (N = 1–7); string is built at runtime by appending the tooltip number                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `TUTORIAL_SKIPPED`                   | `Tutorial:Skipped`            | Player clicks the "Skip tutorial" button                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `TUTORIAL_COMPLETED`                 | `Tutorial:Completed`          | Tutorial finishes (player wins the mission or closes the final tooltip)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `TUTORIAL_DURATION`                  | `Tutorial:Duration`           | Fired alongside `Tutorial:Skipped` or `Tutorial:Completed`; value = seconds elapsed since tutorial started                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |

### Experiment Events

Fired once per session immediately after Yandex experiment flags are loaded — one event per flag, for every player regardless of variant. This gives a clean cohort anchor for both sides of every experiment, enabling proper funnel comparison between groups.

**Convention:** `Experiment:{flagName}:{flagValue}`

The event string is built at runtime from the raw Yandex flag key and value. No enum constant needed — events fire automatically for all flags returned by Yandex via `FlashistFacade.logExperimentEvent(name, value)`, called inside `initExperimentFlags()` as soon as the flags response arrives.

**Firing point:** inside `FlashistFacade.initExperimentFlags()` in `src/client/flashist/FlashistFacade.ts`, immediately after `this.yandexExperimentFlags` is populated. No manual call sites required — adding a new flag in the Yandex dashboard is sufficient.

**Flags in use that gate a feature (not an A/B test):** `citizenship_ui` (citizenship kill switch, task `0236`) and
`private_lobbies_all` (task `0354` — shows the private-lobby row to non-testers; value `enabled` →
`Experiment:private_lobbies_all:enabled`), and `rewarded_video` (task `0488` — turns on the end-of-match rewarded-video
offer; unset means off). The raw flag names carry an underscore; that is the Yandex key, not an
event-naming exception. Testers see the row by the `localStorage` marker `geoconflict_tester` = `"1"` itself, not by any
flag. `private_lobbies_all` is meant to be set with no condition, so once the owner sets it the cohort event fires for
everyone. The page still sends the Yandex **client feature** `tester=1` to `getFlags()` when the marker is set, so a
console condition on another flag can still be tester-only. 0302's old `private_lobbies` flag is no longer read (task
`0354`); a leftover value still produces an `Experiment:private_lobbies:*` event, which now gates nothing.

**Excluded flag:** `player_message_targets` (task `0507`) produces **no** `Experiment:*` event. Its value is a list of
player names, so `logExperimentEvents()` skips it (`EXPERIMENT_FLAGS_NOT_LOGGED` in `FlashistFacade.ts`). Its popup has
its own events — see Player Message Events.

**Example funnels enabled by experiment events:**

Control group:

```
Experiment:Tutorial:Disabled → Game:Start → Match:SpawnChosen → Session:Heartbeat:05
```

Experiment group:

```
Experiment:Tutorial:Enabled → Tutorial:Started → Tutorial:Completed → Game:Start → Match:SpawnChosen → Session:Heartbeat:05
```

### Map Preload Events

Fired during the JOIN → match-start flow to measure the impact of background map preloading on `Match:SpawnMissed:CatchupTooLong`.

| Enum Key                       | Event String                | When Fired                                                                            | Value                                 |
| ------------------------------ | --------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------- |
| `MATCH_PRELOAD_STARTED`        | `Match:PreloadStarted`      | `preloadMap()` begins a new terrain load                                              | —                                     |
| `MATCH_PRELOAD_READY`          | `Match:PreloadReady`        | Preload promise resolves successfully                                                 | Seconds taken to load                 |
| `MATCH_PRELOAD_HIT_LOADED`     | `Match:PreloadHitLoaded`    | Match init uses the preloaded assets - loading complete (cache hit)                   | Seconds elapsed since preload started |
| `MATCH_PRELOAD_HIT_NOT_LOADED` | `Match:PreloadHitNotLoaded` | Match init uses the preloaded assets - loading NOT complete (in progress) (cache hit) | Seconds elapsed since preload started |
| `MATCH_PRELOAD_MISS`           | `Match:PreloadMiss`         | Match init falls back to fresh load (no preload or failed)                            | —                                     |

`Match:PreloadHit` value approximates how much loading time was moved to background. Compare `Match:SpawnMissed:CatchupTooLong` rate before and after deploying HF-13 to evaluate impact.

### Ad Events

Tier-free impression baseline (task 0020).

| Enum Key          | Event String      | When Fired                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ----------------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `AD_INTERSTITIAL` | `Ad:Interstitial` | A Yandex fullscreen (interstitial) ad was really shown: fired from `FlashistFacade.showInterstitial()` when the SDK's `onClose` reports `wasShown === true` (strict — a non-boolean value does not count). Once per show, even if the SDK calls `onClose` twice. **Not** fired per attempt, on `onError`, when `showFullscreenAdv` throws, when the SDK is missing, or when the SDK declines (`wasShown=false`, e.g. its own frequency cap), or when suppressed for a paid citizen (task 0248). Under-counts an ad left by closing the tab mid-ad (no `onClose`) — never over-counts. No value. Dev/staging builds only log it to the console |
| `AD_INTERSTITIAL_SUPPRESSED_PAID_CITIZEN` | `Ad:InterstitialSuppressed:PaidCitizen` | Task 0248: an interstitial **request** that the paid-citizen gate suppressed — fired from `FlashistFacade.showInterstitial()` once per request when the Yandex SDK is present, citizenship surfaces are on (the `citizenship_ui` kill switch, read at ad time), and the card's last applied profile read was a **verified** owner view saying `is_paid_citizen: true`. No ad is requested and `Ad:Interstitial` does not fire. ⚠️ It counts **requests**, while `Ad:Interstitial` counts ads **shown**: some suppressed requests would have been declined anyway by Yandex's own frequency cap, so this event **overstates** the impressions actually given up — read it as an upper bound. Not fired with no SDK, for an unknown/unverified/non-paid player, or with citizenship surfaces off. No value and no placement (owner default, 2026-10-06). Deliberately outside the `Ad:Interstitial:*` subtree, which `0299` reserves for **shown** ads. Dev/staging builds only log it to the console |
| `AD_INTERSTITIAL_SUPPRESSED_AFTER_REWARDED` | `Ad:InterstitialSuppressed:AfterRewarded` | Task 0488: an interstitial **request** skipped because a rewarded video was on screen less than 60 s ago (`INTERSTITIAL_GAP_AFTER_REWARDED_MS`; our number, not a Yandex figure) — fired from `FlashistFacade.showInterstitial()` once per skipped request, after the no-SDK return and after the paid-citizen check. The timestamp is set when a rewarded video that reached the screen (`onOpen`, `onRewarded` or `onClose`) settles; a video that only errored does not set it. Counts requests, like `Ad:InterstitialSuppressed:PaidCitizen`, so it is an upper bound on interstitials given up. No value. Dev/staging builds only log it to the console |

#### Rewarded video (task 0488)

The opt-in Yandex rewarded video in the end-of-match popup (`WinModal`): watching doubles this match's XP, granted by
the profile box (`POST /v1/profile/rewarded-match-xp`, task 0491). Gated by the `rewarded_video` Yandex flag (fails
closed — `Experiment:rewarded_video:enabled` marks the cohort), the citizenship kill switch, a present SDK, a
multiplayer match (not single-player, tutorial or replay) and the player's own XP qualification. No ids, hosts, URLs or
game ids; no value unless stated. Collected from all builds. Outside `Ad:Interstitial:*`, which `0299` reserves.

| Enum Key | Event String | When Fired |
| --- | --- | --- |
| `AD_REWARDED_OFFER_SHOWN` | `Ad:Rewarded:OfferShown` | The watch button was rendered for a logged-in non-citizen (verified or unverified read). Once per match, even when the death popup and the match-end popup both show |
| `AD_REWARDED_PRESSED` | `Ad:Rewarded:Pressed` | The player pressed the watch button |
| `AD_REWARDED_OPENED` | `Ad:Rewarded:Opened` | The SDK's `onOpen`: the video started. Game sound is muted here and restored at close/error |
| `AD_REWARDED_WATCHED` | `Ad:Rewarded:Watched` | The SDK's `onRewarded`: the impression Yandex counts. Once per video. The reward claim starts here (not at close) |
| `AD_REWARDED_CLOSED_EARLY` | `Ad:Rewarded:ClosedEarly` | `onClose` without `onRewarded`. Nothing is granted; the button stays |
| `AD_REWARDED_ERROR` | `Ad:Rewarded:Error` | `onError`, or `showRewardedVideo` threw. Nothing is granted (unless `onRewarded` already fired); the button stays |
| `AD_REWARDED_UNAVAILABLE` | `Ad:Rewarded:Unavailable` | Pressed while no SDK (or no `adv.showRewardedVideo`) was present. Normally unreachable: the offer is hidden then |
| `AD_REWARDED_REWARD_GRANTED` | `Ad:Rewarded:Reward:Granted` | The server confirmed the extra XP. **Value = XP awarded.** Once per match |
| `AD_REWARDED_REWARD_DUPLICATE` | `Ad:Rewarded:Reward:Duplicate` | The server said this match was already rewarded (another tab, or an earlier answer that was lost). The player sees the granted text |
| `AD_REWARDED_REWARD_NOT_CREDITED` | `Ad:Rewarded:Reward:NotCredited` | The server still had no base credit for this match after 3 retries (about 2 s, 5 s, 10 s). The player watched and got nothing — the accepted residual of the plan |
| `AD_REWARDED_REWARD_FAILED` | `Ad:Rewarded:Reward:Failed` | No usable answer: no session, unconfigured API, a 4xx (incl. a 404 from an old profile box), a bad body, or network/5xx after every retry. Not retried on the next page load (owner-approved) |
| `AD_REWARDED_SUPPRESSED_CITIZEN` | `Ad:RewardedSuppressed:Citizen` | Every other gate passed, but `getCitizenshipStatus()` says `citizen` — paid or earned, deliberately indistinguishable. Once per match |
| `AD_REWARDED_LOGIN_OFFER_SHOWN` | `Ad:Rewarded:LoginOfferShown` | A guest saw the XP explainer and the "log in" prompt (no video for guests). Once per match |
| `AD_REWARDED_LOGIN_PRESSED` | `Ad:Rewarded:LoginPressed` | The guest pressed the login button |
| `AD_REWARDED_LOGIN_COMPLETED` | `Ad:Rewarded:LoginCompleted` | The Yandex auth dialog reported a login. No restart is requested mid-match; the session starts on the next page load and XP counts from the next match |

> **Tiered events are task `0299`:** the tiered `Ad:Interstitial:{Guest,Free,EarnedCitizen,PaidCitizen}`
> events need a synchronous player tier at ad time, which the client does not have (earned needs the
> `0273` client deployed plus a profile read and cache; paid needs `0250`).
> Since task `0248`, a verified paid citizen's interstitials are suppressed, so their shown-ad count is
> nearly always zero — a future `:PaidCitizen` tier would only catch the cases the gate does not cover
> (an unverified session, an ad before the first profile read, citizenship surfaces off).
>
> **Banner events are dropped, not deferred** (owner ruling 2026-09-24, task 0020): `Ad:Banner*` is not
> observable from our code — it never shows a banner (Fuse is commented out, `GutterAds` returns inside
> the iframe, nothing calls `showBannerAdv`), so there is no impression point to hook.

---

## TypeScript Enum

The live enum is in `src/client/flashist/FlashistFacade.ts` (`flashistConstants.analyticEvents`). That file is the authoritative source — do not maintain a duplicate here.

---

## Naming Rules for Future Events

1. **Format:** `Category:Action` or `Category:Subcategory:Value` — always PascalCase, always colon-separated
2. **No underscores** anywhere in the event string
3. **Category** should be a noun: `Game`, `Session`, `Player`, `Match`, `UI`, `Performance`, `Reconnect`, `Feedback`, `Experiment`
4. **Action** should be PascalCase verb or state: `Start`, `End`, `ButtonOpened`, `SpawnChosen`
5. **Values/buckets** use the same casing as established: `Above30`, `mobile`, `android` (follow existing patterns within the category)
6. **Enum keys** use `SCREAMING_SNAKE_CASE` — this is the internal TypeScript identifier and is independent of the event string
7. **Never write event strings inline** — always use the enum key. This means a rename only requires changing one line.

### Territory pattern purchases (0529)

Product suffixes are `TerritoryPatternDiagonal`, `TerritoryPatternMountainRidge`, and `TerritoryPatternCircuitBoard`. The existing citizenship event names and semantics are preserved. Pattern offers and actual paid activation are disabled in the release configuration pending the separate release gate.

| Event (append the product suffix) | Meaning |
|---|---|
| `Purchase:Offer:Shown:<P>` | Available price and purchase action rendered, once per product per picker opening |
| `UI:Tap:<P>` | Purchase action accepted by the shared coordinator |
| `Purchase:Login:Requested/Succeeded/Cancelled/ProfileFailed:<P>` | Shared guest login and continuation funnel |
| `Purchase:Continue:Ready/NeedsTap:<P>` | Shared continuation; Ready value is elapsed milliseconds |
| `Purchase:Blocked:AlreadyOwned/EarlierPurchasePending/CannotVerify/OtherProfile:<P>`, `Purchase:HeldOnOtherProfile:<P>` | Purchase blocked or held by another profile |
| `Purchase:Started/Abandoned/Completed:<P>` | Payment frame attempt, incomplete flow, server-confirmed grant respectively |
| `Purchase:Payment:Returned:<P>` | SDK returned a signed payload; server confirmation still pending |
| `Purchase:Grant:Recovered:<P>` | Fresh grant reported by reconciliation; once per product per reconcile response |
| `Purchase:RestartPrompt:Shown/Restart/Later:<P>` | Shared post-grant restart offer |
| `Pattern:Selected:<P>` | Player chose a currently verified owned design |
| `Pattern:Applied:<P>` | Actual local player's allowed pattern in a newly spawned match, with territory patterns displayed (excludes replay and reconnect) |

Events contain registered product suffixes and no account, receipt, purchase payload or ownership-list data.
