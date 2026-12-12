# Verify Humans Vs Nations live after the public rotation change (task 0519)

**Source**: `ai-agents/tasks/done/0519-verify-0515-live-no-humans-vs-nations-lobby-in-the-public-mix-private-lobbies-and-single-player-still-offer-it/brief.md` (`## Status` and `## Verification steps`); supporting evidence in `ai-agents/tasks/done/0519-verify-0515-live-no-humans-vs-nations-lobby-in-the-public-mix-private-lobbies-and-single-player-still-offer-it/worklog.md` (headings `Authorization and release attribution`, `GameAnalytics evidence against v4`, `Private HvN territory evidence against v4`, and `Owner waiver for closing 0519`)
**Status**: done (agent-closed — not owner-verified), closed 2026-12-12 with the owner's explicit acceptance of the recorded evidence gaps
**Sprint/Tag**: Sprint 10 / task `0519`

## Goal

Check that the `0515` release removed Humans Vs Nations (HvN) from the automatic public rotation and that private lobbies and Single Player still offer playable HvN.

## Key Changes

- Verification only. The owner reported client and server version `0.0.168` in the checked tab. The exact observation time was unspecified.
- The owner accepted a 2026-12-05 cutover interval of after 19:16:43 through 22:58:29 MSK. The exact cutover is unknown. The analytics comparison used complete UTC days before and after the release, excluding 5 December.

## Outcome

| Check | Result and coverage |
|---|---|
| Single Player on World | **PASS within sample.** The match launched, the player was on Humans, and one inspected nation was on Nations. |
| Private HvN gameplay | **PASS within sample.** The match launched, both human players were on Humans, and every nation inspected in the territory details was on Nations. The exact number of nations inspected is unspecified. |
| Full private setup | **UNPROVEN.** World selection and active citizenship of the host remain unconfirmed. |
| Public rotation observation | **UNPROVEN quantitative coverage.** The owner reported seeing zero HvN. The observation intervals, eligible public, Team and HvN transition counts, and coverage of all six variants (2, 3 and 4 teams, Duos, Trios, Quads) were unrecorded. The sample PASS requires at least 20 counted Team transitions, all six variants, and zero HvN. |
| GameAnalytics | **PASS for the measured windows.** Public `Threshold:NationsTeam` fell from 33 of 3,934 client-match events (2–4 December 2026 UTC) to 0 of 3,297 (6–8 December). `Threshold:HumanTeam` and `Threshold:BotTeam` were positive on all six days. Exact filters returned zero post-release `Threshold:NationsTeam` and zero `Timer:NationsTeam` in both windows. These are client-match win-condition events. Lobby configuration, unique match counts, and rotation frequency remain outside this measurement. |

The owner identified the selected GameAnalytics data as live. The meaning of the Demo banner remained unverified.

The final worklog supersedes the earlier private assignment report, which described Single Player, with the later evidence from the private match. The owner authorized closure for the whole task with the public coverage and full private setup gaps recorded.

## Related

- [[tasks/disable-humans-vs-nations-public]] — `0515` implementation
- [[tasks/deploy-new-version-to-game-server-and-profile-servers]] — `0525` release evidence
- [[decisions/sprint-10]] — carryover and closure
- [[systems/analytics]] — win-condition event interpretation
