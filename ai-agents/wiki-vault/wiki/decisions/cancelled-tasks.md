# Cancelled Tasks

**Date**: 2026-04-16
**Status**: accepted

## Context

Tasks cancelled and reverted. Documented here so decisions can be revisited with better context.

Source: `ai-agents/tasks/cancelled/0072-deploy-time-config-guard/brief.md`, `ai-agents/tasks/cancelled/0096-win-condition-bug/brief.md`, `ai-agents/tasks/cancelled/0114-build-number-automation/brief.md`, `ai-agents/tasks/cancelled/0120-tutorial-action-pause/brief.md`, `ai-agents/tasks/cancelled/0119-nations-balance/brief.md`, `ai-agents/tasks/cancelled/0160-fix-compact-map-boat-attack/brief.md`, `ai-agents/tasks/cancelled/0169-profile-02-guest-localstorage/brief.md`, `ai-agents/tasks/cancelled/0171-profile-07-guest-migration/brief.md`, `ai-agents/tasks/cancelled/0187-profile-hash-player-ids/brief.md`, `ai-agents/tasks/cancelled/0310-drop-the-unused-yandex-hmac-construction/brief.md`, `ai-agents/tasks/cancelled/0278-missing-session-surface-on-the-logged-in-citizenship-card/brief.md`, `ai-agents/tasks/cancelled/0323-mark-a-server-confirmed-approved-name-in-matches/brief.md`, `ai-agents/knowledge-base/hvn-balance-pr70-no-ship-review.md`, `ai-agents/knowledge-base/s4-profile-02-guest-localstorage-cancellation-2026-06-13.md`, `ai-agents/knowledge-base/personal-data-152fz-findings.md`, `ai-agents/tasks/cancelled/0422-verify-0421-live-the-shorter-citizenship-popup-on-a-real-phone-inside-yandex-games/brief.md`, `ai-agents/tasks/cancelled/0292-client-archive-read-bypasses-archive-enabled-flag/brief.md`, `ai-agents/tasks/cancelled/0554-investigate-private-match-start-after-citizenship-change/brief.md`

---

## Decision

Keep cancelled work in one durable page instead of deleting context from the wiki. Each cancelled item records why it stopped, what was learned, and what would need to change before retrying it safely.

## HF-5 — Win Condition Detection Bug Fix

**Sprint:** Post-Sprint 2 Hotfix
**Status:** Cancelled and reverted

**Why cancelled:** ghost-bot logic in `WinCheckExecution.ts` was more entangled than the investigation suggested. Parts A–D touched four separate files plus the archive schema — too large for a hotfix. Contradicting test instructions made it impossible to verify correctness. Merging an unverified win condition change risked breaking win detection for all match types.

**What was learned:**
- Root cause confirmed: ghost bots holding spawn territory block the win condition from reaching 80% tile ownership
- `hasActed()` flag on `Player` interface is the right mechanism to identify ghost bots
- Fix direction is correct but needs cleaner, more isolated implementation

**If revisited:**
- Scope strictly to `WinCheckExecution.ts` only — no bundled analytics or archive changes
- Require a clear, agreed test plan before any code is written
- Run against a local match with deliberately ghost-botted players
- Consider feature flag for last-standing check to enable independent rollback

---

## Feedback — Attach Match History to Submissions

**Sprint:** Sprint 3
**Status:** Cancelled and reverted

**Why cancelled:** too many moving parts — writing structured match records to localStorage on every match end, reading/trimming entries, modifying feedback payload. Not worth the complexity at this stage.

**Replacement:** `ai-agents/tasks/done/0103-feedback-match-ids-simple/brief.md` — narrower scope: read last 3 game IDs from existing `localStorage['game-records']` (no new write logic needed; `LocalPersistantStats.ts` already writes this). Match IDs alone are sufficient for archive lookup.

**What was learned:** `localStorage['game-records']` already exists and is keyed by game ID. The simpler approach should have been the starting point.

---

## HF-11e — BUILD_NUMBER Automation

**Sprint:** Sprint 3
**Status:** Cancelled — not needed

**Why cancelled:** HF-11a investigation confirmed BUILD_NUMBER is already fully automated via `scripts/bump-version.js` in `build-deploy.sh`. Hypothesis 4 (manual version error) ruled out. No action needed.

The earlier HF-7 custom-dimension implementation has also been superseded by GameAnalytics' native build field; see [[tasks/build-number-tracking]].

