# Restore the affected player's citizenship and nickname

**Source**: `ai-agents/tasks/done/0504-restore-the-affected-players-citizenship-and-nickname-with-the-merge-tool-owner-run/brief.md` — `2026-11-24 — Closure`; prior owner-run details retained below as history.
**Status**: done (agent-closed — not owner-verified), 2026-11-24
**Sprint/Tag**: Sprint 9 — task 0504

## Goal
Restore the affected player's paid citizenship and approved nickname through a per-case owner-run merge, then verify recovery.

## Key Changes
On 2026-11-04, owner-supplied official support evidence met this case's account and purchase linkage gate; the previously withdrawn wrong candidate was excluded. The owner ran the approved merge into KEEP, the old paid profile, from three sources. Reported pre-merge backup succeeded; its restore was not tested. Support linkage and a reported login do not independently prove a current verified SDK session. Evidence is owner-reported, not independently inspected production. Source: worklog, `Entry evidence and approved records` and `Owner approval and backup`.

## Outcome
**2026-11-24:** The player reported recovering the original account; no subsequent problems were reported. The owner waived the ≥24-hour account check for this case only; it was not verified. The report establishes neither individual account fields nor a verified SDK session. The cause of the identity change remains unknown.

Owner-reported immediate dry run and narrow audit passed: KEEP had 173 XP and four identities, with its original paid state, receipt, dates and approved nickname/history retained; each of three retained sources had 50 XP and no identities. One audit row recorded three identities and 49 credit rows moved at 2026-11-04T12:09:08.742023Z. Immediate dry run proposed nothing to move; it is not the required later follow-up. Source: worklog, `continuation: immediate dry run and exact audit reported`.

**Historical November 4 snapshot:** Player contact, fresh-login confirmation and the ≥24-hour follow-up were pending. The follow-up was due no earlier than 2026-11-05T12:09:08.742023Z; no reminder was scheduled. Any further real sweep requires a fresh preview, a successful protected backup check and explicit fresh owner approval; this case's waiver does not change the standing checklist.

## Related
- [[decisions/incident-2026-10-25-lost-citizenship-player-id-change]]
- [[tasks/profile-merge-tool]]
- [[tasks/lost-citizenship-cause-checks]]
- [[tasks/yandex-player-id-change-message]]
- [[tasks/receipt-assisted-identity-recovery]] — separate proof/design, still NO-GO
- [[decisions/sprint-9]]
