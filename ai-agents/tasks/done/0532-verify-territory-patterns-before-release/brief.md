# Verify territory patterns in multiplayer and on weak physical hardware before release

## ID
0532

## Sprint
Sprint 11

## Priority
9

> ⚠️ Priority 9 is append rank, NOT a merit ranking — flagged for owner confirmation.
> **On merit this belongs directly below 0011**, because it verifies the restored rendering on a release candidate before public cosmetic activation. Local 0529 work can proceed in parallel after 0011 closes.

## Status
✅ Done (agent-closed — not owner-verified)

> **2026-12-21 MSK — verification authorized.** Mark replied «разрешаю» to the Lead's request to start 0532. Execute the verification scope below against the current candidate, locally with synthetic identities/entitlements. Physical-device availability is being checked separately. All public activation, production, catalog and real-purchase boundaries remain in force.

> **2026-12-21 MSK — owner dispositions on local evidence.** Mark confirmed «Нет, сейчас такого устройства нет» for access to a weak physical device, then selected verbatim «Да, принять локальный замер и зафиксировать ограничение» and «Да, принять наблюдаемое расхождение и зафиксировать остаточный риск». The owner accepts the measured Mac M4 Pro reduced-CPU benchmark and the transient incremental-paint mismatch for the release gate, with weak physical hardware, memory, visible duration and original cause still unverified. Both actual local two-browser matches completed with opposing territory capture (50/99 tiles); all final paired samples were clean without forced repaint. At 4× CPU, active synthetic incremental-render FPS was 23.47 → 23.52, median full repaint 58.4 → 64.6 ms, with no consistent FPS regression across series. See [worklog](worklog.md) for raw evidence, transient differences and limitations. This is a disposition of precisely these observed residuals, not public activation authorization. The clean full-unit candidate gate remains outstanding.

## Owner
fkit-coder

## Context

Mark selected live in the Lead session on 2026-12-19 MSK, verbatim **«Да, принять локальные проверки и завести проверку до релиза»**. Lead relayed the ruling to Producer. [0011](../../done/0011-re-enable-territory-patterns/brief.md) may close after its remaining review closeout on accepted bounded local evidence, with the full two-browser network match and weak physical-device performance checks transferred here as a pre-release gate. This is an acceptance of the local verification scope only; production behavior and physical-device performance remain unverified.

The [0011 worklog](../../done/0011-re-enable-territory-patterns/worklog.md) records real local Solo worker gameplay in Chromium, two actual loopback WebSocket peers against the GameServer harness, and team/territory rendering in an actual browser with a synthetic paused scene. At 4× renderer CPU throttling on an M4 Pro, steady render mean was 5.814 → 5.975 ms (+2.8%); the full-repaint spike was 66 → 74 ms. The short paused-scene experiment did not cover sustained incremental rendering, real weak hardware, GPU/thermal constraints or reliable memory delta. The two-peer harness did not run a full network browser match or real player-to-player capture. Some of this evidence predates the post-review fixes; see the dated checkpoints in the worklog.

One Solo sample originally showed one unexpected interior pixel and one transparent border pixel (2/241). A clean retry and six additional local matches (24 timed samples, 5,812 interior/border comparisons, zero mismatches) did not reproduce it. Cause unresolved; the original sample lacks tile coordinates and later samples. Carry this residual into the release verification.

### Owner ruling — deferred 0529 full-unit verification (2026-12-19 MSK)

Mark selected live in the Lead session, relayed by Lead, verbatim **«Да, принять локальную реализацию и повторить полный прогон в 0532»**. This accepts bounded local verification of [0529](../../backlog/0529-enable-yandex-iap-for-territory-patterns/brief.md) conditional on final code review, and adds the full current-release-candidate unit run to this existing pre-release task. Lead is correcting a separately reproduced R7 defect. Local implementation verification remains pending the R7 result and final review.