---

## Tutorial — Pause During Action-Required Steps

**Sprint:** Sprint 4
**Status:** Cancelled

**Why cancelled:** the task file was moved to `ai-agents/tasks/cancelled/`, but it does not record an explicit cancellation rationale. The safe conclusion is that the broader pause-window change was dropped while narrower tutorial fixes shipped separately.

**What was learned:**
- `TutorialLayer.ts` already exposes the core trigger points a future implementation would need: spawn completion, spawn-phase end, radial-menu open, and first-City build
- The shipped Sprint 4 tutorial fixes took the narrower path instead: remove nation opponents from the tutorial and lock tooltip 5 to City-only building
- Current tutorial behaviour still only near-pauses while the tooltip modal is visible; there is no shipped "stay paused until the expected action happens" state machine

**If revisited:**
- Reuse the existing tutorial trigger points in `TutorialLayer.ts` rather than inventing new detection paths
- Tie the unpause moment to the detected action, not tooltip dismissal
- Ensure skip/navigation paths always restore `ReplaySpeedMultiplier.normal` before leaving the tutorial

---

## Humans vs Nations — Balance Nation Count to Player Count

**Sprint:** Sprint 4
**Status:** Cancelled / no-ship

**Why cancelled:** the attempted implementation converted removed nation slots into regular Bots, turning a nominal Humans-vs-Nations mode into a three-faction match. It also only changed public HvN, while private and singleplayer HvN flows still exposed the old behavior.

**What was learned:**
- HvN balancing cannot be treated as a simple slot-fill formula if the result introduces `ColoredTeams.Bot` into a mode that is expected to stay Humans vs Nations.
- Product rules have to be locked before implementation: supported entry points, whether AI Players count toward the human side, and whether regular Bots are allowed at all.
- The current failed implementation is documented in [[decisions/hvn-balance-pr70-no-ship]] and should not be used as the starting point for a retry.

**If revisited:**
- Start from a fresh brief instead of reopening the rejected implementation
- Define whether HvN is strictly two-faction across public, private, and singleplayer flows
- Define the roster-counting rule before any code work starts

---

## Compact Map — Runtime Boat-Attack Fallback

**Sprint:** Sprint 4c
**Status:** Cancelled / no-ship

**Why cancelled:** live testing showed the proposed runtime fallback sends boats to semantically wrong destinations on degraded compact maps. When `closestShoreFromPlayer()` cannot find a target-owned `isShore` border tile, searching outward for the nearest surviving shore tile can select an unrelated coastline, a different territory, the far side of the landmass, or offshore islands. It also risks enabling transport attacks against genuinely landlocked territories.

**What was learned:**
- The compact-map problem is a data-loss issue: downsampling strips the stored `isShore` bit from some real coastlines.
- Runtime code cannot reliably recover the target territory's true coastline from a compact binary that has already lost that information.
- The earlier [[tasks/compact-map-click-interaction]] Option 2 fallback should be treated as rejected; the root-cause fix is to preserve or regenerate shore data for compact map binaries.

**If revisited:**
- Start from the compact map generation/regeneration task, not from the rejected `targetTransportTile()` fallback.
- Verify how `isShore` and live `isOceanShore` behave after downsampling before proposing any runtime mitigation.
- Test destination semantics in real compact matches, not just whether the boat button becomes enabled.

---

## Player Profile Store T2 — Guest localStorage XP

**Sprint:** Sprint 4
**Status:** Cancelled and reverted manually

**Why cancelled:** the client-only, localStorage-authoritative guest XP store kept expanding during review. The initial implementation was functional, but hardening real edge cases added idempotency tracking, at-most-once write ordering, eliminated-player credit timing, and Yandex auth-unknown handling. That pushed a small client slice into shared platform-facade and match-runner logic, with roughly 38% of the final additions arriving after the initial implementation.

**What was learned:**
- The review findings were mostly real: multi-tab/reconnect double-credit, partial-write double-credit, eliminated-player under-crediting, and auth-unknown guest treatment are reachable correctness problems.
- A client-only authoritative XP store has inherent edge surface around localStorage durability, race handling, credit timing, and platform auth state.
- The shared match-qualification predicate idea is worth carrying forward into T5/T6 so client and server semantics do not drift.
- Reverting the slice affects only dormant guest profile XP. Logged-in users had no implemented profile-XP path yet, and the Yandex leaderboard score path is separate.

