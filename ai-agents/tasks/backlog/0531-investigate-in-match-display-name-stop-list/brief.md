# Russian stop words for other players’ in-match displayed names and moderator warnings

## ID
0531

## Sprint
Sprint 11

## Priority
17

> ⚠️ Priority 17 is append rank, NOT a merit ranking — flagged for owner confirmation.
> **On merit this belongs directly below `0527`**, because Mark requested the filter investigation now and planning can proceed alongside daily monitoring while the release checks wait.

## Status
🔄 In progress

## Owner
fkit-architect

## Context

**24.12.2026 MSK.** Implementation of 0531 started at Mark’s direct request via Lead «Можешь подготовить список стоп-слов для русского языка и добавить его в игру?» fkit-coder is implementing the change. Mark delegated word selection to the team. We will show him the resulting list and matching rules for review. Individual entries need no prior approval.

**Owner request, 2026-12-19 MSK, given live and relayed by the lead:** «ограничили имена которые видят другие пользователи во время матчей. Мы не будем ограничивать имена, которые пользователи пытаются себе вставить, изменить свой ник, но если имя в стоп слове, в стоп списке, то оно не будет отображаться другим пользователям. Возможно будет какая-то замена отображаться, я пока не знаю.» The owner asked to find and understand the existing functionality first, then determine whether it can be reused.

The goal is a project-maintained stop list for names as seen by other human players during matches. A stop-list match must not reject a player's name input, prevent joining, block a nickname change or save, change the player's own displayed name, or modify the stored profile name. Existing independent validation and human moderation rules remain in force.

**Starting evidence, checked in the working tree on 2026-12-19 MSK:**

- `src/core/GameRunner.ts:56–64` constructs human players with `sanitize(p.username)` for the local player and `fixProfaneUsername(sanitize(p.username))` for others.
- `src/core/validations/profanity.ts` shares an `obscenity` matcher using the English dataset and normalization transformers. `src/core/validations/username.ts:32–37` uses the matcher and selects a stand-in from the existing replacement names by hash.
- [0322](../../done/0322-game-server-shows-a-citizens-approved-name-in-multiplayer-matches/brief.md) introduced approved-name substitution and the shared moderator warning. `src/profile-server/NameChangeRepository.ts:812–853` checks the same matcher for that warning. The digest and review command also call it. [ADR-115](../../../knowledge-base/decisions/adr-115-approved-name-in-matches-runs-at-adr-103-trust-level.md) records the owner's decision to retain the filter and warn the moderator.
- `src/core/validations/usernameRules.ts:16–20` explicitly keeps profanity out of name-input and name-change validation. The existing filter's English-only coverage was an accepted limitation.
- [0365](../0365-block-invisible-character-names-and-warn-the-moderator-about-look-alike-names/brief.md) covers refusal of invisible-character names and look-alike warnings. [0364](../0364-names-lose-hyphens-and-apostrophes-in-matches/brief.md) concerns allowed characters and sanitization. [0485](../0485-investigate-nickname-styles-one-shared-name-drawing-path-and-a-reusable-readability-approval-solution/brief.md) concerns drawing nickname styles. These are related context. No existing task found covers a configurable stop list for other players' in-match displayed names. Check for interaction with any changes to these paths during the investigation.

## Original investigation — what to build

The original request covered investigation only. Deliver one findings report with source references and a recommendation for the smallest practical reuse or extension of the current filter.

