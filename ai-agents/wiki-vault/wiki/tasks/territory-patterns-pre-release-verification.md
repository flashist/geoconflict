# 0532 — Verify territory patterns before release

**Source**: `ai-agents/tasks/backlog/0532-verify-territory-patterns-before-release/brief.md`
**Status**: backlog
**Sprint/Tag**: Sprint 11 P9 (append rank pending merit confirmation) / release verification / task 0532

## Goal

Owner selected live in Lead, 2026-12-19 MSK, «Да, принять локальные проверки и завести проверку до релиза». 0011 closed locally on that bounded acceptance. Verify the intended release candidate in a real multiplayer match and on representative weak physical hardware before any public territory-pattern release (including free picker/patterns and paid offers). Record a dated reproducible evidence report. Depends on completed 0011; 0529 local work is eligible in parallel.

## Key Changes

- Pending verification only. Use the real game server/worker and two independent browser clients through ordinary local or explicitly authorized staging network lobby/join and play through match completion. Record build/environment/browser/match configuration and both views. Exercise default and approved patterns, team colors/boundaries, actual player-to-player territory transfer and incremental repaint without forcing one. Use synthetic/test-owned entitlements for paid selection where needed; reject forged refs/legacy flares.
- On a representative weak physical device compare repeated matched default/patterned workloads with many visible patterned territories. Record device/OS/browser, viewport, candidate and method; measure steady frame rate/frame times/render cost, active incremental capture/transfer, full repaint spikes and visible stalls. Apply 0011's original no measurable frame-rate regression criterion, flag material incremental cost/instability, record memory (heap, process/GPU where available) if practical and document unavailable measurements. CPU throttle or emulation alone cannot discharge this check.
- Revisit original Solo 2/241 pixel anomaly (one unexpected interior, one transparent border) during incremental gameplay and settling in both views, on weak hardware where practical. Compare expected interior/border RGBA repeatedly without forced repaint. On recurrence capture coordinates, ticks, timings, screenshots/raw comparisons and persistence. If absent record bounded non-reproduction and unresolved cause.

## Outcome

**Backlog; no verification execution or start recorded.** Prior 0011 evidence: local Solo, loopback WebSocket peers, earlier synthetic paused team renderer; 4× M4 Pro renderer throttle mean 5.814 → 5.975 ms (+2.8%), repaint spike 66 → 74 ms. This leaves actual two-browser gameplay, active incremental performance, weak-device GPU/thermal and reliable memory delta unverified. Original anomaly was unreproduced in four clean retry samples plus six further Solo matches, 24 timed samples and 5,812 comparisons, zero mismatches. Cause unresolved.

Record PASS/FAIL/unverified with raw evidence and limitations for each required check. Both real two-browser and weak physical-device checks must pass before public cosmetic activation, unless owner explicitly resolves a failed/missing/inconclusive check. An unavailable device leaves the gate open. Revisit anomaly and record disposition; confirmed regression or recurring visual fault must be resolved or explicitly accepted. Later relevant changes need corresponding release-candidate evidence. No production, public deployment, catalog activation or actual payments authorized here; 0529 separately owns real purchase/activation. 0481 retains its downstream properly enabled IAP gate.

Source anchors: `brief.md` — `Context`, `Verification steps`, `Notes`; `ai-agents/sprints/sprint-11.md` — `Addendum — task 0532 added out of band`, `Addendum — 0011 local completion`.

## Related

- [[tasks/territory-patterns]]
- [[tasks/territory-patterns-yandex-iap]]
- [[decisions/sprint-11]]
- [[systems/rendering]]
