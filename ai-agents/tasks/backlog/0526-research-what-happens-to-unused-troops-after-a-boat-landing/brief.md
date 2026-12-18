# Research what happens to unused troops after a boat landing

## ID
0526

## Sprint
Backlog

## Priority
Unscheduled

## Status
🔲 Backlog

## Owner
fkit-architect

## Context
The owner reports that unused troops appear to disappear after a transport ship landing in Geoconflict. Two cases are reported: (1) the attacker sends more troops than the landing needs; (2) the attack exhausts the reachable territory, but the defender still owns territory across a river, sea, or other water gap. Both are reports to verify, not established behavior. The owner wants to understand the gameplay and balance consequences before deciding whether to change anything. Approval: 2026-12-05 MSK, live fkit-lead Hermes clarify, relayed to fkit-producer: “Approve — add to Sprint 10; no existing checks wait on it”.

## What to build
Research only. Independently verify the two reported cases and document the current in-game troop accounting: what was committed, what was spent in combat, what happens to any remainder when the attack ends, and what the player can see. Compare keeping current behavior, making troop losses clearer to players without changing accounting, and preserving unused troops. For each option assess likely effects on attack costs, island and coastal defense, and overall game balance. Separate observed evidence from hypotheses and identify remaining uncertainties. Deliver one findings report and recommendation to the owner for review before any decision to implement a gameplay or UI change. This brief authorizes no implementation.

## Verification steps
The findings report records separate evidence for each reported case, with a reproducible setup or trace, a troop ledger that accounts for the starting commitment and end state, and an explicit result for each case (including any limit on verification). It compares all three options on attack costs, island and coastal defense, and game balance, distinguishes evidence from hypotheses, and gives the owner a recommendation. No gameplay, UI, or source changes are part of acceptance.

## Notes
No dependency on the Sprint 9 deploy; none of the four Sprint 10 carryover checks waits on this research. Filing does not start research.
- **Depends on:** nothing
- **Blocks:** nothing

~~⚠️ Priority 5 is append rank, NOT a merit ranking — flagged for owner confirmation.~~

~~**On merit this belongs directly below 0523**~~, because the four approved carryover checks retain their order and this independent research does not gate any of them. OWNER RULING, 2026-12-05 MSK, live fkit-lead Hermes clarify, relayed to fkit-producer: “Approve — add to Sprint 10; no existing checks wait on it”. Filing only; Sprint 10 remains planned, not started.

2026-12-18 — OWNER RULING, live Codex chat, relayed verbatim: «Перенеси 0526 в Backlog, измени её статус на Open». This supersedes the 2026-12-05 Sprint 10 placement and rank. The canonical status for “Open” here is `🔲 Backlog`. The [research report](../../../knowledge-base/reports/2026-12-10-0526-boat-landing-troop-accounting.md) and [review](review.md) remain on file.
