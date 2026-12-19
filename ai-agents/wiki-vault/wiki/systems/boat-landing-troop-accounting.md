# Troop accounting after a boat landing

**Layer**: core
**Key files**: `src/core/execution/TransportShipExecution.ts` (`this.attacker.conquer(this.dst)`), `src/core/execution/AttackExecution.ts` (`private retreat(malusPercent = 0)`), `src/core/game/PlayerImpl.ts` (`this.removeTroops(-1 * troops)`)

## Summary
A successful hostile landing can cost more troops than the player sent. In the local runs for `0526`, the attack ran out of reachable land. The remaining troops disappeared and the game charged the free reserve again for combat losses. This happened even when the defender survived on a separate island.

## Architecture
1. Launch deducts the commitment `K` from the free reserve. The ship carries it to shore. Landing takes the first tile and transfers the cargo to an attack with `removeTroops=false`. The inactive ship's last update still shows the cargo. Counting both would double the force.
2. Combat spends `C`, leaving `K − C` in the attack. When the frontier empties, the attack refreshes its targets and immediately retreats with zero penalty.
3. For this attack the retreat code subtracts the starting commitment from the remainder. The result is `−C`. Adding a negative amount removes troops from the free reserve, limited to what is available. Deleting the attack leaves no survivors allocated. With enough reserve and no growth or competing actions, the final reserve is `initial − K − floor(C)`.

The report's controlled runs started with 100,000 raw troops and no growth. The client formatter displays 50,000 as `5.00K`.

| Defender land | Sent | Extra reserve debit | Final reserve | Outcome |
|---|---:|---:|---:|---|
| One 256-tile island | 50,000 | 5,790 | 44,210 | Defender eliminated on tick 182 |
| Same island | 20,000 | 5,790 | 74,210 | Same combat cost and finish tick |
| 64 reachable tiles and 256 across water | 50,000 | 2,338 | 47,662 | Attack ended on tick 177 with the defender alive |

Connecting the two land masses while keeping 320 defending tiles let the attack continue to elimination. The two disconnected islands explain why that attack stopped. The extra debit also occurred on connected land.

## Gotchas / Known Issues
- The attack disappears from the view updates without a message explaining the loss. The single-island case reported gold and the disconnected case emitted no completion message. The report traced updates and ran the formatter. Browser presentation and player understanding remain unverified.
- Evidence comes from 20 local simulations across two processes at `4d61ded9` using synthetic maps. The report did not verify live behavior, balance, explicit cancellations or attack merges. The optional npm tests were skipped because their pretest writes a tracked file.
- Preserving survivors was the research recommendation. Return timing, destination, capacity, abuse prevention and the effect on repeated invasions remain open. No gameplay or UI change was approved. The owner returned `0526` to Backlog on 2026-12-18.

Source — `ai-agents/knowledge-base/reports/2026-12-10-0526-boat-landing-troop-accounting.md`, sections `Source trace`, `Numeric ledgers`, `What players can see`, `Exactly three alternatives` and `Reproduction commands, checks and failures`.

## Related
- [[systems/execution-pipeline]]
- [[decisions/sprint-10]]
- [[decisions/sprint-backlog]]
