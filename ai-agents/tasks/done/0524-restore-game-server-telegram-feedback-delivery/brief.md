# Restore game-server feedback delivery to the intended Telegram topic

## ID
0524

## Sprint
Sprint 9

## Priority
48

## Status
✅ Done (agent-closed — not owner-verified)

## Owner
fkit-coder

## Context
2026-11-24, live lead TUI owner ruling: “File one restoration task; keep 0518 blocked until receipt”. The owner confirmed 0509 is live; neither submission nor receipt was reported for 0518. The November 9 profile-proxy reachability failure is historical evidence on a different route, not proof of a common fault or broken VPN. The earlier 0061 retry and 0300 silent-failure work do not establish the present cause.

## What to build
Diagnose the affected game-server feedback path, distinguishing observations from hypotheses. Identify the smallest supported repair, its operator, expected effect, rollback trigger and rollback steps. Obtain separate owner authorization before any production probe, repair, restart, deployment or message. Filing authorizes none. Execute only the authorized steps; record the outcome and roll back as agreed if checks fail.

## Verification steps
1. Record the failed handoff and supporting evidence, or the remaining unknown; diagnosis alone cannot close this task.
2. Under separate authorization, verify a harmless message through the affected game-server feedback path. A human must confirm receipt in the intended Telegram topic. Record the date, route and result without message contents, identifiers, endpoints or credentials. A successful HTTP response, healthy probe or different sender does not count.
3. Without that receipt keep restoration open and 0518 blocked. Receipt permits 0518 to resume; it does not verify its Player lines or establish profile-route recovery.

## Notes
- **Depends on:** nothing
- **Blocks:** 0518