**If revisited:**
- Prefer a server-authoritative design after or alongside T5/T6, with the client acting as a thin best-effort cache.
- If a client-only version is attempted again, lock the accepted best-effort edge cases before implementation.
- Do not revert `src/core/profile/PlayerProfile.ts`; that belongs to completed T1, not the cancelled T2 branch. See [[tasks/profile-schema-contract]].

---

## Player Profile Store T7 — Guest-to-Authenticated Migration

**Sprint:** Sprint 4
**Status:** Cancelled

**Why cancelled:** T7 existed to complete the same guest-first XP story as T2. Once T2 was cancelled, there was no local guest profile source to migrate. The server endpoint it needed, `POST /v1/profile/migrate`, was removed from the T5 backend task on 2026-06-13 rather than deferred.

**What was learned:**
- With T2 and T7 gone, profile XP is authenticated-only for now: only logged-in Yandex users should accrue XP toward citizenship once T5/T6 server-side crediting exists.
- Any future migration body would be attacker-controlled localStorage. Only `xp` and identity could ever carry over; paid fields and earned-citizenship state must be force-cleared or recomputed server-side.
- Guests still need the locked citizenship card and Yandex login prompt, but no pre-login XP carry-over is part of the current Sprint 4 path.

**If revisited:**
- Reintroduce both the client migration flow and a hardened T5 migration endpoint together; do not assume the endpoint still exists.
- Clamp or reject oversized `xp`, force `is_paid_citizen=false`, clear `citizenship_purchased_at`, and recompute earned citizenship from trusted server rules.
- Treat the restart as a new server-authoritative guest-XP design, not a continuation of the cancelled localStorage-authoritative path.

---

## Player Profile Store — Pseudonymize Yandex Player IDs

**Sprint:** Sprint 4
**Status:** Cancelled and reverted

**Why cancelled:** the task was created from the first 152-ФЗ investigation conclusion that storing an irreversible keyed hash of the Yandex player ID would avoid or materially reduce Roskomnadzor notification and consent obligations. Further investigation overturned that legal premise on 2026-06-28: hashing does not remove the obligation, and it adds support/development complexity without the expected compliance benefit. PR #127 was reverted.

**What was learned:**
- Hashing can still be a technical privacy measure, but it is not the current legal path for avoiding 152-ФЗ obligations.
- 152-ФЗ work remains unresolved and moved to no-sprint backlog as Roskomnadzor notification plus consent/privacy-policy work, with risk explicitly accepted for Sprint 4.
- Display names, email subscription, and future archive PII surfaces still need compliance coverage; hashing only the Yandex ID would not cover them.

**If revisited:**
- Start from new legal findings, not the invalidated v1 findings document.
- Require a technical/product reason for pseudonymization independent of the overturned notification/consent rationale.
- Decide where the pepper lives and how clients read their own profile before any implementation work.

---

## Deploy-Time Config Guard — Required Env Vars Forwarded and Well-Formed

**Sprint:** Backlog
**Status:** ⛔ Cancelled 2026-08-24 (agent-closed — not owner-verified) — duplicate

**Why cancelled:** it was approved from the 2026-08-24 open-questions interview, then found to duplicate `0064`, which already existed, was owner-ruled on 2026-08-23, and is better scoped. The owner ruled on 2026-08-24 that the useful specifics merge into `0064` and this brief is dropped.

**What was learned — the failure class is real and twice realized in production:** `0062` (`PROFILE_INTERNAL_TOKEN` never forwarded — the profile client silently no-oped, no profile row was ever created, no XP credited, and nothing said so) and `0063` (six public `/api/env` values carrying `http` on a raw IP — login and profile fetch broke for users, silently). The common shape is *production configuration does not match what the application reads, and nothing tells anyone*: fail-soft no-ops, `debug`-level logs, commented-out errors. Nothing at deploy time checks that a variable the application reads is actually forwarded, or that its value is well-formed.

**Where the work lives now:** `0064`, which inherits this brief's specifics — a shell-level gate in the existing deploy scripts (never a parallel solution) that fails loudly on a missing/empty required var, on a malformed value (public URLs must be `https` and hostname-based, tokens non-empty), with the required-var list declared in one place per service; and never printing a secret value, only the variable name. **Hard sequencing on `0064`: it ships only after `0062` and `0063` land** — armed earlier it would correctly fail every deploy on their known gaps.

