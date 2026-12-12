# Task 0519 — Owner-run live verification worklog

## 2026-12-12 — Reported outcomes against v4

Evidence comes from the live fkit-lead session relay. The owner was the sole live operator. Agents had no authorization for live reads or operations, and none were performed.

### Authorization and release attribution

- The owner approved the exact v4 with partial plan review on 2026-12-07 in live fkit-lead Hermes clarify. The independent pass did not run. The separate authorization to start came on 2026-12-12 in live Codex fkit-lead `fkit_ask_owner`: **“Start 0519 verification now”**, received by 13:34:30 UTC. Lead ran the exact local Hermes `verification_preflight` validator for version, Single Player, private, and public observation. All four returned setup complete. That records readiness. [Exact v4](./plan.md) (Git blob `84db19b4b3053d76ff27b94ecd7169224cdb10b4`) · [Plan review and approval](./plan-review.md)
- **Version — PASS for the owner-reported game tab.** The client license block in the front-page footer showed `0.0.168`. The owner separately reported the game-server version from DevTools Network: “DevTools Network version shows 0.0.168, but I don't understand what is the "license block", if it's at the bottom of the front-page, I already told you it shows 0.0.168”. Lead clarified that the license block was the front-page footer. The report was recorded by 13:53:37 UTC on 2026-12-12. The exact observation time was unspecified. Lead guided both match checks for the same verified game tab, with no tab or version change reported.
- Release 0525 records game `0.0.168` at revision `b23f7b127f91f42c05dad0c595e2dd1a258a562f`, including 0515. The accepted cutover interval on 2026-12-05 is **after 19:16:43 through 22:58:29 MSK** (**after 16:16:43 through 19:58:29 UTC**, lower bound excluded, upper bound included). The lower bound is the pre-build commit/tag and the upper bound is the first independent live confirmation. Exact cutover is unknown. The owner accepted this interval and exclusion of 5 December from comparison specifically for 0519 in live fkit-lead Hermes clarify on 2026-12-07: “Принять подтверждённый интервал и исключить 5 декабря из сравнения”. Feature evidence is recorded below. [0525 release evidence](../../done/0525-deploy-new-version-to-game-server-and-profile-servers/brief.md#release-evidence--2026-12-05-msk-utc0300)

### Live results

| v4 check | Result | Owner report and coverage |
|---|---|---|
| Single Player, World | **PASS within sample** | Guided via the HvN option on World. The owner said “I've just checked it, it works in single player” and selected “I was on Humans and checked one nation on Nations”. Match launched. Own team was Humans and the one observed nation was on Nations. |
| Private, World | **PASS for launch and sampled assignments. UNPROVEN for full v4 private verification.** | Guided via the normal entrance on World, without a shared invite. The owner reported “I launched it, check my team and checked multiple nations”, then “I checked multiple nations and my team”, and selected “Yes. I was on Humans and every nation I checked was on Nations”. Match launched. Own team was Humans and every nation checked was on Nations (at least two, exact count unspecified). Active citizenship was an instructed prerequisite. The owner response did not independently attest to it. |
| Public rotation | **UNPROVEN quantitative coverage** | Lead requested observation windows, exact counts, and variants. The owner said “I checked them and I haven't seen any human subversions nations lobbies. This test can be marked as done.” The malformed name is understood to mean Humans Vs Nations (HvN), the subject of the exchange. Zero HvN reported. Observation windows, total and Team transition counts, exact in-sample HvN count, and coverage of 2/3/4/Duos/Trios/Quads were unspecified. The v4 target of about 50 public lobbies and the PASS requirements of at least 20 counted Team transitions, all six variants, and zero HvN in the observation remain unproven. The owner considers the public check done. |
| GameAnalytics | **NOT RUN** | Planned windows are **2–4 December 2026 UTC** before release and **6–8 December 2026 UTC** after release, using only complete UTC days. **5 December is excluded.** No daily event counts, controls, or threshold results were obtained. |

### Disposition

The public-check statement is recorded as given. Lead is clarifying whether the owner also intends to accept the outstanding evidence gaps and explicitly close **task 0519**. That task-level decision is pending. This entry records evidence only.

## 2026-12-12 — GameAnalytics evidence against v4

**GameAnalytics — PASS (§4).** This later read supersedes the earlier **NOT RUN** entry for GameAnalytics. The earlier owner-run evidence and its limits still apply. [Exact v4](./plan.md)

### Source and query

Lead obtained read-only Explore observations on 2026-12-12, received by **14:51:23 UTC**, from the signed-in project **Geoconfclict Yandex Games** (UI spelling). Lead used native Chrome after Playwright did not connect. Query controls were transient. No report or widget was saved and no account changes were made.

The Demo banner persisted after Exit Demo and re-opening the selected project. The owner then identified the selected project's data as live. The following free text was received by **14:34:16 UTC** on 2026-12-12 in live Codex fkit-lead `fkit_ask_owner`:

> Remember somewhere that this notion about demo is okay, we don't care about it because the data is real, the demo notion is about something else. You can control browser and open anything you need in the browser that is connected to game analytics.

The owner's live-data attribution applies only to the selected **Geoconfclict Yandex Games** project. The banner's product meaning was not independently diagnosed, and the attribution does not extend to unrelated demo projects.

Before reading counts, Lead fixed **2–4 December** and **6–8 December 2026 UTC**, checked Custom date labels and that all six historical days were complete, and excluded **5 December**, the accepted cutover day for game `0.0.168`. Explore used **Design**, aggregation **Count**, **Group by Time: Daily**, with event ID01 `Match`, ID02 `WinCondition`, ID03 `TeamPublic`, ID04 `Threshold`, and split by event ID05. Global filters were unspecified (all builds).

### Counts and Threshold share

Threshold share is NationsTeam divided by the sum of the three Threshold leaves. Window shares use summed counts. Fractions are exact and percentages are rounded to four decimal places.

| UTC date/window | Threshold BotTeam | Threshold HumanTeam | Threshold NationsTeam in split | Threshold NationsTeam used | Threshold total | NationsTeam share | Timer NationsTeam |
|---|---:|---:|---|---:|---:|---:|---:|
| Dec 2 | 691 | 571 | 17 | 17 | 1,279 | 17 / 1,279 (1.3292%) | 0† |
| Dec 3 | 706 | 675 | 9 | 9 | 1,390 | 9 / 1,390 (0.6475%) | 0† |
| Dec 4 | 753 | 505 | 7 | 7 | 1,265 | 7 / 1,265 (0.5534%) | 0† |
| **Dec 2–4** | **2,150** | **1,751** | **33 (sum)** | **33** | **3,934** | **33 / 3,934 (0.8388%)** | **0** |
| Dec 6 | 668 | 318 | Not returned | 0* | 986 | 0 / 986 (0%) | 0† |
| Dec 7 | 753 | 427 | Not returned | 0* | 1,180 | 0 / 1,180 (0%) | 0† |
| Dec 8 | 690 | 441 | Not returned | 0* | 1,131 | 0 / 1,131 (0%) | 0† |
| **Dec 6–8** | **2,111** | **1,186** | **Not returned** | **0** | **3,297** | **0 / 3,297 (0%)** | **0** |

- *Threshold:* The exact `Match:WinCondition:TeamPublic:Threshold:NationsTeam` filter returned **Count 0** for Dec 6–8, alongside **No data rows** and no error. A zero sum of nonnegative counts across three complete days establishes each daily zero. The split alone omitted the leaf.
- † *Timer:* With the same exact path and ID04 set to the explicit custom value `Timer` (accepted by the UI, with `Threshold` removed), the exact `Match:WinCondition:TeamPublic:Timer:NationsTeam` filter returned **Count 0** for each three-day window with no error. Each complete day therefore contributed zero. Timer is outside the Threshold share because the standard playlist has no timer.
- **Controls and flags.** The baseline was informative (Threshold NationsTeam positive on **3 of 3** pre-release days, minimum **2**). Both controls were positive in each window and on every day. Threshold and Timer NationsTeam were zero on all three post-release days. **PASS** for analytics, with no residual FLAG on the early day (Dec 6) or on Dec 7–8, and no recurring FLAG.

### Limits and disposition

- Counts are recorded client-match events. `NationsTeam` identifies the leader when the win condition is first met. These aggregates do not measure lobby configurations, unique matches, or the frequency of HvN in rotation. `TeamPublic` can include operator-created public matches. Delayed arrival on the early day is possible under v4 and was not established here. Public rotation PASS or FAIL requires direct observation. `TeamPrivate:…:NationsTeam` is context only and cannot verify private play. Single Player emits no such event.
- **Public rotation — UNPROVEN quantitative coverage.** The owner reported seeing no HvN and considers the public check done. The record still lacks observation intervals, exact eligible total/Team/HvN transition counts, and coverage of 2/3/4/Duos/Trios/Quads. The v4 target is about 50 public lobbies. Sample PASS requires at least 20 counted Team transitions, all six variants, and zero observed HvN.
- **Private, World — PASS for launch and sampled assignments. UNPROVEN for full v4 private verification.** Active citizenship is not independently attested. At least two nations were sampled, with the exact count unspecified.
- **Single Player, World — PASS within sample.** Version remains **PASS for the owner-reported game tab**. Client and server were reported as `0.0.168`, with exact observation time unspecified and no tab or version change reported for the two match checks. The analytics read adds no per-session version evidence.
- **0519 remains open.** The owner has not authorized closing the task with incomplete coverage. This addendum records the analytics assessment and preserves the earlier evidence and disposition history.

## 2026-12-12 — Owner correction to private HvN evidence

Owner correction in live Codex fkit-lead chat, verbatim:

> Why do we even need to check whether my account had active citizenship or not? How is it connected to nations and humans and private lobby? I misunderstood you. I was watching the single game, not the private lobby. I've just checked the start of the private lobby Humans vs. Nations, it works.

This supersedes the earlier private results in both entries above. The own-team and several-nation report came from Single Player and supplies no private assignment evidence.

- **Private (§5) — UNPROVEN.** The owner reports that the private HvN start works. World selection, visible occupied territory after start, the player's team, the observed nations' teams and exact count, and active citizenship are unconfirmed. To complete v4, confirm the normal private entry and its citizenship prerequisite, explicitly select World, and verify that the match reaches visible occupied territory. Then record the player's team and the number and teams of the nations observed in the territory details. A sample PASS requires the player on Humans and every nation checked on Nations, with at least one nation observed.
- **Single Player, World (§5) — PASS within the separately confirmed sample.** The player was on Humans and one observed nation was on Nations.
- **Public rotation (§3) — UNPROVEN quantitative coverage.** The owner reported seeing no HvN. Observation intervals, exact eligible transition counts, and coverage of all six variants are still needed for a v4 PASS.
- **GameAnalytics (§4) — PASS**, as recorded above.

**0519 remains open.** [Exact v4](./plan.md)

## 2026-12-12 — Private HvN territory evidence against v4

In live Codex fkit-lead chat, immediately after Lead asked the owner to check the private HvN match on World, the owner reported verbatim:

> I checked it. I'm human, my another account was also human and there are few nations.

In a follow-up that day about territory details in the private match, the owner selected this answer verbatim in live Codex fkit-lead `fkit_ask_owner`:

> Yes, every nation I checked showed Nations

- **Private gameplay (§5) — PASS within the observed sample.** The earlier confirmation that private HvN starts still stands. The owner inspected territory details in the actual private match. Both human accounts were on Humans and every nation inspected was on Nations. The owner reported a few nations. The exact number inspected is unspecified, and the sample does not establish a complete roster.
- **Full private verification (§5) — UNPROVEN.** Lead instructed the owner to select World explicitly. The owner's response immediately followed that instruction but did not separately name the map or confirm its selection. The hosting account's active citizenship remains unconfirmed.
- **Single Player, World (§5) — PASS within the separately confirmed sample.** The owner was on Humans and one observed nation was on Nations.
- **Public rotation (§3) — UNPROVEN quantitative coverage.** The owner reported seeing zero HvN. Observation intervals, eligible total/Team/HvN transition counts, and coverage of 2/3/4/Duos/Trios/Quads were not recorded. The v4 sample PASS requires at least 20 counted Team transitions, all six variants, and zero observed HvN.
- **GameAnalytics (§4) — PASS**, as recorded above.

**0519 remains open.** [Exact v4](./plan.md)

## 2026-12-12 — Owner waiver for closing 0519

The owner selected **“Close 0519 and accept the recorded evidence gaps”** in live Codex fkit-lead `fkit_ask_owner` on 2026-12-12, received by **15:10:35 UTC**. The waiver applies to task 0519.

- **Public rotation (§3) — UNPROVEN quantitative coverage.** The owner accepted the missing observation intervals, eligible public, Team and HvN transition counts, and coverage of the six variants (2 teams, 3 teams, 4 teams, Duos, Trios, Quads). The owner reported seeing no HvN.
- **Private gameplay (§5) — PASS within the observed sample. Full private verification (§5) — UNPROVEN.** The owner accepted that World selection and active citizenship are unconfirmed and the number of nations inspected is unspecified.
- **Single Player, World (§5) — PASS within the separately confirmed sample. GameAnalytics (§4) — PASS.** Version remains **PASS for the owner-reported game tab**.

The owner authorized closure with these evidence labels. The producer verified the task move, status updates, and repaired links. **✅ Done (agent-closed — not owner-verified)**.
