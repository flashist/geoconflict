# Measure profile privacy and committed purchase grants on the profile server

**Source**: `ai-agents/tasks/done/0522-measure-profile-privacy-and-committed-purchase-grants-on-the-profile-server/brief.md`
**Status**: done
**Sprint/Tag**: Sprint 9 · task 0522 · append rank 46 (not a merit ranking)

## Goal
Measure what the profile server sends to unverified callers and when a purchase actually grants citizenship. A client completion can be a replay; it cannot establish a new grant. Task 0516's client funnels are unchanged.

## Key Changes
- Profile GET and login classify the final serialized response with fixed labels, without recording identities or payloads. Separate finished responses from aborts: finish establishes server emission, not browser receipt. A failed or unwired ownership lookup is unknown, not empty.
- Complete and reconcile share one repository observation per grant attempt. A new citizenship grant requires a fresh citizenship receipt, an unpaid player before the grant, paid citizen status afterward, and an acknowledged COMMIT. Replay, already-paid, pre-commit failure and uncertain COMMIT are separate outcomes. Recorder failure must not change payment behavior.
- For 0523, use reset-aware daily totals across instances of the deployed `service.version`. Count finished, positively eligible unverified GETs for the privacy check; report unknowns and aborts separately. Do not add complete requests or reconcile entries to repository attempts. Missing samples, export loss and a crash after COMMIT are not evidence of zero grants. See `worklog.md` — `Residuals and deferrals` for instrument names.

## Outcome
**Agent-closed — not owner-verified.** Review closed out; all seven findings addressed. Targeted tests passed 247/247. The owner accepted a default run with 5,470 passes and three failures plus separate passes of those three cases, **not a green full run**; the cause was not established. PostgreSQL 16 integration passed 242/242 in a prior relayed run. After the final test-only fix, only the lost-COMMIT-acknowledgement case ran: one pass, 34 filtered out. See `worklog.md` — `Verification evidence` and `review.md` — `Coder response`.

At build close, neither deployment nor live metric arrival had been verified. The 2026-12-05 release record (`0525`) confirms inclusion in profile `0.0.167-profile.2`; it does not establish live metric arrival, attribution, or healthy collection. The original Sprint 9 exception covered 0522 and 0523 only; 0523 now verifies in Sprint 10, and 0497 still waits for its production evidence.

## Related
- [[tasks/deploy-new-version-to-game-server-and-profile-servers]] — `0525` profile release evidence
- [[tasks/profile-privacy-grant-metrics-verification]] — 0523 verifies deployed metric arrival and the monitoring window
- [[tasks/entitlements-privacy-live-check]] — 0497 waits on 0523
- [[decisions/sprint-9]]
