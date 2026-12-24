# Pre-S4 Player Infrastructure

**Layer**: client | server | shared
**Key files**: `src/client/Main.ts`, `src/client/UsernameInput.ts`, `src/core/Schemas.ts`, `src/core/Util.ts`, `src/server/Worker.ts`, `src/server/jwt.ts`, `src/server/Privilege.ts`, `src/server/PrivilegeRefresher.ts`, `src/core/GameRunner.ts`, `src/core/validations/profanity.ts`

## Summary

Before the Sprint 4 profile work, Geoconflict had no server-side per-player persistence. Player identity and customization were browser-local, then reasserted once per match through `ClientJoinMessage`; the server kept them only in memory for that match.

Source: `ai-agents/knowledge-base/pre-s4-player-infra-audit-2026-06-24.md`

## Architecture

- **Identity**: the legacy guest path uses a client-generated persistent-ID cookie; a bare persistent ID needs no network validation. The inherited Discord/email/JWT UI is hidden in Yandex and no legacy auth service was found in the inspected tree. Historical 2026-08-24 production probes returned HTML SPA for legacy auth/JWKS (0063); current legacy JWT usage and successful calls are UNKNOWN. The independent Yandex Profile session validates signed SDK data and vouches for the internal identity (historical 0405 live evidence).
- **Yandex player data**: before Sprint 4, the Yandex SDK supplied names and analytics context only. T3 added client-asserted `yandexPlayerId` to join. ADR-124 subsequently added independent profile-session vouch; the claimed ID alone remains untrusted.
- **Nicknames**: names live in `localStorage["username"]`, optionally seeded from the Yandex SDK. Strict validation is client-side; deterministic server/client sanitization happens in `PlayerImpl`.
- **Cosmetics**: the inherited picker, server check and territory renderer remain in code. Legacy purchase flow is unsuitable for Yandex; the conditional JWT entitlement path is reachable, with successful production legacy entitlements unverified. At 0009 findings, Worker re-resolved multiplayer refs without a link to verified durable ownership. 0530 locally adds trusted Profile pattern admission through GameServer; non-pattern handling retains the legacy path.
- **Flags**: country/custom flags are intentionally suppressed for Yandex policy/copyright reasons; `/flags/*.svg` 404s are a suppression mechanism, not a path bug.
- **Clans**: clan tags are parsed from usernames and affect team assignment only; there is no persistent guild system. See [[systems/clans]].
- **Monetization**: the inherited **Stripe** and **Fuse** paths are dead. The live monetization anchor is the Yandex SDK path through `FlashistFacade`, which Sprint 4 payments work extends. (Stripe/Fuse status is unchanged and carries its original June-2026 audit provenance — the 2026-08-09 flares correction below did **not** re-verify either of them, and its verdict does not transfer to them.)
- **Flares — conditional legacy entitlement path.** The 2026-08-09 code correction established that the checker consumes flares; the 2026-12-19 findings refine the destination and trust claims.
  - `src/server/Worker.ts` — search for `flares = result.player.flares`; only the legacy-JWT claims branch calls `getUserMe`; bare persistent IDs supply no flares. The protocol and schema are inherited from OpenFront (`src/core/ApiSchemas.ts`, `UserMeResponseSchema`). Historical 2026-08-29/09-22 production config classified issuer and API base OWN INFRA; current effective configuration, calls, traffic/egress, ultimate recipients and geography UNKNOWN.
  - `src/server/Privilege.ts` — at 0009 findings, `PrivilegeChecker.isAllowed(flares, refs)` gated cosmetics using flares, before GameServer’s async Profile resolve, which returned no item ownership. See [[tasks/upstream-api-and-pattern-entitlements]]. In 0530 local code, legacy pattern flare/wildcard authorization is removed; Worker retains the untrusted selection and GameServer freezes allowed appearance using local policy/catalogue and the exact paid Profile decision. Non-pattern color/flag handling is preserved.
  - `src/client/GutterAds.ts` — legacy `pattern:` flare detection suppressed Fuse gutter ads before 0011. Yandex iframe disables the gutter loader; Yandex interstitial policy follows paid citizenship. Owner Q2 (2026-12-19 MSK via Lead): remove the old pattern-to-gutter linkage. Free patterns have no ad effect; paid items retain full paid citizenship and associated Yandex benefits. Removal delivered locally in 0011; public activation and production verification outstanding.
  - Owner Q1 approved three free designs (`stripes_v`, `stripes_h`, `checkerboard`) and three paid (`diagonal`, `mountain_ridge`, `circuit_board`), existing territory/border and team colors. Provenance supports all six, with attribution and license compliance required before release. See [[decisions/licensing-compliance]].
  - 0009 was archived (agent-closed — not owner-verified) after local findings acceptance, with no new production proof. Q3 approved 0530; local implementation is Done (agent-closed — not owner-verified), including verified internal identity + exact requested item authorization, OD-2 privacy and shared identity policy. All six candidates disabled at 0530/0008 closure. No production proof. 0008 is also locally Done (agent-closed — not owner-verified); 0011 is locally Done (agent-closed — not owner-verified); 0529 Backlog is eligible for local work, and 0532 Backlog P9 gates public free and paid pattern activation. 0011 restores the picker in both templates, three free rules enabled locally and three paid candidates disabled; verified owner view, default/free fallback and saved preference retained. See [[tasks/multiplayer-pattern-ownership]].