1. Trace the current name flow from typed/join names and approved profile names through the match roster, sanitization, the matcher and its existing stand-in selection. Establish where the filter applies today and where the original name can still surface.
2. Map the relevant in-match display surfaces (map labels, leaderboard, player panels, diplomacy, chat/events and match-end screens where applicable). Include reconnect, spectator or other match-view paths where they exist. Identify any direct reads of the original roster name that bypass the filter. For each surface, determine whether the current mechanism can provide a consistent result for other players while preserving self-view.
3. Assess whether the shared matcher can incorporate a project-maintained stop list, with the minimum necessary extension if it cannot. Compare feasible list locations and how maintainers would update the list and keep match and moderator behavior consistent. Examine exact-name, whole-word and substring matching, Cyrillic and mixed-script names, case, separators, look-alike characters, repeated characters and other existing normalization. Identify false positives and realistic bypass risks. Recommend matching semantics for owner review.
4. Trace how the same stop-list verdict could be reflected in existing moderator warnings (individual notification, digest and review command), consistent with 0322 and ADR-115. Explain how display filtering stays separate from validation and saving, for both regular and approved names, and how it avoids changing the stored profile name.
5. Assess the current stand-in mechanism as a potential replacement and record any limitations. Recommend the minimal implementation scope, with remaining questions and evidence of feasibility. Leave the replacement UX, list contents, and exact matching semantics open for the owner's decision after the findings.

## Original investigation — verification steps

- A findings report identifies the concrete code paths and current behavior for self-view versus other players, typed versus approved names, matching versus ordinary names, and each relevant in-match surface. Each path has a source reference, a verdict, and any verification limits. Use existing local tests or read-only traces where useful.
- The report identifies which filtering, replacement and moderator mechanisms can be reused, what is missing, and any bypass or false-positive risks; it recommends where the stop list would be maintained and how the same verdict would reach the relevant consumers.
- The report gives a proposed minimal follow-up scope and a checkable verification approach for consistent display filtering, including cases demonstrating that a stop-list match leaves name input, self-view, nickname change/save and stored profile identity unaffected by the list. It distinguishes current evidence from proposed behavior and explicitly lists the product decisions still due from the owner.
- Findings and recommendation are delivered to the owner for review before any implementation. No source changes, live-service/network checks, or implementation deliverables are required by this investigation.

## Implementation — Russian stop words

The investigation established that the shared matcher uses the English dataset. The match sanitizes the local player's name and applies the filter to other players' sanitized names. A match selects an existing replacement by hash. The profile server uses the same matcher to warn the moderator.

1. Prepare a project-maintained Russian stop list. Show Mark the implemented list and matching rules for review with examples of ordinary names that must pass. Document how the filter handles word boundaries, inflections, case, separators and mixed scripts.
2. Extend the shared matcher in `src/core/validations/profanity.ts` with the Russian list. Preserve English matches and existing normalization. Keep the matcher usable by the profile server without client or game-state imports.
3. Reuse the existing replacement in `fixProfaneUsername` for other players' names during a match. Keep the existing warning in the individual notification, digest and review command. Preserve the moderator's decision and the original requested name.

Preserve existing permission checks, independent validation and moderation rules. Scope excludes new interfaces, lobby changes, deployment and release.

## Implementation — acceptance criteria

- Local checks cover Russian matches and ordinary names, including false positives and attempted bypasses from the investigation. English positive and negative cases retain their results.
- For typed and approved names, other players see the existing deterministic replacement on a match and the usual name otherwise. Check the in-match surfaces identified in the investigation, including reconnect where applicable.
- The player sees their own normally sanitized name. A list match alone never prevents entry, joining, changing or saving a nickname. The stored profile name stays intact.
- For the same name, the shared verdict drives the in-match replacement and all three existing moderator warnings. Verify Russian and English matches and clean names. A warning alone never rejects or changes a name.

## Notes

- **Depends on:** nothing
- **Blocks:** nothing
- 0322, 0365, 0364 and 0485 are related context. No sprint wait is introduced.
- 2026-12-19 MSK — Filed as an unscheduled research task on the Backlog board per the owner's live request. Implementation requires separate authorization.
- 24.12.2026 MSK — Mark via Lead «Давай займёмся задачей 0531 - скажи мне какие там сейчас стоп-слова и как работает логика, переведи задачу в текущий спринт». Moved from Backlog to [Sprint 11](../../../sprints/sprint-11.md) P17. At that point the task was 🔲 Backlog pending plan approval. The investigation was separate from the combined release and blocked nothing.
- 24.12.2026 MSK — fkit-coder started implementation at Mark’s direct request via Lead. Sprint 11 P17, 🔄 In progress.