**If revisited:** do not re-file this as a separate task. Runtime fail-loudness elsewhere (the same disease in runtime code, including the 2026-08-22 outage pattern) is explicitly **not** in this scope — deploy-time only.

## Payments — Drop the Unused Yandex HMAC Construction (task 0310)

**Sprint:** Backlog
**Status:** ⛔ Cancelled 2026-10-04 (agent-closed — not owner-verified) — superseded by `0379`

**Why cancelled:** `src/profile-server/YandexSignature.ts` accepts an HMAC over **either** the base64 payload or the
decoded JSON, because Yandex's docs do not say which (`0019`). `0309` added a log label; the first read on 2026-10-04
found **`decoded_json`, via `/complete`, n = 1** (one real player's purchase; `/reconcile` never observed). Asked
*"start now on 1 purchase sample, or wait for more?"*, the owner chose to **wait** (OWNER RULING, live via
`AskUserQuestion` in the `fkit lead` session, relayed by `fkit-lead`; ⛔ not producer precedent): *"#1, and add some
task to the backglog about re-checking it. If this decision about removing or leaving the possibly unused code is the
only thing that keeps 0310 from being closed, then close it…"*. Nothing had been built, so the task was cancelled.

**What was learned:** one sample is not enough to delete a verification path that real paying players depend on — a
wrong drop **rejects real purchases** (the grant does not happen until the change is reverted). The verifier is also
**shared with player login** (`PlayerSignature.ts` reuses `verifyHmacEnvelope`, ADR-116), which logs no construction
label at all.

**Where the work lives now:** `0379` (Backlog board, owner `fkit-lead`) — read-only sample collection before every
profile redeploy, then the keep-or-drop question at **≥ 5 purchases, all `decoded_json`, incl. ≥ 1 `(reconcile)`**, or
at **~2026-11-01** regardless (both triggers owner-ruled 2026-10-04). `0310`'s code scope is carried there as Phase C,
with the player-login caveat added. See [[tasks/hmac-construction-log-label]].

**If revisited:** do not restart `0310`; work from `0379`. 🚨 A `base64_payload` line ever appearing means Yandex uses
both (or the other on some path) — stop and ask; dropping either would then reject real purchases.

## Citizenship Card — Missing-Session Surface, "Couldn't Load Your Progress, Tap to Restart" (task 0278)

**Sprint:** Backlog
**Status:** ⛔ Cancelled 2026-10-06 (agent-closed — not owner-verified) — superseded by `0397`

**Why cancelled:** `0278` was filed 2026-09-16 as the consequence of `0273`'s ruling D3 (no on-demand login retry):
a player logged into Yandex whose boot login to the profile server failed saw the logged-in **0 XP** card with no
button and no retry — nothing to do for the whole page load. A second path into the same state was the late-SDK
recovery, which can authorize a boot after the profile session start already skipped. Task `0397` (the session status
line) planned **the same state** with its own *couldn't load profile* message and **Restart game** button. Asked whether
to fold `0278` in or keep both, the owner ruled (live via `AskUserQuestion` in the `fkit lead` session, relayed by
`fkit-lead`; ⛔ not producer precedent), verbatim: *"Fold into 0397 (Recommended)"*. Nothing had been built.

**What changed on the way:** `0278` said to **reuse `0273`'s login restart path**. The fold-in ruling chose the
architect's advice instead — a **separate** restart helper with its own `Citizenship:Status:Restart` event, so the button
does not pollute the `Profile:Login:Restart:*` funnel. `0397` also took on the late-SDK recovery path (the card now
re-reads when Yandex authorizes late). ⚠️ `0278`'s file pointer (`FlashistFacade.ts` "around lines 736-741") was stale
by then.

**Where the work lives now:** `0397`, built and committed, **not deployed** (live check `0400`). 📌 *2026-10-08 lint: deployed since — game `0.0.157`, 2026-10-08 (✔️ `036a5c8` is an ancestor of tag `0.0.157`; `0396` worklog).* See
[[tasks/session-verified-status-line]].

**If revisited:** do not restart `0278`; `0397` covers both paths. Its verification step 5 (a client test driving the
late-SDK path) became a `0397` verification step.

## Matches — Mark a Server-Confirmed Approved Name (task 0323)

**Sprint:** Sprint 7 (rank 8)
**Status:** ⛔ Cancelled 2026-10-07 (agent-closed — not owner-verified)

**What it was:** brief B3 of the `0317` investigation ([[tasks/approved-name-in-matches-investigation]]) — a mark in
matches showing that a citizen's approved name was swapped in **by the server**, so players could tell a real citizen
from someone who merely typed the same name. Filed 2026-09-27 on the owner's D5 (*"Not now, but create a brief for this
task and add it to the end of the end of the next sprint."*). It hard-depended on `0322` and on the join token `0332`.

**Why cancelled:** at `0323`'s plan gate the owner wrote, verbatim: *"No need for special mark of "this is really that
account", users don't care about this feature, it's only important for us (developers/admins of the game)"*. Then, asked
*"What should happen to 0323?"* (live `AskUserQuestion` in the `fkit lead` session, relayed by `fkit-lead`), the owner
chose **"Cancel 0323 (Recommended)"** — reason recorded: players don't care; only admins need to know who is really who,
and `0332`'s start-time counter (`geoconflict.server.match.identity`) covers that. Nothing was built.

**What changed on the way:** the same morning, `0332`'s Q5 ruling (*"Keep for unconfirmed"*) kept approved names for
**unverified** players too, so the mark could no longer lean on the name swap — it would have needed its own `verified`
check through the funnel, frozen at `start()` ([[decisions/adr-124-join-token]] Decision 5 note). Those notes are
overtaken and kept visible in ADR-124 and ADR-115.

**Consequences recorded in the ADRs:** ADR-115's second re-raise trigger (*"the approved name, or a mark derived from it,
is presented to players as confirmed identity"*) has **no filed candidate** again ([[decisions/adr-115-approved-name-in-matches]]);
the start-time counter is now the **only planned reader of `verified`** (ADR-124). ADR-115 residual 1 (a forged id shows
a citizen's approved name) stays open by owner ruling Q5.

**If revisited:** the owner said a **per-player admin view** can be filed later. ⚠️ Open point, undecided (carried in
ADR-115): whether such an admin view counts as *"presented to players"* under that re-raise trigger — ask the owner when
it is filed; do not settle it in a review. Any future reader of `verified` must check it through the funnel and apply
ADR-124 Decision 6 (missing `verified` = unverified).

## Error Window — "Copy" Button Copies Through `FlashistFacade.copyText` (task 0414)

**Sprint:** Sprint 7 (rank 59 — kept as a closed row, never renumbered)
**Status:** ⛔ Cancelled 2026-10-08 (agent-closed — not owner-verified) — **merged into `0413`**, not dropped

**What it was:** filed 2026-10-08 the same hour as `0413` (the join-private-lobby modal's paste button, which cannot read
the clipboard inside the Yandex iframe — found during `0398`'s live checks on `0.0.157`). While looking at that bug,
`fkit-lead` found the error window's "copy" button (built in `src/client/ClientGameRunner.ts`) still calling
`navigator.clipboard.writeText` directly, not the `FlashistFacade.copyText()` path `0380` built (Yandex SDK clipboard
first, called inside the click before any `await`, browser clipboard as fallback;
[[tasks/yandex-invite-copies-code]]). ⚠️ Never proven to fail today — nobody had pressed it inside Yandex. The owner
asked for *"a task"*; the producer split it in two under the smallest-shippable-unit rule, noting *"if the owner wants
them as one task, fold this one into `0413`"*.

**Why cancelled:** the owner, asked *"keep 0413/0414 split or merge them?"*, answered verbatim *"1. Merge."* `0413` now
carries this whole scope as its **Part B** (context, build, tests, live check); `0413` keeps rank 58 and its own open
point (hide vs keep the paste button, and the hint text). Nothing was built here. ID `0414` stays used.

**If revisited:** read `0413`'s Part B, not this brief. The inherited unknown is unchanged: `0380`'s own live check
(`0381`) has not shown whether the SDK clipboard or the fallback actually copies inside the Yandex iframe.

> 📌 *2026-10-08 sync: Part B is built.* `0413` closed 2026-10-08 `(agent-closed — not owner-verified)` — the error
> window's copy now goes through `FlashistFacade.copyText`; committed in `a555111`, not deployed. Proven locally only on
> the browser fallback; by owner ruling on `0420` the error-window copy is **"not checked live"**. See
> [[tasks/join-modal-paste-hint]].
> 📌 *2026-10-09 sync: **deployed since** — `a555111` is in deploy tags `0.0.158`–`0.0.161`; `0420`'s worklog records these builds as shipped in game `0.0.160` (2026-10-08 evening).* *`0420` item 7 (B), this scope, stays **not checked live** (2026-10-09).*

## Live Check — The Shorter Citizenship Popup on a Real Phone (task 0422)

**Cancelled 2026-10-09** `(agent-closed — not owner-verified)`, by `/fkit-task-cancelled` — *"Merged into 0420 by owner
ruling 2026-10-09 ('Fold into 0420')"*. Filed the same day by a spawned `fkit-producer` at `0421`'s close, under the
owner's build/verify-split rule (2026-09-29), at Sprint 8 append rank 19.

**What it would have checked:** owner-run, ru, real phone, portrait, inside Yandex Games, game `0.0.161` — (a)
non-citizen: Buy visible without scrolling, text as `0421` approved; (b) earned account: no "Получите бесплатно" line,
the paid-Buy button shown (⛔ never tapped); (c) paid account: neither. No size target (owner ruling 2026-10-08), so
"Buy not visible" would be a question for the owner, not a fail.

**Why cancelled:** the owner chose one checklist, one sitting — `0420` already checks the same popup with the same
accounts. The checks became **`0420` item 8**. Nothing was built here; ID `0422` stays used; its Sprint 8 row keeps
rank 19.

**If revisited:** read `0420` item 8 and [[tasks/explainer-popup-shorter-text]]. ⚠️ Part (b) is **blocked** live —
no earned-citizen test account exists since the 2026-10-08 id incident (`0424`); `0425` would provide one.

## Client Archive Read Behind `archiveEnabled()` (task 0292)

**Cancelled 2026-10-14** `(agent-closed — not owner-verified)`, by `/fkit-task-cancelled` — *"Absorbed by 0454 — the
client archive read is now behind `archiveEnabled()` (no request while false); owner ruling 2026-10-14"*. Filed
2026-09-22 on the Backlog board.

**What it would have done:** put the client archive read (`checkArchivedGame()` in `src/client/JoinPrivateLobbyModal.ts`)
behind the existing `archiveEnabled()` switch — the leg [[decisions/adr-104-archiving-disabled]] did not reach.

**Why cancelled:** owner ruling 2026-10-14, *"Cancel when 0454 closes (Recommended)"*, conditional on `0454` really
gating the read. The closing producer re-checked the condition against the code: the join flow returns before
`checkArchivedGame()` (the only call site) while the flag is false; the flag is a hard `false`; no second flag.

**What was learned:** its premise — *"benign, the 404 is handled as not-found"* — was wrong for production, which
answered 200 HTML, so players saw the generic error. Corrected on its brief and in the vault.

**If revisited:** nothing is left while archiving is off; `0030` owns the repoint when archiving returns. See
[[tasks/private-lobby-wrong-code-not-found]].

## Смена гражданства при активном подключении (0554)

**Cancelled (agent-closed — not owner-verified), 2026-12-24.** После [[tasks/make-citizenship-and-private-lobbies-permanent]] (0549) Марк поручил отдельно исследовать право на старт приватного матча при смене статуса между созданием и стартом. 24.12.2026 Марк через Lead отменил исследование 0554 без реализации. Действующая политика сохранена. Проверки выпуска остаются в [[tasks/verify-combined-release-and-retire-yandex-flags]] (0555).

## Consequences

- Future retries should start from the narrower follow-up guidance recorded under each cancelled item, not from the original cancelled scope
- This page is the canonical place to resolve "was this tried already?" questions during planning
- The current Sprint 4 profile-store path is authenticated-only until backend profile crediting ships; no profile XP is earned before T6
- The hash-based 152-ФЗ avoidance task is cancelled; current compliance status is tracked in [[decisions/personal-data-152fz-compliance]]

## Related

- [[tasks/make-citizenship-and-private-lobbies-permanent]]
- [[tasks/verify-combined-release-and-retire-yandex-flags]]
- [[decisions/product-strategy]] — overall strategic context
- [[decisions/sprint-3]] — sprint where feedback-match-ids and HF-11e were active
- [[decisions/sprint-4]] — sprint covering the cancelled tutorial pause-window follow-up and current authenticated-only profile-store path
- [[decisions/hvn-balance-pr70-no-ship]] — no-ship review for the cancelled HvN balance attempt
- [[decisions/hotfix-post-sprint2]] — sprint where HF-5 was attempted
- [[decisions/stale-build-zombie-tabs]] — HF-11e context
- [[tasks/build-number-tracking]] — HF-7 build segmentation history and current native-build-field implementation
- [[features/tutorial]] — tutorial follow-up work and the narrower fixes that shipped instead
- [[tasks/compact-map-click-interaction]] — investigation whose proposed runtime fallback was rejected by live testing
- [[tasks/disable-compact-public-maps]] — public-rotation mitigation chosen after the runtime compact-map fallback was rejected
- [[tasks/player-profile-store-investigation]] — profile-store architecture and identity-trust findings
- [[tasks/profile-schema-contract]] — completed T1 schema contract preserved after T2 cancellation
- [[decisions/personal-data-152fz-compliance]] — current status of the invalidated hash decision and deferred compliance track
- [[systems/player-profile-store]] — profile backend affected by the cancelled hash task
- [[decisions/adr-105-compact-maps-out-of-rotation]] — the decision that records why the compact-map runtime workaround was cancelled
- [[decisions/sprint-backlog]] — where `0064`, the surviving deploy-time config guard, sits, alongside the `0062`/`0063` findings that motivated it
- [[decisions/incident-2026-08-22-public-lobbies-outage]] — the config-drift sweep that surfaced `0062` and `0063`
- [[tasks/hmac-construction-log-label]] — task `0309`, whose first label read (`decoded_json`, n = 1) led to `0310`'s cancellation in favour of `0379`
- [[tasks/paid-citizenship-test-buy]] — task `0297`, whose §1 follow-up `0310` was cancelled for `0379`
- [[tasks/session-verified-status-line]] — task `0397`, which `0278` was folded into and cancelled for (2026-10-06)
- [[tasks/profile-identity-s4-client-login-session]] — task `0273`, whose ruling D3 created the gap `0278` was filed for
- [[tasks/join-token-identity-vouch]] — task `0332`, whose counters met the admin need `0323` was cancelled for (2026-10-07)
- [[decisions/adr-124-join-token]] — ADR-124: after `0323`'s cancellation the start-time counter is the only planned reader of `verified`
- [[decisions/adr-115-approved-name-in-matches]] — its second re-raise trigger has no filed candidate again after `0323`'s cancellation
- [[tasks/approved-name-in-matches-investigation]] — task `0317`, whose brief B3 became `0323`
- [[decisions/adr-122-stale-login-gate-owner-judgment]] — annotates its `0332`/`0323` mentions with `0323`'s cancellation (2026-10-07)
- [[decisions/adr-123-login-numbers-monitored-not-gate]] — annotates its `0332`/`0323` mentions with `0323`'s cancellation (2026-10-07)
- [[decisions/sprint-7]] — the board where `0323` (rank 8) was cancelled 2026-10-07
- [[tasks/approved-name-in-multiplayer-matches]] — task `0322`, the name swap `0323`'s mark would have marked
- [[tasks/verified-login-enforce]] — task `0340`, whose listed `verified` readers included `0323` until its cancellation
- [[tasks/yandex-invite-copies-code]] — task `0380`, the `copyText` path that `0414` (cancelled 2026-10-08, merged into `0413`) would have reused
- [[tasks/paid-citizen-ad-free-live]] — task `0398`, during whose live checks the paste bug behind `0413`/`0414` was found
- [[tasks/join-modal-paste-hint]] — task `0413`, which built `0414`'s scope as Part B (closed 2026-10-08)
- [[tasks/explainer-popup-shorter-text]] — task `0421`, whose live check `0422` was cancelled into `0420` item 8 (2026-10-09)
- [[decisions/sprint-8]] — the board where `0422` (rank 19) was filed and cancelled 2026-10-09
- [[tasks/sprint-7-fixes-live-checklist]] — task `0420`, which absorbed `0422` as item 8
- [[tasks/private-lobby-wrong-code-not-found]] — task `0454`, which absorbed `0292`
- [[decisions/adr-104-archiving-disabled]] — the switch `0292` would have extended
- [[tasks/disable-humans-vs-nations-public]] — task `0515`: HvN out of the public rotation, the later answer to the cancelled `0119`