Evidence from [0529's dated worklog](../../backlog/0529-enable-yandex-iap-for-territory-patterns/worklog.md):

- Before R1–R6 corrections, the full retry passed 247/247 suites (5,661 passed, one Docker-boundary skip).
- Three final post-R1–R6 full runs exited 1: 245/247, 246/247 and 245/247 suites passed (respectively 2, 1 and 2 failed tests, one Docker-boundary skip per run). The failed assertions were in TenureGrantRoutes (unexpected 405, later socket hang up), SshAlerts (socket hang up), PaymentsRoutes (5-second timeout and one open TCP server handle) and RouteMetrics (unexpected 401). All targeted retries on the combined candidate passed. Only the tenure assertion also failed on exact HEAD (unexpected 401). The PaymentsRoutes timeout resembles the documented 0200 Supertest/open-listener failure, but individual causes remain unestablished. There was no clean full run of the combined post-R1–R6 source within the authorized three attempts. The one baseline recurrence and focused passes do not establish the cause of the other failures or a full-suite PASS.
- Prior post-R1–R6 evidence: 92/92 DB integration tests, 11/11 local browser checks, three local production-mode builds (default, enabled and withdrawn fixtures), TypeScript and scoped ESLint passed. See the worklog for exact scope, snapshot applicability, earlier failures and raw evidence locations. These are checkpoints before R7 and must be assessed against the eventual release candidate.

The deferred full-suite requirement is additional to the multiplayer, physical-device and anomaly checks below. Actual catalog approval, real purchaser activation, deployed ownership/privacy verification and production actions retain their existing separate gates in 0529.

## What to build

Verification only. Deliver a dated, reproducible evidence report for the intended cosmetic release candidate, using actual local or authorized non-production staging multiplayer and a representative weak physical device. Reuse existing harnesses, compare default and approved patterned appearance, and use synthetic/test-owned rights where paid designs need exercising. Verify the release candidate with the existing six-design, team-color and trusted-authorization policy; any later change relevant to these checks needs corresponding release-candidate evidence. No production access, public deployment, catalog activation or actual payments are authorized by this task.

## Verification steps

1. Start the real game server/worker and two independent browser clients through the normal network multiplayer lobby/join flow in a local or explicitly authorized staging environment. Play an actual match with both human clients through completion. Record build identity, environment, browser versions, match configuration and evidence from both views. Exercise approved patterns and default appearance, team colors and boundaries, and actual in-match player-to-player territory capture/transfer in teams or opposing teams as applicable. Verify that both views agree on allowed appearance, interior/border colors and changing ownership without a forced repaint. Use local test entitlements for paid selections where needed; never authorize paid selection via a forged preference or legacy flare. Retain screenshots, measured comparisons and any failures.
2. On a representative weak physical device, record device/OS/browser, viewport, candidate build, workload and measurement method. Compare repeatable matched default and patterned scenes with many patterned territories visible. Measure steady frame rate/frame times and render cost, plus active gameplay with sustained incremental territory updates (capture/transfer), full repaint spikes and visible stalls. Use repeated measurements to distinguish a measurable regression from normal variance. Apply 0011's original low-end criterion of no measurable frame-rate regression; flag any material incremental-rendering cost or instability. Record memory behavior/delta (including heap and process/GPU memory where available) if practical and document unavailable measurements. CPU throttling/emulation alone cannot satisfy the physical-device check.
3. Revisit the two-pixel anomaly during ordinary incremental gameplay and settling in both views, including on the weak device where practical. Check expected interior/border RGBA against current ownership and colors across repeated samples before/after capture and after settling, without forcing a repaint. Capture tile coordinates, tick, timings, screenshots and raw comparisons for any recurrence. If no recurrence, report the bounded non-reproduction and retain the unresolved cause, rather than asserting a fix or a proven cause. Investigate and report any recurrence with evidence of whether it persists.
4. After R7 disposition and final code review, run the complete normal project unit suite against the exact current candidate intended for release, including 0529 and all subsequent relevant fixes. Use the existing test wrapper in the authorized local environment. Record candidate identity, command, exit code, total suites/tests, failures, any normal environment-gated skips and raw logs. Require a clean full-suite PASS before public release/activation; a failed or inconclusive full run keeps this gate open. Investigate failures and record all retries and results. Targeted passes and the earlier 247/247 run cannot satisfy the current-candidate requirement. Relevant changes to the candidate after the run require fresh corresponding evidence, including a full unit rerun before release.
5. Record PASS/FAIL/unverified for each required check, with raw evidence, limitations and any confirmed defect. The full current-candidate unit suite, real two-browser match and weak physical-device check must pass before public territory-pattern release/activation; an unavailable device, missing match coverage, failed or inconclusive required result keeps the gate open pending resolution or an explicit owner ruling. Revisit the anomaly and report its disposition; no root-cause claim is required if it remains unreproduced. A verified regression or recurring visual fault must be resolved or explicitly accepted by the owner before release. Actual purchases and production checks remain separately authorized work in 0529.

## Notes

- **Depends on:** 0011 (local implementation and review closure).
- **Blocks:** 0529 public release/activation phase only; also public free-pattern/picker release. This is a phase gate, so 0529 local planning and implementation remain eligible after 0011 closes. 0481 retains its existing downstream gate on properly enabled IAP.
- [0529](../../backlog/0529-enable-yandex-iap-for-territory-patterns/brief.md) remains responsible for offer/catalog, real purchaser verification and activation under separate owner authorization. Coordinate release-candidate verification with that task without making 0529 local work wait on a physical device. No expansion to flags or custom uploads.
- Filing records the owner ruling and schedules the verification; no verification execution or start was authorized here.
