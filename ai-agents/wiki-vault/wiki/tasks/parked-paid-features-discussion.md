# Discussion: Eight Parked Paid-Citizenship Features — Rulings and One Talk per Item (task 0343)

**Source**: `ai-agents/tasks/done/0343-discussion-parked-features-tied-to-paid-citizenship/brief.md` (its `worklog.md`, batches 1–2, read as the record of the rulings)
**Status**: done (agent-closed — not owner-verified)
**Sprint/Tag**: Sprint 9, rank 7 (moved in from Sprint 8 on *"Move the task 0343 to the next sprint"*) / task `0343` / owner `fkit-producer`

> ✅ Closed 2026-10-24 on the owner ruling **"Close once tasks filed (Recommended)"** — *"Close after the per-item tasks
> are filed and the first item is picked; map packs and replays recorded as parked."* A talk, not a build: no code.

## Goal

One discussion agenda for eight paid ideas carried from the old sprint plans (items A–H): paid map packs, nickname
styling, map voting, premium replays, custom uploaded flags and patterns, leaderboard rewards, a coin economy with
rewarded ads, and clans. Answer the cross-cutting questions, then give each item an outcome.

## Key Changes

**Cross-cutting rulings** (owner, 2026-10-24) — recorded as a standing decision on
[[decisions/paid-items-purchase-rules]]:
- **Q1** — each item is discussed separately; most become *"a paid option for everybody"*.
- **Q2** — any purchase gives **full paid citizenship**, and each item costs **more than paid citizenship alone**.
- **Q3** — prices asked per item, in its own round.
- **Q4** — **"No, same as today (Recommended)"**: no new verification gate.
- **Q5 / talk order** — **"Nickname styles (Recommended)"**: then voting, clans, coins, own flags, badges; blocked
  items last.
- **"A talk per item (Recommended)"** and **"All six on Sprint 9 (Recommended)"**.

**Item outcomes:**

| Item | Outcome | Where it went |
|---|---|---|
| A — Paid campaign map packs | **Park** | on hold since 2026-10-03; back when the owner lifts it (`0027`) |
| B — Nickname styling | File → talk `0477` | [[tasks/nickname-styling-talk]] — ended **File** |
| C — Map voting | File → talk `0478` | moved to the Backlog board **on hold** 2026-10-24 (*"thinking about cancelling it completely, but I am not ready to make this decision right now"*) — not cancelled |
| D — Premium replays | **Park** | on hold since 2026-10-03; back when the owner lifts it (`0030`) |
| E — Custom uploaded flags and patterns | File → talk `0481` | moved to the Backlog board, **waits on `0010`/`0011`** (*"Paid flags live & selling"*); **2026-12-19 MSK:** the existing gate now explicitly includes `0529` for properly enabled pattern IAP. Live flags sales remain required. |
| F — Leaderboard rewards | File → talk `0482` | [[tasks/leaderboard-badges-talk]] — ended **Park** |
| G — Coin economy + rewarded ads | File → talk `0480` | moved to the Backlog board **on hold** (*"Park it indefinitely in backlog"*); the rewarded ad was split out as build `0488` ([[tasks/rewarded-video-double-match-xp]]) |
| H — Clans | File → talk `0479` | [[tasks/clans-talk]] — ended **Park** |

## Outcome

- "File" was owner-rescoped to mean **one discussion task per item**; real build briefs come out of each talk.
- Settled facts re-checked at close: verified logins live (`0395`); 95.3 % of match starts by players **with a Yandex
  id** were verified, 2026-10-08 → 10 (`0405`) — guests (58.2 % of all match starts) are outside that share; the game
  draws with Canvas 2D, not Pixi; `0323` (server-confirmed name mark) is cancelled, not "on Sprint 7".
- The old *"premium tier"* idea: answered later on 2026-10-24 — **dropped** unless something important is found in it;
  paid citizenship keeps something extra, other features go to all citizens (recorded in `0480`'s worklog).

## Related

- [[decisions/paid-items-purchase-rules]] — the standing rulings from this agenda
- [[tasks/nickname-styling-talk]] — item B
- [[tasks/clans-talk]] — item H
- [[tasks/leaderboard-badges-talk]] — item F
- [[tasks/rewarded-video-double-match-xp]] — split out of item G
- [[decisions/product-strategy]] — the plan index the items came from
- [[decisions/sprint-9]] — the board (rank 7)
- [[decisions/sprint-8]] — where the agenda sat before
- [[decisions/sprint-backlog]] — where the talks `0478`, `0480`, `0481` ended up
- [[tasks/leaderboard-core-system-definition]] — task `0234`, the core leaderboard item F waits on; findings FINAL 2026-10-28, nothing built
- [[tasks/territory-patterns-yandex-iap]]