Sources: `ai-agents/knowledge-base/reports/2026-12-19-0009-upstream-api-and-pattern-entitlements-findings.md` — §2.1–2.2, §3.2–3.4 and §4; `ai-agents/tasks/done/0009-self-host-upstream-openfront-api-dependency/brief.md` — `Owner acceptance of findings`; `ai-agents/tasks/done/0011-re-enable-territory-patterns/brief.md` — `Owner rulings — 2026-12-19 MSK`, `2026-12-19 MSK — local completion`.

## Gotchas / Known Issues

- Anonymous identity is forgeable; `verifyClientToken()` accepts a bare UUID and `yandexPlayerId` is not signed on the join path.
- `persistentID` may be fragile in the Yandex iframe because third-party cookie handling can affect `SameSite=Strict; Secure` cookies.
- The server join schema is looser than the client username validator. T5/T6 profile writes should reuse the deterministic game-side sanitization boundary rather than invent a second name normalizer.
- The 2026-08-09 conditional acceptance of `FailOpenPrivilegeChecker` expired on paid citizenship. 0008 locally Done (agent-closed — not owner-verified): per-worker 15 s grace, 5 s retries, 3 s timeout; default appearance until valid catalogue (including grace), last-good retention and explicit warning/recovery logs. Catalogue availability and verified ownership are separate conditions; ordinary join and confirmed ownership preserved. See [[tasks/privilege-refresher-fail-closed-migration]] and ADR-102 dated amendment for implementation and verification limits. No production validation or activation. Profile crediting and payment endpoints must fail closed.
- **Name display investigation 0531 (2026-12-19 MSK, unranked Backlog):** `src/core/GameRunner.ts` uses `sanitize(p.username)` for self and `fixProfaneUsername(sanitize(p.username))` for others. `src/core/validations/profanity.ts` shares the English `obscenity` matcher with the moderator warning; `src/core/validations/username.ts` chooses an existing stand-in by hash. `usernameRules.ts` keeps profanity outside input/change validation. Investigate all in-match surfaces and reuse for a configurable stop list; the owner requires own-name entry, self-view, nickname change/save, stored name and ordinary join unaffected by the list. Replacement, list contents and matching semantics await owner decision. Existing independent moderation/validation still applies. Source: `ai-agents/tasks/backlog/0531-investigate-in-match-display-name-stop-list/brief.md` — `Starting evidence` and `What to build`. See [[decisions/adr-115-approved-name-in-matches]] and [[decisions/sprint-backlog]].

- [[tasks/investigate-in-match-display-name-stop-list]] — 0531 → Sprint 11 P17, Backlog до согласования плана (24.12.2026 МСК). Решение Марка через Lead, `ai-agents/tasks/backlog/0531-investigate-in-match-display-name-stop-list/brief.md` — `Moved from Backlog`.
- Re-enabling flags is a product/legal decision, not an asset-copy fix.

## Related

- [[tasks/investigate-in-match-display-name-stop-list]] — 0531 → Sprint 11 P17, Backlog до согласования плана (24.12.2026 МСК).

- [[tasks/multiplayer-pattern-ownership]] — local trusted pattern admission

- [[systems/player-profile-store]] — Sprint 4 backend profile store that adds persistence
- [[systems/clans]] — tag parsing and team assignment behavior
- [[decisions/sprint-4]] — citizenship/payment sprint that consumes this infrastructure
- [[tasks/player-profile-store-investigation]] — initial profile-store investigation
- [[tasks/yandex-identity-plumbing]] — T3 Yandex ID transport through match join
- [[tasks/profile-backend-db-api]] — T5 profile database and API
- [[tasks/profile-match-end-crediting]] — T6 use of the server-visible Yandex ID for earned-XP crediting
- [[decisions/personal-data-152fz-compliance]] — Russian personal-data compliance track
- [[decisions/adr-106-flags-suppressed]] — the cosmetics suppression decision covering flags
- [[decisions/adr-102-privilege-refresher-fails-open]] — the privilege checker that consumes `flares`, and the ad-revenue coupling this page records
- [[systems/architecture-overview]] — risk **R5**, which carries the same upstream-entitlement dependency and the same unverified-liveness caveat
- [[decisions/sprint-backlog]] — original 0009 placement and flags backlog
- [[decisions/sprint-11]]
- [[decisions/adr-129-preserve-confirmed-entitlements-and-degrade-paid-goods-safely]] — ADR-129, standing policy for confirmed entitlements and safe paid-goods fallback.
- [[tasks/territory-patterns]]
