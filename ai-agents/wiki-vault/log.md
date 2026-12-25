# Activity Log — Geoconflict Wiki

> Append-only. Each entry records what was ingested, queried, or linted and when.

<!-- Entries added below, newest last -->

## 2026-04-15 — ingest
- Ingested: `ai-agents/knowledge-base/analytics-event-reference.md` → created [[wiki/systems/analytics]]
- Ingested: `ai-agents/knowledge-base/geoconflict-overview.md` → created [[wiki/systems/game-overview]]
- Ingested: `ai-agents/knowledge-base/autospawn-bug-fix-report.md` → created [[wiki/decisions/autospawn-late-join-fix]]
- Ingested: `ai-agents/knowledge-base/double-reload-findings.md` → created [[wiki/decisions/double-reload-fix]]
- Ingested: `ai-agents/knowledge-base/hf11a-stale-build-findings.md` → created [[wiki/decisions/stale-build-zombie-tabs]]
- Ingested: `ai-agents/knowledge-base/server-match-logging-state.md` → created [[wiki/systems/match-logging]]
- Ingested: `ai-agents/knowledge-base/server-performance-investigation.md` → created [[wiki/systems/server-performance]]
- Ingested: `ai-agents/knowledge-base/tutorial-technical-description.md` → created [[wiki/features/tutorial]]
- Ingested: `ai-agents/knowledge-base/uptrace-knowledge-base.md` → created [[wiki/systems/telemetry]]

## 2026-04-15 — lint
- Issues found: 10
- Issues fixed: 5 (missing back-links: analytics→game-overview, telemetry→game-overview, game-overview→server-performance, game-overview→match-logging, double-reload-fix→game-overview)
- Issues flagged for human review: 5
- Most significant: 5 forward-reference broken links to pages not yet created (game-loop, networking, execution-pipeline, rendering, flashist-init) — resolve by running `/wiki-ingest architecture`

## 2026-04-15 — ingest
- Ingested: `ai-agents/sprints/plan-index.md` → created [[wiki/decisions/product-strategy]]
- Ingested: `ai-agents/sprints/done/plan-sprint-1.md` → created [[wiki/decisions/sprint-1]]
- Ingested: `ai-agents/sprints/done/plan-sprint-2.md` → created [[wiki/decisions/sprint-2]]
- Ingested: `ai-agents/sprints/done/hotfix-post-sprint2.md` → created [[wiki/decisions/hotfix-post-sprint2]]
- Ingested: `ai-agents/sprints/plan-sprint-3.md` → created [[wiki/decisions/sprint-3]]
- Ingested: `ai-agents/sprints/plan-sprint-4.md` → created [[wiki/decisions/sprint-4]]
- Ingested: `ai-agents/sprints/plan-sprint-5.md` → created [[wiki/decisions/sprint-5]]
- Ingested: `ai-agents/sprints/cancelled-tasks.md` → created [[wiki/decisions/cancelled-tasks]]

## 2026-04-15 — lint
- Issues found: 7
- Issues fixed: 6 (sprint-4 stale 8d-A note; back-links: cancelled-tasks→product-strategy, telemetry→sprint-3, server-performance→sprint-3, tutorial→sprint-1/sprint-2/hotfix-post-sprint2)
- Issues flagged for human review: 1
- Most significant: FeedbackModal.ts:265 already implements the sprint-3 "Feedback — match IDs" task — verify whether it's truly complete before treating as pending

## 2026-04-15 — lint
- Issues found: 20
- Issues fixed: 20
- Issues flagged for human review: 0
- Most significant: `features/ai-players` incorrectly marked as "planned" — `PlayerType.AiPlayer` is confirmed active in production across 10+ files; also fixed sprint attribution errors (reconnection and feedback-button were Sprint 1, not Sprint 2) and 15 missing bidirectional back-links across analytics, game-overview, sprint pages, and autospawn/stale-build decision pages

## 2026-04-15 — ingest
- Ingested: `ai-agents/tasks/done/feature_spec_ai_players_standalone.md` → created [[wiki/features/ai-players]]
- Ingested: `ai-agents/tasks/done/task-02-crash-reconnection.md` + `task-02a-reconnection-analytics.md` → created [[wiki/features/reconnection]]
- Ingested: `ai-agents/tasks/done/task-02b-feedback-button.md` + `task-02c-device-environment-info.md` + `task-feedback-match-ids-simple.md` → created [[wiki/features/feedback-button]]
- Ingested: `ai-agents/tasks/done/task-02d-additional-analytics-events.md` + `task-02f-device-type-analytics.md` + `task-02g-new-returning-player.md` → created [[wiki/tasks/session-start-sequence]]
- Ingested: `ai-agents/tasks/done/hf11b-hotfix-version-endpoint.md` + `hf11c-hotfix-stale-build-detection.md` + `hf11d-hotfix-stale-build-modal.md` → created [[wiki/tasks/stale-build-detection]]
- Ingested: `ai-agents/tasks/done/task-03-mobile-quick-wins.md` → created [[wiki/tasks/mobile-quick-wins]]
- Ingested: `ai-agents/tasks/done/task-zoom-to-territory.md` + `task-04e-spawn-indicator.md` → created [[wiki/tasks/spawn-ux]]
- Also read (covered by existing pages or sprint pages): task-02e (analytics), task-02h (sentry, covered by sprint-1), task-02j (spawn anomaly investigation), task-04-tutorial, task-04a-auto-spawn, task-04c-auto-expansion, task-autospawn-bug-investigation (covered by autospawn-late-join-fix), task-experiment-analytics (covered by hotfix-post-sprint2), task-server-performance + 5d-b-task-server-performance (covered by server-performance), task-uptrace-setup (covered by telemetry), task-5d-a-server-metrics (covered by telemetry), 5d-c-task-telemetry-knowledge-base (telemetry doc task), investigation-server-logging (covered by match-logging), task-humans-vs-nations (covered by sprint-3), hf11a investigation files (covered by stale-build-zombie-tabs), hf12 (covered by sprint-3), hotfix-hf3/4/7/8/9/10 (covered by hotfix-post-sprint2), hotfix-tutorial-skip-visibility (covered by hotfix-post-sprint2), cancelled files (covered by cancelled-tasks), backlog files (covered by sprint-3/4 pages)
- Updated cross-links: sprint-1, sprint-2, sprint-3, sprint-4 → new feature/task pages

## 2026-04-17 — ingest
- Sync window: force/first-run (no previous watermark) → HEAD (`2bca900ac4da0761b860c76d52186091383b6d75`)
- Changed source files detected: 61
- Ingested: `ai-agents/sprints/plan-sprint-6.md` → created [[wiki/decisions/sprint-6]]
- Ingested: `ai-agents/sprints/plan-index.md` → updated [[wiki/decisions/product-strategy]]
- Ingested: `ai-agents/sprints/plan-sprint-3.md` → updated [[wiki/decisions/sprint-3]]
- Ingested: `ai-agents/sprints/plan-sprint-4.md` → updated [[wiki/decisions/sprint-4]]
- Ingested: `ai-agents/sprints/plan-sprint-5.md` → updated [[wiki/decisions/sprint-5]]
- Ingested: `ai-agents/sprints/done/hotfix-post-sprint2.md` + `ai-agents/tasks/done/hotfix-hf10-cache-busting.md` → updated [[wiki/decisions/hotfix-post-sprint2]]
- Ingested: `ai-agents/sprints/cancelled-tasks.md` + `ai-agents/tasks/cancelled/hotfix-hf5-win-condition-bug.md` + `ai-agents/tasks/cancelled/hf11e-hotfix-build-number-automation.md` → updated [[wiki/decisions/cancelled-tasks]]
- Ingested: `wiki-vault/index.md` → updated decision index entry for [[wiki/decisions/sprint-6]]
- Skipped (already covered): 53 remaining eligible `ai-agents/knowledge-base/*.md`, `ai-agents/sprints/done/*.md`, and `ai-agents/tasks/done/*.md` files were already represented by existing wiki pages; this sync only refreshed the stale decision pages and added the missing Sprint 6 page

## 2026-04-17 — lint
- Issues found: 29
- Issues fixed: 24
- Issues flagged for human review: 5
- Most significant: fixed template drift on feature/task pages, corrected stale HF-11 status and trigger details against current code, and closed all bidirectional cross-link gaps; remaining warnings are the five still-missing architecture/system pages (`flashist-init`, `game-loop`, `networking`, `execution-pipeline`, `rendering`)

## 2026-04-17 — ingest
- Ingested: `CLAUDE.md` → created [[wiki/systems/game-loop]]
- Ingested: `CLAUDE.md` → created [[wiki/systems/networking]]
- Ingested: `CLAUDE.md` → created [[wiki/systems/execution-pipeline]]
- Ingested: `CLAUDE.md` → created [[wiki/systems/rendering]]
- Ingested: `CLAUDE.md` → created [[wiki/systems/flashist-init]]
- Ingested: `CLAUDE.md` → updated [[wiki/systems/game-overview]]
- Ingested: `CLAUDE.md` → updated [[wiki/systems/analytics]]
- Ingested: `CLAUDE.md` → updated `wiki-vault/index.md`

## 2026-04-17 — ingest
- Sync window: `2bca900ac4da0761b860c76d52186091383b6d75` → HEAD (`6b47389dab53093b59b5e946b2c1e7bd7a3f6474`)
- Changed source files detected: 2
- Ingested: `ai-agents/sprints/plan-sprint-3.md` → updated [[wiki/decisions/sprint-3]]
- Ingested: `ai-agents/sprints/plan-sprint-6.md` → updated [[wiki/decisions/sprint-6]]

## 2026-04-17 — lint
- Issues found: 13
- Issues fixed: 13
- Issues flagged for human review: 0
- Corrected decision/task template drift, fixed stale analytics and endpoint references against current code, and removed the Sprint 4/8d-A roadmap contradiction

## 2026-04-17 — lint
- Issues found: 0
- Issues fixed: 0
- Issues flagged for human review: 0
- Revalidated all indexed wiki pages; schema compliance, index coverage, backlinks, and source/code references are currently clean

## 2026-04-17 — ingest
- Sync window: `6b47389dab53093b59b5e946b2c1e7bd7a3f6474` → HEAD (`4f88b59075f488fcd6843db777526ff6031f46fc`)
- Changed source files detected: 5
- Ingested: `ai-agents/sprints/plan-sprint-4.md` → updated [[wiki/decisions/sprint-4]]
- Skipped: `ai-agents/tasks/backlog/s4-ai-lobby-slot-bug.md`, `ai-agents/tasks/backlog/s4-nations-balance-task.md`, `ai-agents/tasks/backlog/s4-tutorial-action-pause.md`, `ai-agents/tasks/backlog/s4-tutorial-no-nations.md` — backlog files are not ingest-worthy in `wiki-sync`; their scope is reflected through [[wiki/decisions/sprint-4]]

## 2026-04-18 — ingest
- Sync window: `4f88b59075f488fcd6843db777526ff6031f46fc` → HEAD (`255d6cb79003a82a2a66184c586976058c1c0503`)
- Changed source files detected: 9
- Ingested: `ai-agents/knowledge-base/analytics-event-reference.md` → updated [[wiki/systems/analytics]]
- Ingested: `ai-agents/sprints/plan-sprint-4.md` → updated [[wiki/decisions/sprint-4]]
- Ingested: `ai-agents/tasks/cancelled/s4-tutorial-action-pause.md` → updated [[wiki/decisions/cancelled-tasks]]
- Ingested: `ai-agents/tasks/done/s3-investigation-ui-click-multiplayer.md` → created [[wiki/tasks/ui-click-multiplayer]]; updated [[wiki/decisions/sprint-3]], [[wiki/systems/analytics]]
- Ingested: `ai-agents/tasks/done/hf13-hotfix-map-preload.md` → created [[wiki/tasks/map-preload]]; updated [[wiki/decisions/sprint-3]], [[wiki/systems/analytics]]
- Ingested: `ai-agents/tasks/done/s4-ai-lobby-slot-bug.md` → created [[wiki/tasks/ai-lobby-slot-bug]]; updated [[wiki/decisions/sprint-4]], [[wiki/features/ai-players]]
- Ingested: `ai-agents/tasks/done/s4-tutorial-no-nations.md` → created [[wiki/tasks/tutorial-no-nations]]; updated [[wiki/features/tutorial]]
- Ingested: `ai-agents/tasks/done/s4-tutorial-build-menu-lock.md` → created [[wiki/tasks/tutorial-build-menu-lock]]; updated [[wiki/features/tutorial]]
- Skipped (already covered): `ai-agents/tasks/backlog/s4-tutorial-build-menu-lock.md` — backlog files are not ingest-worthy in `wiki-sync`; the completed task file was processed instead

## 2026-04-18 — ingest
- Sync window: `255d6cb79003a82a2a66184c586976058c1c0503` → HEAD (`1e857a0432d72de4a9e006b0f7e2cd51ace40bd6`)
- Changed source files detected: 5
- Ingested: `ai-agents/knowledge-base/hvn-balance-pr70-no-ship-review.md` → created [[wiki/decisions/hvn-balance-pr70-no-ship]]
- Ingested: `ai-agents/sprints/plan-sprint-4.md` → updated [[wiki/decisions/sprint-4]]
- Ingested: `ai-agents/tasks/cancelled/s4-nations-balance-task.md` → updated [[wiki/decisions/cancelled-tasks]]
- Ingested: `ai-agents/tasks/done/s4-tutorial-reduce-bots.md` → created [[wiki/tasks/tutorial-reduce-bots]]
- Skipped (already covered): `ai-agents/tasks/backlog/s4-tutorial-reduce-bots.md` — backlog files are not ingest-worthy in `wiki-sync`; the completed task file was processed instead

## 2026-04-18 — lint
- Issues found: 2
- Issues fixed: 2
- Issues flagged for human review: 0
- Fixed stale `src/...:line` source references in [[wiki/systems/match-logging]]; index coverage, wikilinks, backlinks, and required page templates all validated clean

## 2026-04-18 — ingest
- Ingested: `ai-agents/tasks/done/sprint4-investigation-player-store.md`, `ai-agents/knowledge-base/sprint4-player-profile-store-findings.md` → created [[wiki/tasks/player-profile-store-investigation]]; updated [[wiki/decisions/sprint-4]]

## 2026-04-18 — ingest
- Ingested: `ai-agents/tasks/done/sprint4-investigation-yandex-payments.md`, `ai-agents/knowledge-base/sprint4-yandex-payments-findings.md` → created [[wiki/tasks/yandex-payments-investigation]]; updated [[wiki/decisions/sprint-4]]

## 2026-04-19 — ingest
- Ingested: `ai-agents/knowledge-base/geoconflict-overview.md` → updated [[wiki/systems/game-overview]]

## 2026-04-19 — ingest
- Ingested: `ai-agents/knowledge-base/announcements-system-guide.md` → created [[wiki/features/announcements]]

## 2026-04-19 — ingest
- Ingested: `ai-agents/knowledge-base/analytics-event-reference.md` → updated [[wiki/systems/analytics]]
- Ingested: `ai-agents/knowledge-base/announcements-system-guide.md` → updated [[wiki/features/announcements]]

## 2026-04-19 — ingest
- Sync window: 1e857a0432d72de4a9e006b0f7e2cd51ace40bd6 → HEAD (9090a390027b748eba242affc07c0d29333dd285)
- Changed source files detected: 13
- Ingested: `ai-agents/tasks/done/8d-a-task-global-announcements.md` → created [[wiki/tasks/global-announcements]]; updated [[wiki/features/announcements]], [[wiki/decisions/sprint-2]]
- Skipped (already covered): `ai-agents/knowledge-base/analytics-event-reference.md` → current content already reflected in [[wiki/systems/analytics]]
- Skipped (already covered): `ai-agents/knowledge-base/announcements-system-guide.md` → current content already reflected in [[wiki/features/announcements]]
- Skipped (already covered): `ai-agents/knowledge-base/geoconflict-overview.md` → current content already reflected in [[wiki/systems/game-overview]]
- Skipped (already covered): `ai-agents/knowledge-base/sprint4-player-profile-store-findings.md` and `ai-agents/tasks/done/sprint4-investigation-player-store.md` → current content already reflected in [[wiki/tasks/player-profile-store-investigation]] and [[wiki/decisions/sprint-4]]
- Skipped (already covered): `ai-agents/knowledge-base/sprint4-yandex-payments-findings.md` and `ai-agents/tasks/done/sprint4-investigation-yandex-payments.md` → current content already reflected in [[wiki/tasks/yandex-payments-investigation]] and [[wiki/decisions/sprint-4]]
- Skipped (already covered): `ai-agents/sprints/plan-sprint-4.md` → current content already reflected in [[wiki/decisions/sprint-4]]
- Skipped (not ingest-worthy): `ai-agents/tasks/backlog/s4-email-subscribe-task.md`, `ai-agents/tasks/backlog/s4-legal-vat-investigation.md` — backlog files are not yet ready for wiki task pages

## 2026-04-19 — lint
- Issues found: 3
- Issues fixed: 3
- Issues flagged for human review: 0
- Fixed three backlink gaps: Sprint 4 now links back to announcements, Flashist init links back to the Yandex payments investigation, and the player-profile investigation links back to the parallel payments investigation

## 2026-04-20 — ingest
- Sync window: 9090a390027b748eba242affc07c0d29333dd285 → HEAD (9cff2b65036320c6ed505ba7ae714a26c84ef52e)
- Changed source files detected: 2
- Ingested: `ai-agents/knowledge-base/analytics-event-reference.md` → updated [[wiki/systems/analytics]]
- Ingested: `ai-agents/tasks/done/s4-email-subscribe-task.md` → created [[wiki/tasks/email-subscribe-modal]]; updated [[wiki/decisions/sprint-4]], [[wiki/features/feedback-button]], [[wiki/systems/analytics]]

## 2026-04-20 — lint
- Issues found: 0
- Issues fixed: 0
- Issues flagged for human review: 0
- Full index/schema audit passed: 42 indexed pages, 42 on-disk pages, with no broken targets, stale path references, backlink gaps, or template violations detected

## 2026-04-21 — ingest
- Ingested: `ai-agents/knowledge-base/security-vps-credential-leak-postmortem.md` → created [[wiki/decisions/vps-credential-leak-response]]
- Ingested: `ai-agents/knowledge-base/security-vps-credential-leak-postmortem.md` → updated [[wiki/systems/telemetry]]

## 2026-04-21 — ingest
- Ingested: `docs/security/registry-image-policy.md` → created [[wiki/decisions/registry-image-policy]]

## 2026-04-21 — ingest
- Sync window: `9cff2b65036320c6ed505ba7ae714a26c84ef52e` → HEAD (`89e3d81c687a3207ec137dae97e3a1df113553ae`)
- Changed source files detected: 23
- Ingested: `ai-agents/tasks/done/sec00-incident-index.md` → created [[wiki/tasks/incident-response-index]]; updated [[wiki/decisions/vps-credential-leak-response]]
- Ingested: `ai-agents/tasks/done/sec01-immediate-containment.md` → created [[wiki/tasks/immediate-containment]]; updated [[wiki/decisions/vps-credential-leak-response]]
- Ingested: `ai-agents/tasks/done/sec02-registry-image-exposure-audit.md` → created [[wiki/tasks/registry-image-audit]]; updated [[wiki/decisions/vps-credential-leak-response]], [[wiki/decisions/registry-image-policy]]
- Ingested: `ai-agents/tasks/done/sec03-vps-access-audit-and-hardening.md` → created [[wiki/tasks/vps-access-hardening]]; updated [[wiki/decisions/vps-credential-leak-response]]
- Ingested: `ai-agents/tasks/done/sec04-repo-build-context-hardening.md` → created [[wiki/tasks/repo-build-context-hardening]]; updated [[wiki/decisions/vps-credential-leak-response]]
- Ingested: `ai-agents/tasks/done/sec05-deployment-credential-model-hardening.md` → created [[wiki/tasks/deployment-credential-hardening]]; updated [[wiki/decisions/vps-credential-leak-response]]
- Ingested: `ai-agents/tasks/done/sec06-clean-rebuild-redeploy-and-validation.md` → created [[wiki/tasks/clean-redeploy-validation]]; updated [[wiki/decisions/vps-credential-leak-response]]
- Ingested: `ai-agents/tasks/done/sec07-postmortem-wiki-and-follow-ups.md` → created [[wiki/tasks/incident-postmortem-followups]]; updated [[wiki/decisions/vps-credential-leak-response]], [[wiki/decisions/registry-image-policy]]
- Ingested: `ai-agents/tasks/done/sec08-ci-docker-secret-boundary-check.md` → created [[wiki/tasks/docker-secret-boundary-check]]; updated [[wiki/tasks/incident-postmortem-followups]], [[wiki/decisions/vps-credential-leak-response]]
- Ingested: `ai-agents/tasks/done/sec09-registry-visibility-and-image-retention-policy.md` → created [[wiki/tasks/registry-image-policy-followup]]; updated [[wiki/tasks/incident-postmortem-followups]], [[wiki/decisions/vps-credential-leak-response]], [[wiki/decisions/registry-image-policy]]
- Skipped (already covered): `ai-agents/knowledge-base/security-vps-credential-leak-postmortem.md` — current content already reflected in [[wiki/decisions/vps-credential-leak-response]] and [[wiki/systems/telemetry]]
- Skipped (not ingest-worthy): `ai-agents/tasks/backlog/sec00-incident-index.md`, `ai-agents/tasks/backlog/sec01-immediate-containment.md`, `ai-agents/tasks/backlog/sec02-registry-image-exposure-audit.md`, `ai-agents/tasks/backlog/sec03-vps-access-audit-and-hardening.md`, `ai-agents/tasks/backlog/sec04-repo-build-context-hardening.md`, `ai-agents/tasks/backlog/sec05-deployment-credential-model-hardening.md`, `ai-agents/tasks/backlog/sec06-clean-rebuild-redeploy-and-validation.md`, `ai-agents/tasks/backlog/sec07-postmortem-wiki-and-follow-ups.md`, `ai-agents/tasks/backlog/sec08-ci-docker-secret-boundary-check.md`, `ai-agents/tasks/backlog/sec09-registry-visibility-and-image-retention-policy.md`, `ai-agents/tasks/backlog/sec10-remove-password-deploy-fallbacks.md`, `ai-agents/tasks/backlog/sec11-secret-management-beyond-env-files.md` — backlog files are not eligible for `wiki-sync`

## 2026-04-21 — ingest
- Sync window: `89e3d81c687a3207ec137dae97e3a1df113553ae` → HEAD (`97ff570e508164df8d5ec2a12a959102cd9d1da9`)
- Changed source files detected: 1
- Ingested: `ai-agents/knowledge-base/geoconflict-producer-knowledge-base.md` → created [[wiki/systems/project-operations]]; updated [[wiki/systems/game-overview]], [[wiki/systems/analytics]], [[wiki/systems/telemetry]], [[wiki/decisions/product-strategy]], [[wiki/decisions/sprint-4]]

## 2026-04-21 — restructure
- Reorganized producer guidance from `ai-agents/knowledge-base/geoconflict-producer-knowledge-base.md` into dedicated [[wiki/systems/producer-workflow]]
- Updated index entry and backlinks in [[wiki/systems/project-operations]], [[wiki/systems/analytics]], [[wiki/decisions/product-strategy]], and [[wiki/decisions/sprint-4]]

## 2026-04-21 — lint
- Issues found: 2
- Issues fixed: 2
- Issues flagged for human review: 0
- Fixed two backlink gaps by linking [[wiki/systems/game-overview]] back to [[wiki/decisions/vps-credential-leak-response]] and [[wiki/decisions/registry-image-policy]]; index coverage, metadata fields, and source-path references all validated clean

## 2026-04-22 — ingest
- Sync window: `97ff570e508164df8d5ec2a12a959102cd9d1da9` → HEAD (`5c01322634ccd38c80c68dce10b3c4a386ce809d`)
- Changed source files detected: 14
- Ingested: `ai-agents/sprints/done/plan-sprint-3.md` → updated [[wiki/decisions/sprint-3]]
- Ingested: `ai-agents/sprints/plan-sprint-4.md` → updated [[wiki/decisions/sprint-4]]
- Ingested: `ai-agents/tasks/done/s4-legal-vat-investigation.md` → created [[wiki/tasks/legal-vat-investigation]]; updated [[wiki/decisions/sprint-4]]
- Ingested: `ai-agents/tasks/done/s4-start-screen-redesign-investigation.md` → created [[wiki/tasks/start-screen-redesign-investigation]]; updated [[wiki/decisions/sprint-4]]
- Skipped (not ingest-worthy): `ai-agents/tasks/backlog/8d-b-task-personal-inbox.md`, `ai-agents/tasks/backlog/s4-citizenship-earned.md`, `ai-agents/tasks/backlog/s4-citizenship-paid.md`, `ai-agents/tasks/backlog/s4-citizenship-xp-progress-ui.md`, `ai-agents/tasks/backlog/s4-legal-vat-investigation.md`, `ai-agents/tasks/backlog/s4-player-profile-store-impl.md`, `ai-agents/tasks/backlog/s4-start-screen-redesign-impl.md`, `ai-agents/tasks/backlog/s4-start-screen-redesign-investigation.md`, `ai-agents/tasks/backlog/s4-yandex-catalog-registration.md`, `ai-agents/tasks/backlog/s4-yandex-payments-impl.md` — backlog files are not eligible for `wiki-sync`

## 2026-04-22 — lint
- Issues found: 1
- Issues fixed: 1
- Issues flagged for human review: 0
- Fixed one backlink gap by linking [[wiki/tasks/global-announcements]] back to [[wiki/decisions/sprint-4]]; targeted changed-page link audit otherwise passed

## 2026-04-22 — lint
- Issues found: 4
- Issues fixed: 4
- Issues flagged for human review: 0
- Fixed two decision-page schema heading mismatches, one stale cancelled-task source path, and one stale Sprint 4 threshold note; full index/link/source-path audit passed

## 2026-04-22 — lint
- Issues found: 10
- Issues fixed: 10
- Issues flagged for human review: 0
- Normalized 10 decision-page `Date` fields to schema-compliant `YYYY-MM-DD` values using git history; full structural/link/source-path audit passed

## 2026-04-22 — lint
- Issues found: 0
- Issues fixed: 0
- Issues flagged for human review: 0
- Full structural/link/source-path audit passed; no new issues beyond the existing intentional warning in [[wiki/systems/match-logging]]

## 2026-04-24 — ingest
- Sync window: `5c01322634ccd38c80c68dce10b3c4a386ce809d` → HEAD (`33de62b78f9994165cbb91fecbedfa8f45cbe7f6`)
- Changed source files detected: 1
- Skipped (already covered): `ai-agents/sprints/plan-sprint-4.md` — current XP-based Sprint 4 framing is already reflected in [[wiki/decisions/sprint-4]]

## 2026-04-25 — ingest
- Sync window: `33de62b78f9994165cbb91fecbedfa8f45cbe7f6` → HEAD (`f569e78954f0290ff9ff20b2c75c2334f7eb959f`)
- Changed source files detected: 3
- Ingested: `ai-agents/knowledge-base/analytics-event-reference.md` → updated [[wiki/systems/analytics]]
- Ingested: `ai-agents/sprints/plan-sprint-4.md` → updated [[wiki/decisions/sprint-4]]
- Skipped (not ingest-worthy): `ai-agents/tasks/backlog/s4-telegram-link.md` — backlog files do not get wiki task pages during `wiki-sync`

## 2026-04-28 — ingest
- Sync window: `f569e78954f0290ff9ff20b2c75c2334f7eb959f` → HEAD (`3060792ef4fb87562d03e6a1cbb08e09e884da46`)
- Changed source files detected: 2
- Skipped (already covered): `ai-agents/knowledge-base/analytics-event-reference.md` — current wiki already reserves only `UI:Tap:TelegramLinkStartScreen` and `UI:Tap:TelegramLinkGameEnd` in [[wiki/systems/analytics]]
- Skipped (already covered): `ai-agents/sprints/plan-sprint-4.md` — current Sprint 4 page already lists Telegram Channel Link as start-screen and game-end only in [[wiki/decisions/sprint-4]]

## 2026-04-28 — lint
- Issues found: 2
- Issues fixed: 2
- Issues flagged for human review: 0
- Fixed two stale/unqualified task filename references for the feedback match-ID replacement; full index/schema/link/source-path audit passed, with only the pre-existing [[wiki/systems/match-logging]] line-number warning remaining.

## 2026-04-28 — ingest
- Ingested: `ai-agents/knowledge-base/analytics-event-reference.md` → updated [[wiki/systems/analytics]]

## 2026-04-28 — ingest
- Ingested: `ai-agents/knowledge-base/server-match-logging-state.md` → updated [[wiki/systems/match-logging]]

## 2026-04-29 — ingest
- Ingested: `ai-agents/knowledge-base/s4-missions-difficulty-findings.md` → created [[wiki/tasks/missions-difficulty-investigation]]; updated [[wiki/features/tutorial]], [[wiki/systems/analytics]], [[wiki/decisions/sprint-4]]

## 2026-04-29 — ingest
- Ingested: `ai-agents/knowledge-base/s4-missions-difficulty-findings.md` follow-up mission map ordering implementation → updated [[wiki/tasks/missions-difficulty-investigation]]

## 2026-04-29 — ingest
- Ingested: zero-nation mission map exclusion follow-up → updated `ai-agents/knowledge-base/s4-missions-difficulty-findings.md` and [[wiki/tasks/missions-difficulty-investigation]]

## 2026-04-29 — ingest
- Ingested: Medium nation ramp tuning follow-up (`floor(level / 5)`) → updated `ai-agents/knowledge-base/s4-missions-difficulty-findings.md` and [[wiki/tasks/missions-difficulty-investigation]]

## 2026-04-29 — ingest
- Ingested: generic-bot difficulty clarification → updated `ai-agents/knowledge-base/s4-missions-difficulty-findings.md` and [[wiki/tasks/missions-difficulty-investigation]]

## 2026-04-29 — ingest
- Sync window: `3060792ef4fb87562d03e6a1cbb08e09e884da46` → HEAD (`b9d7f1071341c2259669aadf772bce548dcac3f9`)
- Changed source files detected: 14
- Ingested: `ai-agents/tasks/done/s4-solo-win-condition-fix.md` → created [[wiki/tasks/solo-win-condition-fix]]; updated [[wiki/systems/analytics]], [[wiki/systems/match-logging]], [[wiki/systems/execution-pipeline]], [[wiki/systems/game-loop]], [[wiki/decisions/sprint-4]]
- Ingested: `ai-agents/tasks/done/s4-telegram-link.md` → created [[wiki/tasks/telegram-link]]; updated [[wiki/systems/analytics]], [[wiki/tasks/email-subscribe-modal]], [[wiki/decisions/sprint-4]]
- Ingested: `ai-agents/tasks/done/s4-missions-difficulty-investigation.md` + `ai-agents/knowledge-base/s4-missions-difficulty-findings.md` → updated [[wiki/tasks/missions-difficulty-investigation]], [[wiki/decisions/sprint-4]]
- Ingested: `ai-agents/knowledge-base/analytics-event-reference.md` → updated [[wiki/systems/analytics]]
- Ingested: `ai-agents/sprints/plan-sprint-4.md` → updated [[wiki/decisions/sprint-4]]
- Skipped (already covered): `ai-agents/knowledge-base/server-match-logging-state.md` — current content already reflected in [[wiki/systems/match-logging]]
- Skipped (not ingest-worthy): `ai-agents/tasks/backlog/s4-feedback-modal-space-key.md`, `ai-agents/tasks/backlog/s4-missions-difficulty-investigation.md`, `ai-agents/tasks/backlog/s4-nuke-trajectory-visibility.md`, `ai-agents/tasks/backlog/s4-solo-win-condition-fix.md`, `ai-agents/tasks/backlog/s4-teams-mode-max-teams.md`, `ai-agents/tasks/backlog/s4-vk-link.md` — backlog files are not eligible for `wiki-sync`
- Skipped (not a sprint plan ingest): `ai-agents/sprints/sprint-backlog.md` — no-sprint holding list, no completed task or sprint decision page created

## 2026-04-29 — ingest
- Ingested: `ai-agents/tasks/backlog/s4-vk-link.md` → created [[wiki/tasks/vk-link]]; updated [[wiki/systems/analytics]], [[wiki/tasks/telegram-link]], [[wiki/decisions/sprint-4]]

## 2026-04-29 — ingest
- Ingested: VK link real URL follow-up (`https://vk.com/gameworldwar`) → updated [[wiki/tasks/vk-link]], [[wiki/decisions/sprint-4]]

## 2026-04-29 — ingest
- Ingested: `ai-agents/tasks/done/s4-nuke-trajectory-visibility.md` → created [[wiki/tasks/nuke-trajectory-visibility]]; updated [[wiki/systems/rendering]]

## 2026-04-30 — ingest
- Sync window: `b9d7f1071341c2259669aadf772bce548dcac3f9` → HEAD (`a033288a638b2444c4512dc6b5e5e516957c8e79`)
- Changed source files detected: 13
- Ingested: `ai-agents/tasks/done/s4-teams-mode-max-teams.md` → created [[wiki/tasks/teams-mode-max-teams]]; updated [[wiki/decisions/sprint-4]], [[wiki/systems/game-overview]]
- Ingested: `ai-agents/knowledge-base/mentor-monetization-analytics-spec.md` → created [[wiki/tasks/monetization-analytics-spec]]; updated [[wiki/systems/analytics]], [[wiki/decisions/sprint-4]]
- Ingested: `ai-agents/knowledge-base/analytics-event-reference.md` → updated [[wiki/systems/analytics]]
- Ingested: `ai-agents/tasks/done/s4-vk-link.md` → updated [[wiki/tasks/vk-link]]
- Ingested: `ai-agents/tasks/done/s4-nuke-trajectory-visibility.md` → updated [[wiki/tasks/nuke-trajectory-visibility]], [[wiki/decisions/sprint-4]]
- Skipped (not ingest-worthy): `ai-agents/tasks/backlog/analytics-p0-match-lifecycle.md`, `ai-agents/tasks/backlog/analytics-p0-session-enrichment.md`, `ai-agents/tasks/backlog/analytics-p1-ad-impression-tier.md`, `ai-agents/tasks/backlog/analytics-p1-citizenship-funnel.md`, `ai-agents/tasks/backlog/s4-citizenship-earned.md`, `ai-agents/tasks/backlog/s4-citizenship-paid.md`, `ai-agents/tasks/backlog/s4-citizenship-xp-progress-ui.md`, `ai-agents/tasks/backlog/s4-start-screen-redesign-impl.md` — backlog files are not eligible for `wiki-sync`

## 2026-04-30 — lint
- Issues found: 1
- Issues fixed: 1
- Issues flagged for human review: 0
- Re-verified stale `GameServer.ts` line references in [[wiki/systems/match-logging]] and removed the resolved lint warning; structural, index, backlink, orphan, and source-path checks passed.

## 2026-04-30 — ingest
- Ingested: `ai-agents/knowledge-base/analytics-event-reference.md` → updated [[wiki/systems/analytics]]

## 2026-04-30 — ingest
- Ingested: `ai-agents/knowledge-base/analytics-event-reference.md` reconnect/replay guard follow-up → updated [[wiki/systems/analytics]]

## 2026-04-30 — ingest
- Sync window: `a033288a638b2444c4512dc6b5e5e516957c8e79` → HEAD (`53205390e64866bcfa73b72fffd8a4e6d7140916`)
- Changed source files detected: 5
- Ingested: `ai-agents/knowledge-base/analytics-event-reference.md` → updated [[wiki/systems/analytics]]
- Ingested: `ai-agents/tasks/done/analytics-p0-game-mode-segmentation.md` → created [[wiki/tasks/analytics-p0-game-mode-segmentation]]; updated [[wiki/systems/analytics]], [[wiki/decisions/sprint-4]]
- Skipped (not ingest-worthy): `ai-agents/tasks/backlog/analytics-p0-game-mode-segmentation.md`, `ai-agents/tasks/backlog/analytics-p0-match-duration.md`, `ai-agents/tasks/backlog/analytics-p0-spawn-confirmation.md` — backlog files are not eligible for `wiki-sync`

## 2026-04-30 — lint
- Issues found: 1
- Issues fixed: 1
- Issues flagged for human review: 0
- Fixed one stale `Worker.ts` line reference in [[wiki/systems/match-logging]]; full structural, index, backlink, orphan, and exact source-path checks passed for 66 pages.

## 2026-04-30 — ingest
- Ingested: `ai-agents/knowledge-base/analytics-event-reference.md` → updated [[wiki/systems/analytics]]

## 2026-04-30 — ingest
- Sync window: `53205390e64866bcfa73b72fffd8a4e6d7140916` → HEAD (`30a232eb76e62cbeeae6dd188286e0210f411e1a`)
- Changed source files detected: 2
- Ingested: `ai-agents/tasks/done/analytics-p0-spawn-confirmation.md` → created [[wiki/tasks/analytics-p0-spawn-confirmation]]; updated [[wiki/systems/analytics]]
- Ingested: `ai-agents/knowledge-base/analytics-event-reference.md` → updated [[wiki/systems/analytics]]
- Skipped (already covered): none

## 2026-04-30 — ingest
- Ingested: `ai-agents/tasks/done/analytics-p0-match-duration.md` → created [[wiki/tasks/analytics-p0-match-duration]]; updated [[wiki/systems/analytics]], [[wiki/decisions/sprint-4]]

## 2026-05-02 — ingest
- Sync window: `30a232eb76e62cbeeae6dd188286e0210f411e1a` → HEAD (`a5568a3255440662403231d251f3490fc520be68`)
- Changed source files detected: 7
- Ingested: `ai-agents/tasks/done/analytics-p0-player-days-played.md` → created [[wiki/tasks/analytics-p0-player-days-played]]; updated [[wiki/systems/analytics]], [[wiki/decisions/sprint-4]]
- Ingested: `ai-agents/knowledge-base/analytics-event-reference.md` → updated [[wiki/systems/analytics]]
- Skipped (already covered): `ai-agents/tasks/done/analytics-p0-match-duration.md` — current wiki page and backlinks were already created in the 2026-04-30 manual ingest
- Skipped (not ingest-worthy): `ai-agents/tasks/backlog/analytics-p0-player-days-played.md`, `ai-agents/tasks/backlog/s4-win-check-multiplayer-regression-investigation.md`, `ai-agents/tasks/backlog/analytics-p0-session-match-count.md`, `ai-agents/tasks/backlog/analytics-p0-yandex-login-status.md` — backlog files are not eligible for `wiki-sync`

## 2026-05-02 — ingest
- Sync window: `a5568a3255440662403231d251f3490fc520be68` → HEAD (`bfb764f7cf9fd1c51ac630cdca223a834e929d80`)
- Changed source files detected: 2
- Ingested: `ai-agents/tasks/done/analytics-p0-yandex-login-status.md` → created [[wiki/tasks/analytics-p0-yandex-login-status]]; updated [[wiki/systems/analytics]], [[wiki/systems/flashist-init]], [[wiki/decisions/sprint-4]]
- Ingested: `ai-agents/knowledge-base/analytics-event-reference.md` → updated [[wiki/systems/analytics]]
- Skipped (already covered): none

## 2026-05-03 — ingest
- Sync window: `bfb764f7cf9fd1c51ac630cdca223a834e929d80` → HEAD (`425be224a054ba027053667f3898d0a7227aa361`)
- Changed source files detected: 3
- Ingested: `ai-agents/tasks/done/analytics-p0-session-match-count.md` → created [[wiki/tasks/analytics-p0-session-match-count]]; updated [[wiki/systems/analytics]], [[wiki/tasks/analytics-p0-yandex-login-status]]
- Ingested: `ai-agents/knowledge-base/analytics-event-reference.md` → updated [[wiki/systems/analytics]] (Session:MatchesPlayed added to sequence; session start sequence updated)
- Skipped (not ingest-worthy): `ai-agents/tasks/backlog/streamer-program.md` — backlog file, not eligible for `wiki-sync`

## 2026-05-03 — lint
- Issues found: 6
- Issues fixed: 6
- Issues flagged for human review: 0
- Fixed 5 missing bidirectional back-links (flashist-init, monetization-analytics-spec, analytics-p0-game-mode-segmentation, sprint-4 ×2) and updated stale session-start-sequence task page to include Session:MatchesPlayed before Session:Start

## 2026-05-03 — lint
- Issues found: 1
- Issues fixed: 1
- Issues flagged for human review: 0
- Fixed one-way link introduced by previous lint: session-start-sequence → analytics-p0-session-match-count lacked the reverse back-link

## 2026-05-05 — ingest
- Sync window: `425be224a054ba027053667f3898d0a7227aa361` → HEAD (`79afbc7c3a6cf99aaa7a57f48502e5228d88eb36`)
- Changed source files detected: 5
- Ingested: `ai-agents/sprints/plan-sprint-4b.md` → created [[wiki/decisions/sprint-4b]]; updated [[wiki/decisions/product-strategy]], [[wiki/decisions/sprint-4]], [[wiki/decisions/sprint-5]], [[wiki/systems/project-operations]], [[wiki/systems/producer-workflow]]
- Skipped (not ingest-worthy): `ai-agents/tasks/backlog/sprint4b-compact-map-rotation.md`, `ai-agents/tasks/backlog/sprint4b-duos-trios-quads.md`, `ai-agents/tasks/backlog/sprint4b-mini-mode-investigation.md`, `ai-agents/tasks/backlog/sprint4b-weird-setting-modifier.md` — backlog files are not eligible for `wiki-sync`

## 2026-05-05 — lint
- Issues found: 1
- Issues fixed: 1
- Issues flagged for human review: 0
- Fixed one missing backlink from [[wiki/decisions/sprint-4]] to [[wiki/tasks/analytics-p0-match-duration]]; full structural, index, backlink, orphan, and source-path checks passed for 72 pages.

## 2026-05-05 — ingest
- Ingested: `ai-agents/knowledge-base/sprint4b-mini-mode-findings.md` → created [[wiki/tasks/sprint4b-mini-mode-investigation]]; updated [[wiki/decisions/sprint-4b]], [[wiki/features/ai-players]], [[wiki/tasks/teams-mode-max-teams]]

## 2026-05-05 — ingest
- Updated: `ai-agents/knowledge-base/sprint4b-mini-mode-findings.md` and [[wiki/tasks/sprint4b-mini-mode-investigation]] to record that compact water-centered nation coordinates are accepted as non-blocking spawn-distribution risks, not map exclusions.

## 2026-05-05 — ingest
- Sync window: `79afbc7c3a6cf99aaa7a57f48502e5228d88eb36` → HEAD (`980493298860097205308d0f7488dbdf57f9c80e`)
- Changed source files detected: 2
- Ingested: `ai-agents/tasks/done/sprint4b-mini-mode-investigation.md` → updated [[wiki/tasks/sprint4b-mini-mode-investigation]]
- Ingested: `ai-agents/knowledge-base/sprint4b-mini-mode-findings.md` → updated [[wiki/tasks/sprint4b-mini-mode-investigation]]
- Skipped (already covered): none

## 2026-05-05 — ingest
- Ingested: `ai-agents/tasks/done/sprint4b-duos-trios-quads.md` → created [[wiki/tasks/sprint4b-duos-trios-quads]]; updated [[wiki/decisions/sprint-4b]], [[wiki/features/ai-players]], [[wiki/tasks/sprint4b-mini-mode-investigation]], [[wiki/tasks/teams-mode-max-teams]]

## 2026-05-05 — ingest
- Ingested: `ai-agents/tasks/done/sprint4b-duos-trios-quads.md` → updated [[wiki/tasks/sprint4b-duos-trios-quads]] to record singleplayer/private lobby UI exposure and the unchanged low-participant limitation

## 2026-05-05 — ingest
- Ingested: `ai-agents/knowledge-base/clans-system-findings.md` → created [[wiki/systems/clans]], created [[wiki/tasks/investigate-clans-system]]; updated [[wiki/decisions/sprint-5]], [[wiki/tasks/sprint4b-duos-trios-quads]], index.md

## 2026-05-05 — lint
- Issues found: 3
- Issues fixed: 3
- Issues flagged for human review: 0
- Stale claim: game-overview listed Duos/Trios/Quads as "Disabled" in two places — updated to reflect Sprint 4b re-enable; fixed two one-way links (sprint-5 and sprint4b-duos-trios-quads both now link back to investigate-clans-system)

## 2026-05-05 — sync
- Sync window: `980493298860097205308d0f7488dbdf57f9c80e` → HEAD (`62b460292ac07c05cf3c79295a976e2c43dcd42e`)
- Changed source files detected: 4
- Skipped (already covered): `ai-agents/knowledge-base/clans-system-findings.md` — [[wiki/systems/clans]] already comprehensive from prior manual ingest
- Skipped (already covered): `ai-agents/tasks/done/sprint4b-duos-trios-quads.md` — [[wiki/tasks/sprint4b-duos-trios-quads]] already up to date
- Updated: `ai-agents/tasks/done/investigate-clans-system.md` → fixed stale source path in [[wiki/tasks/investigate-clans-system]] (`backlog/` → `done/`)
- Skipped (not ingest-worthy): `ai-agents/tasks/backlog/investigate-clans-system.md` — backlog file

## 2026-05-06 — ingest
- Ingested: `ai-agents/tasks/done/sprint4b-compact-map-rotation.md` → created [[wiki/tasks/sprint4b-compact-map-rotation]]; updated [[wiki/decisions/sprint-4b]], [[wiki/tasks/sprint4b-mini-mode-investigation]], index.md

## 2026-05-06 — correction
- Reverted premature task-file move and wiki task ingest for `ai-agents/tasks/backlog/sprint4b-compact-map-rotation.md`; task remains in backlog until human testing/verification moves it to done.

## 2026-05-06 — ingest
- Sync window: `62b460292ac07c05cf3c79295a976e2c43dcd42e` → HEAD (`2d47933a26471929b417f617c57b88c66d5f0c85`)
- Changed source files detected: 1
- Ingested: `ai-agents/tasks/done/sprint4b-compact-map-rotation.md` → created [[wiki/tasks/sprint4b-compact-map-rotation]]; updated [[wiki/decisions/sprint-4b]], [[wiki/tasks/sprint4b-mini-mode-investigation]], index.md
- Skipped (already covered): none

## 2026-05-06 — lint
- Issues found: 5
- Issues fixed: 5
- Issues flagged for human review: 0
- Fixed two one-way backlinks (`systems/clans` ↔ `systems/execution-pipeline`, `systems/game-overview` ↔ `tasks/sprint4b-duos-trios-quads`) and normalized stale-looking source references with line ranges in the clans pages.

## 2026-05-06 — ingest
- Sync window: `2d47933a26471929b417f617c57b88c66d5f0c85` → HEAD (`37b1beb37c02216d1613c09733c808affdb11a89`)
- Changed source files detected: 3
- Ingested: `ai-agents/sprints/done/plan-sprint-4b.md` → updated [[wiki/decisions/sprint-4b]], index.md
- Ingested: `ai-agents/tasks/done/sprint4b-weird-setting-modifier.md` → created [[wiki/tasks/sprint4b-weird-setting-modifier]]; updated [[wiki/decisions/sprint-4b]], [[wiki/tasks/sprint4b-compact-map-rotation]], index.md
- Skipped (already covered): `ai-agents/sprints/plan-sprint-4b.md` — renamed to `ai-agents/sprints/done/plan-sprint-4b.md` and ingested from the done path

## 2026-05-06 — lint
- Issues found: 0
- Issues fixed: 0
- Issues flagged for human review: 0
- Full structural, index, backlink, orphan, source-path, and targeted stale-wording checks passed for 78 indexed pages.

## 2026-05-07 — ingest
- Ingested: `ai-agents/knowledge-base/telemetry-recovery-hardening-2026-05-07.md` → updated [[wiki/systems/telemetry]]

## 2026-05-07 — ingest
- Ingested: `ai-agents/knowledge-base/telemetry-error-priorities-2026-05-07.md` → updated [[wiki/systems/telemetry]]

## 2026-05-07 — ingest
- Ingested: `ai-agents/knowledge-base/telemetry-retention-review-2026-05-07.md` → updated [[wiki/systems/telemetry]]

## 2026-05-07 — ingest
- Ingested: `ai-agents/knowledge-base/telemetry-retention-review-2026-05-07.md` → updated [[wiki/systems/telemetry]] with deploy-secret placeholder guard and retention row-count retry notes

## 2026-05-07 — ingest
- Ingested: `ai-agents/knowledge-base/telemetry-retention-review-2026-05-07.md` → updated [[wiki/systems/telemetry]] with separate 90-day metrics retention

## 2026-05-07 — ingest
- Ingested: `ai-agents/knowledge-base/telemetry-retention-review-2026-05-07.md` → updated [[wiki/systems/telemetry]] with PostgreSQL backup-pruning rationale

## 2026-05-07 — ingest
- Sync window: `37b1beb37c02216d1613c09733c808affdb11a89` → HEAD (`a7a7798dd8d337c930eed9ea9a289f94a578e672`)
- Changed source files detected: 4
- Skipped (already covered): `ai-agents/knowledge-base/telemetry-recovery-hardening-2026-05-07.md` — already ingested into [[wiki/systems/telemetry]] earlier on 2026-05-07
- Skipped (already covered): `ai-agents/knowledge-base/telemetry-error-priorities-2026-05-07.md` — already ingested into [[wiki/systems/telemetry]] earlier on 2026-05-07
- Skipped (already covered): `ai-agents/knowledge-base/telemetry-retention-review-2026-05-07.md` — already ingested into [[wiki/systems/telemetry]] earlier on 2026-05-07
- Skipped (not ingest-worthy): `ai-agents/tasks/backlog/ux-quick-message-access.md` — backlog task

## 2026-05-07 — lint
- Issues found: 2
- Issues fixed: 2
- Issues flagged for human review: 0
- Added missing canonical system pages for [[wiki/systems/configuration]] and [[wiki/systems/localization]], updated index entries, and added bidirectional links from related pages.

## 2026-05-07 — ingest
- Ingested: `ai-agents/tasks/backlog/s4c-fix-cosmetics-serving.md` → created [[wiki/tasks/cosmetics-serving]]; updated [[wiki/systems/telemetry]], index.md

## 2026-05-07 — ingest
- Ingested: `ai-agents/tasks/backlog/s4c-fix-cosmetics-serving.md` → updated [[wiki/tasks/cosmetics-serving]] with same-origin cosmetics fetch and local dev proxy notes

## 2026-05-07 — ingest
- Ingested: `ai-agents/tasks/backlog/s4c-fix-cosmetics-serving.md` → updated [[wiki/tasks/cosmetics-serving]] with worker-side local master cosmetics endpoint review fix

## 2026-05-07 — ingest
- Ingested: `ai-agents/tasks/backlog/s4c-fix-cosmetics-serving.md` → updated [[wiki/tasks/cosmetics-serving]] with `MASTER_INTERNAL_ORIGIN` override for worker cosmetics fetches

## 2026-05-07 — ingest
- Sync window: `a7a7798dd8d337c930eed9ea9a289f94a578e672` → HEAD (`a93739abe46faa7a3e2387498b73a090e28dd87c`)
- Changed source files detected: 7
- Ingested: `ai-agents/sprints/plan-sprint-4c.md` → created [[wiki/decisions/sprint-4c]]
- Skipped (not ingest-worthy): `ai-agents/tasks/backlog/s4c-fix-archive-endpoint.md`, `ai-agents/tasks/backlog/s4c-fix-cosmetics-serving.md`, `ai-agents/tasks/backlog/s4c-fix-local-server-hash-guard.md`, `ai-agents/tasks/backlog/s4c-investigate-lobby-map-fetch.md`, `ai-agents/tasks/backlog/s4c-investigate-null-id-errors.md`, `ai-agents/tasks/backlog/s4c-mobile-webgl-rendering.md` — backlog files are not ingested by wiki-sync; their scope is summarized through [[wiki/decisions/sprint-4c]]

## 2026-05-07 — ingest
- Sync window: `a93739abe46faa7a3e2387498b73a090e28dd87c` → HEAD (`866018fe6bec57ddde7f16ec3718c8bf29f94076`)
- Changed source files detected: 1
- Ingested: `ai-agents/tasks/done/s4c-fix-cosmetics-serving.md` → updated [[wiki/tasks/cosmetics-serving]], [[wiki/systems/configuration]]
- Skipped (already covered): none

## 2026-05-08 — ingest
- Sync window: `866018fe6bec57ddde7f16ec3718c8bf29f94076` → HEAD (`6b7ab395d34772e8a9f9d37488796393eda9fe31`)
- Changed source files detected: 1
- Ingested: `ai-agents/tasks/done/s4c-fix-local-server-hash-guard.md` → created [[wiki/tasks/local-server-hash-guard]]; updated [[wiki/systems/telemetry]], [[wiki/decisions/sprint-4c]], index.md
- Skipped (already covered): none

## 2026-05-08 — ingest
- Ingested: `ai-agents/knowledge-base/telemetry-clickhouse-system-log-retention-2026-05-08.md` → updated [[wiki/systems/telemetry]]

## 2026-05-09 — ingest
- Sync window: `6b7ab395d34772e8a9f9d37488796393eda9fe31` → HEAD (`2f8a4a178878ea6a88cea075ee7dcc54605bc589`)
- Changed source files detected: 4
- Ingested: `ai-agents/knowledge-base/plan-fix-archive-endpoint.md` → created [[wiki/tasks/archive-endpoint-failures]]; updated [[wiki/systems/match-logging]], [[wiki/systems/telemetry]], [[wiki/tasks/cosmetics-serving]], index.md
- Ingested: `ai-agents/sprints/plan-sprint-4c.md` → updated [[wiki/decisions/sprint-4c]]
- Skipped (already covered): `ai-agents/knowledge-base/telemetry-clickhouse-system-log-retention-2026-05-08.md` — already reflected in [[wiki/systems/telemetry]]
- Skipped (not ingest-worthy): `ai-agents/tasks/backlog/s4c-leaderboard-player-count.md` — backlog task; summarized through [[wiki/decisions/sprint-4c]]

## 2026-05-09 — lint
- Issues found: 0
- Issues fixed: 0
- Issues flagged for human review: 0
- Full wiki health-check passed: index/file coverage, required metadata, wiki-link resolution, backlinks, and local source-path references are clean.

## 2026-05-09 — ingest
- Sync window: `2f8a4a178878ea6a88cea075ee7dcc54605bc589` → HEAD (`4850f82bbd43267eb3c34c62639eb81d273649ad`)
- Changed source files detected: 1
- Ingested: `ai-agents/knowledge-base/GeoConflict-Licensing-Brief.md` → created [[wiki/decisions/licensing-compliance]]; updated [[wiki/systems/game-overview]], [[wiki/systems/project-operations]], [[wiki/decisions/product-strategy]], [[wiki/decisions/sprint-4]], [[wiki/tasks/legal-vat-investigation]], [[wiki/tasks/yandex-payments-investigation]], index.md
- Skipped (already covered): none

## 2026-05-10 — ingest
- Ingested: `ai-agents/knowledge-base/telemetry-clickhouse-file-log-hardening-2026-05-10.md` → updated [[wiki/systems/telemetry]]

## 2026-05-10 — ingest
- Ingested: `ai-agents/knowledge-base/telemetry-clickhouse-file-log-hardening-2026-05-10.md` → updated [[wiki/systems/telemetry]] with memory XML and forced config-application details

## 2026-05-11 — ingest
- Sync window: `4850f82bbd43267eb3c34c62639eb81d273649ad` → HEAD (`3e0f49f705845e6f62caec9e795d36fce30d028f`)
- Changed source files detected: 8
- Ingested: `ai-agents/knowledge-base/compact-map-click-interaction-findings.md` → created [[wiki/tasks/compact-map-click-interaction]]; updated [[wiki/systems/rendering]], [[wiki/tasks/sprint4b-compact-map-rotation]], [[wiki/tasks/sprint4b-mini-mode-investigation]], [[wiki/decisions/sprint-4c]], index.md
- Ingested: `ai-agents/knowledge-base/telemetry-clickhouse-file-log-hardening-2026-05-10.md` → already reflected in [[wiki/systems/telemetry]]
- Ingested: `ai-agents/sprints/plan-sprint-4.md` → updated [[wiki/decisions/sprint-4]]
- Ingested: `ai-agents/sprints/plan-sprint-4c.md` → updated [[wiki/decisions/sprint-4c]]
- Skipped (not ingest-worthy): `ai-agents/tasks/backlog/s4-licensing-asset-audit.md`, `ai-agents/tasks/backlog/s4c-fix-compact-map-boat-attack.md`, `ai-agents/tasks/backlog/s5-fix-compact-map-shore-generation.md`, `ai-agents/tasks/backlog/s6-new-maps-community-demand.md` — backlog tasks; summarized through sprint/decision pages where applicable

## 2026-06-01 — ingest
- Sync window: `3e0f49f705845e6f62caec9e795d36fce30d028f` → HEAD (`eeada17a5d26770ec729476c9148bd7c6f3d91fe`)
- Changed source files detected: 8
- Ingested: `ai-agents/knowledge-base/plan-fix-archive-endpoint.md` → updated [[wiki/tasks/archive-endpoint-failures]]; created [[wiki/decisions/archive-archival-strategy]]
- Ingested: `ai-agents/knowledge-base/report-archive-endpoint-task-split-2026-06-01.md` → updated [[wiki/decisions/archive-archival-strategy]], [[wiki/tasks/archive-endpoint-failures]]
- Ingested: `ai-agents/sprints/plan-sprint-4.md` → updated [[wiki/decisions/sprint-4]]
- Ingested: `ai-agents/sprints/plan-sprint-4c.md` → updated [[wiki/decisions/sprint-4c]]
- Skipped (not ingest-worthy): `ai-agents/tasks/backlog/s4-archive-s3-backed-citizen-gated.md`, `ai-agents/tasks/backlog/s4c-reduce-archive-telemetry-noise.md`, `ai-agents/tasks/backlog/content-hint-videos-production.md`, `ai-agents/tasks/backlog/s5-hint-videos-in-game.md` — backlog files are not ingested directly by wiki-sync; the archive split is summarized through the knowledge-base and sprint pages

## 2026-06-01 — ingest
- Sync window: `eeada17a5d26770ec729476c9148bd7c6f3d91fe` → HEAD (`8e9267e6d70eb348a5e46239f1f77edc71272c74`)
- Changed source files detected: 1
- Ingested: `ai-agents/tasks/done/s4c-reduce-archive-telemetry-noise.md` → updated [[wiki/tasks/archive-endpoint-failures]], [[wiki/systems/match-logging]], [[wiki/systems/telemetry]]
- Skipped (already covered): none

## 2026-06-02 — ingest
- Sync window: `8e9267e6d70eb348a5e46239f1f77edc71272c74` → HEAD (`dacab6de4a4ddd499cb1da553adb1087acbaa133`)
- Changed source files detected: 1
- Ingested: `ai-agents/tasks/done/s4c-leaderboard-player-count.md` → created [[wiki/tasks/leaderboard-player-count]]; updated [[wiki/decisions/sprint-4c]], [[wiki/systems/rendering]], [[wiki/features/ai-players]], index.md
- Skipped (already covered): none

## 2026-06-02 — ingest
- Sync window: `dacab6de4a4ddd499cb1da553adb1087acbaa133` → HEAD (`3c7e4ab87871dc1e4781eab87cd8c6b33bfd1c2f`)
- Changed source files detected: 1
- Ingested: `ai-agents/tasks/cancelled/s4c-fix-compact-map-boat-attack.md` → updated [[wiki/decisions/cancelled-tasks]], [[wiki/tasks/compact-map-click-interaction]]
- Skipped (already covered): none

## 2026-06-03 — ingest
- Sync window: `3c7e4ab87871dc1e4781eab87cd8c6b33bfd1c2f` → HEAD (`dd81922dcfa00c53e576154e9d8b847763988482`)
- Changed source files detected: 4
- Ingested: `ai-agents/sprints/plan-sprint-4c.md` → updated [[wiki/decisions/sprint-4c]], [[wiki/decisions/sprint-4b]], [[wiki/tasks/sprint4b-compact-map-rotation]], [[wiki/tasks/sprint4b-weird-setting-modifier]], [[wiki/tasks/compact-map-click-interaction]]
- Ingested: `ai-agents/tasks/done/s4c-disable-compact-public-maps.md` → created [[wiki/tasks/disable-compact-public-maps]]; updated [[wiki/decisions/sprint-4c]], [[wiki/decisions/sprint-4b]], [[wiki/tasks/sprint4b-compact-map-rotation]], [[wiki/tasks/sprint4b-weird-setting-modifier]], [[wiki/tasks/compact-map-click-interaction]], [[wiki/decisions/cancelled-tasks]], index.md
- Skipped (not ingest-worthy): `ai-agents/tasks/backlog/s4c-disable-compact-public-maps.md`, `ai-agents/tasks/backlog/s5-fix-compact-map-shore-generation.md` — backlog files are not ingested directly by wiki-sync; the completed Sprint 4c mitigation is represented by [[wiki/tasks/disable-compact-public-maps]]

## 2026-06-03 — ingest
- Sync window: `dd81922dcfa00c53e576154e9d8b847763988482` → HEAD (`d075db34fba931851f74a7982fa51f8909b1caf3`)
- Changed source files detected: 3
- Ingested: `ai-agents/sprints/plan-sprint-4c.md` → updated [[wiki/decisions/sprint-4c]], index.md
- Ingested: `ai-agents/sprints/sprint-backlog.md` → created [[wiki/decisions/sprint-backlog]]; updated [[wiki/decisions/product-strategy]], [[wiki/systems/project-operations]], [[wiki/systems/rendering]], [[wiki/tasks/mobile-quick-wins]], [[wiki/decisions/sprint-4c]], index.md
- Skipped (not ingest-worthy): `ai-agents/tasks/backlog/mobile-webgl-rendering.md` — backlog files are not ingested directly by wiki-sync; the deferral is summarized through [[wiki/decisions/sprint-backlog]] and [[wiki/decisions/sprint-4c]]

## 2026-06-04 — ingest
- Sync window: `d075db34fba931851f74a7982fa51f8909b1caf3` → HEAD (`510e9f156df286c7b1b30c550d978de895241a19`)
- Changed source files detected: 8
- Ingested: `ai-agents/knowledge-base/monitoring-alert-bot-findings-2026-06-04.md` → updated [[wiki/systems/telemetry]]
- Ingested: `ai-agents/knowledge-base/telemetry-server-incident-history-2026-06-03.md` → updated [[wiki/systems/telemetry]]
- Ingested: `ai-agents/knowledge-base/lobby-map-fetch-investigation-2026-06-03.md` → created [[wiki/tasks/s4c-investigate-lobby-map-fetch]]; updated [[wiki/systems/telemetry]], [[wiki/decisions/sprint-4c]], index.md
- Ingested: `ai-agents/tasks/done/s4c-investigate-lobby-map-fetch.md` → created/updated [[wiki/tasks/s4c-investigate-lobby-map-fetch]]; updated [[wiki/decisions/sprint-4c]], [[wiki/systems/telemetry]], index.md
- Ingested: `ai-agents/sprints/plan-sprint-4.md` → updated [[wiki/decisions/sprint-4]], index.md
- Ingested: `ai-agents/sprints/plan-sprint-4c.md` → updated [[wiki/decisions/sprint-4c]], index.md
- Skipped (not ingest-worthy): `ai-agents/tasks/backlog/s4-investigate-null-id-errors.md`, `ai-agents/tasks/backlog/s4c-enable-client-source-maps.md` — backlog files are not ingested directly by wiki-sync; the null-ID follow-up is summarized through [[wiki/decisions/sprint-4]] and source-map enablement through [[wiki/decisions/sprint-4c]]

## 2026-06-04 — lint
- Issues found: 0
- Issues fixed: 0
- Issues flagged for human review: 0
- Full wiki health-check passed: index/file coverage, required metadata, wiki-link resolution, backlinks, orphan scan, and local source-path references are clean.

## 2026-06-04 — ingest
- Sync window: `510e9f156df286c7b1b30c550d978de895241a19` → HEAD (`0cf324850b8d1bc0d171b1a2ed05cef764918ddc`)
- Changed source files detected: 1
- Ingested: `ai-agents/tasks/done/s4c-enable-client-source-maps.md` → created [[wiki/tasks/s4c-enable-client-source-maps]]; updated [[wiki/systems/telemetry]], [[wiki/decisions/sprint-4c]], [[wiki/decisions/sprint-4]], index.md
- Skipped (already covered): none

## 2026-06-06 — ingest
- Sync window: `0cf324850b8d1bc0d171b1a2ed05cef764918ddc` → HEAD (`ef4e4666b94b3e5b2dbde896d15fbce6fb793797`)
- Changed source files detected: 8
- Ingested: `ai-agents/tasks/done/hotfix-hf7-build-number.md` → created [[wiki/tasks/build-number-tracking]]; updated [[wiki/decisions/hotfix-post-sprint2]], [[wiki/systems/analytics]], [[wiki/systems/project-operations]], `wiki-vault/index.md`
- Ingested: `ai-agents/sprints/done/hotfix-post-sprint2.md` → updated [[wiki/decisions/hotfix-post-sprint2]]
- Ingested: `ai-agents/sprints/sprint-backlog.md` → updated [[wiki/decisions/sprint-backlog]], `wiki-vault/index.md`
- Ingested: `ai-agents/knowledge-base/geoconflict-producer-knowledge-base.md` → updated [[wiki/systems/analytics]], [[wiki/systems/project-operations]]
- Ingested: `ai-agents/sprints/plan-sprint-4c.md` → updated [[wiki/decisions/sprint-4c]]
- Skipped (already covered): `ai-agents/tasks/cancelled/hf11e-hotfix-build-number-automation.md` → already covered in [[wiki/decisions/cancelled-tasks]]; `ai-agents/tasks/backlog/monitoring-alert-bot-phase1.md`, `ai-agents/tasks/backlog/monitoring-alert-bot-phase2.md` → backlog files are not ingested directly by wiki-sync, summarized through [[wiki/decisions/sprint-backlog]]

## 2026-06-06 — lint
- Issues found: 2
- Issues fixed: 2
- Issues flagged for human review: 0
- Fixed two stale line references in [[wiki/systems/server-performance]] and [[wiki/systems/match-logging]]; structural, index, wikilink, backlink, orphan, source-path, and targeted stale-claim checks passed.

## 2026-06-11 — ingest
- Sync window: `ef4e4666b94b3e5b2dbde896d15fbce6fb793797` → HEAD (`459af8bc7e04daf4713f8983602c90e081122ca4`)
- Changed source files detected: 7
- Ingested: `ai-agents/sprints/plan-sprint-4.md` → updated [[wiki/decisions/sprint-4]]
- Ingested: `ai-agents/sprints/sprint-backlog.md` → updated [[wiki/decisions/sprint-backlog]]
- Ingested: `ai-agents/tasks/done/s4-feedback-modal-space-key.md` → created [[wiki/tasks/feedback-modal-space-key]]; updated [[wiki/features/feedback-button]], [[wiki/decisions/sprint-4]], `wiki-vault/index.md`
- Skipped (not ingest-worthy): `ai-agents/tasks/backlog/s4-start-screen-redesign-impl.md`, `ai-agents/tasks/backlog/bots-skip-sam-when-nukes-disabled.md`, `ai-agents/tasks/backlog/s4-postgres-backup-routine.md`, `ai-agents/tasks/backlog/worker-init-timeout-map-refetch.md` — backlog files are not ingested directly by wiki-sync; relevant backlog status is summarized through [[wiki/decisions/sprint-backlog]] and [[wiki/decisions/sprint-4]]

## 2026-06-11 — lint
- Issues found: 0
- Issues fixed: 0
- Issues flagged for human review: 0
- Full wiki health-check passed: index/file coverage, required metadata, wiki-link resolution, backlinks, orphan scan, and source-path references are clean.

## 2026-06-13 — ingest
- Sync window: `459af8bc7e04daf4713f8983602c90e081122ca4` → HEAD (`15a1c0480f4a122a9d2c4f9dfa3941ade4c459f9`)
- Changed source files detected: 11
- Ingested: `ai-agents/tasks/done/s4-app-bootstrap-single-entry-point.md` → created [[wiki/tasks/app-bootstrap-single-entry-point]]; updated [[wiki/systems/flashist-init]], [[wiki/systems/analytics]], [[wiki/systems/localization]], [[wiki/decisions/sprint-4]], [[wiki/decisions/sprint-backlog]], `wiki-vault/index.md`
- Ingested: `ai-agents/knowledge-base/app-bootstrap-single-entry-point-findings-and-plan.md` → updated [[wiki/tasks/app-bootstrap-single-entry-point]], [[wiki/systems/flashist-init]], [[wiki/systems/analytics]], [[wiki/systems/localization]], [[wiki/decisions/sprint-4]], [[wiki/decisions/sprint-backlog]]
- Ingested: `ai-agents/knowledge-base/analytics-event-reference.md` → updated [[wiki/systems/analytics]], [[wiki/tasks/analytics-p0-yandex-login-status]]
- Ingested: `ai-agents/sprints/plan-sprint-4.md` → updated [[wiki/decisions/sprint-4]], `wiki-vault/index.md`
- Ingested: `ai-agents/sprints/sprint-backlog.md` → updated [[wiki/decisions/sprint-backlog]], `wiki-vault/index.md`
- Ingested: `ai-agents/tasks/done/s4-start-screen-redesign-impl.md` → created [[wiki/tasks/start-screen-redesign-implementation]]; updated [[wiki/decisions/sprint-4]], [[wiki/systems/analytics]], [[wiki/systems/localization]], [[wiki/tasks/start-screen-redesign-investigation]], `wiki-vault/index.md`
- Skipped (not ingest-worthy): `ai-agents/tasks/backlog/fix-fusetag-dead-polling-loop.md`, `ai-agents/tasks/backlog/fix-gutterads-usermeresponse-unsubscribe.md`, `ai-agents/tasks/backlog/s4c-disable-infinite-gold-public-rotation.md` — backlog files are summarized through [[wiki/decisions/sprint-backlog]]; `ai-agents/tasks/backlog/s4-app-bootstrap-single-entry-point.md`, `ai-agents/tasks/backlog/s4-start-screen-redesign-impl.md` — moved to done and represented by [[wiki/tasks/app-bootstrap-single-entry-point]] and [[wiki/tasks/start-screen-redesign-implementation]]

## 2026-06-13 — ingest
- Sync window: `15a1c0480f4a122a9d2c4f9dfa3941ade4c459f9` → HEAD (`7e8556fb839b2d947641b6cf16c1bdff8841910e`)
- Changed source files detected: 13
- Ingested: `ai-agents/sprints/plan-sprint-4.md` → updated [[wiki/decisions/sprint-4]], `wiki-vault/index.md`
- Skipped (not ingest-worthy): `ai-agents/tasks/backlog/s4-personal-data-compliance-investigation.md`, `ai-agents/tasks/backlog/s4-player-profile-store-impl.md`, `ai-agents/tasks/backlog/s4-profile-01-schema-contract.md`, `ai-agents/tasks/backlog/s4-profile-02-guest-localstorage.md`, `ai-agents/tasks/backlog/s4-profile-03-yandex-identity.md`, `ai-agents/tasks/backlog/s4-profile-04-backend-infra.md`, `ai-agents/tasks/backlog/s4-profile-05-backend-db-api.md`, `ai-agents/tasks/backlog/s4-profile-06-match-end-crediting.md`, `ai-agents/tasks/backlog/s4-profile-07-guest-migration.md`, `ai-agents/tasks/backlog/s4-profile-08-backups.md`, `ai-agents/tasks/backlog/s4-starting-gold-public-modifier.md`, `ai-agents/tasks/backlog/s4-map-population-army-labels.md` — backlog files are not ingested directly by wiki-sync; relevant Sprint 4 backlog status is summarized through [[wiki/decisions/sprint-4]]

## 2026-06-13 — lint
- Issues found: 7
- Issues fixed: 7
- Issues flagged for human review: 0
- Replaced ambiguous basename-only source references with explicit `src/client/...` paths or `resources/maps/*/map4x.bin` compact-map paths; structural metadata, index coverage, wiki-link resolution, backlinks, and source-path existence checks passed.

## 2026-06-13 — lint
- Issues found: 3
- Issues fixed: 3
- Issues flagged for human review: 0
- Normalized two schema metadata values and updated one stale `src/client/LocalServer.ts` line reference; structural metadata, index coverage, wiki-link resolution, backlinks, orphan scan, source-path existence, and targeted line-reference checks passed.

## 2026-06-13 — ingest
- Sync window: `7e8556fb839b2d947641b6cf16c1bdff8841910e` → HEAD (`41dc4624a7c0b4c6552447c4a3604549677d77aa`)
- Changed source files detected: 8
- Ingested: `ai-agents/knowledge-base/sprint4-player-profile-store-findings.md` → updated [[wiki/tasks/player-profile-store-investigation]], [[wiki/decisions/sprint-4]], `wiki-vault/index.md`
- Skipped (not ingest-worthy): `ai-agents/tasks/backlog/s4-player-profile-store-impl.md`, `ai-agents/tasks/backlog/s4-profile-01-schema-contract.md`, `ai-agents/tasks/backlog/s4-profile-02-guest-localstorage.md`, `ai-agents/tasks/backlog/s4-profile-05-backend-db-api.md`, `ai-agents/tasks/backlog/s4-profile-07-guest-migration.md`, `ai-agents/tasks/backlog/s4-citizenship-earned.md`, `ai-agents/tasks/backlog/s4-yandex-payments-impl.md` — backlog files are not ingested directly by wiki-sync; the profile-store infrastructure supersession is summarized through [[wiki/tasks/player-profile-store-investigation]] and [[wiki/decisions/sprint-4]]

## 2026-06-13 — ingest
- Sync window: `41dc4624a7c0b4c6552447c4a3604549677d77aa` → HEAD (`3c18ec5fe5276fe1843750cd87c53fe2e137cfb5`)
- Changed source files detected: 3
- Ingested: `ai-agents/tasks/done/s4-profile-01-schema-contract.md` → created [[wiki/tasks/profile-schema-contract]], updated [[wiki/decisions/sprint-4]], [[wiki/tasks/player-profile-store-investigation]], `wiki-vault/index.md`
- Ingested: `ai-agents/sprints/plan-sprint-4.md` → updated [[wiki/decisions/sprint-4]], `wiki-vault/index.md`
- Skipped (not ingest-worthy): `ai-agents/tasks/backlog/s4-player-profile-store-impl.md` — backlog files are not ingested directly by wiki-sync; the implementation status and T1/T2 sequence are summarized through [[wiki/decisions/sprint-4]]

## 2026-06-13 — ingest
- Sync window: `3c18ec5fe5276fe1843750cd87c53fe2e137cfb5` → HEAD (`488d41ddcd1e5caeaa82fe61b715d6517c1e4eb3`)
- Changed source files detected: 6
- Ingested: `ai-agents/sprints/plan-sprint-4.md` → updated [[wiki/decisions/sprint-4]], `wiki-vault/index.md`
- Ingested: `ai-agents/tasks/cancelled/s4-profile-02-guest-localstorage.md` → updated [[wiki/decisions/cancelled-tasks]], [[wiki/decisions/sprint-4]], [[wiki/tasks/player-profile-store-investigation]], [[wiki/tasks/profile-schema-contract]]
- Ingested: `ai-agents/tasks/cancelled/s4-profile-07-guest-migration.md` → updated [[wiki/decisions/cancelled-tasks]], [[wiki/decisions/sprint-4]], [[wiki/tasks/profile-schema-contract]]
- Ingested: `ai-agents/knowledge-base/s4-profile-02-guest-localstorage-cancellation-2026-06-13.md` → updated [[wiki/decisions/cancelled-tasks]], [[wiki/decisions/sprint-4]], [[wiki/tasks/player-profile-store-investigation]], [[wiki/tasks/profile-schema-contract]]
- Skipped (not ingest-worthy): `ai-agents/tasks/backlog/s4-player-profile-store-impl.md`, `ai-agents/tasks/backlog/s4-profile-05-backend-db-api.md` — backlog files are not ingested directly by wiki-sync; the T2/T7 cancellation and authenticated-only profile path are summarized through [[wiki/decisions/sprint-4]] and [[wiki/decisions/cancelled-tasks]]

## 2026-06-13 — lint
- Issues found: 0
- Issues fixed: 0
- Issues flagged for human review: 0
- Full wiki health-check passed: index/file coverage, required metadata, wiki-link resolution, backlinks, orphan scan, source-path references, and sampled line-reference checks are clean.

## 2026-06-13 — lint
- Issues found: 0
- Issues fixed: 0
- Issues flagged for human review: 0
- Full wiki health-check passed: index/file coverage, required metadata, wiki-link resolution, backlinks, orphan scan, source-path references, filename-style line references, and existing lint-warning scan are clean.

## 2026-06-19 — ingest
- Sync window: `488d41ddcd1e5caeaa82fe61b715d6517c1e4eb3` → HEAD (`eef55e506f7437fd2727f151cf2c7f26bbe187c6`)
- Changed source files detected: 18
- Ingested: `ai-agents/knowledge-base/profile-deploy-hardening-postmortem-2026-06-19.md` → created [[wiki/decisions/profile-deploy-hardening-review-loop]]; updated [[wiki/decisions/sprint-4]], [[wiki/systems/producer-workflow]], [[wiki/decisions/vps-credential-leak-response]]
- Ingested: `ai-agents/sprints/plan-sprint-4.md` → updated [[wiki/decisions/sprint-4]]
- Ingested: `ai-agents/sprints/sprint-backlog.md` → updated [[wiki/decisions/sprint-backlog]]
- Ingested: `ai-agents/tasks/done/s4-profile-03-yandex-identity.md` → created [[wiki/tasks/yandex-identity-plumbing]]; updated [[wiki/decisions/sprint-4]], [[wiki/tasks/player-profile-store-investigation]], [[wiki/tasks/yandex-payments-investigation]], [[wiki/systems/flashist-init]], [[wiki/systems/networking]]
- Skipped (not ingest-worthy): 13 changed files under `ai-agents/tasks/backlog/` — backlog tasks are not ingested directly; current Sprint 4 and no-sprint status was summarized through the changed sprint sources
- Skipped (no longer a completed source): `ai-agents/tasks/done/s4-profile-04-backend-infra.md` — the monolithic T4 task was moved back to backlog and split into T4a–T4g; represented through [[wiki/decisions/sprint-4]] and [[wiki/decisions/profile-deploy-hardening-review-loop]]

## 2026-06-19 — ingest
- Sync window: `eef55e506f7437fd2727f151cf2c7f26bbe187c6` → HEAD (`aa7e165a0b008f4bacf6e796c3d18c68a08b6f55`)
- Changed source files detected: 6
- Ingested: `ai-agents/tasks/done/s4-profile-04a-server-skeleton.md` → created [[wiki/tasks/profile-server-skeleton]]; updated [[wiki/decisions/sprint-4]], [[wiki/decisions/profile-deploy-hardening-review-loop]]
- Ingested: `ai-agents/tasks/done/s4-profile-04b-client-api-url-config.md` → created [[wiki/tasks/profile-api-url-config]]; updated [[wiki/decisions/sprint-4]], [[wiki/decisions/profile-deploy-hardening-review-loop]], [[wiki/systems/configuration]]
- Ingested: `ai-agents/tasks/done/s4-profile-04c-dockerfile.md` → created [[wiki/tasks/profile-docker-image]]; updated [[wiki/decisions/sprint-4]], [[wiki/decisions/profile-deploy-hardening-review-loop]], [[wiki/tasks/repo-build-context-hardening]]
- Skipped (not ingest-worthy): `ai-agents/tasks/backlog/s4-player-profile-store-impl.md`, `ai-agents/tasks/backlog/s4-profile-04h-game-server-deploy-env.md`, `ai-agents/tasks/backlog/s4-profile-06-match-end-crediting.md` — backlog files are not ingested directly by wiki-sync

## 2026-06-20 — ingest
- Sync window: `aa7e165a0b008f4bacf6e796c3d18c68a08b6f55` → HEAD (`6a03a8533c5d0d46e16345e79dabb4058f6c83e2`)
- Changed source files detected: 11
- Ingested: `ai-agents/knowledge-base/s4-profile-04d-ru-residency-review-finding-2026-06-20.md` → created [[wiki/tasks/profile-vps-provisioning]]; updated [[wiki/decisions/sprint-4]], [[wiki/decisions/profile-deploy-hardening-review-loop]], [[wiki/tasks/player-profile-store-investigation]], `wiki-vault/index.md`
- Ingested: `ai-agents/tasks/done/s4-profile-04d-vps-provisioning.md` → created [[wiki/tasks/profile-vps-provisioning]]; updated [[wiki/decisions/sprint-4]], [[wiki/decisions/profile-deploy-hardening-review-loop]], [[wiki/tasks/player-profile-store-investigation]], `wiki-vault/index.md`
- Ingested: `ai-agents/sprints/plan-sprint-4.md` → updated [[wiki/decisions/sprint-4]], `wiki-vault/index.md`
- Ingested: `ai-agents/sprints/sprint-backlog.md` → updated [[wiki/decisions/sprint-backlog]], `wiki-vault/index.md`
- Skipped (not ingest-worthy): `ai-agents/tasks/backlog/defense-post-range-always-visible.md`, `ai-agents/tasks/backlog/infinite-gold-force-no-nukes-public-rotation.md`, `ai-agents/tasks/backlog/s4-profile-04e-deploy-mechanics.md`, `ai-agents/tasks/backlog/s4-profile-04e1-build-push-digest.md`, `ai-agents/tasks/backlog/s4-profile-04e2-onbox-stack-gate.md`, `ai-agents/tasks/backlog/s4-profile-04e3-deploy-wiring-milestone.md`, `ai-agents/tasks/backlog/s4-starting-gold-public-modifier.md` — backlog files are not ingested directly; changed sprint sources summarize the applicable roadmap updates

## 2026-06-20 — lint
- Issues found: 7
- Issues fixed: 7
- Issues flagged for human review: 0
- Corrected stale bootstrap/session, AI execution, spawn-camera, Sprint 4c backlog, and telemetry-priority claims; index coverage, structure, source paths, wiki-links, backlinks, and line references otherwise passed.

## 2026-06-21 — ingest
- Sync window: `6a03a8533c5d0d46e16345e79dabb4058f6c83e2` → HEAD (`eec3f71c6366318bacbc1ef663b176d17abf02a4`)
- Changed source files detected: 4
- Ingested: `ai-agents/tasks/done/s4-profile-04e1-build-push-digest.md` → created [[wiki/tasks/profile-build-push-digest]]; updated [[wiki/decisions/sprint-4]], [[wiki/decisions/profile-deploy-hardening-review-loop]], [[wiki/tasks/profile-docker-image]], [[wiki/tasks/profile-vps-provisioning]], `wiki-vault/index.md`
- Skipped (not ingest-worthy): `ai-agents/reviews/README.md`, `ai-agents/reviews/s4-profile-04e1-coder-handoff.md`, `ai-agents/reviews/s4-profile-04e1.md` — review artifacts are outside the wiki-sync eligible source set

## 2026-06-21 — lint
- Issues found: 0
- Issues fixed: 0
- Issues flagged for human review: 0
- Full wiki health-check passed across all 104 indexed pages: index/file coverage, required structure and metadata, source paths, wiki-link resolution, backlinks, and orphan detection are clean.

## 2026-06-23 — ingest
- Sync window: `eec3f71c6366318bacbc1ef663b176d17abf02a4` → HEAD (`cd0c1b36bae7f7c88a5f7a7aa958144d45633741`)
- Changed source files detected: 18
- Ingested: `ai-agents/sprints/plan-sprint-4.md` → updated [[wiki/decisions/sprint-4]], `wiki-vault/index.md`
- Ingested: `ai-agents/tasks/done/s4-profile-04e2-onbox-stack-gate.md` → created [[wiki/tasks/profile-onbox-stack-gate]]; updated [[wiki/decisions/sprint-4]], [[wiki/decisions/profile-deploy-hardening-review-loop]], [[wiki/tasks/profile-build-push-digest]], [[wiki/tasks/profile-vps-provisioning]], `wiki-vault/index.md`
- Ingested: `ai-agents/tasks/done/s4-profile-04e3-deploy-wiring-milestone.md` → created [[wiki/tasks/profile-deploy-wiring]]; updated [[wiki/decisions/sprint-4]], [[wiki/decisions/profile-deploy-hardening-review-loop]], [[wiki/tasks/profile-build-push-digest]], `wiki-vault/index.md`
- Ingested: `ai-agents/tasks/done/s4-profile-04f-image-secret-scan.md` → created [[wiki/tasks/profile-image-secret-scan]]; updated [[wiki/decisions/sprint-4]], [[wiki/decisions/profile-deploy-hardening-review-loop]], [[wiki/decisions/vps-credential-leak-response]], [[wiki/tasks/profile-docker-image]], [[wiki/tasks/profile-build-push-digest]], [[wiki/tasks/docker-secret-boundary-check]], `wiki-vault/index.md`
- Ingested: `ai-agents/tasks/done/s4-profile-04i-server-bring-up-runbook.md` → created [[wiki/tasks/profile-server-bring-up-runbook]]; updated [[wiki/decisions/sprint-4]], [[wiki/decisions/profile-deploy-hardening-review-loop]], [[wiki/tasks/profile-build-push-digest]], [[wiki/tasks/profile-vps-provisioning]], [[wiki/tasks/profile-image-secret-scan]], `wiki-vault/index.md`
- Skipped (already covered): `ai-agents/tasks/done/s4-profile-04e-deploy-mechanics.md` — broad T4e brief is represented by split pages [[wiki/tasks/profile-build-push-digest]], [[wiki/tasks/profile-onbox-stack-gate]], and [[wiki/tasks/profile-deploy-wiring]]
- Skipped (not ingest-worthy): `ai-agents/reviews/s4-profile-04e2.md`, `ai-agents/reviews/s4-profile-04e2-coder-handoff.md`, `ai-agents/reviews/s4-profile-04e3.md`, `ai-agents/reviews/s4-profile-04e3-coder-handoff.md`, `ai-agents/reviews/s4-profile-04f.md`, `ai-agents/reviews/s4-profile-04f-coder-handoff.md`, `ai-agents/reviews/s4-profile-04i.md`, `ai-agents/tasks/backlog/s4-feedback-remove-contact-field.md`, `ai-agents/tasks/backlog/s4-player-profile-store-impl.md`, `ai-agents/tasks/backlog/s4-profile-04g-argv-concurrency-hardening.md`, `ai-agents/tasks/backlog/s4-profile-04i-server-bring-up-runbook.md`, `ai-agents/tasks/backlog/sec12-vps-registry-credential-hygiene.md` — review artifacts and backlog files are not ingested directly by wiki-sync; relevant status is summarized through [[wiki/decisions/sprint-4]]

## 2026-06-28 — ingest
- Sync window: `cd0c1b36bae7f7c88a5f7a7aa958144d45633741` → HEAD (`6a0cc36ac09715d46d848fc393c5ad7fbb6ddc84`)
- Changed source files detected: 24
- Ingested: `ai-agents/knowledge-base/pre-s4-player-infra-audit-2026-06-24.md` → created [[wiki/systems/player-infrastructure]]; updated [[wiki/systems/clans]], [[wiki/tasks/player-profile-store-investigation]], [[wiki/tasks/yandex-identity-plumbing]], `wiki-vault/index.md`
- Ingested: `ai-agents/knowledge-base/s4-preexisting-infra-impact-2026-06-24.md` → created [[wiki/systems/player-profile-store]]; updated [[wiki/decisions/sprint-4]], [[wiki/tasks/player-profile-store-investigation]], `wiki-vault/index.md`
- Ingested: `ai-agents/knowledge-base/personal-data-152fz-findings.md` → created [[wiki/decisions/personal-data-152fz-compliance]]; updated [[wiki/decisions/sprint-4]], [[wiki/decisions/sprint-backlog]], [[wiki/decisions/cancelled-tasks]], [[wiki/systems/project-operations]], `wiki-vault/index.md`
- Ingested: `ai-agents/sprints/plan-sprint-4.md` → updated [[wiki/decisions/sprint-4]], `wiki-vault/index.md`
- Ingested: `ai-agents/sprints/sprint-backlog.md` → updated [[wiki/decisions/sprint-backlog]], `wiki-vault/index.md`
- Ingested: `ai-agents/tasks/cancelled/s4-profile-hash-player-ids.md` → updated [[wiki/decisions/cancelled-tasks]], [[wiki/decisions/personal-data-152fz-compliance]], [[wiki/decisions/sprint-4]]
- Ingested: `ai-agents/tasks/done/s4-personal-data-compliance-investigation.md` → created [[wiki/tasks/personal-data-compliance-investigation]]; updated [[wiki/decisions/personal-data-152fz-compliance]], [[wiki/decisions/sprint-backlog]], `wiki-vault/index.md`
- Ingested: `ai-agents/tasks/done/s4-profile-04g-argv-concurrency-hardening.md` → created [[wiki/tasks/profile-deploy-hardening]]; updated [[wiki/decisions/profile-deploy-hardening-review-loop]], [[wiki/tasks/profile-deploy-wiring]], [[wiki/tasks/profile-image-secret-scan]], [[wiki/tasks/profile-server-bring-up-runbook]], `wiki-vault/index.md`
- Ingested: `ai-agents/tasks/done/s4-profile-04h-game-server-deploy-env.md` → created [[wiki/tasks/profile-game-server-deploy-env]]; updated [[wiki/systems/configuration]], [[wiki/tasks/profile-api-url-config]], `wiki-vault/index.md`
- Ingested: `ai-agents/tasks/done/s4-profile-05-backend-db-api.md` → created [[wiki/tasks/profile-backend-db-api]]; updated [[wiki/decisions/profile-storage-strategy]], [[wiki/tasks/profile-schema-contract]], `wiki-vault/index.md`
- Skipped (already covered): `ai-agents/tasks/done/s4-profile-01-schema-contract.md` — existing [[wiki/tasks/profile-schema-contract]] already captured the T1 outcome; only backlinks were updated while ingesting T5
- Skipped (not ingest-worthy): `ai-agents/reviews/s4-profile-04g.md`, `ai-agents/reviews/s4-profile-05-backend-db-api-coder-handoff.md`, `ai-agents/reviews/s4-profile-05-backend-db-api.md`, `ai-agents/reviews/s4-profile-hash-player-ids-coder-handoff.md`, `ai-agents/reviews/s4-profile-hash-player-ids.md`, `ai-agents/tasks/backlog/compliance-152fz-notification-consent.md`, `ai-agents/tasks/backlog/s4-archive-s3-backed-citizen-gated.md`, `ai-agents/tasks/backlog/s4-citizenship-earned.md`, `ai-agents/tasks/backlog/s4-citizenship-xp-progress-ui.md`, `ai-agents/tasks/backlog/s4-player-profile-store-impl.md`, `ai-agents/tasks/backlog/s4-profile-06-match-end-crediting.md`, `ai-agents/tasks/backlog/s4-profile-hash-player-ids.md`, `ai-agents/tasks/backlog/s4-yandex-payments-impl.md`, `ai-agents/tasks/backlog/sec13-deploy-transport-secret-hygiene.md` — review artifacts and backlog files are not ingested directly; changed sprint and decision pages summarize applicable state
- Skipped (no longer exists at HEAD): `ai-agents/tasks/done/s4-profile-hash-player-ids.md` — represented by cancelled source `ai-agents/tasks/cancelled/s4-profile-hash-player-ids.md` and [[wiki/decisions/cancelled-tasks]]

## 2026-06-29 — ingest
- Sync window: `6a0cc36ac09715d46d848fc393c5ad7fbb6ddc84` -> HEAD (`09ebcc4cf9a7146488aed5c4cc68f45c71df2658`)
- Changed source files detected: 5
- Ingested: `ai-agents/sprints/plan-sprint-4.md` -> updated [[wiki/decisions/sprint-4]], [[wiki/systems/player-profile-store]], `wiki-vault/index.md`
- Ingested: `ai-agents/tasks/done/s4-profile-06-match-end-crediting.md` -> created [[wiki/tasks/profile-match-end-crediting]]; updated [[wiki/decisions/sprint-4]], [[wiki/systems/player-profile-store]], [[wiki/tasks/profile-backend-db-api]], [[wiki/tasks/profile-game-server-deploy-env]], [[wiki/tasks/yandex-identity-plumbing]], [[wiki/systems/player-infrastructure]], [[wiki/systems/networking]], [[wiki/decisions/personal-data-152fz-compliance]], [[wiki/tasks/yandex-payments-investigation]], `wiki-vault/index.md`
- Skipped (already covered): `ai-agents/tasks/done/s4-profile-04-backend-infra.md` — 100% rename from backlog to done; T4 outcome is represented by the split T4a-T4i pages and [[wiki/decisions/sprint-4]]
- Skipped (not ingest-worthy): `ai-agents/tasks/backlog/s4-player-profile-store-impl.md`, `ai-agents/reviews/s4-profile-06-match-end-crediting.md` — backlog and review artifacts are outside the wiki-sync eligible source set; relevant status is summarized through [[wiki/decisions/sprint-4]]

## 2026-06-29 — ingest
- Sync window: `09ebcc4cf9a7146488aed5c4cc68f45c71df2658` → HEAD (`ac4d48296cc5bd24ca1186b5568629b2e88d55b0`)
- Changed source files detected: 4
- Ingested: `ai-agents/knowledge-base/s4-preexisting-infra-impact-2026-06-24.md` → updated [[wiki/systems/player-profile-store]]
- Ingested: `ai-agents/tasks/done/s4-profile-04i-server-bring-up-runbook.md` → updated [[wiki/tasks/profile-server-bring-up-runbook]]
- Skipped (not ingest-worthy): `ai-agents/tasks/backlog/s4-player-profile-store-impl.md`, `ai-agents/tasks/backlog/s4-postgres-backup-routine.md` — backlog files are not ingested directly by wiki-sync; their resolved T8 backup-track status was captured through the changed knowledge-base and completed T4i sources

## 2026-07-02 — ingest
- Sync window: `ac4d48296cc5bd24ca1186b5568629b2e88d55b0` → HEAD (`4219b02933be37493c1c3e405cf52bf34d444ba5`)
- Changed source files detected: 11
- Ingested: `ai-agents/knowledge-base/profile-backup-restore-runbook.md` → created/updated [[wiki/tasks/postgres-backup-routine]], updated [[wiki/systems/player-profile-store]]
- Ingested: `ai-agents/sprints/plan-sprint-4.md` → updated [[wiki/decisions/sprint-4]], `wiki-vault/index.md`
- Ingested: `ai-agents/tasks/done/s4-citizenship-xp-progress-ui.md` → created [[wiki/tasks/citizenship-xp-progress-ui]], updated [[wiki/decisions/sprint-4]], [[wiki/systems/player-profile-store]], [[wiki/tasks/start-screen-redesign-implementation]], `wiki-vault/index.md`
- Ingested: `ai-agents/tasks/done/s4-postgres-backup-routine.md` → created [[wiki/tasks/postgres-backup-routine]], updated [[wiki/decisions/sprint-4]], [[wiki/systems/player-profile-store]], [[wiki/tasks/profile-server-bring-up-runbook]], [[wiki/decisions/vps-credential-leak-response]], `wiki-vault/index.md`
- Skipped (not ingest-worthy): `ai-agents/reviews/s4-citizenship-xp-progress-ui-coder-handoff.md`, `ai-agents/reviews/s4-citizenship-xp-progress-ui.md`, `ai-agents/reviews/s4-postgres-backup-routine-coder-handoff.md`, `ai-agents/reviews/s4-postgres-backup-routine.md`, `ai-agents/tasks/backlog/monitoring-alert-bot-phase2.md`, `ai-agents/tasks/backlog/s4-citizenship-xp-progress-ui.md`, `ai-agents/tasks/backlog/s4-player-profile-store-impl.md` — review artifacts and backlog files are outside the wiki-sync eligible source set; applicable status is summarized through completed task pages and [[wiki/decisions/sprint-4]]

## 2026-07-02 — lint
- Issues found: 1
- Issues fixed: 1
- Issues flagged for human review: 0
- Fixed a stale T6 profile-crediting outcome that still described T8 backups as pending; full structural, wikilink/backlink, index coverage, orphan, and source-metadata checks pass across 119 indexed pages.

## 2026-07-02 — lint
- Issues found: 0
- Issues fixed: 0
- Issues flagged for human review: 0
- Full wiki health-check passed across all 119 indexed pages: index/file coverage, required metadata and sections, wiki-link resolution, backlinks, orphan detection, and backticked source-path freshness are clean.

## 2026-07-02 — ingest
- Sync window: `4219b02933be37493c1c3e405cf52bf34d444ba5` → HEAD (`2715f4b411447f110c80b1bcc5ef92cb6392e2a1`)
- Changed source files detected: 4
- Ingested: `ai-agents/sprints/plan-sprint-4.md` → updated [[wiki/decisions/sprint-4]], [[wiki/tasks/citizenship-xp-progress-ui]], [[wiki/tasks/start-screen-redesign-implementation]], [[wiki/tasks/app-bootstrap-single-entry-point]], [[wiki/systems/flashist-init]], `wiki-vault/index.md`
- Ingested: `ai-agents/sprints/sprint-backlog.md` → updated [[wiki/decisions/sprint-backlog]]
- Ingested: `ai-agents/tasks/done/s4-citizenship-card-guest-cta-no-sdk.md` → created [[wiki/tasks/citizenship-card-guest-cta-no-sdk]], updated [[wiki/decisions/sprint-4]], [[wiki/tasks/citizenship-xp-progress-ui]], [[wiki/tasks/start-screen-redesign-implementation]], [[wiki/tasks/app-bootstrap-single-entry-point]], [[wiki/systems/flashist-init]], `wiki-vault/index.md`
- Skipped (not ingest-worthy): `ai-agents/tasks/backlog/degraded-mode-full-ux-treatment.md` — backlog files are not ingested directly; its Sprint 4 blocker status is summarized through [[wiki/decisions/sprint-4]] and [[wiki/decisions/sprint-backlog]]

## 2026-07-03 — lint
- Issues found: 0
- Issues fixed: 0
- Issues flagged for human review: 0
- Full wiki health-check passed across all 120 indexed pages: index/file coverage, required metadata and sections, wiki-link resolution, backlinks, orphan detection, and backticked source-path freshness are clean.

## 2026-08-08 — ingest
- Sync window: `2715f4b411447f110c80b1bcc5ef92cb6392e2a1` → HEAD (`c8a204110d2d121374e0c39b2f2d9be6e89a5604`), plus the uncommitted working-tree additions under `ai-agents/` present on 2026-08-08
- Changed source files detected: 34 (14 committed since the watermark + 20 uncommitted/untracked)
- Ingested: `ai-agents/knowledge-base/PROJECT.md` → created [[wiki/systems/project-brief]]; updated `wiki-vault/index.md`
- Ingested: `ai-agents/knowledge-base/architecture.md` → created [[wiki/systems/architecture-overview]]; updated [[wiki/systems/game-overview]], [[wiki/systems/rendering]], `wiki-vault/schema.md`, `wiki-vault/index.md`
- Ingested: `ai-agents/knowledge-base/conventions/` (README + 7 conventions) → created [[wiki/systems/agent-conventions]]; updated [[wiki/systems/producer-workflow]], [[wiki/systems/project-operations]], [[wiki/decisions/sprint-backlog]], `wiki-vault/index.md`
- Ingested: `ai-agents/knowledge-base/decisions/README.md` → created [[wiki/decisions/adr-numbering-two-series]]
- Ingested: `ai-agents/knowledge-base/decisions/adr-101-fail-soft-xp-crediting-no-durable-queue.md` → created [[wiki/decisions/adr-101-fail-soft-xp-crediting]]; updated [[wiki/systems/player-profile-store]], [[wiki/tasks/profile-match-end-crediting]]
- Ingested: `ai-agents/knowledge-base/decisions/adr-102-privilege-refresher-fails-open.md` → created [[wiki/decisions/adr-102-privilege-refresher-fails-open]]; updated [[wiki/systems/networking]]
- Ingested: `ai-agents/knowledge-base/decisions/adr-103-identity-trust-seam-client-asserted-yandex-id.md` → created [[wiki/decisions/adr-103-identity-trust-seam]]; updated [[wiki/systems/player-profile-store]], [[wiki/tasks/yandex-identity-plumbing]], [[wiki/tasks/profile-match-end-crediting]], [[wiki/decisions/personal-data-152fz-compliance]]
- Ingested: `ai-agents/knowledge-base/decisions/adr-104-match-archiving-disabled-until-s3-citizen-gated.md` → created [[wiki/decisions/adr-104-archiving-disabled]]; updated [[wiki/decisions/archive-archival-strategy]], [[wiki/tasks/archive-endpoint-failures]], [[wiki/systems/match-logging]], [[wiki/systems/telemetry]]
- Ingested: `ai-agents/knowledge-base/decisions/adr-105-compact-maps-out-of-public-rotation.md` → created [[wiki/decisions/adr-105-compact-maps-out-of-rotation]]; updated [[wiki/tasks/disable-compact-public-maps]], [[wiki/tasks/compact-map-click-interaction]], [[wiki/tasks/sprint4b-compact-map-rotation]], [[wiki/tasks/sprint4b-mini-mode-investigation]], [[wiki/decisions/cancelled-tasks]], [[wiki/decisions/sprint-5]]
- Ingested: `ai-agents/knowledge-base/decisions/adr-106-country-flags-suppressed-parse-then-drop.md` → created [[wiki/decisions/adr-106-flags-suppressed]]; updated [[wiki/tasks/citizenship-xp-progress-ui]], [[wiki/systems/player-infrastructure]]
- Ingested: `ai-agents/knowledge-base/decisions/adr-107-turn-interval-speed-up-1-5x.md` → created [[wiki/decisions/adr-107-turn-interval-1-5x]]; updated [[wiki/systems/game-loop]], [[wiki/systems/server-performance]], [[wiki/systems/telemetry]], [[wiki/systems/game-overview]], [[wiki/features/tutorial]]
- Ingested: `ai-agents/knowledge-base/fkit-transfer-blueprint.md` + `ai-agents/ai-agents.yml` → created [[wiki/decisions/fkit-transfer-blueprint]]; updated [[wiki/systems/producer-workflow]], [[wiki/systems/project-operations]], [[wiki/decisions/sprint-backlog]]
- Ingested: `ai-agents/sprints/backlog.md` → updated [[wiki/decisions/sprint-backlog]] with the second unsprinted board, its unranked-by-design rule, and tasks 0001–0004 in dependency order
- Stale claim corrected: `wiki-vault/schema.md` and [[wiki/systems/game-overview]] named **Pixi.js** as the renderer — corrected to Canvas 2D with one composited Pixi/WebGL layer, and "~40 layers" corrected to 32 + a conditional tutorial layer; [[wiki/systems/rendering]] gained the same explicit statement
- Stale claim corrected: [[wiki/systems/game-overview]] said "18 unit types" — the enum has 17
- Stale metadata corrected: [[wiki/decisions/sprint-4]] `Status: proposed` → `accepted` (it describes a live, mostly-shipped sprint), and its "temporarily paused during the May 15 – June 1 travel window" recast as past
- Stale metadata corrected: [[wiki/decisions/product-strategy]] marked Sprint 3 "(current)" → Sprint 4 is current; the March 2026 analytics block is now dated and carries a do-not-quote-as-current warning; travel-pause prose recast as past
- Stale metadata corrected: [[wiki/systems/project-operations]] referred to the May 15 travel pause as a live constraint — recast as history with an explicit "long past" flag
- Skipped (no content change): `ai-agents/knowledge-base/geoconflict-producer-knowledge-base.md`, `monitoring-alert-bot-findings-2026-06-04.md`, `sprint4b-mini-mode-findings.md`, `telemetry-server-incident-history-2026-06-03.md`, `ai-agents/tasks/done/sec00-incident-index.md`, `ai-agents/tasks/done/sec07-postmortem-wiki-and-follow-ups.md`, `ai-agents/tasks/backlog/monitoring-alert-bot-phase1.md`, `monitoring-alert-bot-phase2.md` — commit `418b4a9` changed only the `karpathy-vault` → `ai-agents/wiki-vault` path string in each; no new synthesized knowledge
- Skipped (superseded by rename): `ai-agents/knowledge-base/ai-agents-kit-transfer-blueprint.md` — renamed to `fkit-transfer-blueprint.md`, ingested under the new name
- Skipped (not ingest-worthy): `ai-agents/reviews/degraded-mode-full-ux-treatment.md`, `degraded-mode-full-ux-treatment-coder-handoff.md`, `s4-citizenship-card-guest-cta-no-sdk.md` — review artifacts are outside the eligible source set
- Skipped (backlog briefs, per procedure): `ai-agents/tasks/backlog/0001-…/brief.md` through `0004-…/brief.md` — a task is not paged until done or cancelled; all four are summarized on [[wiki/decisions/sprint-backlog]] instead
- Skipped (scaffolding, no synthesized knowledge): `ai-agents/README.md`, `ai-agents/tasks/README.md`, and the four `.gitkeep` files under `knowledge-base/{decisions,history,incidents,reports}/`
- Flagged for human review: pre-existing [[wiki/systems/telemetry]] carries the telemetry dashboard URL in its monitoring-gap section; out of this sync's scope, reported to the caller rather than edited
- Targeted lint on the changed pages: 132 pages, 0 broken wiki-links, 0 pages missing from the index, 0 stale index entries, 2 one-way links found and fixed

## 2026-08-09 — ingest

- Sync window: `c8a204110d2d121374e0c39b2f2d9be6e89a5604` → HEAD (`c8a204110d2d121374e0c39b2f2d9be6e89a5604`) — **the same SHA**.
- ⚠️ **The watermark alone does NOT represent this sync.** The watermark already equalled HEAD from the 2026-08-08 sync, so `git log <sha>..HEAD` returned nothing. Every source in this delta is **uncommitted working-tree state** dated 2026-08-09 — revised ADRs, seven new task briefs, a new backlog board, and corrections to `PROJECT.md`, `architecture.md`, and `plan-sprint-6.md`. The delta was supplied explicitly by the caller and verified against the files on disk. **A future sync resuming from this watermark will re-detect all of it once it is committed** — that is expected and harmless (re-ingest is idempotent), but nobody should read the unchanged watermark as evidence the vault is behind.
- Changed source files detected: 14 (all uncommitted).
- Ingested: `ai-agents/knowledge-base/decisions/adr-102-privilege-refresher-fails-open.md` → updated [[wiki/decisions/adr-102-privilege-refresher-fails-open]] — `proposed` → `accepted`; the three same-day trigger rulings preserved as a progression table (wide → narrow → wide) with the "why the narrow reading failed" lesson; upstream-API dependency section added; coin-chain residual recorded as downgraded, not deleted; closeout shield made conditional. Also updated [[wiki/decisions/adr-103-identity-trust-seam]], [[wiki/decisions/adr-106-flags-suppressed]], [[wiki/decisions/sprint-5]], [[wiki/decisions/sprint-6]], `index.md`
- Ingested: `ai-agents/knowledge-base/decisions/adr-107-turn-interval-speed-up-1-5x.md` → updated [[wiki/decisions/adr-107-turn-interval-1-5x]] — the "selection rationale is unrecorded" warning replaced by the owner's 2026-08-09 statement (two goals; 1.5 by playtesting; 2× tried and rejected), with "playtesting is not measurement" kept explicit; Options rebuilt with `[owner]` attributions; slow-turn blind band linked to task `0006`
- Ingested: `ai-agents/knowledge-base/decisions/README.md` → updated [[wiki/decisions/adr-numbering-two-series]] — immutability-starts-at-`accepted` rule, the clarifications-only carve-out, the reversal-needs-a-superseding-ADR rule, and ADR-102 recorded as the one non-precedent exception
- Ingested: `ai-agents/knowledge-base/architecture.md` (§11 R5, §13 open question 6) → updated [[wiki/systems/architecture-overview]] — R5 rewritten with the conditional acceptance, the expiry trigger, the accepted alerting gap, and the `0009` dependency; open-questions block now records Q6 answered, Q1 partly answered, and which questions produced briefs
- Ingested: `ai-agents/knowledge-base/PROJECT.md` → updated [[wiki/systems/project-brief]] — new "Standing rulings — do not clean these up" section (dormant non-Yandex web build, intentionally half-present `staging`, upstream API to be self-hosted) and the ADR-numbering band rule as a working rule
- Ingested: `ai-agents/sprints/backlog.md` → updated [[wiki/decisions/sprint-backlog]] — board table extended from four to eleven rows with per-task blocked reasons, one-line summaries of `0005`–`0011`, the cosmetics-chain dependency diagram, and the unranked-by-design/pull-`0009`-first ruling
- Ingested: `ai-agents/sprints/plan-sprint-6.md` → updated [[wiki/decisions/sprint-6]] — the "Sprint 5 cosmetics store" dependency corrected in all three places it appeared (context, key decisions, consequences); real prerequisites recorded as Tasks 9/9a plus the upstream entitlement-origin question
- Skipped (backlog briefs, per procedure — unchanged rule, applied consistently): `ai-agents/tasks/backlog/0005-…/brief.md` through `0011-…/brief.md` — a task is not paged until done or cancelled. Same call as `0001`–`0004` on 2026-08-08; no owner ruling has overridden it. All seven are summarized on [[wiki/decisions/sprint-backlog]] instead.
- Skipped (working artifacts, per procedure): the `plan.md` / `worklog.md` / `review.md` siblings inside the `0005`–`0011` task folders
- ⚠️ Flagged for human review, not fixed: [[wiki/systems/player-infrastructure]] states the inherited "Stripe/Fuse/**flares** paths are dead". The flares path is **live** — `src/server/Worker.ts:377` sources `flares` from the upstream OpenFront user API, and `src/client/GutterAds.ts:35` suppresses ads for any player holding a `pattern:` flare. Contradicts `architecture.md` §11 R5; left alone per the caller's flag-don't-fix instruction.
- ⚠️ Flagged, unchanged from 2026-08-08: [[wiki/systems/telemetry]] still carries the telemetry dashboard URL in its monitoring-gap section. Out of this sync's scope.
- Targeted lint on the ten changed pages: 132 pages, 0 broken wiki-links, 0 pages missing from the index, 0 one-way links (all backlinks added at write time)

## 2026-08-09 — ingest

- Scope: targeted correction supplied by the caller (fkit-producer), resolving the ⚠️ flag raised by this same day's earlier sync. Source is **direct code verification**, not a knowledge-base document.
- Ingested: `src/server/Worker.ts:377`, `src/core/ApiSchemas.ts:53`, `src/server/Privilege.ts:16`, `src/client/GutterAds.ts:35` (all re-read and confirmed on disk before writing) → updated [[wiki/systems/player-infrastructure]] — the single "Stripe/Fuse/flares paths are dead" bullet **split in two**. Stripe and Fuse keep their original June-2026 audit wording and provenance, explicitly marked as **not re-verified** by this correction. A new **Flares** bullet records the path as live, sourced from the **upstream OpenFront user API** (not Geoconflict's profile server, not Yandex), consumed by `PrivilegeChecker.isAllowed()` to gate patterns/colours/flag layers, with gutter-ad suppression coupled to `pattern:` flares.
- Two consequences added so the page agrees with the rest of the vault rather than contradicting it: (1) ad revenue is **already** coupled to cosmetic entitlements; (2) task `0009` is the findings phase for moving the entitlement source in-house.
- ⚠️ **Liveness distinction kept explicit on the page:** the *code path* is live and reachable; whether **production** calls that upstream service is **unverified and asserted neither way** — task `0009` determines it, and the 152-ФЗ angle is recorded as a question, not an accusation.
- Cross-links added, bidirectionally: [[wiki/systems/player-infrastructure]] ↔ [[wiki/decisions/adr-102-privilege-refresher-fails-open]], [[wiki/systems/player-infrastructure]] ↔ [[wiki/systems/architecture-overview]] (risk **R5**), and [[wiki/systems/player-infrastructure]] ↔ [[wiki/decisions/sprint-backlog]] (task `0009`).
- `index.md`: the [[wiki/systems/player-infrastructure]] line rewritten — "dead inherited auth/monetization" narrowed to "dead inherited Stripe/Fuse monetization", flares recorded as live and upstream-sourced with the unverified-production caveat.
- ⚠️ Flagged for human review, **not** fixed (out of this correction's scope, reported to the caller): two adjacent claims on the same page sit in tension with the corrected flares finding and were left exactly as written — (a) the Architecture bullet's "the inherited Discord/email/JWT account system is effectively dead in production", when `flares` arrive via `getUserMe(clientMsg.token, config)` on that same upstream account API; (b) the Cosmetics bullet's "purchase and account entitlement flows inherited from OpenFront are dead in the Yandex build", where the *entitlement-checking* half of that sentence is now known live even though the *purchase* half is not disputed. Both hinge on the same unverified production-liveness question that task `0009` owns.
- ⚠️ Flagged, unchanged and still open from the two prior runs: [[wiki/systems/telemetry]] carries the telemetry dashboard URL in its monitoring-gap section. Out of scope here.
- No new pages created. Pages updated: 5 (`player-infrastructure`, `adr-102-privilege-refresher-fails-open`, `architecture-overview`, `sprint-backlog`, `index.md`).

## 2026-08-21 — ingest

- Scope: the five Sprint 4 task folders closed by the 2026-08-14 sprint-ship-loop run, supplied explicitly by the caller (fkit-lead). All five closed with the `(agent-closed — not owner-verified)` marker — carried onto every page and into the index/sprint-4 entries. Context read per procedure: each folder's `plan.md` / `worklog.md` / `review.md` (0049 has no `review.md` by owner ruling — review of record is the pre-fkit ledger in `ai-agents/reviews/`; 0019 additionally has `live-verification-checklist.md`).
- Ingested: `ai-agents/tasks/done/0019-yandex-payments-impl/brief.md` → created [[wiki/tasks/yandex-payments-implementation]] — catalog cache in the boot batch, profile-server `POST /v1/payments/yandex/{intent,complete,reconcile}`, HMAC verifier (dual-construction until the first live payload), migration 002, sole-authority paid-flags rule, owner rulings (profile-server placement, infra-only/no CTA, deferred live verifications), and the owner-ruled residuals. No secrets: `YANDEX_PAYMENTS_SECRET` referenced as a mechanism (env var name already in repo docs), no values, no endpoints beyond what repo docs carry.
- Ingested: `ai-agents/tasks/done/0041-map-population-army-labels/brief.md` → created [[wiki/tasks/map-troops-labels]] — troops `current / max` + red attacking-troops line in `NameLayer`, the R1 nowrap fix, and the honest coverage gaps (singleplayer-only live validation; zero-troop and dark-terrain cases not shown; pre-existing 360×430 density left to the owner).
- Ingested: `ai-agents/tasks/done/0042-starting-gold-public-modifier/brief.md` → created [[wiki/tasks/starting-gold-public-modifier]] — new `startGold` GameConfig field across schema/literals, fifth weird sub-option, badge/localization, and the residuals (owner-side live check, deploy-window desync-kick, R1 partial-PUT dead guard, R2 pre-existing RNG seam).
- Ingested: `ai-agents/tasks/done/0046-feedback-remove-contact-field/brief.md` → created [[wiki/tasks/feedback-remove-contact-field]] — end-to-end 152-ФЗ removal, Zod strip of stale-client payloads, zero review findings, live checks still owner-side, and the carried owner flag that the email-subscribe modal is the larger remaining PII surface.
- Ingested: `ai-agents/tasks/done/0049-degraded-mode-full-ux-treatment/brief.md` → created [[wiki/tasks/degraded-mode-ux-treatment]] — `isYandexDegraded()` + distinct card state, live simulation of cases (c) and (a), case (b) explicitly NOT live-verified (unit tests only), analytics pull deferred post-close, no-fresh-review-round ruling recorded.
- Updated for content (not just links): [[wiki/features/feedback-button]] (contact field removed from Form/Implementation, removal note added), [[wiki/tasks/yandex-payments-investigation]] (implementation-shipped note), [[wiki/tasks/citizenship-card-guest-cta-no-sdk]] (degraded-mode follow-up shipped), [[wiki/systems/flashist-init]] (initPayments in the boot batch; degraded-mode gotcha resolved into `isYandexDegraded()`), [[wiki/systems/player-profile-store]] (payments endpoints bullet, paid-verification gotcha updated), [[wiki/tasks/sprint4b-weird-setting-modifier]] (four → five sub-options, ~4% each), [[wiki/decisions/sprint-4]] (five table rows to done-with-caveat, three stale consequences rewritten, five Related links).
- Updated for backlinks only: [[wiki/systems/rendering]], [[wiki/decisions/adr-103-identity-trust-seam]], [[wiki/decisions/personal-data-152fz-compliance]], [[wiki/tasks/email-subscribe-modal]], [[wiki/tasks/citizenship-xp-progress-ui]].
- `index.md`: five new task lines added; the [[wiki/decisions/sprint-4]] line rewritten to reflect the 2026-08-14 closes with the agent-closed caveat.
- Skipped (working artifacts, per procedure — read as context only, not paged): the `plan.md` / `worklog.md` / `review.md` / `live-verification-checklist.md` / `evidence/` siblings in all five folders.
- Targeted lint on the new pages: all wiki-links resolve, all backlinks present, all five pages indexed.

## 2026-08-23 — ingest
- Sync window: `c8a204110d2d121374e0c39b2f2d9be6e89a5604` → HEAD (`14613bb971edc085ee7bd4f1da05b0096c3c4673`)
- Changed source files detected: 180+ paths under `ai-agents/` across 16 commits — the FKIT-migration commits (`8a86ee5`, `52a7340`, `6462e59`) re-committed working-tree state the 2026-08-08/09 syncs and the 2026-08-21 targeted ingest had already ingested, plus ID-renumbering path churn; the substantive delta reduced to the files below.
- Ingested: `ai-agents/tasks/done/0054-hide-citizenship-card-behind-client-flag/brief.md` → created [[wiki/tasks/hide-citizenship-card-flag]]; updated [[wiki/tasks/degraded-mode-ux-treatment]], [[wiki/tasks/citizenship-xp-progress-ui]], [[wiki/tasks/citizenship-card-guest-cta-no-sdk]], [[wiki/systems/flashist-init]], [[wiki/systems/analytics]], [[wiki/decisions/sprint-4]]
- Ingested: `ai-agents/tasks/done/0055-master-parseable-lobbies-body-and-worker-exit-diagnostics/brief.md` → created [[wiki/tasks/master-lobbies-worker-exit-diagnostics]]; updated [[wiki/systems/networking]], [[wiki/decisions/sprint-4]], [[wiki/decisions/sprint-backlog]]
- Ingested: `ai-agents/knowledge-base/incidents/2026-08-22-prod-public-lobbies-empty-outage.md` (created `419a116`, amended `201872a`) → created [[wiki/decisions/incident-2026-08-22-public-lobbies-outage]]; updated [[wiki/systems/networking]], [[wiki/systems/player-profile-store]], [[wiki/decisions/adr-101-fail-soft-xp-crediting]]
- Ingested: `ai-agents/sprints/plan-sprint-4.md` (post-2026-08-21 changes: `e4f01e6`, `419a116`, `201872a`) → updated [[wiki/decisions/sprint-4]] — 0017/0018 blockers rewritten to the verified `0062` gate, 0054/0055 done rows, outage-track and promoted config-drift rows (0056/0057/0060/0062/0063)
- Ingested: `ai-agents/sprints/backlog.md` (`419a116`, `201872a`, `6462e59`) → updated [[wiki/decisions/sprint-backlog]] — board-evolution note: folder-migration ID map, 0043–0048 scoping, 0048 email-subscribe fold-in (owner-ruled 2026-08-21), heal tasks 0050–0053, outage follow-ups 0058/0059/0061/0064, 0057/0062 promotions, misroute re-estimate under 18/20 quorum
- Ingested: `ai-agents/tasks/backlog/0048-compliance-152fz-notification-consent/brief.md` scope addition (`b7760ff`; summarized via decision/board pages, not paged — backlog rule) → updated [[wiki/decisions/personal-data-152fz-compliance]], [[wiki/tasks/feedback-remove-contact-field]] (owner flag marked resolved)
- Ingested: `ai-agents/knowledge-base/conventions/task-id-allocation.md` (new) + `conventions/README.md` + `task-status-vocabulary.md` clarification → updated [[wiki/systems/agent-conventions]] (seven → eight conventions; Moved-to sprint-identity caveat)
- Ingested: `ai-agents/knowledge-base/analytics-event-reference.md` (`0beb899`) → updated [[wiki/systems/analytics]] — `UI:Tap:PurchaseCitizenship` registered by 0019, fires only once 0018 wires the button; flag-off surface-event suppression noted
- Skipped (backlog briefs, per procedure): `0017`/`0018` flip-ON coupling notes (`e4f01e6`) — recorded on [[wiki/tasks/hide-citizenship-card-flag]] and [[wiki/decisions/sprint-4]] instead; `0056`–`0064` briefs — summarized on the sprint-4/sprint-backlog pages
- Skipped (path-string ID-renumbering churn only, no new knowledge): `personal-data-152fz-findings.md`, `sprint4-player-profile-store-findings.md`, `geoconflict-producer-knowledge-base.md`, `s4-profile-02-guest-localstorage-cancellation-2026-06-13.md`, `security-vps-credential-leak-postmortem.md`, `announcements-system-guide.md`, `profile-backup-restore-runbook.md`, `architecture.md`, ADR-104/105, the four `ai-agents/tasks/cancelled/s4-*.md` files, `sprints/done/plan-sprint-4b.md`, `sprints/sprint-backlog.md`
- Skipped (shape-only reconciliation, task `0004` scope — no new synthesized knowledge): `plan-sprint-4c.md`, `plan-sprint-5.md` status tables; `plan-sprint-6.md` change was the Sprint-5-cosmetics-store correction already ingested 2026-08-09
- Skipped (not ingest-worthy per procedure): `ai-agents/reviews/*` (review artifacts), `ai-agents/knowledge-base/reports/fkit-dashboard-plan-sprint-resolution-defect-2026-08-10.md` (tooling defect report; its outcome is carried as backlog tasks 0050–0053 on [[wiki/decisions/sprint-backlog]]), the five 2026-08-14 ship-batch briefs (already paged 2026-08-21), `plan.md`/`worklog.md`/`review.md`/`evidence/` working artifacts, READMEs and `.gitkeep` scaffolding
- ⚠️ Flagged: the spawning caller stated the 2026-08-22 outage diagnosis was "conversation-only, not in any file". That was stale — the committed incident record exists and was ingested as a real source. Nothing was invented.
- Targeted lint on the changed pages: all introduced wiki-links resolve; backlinks added at write time.

## 2026-08-23 — lint
- Issues found: 15
- Issues fixed: 4
- Issues flagged for human review: 6
- Issues deferred to a tracked task: 5
- Fixed (stale claims invalidated by the 2026-08-23 sync's findings): [[wiki/decisions/sprint-4]] header still called the citizenship chain "active" and the Decision text called crediting "live" — both now carry the verified `0062` prod no-op and the 0054 card-hide; [[wiki/systems/project-brief]] current-focus paragraph rewritten the same way (dated update, original date kept); [[wiki/tasks/profile-match-end-crediting]] gained the production-status caveat.
- Flagged, not fixed (needs a human call): 6 vault ADR pages (`adr-101`, `adr-103`, `adr-104`, `adr-105`, `adr-106`, `adr-107`) carry abbreviated filenames vs their knowledge-base counterparts — same numbers, verified same decisions, but the copy-the-filename-verbatim convention says they should match. `> **LINT WARNING:**` blockquotes added in place; repair is rename-plus-relink or accept the abbreviation as standing style. ADR numeric-collision check (both directions, plus the separate knowledge-base duplicate pass, case-insensitive, regular files only): clean. Headings agree with filenames.
- Deferred to task `0052` (owner-ruled to run after `0003`, one pass over both rename maps — not fixed piecemeal here): 5 stale legacy task-file paths in [[wiki/decisions/licensing-compliance]], [[wiki/decisions/profile-storage-strategy]], [[wiki/decisions/sprint-4]], [[wiki/decisions/sprint-backlog]], [[wiki/features/announcements]].
- Mechanical sweep over all 140 pages: index↔file coverage clean, 0 broken wiki-links, 0 one-way links, required metadata present on every page, 0 orphans. `karpathy-vault` mention in [[wiki/decisions/fkit-transfer-blueprint]] confirmed deliberate history, left alone. The email-subscribe/152-ФЗ cross-links added during this session's sync were re-verified bidirectional.

## 2026-08-23 — lint (follow-up)
- Owner ruling relayed via the lead session: the abbreviated vault ADR slugs are ACCEPTED as standing style — do not rename.
- Removed the six `LINT WARNING` slug-divergence blockquotes placed earlier today on [[wiki/decisions/adr-101-fail-soft-xp-crediting]], [[wiki/decisions/adr-103-identity-trust-seam]], [[wiki/decisions/adr-104-archiving-disabled]], [[wiki/decisions/adr-105-compact-maps-out-of-rotation]], [[wiki/decisions/adr-106-flags-suppressed]], [[wiki/decisions/adr-107-turn-interval-1-5x]].
- Recorded the convention in `schema.md` (ADR page naming note under the Decision Page template): slug abbreviation vs the knowledge-base counterpart is accepted style and must not be re-flagged; number match/uniqueness and heading agreement remain lint checks.
- Informational, no page edit: owner ruled task `0055` deploys with the next batch — the undeployed caveat on [[wiki/tasks/master-lobbies-worker-exit-diagnostics]] stays accurate until then.

## 2026-08-24 — ingest
- Sync window: `14613bb` → HEAD (`00d7a64`)
- Changed source files detected: 22 (8 ingest-worthy after filtering)
- Ingested: `ai-agents/tasks/done/0066-licensing-remediation-proprietary-purge/brief.md` → created [[wiki/tasks/licensing-remediation]]; updated [[wiki/decisions/sprint-4]], [[wiki/decisions/licensing-compliance]] — done agent-closed, **NOT deployed**; 0065's flip-ON gate is "0066 DEPLOYED"
- Ingested: `ai-agents/knowledge-base/reports/s4-licensing-asset-audit-findings.md` (0025 audit, complete 2026-08-23) → updated [[wiki/decisions/licensing-compliance]] (Open Items table replaced by the audit outcome: V1 violation, A1 trademark, H1–H3 hygiene, ShareAlike note), [[wiki/decisions/sprint-4]] (0025 row In progress — audit complete, task not closed)
- Ingested: `ai-agents/sprints/plan-sprint-4.md` (`e15bac7`, `7b58655`, `12eb6ad`) → updated [[wiki/decisions/sprint-4]] — 0012/0017/0018 re-scoped local-first/mock-first (owner-ruled 2026-08-23, "don't block on Yandex externals"); 0017/0018 built + review-converged 2026-08-24 on local/mock scope only, both OPEN pending live tails; new 0065 row (blocked on 0014 AND 0062); 0062 blocker rewording; 0066 done row
- Ingested: `ai-agents/knowledge-base/analytics-event-reference.md` (`12eb6ad`, `00d7a64`) → updated [[wiki/systems/analytics]] — new Citizenship Funnel Events section (Purchase:Started/Completed/Abandoned:Citizenship, Citizenship:Earned:XP, all 0054-flag-gated, none live); `UI:Tap:PurchaseCitizenship` supersedes the 0021-planned `UI:Tap:CitizenshipBuy` (0021 brief corrected `00d7a64`)
- Ingested: `ai-agents/sprints/done/plan-sprint-4c.md` (rename-only archive, `821d610`) → updated [[wiki/decisions/sprint-4c]] source path + archived/closed note; index line updated
- Skipped (backlog briefs, per procedure — statuses carried via the sprint-4 page instead): `0012`, `0017`, `0018`, `0021`, `0025`, `0053`, `0065` briefs
- Skipped (in-folder working artifacts, per procedure): `0017`/`0018`/`0066` `plan.md`/`worklog.md`/`review.md`, `0017` screenshot
- Skipped (no content change beyond already-ingested knowledge): `0014` brief touch in pre-watermark history — not in this window
- Targeted lint on the changed pages: all introduced wiki-links resolve; [[wiki/tasks/licensing-remediation]] backlinks bidirectional at write time

## 2026-08-24 — lint
- Issues found: 3 (+5 known-deferred)
- Issues fixed: 3
- Issues flagged for human review: 0
- Issues deferred to a tracked task: 5 (unchanged — task `0052` legacy task-file paths, owner-ruled to stay deferred)
- Fixed (stale claims dated by the 2026-08-23/24 re-scope and audit): [[wiki/tasks/hide-citizenship-card-flag]] flip-ON coupling no longer rides the 0017/0018 builds — moved to 0017's Deferred Live Tail and 0065's go-live step (0066-DEPLOYED-gated); [[wiki/tasks/yandex-payments-implementation]] live-verification checklist now absorbed into 0065; [[wiki/systems/project-brief]] paid-IAP audit gate updated — audit ran, V1 found, 0066 built but not deployed, gate still open. Backlink [[wiki/tasks/licensing-remediation]] ↔ [[wiki/systems/project-brief]] added.
- Mechanical sweep over all 141 pages: index↔file coverage exact (141/141), 0 broken wiki-links, 0 one-way links, 0 orphans, required metadata present per page type. ADR cross-check (case-insensitive, numeric, regular files only, all three enumerations): 7 vault ADRs (101–107) each match a same-numbered knowledge-base counterpart, headings agree, no vault or knowledge-base collisions. Abbreviated ADR slugs not flagged — accepted standing style per schema.md (owner-ruled 2026-08-23).
- Purged-asset sweep (0066 delta): remaining `proprietary`/favicon/brand mentions in [[wiki/systems/game-overview]] and [[wiki/systems/project-operations]] are constraint statements, still accurate — left alone.

## 2026-08-24 — lint (follow-up)
- Owner ruling relayed via the lead session (AskUserQuestion, 2026-08-24): the dashboard URL in the Monitoring and Alerting Gap section of [[wiki/systems/telemetry]] is REMOVED per the no-endpoints-in-artifacts rule; the prose now describes the dashboard's location (public HTTPS entry point on the telemetry VPS) without the endpoint.
- Standing flag RETIRED: the "dashboard URL in monitoring-gap section" finding, re-flagged by the last 3 lint runs, is resolved — future lints must not re-flag it.
- Resolved by extension: the same host also appeared once in the page's Summary section (line 8); the URL removed there too, same treatment (destination described without the host string) — lead-extended per the ruling's rationale, owner informed 2026-08-24.
- No other pages touched; no commits.

## 2026-08-25 — lint (task-path sweep for 0003)
- Owner-authorized (lead session, 2026-08-25): task `0003` moved 118 closed briefs from loose `ai-agents/tasks/{done,cancelled}/<legacy>.md` into `<board>/<NNNN>-<slug>/brief.md` folders (`0074`–`0191`) plus `hf11a-hotfix-stale-build-investigation-plan.md` → `done/0110-stale-build-investigation/plan.md`. Source of truth: the frozen 118-row map in `ai-agents/tasks/backlog/0003-migrate-done-cancelled-tasks-to-folders/worklog.md`.
- Rewrote every vault reference to the 119 migrated files: 96 lines in 89 pages — 73 `wiki/tasks/*` pages (`**Source**` fields), [[wiki/decisions/sprint-4]] (4), [[wiki/decisions/cancelled-tasks]] (2), [[wiki/decisions/profile-storage-strategy]] (2), [[wiki/decisions/sprint-4c]], [[wiki/decisions/sprint-3]], [[wiki/decisions/personal-data-152fz-compliance]], [[wiki/decisions/hvn-balance-pr70-no-ship]], [[wiki/decisions/hotfix-post-sprint2]], [[wiki/features/reconnection]] (2), [[wiki/features/feedback-button]] (2), [[wiki/features/tutorial]], [[wiki/features/announcements]], [[wiki/features/ai-players]], [[wiki/systems/telemetry]], [[wiki/systems/player-profile-store]], [[wiki/systems/analytics]]. Two bare (path-less) mentions in [[wiki/decisions/profile-storage-strategy]] and [[wiki/systems/analytics]] were expanded to the full new path. Full-filename matches only; `index.md` carried no such paths (unchanged); this log's 137 historical lines left as-is.
- Verified: vault grep for all 119 legacy names → hits only in `log.md` history; all 92 distinct new `ai-agents/tasks/{done,cancelled}/NNNN-*/{brief,plan}.md` paths referenced by pages exist on disk; `git diff --numstat` shows 89 vault files, every one line-for-line (no line added or dropped).
- Left untouched (not in the 0003 map — pre-existing `0002`-era backlog names, still deferred to task `0052`): `ai-agents/tasks/backlog/s4-player-profile-store-impl.md` in [[wiki/decisions/profile-storage-strategy]] (lines 8, 17) and `ai-agents/tasks/backlog/s4-investigate-null-id-errors.md` in [[wiki/decisions/sprint-4]] (line 21); plus the 5 legacy paths the 2026-08-23/24 lints already deferred to `0052`.
- No commit; nothing written outside `ai-agents/wiki-vault/`.

## 2026-08-28 — ingest
- Sync window: `00d7a64` → HEAD (`c86b87d`) — commits `282655c`, `dc90719`, `c86b87d` ("Sprint push" ×3). Read from the working tree, which is clean at `c86b87d`.
- Changed source files detected under `ai-agents/` (excluding the vault): 214 paths, of which **119 are rename-only** (task `0003`'s legacy-flat → `NNNN-slug/brief.md` folder migration, already swept in the vault on 2026-08-25) and **~60 are mechanical path-reference rewrites** from commit `282655c` (the same rename map applied inside knowledge-base, reviews and sprint docs — no new knowledge). **12 sources were ingest-worthy.**
- Ingested: `ai-agents/knowledge-base/decisions/adr-109-worker-index-fixed-placement-contract-move-the-id.md` → created [[wiki/decisions/adr-109-worker-index-placement-contract]] (accepted 2026-08-26; the index is a fixed placement contract — move the game ID, never the index; options (i)–(iv) and their rejections; private-lobby exposure and wedged-but-alive workers recorded as owner-accepted tradeoffs)
- Ingested: `ai-agents/knowledge-base/decisions/adr-108-owner-set-active-sprint-pointer.md` + `ai-agents/knowledge-base/reports/2026-08-24-eval-active-sprint-pointer.md` → created [[wiki/decisions/adr-108-active-sprint-pointer]] (accepted 2026-08-24; **direction for upstream fkit — nothing in this repo changes**; interim rule is to ask for status by name)
- Ingested: `ai-agents/tasks/done/0057-.../brief.md` + `ai-agents/knowledge-base/reports/2026-08-26-0057-worker-routing-dead-worker-findings.md` → created [[wiki/tasks/worker-routing-dead-worker-investigation]]
- Ingested: `ai-agents/tasks/done/0056-.../brief.md` → created [[wiki/tasks/worker-crash-recovery-and-quorum-gate]]
- Ingested: `ai-agents/tasks/done/0192-.../brief.md` → created [[wiki/tasks/schedule-public-games-onto-ready-workers]]
- Ingested: `ai-agents/tasks/done/0193-.../brief.md` → created [[wiki/tasks/fetchlobbies-in-flight-guard]]
- Ingested: `ai-agents/tasks/done/0194-.../brief.md` → created [[wiki/tasks/worker-reject-departed-requester-create]]. ⚠️ Its brief is **deliberately superseded by its `plan.md`** on the central point (the specified synchronous socket check was measured not to fire; a bounded 10 ms settle wait shipped instead) — the page records that, per the brief's own warning box.
- Ingested: `ai-agents/tasks/cancelled/0072-deploy-time-config-guard/brief.md` → updated [[wiki/decisions/cancelled-tasks]] (new section: cancelled 2026-08-24 as a duplicate of `0064`, specifics merged; the `0062`/`0063` failure class it recorded kept)
- Ingested: `ai-agents/sprints/plan-sprint-4.md` → updated [[wiki/decisions/sprint-4]] — outage-track rows 0056/0057 flipped to done and 0192/0193/0194 added; the 0055 row's "unpushed branch" note corrected (it reached `dev` via PR #133); the 0012 row updated to built-but-blocked; Name Change / Citizen Verified Icon rows given their IDs `0067` / `0068`
- Ingested: `ai-agents/sprints/backlog.md` → updated [[wiki/decisions/sprint-backlog]] — new briefs `0069` (auth-strategy decision), `0070` (`TokenLoginModal` silent failure, follows 0069's ruling), `0071` (map label density at mid-zoom), `0073` (inert upstream HTML leftovers); `0064` noted as the surviving guard task after `0072`'s cancellation
- Ingested: `ai-agents/knowledge-base/architecture.md` + `ai-agents/knowledge-base/analytics-event-reference.md` (task `0012` personal inbox) → updated [[wiki/features/announcements]] (new Personal-inbox subsection: tab strip, the three routes, template-vs-literal sends, `player_messages`, the never-throwing `InboxSender` seam, the `CITIZENSHIP_CARD_ENABLED` gate), [[wiki/systems/player-profile-store]] (schema + routes), [[wiki/systems/analytics]] (new Personal Inbox Events section — `Inbox:Opened`, `Inbox:LoadFailed`, the two tab taps)
- Also updated: [[wiki/systems/networking]] (post-outage master/worker coordination replaces the two pre-fix gotchas), [[wiki/decisions/incident-2026-08-22-public-lobbies-outage]] (new Outcome section + track-status note), [[wiki/systems/telemetry]] (**stale claim corrected — see the lint entry**), [[wiki/decisions/adr-numbering-two-series]], [[wiki/decisions/adr-103-identity-trust-seam]], `index.md`
- Skipped (rename-only, no content change): the 119 `0003` migration renames — the vault swept these on 2026-08-25.
- Skipped (mechanical path rewrites from `282655c`, no new knowledge): `adr-103`, `adr-105`, `geoconflict-overview.md`, `pre-s4-player-infra-audit-*`, `s4-preexisting-infra-impact-*`, `personal-data-152fz-findings.md`, `profile-backup-restore-runbook.md`, the `ai-agents/reviews/*` ledgers, `sprints/done/*`, and ~15 other knowledge-base files.
- Skipped (backlog briefs, per procedure — statuses carried via the sprint pages instead): `0012`, `0062`, `0063`, `0067`–`0071`, `0073`, `0004`, `0017`, `0018`, `0021`, `0026`, `0030`, `0032`, `0034`, `0035`, `0044`, `0048`, `0051`, `0052`, `0064`
- Skipped (in-folder working artifacts, per procedure): every `plan.md` / `worklog.md` / `review.md` in the window — **except** as *evidence* for two claims: `0056`'s worklog (the measured OTEL attribute behaviour) and `0194`'s plan (the shipped design that supersedes its brief).
- Targeted lint on the changed pages: 6 one-way links introduced by this ingest, all fixed the same pass; 0 broken links; 0 pages missing from `index.md`.

## 2026-08-28 — lint
- Issues found: 5 (+3 known-deferred). Issues fixed: 5. Flagged for human review: 1. Deferred to a tracked task: 3.
- **Stale claim corrected (the headline one):** [[wiki/systems/telemetry]] said "Winston OTEL transport silently drops extra arguments — embed all error details in the message string", in **two** places (the Logs architecture bullet and the Gotchas list). Corrected to what was **measured** on 2026-08-27 during task `0056`'s verification 4a (worker deaths observed in Uptrace, dev environment): a **single meta object survives as log attributes** — `workerIndex`, `clusterId`, `pid`, `signal`, `restartsInWindow`, `windowMs`, `missingWorkerIndices`, `readyCount`, `numWorkers`, `quorum` all arrived — and the one exception observed is that **an attribute whose value is `null` is dropped** from the attribute set, while the message text still carries it. Deliberately **not** overstated beyond that observation: the multi-argument (`Symbol(splat)`) form was never exercised in the run, so the page now says the claim about it is a code reading, not an observation. Also recorded: Uptrace free-text search did not match those lines, attribute filters did. Evidence: `ai-agents/tasks/done/0056-restore-worker-crash-recovery-and-survivable-scheduling-gate/worklog.md`.
- **Stale claim corrected:** [[wiki/tasks/master-lobbies-worker-exit-diagnostics]] said task `0055`'s commit `419a116` was on an **unpushed** branch, "not pushed, not deployed". Per `0057` findings §1 it reached `dev` via **PR #133 (`7410bfb`)**. Corrected, with the honest residual kept loud: **whether prod has it is UNKNOWN — never checked.** The page's "production still runs with crash recovery disarmed" line was re-grounded rather than deleted: `0056` has landed on `dev` but no production deploy of the track is confirmed.
- **Stale claim corrected:** the same page's outage-track order and [[wiki/decisions/sprint-backlog]]'s `0057` note, both of which predated the track's extension to `0192`/`0193`/`0194` and its close.
- Fixed: 6 one-way links (all introduced by this run's own ingest) — backlinks added on [[wiki/decisions/incident-2026-08-22-public-lobbies-outage]], [[wiki/systems/telemetry]], [[wiki/tasks/master-lobbies-worker-exit-diagnostics]], [[wiki/tasks/worker-crash-recovery-and-quorum-gate]].
- Mechanical sweep over all 148 pages: index↔file coverage exact (148/148), **0 broken wiki-links, 0 one-way links, 0 orphans**, required metadata and required sections present for every page type. ADR cross-check (numeric, case-insensitive): 9 vault ADRs (101–109) each match a same-numbered knowledge-base counterpart, no collisions on either side. Abbreviated ADR slugs not flagged — accepted standing style per `schema.md` (owner-ruled 2026-08-23).
- **Deferred to task `0052` (unchanged ruling):** 3 dangling legacy task paths remain under `wiki/` — `ai-agents/tasks/backlog/s4-player-profile-store-impl.md` in [[wiki/decisions/profile-storage-strategy]], `ai-agents/tasks/backlog/s4-investigate-null-id-errors.md` in [[wiki/decisions/sprint-4]], `ai-agents/tasks/backlog/mobile-webgl-rendering.md` in [[wiki/decisions/sprint-backlog]]. All three are `0002`-era backlog names, which is exactly `0052`'s remaining scope. **One of `0052`'s twelve listed occurrences was discharged incidentally by this ingest** — `8d-b-task-personal-inbox.md` in [[wiki/features/announcements]], rewritten to `ai-agents/tasks/backlog/0012-personal-inbox/brief.md` because that page's inbox claim was being rewritten anyway.
- **Flagged for human review, not changed:** six vault pages carry public hostnames — `api.geoconflict.ru` (5 pages) and the player-facing `t.me` / `vk.com` channel URLs (2 pages). No credentials, DSNs, IPs, or `persistentID` values anywhere in the vault. The 2026-08-24 owner ruling that removed a URL from this vault was specifically about the **telemetry dashboard** endpoint; it was not a blanket hostname purge, and these entries have survived several lints since. Left as-is pending an owner call — see the report's NEEDS-DECISION.
- `log.md` not edited above this line; nothing written outside `ai-agents/wiki-vault/`; no commit.

## 2026-08-28 — ingest (sync)
- Sync window: `c86b87d` → HEAD (`c99110f`). ⚠️ **The commit delta alone was one file** (`plan-sprint-4.md`); today's work is almost entirely **uncommitted in the working tree**, so the working-tree delta under `ai-agents/` was ingested alongside it. The watermark is HEAD, so that work will be re-seen (harmlessly) when it is committed.
- Changed ingest-worthy source files detected: 6 (1 committed, 5 working-tree).
- Ingested: `ai-agents/tasks/done/0067-name-change-citizens-only/brief.md` (+ its `worklog.md` and the sprint row as evidence) → created [[wiki/tasks/citizenship-name-change]]
- Ingested: `ai-agents/tasks/done/0068-citizen-verified-icon/brief.md` (+ its `worklog.md` as evidence) → created [[wiki/tasks/citizen-verified-icon]]
- Ingested: `ai-agents/knowledge-base/architecture.md` §5 + §9 (the `0198` delta) → created [[wiki/decisions/windoworigin-url-join-defect]]; also updated [[wiki/systems/architecture-overview]] (new §5 bullet + the §9 look-alike-trap table), [[wiki/systems/networking]], [[wiki/systems/flashist-init]]
- Ingested: `ai-agents/tasks/backlog/0195-forward-yandex-payments-secret-in-profile-deploy/brief.md` (the recurring-class content only, not a task page) → created [[wiki/decisions/config-parity-failure-class]]
- Ingested: `ai-agents/sprints/plan-sprint-4.md` → updated [[wiki/decisions/sprint-4]] — `0067`/`0068` rows flipped backlog → done with their built-awaiting-deploy posture and their unsoftened residuals; four new rows (`0195`–`0198`); a new header note and four new Consequences bullets
- Also updated: [[wiki/systems/player-profile-store]] (name-change routes + migration 004, the `is_citizen` game path, and three new production-gap gotchas), [[wiki/systems/configuration]], [[wiki/systems/game-loop]], [[wiki/systems/localization]], [[wiki/decisions/adr-103-identity-trust-seam]], [[wiki/decisions/adr-104-archiving-disabled]], [[wiki/decisions/adr-109-worker-index-placement-contract]], [[wiki/decisions/incident-2026-08-22-public-lobbies-outage]], [[wiki/tasks/hide-citizenship-card-flag]], [[wiki/tasks/citizenship-xp-progress-ui]], [[wiki/tasks/yandex-payments-implementation]], `index.md`
- Skipped (backlog briefs, per procedure — no task pages created): `0195`, `0196`, `0197`, `0198`. Their **content** was ingested where it is durable knowledge (the `0198` production defect and the `0195` failure class each got a decisions page); `0196` and `0197` are recorded as sprint-board rows only, since neither has produced a finding yet.
- Skipped (backlog briefs, modified but not done): `0064`, `0065` — their status changes are carried by the sprint page.
- Skipped (in-folder working artifacts, per procedure): every `plan.md` / `review.md` in the window — **except** `0067`'s and `0068`'s `worklog.md`, read as evidence for what actually shipped versus what the briefs specified.
- Link repairs: 0 rotted `tasks/backlog/0067-*` / `0068-*` paths existed in the vault (checked; those pages did not exist before today).
- Targeted lint on the changed pages: every new page's links resolve and every one is reciprocated; 0 one-way links left.

## 2026-08-28 — lint
- Mechanical sweep over all 152 pages: **0 broken wiki-links** (152 distinct link targets resolved), index↔file coverage exact, 0 orphans, required metadata and required sections present for every page type.
- Stale claims fixed: 3 — [[wiki/decisions/sprint-4]]'s `0067`/`0068` rows still read `backlog` after both closed; the same page's citizenship-track narrative omitted the deploy line both tasks stop at; [[wiki/systems/player-profile-store]] described the payments endpoints as fail-closed-pending-a-key without recording that the key **cannot reach the box at all** (`0195`).
- Fixed: 0 one-way links remaining. Every link added by this run was reciprocated in the same pass.
- **Deferred, unchanged (task `0052`):** 3 dangling legacy task paths under `wiki/` — `s4-player-profile-store-impl.md` in [[wiki/decisions/profile-storage-strategy]], `s4-investigate-null-id-errors.md` in [[wiki/decisions/sprint-4]], `mobile-webgl-rendering.md` in [[wiki/decisions/sprint-backlog]]. All `0002`-era names, exactly `0052`'s remaining scope. Not fixed here.
- **Flagged for human review, not changed (same open question as the 2026-08-27 lint):** public hostnames — `api.geoconflict.ru` on 7 pages, the player-facing `t.me` / `vk.com` channel URLs on 3, `geoconflict.ru` on 8. ⚠️ **Counted, and the previous lint's "5 pages / 2 pages" figures were low** — they are corrected here, not silently carried. This run added the hostname to exactly one new page ([[wiki/decisions/windoworigin-url-join-defect]], where `geoconflict.ru/yandex-games_iframe.html` **is** the finding). No credentials, DSNs, tokens, keys, connection strings or IPs anywhere in the vault; this run named variables only, never values.
- ⚠️ **Not verifiable by lint, and stated as such:** every claim added today about `0067`, `0068` and `0198` is *build* evidence. **Nothing is verified in production.** The vault says so on every page carrying it; a future lint must not quietly promote "built" to "live".
- `log.md` not edited above this line; nothing written outside `ai-agents/wiki-vault/`; no commit.

## 2026-08-28 — amendment (correction to today's `0198` ingest — not a re-ingest)
- Trigger: task `0198`'s review finding **R1** (low, docs), owner ruled fix; `ai-agents/knowledge-base/architecture.md` §5 corrected by the coder. The vault carried the same imprecision.
- **The correction:** a URL wrongly concatenated onto `windowOrigin` never matches the worker route, but the outcome is **verb-dependent** — **non-GET (PUT/POST) → 404**; **GET → 200 with `static/index.html`** via nginx's catch-all `location /` → the master's SPA fallback `app.get("*")` (`src/server/Master.ts:689-691`), which sets no status, so a GET caller fails on a **JSON parse error, not a network error**.
- Amended [[wiki/decisions/windoworigin-url-join-defect]] — 3 spots: the measured table's outcome cell (bare `404` → verb-qualified, plus a new verb note under the table attributed to the §5 correction, with the Chrome measurement explicitly scoped to the non-GET path); the `path-prefix miss` paragraph (GET clause appended — the `PUT or POST therefore 404s` prose was already correct and was kept); the `indistinguishable from success` line (now notes the GET 200-with-HTML-body is even more success-shaped).
- Same bare-404 claim found and amended on 2 other pages touched by today's ingest: [[wiki/systems/architecture-overview]] (§5 bullet) and `index.md` (the catalog line). **Only that claim was changed on each.**
- Checked and left alone (already verb-scoped, not a bare claim): [[wiki/systems/networking]], which names the PUT and POST routes explicitly. Every other `404` occurrence in the vault is unrelated (flags suppression, `.map` 404s, archive endpoint, licensing checks).
- **Not re-ingested, not rewritten.** Preserved verbatim: the `fix BUILT but NOT DEPLOYED` banner, the measured pathname table rows, `The production failure is NOT the double-slash bug`, the `⚠️ Derived, NOT measured` invite-symptom label, and the owner rulings block. **Nothing here is verified in production.**
- **`.wiki-watermark` deliberately NOT advanced** — this corrects an existing ingest, it adds no new coverage.
- `log.md` not edited above this line; nothing written outside `ai-agents/wiki-vault/`; no commit.

## 2026-08-28 — ingest (sync)
- Sync window: `c99110f` → HEAD (`d442ac2`). The working tree is now **clean** — everything the earlier run ingested from the uncommitted tree (`0067`, `0068`, `0198`, `architecture.md` §5) is committed inside this window, so most of the delta is **already covered** and was not re-ingested.
- Changed source files detected: 21 (deduplicated). Ingest-worthy after filtering: 4.
- Ingested: `ai-agents/tasks/backlog/0199-yandex-invite-link-leaves-portal-iframe/brief.md` → created [[wiki/decisions/yandex-invite-portal-boundary]]. Filed as a **decision page with `Status: proposed`** because nothing is ruled: the owner approved *filing* the brief and confirmed the **Backlog / Unscheduled** placement (explicitly not Sprint 4), and ruled nothing else. Records the host-vs-path distinction from `0198`, the current invite string, the `location.search` sub-question, and the code fact below.
- Ingested: `ai-agents/tasks/backlog/0198-.../review.md` (close-out only) → updated [[wiki/decisions/windoworigin-url-join-defect]] and [[wiki/decisions/sprint-4]] with the terminal state **`🚧 Blocked — awaiting deploy proof` — review closed, task NOT Done**, six owner-confirmed residuals with binding re-raise conditions, and the fact that round-2 gates were **not** re-run (the 107/1075/exit-0 numbers stand on round 1).
- Ingested: `ai-agents/sprints/backlog.md` → updated [[wiki/decisions/sprint-backlog]] with the `0199` row and why it is off the Sprint 4 board.
- Verified-consistent, **not re-ingested**: `ai-agents/knowledge-base/architecture.md` §5 — its GET/404 verb correction was already amended into the vault earlier today; re-read and confirmed the vault matches.
- **Code fact recorded** on [[wiki/systems/flashist-init]], verified in source this run: `src/client/yandex-games_iframe.html:19` sets `window.flashist_isYandexPlatform = true` **unconditionally**, and `FlashistFacade`'s constructor (`FlashistFacade.ts:358-363`) sets `yaGamesAvailable = true` on that flag **or** a defined `window.YaGames`, so the flag alone suffices. Consequence: an off-portal load of that template still enters Yandex platform mode. ⚠️ **Written as an open measurement question, never as a behaviour claim** — what the SDK/ads/auth/payments path actually does off-portal is **not established**.
- **Stale mechanism corrected (2 spots, both on [[wiki/decisions/windoworigin-url-join-defect]]):** the trailing-slash sentence attributed the standalone-`index.html` substitution to nginx. Both `~* \.html$` and `location /` `proxy_pass` to the same master, so nginx never picks a file — the substitution is **Express's** (`express.static` hit vs the `app.get("*")` SPA fallback). Consequence was correct; only the layer was wrong. `ai-agents/knowledge-base/architecture.md` still carries the older wording — outside the vault, flagged not fixed.
- Skipped (already covered by the earlier working-tree ingest): `tasks/done/0067-*/brief.md`, `tasks/done/0068-*/brief.md`, `sprints/plan-sprint-4.md`. Skipped per procedure: the in-folder `plan.md` / `worklog.md` working artifacts, and backlog briefs `0064`/`0065`/`0195`/`0196`/`0197`/`0198` (already summarized on their board pages).
- Pages created: 1. Pages updated: 8 (`index.md`, sprint-4, sprint-backlog, windoworigin-url-join-defect, flashist-init, networking, citizen-verified-icon, plus this log).
- Targeted lint on the changed pages: every link added resolves and is reciprocated in the same pass; 0 one-way links left.
- `.wiki-watermark` advanced `c99110f` → `d442ac2` — this run adds **new coverage** (`0199`, `0198`'s close-out), not only a correction.
- ⚠️ **Nothing added by this run is verified in production.** `0067` / `0068` remain built-awaiting-deploy; `0198`'s fix is built and **not deployed**; `0199` is unstarted and unruled.
- Nothing written outside `ai-agents/wiki-vault/`; no commit.

## 2026-08-28 — lint
- Issues found: 6. Issues fixed: 4. Flagged for human review / carried forward unfixed: 2 classes.
- Mechanical sweep over all **153** pages: **0 broken wiki-links** (153 distinct link targets, all resolving), index↔file coverage **exact both ways**, **0 orphans**, required inline metadata and required sections present for every page type (**0 template drift**). The only unresolved `[[…]]` tokens in the vault are `schema.md`'s own template placeholders (`[[systems/...]]`, `[[features/attack]]`) — examples, not links; not counted, not "fixed".
- **ADR number/slug cross-check: clean.** 9 vault ADR pages, 9 knowledge-base ADRs, numbers compared numerically and case-insensitively over regular files only: no missing counterpart, no knowledge-base number collision, no vault duplicate, no heading/filename disagreement. Abbreviated vault slugs not flagged, per `schema.md`'s owner-ruled standing style.
- **Fixed — 2 one-way links** (both pre-existing, neither introduced today): [[wiki/decisions/sprint-backlog]] → [[wiki/tasks/worker-routing-dead-worker-investigation]] and [[wiki/systems/flashist-init]] → [[wiki/tasks/citizenship-name-change]]. Back-links added on the two targets.
- **Fixed — 1 stale source path.** [[wiki/tasks/licensing-remediation]] named `resources/images/Favicon.svg`, which no longer exists. The sentence was *historically* correct (task `0066` deleted that file), so it was clarified rather than rewritten: marked deleted and the live icon named — `resources/images/GeoConflictFavicon.svg`, which is what both HTML templates reference today. Full sweep of the other **147** `src/` / `tests/` / `resources/` paths cited across the vault: all exist.
- **Deferred, unchanged (task `0052`) — 3 dangling legacy task paths**, re-verified as still missing on disk: `s4-player-profile-store-impl.md` in [[wiki/decisions/profile-storage-strategy]], `s4-investigate-null-id-errors.md` in [[wiki/decisions/sprint-4]], `mobile-webgl-rendering.md` in [[wiki/decisions/sprint-backlog]]. `0002`-era names, exactly `0052`'s remaining scope, deferred by an unchanged ruling. **Reported, not fixed.**
- **Flagged for human review, still the open owner question from 2026-08-27 — public hostnames, RE-COUNTED this run rather than carried:** `api.geoconflict.ru` on **8** pages; the bare host `geoconflict.ru` on **3**; the player-facing `t.me/` and `vk.com` channel URLs on **3** (1 + 2). ⚠️ **The counts moved, and the reason is method, not drift** — the previous lint's `geoconflict.ru` figure was produced by an unescaped pattern whose `.` matched any character, so it silently counted the `api.` pages. The two hostname families are disjoint here (8 + 3 = 11 pages mentioning either). **This run added the bare host to 2 pages** — [[wiki/decisions/yandex-invite-portal-boundary]] and [[wiki/systems/flashist-init]] — where the URL **is** the finding.
- **Secret scan: clean.** No credentials, DSNs, tokens, keys, connection strings, private keys, or non-localhost IPs anywhere in the vault. This run named variables only, never values.
- **Both must-never-soften residuals re-verified present and un-softened**, on all four pages that carry them: `0068`'s **R3** (`isCitizen` on the unauthenticated lobby poll — valid **only** while the flag is purely cosmetic, **VOID** the moment anything of value is gated on it) and `0067`'s **publicly readable, unmoderated pending name — passes no gate at all, UNMITIGATED**.
- ⚠️ **Deploy-status language audited and holding.** Every "live" still in the vault next to `0067` / `0068` / `0198` refers to a *live test* or the *live production defect*, never to a deployed fix. **Nothing from 2026-08-28 is verified in production**; `0198`'s fix is built and NOT deployed. A future lint must not quietly promote "built" to "live".
- `log.md` not edited above this line; nothing written outside `ai-agents/wiki-vault/`; no commit.

## 2026-08-29 — owner ruling recorded (policy record — not an ingest, sync, or lint)
- **Recorded a standing owner ruling: public hostnames may remain in vault pages. CLOSED.** Source: the owner, 2026-08-29, via `AskUserQuestion` in the fkit-lead session; relayed to the wiki role for the write.
- **Home: `schema.md`, new section `## Standing Owner Rulings (binding on lint)`**, placed before Cross-Reference Rules. Chosen because `schema.md` is the rulebook a lint run already reads as ground truth, and it already carries the precedent — the 2026-08-23 owner-ruled ADR-naming style, written as a binding "lint must not flag" instruction. The new section cross-references that ruling rather than moving it.
- **Reasoning captured in the record:** `api.geoconflict.ru` (8 pages), bare `geoconflict.ru` (3), `t.me`/`vk.com` (3) are public endpoints already in the repo and the shipped client; none is a credential; on [[wiki/decisions/yandex-invite-portal-boundary]] the hostname **is** the finding.
- **Explicitly supersedes the open-question entries from the three prior lint runs** (the three lint entries above, all filed under `## 2026-08-28`). ⚠️ **Dating discrepancy recorded, not resolved:** the lead's instruction and the two later entries call the first of those "the 2026-08-27 lint", but that run's own log header reads 2026-08-28; there is no `## 2026-08-27` lint header in this file. Noted in the ruling itself. Those entries stay as written — append-only — and are now settled, not open.
- **Boundary written into the record, loudly:** the ruling covers **public hostnames only**. It does **not** license credentials, tokens, keys, DSNs, connection strings, private keys, or private/non-localhost IPs, and the secret scan must keep failing on those. A future reader must not read it as "hostnames are fine, therefore endpoints are fine".
- **No hostname was stripped, altered, or added anywhere in the vault.** No page content was rewritten. Pages touched: 3 — `schema.md` (new section), [[wiki/decisions/yandex-invite-portal-boundary]] (back-link to the ruling, per the bidirectional-link rule), and this log.
- `index.md` **not** touched — no page created or removed. `.wiki-watermark` **not advanced**: this is a policy record, not new source coverage.
- No sync and no lint run this turn; both ran 2026-08-28 and were clean (0 broken links, 0 orphans, 0 template drift, secret scan clean). Nothing written outside `ai-agents/wiki-vault/`; no commit, no push.

## 2026-08-30 — ingest (sync)

- **Sync window:** `d442ac29f27b9ba42ae361b15c208b8717e9d92b` → HEAD (`362a2f985aefb25651e4804b8e27d68cb8b382a2`), plus the uncommitted working tree — see the coverage note below.
- ⚠️ **Coverage note, stated because the watermark alone would have understated the delta.** `git log <watermark>..HEAD` over `ai-agents/` returned exactly **one** file (`knowledge-base/architecture.md`). Everything else this sync ingested is **uncommitted in the working tree**: the `0063` and `0197` task-folder moves into `done/`, the `0197` rename, the new findings report, the `0200` brief, and the sprint-plan/backlog edits. Ingesting the committed delta alone would have missed the entire session's work, so the working tree was swept as well. The watermark is advanced to `362a2f9` regardless; **a future sync will re-see those files once they are committed, and should treat them as already covered by this entry.**
- Changed ingest-worthy sources detected: **6** (1 committed, 5 uncommitted).

**Ingested:**

- `ai-agents/tasks/done/0063-prod-api-env-advertises-http-and-raw-ip/brief.md` → **created** [[wiki/tasks/prod-api-env-https-apex]]
- `ai-agents/tasks/done/0197-test-suite-reliability-investigation/brief.md` + `ai-agents/knowledge-base/reports/2026-08-29-0197-test-suite-reliability-findings.md` → **created** [[wiki/tasks/test-suite-reliability-investigation]]
- `ai-agents/knowledge-base/architecture.md` (§5 mechanism correction: the invite-link substitution is **Express's**, not nginx's) → **updated** [[wiki/systems/architecture-overview]], and **discharged the open flag** in [[wiki/decisions/windoworigin-url-join-defect]] that said §5 still carried the older wording
- `ai-agents/sprints/plan-sprint-4.md` → **updated** [[wiki/decisions/sprint-4]] (rows for `0062`, `0063`, `0066`, `0197`, `0198`; new `0200` row; deploy banner)
- `ai-agents/sprints/backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] (`0200` moved to Sprint 4; `0064` sequencing note)

**Production deploy `362a2f9` — ingested as a first-class fact, because it falsified a posture carried across nine pages.** Verified by commit ancestry in this repo plus the live evidence recorded in `0063`'s close-out. Everything on `dev` at that commit is in production: the whole 2026-08-22 outage track, `0066`, `0067`, `0068`, `0198`'s URL fix and `0063`'s config. **Updated:** [[wiki/decisions/sprint-4]], [[wiki/decisions/incident-2026-08-22-public-lobbies-outage]], [[wiki/decisions/windoworigin-url-join-defect]], [[wiki/decisions/config-parity-failure-class]], [[wiki/decisions/licensing-compliance]], [[wiki/decisions/yandex-invite-portal-boundary]], [[wiki/systems/networking]], [[wiki/systems/player-profile-store]], [[wiki/systems/project-brief]], [[wiki/tasks/licensing-remediation]], [[wiki/tasks/citizenship-name-change]], [[wiki/tasks/citizen-verified-icon]].

- ⚠️ **Every one of those updates says the same narrow thing and none of them says more:** the bytes are on the box; the behaviour was not checked. `PROFILE_INTERNAL_TOKEN` was **deliberately left blank** by the owner for this release, so `0062`'s shipped fix has never been exercised and citizenship is dark **by design**; `CITIZENSHIP_CARD_ENABLED` is still `false`; `0198`'s production proof is **unreachable**, not merely unrun (the private-lobby buttons are `display: none` on the Yandex template); `0066`'s three live checks were not run.

**Stale claims corrected at the same time** (all four flagged by the caller, all four confirmed against source before editing):

- **"The integration suite hangs without `--forceExit`"** — FALSE. Corrected in [[wiki/tasks/citizenship-name-change]] (the only vault page asserting it), with the disproof and the "a future hang is a real regression" rule.
- **"Five segfaulting suites"** — the count is **four**. Corrected in [[wiki/decisions/sprint-4]] and noted in [[wiki/tasks/citizen-verified-icon]], whose own `review.md` is the origin of the error and is finished output that was **not** edited.
- **"Environmental / jsdom / memory-pressure cause"** — refuted by experiment. Corrected in [[wiki/decisions/sprint-4]]; the full hypothesis table is on the new `0197` page.
- **The Node pin as a fix** — recorded explicitly as **NOT a mitigation** on [[wiki/tasks/test-suite-reliability-investigation]] and [[wiki/systems/architecture-overview]], with the reason (it pins to the very major the crash was reproduced on) attached so no retelling can quietly upgrade it.

- **Skipped, per procedure:** `ai-agents/tasks/backlog/0200-…/brief.md`, `0069`, `0070`, `0198`, `0195`, `0196` — backlog briefs, no task page created; their durable content is carried on the sprint and decision pages instead. In-folder `plan.md` / `worklog.md` / `review.md` skipped as working artifacts. `CLAUDE.md` is outside `ai-agents/` and so outside the sync filter; its new integration-test section is nonetheless recorded as the single source of truth on [[wiki/systems/architecture-overview]] and the `0197` page.
- Pages created: **2**. Pages updated: **15**. `index.md` updated (2 new entries, 6 corrected descriptions). `.wiki-watermark` advanced to `362a2f9`.
- Targeted lint on the changed pages: 0 broken links, 6 one-way links found and **all 6 fixed** with reciprocal back-links.

## 2026-08-30 — lint

- **Issues found: 8. Issues fixed: 8. Flagged for human review: 0.** (Plus the sync's own 6 one-way links, fixed in that pass and re-verified clean here.)
- **Most significant finding is a NEGATIVE one, and it is the answer to the question this lint was called on:** the `0197` rename and the `0063` folder move into `done/` **broke nothing in the vault**. Every vault page that mentions `0197` or `0063` mentions the **task ID**, never the folder path, so there was no path to rot. Verified by scanning every `ai-agents/tasks/...` path in `wiki/`, `index.md` and `schema.md` against disk, and by grepping the whole vault for the old folder name `0197-test-suite-reliability-segfault-and-integration-hang` — its only occurrences are the two deliberate before/after rename records on the new `0197` page and nowhere else. Nobody had checked; now someone has.

**Fixed (8):**

- **3 legacy task-filename pointers**, 4 occurrences, all naming files that no longer exist — the surviving `0002`-era residue that is task `0052`'s scope. `ai-agents/tasks/backlog/mobile-webgl-rendering.md` → `0031-mobile-webgl-rendering/brief.md` ([[wiki/decisions/sprint-backlog]]); `…/s4-investigate-null-id-errors.md` → `0032-investigate-null-id-errors/brief.md` ([[wiki/decisions/sprint-4]]); `s4-player-profile-store-impl.md` → `0013-player-profile-store-impl/brief.md`, **twice** in [[wiki/decisions/profile-storage-strategy]] — once as a bare stem and once as a `backlog/` path that is now a `done/` path. Prose unchanged; only the paths moved. `log.md` **not edited** — its 60 occurrences are historical record and are barred from repair by `0052`'s own hard constraint.
- **1 stale invocation left readable as current.** [[wiki/tasks/citizenship-name-change]]'s Outcome recorded `… --runInBand --forceExit` as its integration command. It is a true record of what was run then, so it is **kept and marked historical inline** rather than rewritten — a reader arriving at that line now sees that `--forceExit` is gone and that `npm run test:integration` is the command.
- **4 remaining "not deployed" postures** carried on [[wiki/systems/player-profile-store]], [[wiki/systems/project-brief]], [[wiki/decisions/yandex-invite-portal-boundary]] and [[wiki/decisions/incident-2026-08-22-public-lobbies-outage]] — corrected against release `362a2f9`. The incident page's was the sharpest: it told operators to assume **"production still runs with crash recovery disarmed"**, which was actively misleading after the deploy. It now records crash recovery as **armed and quiet, not proven** — nothing killed a worker in production to watch the supervisor restart it.

**Checked clean, with the method, so a future lint need not re-derive it:**

- **Structure** — all 155 pages carry their schema-required inline bold metadata and section headings for their type. 0 template drift, 0 missing fields.
- **Links** — 0 broken wiki-links, 0 one-way links, 0 pages missing from `index.md`, 0 orphans (every page has at least one inbound link from another page).
- **Source paths** — every `` `src/…` ``, `` `tests/…` ``, `` `resources/…` ``, `` `scripts/…` `` and `` `ai-agents/knowledge-base/…` `` path in the vault resolves on disk, with **one deliberate exception**: [[wiki/tasks/licensing-remediation]] names `resources/images/Favicon.svg` **as a file it says was deleted**. That is the claim, not a stale pointer. Left alone.
- **ADR numbers** — 9 vault ADR pages, 9 knowledge-base ADRs, numbers compared **numerically**, filenames matched **case-insensitively**, regular files only. 0 missing counterparts, 0 heading/filename disagreements, 0 duplicate numbers in `knowledge-base/decisions/`. Eight vault pages carry **abbreviated slugs** against their counterparts (e.g. `adr-104-archiving-disabled.md` ↔ `adr-104-match-archiving-disabled-until-s3-citizen-gated.md`) — **not flagged**, per `schema.md`'s owner ruling of 2026-08-23 making abbreviation the vault's accepted standing style.
- **Secrets** — clean. No connection string, key, token, DSN, private key, or IP literal (public or private) anywhere in `wiki/`, `index.md` or `schema.md`. The only regex hits were long `src/client/graphics/layers/...` paths tripping a base64 pattern.
- **Standing rulings honoured** — the public-hostname question is **CLOSED** per `schema.md` and was **not** re-raised. No open owner question is carried by this run.

### Addendum to the two entries above — 2026-08-30, watermark correction

⚠️ **The owner committed this run's in-flight vault work mid-run**, as `65a8fd2` ("Sprint push", authored 13:23:22 by the repo owner). **The wiki role did not commit and did not push** — it never does. That commit swept up the sync's pages and edits together with the task-folder moves, the `0197` rename, the findings report and the sprint-plan edits that this run had just ingested from the working tree.

**Watermark advanced a second time, from `362a2f9` to `65a8fd2`.** Checked before advancing: `65a8fd2` carries **no ingest-worthy source this run did not already ingest** — its `ai-agents/` payload outside the vault is exactly the findings report, `backlog.md`, `plan-sprint-4.md`, the `0063` and `0197` folder moves, and the `0069` / `0070` / `0197`-old / `0200` backlog briefs (backlog briefs are skipped by procedure). Advancing therefore records the truth and spares the next sync a full re-ingest of work already on the pages.

📌 **This supersedes the coverage note in the sync entry above**, which warned that a future sync would re-see those files as uncommitted. They are committed now, and the watermark is past them. The note stays as written — the log is append-only — but read this addendum as the current state.

## 2026-08-30 — ingest (sync, second run of the day)

- **Sync window:** watermark `65a8fd2` → HEAD — and **HEAD IS `65a8fd2`.** `git log <watermark>..HEAD -- ai-agents/` returned **zero files**. The committed delta is empty.
- ⚠️ **COVERAGE NOTE — the watermark understated the delta again, totally this time, and the working tree was swept instead.** Every source this run ingested is **uncommitted**: the `0198` folder move into `done/`, and modifications to the `0063`, `0066` and `0198` briefs, `sprints/plan-sprint-4.md` and `knowledge-base/geoconflict-producer-knowledge-base.md`. Ingesting the committed delta alone would have found **nothing at all**. This is the second consecutive sync where that was true; it is a property of how this project works (the owner commits in batches, after the work), not an anomaly. **A future sync will re-see these files once they are committed and should treat them as already covered by this entry.**
- **`.wiki-watermark` NOT advanced — deliberately.** It already reads `65a8fd2`, which is HEAD. There is no later commit to point at. Advancing it is a no-op, and writing anything else would misstate what is committed.
- **Base state at start, recorded:** six vault files were still uncommitted from the previous run (`.wiki-watermark`, `log.md`, and four wiki pages). They were left as they were and edited in place where this run needed them. **No commit, no push — the wiki role never commits.**
- Changed ingest-worthy sources detected: **5** (0 committed, 5 uncommitted).

**Ingested:**

- `ai-agents/tasks/done/0198-private-lobby-start-url-double-slash/brief.md` (moved out of `backlog/`, modified) → **created** [[wiki/tasks/private-lobby-start-url]]
- `ai-agents/tasks/done/0063-prod-api-env-advertises-http-and-raw-ip/brief.md` → **updated** [[wiki/tasks/prod-api-env-https-apex]] (the close-out's new state-at-close vs final-state table)
- `ai-agents/tasks/done/0066-licensing-remediation-proprietary-purge/brief.md` → **updated** [[wiki/tasks/licensing-remediation]] (verification steps 7 and 8 run and passed)
- `ai-agents/sprints/plan-sprint-4.md` → **updated** [[wiki/decisions/sprint-4]] (rows for `0063`, `0065`, `0066`, `0198`, `0200`; two narrative bullets)
- `ai-agents/knowledge-base/geoconflict-producer-knowledge-base.md` → **updated** [[wiki/systems/producer-workflow]] (the new never-write-endpoints rule and the owner's 2026-08-30 no-retro-scrub ruling)

**Three substantive changes of posture, each recorded with the thing that must not be softened:**

- **`0063`'s evidence is COMPLETE — and the ORDERING is the record.** All six of the owner's deploy pendings are now discharged; **four of them were unevidenced at the moment the task closed**, and the close was made anyway. The page carries a **two-column table, state-at-close vs final-state**, precisely so no future retelling can flatten this into "it was always fine". Pending 2 (browser console) is the **only** one a human checked. Pending 6 was measured in Uptrace by grouping on the **`openfront_host`** attribute (OTEL normalizes the dot in `openfront.host` to an underscore) — **a raw-IP host value whose last entry is `Aug 29 2026 15:43:27.876`, 19 seconds before the new master booted at 15:43:46**, and nothing but the apex domain after. 🔒 **The IP value itself is deliberately not written into any vault page**; the attribute name and the timestamps are enough to re-run the query. The `(agent-closed — not owner-verified)` marker stays.
- **`0066`'s licensing gate moves from "shipped, not demonstrated" to DEMONSTRATED.** 🚨 **The control method is recorded on the page, not just the verdict, because the original check would make a future re-run read a pass as a fail.** This server's `app.get("*")` never 404s, so "expect 404" is unsatisfiable; the correct test is **byte-identity against a known-nonexistent control**, and **all seven purged paths returning `200` IS THE PASS**. Negative control `200`/10801 bytes/`text/html`; positive control `/commit.txt` 41 bytes `text/plain`. New original favicon `200`/445 bytes/`image/svg+xml`, and `yandex-games_iframe.html` links the identical hashed file. **The Dockerfile pending was re-verified AT SOURCE during this ingest rather than taken on report**: no `COPY proprietary` line exists at all, lines 38–43 are an explicit allowlist copy, `proprietary/` is untracked, no `sounds/music` files are tracked, and the only `OpenFrontLogo.svg` hits are the two `resources/claude-design-files/**` copies the owner's 2026-08-23 ruling declared expected non-empty. ⚠️ **Recorded on four pages that this clears ONE of `0065`'s blockers and no others — `0014`, `0062` and `0195` remain open and unchanged, and the paid go-live is NOT unblocked.**
- **`0198` is Done, on LOCAL PROOF ONLY, and the weakness is written down un-softened.** Its production check was **WAIVED as unsatisfiable, not merely unrun**: the private-lobby buttons sit in a `display: none` row in `src/client/yandex-games_iframe.html` **by the owner's deliberate choice**, so the failing path has no route to being reached in production at all. The fix shipped in `362a2f9` and `HostLobbyModal.ts` now builds root-absolute worker paths, but **its correctness in production is inferred from the code, never observed**, and no human checked the work. The "do not reinstate the waived step — a future re-enablement owes that check" instruction is carried on both the task page and the decision page.

**The `0198` folder move — the link-damage question, answered: it broke NOTHING.** Every `ai-agents/tasks/...` path written anywhere in `wiki/`, `index.md` and `schema.md` was resolved against disk; the only non-resolving string is `ai-agents/tasks/.../filename.md`, which is `schema.md`'s own template placeholder. **No vault page ever cited `tasks/backlog/0198-…`** — vault pages cite task **IDs**, as the 2026-08-30 lint established for `0197`/`0063`. The old `backlog/0198` path appears **once**, in `log.md`, which is append-only historical record and is not repaired. **Verified, not assumed.**

**The fkit `adr-0XX` link question, also answered: nothing to fix.** Grepped the whole vault for the `adr-0XX` series (fkit's own ADRs, which live in fkit's install share, not this repo's knowledge base). **Zero occurrences anywhere in the vault** — no page links them, so no page carries the unresolvable link `plan-sprint-4.md` is having removed. The vault's nine ADR pages are all `adr-1XX`, this project's series.

- **One deliberate deviation from the sync filter, stated so it is not mistaken for scope creep.** `ai-agents/tasks/backlog/0200-…/brief.md` is a **backlog** brief and is skipped by procedure — **no task page was created for it**. But one durable trap from it was added to the existing `0200` row on [[wiki/decisions/sprint-4]]: the first identity-captured instance (`tests/profile-server/PaymentsRoutes.test.ts`, 2026-08-30) was observed on the **`unitConfig`** jest path, which ignores `/tests/integration/` — so **any experiment reproducing only under `npm run test:integration` is on the wrong surface**. Verified in the brief before writing. It enriches a row that already existed; it does not create a page.
- **Skipped, per procedure:** backlog briefs `0064`, `0065`, `0199`, `0200` (no task pages); in-folder `plan.md` / `worklog.md` / `review.md` for `0063`, `0066` and `0198` (working artifacts, not sources) — including `0198`'s modified `review.md`.
- **Not touched, per the caller's instruction and the role boundary:** `ai-agents/sprints/plan-sprint-4.md` and every task brief were read as **input only**. A producer was editing the sprint plan during this run (the ADR-035 href fix). **Nothing was written outside `ai-agents/wiki-vault/`.**
- Pages created: **1**. Pages updated: **13** ([[wiki/tasks/prod-api-env-https-apex]], [[wiki/tasks/licensing-remediation]], [[wiki/tasks/citizen-verified-icon]], [[wiki/decisions/windoworigin-url-join-defect]], [[wiki/decisions/licensing-compliance]], [[wiki/decisions/config-parity-failure-class]], [[wiki/decisions/sprint-4]], [[wiki/decisions/yandex-invite-portal-boundary]], [[wiki/systems/networking]], [[wiki/systems/architecture-overview]], [[wiki/systems/telemetry]], [[wiki/systems/project-brief]], [[wiki/systems/producer-workflow]]). `index.md` updated: 1 new entry, 7 corrected descriptions.
- **Targeted lint on the changed pages:** 0 broken links; **1 one-way link found and fixed** (`config-parity-failure-class` → the new `0198` page, back-link added); new page conforms to the schema task template; secret scan over the touched pages and `index.md` **clean** — no IP literal, connection string, key or token.
- **Stale claims corrected while passing through** (each confirmed against source before editing): `windoworigin-url-join-defect`'s "the built-but-undeployed fix removes the separator" — release `362a2f9` falsified it; the same page's "the task's status is the producer's to set" — settled by the close; `sprint-4`'s and `index.md`'s "`0198` still NOT Done" and "`0066` NOT deployed / live checks unrun"; `project-brief`'s and `licensing-compliance`'s "shipped, not demonstrated" licensing posture.
- 🔒 **No IP address was written into any vault page**, including on `0063`'s telemetry evidence where the raw-IP host value is the finding — it is described, never quoted. `schema.md`'s standing public-hostname ruling was honoured and **not** re-raised; the producer-side no-retro-scrub ruling was recorded together with an explicit note that **it does not relax the vault's own bar**.
- No commit, no push. No task file moved, no brief edited, no sprint plan touched.

## 2026-08-31 — ingest (sync)

- **Sync window:** watermark `65a8fd2` → HEAD (`b8978111af5b0c2ac4f50b879738f63a04659b84`), **plus the uncommitted working tree.**
- ✅ **The watermark was USEFUL this time, and that is a change from the last two runs.** The owner committed everything as `b897811` ("Sprint push and wiki update", 2026-08-31 11:28), including all six vault files that had been sitting uncommitted. There is a real later commit, so `.wiki-watermark` **advanced `65a8fd2` → `b897811`.** Verified before advancing rather than assumed.
- **The committed delta was checked and found ALREADY COVERED.** `git log 65a8fd2..HEAD` over `ai-agents/` returned 13 files, and every one of them is what the **2026-08-30 second sync** ingested from the working tree: the `0198` folder move, the `0063` / `0066` / `0198` brief+worklog edits, `plan-sprint-4.md`, and `geoconflict-producer-knowledge-base.md`. The remaining three (`0064`, `0065`, `0199` briefs) are **backlog briefs, skipped by procedure** — `0065`'s addition was spot-checked anyway and its substance (the `0066` gate confirmed demonstrated; other blockers untouched) is already carried on the vault pages. **No re-ingest was needed.** This discharges the previous entry's warning that a future sync would re-see those files.
- ⚠️ **The genuinely new sources are all UNCOMMITTED again**, so the working tree was swept as before. This is now the third consecutive sync where the real delta was in the working tree; it is how this project works (the owner commits in batches, after the work), not an anomaly.
- Changed ingest-worthy sources detected: **4** (0 new committed, 4 uncommitted).

**Ingested:**

- `ai-agents/tasks/done/0025-licensing-asset-audit/brief.md` (moved out of `backlog/`, close-out section added) → **created** [[wiki/tasks/licensing-asset-audit]]
- `ai-agents/sprints/plan-sprint-4.md` (the `0025` row flipped `🔄 In progress` → `✅ Done (agent-closed — not owner-verified)`) → **updated** [[wiki/decisions/sprint-4]]
- `ai-agents/knowledge-base/PROJECT.md` (line 97 corrected by a producer under owner ruling R13) → **updated** [[wiki/systems/project-brief]]
- `ai-agents/knowledge-base/reports/s4-licensing-asset-audit-findings.md` (task-pointer updated `backlog/` → `done/`; findings body unchanged) → no new page; the audit's substance now lives on the new `0025` page

**🚨 The false "In progress" claims — TWO were found, not one.**

- **`0025` — the one this run was called on.** The vault asserted the `0025` row *"stays In progress: the close routes through the producer's mover skill"*. **False as of 2026-08-31.** Corrected at source on [[wiki/decisions/sprint-4]] (the board row), [[wiki/decisions/licensing-compliance]] (the named line 79 paragraph, replaced by a dated close-out section) and `index.md`. **`log.md` was NOT rewritten** — it is append-only and its 2026-08-23 entry recording "0025 row In progress" is a true historical record of that date.
- **`0013` — found while sweeping, not reported by the caller.** [[wiki/decisions/sprint-4]]'s "Remaining implementation track" table carried **Player Profile Store — Implementation | in progress**. `plan-sprint-4.md` has read `✅ Done (agent-closed — not owner-verified)` since the epic **closed 2026-08-24 by owner ruling**. Corrected, with the close's limit attached: the epic closing does **not** mean the profile store works in production — the prod substance is in `0062` and the live tails, and `PROFILE_INTERNAL_TOKEN` is still deliberately blank.
- **One more stale posture struck on the same page:** the 2026-08-23 header blockquote still said `0066` *"is built and agent-closed but **NOT deployed**"*. Falsified by release `362a2f9`. Struck through and dated rather than deleted.

**📌 Sprint 4 now has ZERO `🔄 In progress` rows — verified independently, not taken on report.** Counted the status markers in `ai-agents/sprints/plan-sprint-4.md`: `🔄 In progress` appears **0** times; the board is 22 `✅ Done`, 20 `✅ Done (agent-closed)`, 7 `🔲 Backlog`, 6 `🚧 Blocked`, 3 `⛔ Cancelled`. Recorded on [[wiki/decisions/sprint-4]] and `index.md` **with the caveat that this is not the same as the sprint being finished** — every remaining open row is blocked or backlogged.

**🔧 The "H3 is unowned" error — corrected, and recorded as a correction.** The relay that drove `0025`'s close stated no task owned finding **H3**. **That was wrong: task `0073`** (`0073-remove-inert-upstream-html-leftovers`, `🔲 Backlog`, Unscheduled, filed 2026-08-24 from the audit's §H3) owns it, and the producer caught the error. Verified against the brief on disk before writing. **No vault page had ever asserted H3 was unowned** — the only prior H3 mentions were [[wiki/tasks/licensing-remediation]] ("out of scope per the audit") and [[wiki/decisions/sprint-backlog]], which already recorded `0073` as the H3 task. So there was nothing false to repair; instead the **ownership is now stated positively** on four pages so the error cannot recur.

**All five findings recorded with their true states**, on the new page and on [[wiki/decisions/sprint-4]] / [[wiki/decisions/licensing-compliance]]: **V1** ✅ remediated by `0066`, verified in production 2026-08-30; **A1** ✅ remediated by `0066`, verified 2026-08-30 on both entry points; **H1** ✅ remediated by `0066` Part C, **verified in production 2026-08-31** — `runtime`, `vendors` and `main` bundles fetched and grepped, **0 occurrences in each**; **H2** ✅ moot once V1 landed, as the audit predicted; **H3** ❌ still open under `0073`, audit-rated low risk / no gate (commented markup ships no asset).

**🚨 The V1/A1 verification METHOD is recorded, not just the verdict — this is the trap the page exists to document.** Seven paths were checked and **all seven returned `200`, which is a PASS**, because this server's `app.get("*")` catch-all never 404s. Proven by controls: a certainly-nonexistent path returns the identical `200` / **10801 bytes** / `text/html`, while a real asset (`/commit.txt`) returns **41 bytes** of `text/plain`; all seven purged paths are **byte-identical to the nonexistent control**. **A page saying "expect 404" would make a future re-run read a pass as a fail.**

**⚠️ Gate consequence recorded on five pages, and deliberately NOT overstated.** `0025` was `0065`'s licensing prerequisite and that prerequisite is **satisfied and demonstrated**. **`0065` REMAINS BLOCKED on `0014`, `0062` and `0195`. The paid go-live is NOT unblocked.** No other task's status changed at this close — `0065`, `0066` and `0073` are exactly as they were.

**The `0025` folder move — the link-damage question, answered: it broke NOTHING.** Every `ai-agents/tasks/...` path written anywhere in `wiki/`, `index.md` and `schema.md` was resolved against disk; the only non-resolving string is `ai-agents/tasks/.../filename.md`, `schema.md`'s own template placeholder. **No vault page had ever cited `tasks/backlog/0025-…`** — vault pages cite task **IDs**, exactly as the `0197`/`0063` and `0198` moves established. The only `0025` folder paths in the vault are the two written by this run, both pointing at `done/`. Verified, not assumed.

- **`ai-agents/knowledge-base/PROJECT.md` was read as INPUT ONLY, and the corrected version was taken.** A producer was correcting its line 97 during this run; by the time it was read, the "an open gate before paid IAP ships" claim was already replaced by the R13 correction. **The stale claim was never ingested.** [[wiki/systems/project-brief]] now follows the corrected wording, keeping the "licensing gate only, IAP not clear to ship" caveat intact.
- **Skipped, per procedure:** backlog briefs `0064`, `0065`, `0073`, `0199` (no task pages — `0073`'s content is carried on the `0025` page and [[wiki/decisions/sprint-backlog]] instead); in-folder `plan.md` / `worklog.md` / `review.md` as working artifacts.
- **Not touched, per the role boundary and the caller's instruction:** `ai-agents/tasks/`, `ai-agents/sprints/` and `ai-agents/knowledge-base/` were read as input only. **Nothing was written outside `ai-agents/wiki-vault/`.** No task file moved, no brief edited, no sprint plan touched, no task status set.
- Pages created: **1**. Pages updated: **6** ([[wiki/decisions/sprint-4]], [[wiki/decisions/licensing-compliance]], [[wiki/systems/project-brief]], [[wiki/decisions/sprint-backlog]], [[wiki/tasks/licensing-remediation]], [[wiki/tasks/prod-api-env-https-apex]]). `index.md` updated: 1 new entry, 2 corrected descriptions.
- **Targeted lint on the changed pages:** **0 broken wiki-links** across the whole vault (all `[[…]]` targets resolve), **0 pages missing from `index.md`**, and **all 6 back-links to the new page verified reciprocal in the same pass — 0 one-way links left**. New page conforms to the schema task template (`**Source**` / `**Status**` / `**Sprint/Tag**` + Goal / Key Changes / Outcome / Related). **Secret scan over every touched page: CLEAN** — no IP literal, DSN, connection string, key or token. `schema.md`'s standing public-hostname ruling honoured and **not** re-raised; no open owner question is carried by this run.
- A full lint ran 2026-08-30 (8 found / 8 fixed / 0 flagged) and was not repeated; only the delta's own link damage was checked, and there was none.
- No commit, no push.

---

## 2026-09-02 — ingest (sync)

- **Sync window:** `b897811` → HEAD (`8aae001`). Three commits in range — `f2b9422`, `2c23d22`, `8aae001` — **not the two the caller named**; `f2b9422` was also inside the watermark's range and was swept. Working tree clean, `dev` level with `origin/dev`, so the delta is genuinely all committed for the first time in four syncs.
- **Changed source files detected under `ai-agents/` (excluding the vault): 58.** Of those, **44 backlog `brief.md` files were skipped by procedure** (`0196`'s dependency sweep touched them; a backlog brief gets no page until it is done). **12 in-folder `plan.md` / `worklog.md` / `review.md` files skipped** as working artifacts.
- Ingested: `ai-agents/tasks/done/0195-forward-yandex-payments-secret-in-profile-deploy/brief.md` → created [[wiki/tasks/yandex-payments-secret-forwarding]]
- Ingested: `ai-agents/tasks/done/0196-sweep-dependency-declarations-into-briefs/brief.md` → created [[wiki/tasks/dependency-declaration-sweep]]
- Ingested: `ai-agents/tasks/done/0200-supertest-profile-server-flake-confirm-and-fix/brief.md` + `ai-agents/knowledge-base/reports/2026-09-01-0200-supertest-flake-findings.md` → created [[wiki/tasks/supertest-profile-server-flake]]
- Ingested: `ai-agents/tasks/done/0060-container-log-retention-after-nginx-stream-merge/brief.md` + `ai-agents/knowledge-base/container-log-retention.md` → created [[wiki/tasks/container-log-retention]]
- Ingested: `ai-agents/sprints/plan-sprint-4.md` → updated [[wiki/decisions/sprint-4]] (four board rows rewritten, `0065`'s three-condition gate, the board count, and three correction bullets)
- Ingested: `ai-agents/sprints/backlog.md` → updated [[wiki/decisions/sprint-backlog]] (`0201`, `0202`)
- **Skipped (already covered):** `ai-agents/knowledge-base/PROJECT.md` — its licensing-bullet correction (owner ruling R13) was already ingested by the 2026-08-31 run, and [[wiki/systems/project-brief]] already carries the corrected wording plus the "licensing gate only, IAP not clear to ship" caveat. Re-read to confirm; no edit needed.
- **Skipped (already covered):** `ai-agents/tasks/done/0025-licensing-asset-audit/brief.md` and `ai-agents/knowledge-base/reports/s4-licensing-asset-audit-findings.md` — the only change in range is the `backlog/` → `done/` path string; content is byte-identical and [[wiki/tasks/licensing-asset-audit]] is current.

**🔧 Stale claims found and FIXED — five, all five confirmed against source before editing.**

1. **"The only four suites in the repo using `supertest`"** — **FALSE; there are seven**, including `tests/server/Master.test.ts` on the **default `npm test`** path. Asserted on [[wiki/tasks/test-suite-reliability-investigation]], on [[wiki/decisions/sprint-4]]'s `0200` row, and in `index.md`. Corrected in all three, **struck rather than deleted** so the correction is auditable. The observation it sat under is unchanged and still holds — all nine measured failures did land in those four suites — but that is an **observed distribution, not a structural boundary**.
2. **`0060`'s log config "is not in this repo, may be a server-side change with no commit"** — **FALSE.** It shipped as an ordinary two-file commit; retention is version-controlled at `update.sh:90-92` and overrides the host `daemon.json`. The claim was carried by [[wiki/decisions/sprint-4]] and [[wiki/decisions/incident-2026-08-22-public-lobbies-outage]]; both corrected.
3. **The `0200` flake is "in our own test code"** — **FALSE. Upstream, not ours** — it reproduces in ~40 lines of plain Node with no jest, express or project code. This was `0200`'s whole **promotion premise**, and the `🏁 OUTCOME` note recording that the premise was wrong is carried onto the sprint row. Corrected on [[wiki/tasks/test-suite-reliability-investigation]], [[wiki/decisions/sprint-4]] and `index.md`.
4. **`0065` blocked "until `0195` ships"** — **stale.** [[wiki/decisions/sprint-4]]'s status cell read *blocked by 0014 AND 0062*; it now reads **three conditions** and states the distinction explicitly: ⚠️ **`0195` is a gate now SATISFIED, not a gate REMOVED — the count does not drop.** The routes still 503 because `0014` has not issued the key. Same caveat added to [[wiki/decisions/config-parity-failure-class]], [[wiki/systems/player-profile-store]] and the new `0195` page.
5. **A commit SHA** — the harness precondition landed in **`b3909a7`**, not `282655c`. No vault page had ever asserted either SHA (checked by grep across the whole vault); the correct one is now recorded on [[wiki/decisions/sprint-4]] so the wrong one cannot be reintroduced.

**🚨 Two shapes recorded as EXPLICITLY UNTRACED, on three pages, and they must never be written up as understood.** The **`401`** on a route with no auth middleware (observed once, never recurred, never traced — **mechanism unknown**) and the **`socket hang up`** sub-shape (**6 occurrences**, uninstrumented arms only, never traced). No vault page had claimed either was explained; the flag is now stated positively on [[wiki/tasks/supertest-profile-server-flake]], [[wiki/decisions/sprint-4]] and `index.md` so the `0068` error cannot recur here. `0200`'s "mechanism confirmed" is scoped in writing to the **timeout sub-shape and its `Jest did not exit` companion** only.

**📌 Zero `🔄 In progress` rows — verified independently, not taken on the caller's word.** Counted the status markers in `ai-agents/sprints/plan-sprint-4.md` directly: `🔄` at the start of a row appears **0** times, and the board is **46 `✅ Done` · 6 `🚧 Blocked` · 3 `🔲 Backlog` · 3 `⛔ Cancelled` = 58**. Matches the caller's figure exactly. Recorded on [[wiki/decisions/sprint-4]] and `index.md`, again with the caveat that this is **not** the same as the sprint being finished.

**🚢 Nothing from this batch is live in production, and every page says so.** `0195` and `0060` are **repo-only**, pending deploys; `0200` shipped **no code at all**; `0196` was documentation-only. ⚠️ **`0060`'s two halves deploy differently** — the `update.sh` retention flags ride a plain `deploy.sh`, but `access_log off;` needs an **image rebuild via `build-deploy.sh`** because `nginx.conf` is baked into the image, so a plain deploy ships the smaller win and **silently not** the volume fix. That distinction is stated on [[wiki/tasks/container-log-retention]], [[wiki/decisions/sprint-4]], [[wiki/systems/configuration]] and `index.md`; no page implies one deploy ships both.

**⚠️ Numbers reported, not laundered.** `0196`'s scope is written as **30 briefs, not the brief's stated 31**, and **7 board-visible, not 8**, with the note that the gaps were investigated, could not be reconciled, and must not be "corrected" back. `0060`'s `100m × 10` is written as **provisional, not sized**, and its pre-change baseline as **unverified**. `0200`'s *"not a repository defect"* is written as **what stands after every alternative was refuted, on one host with no CI** — not as something positively proven.

- **Not touched, per the role boundary and the caller's instruction:** `ai-agents/tasks/`, `ai-agents/sprints/`, `ai-agents/knowledge-base/` and `CLAUDE.md` were read as **input only**. **Nothing was written outside `ai-agents/wiki-vault/`.** No task file moved, no brief edited, no sprint plan touched, no task status set.
- Pages created: **4**. Pages updated: **15** ([[wiki/decisions/sprint-4]], [[wiki/decisions/sprint-backlog]], [[wiki/decisions/config-parity-failure-class]], [[wiki/decisions/incident-2026-08-22-public-lobbies-outage]], [[wiki/tasks/test-suite-reliability-investigation]], [[wiki/systems/player-profile-store]], [[wiki/systems/configuration]], [[wiki/systems/architecture-overview]], [[wiki/systems/telemetry]], [[wiki/systems/agent-conventions]], [[wiki/tasks/master-lobbies-worker-exit-diagnostics]], [[wiki/tasks/licensing-asset-audit]], [[wiki/tasks/citizen-verified-icon]], [[wiki/tasks/citizenship-name-change]], [[wiki/tasks/yandex-payments-implementation]], [[wiki/tasks/prod-api-env-https-apex]]). `index.md`: 4 new entries, 5 corrected descriptions.
- **Targeted lint on the changed pages:** **0 broken wiki-links**, **0 pages missing from `index.md`**, and **2 one-way links found and closed** in the same pass (`dependency-declaration-sweep` → `yandex-payments-secret-forwarding` and → `sprint-backlog`); re-verified reciprocal afterwards. All four new pages conform to the schema task template. **Secret scan over every touched page: CLEAN** — variable names only (`YANDEX_PAYMENTS_SECRET`, `PROFILE_INTERNAL_TOKEN`, `TEST_DATABASE_URL`), no value, host, endpoint or DSN. `schema.md`'s standing public-hostname ruling honoured and not re-raised.
- No full lint this run; only the delta's own link damage was checked. No commit, no push.

---

## 2026-09-02 — ingest (sync)

- Sync window: `8aae001b19d9978062a7eb7b9715177a40289233` → HEAD (`6f0bb364fbbf43f4a4f36e7e0b11c494d5c7fd8d`), **2 commits** (`cfa3e33` "Wiki update", `6f0bb36` "Sprint push"). Working tree clean, `dev` level with `origin/dev` — the delta was genuinely in range this time.
- Changed source files detected under `ai-agents/` (excluding the vault): **18**. Ingest-worthy after filtering: **6**.
- Ingested:
  - `ai-agents/tasks/done/0021-analytics-p1-citizenship-funnel/brief.md` → created [[wiki/tasks/analytics-p1-citizenship-funnel]]
  - `ai-agents/knowledge-base/analytics-event-reference.md` → updated [[wiki/systems/analytics]]
  - `ai-agents/sprints/plan-sprint-4.md` → updated [[wiki/decisions/sprint-4]], [[wiki/decisions/config-parity-failure-class]]
  - `ai-agents/sprints/backlog.md` → updated [[wiki/decisions/sprint-backlog]], [[wiki/decisions/config-parity-failure-class]]
  - `ai-agents/sprints/sprint-backlog.md` → updated [[wiki/decisions/sprint-backlog]] (the `0047` stale-gate correction)
  - `ai-agents/tasks/done/0060-container-log-retention-after-nginx-stream-merge/brief.md` → updated [[wiki/tasks/container-log-retention]] (finding **F6**)
- Skipped (per the procedure's filter, with reason):
  - Backlog task briefs — not done, a page would be premature: `0024`, `0028`, `0037`, `0064`, `0201`, `0202`, `0203`. **`0064` and `0203` are nevertheless recorded** on [[wiki/decisions/config-parity-failure-class]] and the two board pages, sourced from the **sprint boards** (which are ingest-worthy), never from the skipped briefs.
  - In-folder working artifacts (`plan.md` / `worklog.md` / `review.md`) for `0021`, `0028`, `0064`.

**🔧 The highest-value correction this run: task `0021`'s founding premise was DISPROVED, and the vault now says so on four pages.** The brief's *"the first weeks of live data are lost and cannot be backfilled"* is **false** — every citizenship event is hard-gated by `CITIZENSHIP_CARD_ENABLED: false` (`src/client/flashist/FlashistFacade.ts:182`), checked before any analytics call in `CitizenshipCard.connectedCallback()` (`src/client/CitizenshipCard.ts:76-79`), so **zero citizenship events have ever fired anywhere** and no collection window ever opened. Verified against the source, not taken on the caller's word.

**📌 The two repairs the caller flagged as likely were checked and were NOT NEEDED — reported rather than invented.** (1) A `grep` across the whole vault for *"lost weeks"* / *"cannot be backfilled"* / *"first weeks"* / *"data are lost"* found **the false funnel claim on zero pages** — it had never been ingested. (2) A `grep` for `backlog/0021` and `0021-analytics` found **zero stale-path references**, so the `backlog/` → `done/` move broke no vault link. The one nearby hit, [[wiki/tasks/analytics-p0-session-match-count]]'s *"match count per session cannot be backfilled"*, is about a **different, live P0 event** and is **not the same claim** — deliberately left alone.

**🚫 `UI:Tap:CitizenshipLearnMore` recorded as obsolete on two pages, with the accepted cost stated.** Dropped by owner ruling R2: the Learn-more surface **was never designed** (grep for `CitizenshipLearnMore` / `LEARN_MORE` / `learnMore` across `src/` and `tests/` re-verified empty this run). The cost is written in, not smoothed over — **the funnel has no "researched it but didn't buy" signal**.

**🚨 `Citizenship:Seen`'s under-count risk (R3) carried into the wiki with its error direction, because a page that omitted it would mislead.** It **UNDER-counts impressions, which INFLATES every downstream conversion rate** — tap, purchase and earn rates all read better than reality, and it cannot err the other way. Recorded as **unproven** (a code-reading conclusion, unmeasurable before citizenship is live), **deliberately unfixed**, and its follow-up brief as a **recorded deliberate non-filing**, not a dropped thread.

**🚨 `0064`'s R1 caveat survived into every page that describes the guard, as required.** The client parity check **prints green while incomplete** — `src/core/configuration/**` is mapped to the game pipeline only though the browser bundle reads it too, reproduced by deleting a `DefinePlugin` entry and still getting `REQUIRED 0` / exit `0`. No page says the guard checks all three pipelines. Also recorded: **arming `--enforce` is ten gate items, not two** (`0203`), **R4 is explicitly undispositioned — the owner declined to rule (D7)**, and R12's silent `export KEY=` case.

**❓ One open question recorded as EXPLICITLY UNRESOLVED and not answered here: does Docker Compose `env_file` tolerate an `export` prefix?** It decides R12's severity. The reviewer explicitly did not verify it; neither did this run. It must be **measured**, not recalled.

**📌 Board counts re-derived independently, not taken from the caller.** Counted directly from `ai-agents/sprints/plan-sprint-4.md`: **47 done · 6 blocked · 4 backlog · 3 cancelled · 1 in progress — 61 rows**, which matched the relay. The previous vault claim of *"ZERO `🔄 In progress` rows … 46 · 6 · 3 · 3 of 58"* is now **false and struck in place** on both [[wiki/decisions/sprint-4]] and `index.md`. **25 of the 47 done rows carry `(agent-closed — not owner-verified)`** — recorded loudly, with the note that `/fkit-status` collapses every `✅` variant to plain `done`, so the board reads greener than the evidence supports.

**⚠️ Two of the caller's orienting notes could NOT be verified from any ingest-worthy source and were therefore NOT written as new claims.** (1) *"The profile pipeline is two hops, not one"* — plausible and consistent with what [[wiki/decisions/config-parity-failure-class]] already records about `build-deploy-profile.sh` → `setup-profile.sh`, but its stated source is `0064`'s review/worklog, which this procedure skips; nothing new was asserted. (2) *"Two agents fought over `package-lock.json` and a concurrent restore to `HEAD` can silently drop another agent's dependency entry"* — a real-sounding dev-environment gotcha, but it appears in **no file in this delta**, so there was no source to ingest it from. Both are **flagged, not filed**; if either should be durable, it needs a source.

- Pages created: **1** ([[wiki/tasks/analytics-p1-citizenship-funnel]]). Pages updated: **12** — [[wiki/systems/analytics]], [[wiki/decisions/config-parity-failure-class]], [[wiki/decisions/sprint-4]], [[wiki/decisions/sprint-backlog]], [[wiki/tasks/container-log-retention]], [[wiki/tasks/hide-citizenship-card-flag]], [[wiki/tasks/solo-win-condition-fix]], [[wiki/tasks/monetization-analytics-spec]], [[wiki/tasks/start-screen-redesign-implementation]], [[wiki/tasks/citizenship-xp-progress-ui]], [[wiki/tasks/yandex-payments-implementation]], [[wiki/tasks/supertest-profile-server-flake]], plus `index.md`.
- **Targeted lint on the changed pages:** **0 broken wiki-links** (every target resolves to an existing page), **0 pages missing from `index.md`**, and **5 one-way links found and closed** in the same pass — four to the new funnel page (from `monetization-analytics-spec`, `start-screen-redesign-implementation`, `citizenship-xp-progress-ui`, `yandex-payments-implementation`) and one from `supertest-profile-server-flake` to [[wiki/decisions/sprint-backlog]].
- **Secret scan: CLEAN.** Variable **names** only (`CITIZENSHIP_CARD_ENABLED`, `PROFILE_INTERNAL_TOKEN`, `YANDEX_PAYMENTS_SECRET`, `STRIPE_PUBLISHABLE_KEY`, …) — no values, no connection strings, no tokens, no private or VPS IP addresses on any touched page.
- No full lint this run; only the delta's own link damage was checked. No commit, no push.

## 2026-09-02 — lint

- Issues found: 8
- Issues fixed: 8
- Issues flagged for human review: 0
- **Most significant: the Sprint 4 counts were stale in two places and the `0022` board row still read `backlog` after the task closed and its founding premise was refuted.**

**`0022` moved-path verdict: CLEAN — no broken link.** `0022`'s folder moved `backlog/` → `done/`
today and **no vault page carried a path to the old location**. Verified exhaustively, not
spot-checked: all **129** unique `ai-agents/tasks/…` paths referenced across `wiki/` and `index.md`
resolve on disk, as do all **353** repo file paths of any kind (the only three non-resolving strings
are correct as written — `schema.md`'s own `ai-agents/tasks/.../filename.md` template placeholder;
`ai-agents/sprints/.active-sprint`, which [[wiki/decisions/adr-108-active-sprint-pointer]] *proposes*
and states does not exist; and `resources/images/Favicon.svg`, which
[[wiki/tasks/licensing-remediation]] explicitly describes as **since deleted**). This matches the
`0021` move earlier today, which also broke nothing.

**Stale claims fixed (5):**
- [[wiki/decisions/sprint-4]] head re-count — `47 done · 6 blocked · 4 backlog` → **48 done · 6
  blocked · 3 backlog · 3 cancelled · 1 in progress, of 61**, and `25 of the 47` agent-closed → **26
  of the 48**. Counted directly from `ai-agents/sprints/plan-sprint-4.md` this run rather than taken
  on report: 26 `✅ Done (agent-closed — not owner-verified)` + 22 `✅ Done` = 48; 6 `🚧 Blocked`;
  3 `🔲 Backlog`; 3 `⛔ Cancelled`; 1 `🔄 In progress`.
- [[wiki/decisions/sprint-4]] `0022` row — status `backlog` → `✅ done (agent-closed — not
  owner-verified)`, with the refutation and the `0205` split recorded.
- [[wiki/decisions/sprint-4]] — the older "**Sprint 4 has ZERO `🔄 In progress` rows** … 46 done …
  of 58" bullet **struck in place** (not deleted): both halves are now false, and the page's own head
  note already contradicted it. Its surviving point — "no rows in progress" ≠ "sprint finished" — is
  kept.
- [[wiki/index]] — the same two count corrections, plus the `0022` close and refutation.
- [[wiki/tasks/solo-win-condition-fix]] — the page asserted `0022` was "**investigation-first and
  still `🔲 Backlog`**" and left `0140`/PR #77 under open suspicion. `0022` closed the same day and
  **refuted its own premise**: `src/core/game/GameImpl.ts` is not in PR #77's first commit's diff, and
  the clientless-`makeWinner()` `undefined` return is original to the fork (`feea527`) — net effect
  zero. Page now records the change as **cleared**, with risk 2 split out to `0205`.

**Legacy-filename stale claims fixed (2) — the `0052` residue class, verified against source:**
- [[wiki/tasks/disable-compact-public-maps]] said the `MINI_MAP_MODIFIER` comment points at
  `s5-fix-compact-map-shore-generation.md`. It points at `0026-fix-compact-map-shore-generation`
  (`src/server/MapPlaylist.ts:42,51`).
- [[wiki/tasks/archive-endpoint-failures]] said the `archiveEnabled()` comment points at
  `s4-archive-s3-backed-citizen-gated.md`. It points at `0030-archive-s3-backed-citizen-gated`
  (`src/core/configuration/DefaultConfig.ts:311-314`).
- These were previously deferred to `0052` under the owner ruling "`0052` depends on `0003`". **That
  prerequisite is satisfied** (`0003`'s renames were swept in the vault 2026-08-25), and both are
  bare *stems* describing what a code comment says — factually wrong against the source, which is
  lint's own scope. Fixed here rather than deferred a fifth time.

**Verified as already correct — no repair needed:**
- **`0064`'s R1 caveat SURVIVES** wherever the config-parity guard is described: the client parity
  check **prints green while incomplete** is stated on [[wiki/decisions/config-parity-failure-class]],
  on the `0064` row in [[wiki/decisions/sprint-4]], and in [[wiki/index]]. **No page claims the guard
  checks all three pipelines soundly.**
- **`0204` / `0205`: the vault mentioned NEITHER number** before this run. Nothing pointed at the
  wrong thing. `0205` (`ai-agents/tasks/backlog/0205-teams-bot-team-win-stall-resolution-policy`) is
  now named correctly in the two `0022` repairs above; `0204` has no task folder at all and is
  correctly absent.
- **`0052`'s audit table is NOT in the vault.** It lives in
  `ai-agents/tasks/backlog/0052-wiki-vault-legacy-filename-follow-up/brief.md`, **outside this role's
  write surface** — so its staleness could not be repaired here, only reported. Its "9 wiki pages
  carry 12 occurrences" is a 2026-08-10 snapshot the brief itself marks for re-derivation; measured
  today, **0 occurrences remain** under `wiki/` after the two fixes above.

**Clean on every other check:** 0 broken wiki-links (162 pages, 0 unresolved targets, re-verified
after the edits); 0 one-way links; 0 orphan pages; `index.md` accurate in both directions (every page
catalogued, every entry resolving); full schema conformance — every feature/system/decision/task page
carries its required **bold inline** metadata fields, and no page uses YAML frontmatter.

**ADR number/slug cross-check: CLEAN.** All 9 vault ADR pages (101–109) have exactly one
`ai-agents/knowledge-base/decisions/` counterpart at the same number (compared numerically,
case-insensitively, regular files only); no knowledge-base number is duplicated; every `# ADR-NNN`
heading agrees with its own filename. All 9 slugs are abbreviated relative to their counterparts —
**not flagged**, per the 2026-08-23 owner ruling in `schema.md`. `adr-numbering-two-series.md` does
not parse as `adr-NNN-` and is skipped by the deliberate non-rule.

**Secret scan: CLEAN.** No keys, tokens, DSNs, connection strings, private keys or passwords on any
page. The only IPv4 literal anywhere in the vault is `127.0.0.1` (localhost, outside the
`schema.md` ruling's prohibition). Public hostnames left in place per the 2026-08-29 owner ruling.

**Left for the upcoming sync (deliberately not done here):** `0022`'s and `0205`'s substance. This
run corrected `0022`'s **status** and struck the refuted suspicion, but wrote **no task page** for
`0022` and no record of `0205` beyond the pointer — that is ingest, not lint, and the caller scoped
this run lint-only. `.wiki-watermark` **left at `6f0bb364fbbf43f4a4f36e7e0b11c494d5c7fd8d`, not
advanced.** No commit, no push.

## 2026-09-03 — ingest

- Sync window: `6f0bb364fbbf43f4a4f36e7e0b11c494d5c7fd8d` → HEAD (`82365bcc126e3671811370a845d8e58a359f7fbe`)
- Commits in window: **2** — `b08f607` "Wiki sync" (**vault-only output, no ingestable source**) and `82365bc` "Sprint push". Changed files in window: **31**, of which **8** are under `ai-agents/` outside the vault.
- Changed source files detected: **8** → **3 ingest-worthy** after filtering.
- Ingested: `ai-agents/tasks/done/0022-win-check-multiplayer-regression-investigation/brief.md` → created [[wiki/tasks/win-check-clientless-leader-guard]] and [[wiki/decisions/clientless-leader-win-policy]]
- Ingested: `ai-agents/sprints/plan-sprint-4.md` → updated [[wiki/decisions/sprint-4]]
- Ingested: `ai-agents/sprints/backlog.md` → updated [[wiki/decisions/sprint-backlog]] (`0205`, `0206`)
- Skipped (per procedure): `ai-agents/tasks/backlog/0205-…/brief.md` and `ai-agents/tasks/backlog/0206-…/brief.md` — **backlog briefs, not done**; their substance is recorded from the Backlog board instead. `0022`'s sibling `plan.md` / `worklog.md` / `review.md` — working artifacts, not sources. All of `ai-agents/wiki-vault/**` — wiki output.

**🚨 The delta carries a LIVE, UNFIXED production defect, and it is recorded as such on every page that
touches it.** When a clientless leader — a Bot **or** a `FakeHuman` Nation — wins FFA, `WinModal.ts`
hits an empty block, so no `SendWinnerEvent` is emitted, so no `winner` message reaches the server, so
`GameServer.handleWinner` never runs, so **`creditMatchXp` (`GameServer.ts:1253`, sole call site
`:1199`) never runs — the entire match's match-end XP is silently lost for every player in it.** Task
`0022` shipped the **guard only**: the match no longer wedges and a human can still win later, but
**nothing awards the win, so the XP is still never credited.** The fix is `0206`, **unscheduled and
unstarted**. Failure mode is silent — not a crash, not a hang, not a desync.

**🔧 `0022`'s founding premise was REFUTED, and the vault now says so coherently in four places.** It
was scheduled as a live regression from `0140-solo-win-condition-fix` (PR #77). It is not one:
`src/core/game/GameImpl.ts` is **not in `de2fd00`'s diff at all**, and the clientless `undefined` return
is **original to the fork** (`feea527`). Net effect of PR #77 on that path: **zero**. The earlier lint
had already cleared the accusation on [[wiki/tasks/solo-win-condition-fix]]; this run added the missing
substance and removed the last stale pointer (a duplicate `Related` entry on [[wiki/decisions/sprint-4]]
still describing the suspicion as open).

**⛔ The brief's own prescribed risk-3 fix is recorded as REJECTED, because the prescription is still
written in the brief and a future reader could follow it.** Reverting the `gameType !== Singleplayer`
clause from `checkWinnerTeam()` would **reintroduce the singleplayer Team stall PR #77 was written to
remove** — the guard returns above `setWinner` and above `this.active = false`, so the match could never
end. Filed as a decision, not a note: [[wiki/decisions/clientless-leader-win-policy]].

**⚠️ The verification residual was carried, not softened: risk 1 has NO live reproduction.** It needed a
non-Singleplayer private lobby and would have collided with the owner's dev server on port 3001; the
owner declined the interruption (ruling R5). Coverage is **synthetic jest tests only**. The live check
that ran covered **risk 3 only**, in Singleplayer, with the player's death **forced** rather than
natural. Test/lint figures on the page are **quoted from the task's worklog and review ledger, not
re-measured here**: `npm test` 108 suites / 1128 tests green on the first run; `npm run lint` clean.

**⛔ One consequence is a FIX and is recorded so nobody "restores" the old behaviour.** For the
**tutorial**, losing `reportPlacements()` removes a real bug: a bot winning a tutorial previously
awarded the single human player **first place for LOSING**, on the **real platform leaderboard**, through
a function with no game-type guard. Recorded on [[wiki/features/tutorial]] and both new pages, together
with the hard requirement that `0206` be **re-checked against it before shipping**.

**⚠️ A boundary was added to [[wiki/decisions/adr-101-fail-soft-xp-crediting]] to stop its closeout
clause being misapplied.** That ADR closes out findings of the form *"crediting can silently lose XP"*
**inside `ProfileApiClient`** — a bounded-retry drop after the credit was attempted. `0022`'s defect is
**upstream of that client entirely**: the credit is never attempted. Two different mechanisms; the ADR
does not cover the new one.

**📌 Board counts re-derived independently this run, not taken from the caller.** Counted directly from
`ai-agents/sprints/plan-sprint-4.md`: 26 `✅ Done (agent-closed — not owner-verified)` + 22 `✅ Done` =
**48 done**; **6** `🚧 Blocked`; **3** `🔲 Backlog`; **3** `⛔ Cancelled`; **1** `🔄 In progress` (`0064`)
— **61 rows.** This **matches** the figures already on [[wiki/decisions/sprint-4]] and `index.md` from
the 2026-09-02 lint, so no count was changed.

**⚠️ Five items the caller listed as likely delta material were NOT in the delta and were NOT
re-ingested.** `0021`, `0028`, `0064` and `0203` all last changed **in commit `6f0bb36` — the watermark
commit itself**, so they fall outside `<sha>..HEAD` by construction and were the *previous* sync's input
(`b08f607`). Spot-checked as already present and accurate: `0021` → [[wiki/tasks/analytics-p1-citizenship-funnel]];
`0064`/`0203` → [[wiki/decisions/config-parity-failure-class]]. Nothing was duplicated. A sixth item, a
separate *"tutorial fix"*, **does not exist as its own change** — see the correction below.

**🔧 One caller claim was CORRECTED against the diff rather than written as given.** There is no separate
tutorial fix in this delta: the only source changes are `WinCheckExecution.ts` and `WinModal.ts`. The
tutorial first-place-for-losing behaviour changed as an **emergent consequence** of `0022`'s risk-1
guard (tutorial ⇒ guard returns ⇒ no `Win` update ⇒ `reportPlacements()` never runs), and it is recorded
that way, as residual R1's useful half — not as a change anyone made on purpose.

- Pages created: **2** — [[wiki/tasks/win-check-clientless-leader-guard]], [[wiki/decisions/clientless-leader-win-policy]].
- Pages updated: **10** — [[wiki/decisions/sprint-4]], [[wiki/decisions/sprint-backlog]], [[wiki/tasks/solo-win-condition-fix]], [[wiki/decisions/adr-101-fail-soft-xp-crediting]], [[wiki/systems/execution-pipeline]], [[wiki/systems/game-loop]], [[wiki/systems/localization]], [[wiki/systems/player-profile-store]], [[wiki/features/ai-players]], [[wiki/features/tutorial]], plus `index.md`.
- **Targeted lint on the changed pages:** **0 broken wiki-links** (re-verified across the whole vault after the edits — every target resolves), **0 pages missing from `index.md`**, and **7 one-way links found and closed** in the same pass — six inbound back-links added (`execution-pipeline`, `game-loop`, `localization`, `player-profile-store`, `ai-players`, `tutorial`) and one outbound return link (task page → [[wiki/features/tutorial]]). One **stale duplicate** `Related` entry removed from [[wiki/decisions/sprint-4]], which linked [[wiki/tasks/solo-win-condition-fix]] a second time while still describing `0022`'s suspicion as open.
- **Secret scan: CLEAN.** No keys, tokens, DSNs, connection strings or credentials on any touched page; **no IPv4 literal of any kind** on either new page.
- **Reported, not fixed — outside this role's write surface:** `0022`'s brief still carries its wrong prescribed risk-3 fix and its false *"Before"* framing in the body text. Both are **struck in place** by that board's own convention and the close-out section supersedes them, so nothing is misleading *if read in order* — but the vault, not the brief, is where the correction is authoritative.
- Watermark advanced `6f0bb364fbbf43f4a4f36e7e0b11c494d5c7fd8d` → `82365bcc126e3671811370a845d8e58a359f7fbe`. No commit, no push.

## 2026-09-03 — ingest

- **Ingested:** `ai-agents/knowledge-base/glossary.md` (written the same day by the architect) →
  **created [[wiki/systems/glossary]]**, merged with the former Player Types / Team Types /
  bots-vs-Bot-team sections of [[wiki/systems/game-overview]].

**📌 Owner ruling of 2026-09-03 executed.** The owner ruled the glossary's home: the wiki ingests it,
merges it with `game-overview.md`, the vault **schema is amended** to accommodate a glossary page type,
and the knowledge base keeps only a short pointer. Stated reason, honoured here: *a KB glossary and a
wiki page covering the same ground is exactly how the two drift back apart* — so the deliverable is
**one source of truth**, not merely a new page.

**Vault shape chosen: a dedicated `wiki/systems/glossary.md`, cross-linked from `game-overview.md`**
— not an extension of `game-overview.md`. Reasons: (a) the material reaches well past the game
reference (player identity IDs, win-condition vocabulary, the two team-assignment paths), and
`game-overview.md` was already 132 lines of maps/economy/combat; (b) the vault's wiki-link convention
(`schema.md`, Cross-Reference Rules) has **no anchor form**, so a section inside another page cannot be
linked to — a single canonical link target requires a page of its own; (c) the vocabulary is
cross-cutting (win-condition work, profile/XP work, lobby work), which is a system page, not a
subsection.

**Schema amendment — made properly, not smuggled.** `schema.md` gains a **Glossary Page** type under
*Page Types & Templates*, with its template, its provenance, and four binding rules: exactly one
glossary and other pages link rather than restate; every term cites `file:line` or goes under
*Unverified*; a word/identifier divergence is never smoothed into prose; the owner's stated model is
kept beside the code, labelled, never overwritten. `glossary` was also added to *Canonical Systems to
Maintain Pages For*.

**🔧 Two claims on [[wiki/systems/game-overview]] were WRONG and were corrected against code, not
merged as written.**
1. *"the `HumansVsNations` game mode"* — ❌ **wrong.** `GameMode` has exactly two members, `FFA` and
   `Team` (`src/core/game/Game.ts:158-161`). `HumansVsNations` is a **`playerTeams` config value**
   (`Game.ts:57`), consumed at `src/core/game/GameImpl.ts:110-114` and `:156-162`. The glossary was
   right; the wiki was wrong.
2. *"Nations … present in singleplayer, missions, and the tutorial (when not disabled)"* — ❌
   **incomplete and partly wrong.** Nations are present in **public FFA** and in **private Team lobbies
   by default** (`src/server/MapPlaylist.ts:165`, `src/client/HostLobbyModal.ts:42`), and are **never**
   present in the tutorial: `src/client/LocalServer.ts:115-121` forces `disableNPCs = true`
   unconditionally for `isTutorial`. The glossary's lobby table was right; the wiki was wrong.

**Every load-bearing claim re-verified against the working tree before writing** — the glossary was not
taken on trust. Confirmed: the four-value `PlayerType` enum (`Game.ts:347-352`); `type Team = string`
(`:51`); `ColoredTeams` including `Bot` (`:59-70`); `teams()` returning `[botTeam, ...playerTeams]`
(`GameImpl.ts:696-701`); `maybeAssignTeam()` (`:463-472`); `assignTeams()`'s FakeHuman partition being a
shuffle-ordering detail only (`TeamAssignment.ts:61-73`); `isOnSameTeam()` excluding the Bot team
(`PlayerImpl.ts:800-802`); **`aiPlayerExecutions()` constructing `FakeHumanExecution`**
(`ExecutionManager.ts:154-162`); `BotExecution` 102 lines vs `FakeHumanExecution` 950; the 95 %/80 %
thresholds (`DefaultConfig.ts:713-718`); both win guards (`WinCheckExecution.ts:65-73`, `:109-114`); and
that **`grep -rn "AiPlayerExecution" src tests` returns nothing**.

**One precision the source glossary omitted, added here:** `teams()` returns `[]` outside
`GameMode.Team` (`GameImpl.ts:696-698`), so the Bot team is listed **in Team mode**. Also added
explicitly: the Bot team is **counted in win-check tile accounting** (`WinCheckExecution.ts:81-99`) and
is excluded from *winning* only by the later explicit guard — the point the "`isOnSameTeam()` returns
false" line is most often misread as denying.

**Partials reconciled — four copies reduced to one canonical page plus pointers:**
- [[wiki/systems/game-overview]] — its three vocabulary sections **replaced** by a short orientation
  pointer carrying the three load-bearing facts and both corrections, marked *do not re-grow*.
- [[wiki/systems/project-brief]] — its five-term product table (*Tick, Intent, Ghost player, Nations,
  Citizen*) **kept as-is and NOT absorbed**; it is product framing, a different register. Linked both
  ways, and the glossary states the split in its Summary.
- `ai-agents/knowledge-base/PROJECT.md:39-42` — the same five-term run-in, **outside the vault**; the
  KB-side pointer was returned to the caller for routing, not written here.
- `ai-agents/knowledge-base/geoconflict-overview.md:73-82` — **outside the vault, and being edited
  concurrently by the architect**; deliberately not cited by line. Its two stale claims are recorded on
  the glossary page against **code** instead.

- Pages created: **1** — [[wiki/systems/glossary]].
- Pages updated: **13** — `schema.md`, [[wiki/systems/game-overview]], [[wiki/systems/project-brief]],
  [[wiki/systems/agent-conventions]], [[wiki/systems/architecture-overview]],
  [[wiki/systems/execution-pipeline]], [[wiki/systems/player-profile-store]],
  [[wiki/features/ai-players]], [[wiki/features/tutorial]],
  [[wiki/decisions/clientless-leader-win-policy]], [[wiki/tasks/win-check-clientless-leader-guard]],
  [[wiki/tasks/tutorial-no-nations]], plus `index.md`.
- **Back-links: bidirectional.** All 11 pages the glossary links to now link back to it.
- **Secret scan: CLEAN.** No keys, tokens, DSNs, connection strings, credentials, or IP literals on any
  touched page. `persistentID` is named as PII with **no value anywhere**.
- **Watermark deliberately NOT advanced** — this is an ingest, not a sync.
- **`ai-agents/knowledge-base/` was NOT written to.** The KB pointer is the caller's to route.
- No commit, no push.

## 2026-09-03 — ingest (closing pass: ADR-110, `0205` findings, `0207`, board reconciliation)

Sources read directly from the working tree (all uncommitted; a watermark-driven delta would not see
them):

- `ai-agents/knowledge-base/decisions/adr-110-ai-player-may-be-declared-winner.md`
- `ai-agents/tasks/backlog/0205-teams-bot-team-win-stall-resolution-policy/brief.md`
- `ai-agents/tasks/backlog/0207-winmodal-participation-comment-ai-player-correction/brief.md`
- `ai-agents/sprints/backlog.md`, `ai-agents/sprints/plan-sprint-4.md` (counted, not just read)

**Created (3):**

- [[wiki/decisions/adr-110-ai-winner-allowed]] — ADR-110, accepted 2026-09-03. Slug abbreviated per the
  schema's standing ADR-naming style. 🔴 **Its known expiry is the FIRST thing on the page**, above the
  Context, in a blockquote: the owner accepted `allow` knowing a durable, player-visible winner surface
  is **planned** ("None today, but planned"), so the counter-argument was **overridden with eyes open,
  not refuted** — *"never answered on its merits, only deferred"* — and the ADR must be re-examined
  before any leaderboard, match history, announcements feed, share card or similar ships.
- [[wiki/tasks/teams-bot-team-win-stall]] — task `0205`, carrying the 2026-09-03 empirical findings in
  full, with the two caveats that must never be dropped: **production frequency is unmeasured** (a
  simulator result, not a field observation) and **the real activity crossover is probably higher than
  40 %**, because the "active" players were `FakeHumanExecution` at Medium.
- [[wiki/tasks/winmodal-participation-comment-correction]] — task `0207`.

**Updated (13):** [[wiki/decisions/clientless-leader-win-policy]] (ADR-110 as a fourth decision with the
expiry in a loud block; the `0206` promotion; the measured Team-mode correction; sub-question (b) now
partly ruled), [[wiki/tasks/win-check-clientless-leader-guard]], [[wiki/systems/glossary]] (§1 AI-player
entry, §2 brief-corrected-at-source note, §3 measured Team guard + `0206` status, Unverified list
amended in place), [[wiki/features/ai-players]] (Winner Flow), [[wiki/features/tutorial]],
[[wiki/decisions/sprint-4]] (re-count + the `0206` promotion), [[wiki/decisions/sprint-backlog]] (`0206`
moved out, `0207` appended, `0205` confirmed and rank held), [[wiki/decisions/adr-numbering-two-series]],
[[wiki/systems/player-profile-store]], [[wiki/systems/execution-pipeline]],
[[wiki/tasks/solo-win-condition-fix]], plus `index.md`.

**Every claim struck was struck in place, never deleted** — the vault's prior wording stays visible
next to the correction.

**Corrections the vault carried and that were resolved this run:**

- Six places said `0206` was *unscheduled / unstarted / nobody building it*. It is now **scheduled into
  Sprint 4** and **still unstarted**; every one now says both, because "scheduled" alone would
  overstate it.
- The win-policy page called the Team-mode 95 % route **rare** *because humans are already wiped out*.
  Measurement says rare **because humans play**. Struck and corrected; the realistic-shape conclusion
  survives, the reason for it did not.
- The glossary's Unverified "frequency: both unmeasured" bullet was amended, not deleted: the Team half
  is now measured **in a simulator only**; the FFA half was not measured at all.
- The glossary's §2 note said `0205`'s `maybeAssignTeam` mechanism claim was uncorrected at source. It
  **was** corrected on the brief 2026-09-03; the note now records that, and the vault and brief agree.
- Incidental: the glossary's AI-player entry pointed at "§4" for the win guard. The guards are in **§3**.
  Fixed.

**Board counts — counted independently by the wiki this run, and they AGREE with the producer's:**
`backlog.md` **37 task rows** (39 pipe-lines minus header and separator); `plan-sprint-4.md`
**62 task rows — 48 done (26 of them agent-closed) · 6 blocked · 4 backlog · 3 cancelled · 1 in
progress**. No disagreement to report.

- **Back-links: bidirectional.** Every page the three new pages link to links back.
- **Secret scan: CLEAN.** No keys, tokens, DSNs, connection strings, credentials, or IP literals on any
  touched page.
- **Watermark deliberately NOT advanced** — this is an ingest, not a sync.
- **Nothing outside `ai-agents/wiki-vault/` was written.** `PROJECT.md`'s wiki-link-syntax defect is
  reported to the caller as replacement text, not edited.
- No commit, no push.

## 2026-09-03 — lint (closing health-check, `0206` moved-path sweep)

- **Issues found: 9 · fixed: 6 · flagged for human review: 3**
- **Most significant: `0206`'s `backlog/` → `done/` move DID rot one vault link, and eleven vault
  pages asserted `0206` was unstarted when it had already shipped and closed.**

### 🔴 The `0206` moved-path verdict — NOT CLEAN (unlike the `0022` move checked the same morning)

`ai-agents/tasks/backlog/0206-ffa-timer-expiry-award-to-top-client-player/` →
`ai-agents/tasks/done/…`. Swept exhaustively: every `0206` occurrence in every file under
`ai-agents/wiki-vault/`, then separately every markdown relative link (`](../`) in the whole vault.

- **One rotted link, and it is the only relative markdown link in the entire vault:**
  `wiki/decisions/adr-110-ai-winner-allowed.md` line 36 —
  `[`0206`](../../tasks/backlog/0206-…/brief.md)`. **It was doubly broken:** the board is now `done/`,
  **and the depth was already wrong before the move** (`../../` from `wiki/decisions/` lands in
  `wiki-vault/`, not `ai-agents/`; it needed `../../../`). **FIXED** — rewritten as a backticked
  `ai-agents/tasks/done/…` path, the vault's dominant convention. **The vault now contains zero
  relative markdown links.**
- **`log.md:1409` also names the old `backlog/` path. LEFT UNEDITED, deliberately** — append-only
  record; that path was correct on the date written.
- Every other `0206` mention is a bare task ID, not a path, and could not rot.

### Fixed (6)

1. **The rotted `adr-110` path link** (above).
2. **Stale `0206` status across eleven pages** — all said `🔲 Backlog` / unstarted / unscheduled;
   `0206` was **planned, built, reviewed and closed the same day** as
   `✅ Done (agent-closed — not owner-verified)`. Struck in place, never deleted, on `index.md`,
   `decisions/adr-110-ai-winner-allowed`, `decisions/clientless-leader-win-policy`,
   `decisions/adr-101-fail-soft-xp-crediting`, `decisions/sprint-4`, `decisions/sprint-backlog`,
   `tasks/win-check-clientless-leader-guard`, `tasks/teams-bot-team-win-stall`,
   `tasks/winmodal-participation-comment-correction`, `systems/glossary`, `features/tutorial`.
   🔴 **Every one now also carries the three load-bearing residuals** — nothing run live (no deploy,
   no production observation, no owner play-test, so **production still has the old behaviour**); the
   XP loss **still open** where every clientful player is eliminated before the threshold; and public
   FFA **now ends at 80 %**, possibly crowning a player holding very little territory.
3. **Sprint 4 counts** — `48 done · 4 backlog · 26 agent-closed` → **`62 rows — 49 done (27
   agent-closed) · 6 blocked · 3 backlog · 3 cancelled · 1 in progress (`0064`)`**, on `index.md` and
   `decisions/sprint-4`. **Counted independently from `plan-sprint-4.md` this run; agrees with the
   producer's.**
4. **`0206` had no row on the vault's Sprint 4 task table.** Row added, carrying the shipped scope,
   the review outcome (Codex "No findings."; three low Claude findings dispositioned; `npm test`
   109 suites / 1133 tests green first-run) and the nine residuals.
5. **The `placement` / `points` conflation was not *stated* wrongly anywhere, but nothing in the vault
   made it hard to re-conflate.** A canonical keep-them-apart table now lives on
   `decisions/clientless-leader-win-policy`, with pointers from `tasks/win-check-clientless-leader-guard`
   and `features/tutorial`. Verified against `src/client/leaderboard/LeaderboardReporter.ts:44-59`:
   `reportPlacement` passes **only `params.points`** to `increaseCurPlayerLeaderboardScore`;
   `placement` (a literal `1` for everyone) is read **only** by a `console.debug` under a TODO and
   **never leaves the browser**. The **points DO reach the Yandex platform** — 10 for losing to a bot
   in non-tutorial Singleplayer, and farmable. `0209` owns the first, `0210` the second.
6. **Four one-way links** — back-links added on `decisions/adr-101-fail-soft-xp-crediting`,
   `tasks/winmodal-participation-comment-correction` (×2) and `decisions/adr-110-ai-winner-allowed`.
   Re-verified: **zero one-way links vault-wide.**

### Flagged, not fixed (3)

1. **`0206` has NO wiki task page**, though it is now a closed Sprint 4 row cited by ten pages. Its
   brief carries nine residuals. **Creating the page is an ingest, not a lint** — flagged in place on
   `decisions/sprint-4` and `decisions/clientless-leader-win-policy`. Same for `0208`, `0209`, `0210`;
   only `0207` of the four spawned briefs has a page.
2. **`0210` has a brief but no board row** on `ai-agents/sprints/backlog.md` as of this run — a
   producer was editing that file concurrently. **Outside the vault: reported, not touched.** Every
   vault mention says "briefed, no board row yet as of this lint" rather than asserting placement.
3. **Task `0052`'s legacy-filename census has drifted from its brief.** The brief's 2026-08-10 table
   names 9 pages / 12 occurrences; the page set in the tree today differs (some listed pages are now
   clean, others not listed carry hits). **Not repaired** — `0052` is the owned task for it, with an
   owner-ratified sequencing gate and a hard `log.md`-untouched constraint. It needs a re-census at
   task time.

### Verified clean this run

- **Broken wiki-links: 0. Index entries with no file: 0. Pages missing from `index.md`: 0.
  One-way links: 0.**
- **`src/…` references: 117 distinct, all resolve.** (One apparent miss,
  `src/core/game/MapNationCounts.js`, was a scan artefact — the real file is `.json` and exists.)
- **ADR cross-check: 10 vault ADR pages, 10 knowledge-base ADRs, numbers compared numerically and
  case-insensitively over regular files only.** No missing counterpart, no heading/filename mismatch,
  **no duplicate number in the knowledge base.** Nine slug abbreviations are the vault's standing
  style per `schema.md` and are **not** flagged.
- **Metadata: 0 gaps.** Every page carries its template's bold inline fields; no YAML frontmatter.
- **Secret scan: CLEAN.** No keys, tokens, DSNs, connection strings, credentials or private IPs.
- **`0208`'s scope is asserted settled NOWHERE** — it is in flight; every mention says so.
- **`.wiki-watermark` deliberately NOT advanced** — this is a lint, not a sync.
- **Nothing outside `ai-agents/wiki-vault/` was written.** No commit, no push.

## 2026-09-03 — ingest (`0206` close + the four briefs it spawned)

- **Ingested:** `ai-agents/tasks/done/0206-ffa-timer-expiry-award-to-top-client-player/brief.md`
  (plus its `plan.md`, `review.md`, `worklog.md`) and the `0208` / `0209` / `0210` briefs under
  `ai-agents/tasks/backlog/` → **created 4 pages**, **updated 14**.
- **Run on an owner ruling** given live in session, closing the gap the same day's lint had flagged
  rather than fixed: *ship the vault complete, not accurate-with-a-marked-gap.*

### Created

- [[tasks/ffa-clientless-leader-fallback-award]] — `0206`. The shipped award, the ranking and
  tie-break, the multiplayer-only carve-out that discharges the tutorial re-check, the review outcome,
  and **all nine residuals in full**.
- [[tasks/measure-clientless-leader-and-solo-awards]] — `0208`, **both halves**.
- [[tasks/placement-semantics-literal-one]] — `0209`.
- [[tasks/singleplayer-leaderboard-reporting-policy]] — `0210`.

### 🔧 Two corrections to THIS LINT'S OWN OUTPUT, both verified before being written

1. **`0210` DOES have a board row.** The earlier lint reported *"briefed but no board row yet"* and
   wrote that into three vault pages. **Verified directly this run:** `ai-agents/sprints/backlog.md`
   line **59** carries `0210`, with `0208` at `:57` and `0209` at `:58`. **All three vault statements
   corrected.** ⚠️ **Honest account of the cause: partly a live edit, partly my own bad method.** The
   file demonstrably changed between the two reads — `0208`'s row gained escaped pipes that shifted its
   columns. But the earlier check split table rows on `|`, which is **unreliable on any row containing
   an escaped pipe**, so it cannot be blamed wholly on the race. **The earlier read was wrong; that is
   the finding.**
2. **`0208`'s scope is SETTLED, not in flight.** The earlier lint wrote *"scope being widened, NOT
   settled — do not cite its shape"* into three pages. The producer finished; the widening is an owner
   ruling (*"Add it — measure both"*). **All three corrected**, and the shape is now recorded: **Part A**
   multiplayer clientless-leader incidence (`src/core/`), **Part B** Singleplayer platform-leaderboard
   award incidence (`src/client/`), via **both** `reportPlacements()` **and** `reportParticipation()`.
   ⛔ **Not to be merged.** ⛔ **Part A excludes AI players** — an AI-player win is a normal win under
   ADR-110, not a stall.

### Facts carried because they contradict Part A and must not be copied across

- 🟢 **Part B has NO over-count problem.** `ClientGameRunner`'s `hasReportedParticipation` and
  `hasProcessedWin` are **pre-existing production latches**, and Singleplayer runs a **single in-browser
  client** (`Transport.ts`, `isLocal`). 🔴 **So Part B's denominator is MATCHES, not client-matches** —
  ⛔ Part A's denominator caveat must never be written onto Part B's events.
- ⚠️ **One residual deliberately left unverified there:** whether a **mid-match page reload** resets
  those latches. Recorded as unverified, **not resolved either way.**
- ⚠️ **`0208`'s folder name deliberately under-describes it now** — renaming would break inbound links,
  including ones `0206`'s close had just re-pointed. **Said so on the page** so nobody "fixes" it.

### ⏳ Recorded as PENDING, never as passed

**`0206`'s play-test is IN FLIGHT** — an `fkit-coder` driving the real browser client headlessly, on an
owner ruling. **The result is not in.** It is recorded as pending on
[[tasks/ffa-clientless-leader-fallback-award]] and on [[decisions/sprint-4]]'s `0206` row; **`0206`'s
gate and residual 3 ("nothing has been run live") stand exactly as the lint left them.** ⛔ No page
reads it as a pass or a discharge.

### Also cleared / updated

- **Both in-place `LINT NOTE` gap blocks removed** — on [[decisions/sprint-4]] and
  [[decisions/clientless-leader-win-policy]] — replaced by real links to the new pages. The third, on
  [[decisions/sprint-backlog]], likewise.
- **Updated:** `index.md` (4 new catalog entries + 2 corrections), [[decisions/sprint-4]],
  [[decisions/sprint-backlog]], [[decisions/clientless-leader-win-policy]],
  [[decisions/adr-110-ai-winner-allowed]], [[decisions/adr-101-fail-soft-xp-crediting]],
  [[tasks/win-check-clientless-leader-guard]], [[tasks/teams-bot-team-win-stall]],
  [[tasks/winmodal-participation-comment-correction]], [[systems/glossary]], [[systems/analytics]],
  [[systems/execution-pipeline]], [[systems/player-profile-store]], [[features/tutorial]],
  [[features/ai-players]].
- **`0052`'s census drift: LEFT ALONE on an owner ruling** — it waits for when `0052` is scheduled. The
  re-census is that task's own work, it has a sequencing gate and a hard `log.md`-untouched constraint,
  and a partial answer now would look authoritative. The existing flag stands unchanged.

### Verified after the ingest

- **172 pages. Broken wiki-links 0 · index entries with no file 0 · pages missing from `index.md` 0 ·
  one-way links 0.** Every new page's outbound link has a back-link.
- **`src/…` references: 111 distinct, all resolve.**
- **Metadata:** all four new pages carry the task template's bold inline `**Source**` / `**Status**` /
  `**Sprint/Tag**` fields. No YAML frontmatter.
- **Secret scan: CLEAN.** No keys, tokens, DSNs, connection strings, credentials or private IPs.
- **`.wiki-watermark` NOT advanced** — this is an ingest, not a sync. Still
  `82365bcc126e3671811370a845d8e58a359f7fbe`.
- **Nothing outside `ai-agents/wiki-vault/` was written.** No commit, no push.

## 2026-09-04 — sync

- **Sync window:** `82365bcc126e3671811370a845d8e58a359f7fbe` → HEAD (`71246ebfe3873b952acf1ae8c52c2ec81c28f5d6`)
- **Commits in window: 2** — `8f6e478` (2026-09-03) and `71246eb` (2026-09-04), both *"Sprint push"*.
- **Changed files in window: 58.** Ingest-worthy after filtering: **12**.

### 🔧 The window was derived, and it needed a correction the watermark alone does not give

`.wiki-watermark` read `82365bc`, which is **`8f6e478`'s own parent** — the watermark was advanced by
a sync *during* the work that later landed as `8f6e478`, and that commit then also carried the
`0206`-close ingest and the closing lint (both of which deliberately did **not** advance it). So
`82365bc..HEAD` **over-reports**: every source in `8f6e478` was already ingested, as this log's own
2026-09-03 entries record and as the vault pages created in that same commit confirm.

⇒ **The genuinely un-ingested delta is `71246eb` alone.** `8f6e478` was re-checked file by file
against existing pages and needed **no new ingest**; its sources' pages were updated only where
`71246eb` falsified them.

### Ingested (`71246eb`)

- `ai-agents/tasks/backlog/0211-…/brief.md` → **created** [[tasks/credit-participation-xp-elimination-or-match-end]]
- `ai-agents/knowledge-base/reports/2026-09-04-elimination-time-xp-crediting-design-assessment.md` → carried onto [[tasks/credit-participation-xp-elimination-or-match-end]] and [[systems/player-profile-store]] (⛔ **cited, not duplicated** — the report stays the design authority)
- `ai-agents/knowledge-base/decisions/adr-110-…md` → updated [[decisions/adr-110-ai-winner-allowed]]
- `ai-agents/tasks/done/0206-…/brief.md` → updated [[tasks/ffa-clientless-leader-fallback-award]]
- `ai-agents/tasks/backlog/{0205,0207,0208,0209,0210}/brief.md` → updated their five pages
- `ai-agents/sprints/plan-sprint-4.md` → updated [[decisions/sprint-4]]
- `ai-agents/sprints/backlog.md` → updated [[decisions/sprint-backlog]]

**1 page created, 15 updated** (+ `index.md`). **171 → 173 pages** *(172 at the last lint; `0211` is the 173rd — the 172→173 step is this run's single creation).*

### 🔴 The headline: `0206` was REVERTED, and ~35 pages described it as shipped

**Reverted 2026-09-04 on an owner ruling; never deployed.** The correction is carried **loudly and in
the reader's path**, not in a footnote — a **STOP box above the `Goal`** on
[[tasks/ffa-clientless-leader-fallback-award]], and a marker **beside the `Status` field itself**, so
`Status: done` cannot be read as live behaviour. `done` was **kept deliberately**: the *work* was done,
the *effect* was reverted, and only the first is a status.

**Stated with the three claims kept apart, on every page that carries it:** ✅ `0206` did what its
approved plan specified and **the plan's PREMISE was wrong**; ⛔ **NOT** "it was buggy"; ⛔ **NOT** "it
caused the stall".

**Two findings recorded as MEASURED, never as reasoned:** (1) `0206` was a **no-op in the case that
loses the XP** — a Nation reached **100.0 %** of the map with the match still not ending, because
`players()` filters to `isAlive()` (`src/core/game/GameImpl.ts:421-423`); (2) its **only** live effect
was the behaviour the owner **reproduced and rejected** — crowning a survivor on ~0.5 % against a bot
on 80.2 %. ⇒ **Participation XP is genuinely LOST, not delayed** (`creditMatchXp`'s sole call site is
inside `handleWinner`, `GameServer.ts:1199`).

✅ **The play-test PASS and the review result are recorded as STANDING, not retracted** — what changed
is the *value* of what was tested, not the result.

⚠️ **Recorded on four pages: `WinCheckExecution.ts` is deliberately NOT byte-identical to its
pre-`0206` state.** ✅ **Verified this run against `82365bc`..`HEAD`: the only residual diff is the
four-line ADR-110 comment the revert kept on purpose** — the **only in-code trace of ADR-110 in the
repository**. Also recorded: the revert removed `0206`'s `smallID` tie-break.

### Claims in the vault that CONTRADICTED the delta, and how each was resolved

All struck-not-deleted, per this vault's convention:

1. **`index.md`: "✅ `0206` SHIPPED 2026-09-03 with the predicate intact"** → struck; replaced with
   *"ADR-110 now rules on a predicate that exists in NO shipped code"*.
2. **ADR-110's Consequences: "Public FFA matches where every human dies now complete and credit XP"**
   → **STRUCK as false — and false when written, including at acceptance.** Cause recorded: it was a
   degraded restatement of **T3** that dropped T3's own *"while AI players are still alive"*
   qualifier. **T3 itself is sound.** Status stays `accepted`; the decision is **not** superseded.
3. **ADR-110's re-raise pointer cited `0206`'s phase-1 measurement** → **corrected to `0208`**; the
   trigger is recorded as **still unfired and still live**.
4. **"The pre-fix baseline is permanently unmeasurable"** (3 pages) → **REVERSED**: `0206` never
   deployed, so `0208`'s Part A clock **stopped**. It is **`0211` shipping** that would destroy it.
5. **"Public FFA now ends at 80 %"** (4 pages) → struck; that never reached a player.
6. **`0206`'s residual 4 ("XP loss still open in a corner case")** → **PROMOTED**: measurement showed
   it is *the* case. Its text was accurate; only its **weight** changed. ⚠️ Residuals 1–3 and 5–9
   explicitly **not** re-weighted.
7. **"`checkWinnerTeam()` byte-identical ⇒ Team unaffected"** → corrected on 5 pages: the **same guard
   shape** means Team loses its XP **identically**. ⚠️ **Reported by the revert coder, NOT re-verified
   by symbol** — recorded that way everywhere.
8. **`0209` / `0210`'s `0206` frequency and line-number claims** → struck; both tasks' **defects are
   unaffected**, and `0210`'s claim is now true in a *stronger* sense.

### Recorded as HYPOTHESIS, never as established

⚠️ **The Nation case has been assumed twice and observed ZERO times in a public lobby.** Only a **Bot**
was ever seen crossing the threshold; public FFA runs with Nations **enabled** while the play-test ran
with them **off** — so **the untested case is the one production has.** Written onto
[[decisions/clientless-leader-win-policy]] as a hypothesis.

### Also carried

- **`0208` and `0211` scheduled into Sprint 4.** 🔴 **ORDERED: `0208` deployed and collecting data
  before `0211` SHIPS** — ✅ **planning and building `0211` in parallel is explicitly allowed**;
  ⚠️ **only the ship is ordered, and NEITHER task is `🚧 Blocked`.** Recorded that way on all five
  pages that mention it, because the over-strict reading is the likely failure.
- **`0208` raised to `High` with SPLIT provenance** — the **raise** is an owner ruling, the **value**
  is the producer's. ⛔ Never restated as *"the owner ranked it High"*.
- **`0211`'s traps:** `0210`'s ruling is **leaderboard POINTS, not profile XP** (⛔ not to be read
  across); the **leaver-rule reversal is deliberate** and **narrows, not deletes**, the exclusion;
  XP **holds at 10 flat** as a deliberate hold; *"fix the stall"* was **considered and not chosen as
  the SCOPE decision, but is NOT forbidden as the MECHANISM.**
- **From the architect's report:** ✅ **idempotency already exists and is verified at the database
  layer** — `(game_id, yandex_player_id)` primary key with the XP increment gated on the insert,
  tested against real Postgres **including the concurrent case**; 🔴 **the server does not learn a
  player was eliminated — the central design problem**; ⛔ **`GameServer.end()` is the WRONG seam.**
  All three onto [[systems/player-profile-store]] and the `0211` page.
- **Timer branch unreachable in public matches** (`MapPlaylist.ts`) — ⚠️ and the report's note that
  `GameImpl.players()` filters to alive while `GameView.players()` does not was added to
  [[systems/glossary]], since that is where the misconception forms.

### Verified after the sync

- **173 pages. Broken wiki-links 0 · index entries with no file 0 · pages missing from `index.md` 0 ·
  one-way links 0** (4 found and fixed: on `adr-103-identity-trust-seam`,
  `measure-clientless-leader-and-solo-awards`, and two onto the new `0211` page).
- **`src/` / `tests/` / `migrations/` references: 160 distinct, all resolve.**
- **Metadata:** the new page carries the task template's bold inline `**Source**` / `**Status**` /
  `**Sprint/Tag**`. No YAML frontmatter.
- **Secret scan: CLEAN.**
- **Own Sprint 4 re-count, direct from `plan-sprint-4.md`: 64 rows — 49 done (27 agent-closed) ·
  6 blocked · 5 backlog · 3 cancelled · 1 in progress (`0064`).** Was 62 rows / 3 backlog.
- **`.wiki-watermark` ADVANCED** `82365bcc126e3671811370a845d8e58a359f7fbe` →
  `71246ebfe3873b952acf1ae8c52c2ec81c28f5d6`.
- **Nothing outside `ai-agents/wiki-vault/` was written. No commit, no push.**

### ⚠️ Outside the vault — reported, NOT fixed

- **`ai-agents/sprints/plan-sprint-4.md`, `0206`'s row** says the replacement `0211` is *"unscheduled
  on `backlog.md`"*. **Stale within the same commit** — `0211`'s own row three lines below records it
  as promoted into Sprint 4.
- **`ai-agents/tasks/done/0206-…/brief.md`** says the same in two places (STOP box and status table).
- ⚠️ **Both are producer-owned files. The vault records the correct state; the boards do not.**

## 2026-09-04 — lint

- Issues found: 24
- Issues fixed: 20
- Issues flagged for human review: 4
- **The `0206` revert framing did NOT hold everywhere — the sync missed two pages entirely and left
  stale shipped-language on four it had touched.** Worst: [[decisions/sprint-4]]'s `0206` board row
  still read `**Shipped:** …` and *"public FFA now ends at 80 %"*, and still carried the superseded
  *"play-test IN FLIGHT, result NOT IN"* note. All corrected.

### 🔴 Pages the sync MISSED — neither was in its modified set

- **[[features/tutorial]]** — *"✅ RE-CHECK DISCHARGED 2026-09-03: `0206` **shipped** and did NOT
  reintroduce it"*, plus a Related line describing the award in the present tense. Corrected: the
  re-check is **still discharged, and now in a stronger sense** — there is no award branch left at
  all. ⚠️ The `0022` guard is a different thing and it stays; that is stated in place.
- **[[systems/execution-pipeline]]** — *"which **restored** the `Win` update on the FFA
  clientless-leader path"* and *"which players the **restored** `Win` update may name"*. The `Win`
  update is **not** restored. Corrected, with the ADR-110-comment nuance carried.

### 🔴 Stale shipped-language on pages the sync DID touch

- **[[decisions/sprint-4]]** — the `0206` table row (the sync edited only the page header, not the
  row); *"`0206` was planned and **shipped**"*; *"the **shipped** award"*.
- **[[tasks/teams-bot-team-win-stall]]** — a **duplicate** Related entry for `0206`: the sync fixed
  the first and left the second reading *"**shipped 2026-09-03**"*. Duplicate removed, survivor
  corrected. Also *"`0206` **shipping** does NOT advance this task"*.
- **[[tasks/win-check-clientless-leader-guard]]** — *"the award that **closes** the XP residual"*.
- **[[tasks/ffa-clientless-leader-fallback-award]]** — three present-tense Related lines (*"closes"*,
  *"unblocks"*, *"may **now** be named winner"*).
- **`index.md`** — the `clientless-leader-win-policy` entry **contradicted itself in one line**:
  it opened *"LIVE IN PRODUCTION and **fixed only in the repo**"* and later said *"the defect is fixed
  NOWHERE"*. Lead phrase struck and corrected.

### 🆕 A second survivor of the revert, which the sync did not find

**`tests/server/GameServerWinner.test.ts` (135 lines) also survives** — the vault asserted the ADR-110
comment was *"the ONE exception"*. ✅ Verified: `git diff 82365bc HEAD -- src/ tests/` is **exactly two
files** — `WinCheckExecution.ts` (`+4`) and `GameServerWinner.test.ts` (`+135`). ✅ The test still
passes (run at this lint) because it never tested the fallback award; it tests the **ordinary**
`handleWinner` → `creditMatchXp` path. 🔴 Recorded with what it does **not** cover: it proves crediting
fires *given a winner message*, and says nothing about the stall, where no winner message is ever sent.
✅ The four tests added to `WinCheckExecution.test.ts` **were** reverted — that file is byte-identical
to `82365bc`. The **four-line** ADR-110 comment claim is exact (one blank + three comment lines).

### Measured-vs-inferred distinctions that had been lost

- 🔴 **The Nation hypothesis lived on ONE page.** Five other pages asserted *"a Nation reached 100.0 %
  of the map"* as measured; three of them ([[decisions/sprint-4]], [[systems/glossary]], `index.md`)
  gave **no private/public marker at all**. The caveat — **assumed twice, observed ZERO times in a
  public lobby; only a Bot was ever seen crossing the threshold; public FFA runs with Nations enabled
  while the play-test had them off** — was added to those three and to
  [[tasks/ffa-clientless-leader-fallback-award]], each pointing at the canonical statement on
  [[decisions/clientless-leader-win-policy]].
- 🔴 **ADR-110's struck bullet was regrowing in other pages' own words.** Five sites restated T1 as
  *"what the award does is unblock crediting for every real player"* **without T1's qualifier** — the
  exact degradation that produced the false bullet. The qualifier (*only where a **living clientful**
  player exists to award to*) was added at the source ([[decisions/adr-110-ai-winner-allowed]]) and at
  all four restatements, each naming the failure mode explicitly.

### Stale `file:line` claims — all caused by the revert shifting `WinCheckExecution.ts`

13 refs across [[systems/glossary]] (9), [[tasks/win-check-clientless-leader-guard]],
[[systems/game-overview]], [[decisions/sprint-4]] and `index.md`, each re-verified by symbol:
`checkWinnerFFA()` `:40-82`, `checkWinnerTeam()` `:84-123`, the clientless branch `:69`, the FFA guard
`:69-77` (`setWinner` `:78`, deactivation `:80`), the Team guard `:113-118`, the timer branch
`:110-111`, tick gate `:27-30`. **All other cited symbols re-verified and correct** —
`GameImpl.players()` `:421-423`, `makeWinner()` `:668-675`, `teams()` `:696-701`,
`GameView.players()` `:632-634`, `creditMatchXp` `:1253` / sole call `:1199`,
`MatchQualification` `:43-45` and `:74-100`, `LeaderboardReporter` `:44-59`, `MapPlaylist`
`:162`/`:165`/`:169`, `DefaultConfig` `:713-718`, `GameRunner` `:89-93`/`:147`.

### A code-level difference nobody had written down

Recorded on [[systems/glossary]]: **the two guards' PREDICATES are not the same.** FFA guards on
**clientlessness** (`max.clientID() === null`) — Bots *and* Nations. Team guards on **team identity**
(`max[0] === ColoredTeams.Bot`) — **only** the `ColoredTeams.Bot` team, so a *named* team led by
Nations is **not** guarded there. ⇒ *"same guard shape"* is accurate **only for the bot-team-led
case**, which is how every source states it. ⛔ Do not widen it. This is the code-level reason the
all-Nations-team case the owner deferred to `0205` is a real gap.
⚠️ **The *"reported, not re-verified by symbol"* flag on the Team XP-loss claim was deliberately NOT
upgraded** — it survives on all its carriers. A lint reads structure; the flagged claim is behavioural.
What the lint checked, and what it does not discharge, is recorded in place.

### Verified clean

- **173 pages. Broken wiki-links 0 · index entries with no file 0 · pages missing from `index.md` 0 ·
  orphans 0 · one-way links 0.**
- **Metadata:** 0 pages missing a required inline field; **no YAML frontmatter anywhere.**
- **ADR cross-check:** 10 vault ADR pages, 10 knowledge-base counterparts, **no missing counterpart,
  no number collision, no heading/filename mismatch.** All 9 slug differences are the **accepted
  abbreviation style** (`schema.md`) and are **not** flagged.
- **Source refs:** 608 in pages, all resolve. One deliberate exception:
  `resources/images/Favicon.svg` on [[tasks/licensing-remediation]], which the page itself records as
  **deleted** — correct as written.
- **Secret scan: CLEAN.**
- **`0208` / `0211` ship-ordering:** checked on all 7 carriers — **neither is `🚧 Blocked`**, both are
  `🔲 Backlog`, and every carrier states that **planning and building `0211` in parallel is allowed**
  and only the **ship** is ordered. **No page has hardened it into a blanket block.**
- **Own Sprint 4 re-count, direct from `plan-sprint-4.md`: 64 rows — 49 done (27 agent-closed) ·
  6 blocked · 5 backlog · 3 cancelled · 1 in progress (`0064`).** Agrees with the sync and the caller.
- **`.wiki-watermark` UNTOUCHED** at `71246ebfe3873b952acf1ae8c52c2ec81c28f5d6` — this was a lint.
- **`0052`'s legacy-filename census: not touched**, by the sync or by this lint.
- **Nothing outside `ai-agents/wiki-vault/` was written. No commit, no push.**

### ⚠️ Flagged — outside the vault, reported not fixed

- **`ai-agents/tasks/done/0206-…/brief.md`, the follow-up table (`0208`'s row)** says `0208` is
  *"Backlog — unscheduled"*. **Stale** — `0208` was promoted into Sprint 4 on 2026-09-04 and raised
  to `High`. Producer-owned.
- 🔧 **CORRECTION to the sync's own two outside-vault flags: BOTH are already fixed in the tree, and
  neither is stale as described.** `plan-sprint-4.md`'s `0206` row reads
  `~~unscheduled on backlog.md~~ — ✅ **CORRECTED 2026-09-04: `0211` is SCHEDULED INTO SPRINT 4**`, and
  both mentions in `0206`'s brief (lines 52 and 107) are **struck, not standing.** The sync read the
  struck text as live. **Do not route these to the producer.**

### ⚠️ Flagged — needs an owner call

- **[[decisions/sprint-4]]'s table carries 42 of the board's 64 rows** (a curated subset by long
  standing). Two rows were added this lint (`0208`, `0211`) because the page's own header says they
  were scheduled and they are the sprint's live work. **Whether this table should mirror the board or
  stay curated is not a lint decision.**

---

## 2026-09-04 — targeted correction ("the profile host is live" — the vault's last copy)

**Scope: ONE stale claim and its sweep. Not an ingest, not a sync, not a lint** — the caller scoped it
that way explicitly and no broader pass was run. **`.wiki-watermark` UNTOUCHED.**

**The claim, and the ruling that kills it.** [[systems/project-brief]] `:64` read *"the profile host is
live"*. **Owner ruling, given live in session 2026-09-04:** *"We don't have ANY profile-related VPS
yet, we would need to have a full-scale setup for it (whatever is needed)."* The host is gone, or
never properly stood. The owner has since ruled a **clean-slate rebuild** — new VPS, new S3 bucket,
new `age` keypair — tracked as **`0213` (epic) → `0222`, plus `0201`**, all scheduled into Sprint 4.

⛔ **The opposite error is equally wrong and is guarded against in every edit below: the profile
backend WAS built.** Service code, Docker image, `setup-profile.sh` (~1,025 lines — genuinely
provisions a bare box *and* deploys the stack), `build-deploy-profile.sh`, the backup script with a
scripted restore path, and a complete operator runbook all exist and are sound. **Only the running
machine is missing.**

**Provenance.** A producer applied the same correction at **13 sites outside the vault** the same day
(`PROJECT.md:181`, `architecture.md`'s topology diagram, four `plan-sprint-4.md` sites, and briefs for
`0013`, `0191`, `0187`, `0064`, `0195`), and deliberately left the vault alone under ADR-005. Full
grounding, including a three-column *exists in the repo / never run in production / believed true but
now known false* table at its §0:
`ai-agents/knowledge-base/reports/2026-09-04-profile-backend-clean-slate-survey.md`.

### Fixed — 15 pages, 22 sites (strike-not-delete, dated, per the vault's standing style)

- [[systems/project-brief]] — `:64` **the named site**; plus the four-tier paragraph (*"three
  self-hosted VPS fleets"* → **two stand, not three**) and a new Gotchas bullet, because this is the
  claim most likely to mislead a reader of this vault.
- [[systems/player-profile-store]] — read-first banner; *Summary* (**"It runs as…"** → designed and
  scripted to run); the *Dedicated host* bullet; the backup gotcha; the payments-503 gotcha reframed.
- [[systems/architecture-overview]] — *Profile backend tier* banner; *Deployment* (**three fleets →
  two**); the profile deploy bullet, which also now carries the gaps behind *"well hardened"* (no log
  rotation, no image prune, no monitoring, no OS hardening, `restart: on-failure`).
- [[decisions/sprint-4]] — the T4-complete claim (*"The profile box is live"*), the T4e2–T4i
  consequence (*"a live 200/TLS profile host"*), the `0195` board row, the `0062` board row, and the
  page's opening state paragraph.
- [[decisions/config-parity-failure-class]] — banner + the `0195` table cell. **The failure class is
  untouched and all three instances stay real.**
- [[decisions/profile-deploy-hardening-review-loop]] — *"operator bring-up of the live host"*.
- [[tasks/profile-server-bring-up-runbook]] — the strongest stale claim in the vault (*"the real reg.ru
  host is provisioned, DNS points at …, HTTPS `/health` returns 200 over valid TLS"*), plus the
  **`PROFILE_INTERNAL_TOKEN` trap** and the rebuild's open decisions.
- [[tasks/profile-vps-provisioning]] — *"The provisioned host establishes…"* / *"The live host still
  needs…"*, plus the gaps this slice never covered.
- [[tasks/postgres-backup-routine]] — **no backups are running**; the three durability gaps, including
  the `age` key with no recorded home.
- [[tasks/profile-match-end-crediting]] — the reason it no-ops is bigger than `0062`.
- [[tasks/profile-backend-db-api]], [[tasks/profile-onbox-stack-gate]],
  [[tasks/profile-game-server-deploy-env]], [[tasks/player-profile-store-investigation]],
  [[tasks/citizenship-xp-progress-ui]] — shorter notes in the same shape.
- [[tasks/yandex-payments-secret-forwarding]], [[tasks/yandex-payments-implementation]],
  [[tasks/citizenship-name-change]] — the *"503s on the real box"* narrative. ⛔ **`0195`'s CODE FIX
  STANDS** — that guard is written into every one of those edits, per the survey's §7.
- `index.md` — 7 entries updated ([[systems/project-brief]], [[systems/player-profile-store]],
  [[tasks/profile-vps-provisioning]], [[tasks/profile-server-bring-up-runbook]],
  [[tasks/postgres-backup-routine]], [[tasks/profile-match-end-crediting]], [[decisions/sprint-4]]).

### Recorded as inference, never as fact

**Match-end XP crediting has almost certainly never worked in production** — `0062` exists precisely
because `PROFILE_INTERNAL_TOKEN` never reached the production game server, and there is now no host it
could have credited. **Nobody measured it.** Every page that carries it carries that qualifier.

### ⚠️ Flagged — not fixed, deliberately

- **[[tasks/citizenship-name-change]]'s "the code shipped" claim was NARROWED, not resolved.** The
  ancestry check proves `0067`'s code is in the **game** release `362a2f9`; its three profile-server
  routes and migration 004 ship in a **separate image to a separate box that does not exist**. Whether
  those routes ever ran on the box that used to stand **is not established anywhere I could see**, and
  I did not assume it either way.
- **[[decisions/sprint-4]] and `index.md` do NOT yet carry the `0213`–`0222` rows or a re-count.** The
  rebuild tasks are named in the corrections but the board table and the counts are unchanged — that
  is ingest work, and no ingest was authorized in this pass.
- **A broader ingest of 2026-09-04's profile-backend work is RECOMMENDED and was NOT run.** See the
  reply to the caller.

## 2026-09-04 — correction to the correction ("there is NO profile VPS" was an overstatement)

**This entry SUPERSEDES the framing of the 2026-09-04 entry above, *"targeted correction ('the profile
host is live' — the vault's last copy)"* (`log.md:2052`).** That pass was instructed, on what was
presented as an owner ruling, that **there is NO profile VPS**, and it faithfully wrote that into the
vault. ⛔ **The instruction overstated the owner's position; the owner has since corrected it. This is a
correction to the caller's error, not to that pass's work** — the pass did what it was told, and every
guard it wrote that is still true has been kept.

Per this vault's own convention the earlier entry **stays in the append-only log exactly as written**
(the same treatment `schema.md` gives the superseded public-hostname lint entries). It is **superseded,
not open**, and a future lint must not re-raise its claims.

### The framing that now stands

Two owner rulings of 2026-09-04, **both given live in session, both true, neither discarded**:

1. *"We don't have ANY profile-related VPS yet, we would need to have a full-scale setup for it
   (whatever is needed)."*
2. On a direct follow-up: *"We don't need to cancel any billings, the VPS and S3 I created will be
   reused."*

> 🔴 **Reconciled: a profile VPS and an S3 bucket PHYSICALLY EXIST and are REUSED IN PLACE. What is on
> them — provisioning state, what runs, what the bucket holds — is UNKNOWN AND UNVERIFIED. Hardware
> existence and provisioning state are two different facts, and only the first one is known.**

🔴 **"Clean slate" now means WIPE AND REBUILD ONTO EXISTING RESOURCES, not procure new ones.** The
owner's *"I think I am completely lost here about what was done and what wasn't"* is the honest state
of the provisioning, and **that uncertainty is itself the fact recorded** — not a claim in either
direction. Source of the wording: `ai-agents/knowledge-base/reports/2026-09-04-profile-backend-clean-slate-survey.md`
(§0 the reconciliation, §5 the UNKNOWN-state table, §13 the correction to the corrections).

### Pages re-corrected — 19 files, 37 edit sites (18 pages + `index.md`)

- [[systems/player-profile-store]] — READ-FIRST banner rewritten; the "runs at `api.geoconflict.ru`"
  strike, the *Dedicated host* bullet, the backups bullet and the `0195` bullet all re-framed to
  **unverified**. New: the `api.` subdomain rationale, and the re-opened `age`-key decision.
- [[systems/project-brief]] — the three-fleet line, the *Current focus* correction, and the
  Gotchas entry; a new Gotchas entry for the `api.` subdomain ruling.
- [[systems/architecture-overview]] — *Profile backend tier* banner and the deploy-topology line.
- [[decisions/sprint-4]] — 5 sites: the page-head warning, the T4 correction, the `0062` row, the
  `0195` row, and the T4e–T4i line.
- [[decisions/config-parity-failure-class]] — the 2026-09-04 banner and its rebuild pointer.
- [[decisions/profile-deploy-hardening-review-loop]] — the "live host" strike.
- [[tasks/profile-server-bring-up-runbook]] — the bring-up correction and the rebuild-context note
  (hostname reuse now settled; `0216` runnable today; `0222` carries the old-object decision).
- [[tasks/postgres-backup-routine]] — the "no backups are running" correction, and 🔴 **the `age`-key
  question RE-OPENED**, replacing the entry that had recorded it closed.
- [[tasks/profile-match-end-crediting]], [[tasks/profile-vps-provisioning]],
  [[tasks/profile-backend-db-api]], [[tasks/profile-onbox-stack-gate]],
  [[tasks/profile-game-server-deploy-env]], [[tasks/player-profile-store-investigation]],
  [[tasks/citizenship-xp-progress-ui]], [[tasks/yandex-payments-secret-forwarding]],
  [[tasks/yandex-payments-implementation]] — same re-framing, in each page's own register.
- [[tasks/citizenship-name-change]] — rewritten to the repo-evidence position: **whether `0067`'s
  profile-server half ever deployed is NOT determinable from the repository** (a profile deploy leaves
  no artifact in git), and `migrate.ts` is idempotent so `0217` runs migrations regardless.
- `index.md` — 5 entries re-corrected ([[systems/project-brief]], [[systems/player-profile-store]],
  [[decisions/sprint-4]], [[tasks/profile-match-end-crediting]], [[tasks/postgres-backup-routine]]).

Every withdrawn phrase is **quoted in place and marked withdrawn** — strike-not-delete, so a reader who
remembers the earlier wording can see what happened to it.

### Also recorded this pass

- 🔴 **The `api.` subdomain is architecturally required, not incidental** (owner, 2026-09-04): Yandex
  Games permits only ONE main domain for an iframe game, so everything routes through subdomains of it.
  **Reuse the existing hostname** — ruled, not a convenience choice. ⚠️ Standing caution recorded
  alongside it: **a DNS record resolving proves nothing about a server running.**
- 🔴 **The `age`-key question is RE-OPENED.** With the bucket reused, pre-existing encrypted objects are
  still in it and are unreadable without the old private identity. **Purge, or keep pending a search?**
  — a live owner decision tracked in `0222`.
- 📌 **`0222` renamed** to `0222-profile-cleanup-obsolete-secrets-and-old-bucket-objects` and
  **rescoped from decommissioning to cleanup** — nothing is being decommissioned.
- ⚠️ **`0217` may carry an unapplied migration `004`** — `migrate.ts` is idempotent, so running it is
  the cheap mitigation; do not investigate first.
- ⚠️ **Trap 3 gets MORE likely under the reframe**, recorded on [[tasks/profile-onbox-stack-gate]]:
  rotating `POSTGRES_PASSWORD` against a **surviving data volume** breaks auth, and rebuilding onto an
  existing box is exactly where a volume may outlive the password.

### Guards deliberately KEPT from the earlier pass

- ⛔ **The backend WAS built** — code, image, scripts and runbook all exist and are sound.
- ⛔ **`0195`'s code fix stands**; only its production narrative was ever wrong.
- ⚠️ **Match-end XP crediting has almost certainly never worked in production — INFERENCE, not
  measurement.** Still carried with that qualifier on every page.

### ⚠️ Flagged — not fixed, deliberately

- **[[decisions/sprint-4]] and `index.md` still do NOT carry the `0213`–`0222` rows or a re-count.**
  Unchanged from the earlier pass: that is ingest work, and no ingest was authorized here either.
- **No ingest and no sync was run**, by instruction. `.wiki-watermark` untouched.
- **The 2026-09-04 "targeted correction" log entry above was NOT edited** — append-only, per this
  vault's convention for superseded entries. A reader landing on it directly sees the old framing
  until they reach this entry.

---

## 2026-09-07 — ingest (sync)

- **Sync window:** `71246eb` → HEAD (`c910452`) — 12 commits, of which three are today's `Sprint push`
  commits (`35afc64`, `702a8ea`, `c910452`).
- **Changed source files detected under `ai-agents/` (excluding the vault):** 66 committed
  (`--diff-filter=AMR`), of which **33** were ingest-worthy after the Step-3 filter. **6 further files
  are UNCOMMITTED in the working tree** and were read from disk — see the caveat below.
- **Commit → task mapping, verified this run:** `35afc64` = `0224` (`PerformanceMonitor.ts`),
  `702a8ea` = `0225` (`Main.ts`), `c910452` = `0227` (`ClientGameRunner.ts` + `Main.ts`).
  ⚠️ None of the three commit messages names its task; `0224`'s brief records this explicitly.

### Ingested — created

- `ai-agents/tasks/done/0224-gameanalytics-per-user-event-limit-exceeded/brief.md` → created
  [[wiki/tasks/gameanalytics-per-user-event-limit]]
- `ai-agents/tasks/done/0225-orphaned-performance-monitors-on-lobby-rejoin/brief.md` → created
  [[wiki/tasks/orphaned-performance-monitors-lobby-rejoin]]
- `ai-agents/tasks/done/0227-crashed-game-leaves-performancemonitor-running/brief.md` → created
  [[wiki/tasks/crashed-game-teardown-seam]]
- Synthesized across `0225`/`0227`/`0228`/`0229`/`0231`/`0232`/`0233` and the two source files →
  created [[wiki/systems/client-game-teardown]], the shared teardown map. It exists so the five open
  members of the family have a home without premature task pages (Step 3 skips backlog briefs), and
  so the **bounded vs accumulating** distinction is recorded once rather than re-derived per page.

### Ingested — updated

- `ai-agents/sprints/plan-sprint-4.md` (incl. uncommitted edits) → [[wiki/decisions/sprint-4]] — the
  active-sprint ruling, the three closes, the four row changes, the `0230` move-off, and the
  2026-09-07 profile ruling
- `ai-agents/sprints/backlog.md` (incl. uncommitted edits) → [[wiki/decisions/sprint-backlog]] —
  `0230` arriving as deferred/cause-unknown, `0226`/`0228`/`0229`, `0223`'s Q1 ruling, `0227`
  leaving, and the `0008`/`0010`/`0011` status reconciliation
- `ai-agents/knowledge-base/decisions/adr-108-owner-set-active-sprint-pointer.md` →
  [[wiki/decisions/adr-108-active-sprint-pointer]] — the 2026-09-07 recurrence and the
  verified-not-implemented pointer
- `ai-agents/knowledge-base/analytics-event-reference.md` + `0224`'s brief →
  [[wiki/systems/analytics]] — new *500-events-per-active-user-per-day* section, the 300 s cadence,
  and the `DEPLOY_ENV` fail-open risk
- `ai-agents/tasks/backlog/0208-.../brief.md` + the event reference →
  [[wiki/tasks/measure-clientless-leader-and-solo-awards]] — 🔧 **a stale claim fixed**: the page read
  *"Nothing built yet"* and `Status: backlog`; it is built, committed (`6b30e22`), deployed
  (`0.0.141`) and `🚧 Blocked` on reading the number. Added the reachable-id arithmetic (21 of 28; 5
  of 6) and the two different denominators
- `ai-agents/knowledge-base/conventions/task-attribute-cross-reference-sweep.md` + `README.md` +
  `task-status-vocabulary.md` → [[wiki/systems/agent-conventions]] — convention 9; counts 8 → 9
- `ai-agents/tasks/backlog/0214`, `0216`, `0064`, `0065`, `0187`, `0013`, `0182`, plus
  `ai-agents/knowledge-base/PROJECT.md` and `architecture.md` →
  [[wiki/systems/player-profile-store]], [[wiki/systems/project-brief]],
  [[wiki/systems/architecture-overview]] — the **third** owner position on the profile box
  (2026-09-07), and the deliberately-blank `PROFILE_INTERNAL_TOKEN` plus its mirror risk
- Back-links added: [[wiki/systems/networking]], [[wiki/features/reconnection]],
  [[wiki/systems/game-loop]], [[wiki/tasks/mobile-quick-wins]]
- `index.md` — 4 new entries, 4 existing entries extended

### Skipped (per Step 3), with reason

- All `ai-agents/tasks/backlog/*/brief.md` — **not done yet, a page would be premature.** `0226`,
  `0228`–`0233` and `0219`–`0223` are recorded on the two board pages and on
  [[wiki/systems/client-game-teardown]] instead.
- All in-folder `plan.md` / `worklog.md` / `review.md` — working artifacts, not sources.
- `ai-agents/sprints/plan-index.md`, `plan-sprint-5.md`, `plan-sprint-6.md` — their only change is
  the "not the active sprint" banner, which is [[wiki/decisions/adr-108-active-sprint-pointer]]'s
  content and is recorded there rather than duplicated onto three board pages.
- `ai-agents/knowledge-base/reports/2026-09-04-profile-backend-clean-slate-survey.md` — already
  ingested by the 2026-09-04 pass; re-read this run as grounding, no new claim in it.

### ⚠️ Coverage caveat — stated plainly, not implied away

**This sync is watermark/commit-driven, and six files were UNCOMMITTED at the time it ran:**
`ai-agents/sprints/backlog.md`, `ai-agents/sprints/plan-sprint-4.md`, and the briefs of `0008`,
`0010`, `0230` and `0232`. **They were read from the working tree, so their content IS covered** —
but the watermark written below points at `c910452`, which does **not** contain them. ⇒ **the next
sync will see them as new.** That is the safe direction (re-ingest, not miss), and it is recorded so
nobody reads the watermark as proof of what was ingested.

### Flagged for human review — NOT fixed

- **[[wiki/decisions/sprint-4]] carries no re-count of the board.** Previous entries counted rows
  directly from `plan-sprint-4.md`; that file is now 305 KB of very long table rows and a reliable
  count was not attempted this run. **The last recorded count (64 rows, 2026-09-04) is stale** and is
  left visibly dated rather than replaced by a guess.
- **`0227`'s source brief contradicts itself.** Its *Open questions* tail still reads *"the status
  stays `🔲 Backlog` and this folder stays in `ai-agents/tasks/backlog/`"* while its `## Status` reads
  `✅ Done` and the folder is in `done/`. Noted on the wiki page; **the source was not edited** — the
  wiki writes only inside the vault.
- **`0224`'s two unexplained dashboard discrepancies stay open** — the per-category figures not
  summing to the daily totals, and the 581.97-vs-378.86 mean. Recorded on the page as unexplained,
  **not refuted**.

### 📌 Addendum, same run — a TENTH convention landed mid-ingest

`ai-agents/knowledge-base/conventions/file-line-citations.md` appeared **untracked in the working
tree after this run's grounding read** (along with further producer edits to `0011`, `0228`, `0231`,
`0232`, `0233` and `conventions/README.md`). It was ingested into
[[wiki/systems/agent-conventions]] as convention **10**, and the count corrected 9 → 10 there and in
`index.md`. ⚠️ **Both places say plainly that the tenth is uncommitted**, so a reader checking
`git log` at `c910452` and finding nine is not looking at a contradiction.

⚠️ **This is direct evidence for the coverage caveat above:** the working tree moved *while the sync
ran*. Anything a producer wrote after this entry is **not** covered, and the watermark does not
distinguish the two cases.

## 2026-09-08 — sync

**Watermark `c910452` → `5913ac2`.** ✅ **The previous run's coverage caveat is DISCHARGED, not inherited.**

### 📌 Committed vs working tree — stated plainly, because the last two runs could not

⚠️ **The spawning session briefed this run for 33 UNCOMMITTED files and a HEAD of `c910452`. Both had
moved by the time it ran.** `HEAD` is **`5913ac2`** ("Sprint push") and `git status ai-agents/` is
**clean**. The 33 files were committed in that one commit — **every source this run read came from
COMMITTED history; nothing was taken from the working tree.** ✅ **The previous run's warning that
"the next sync will see them as new" was correct, and this is that sync.**

`c910452..5913ac2` touches 33 files under `ai-agents/`, of which **20 are the previous sync's own
vault output** (committed alongside its sources). **The real source delta is 13 files.**

### Ingested — updated

- `ai-agents/knowledge-base/conventions/file-line-citations.md` (**re-read FRESH, not assumed
  covered**) + `conventions/README.md` → [[wiki/systems/agent-conventions]] — 🔴 **convention 10 had
  grown since the previous ingest: FOUR failure modes, not three, and SIX rules, not three.** The new
  failure mode is **wrong-from-birth-then-preserved-perfectly** (`0228`'s `Main.ts:702`, never an
  `await`, faithfully re-derived to `:711`, still wrong, corrected to `:712`); the new rules are
  **re-anchor on the code not the old number**, **check a citation by CONTENT match**, and
  **re-verify on read even against a declared frame**. The *"uncommitted in the working tree"* caveat
  is **spent and removed** — it is committed in `5913ac2`. Also added the "no automated check"
  enforcement note and the *needs-a-sentence-with-content* limit.
- `0231`'s brief → [[wiki/systems/client-game-teardown]] — the **title reframe** (*never runs on a
  normal leave* → *never runs on ANY path*), the `0231`/`0232` entanglement left deliberately open,
  and the one clause of the brief that went false (*"the one path where `stop()` does run"*).
- `0232`'s brief → [[wiki/systems/client-game-teardown]] — 🆕 **the `onGameEnd` seam is
  GENERATION-GUARDED** (`if (joinGeneration !== this.monitorGeneration) return;`) and that is a
  **trap for `0232`'s acceptance test**; plus what the seam is *not* (monitor only, `gameStop`
  deliberately untouched).
- `0228`'s brief → [[wiki/systems/client-game-teardown]] — the semantic-pass lesson replacing the old
  "+26 offset" note: the offset is **not a single constant** (`Main.ts` +8/+9/+12/+26,
  `ClientGameRunner.ts` +5/+23/+24/+25/+26/+29), and `0227`'s `joinGeneration` mint now sits inside
  `0228`'s window and must not be reordered by its fix.
- `ai-agents/sprints/plan-sprint-4.md` → [[wiki/decisions/sprint-4]] — 📌 **the board re-count the
  previous run flagged as MISSING is now done**: **82 rows — 53 Done (31 agent-closed) · 17 Backlog ·
  7 Blocked · 1 In progress · 3 Cancelled · 1 Moved pointer; 25 OPEN.** The stale 2026-09-04 figure
  (64 rows) is **struck, not deleted**, and its *"those rows are not yet reflected in this page's
  counts"* caveat is discharged.
- `ai-agents/sprints/backlog.md` → [[wiki/decisions/sprint-backlog]] — **48 rows, 37 open**; the
  `0008`/`0010`/`0011` reconciliation confirmed against the three briefs and its *copied-from-board,
  NOT-verified-against-the-world* provenance reinforced; `0230`'s **superseded position ruling**
  (kept, not a mistake) and the **spent, non-precedential ADR-035 lift**.
- `0227`'s brief → [[wiki/tasks/crashed-game-teardown-seam]] — ✅ **the self-contradiction the
  previous run flagged and could not fix is now CORRECTED BY THE PRODUCER in two places**, superseded
  rather than deleted. The wiki's flag is closed out.
- `index.md` — 4 entries extended (agent-conventions, client-game-teardown, sprint-4, and the
  teardown-family framing).

### ✅ Counts VERIFIED INDEPENDENTLY, not relayed

Both board counts were **counted from the source files by this run**, not accepted from the spawning
session. **Both match the producer's dated 2026-09-07 figures exactly — zero drift on either board.**

### Skipped, with reason

- All `ai-agents/tasks/backlog/*/brief.md` — **not done, a task page would be premature** (Step 3).
  `0228`, `0230`–`0233` are recorded on the board pages and
  [[wiki/systems/client-game-teardown]] instead.
- `0008`/`0010`/`0011` briefs — status-only change, already carried by
  [[wiki/decisions/sprint-backlog]]; **no task pages exist or should**.
- In-folder `plan.md` / `worklog.md` / `review.md` — working artifacts, not sources.

### 🔴 Framing preserved deliberately — the point of this run

- **`0231`'s reframe acquired NO new evidence.** Recorded on the page and in `index.md` in those
  words: still **reasoned from code, never observed**; nothing measured, no browser watched, no
  interval or worker counted; **step 1 is still to measure it and a refutation is still a valid
  complete outcome.** ⛔ A bigger-sounding defect must not read as better-evidenced.
- **`0008`/`0010`/`0011` are `🚧 Blocked` by RECONCILIATION FROM THE BOARD, not by verification.**
- **`0230` is DEFERRED, CAUSE UNKNOWN** — never resolved, never explained.
- **`0224` and `0227` both closed with acceptance criteria UNMET**, and both pages already say so
  **above** what shipped. Verified this run; unchanged.
- ⛔ **NOTHING from this work is deployed.** The owner deploys at the next weekend slot.

### Flagged for human review — NOT fixed

- **[[wiki/tasks/crashed-game-teardown-seam]] cites sites B and C against `35afc64`** (`:289-306`,
  `:215`) while its own banner frames the page at `c910452`. The frames are declared, so it does not
  violate convention 10 — but **two frames on one page is exactly what that convention exists to
  prevent.** Not re-derived here: it is a lint concern, and the numbers were **not guessed**.

## 2026-09-08 — lint

**Scope: the whole vault — 177 pages under `wiki/`, plus `index.md`, `schema.md`, `log.md`.** Run
immediately after the same day's sync.

### Checked and CLEAN — no action needed

| Check | Result |
|---|---|
| **Wiki-link resolution** | ✅ **0 broken links** across all 177 pages. *(15 apparent hits are template placeholders in `schema.md` / `log.md` — `[[systems/...]]`, `[[features/attack]]` — which are the conventions' own examples, not references. Correctly left alone.)* |
| **Orphan pages** | ✅ **0** — every page has at least one inbound link from another page |
| **Index coverage** | ✅ **0 pages missing from `index.md`** |
| **Template drift** | ✅ **0 pages** — every page in `features/`, `systems/`, `decisions/`, `tasks/` carries its type's required **bold inline** metadata and all required `##` sections |
| **ADR numbering** | ✅ `adr-101`–`adr-110`, **no duplicates**, and a **1:1 match** with `ai-agents/knowledge-base/decisions/`. Abbreviated vault slugs left alone per the 2026-08-23 owner ruling |
| **Secret scan** | ✅ **clean** — no DSNs, connection strings, keys, tokens, JWTs or private/RFC-1918 IPs. Public hostnames left in place per the CLOSED ruling of 2026-08-29 |

### Checked against today's rulings — all three CONSISTENT

- ✅ **Sprint 4 is the active sprint.** Recorded verbatim (*"The active sprint is the Sprint 4!"*) in
  both [[wiki/decisions/sprint-4]] and [[wiki/decisions/adr-108-active-sprint-pointer]]. **No page
  claims any other board is active.**
- ✅ **The profile box EXISTS; its setup and keys are being redone from scratch.** Every *"the profile
  host is live"* claim is struck-and-corrected, and every *"THERE IS NO PROFILE HOST"* overcorrection
  is marked **withdrawn** — across [[wiki/systems/project-brief]],
  [[wiki/systems/player-profile-store]], [[wiki/tasks/profile-vps-provisioning]],
  [[wiki/tasks/profile-match-end-crediting]] and [[wiki/tasks/citizenship-xp-progress-ui]]. The
  `age`-key question reads as **RE-OPENED**. **Correct posture, no edit made.**
- ✅ **`0230` is DEFERRED, CAUSE UNKNOWN.** No page anywhere describes it as resolved, explained,
  fixed, done or cancelled. The *"the banner is gone is not evidence"* guard is carried on all three
  pages that mention it.
- ✅ **`0224` and `0227` both state their UNMET acceptance criteria ABOVE what shipped** — verified by
  reading both pages' opening blocks. **Unchanged; already correct.**

### Fixed — safe and unambiguous

1. **Two commit frames on one page** — [[wiki/tasks/crashed-game-teardown-seam]]'s site table cited
   sites B and C against `35afc64` while the page's own banner frames it at `c910452`. **Both frames
   are now named explicitly, with the `c910452` numbers re-derived BY READING BOTH COMMITS and
   matching content — never by shifting.** ⚠️ **The old site-B range was also off by one** (`:289-306`;
   `:306` is the *next* statement, the `catch` closes at `:305`) — corrected, and the post-fix range
   verified as `:313-329`. Site C `:215` → `:222-232`. 📌 Added the non-obvious consequence found while
   verifying: **`0227` did NOT change the worker-init `catch`** — it is byte-identical and still
   bare-`return`s; the monitor is stopped **upstream at the call site**, so *"`0227` covers it"* must
   not be read as *"the catch was fixed."*
2. **Two spent "uncommitted in the working tree" warnings** — [[wiki/systems/agent-conventions]]
   (twice) and [[wiki/decisions/sprint-backlog]]. Convention 10 and the `0008`/`0010`/`0011`
   reconciliation are **both committed in `5913ac2`**. Replaced with the committed fact rather than
   deleted, so a reader who remembers the warning sees why it went.
3. **Two one-way links closed** — [[wiki/systems/agent-conventions]] now links back to
   [[wiki/systems/client-game-teardown]] and [[wiki/tasks/crashed-game-teardown-seam]]. ✅ **The link
   graph is now fully bidirectional: 0 broken, 0 one-way, 0 orphans.**

### Found and NOT fixed — needs judgement, deliberately left

- **The vault's dated-annotation layering is getting hard to read.** Several high-traffic entries —
  `index.md`'s [[wiki/decisions/sprint-4]], [[wiki/systems/player-profile-store]] and
  [[wiki/tasks/measure-clientless-leader-and-solo-awards]] lines especially — are now long chains of
  struck-then-corrected-then-re-corrected claims, several hundred words each. **Every layer is
  individually accurate and the struck text is deliberately preserved**, so ⛔ **nothing here is a
  defect and nothing was rewritten.** ⚠️ **But the risk is real and rising: a reader who stops at the
  first bold claim can come away with a superseded position**, which is the exact failure the
  struck-don't-delete practice was adopted to prevent. **Consolidation would mean deciding what
  history may be dropped — an owner call, not a lint call.** Raised as **NEEDS-DECISION** below.
- **`0224`'s two unexplained dashboard discrepancies remain open** (per-category figures not summing
  to the daily totals; the 581.97-vs-378.86 mean). Recorded as **unexplained, not refuted** — carried
  forward unchanged from the previous lint. **Not a wiki defect.**

### Open owner questions — NONE NEW

The `schema.md` *Standing Owner Rulings* section was read first, as it requires. **The public-hostname
question is CLOSED (2026-08-29) and was not re-raised.** The one item below is new and is returned to
the spawning session, **not** put to the owner by this run.

**NEEDS-DECISION — annotation-layer consolidation**
- **Question:** Should the wiki consolidate its longest struck-and-superseded annotation chains, or
  keep appending?
- **Options:** **(a)** Keep appending — maximum auditability, worsening readability. **(b)** Consolidate
  the worst offenders into a current-state statement plus a short dated "superseded positions"
  footer, preserving every claim but reordering them. **(c)** Consolidate and drop superseded layers
  older than a set age.
- **Recommendation: (b).** It preserves every claim — the property the struck-don't-delete practice
  exists for — while putting the **current** state first, where a hurried reader actually looks.
  ⛔ **(c) is not recommended:** several of these corrections are load-bearing precisely *because* they
  record that the project once believed something false.
- **Context:** No claim is currently wrong; this is legibility, not accuracy. It is an owner call
  because it decides how much history the vault owes a future reader.

## 2026-09-08 — consolidation (owner-ruled option (b))

**Owner ruled the previous lint's NEEDS-DECISION, given live 2026-09-08: option (b)** — consolidate the
worst annotation chains into a **current-state statement plus a dated "superseded positions" footer**.
⛔ **Option (c) — dropping superseded layers by age — was EXPLICITLY REJECTED**, on the reasoning that
several corrections are load-bearing precisely because they record that the project once believed
something false. **NOTHING WAS DROPPED in this pass.**

**Scope, as ruled: the three `index.md` entries named in the lint, plus page bodies judged worst — not
a vault-wide sweep.** Page bodies were chosen by **measuring** annotation density (strike-throughs and
supersession markers per KB), not by impression.

### Consolidated

| Target | Before | After |
|---|---|---|
| `index.md` → [[wiki/decisions/sprint-4]] | **6,679 chars, one line** | current state (board counts, what shipped, what is still open) + a **7-item dated superseded footer** |
| `index.md` → [[wiki/systems/player-profile-store]] | 2,391 chars | current state + footer keeping **both** profile errors visible |
| `index.md` → [[wiki/tasks/measure-clientless-leader-and-solo-awards]] | 1,877 chars | current state + a **5-item dated superseded footer** |
| [[wiki/decisions/clientless-leader-win-policy]] *(body — densest page, 41 markers in 22 KB)* | a 4-step belief chain buried **inside** the top banner | banner states the current position; the chain and **7 in-body struck claims** now sit in a new `## Superseded positions` section before `## Related` |

**No superseded claim was deleted anywhere.** Detail compressed out of `index.md` lines was verified
present on the target page **before** compression — including every task ID the old `sprint-4` line
named.

### ⚠️ TWO ACCURACY CORRECTIONS MADE DURING LEGIBILITY WORK — flagged, not hidden

The brief for this pass said to flag rather than act if a page's **assertions** needed changing. Two
`index.md` entries were **stale against their own pages**, and consolidating them without correcting
would have carried a known-false summary forward:

1. **[[wiki/systems/player-profile-store]]'s index entry stopped at 2026-09-04** and did not carry the
   **third owner position of 2026-09-07** (*"I have the VPS, but I need to re-du the setup of it from
   the scratch, probably all the keys"*). The **page** already carried it correctly. The index line now
   matches the page.
2. **[[wiki/tasks/measure-clientless-leader-and-solo-awards]]'s index entry did not say `0208` is
   DEPLOYED.** The page was corrected 2026-09-07 (built, committed `6b30e22`, deployed in `0.0.141`,
   emitting); the index line still read as if unscheduled. 🚨 **`0208` is one of the few Sprint 4 items
   that IS deployed** — the index now says so explicitly, so it is not swept into the sprint-wide
   *"nothing is deployed"*.

**In both cases the page was already right and the catalog line was behind it.** No page's assertions
were changed.

### ✅ Guarded items re-verified after the reorder

All seven checked by grep and by reading: **profile box exists (twice-confirmed) with setup/keys being
redone, and BOTH errors — *"the host is live"* and the *"THERE IS NO PROFILE HOST"* overcorrection —
still visible**; **`0231`'s reframe acquired NO new evidence** (*reasoned from code*, *not observed*,
*not a measurement*); **`0008`/`0010`/`0011` blocked by RECONCILIATION, not verification**; **`0230`
deferred, cause unknown**, with the *"the banner is gone is not evidence"* guard intact; **`0224` and
`0227` state their UNMET criteria above what shipped** (banner line 7 vs `## Key Changes` at 21 / 35);
**nothing deployed, next weekend slot**; **`0224`'s two dashboard discrepancies unexplained, NOT
refuted**.

### ✅ Structural checks re-run — unchanged

**177 pages · 0 broken links · 0 one-way links · 0 orphans · 0 pages missing from `index.md` ·
0 template drift · secret scan clean.**

### 🔎 Found while verifying — NOT fixed, needs an ingest

**Task `0212` (`0212-investigate-tutorial-abandonment-by-platform-segment`) has NO vault coverage at
all.** It is a real brief, `🔲 Backlog`, unscheduled, filed on the Backlog board — and it appears
**nowhere** in the vault, including on [[wiki/decisions/sprint-backlog]], which covers that board.
⛔ **Not fixed here: adding it is a new assertion, which this legibility pass was explicitly told not
to make.** It is an **ingest** item. ⚠️ Surfaced by accident, so **there may be other uncovered backlog
briefs — this pass did not audit for them.**

## 2026-09-08 — coverage audit + gap ingest (owner-ruled option (b))

**Owner ruled option (b) live 2026-09-08:** audit both boards for vault coverage, then ingest the gaps
in one pass.

### Method, and what it would NOT catch — stated plainly

**Method.** Enumerated **all 232 task folders** under `ai-agents/tasks/{backlog,done,cancelled}/`
(a **superset** of the two boards' 130 rows — chosen because board rows cite *other* tasks' IDs in
their notes, so row-to-ID attribution is unreliable). For each ID: (1) does a `wiki/tasks/` page name
that folder in its `**Source**:` field; (2) does the ID appear anywhere in the vault in a line of
>150 chars (a proxy for substantive treatment rather than a bare list mention).

⚠️ **THE METHOD MATCHES ID STRINGS, AND THAT IS ITS MAIN LIMIT.** It **cannot** see a task whose
*subject* is covered but whose *ID* is never cited — and **that turned out to be the dominant case.**
Of 43 raw "uncovered" hits, **39 were false positives of exactly this kind.** ⚠️ It also cannot judge
whether existing coverage is *correct* or *current* — only that it exists. ⚠️ And `0212`, the task
that prompted this audit, was itself found through a false positive in an earlier check, not by
design.

### Audit result — raw 43, true gap 4

| Class | Count | Verdict |
|---|---|---|
| Own `wiki/tasks/` page | 107 | ✅ covered |
| Substantive treatment on a board/system page | 82 | ✅ covered |
| **Legacy Sprint 1–3 done tasks (`0075`–`0115`)** | 31 | ✅ **FALSE POSITIVE — covered by SUBJECT** ([[wiki/systems/analytics]], [[wiki/features/tutorial]], [[wiki/features/reconnection]], [[wiki/features/feedback-button]], [[wiki/systems/server-performance]], [[wiki/systems/telemetry]]) without citing the legacy ID |
| **Backlog-board briefs described without ID** (`0034`–`0045`) | 8 | ✅ **FALSE POSITIVE** — all present by subject on [[wiki/decisions/sprint-backlog]] (monitoring, worker init, anti-SAM, FuseTag, GutterAds, infinite-gold, registry hygiene) |
| **Superseded profile umbrella briefs** `0172`, `0178` | 2 | ✅ **covered by DECOMPOSITION** — their work is the 14 `profile-*` T4a–T4i pages |
| `0027` (new maps / community demand) | 1 | ⚠️ **uncovered — but Sprint 5, OUT OF SCOPE** |
| 🔴 **GENUINELY UNCOVERED, IN SCOPE** | **4** | `0212`, `0219`, `0220`, `0221` |

**4 is below the "more than a dozen" stop threshold, so the ingest proceeded.**

### Ingested

- **`0212`** → 🆕 **[[wiki/tasks/tutorial-abandonment-platform-segmentation]]** (new page). Written to
  read **`🔲 Backlog`, unscheduled, NOT STARTED**: the owner authorised *filing*, which is not
  scheduling, and the `Medium–High` rank is **the producer's, not an owner ruling**. Carries all six
  code-read corrections and every caveat, unresolved: the **structural inflation** of the denominator,
  the **unverified** `TooltipShown` roll-up, the **stale-looking** experiment-gating claim that decides
  the denominator, the **fused** `Tutorial:Completed`, the coarse `mobile` proxy, the **lower-bound**
  reading of 9.8 %, the **"Demo mode" banner that never cleared** (figures **owner-confirmed, not
  unconditionally verified**), and that a **mobile fix may be out of scope** under the DAU>1,500 park.
- **`0219` / `0220` / `0221`** → [[wiki/systems/player-profile-store]], a new *scoped-not-started*
  subsection — **consistent with how their epic siblings `0213`, `0215`, `0218`, `0222` are already
  treated there** (that epic has no per-task pages, by existing practice). Records G1's log-rotation
  gap as **the same mechanism that already filled the game production disk**, the
  **backup-invisible-while-prune-deletes** compound failure, that 🔴 **`0195`'s recorded scope was one
  variable and the real scope is four**, that ✅ **`POSTGRES_PASSWORD` is deliberately exempt and must
  stay so**, that ⛔ **`0220` does not arm `0064`'s guard**, and `0221`'s G7 restart divergence as a
  **recommendation, not a ruling**, with G8 explicitly **LOW and not to be inflated**.
- Back-links added: [[wiki/features/tutorial]], [[wiki/systems/analytics]],
  [[wiki/decisions/sprint-backlog]], [[wiki/tasks/tutorial-reduce-bots]]. `index.md` +1 entry.

### ✅ Structural checks re-run

**178 pages (+1) · 0 broken links · 0 one-way · 0 orphans · 0 missing from `index.md` ·
0 template drift · secret scan clean.**

### Flagged for human review — NOT fixed

- 🔴 **`0035`, `0036` and `0045` have NO `## Sprint` heading at all, and appear on NEITHER board.**
  They are board-invisible briefs. Their *subjects* are covered on [[wiki/decisions/sprint-backlog]],
  so the vault is not wrong — but **the boards cannot render them and a status run cannot see them.**
  ⛔ **Not fixed: editing a brief is the producer's job, not the wiki's.** (Precedent: `0024` had the
  same defect and was corrected by the producer.)
- ⚠️ **116 briefs declare `Sprint 4` while the board carries 82 rows.** The gap is board-invisible
  briefs plus decomposed/superseded umbrella tasks. **Not investigated here** — flagged as a possible
  producer reconciliation, not asserted as drift.
- ⚠️ **`0027` (Sprint 5) has no vault coverage.** Out of the audited scope; recorded so it is not
  re-discovered as new.

## 2026-09-08 — sync

**Watermark `5913ac2` → HEAD `f7d28eb`.** ✅ **THE FIRST CLEAN WINDOW OF THE DAY.** The two earlier
syncs each ran against an uncommitted tree and each warned that the next run would re-see their
sources. **This is that run, and the warning did NOT materialise into rework:** the window is a
**single commit** (`f7d28eb` "Sprint push"), `git status` is **clean**, and `5913ac2..f7d28eb` under
`ai-agents/` contains **13 files, none of which is prior vault output** — the previous run's own 20
output files were committed in `5913ac2`, i.e. *before* this window opens. **Nothing was
double-recorded because there was nothing overlapping to double-record.**

### Filtered: 13 changed → 4 ingest-worthy

**Ingested (4):** `knowledge-base/conventions/task-status-vocabulary.md`,
`knowledge-base/decisions/adr-108-owner-set-active-sprint-pointer.md`, `sprints/plan-sprint-5.md`,
`sprints/sprint-backlog.md`.

**Skipped (9), all the same reason:** every `tasks/backlog/*/brief.md` — `0001`, `0012`, `0015`,
`0016`, `0035`, `0036`, `0045`, `0047`, `0234`. **Not done, so a task page would be premature**
(Step 3). Their substance is recorded on the board and decision pages instead. ⚠️ **`0234` is NEW and
gets no page of its own** — it is a backlog brief; it is summarised on [[wiki/decisions/sprint-backlog]].

### Ingested — updated (6 pages, 0 created)

- `conventions/task-status-vocabulary.md` → [[wiki/systems/agent-conventions]] — 🔴 **TWO board-level
  status exceptions ratified, then WIDENED the same day.** `⬜ No sprint` and `⏸ Parked` were ratified
  for `sprint-backlog.md` **alone**, then widened to `backlog.md` as well. 🚨 **Recorded exactly as the
  source frames it — a DELIBERATE RE-SCOPING of a same-day ruling, not as what was always meant**, with
  the narrow wording struck-not-deleted. Carries the mandatory **unpark-condition** rule (a park with no
  named condition is indistinguishable from an abandoned task), the four *did-not-change* limits, and
  the "21 rows at the moment of the ruling, 23 now" provenance.
- Same source → [[wiki/systems/agent-conventions]] **Gotchas** — the standing note calling `⬜` /
  `⏸ Parked` / `No sprint` *"historical drift, not a licence to invent new ones"* is **PARTLY
  SUPERSEDED and struck**. ⚠️ **Narrowly:** `⚠️ Urgent` and a bare `⬜` are still drift, ratification
  covers two named boards only, and it is still no licence to invent values inline.
- `decisions/adr-108-...md` → [[wiki/decisions/adr-108-active-sprint-pointer]] — the **2026-09-08
  in-place amendment**: HOLD on local patching, ship `0001`. Recorded as **updated in place, NOT
  superseded and NOT replaced**, widened from the pointer to local patching of `fkit-status` generally,
  with the source's own ⚠️ that one reading of the decision-record rules would call the widening a new
  ADR. 🚨 **The FALSE `/fkit-heal` claim is corrected on the page and in `index.md`** — heal returns
  zero verdict lines for any `.claude/` path; the real cost is gitignored-and-silently-overwritten.
  Adds the two-independent-blind-spots table and both premise corrections.
- `sprints/sprint-backlog.md` → [[wiki/decisions/sprint-backlog]] — the older board moved four ways:
  statuses ratified, `0026`/`0029` appended (**superseding** the 2026-08-14 reconciliation, which is
  **kept**), Task 7 briefed as `0234`, and the remaining rows left unbriefed **by explicit choice**.
- `sprints/plan-sprint-5.md` → [[wiki/decisions/sprint-5]] — its 2026-08-14 note is **superseded as to
  `0026`/`0029` and kept as the record of why they were parked**. ⛔ **Neither task was added to this
  plan**; Sprint 5's scope statement still excludes both.
- **Consequential correction, not in the diff:** [[wiki/decisions/adr-105-compact-maps-out-of-rotation]]
  claimed its exit fix was *"scoped as a Sprint 5 backlog task"* and its `Related` read *"where the
  map-regeneration fix is scheduled"*. 🔧 **Both corrected** — `0026` is **not on the Sprint 5 plan**,
  and until 2026-09-08 it was in **no sprint file's table at all**. ⛔ **Still unscheduled; a row is not
  a schedule.**
- `index.md` — **5 entries extended** (agent-conventions, adr-105, adr-108, sprint-backlog, sprint-5).

### ✅ Counts VERIFIED INDEPENDENTLY — not relayed, and one correction to the brief

All three boards were **counted from the source files by this run.**

| Board | Rows | Open | Verdict |
|---|---|---|---|
| `sprint-backlog.md` | **25** | **25** (23 `⬜ No sprint` + 2 `⏸ Parked`) | ✅ zero drift |
| `backlog.md` | **48** | **37** (34 `🔲 Backlog` + 3 `🚧 Blocked`) | ✅ zero drift |
| `plan-sprint-4.md` | **82** | **25** (17 Backlog + 7 Blocked + 1 In progress) | ✅ zero drift |

⚠️ **Correction to the spawning session's orientation: only `sprint-backlog.md` and `plan-sprint-5.md`
changed in this window.** `backlog.md` and `plan-sprint-4.md` are **not in the diff at all** (last
touched 2026-09-07). Their figures were **re-counted anyway and are unchanged** — but they are carried
forward, not observed to move.

### 🔴 Framing preserved deliberately

- ⛔ **NOTHING from today's code work is deployed.** The owner deploys at the next weekend slot.
- **`0224` and `0227` closed with acceptance criteria UNMET** — both pages state it above what shipped;
  re-verified, unchanged.
- **`0231`'s accumulation and `0232`'s freeze-vs-recover-vs-diverge remain "reasoned from code, never
  observed."** Not touched by this window, not upgraded.
- **`0230` is DEFERRED, CAUSE UNKNOWN** — never resolved.
- **`0008`/`0010`/`0011` are `🚧 Blocked` by RECONCILIATION FROM THE BOARD, not by verification.**
- 🚨 **The `/fkit-status` blind spot FOLLOWS THE ROWS.** Recorded in those terms on three pages and in
  `index.md`: **`0001` fixes reachability, not rendering.** After it ships, `backlog.md` carries values
  the dashboard does not render. ⛔ It must not read as a complete fix.
- **`0234` is an INVESTIGATION** — two lines of source material, six unmade build-shaping decisions, an
  effort estimate that is for the **whole implementation** and predates every open question. Its own
  *"do not write implementation briefs off this document"* is carried verbatim in substance.

### Targeted lint on the 6 touched pages

✅ **All wiki-links resolve.** ✅ **One one-way link found and CLOSED** —
[[wiki/decisions/sprint-backlog]] now cites [[wiki/tasks/leaderboard-player-count]] (the `0234`
not-a-duplicate verdict) and that page links back. ✅ **Secret scan clean.**

### ✅ A prior vault flag is CLOSED by this window

A previous run flagged `0035`, `0036` and `0045` as having **no `## Sprint` heading at all** and left
them unfixed, correctly, on the ground that **editing a brief is the producer's job, not the wiki's.**
The producer has now added the field to those three **plus `0012`, `0015`, `0016`, `0047`** — seven
briefs. ⚠️ **Values are DERIVED, not assigned**, each marked visibility-only in its own text; six read
*"Sprint backlog — no sprint home yet"* and only `0012` derives a real sprint. ⛔ **Nothing was
scheduled, re-ranked or moved.**

### Flagged for human review — NOT fixed

- 🚨 **Two rows on `sprint-backlog.md` are RESIDUE.** `Task 9 — Re-enable Flags` duplicates brief
  `0010` (whose title literally reads *"(Task 9)"*) and `Task 9a — Re-enable Territory Patterns`
  duplicates `0011` (*"(Task 9a)"*) — both live, briefed and `🚧 Blocked` on `backlog.md`. ⇒ **The true
  unique blind spot is 23 rows, not 25.** ⛔ **Carrying them across during `0001` would CREATE
  duplicates.** Already recorded in `0001`'s own brief and now on the vault board page; **flagged, not
  acted on — the wiki does not edit boards.**
- ⚠️ **`sprint-backlog.md`'s prose names FIVE remaining unbriefed rows; there are SEVEN.** Task 9 and
  Task 9a are omitted from that sentence. **Consistent with them being residue rather than live work**
  — so this is plausibly deliberate, not an error — but the prose does not say so, and a reader
  counting rows will not reconcile it. **A producer wording call, not a wiki fix.**

## 2026-09-10 — ingest (sync)

- Sync window: `f7d28eb` → HEAD (`589249c`). Three commits: `cd3d583` (a prior wiki sync's own vault
  output), `4c981e5`, `589249c`.
- **Changed files under `ai-agents/`: 42 — of which 9 are `wiki-vault/` (a prior run's OWN OUTPUT) and
  are excluded by the procedure's pathspec. Real source candidates: 33.**
- **Of those 33, 13 are ingest-worthy.** Skipped per Step 3: **14** `tasks/backlog/*/brief.md` (not
  done yet — a page would be premature) and **6** in-folder `plan.md` / `worklog.md` / `review.md`
  working artifacts. The `0215` backlog→done paths are one renamed pair, counted once.
- **Pages created: 4. Pages updated: 21** (index and log excluded from the update count).

**Ingested**

- `ai-agents/tasks/done/0215-profile-p1-stand-up-the-box/brief.md` (+ `plan.md`, `worklog.md` read as
  supporting evidence) → created [[wiki/tasks/profile-box-adopt-and-reprovision]]
- `ai-agents/tasks/done/0216-profile-p1-spike-ru-network-reachability/brief.md` (+ `worklog.md`) →
  created [[wiki/tasks/profile-le-certificate-renewal-proof]]
- `ai-agents/tasks/done/0236-client-kill-switch-for-citizenship-surfaces/brief.md` (+ `worklog.md`,
  `review.md`) → created [[wiki/tasks/citizenship-kill-switch-coverage]]
- `ai-agents/knowledge-base/reports/2026-09-10-codex-second-opinion-owner-confirmation.md` → created
  [[wiki/decisions/codex-second-opinion-mandatory]]
- `ai-agents/sprints/plan-sprint-4.md` → updated [[wiki/decisions/sprint-4]] (new 2026-09-08/10 block:
  ADOPT-not-wipe, the three closes, the `0238` launch gate, the owner-ruled `0218` → `0219` → `0217`
  work order, the bucket correction)
- `ai-agents/sprints/backlog.md` → updated [[wiki/decisions/sprint-backlog]] (`0235`, `0237` filed;
  `0238` promoted out; `0230` unchanged and still deferred)
- `ai-agents/knowledge-base/PROJECT.md` → updated [[wiki/systems/project-brief]]
- `ai-agents/knowledge-base/architecture.md` → updated [[wiki/systems/architecture-overview]]
- `ai-agents/knowledge-base/reports/2026-09-04-profile-backend-clean-slate-survey.md` → updated
  [[wiki/tasks/postgres-backup-routine]] and [[wiki/systems/player-profile-store]] (the 2026-09-08
  bucket correction, the reshaped `0222` question, the unrevoked old access key)
- `ai-agents/tasks/done/0182-profile-04i-server-bring-up-runbook/brief.md` → updated
  [[wiki/tasks/profile-server-bring-up-runbook]] (three confirmed drifts, including the **stale
  `:136-137` citation**)
- `ai-agents/tasks/done/0067-name-change-citizens-only/brief.md` → updated
  [[wiki/tasks/citizenship-name-change]] (**B8 answers it: migration `004` IS applied**)
- `ai-agents/tasks/done/0013-player-profile-store-impl/brief.md` → updated
  [[wiki/tasks/profile-backend-db-api]], [[wiki/tasks/player-profile-store-investigation]]
- `ai-agents/tasks/done/0195-forward-yandex-payments-secret-in-profile-deploy/brief.md` → updated
  [[wiki/tasks/yandex-payments-secret-forwarding]]

**Also updated (cross-links and corrections):** [[wiki/tasks/profile-vps-provisioning]],
[[wiki/systems/agent-conventions]], [[wiki/decisions/profile-storage-strategy]],
[[wiki/decisions/profile-deploy-hardening-review-loop]], [[wiki/decisions/adr-101-fail-soft-xp-crediting]],
[[wiki/tasks/hide-citizenship-card-flag]], [[wiki/tasks/citizen-verified-icon]],
[[wiki/tasks/citizenship-xp-progress-ui]], [[wiki/tasks/crashed-game-teardown-seam]],
[[wiki/tasks/orphaned-performance-monitors-lobby-rejoin]], [[wiki/systems/flashist-init]],
[[wiki/systems/analytics]], `index.md`.

**Skipped (per Step 3)**

- 14 backlog briefs: `0004`, `0213`, `0214`, `0215`(pre-move path), `0216`(pre-move path), `0217`,
  `0218`, `0219`, `0220`, `0221`, `0222`, `0235`, `0237`, `0238` — **not done; a page would be
  premature.** Their substance is recorded on the two board pages instead, where it belongs.
- 6 working artifacts (`plan.md` / `worklog.md` / `review.md`) — read as evidence for the three task
  pages, **not ingested as sources of their own**.
- 9 `wiki-vault/` files — this vault's own prior output, not a source.

**Lint (Step 6, scoped to touched pages)**

- 182 distinct wiki-links across the touched set — **all resolve.**
- Bidirectionality: **6 one-way links found and fixed**, plus 1 missing back-link from
  [[wiki/decisions/adr-101-fail-soft-xp-crediting]]. Recheck clean in both directions.
- Secret scan on the new pages: **no IPs, no bucket names, no endpoints, no keys, no connection
  strings.** Only public hostnames (`api.geoconflict.ru`, `reg.ru`, `docker.com`), which the schema's
  standing owner ruling of 2026-08-29 permits.

**⚠️ Flagged for human review, not acted on**

1. **Two index lines contradicted their own page bodies and were corrected in passing** —
   `profile-vps-provisioning` ("NO PROVISIONED HOST EXISTS") and `profile-server-bring-up-runbook`
   ("THE HOST IT BROUGHT UP NO LONGER STANDS"). Both pages had **already withdrawn** those claims as
   overstated; the index was never updated. **Recorded because it is a recurring class: an
   annotation gets superseded on the page and left standing in the catalog.**
2. 🚨 **`example.env.profile:92-93` is still wrong at `HEAD`** — it tells the operator
   `PROFILE_INTERNAL_TOKEN` is auto-generated if left blank, which now silently loses XP. **A live
   documentation defect in `src`-adjacent config, outside the vault. The wiki records it and cannot
   fix it.**
3. 🚨 **The `0182 brief:136-137` citation is stale and is copied into at least three other places** —
   `0215`'s brief, `0218`'s brief, and the project memory. The real text is at `:175`/`:207`. **Those
   are task files and memory, not vault pages; a producer/owner fix, not a wiki one.**
4. **`0230` remains DEFERRED, CAUSE UNKNOWN.** Nothing in this window explained, fixed or cancelled
   it. Recorded so no future run reads its quiet metric as a resolution.

## 2026-09-10 — correction (targeted, no sync)

**Why this is an APPENDED entry and not an edit to the entry above.** The coordinator identified
`log.md:2788` and `:2833` — both written by *today's* sync entry — as two of four vault copies of a
stale citation needing correction. 🔒 **`log.md` is APPEND-ONLY**, a hard constraint ruled by the
owner at `0002`'s plan gate (decision **D3**) and recorded in task `0052`'s brief: *"the sanctioned
shape is a new appended entry … never an edit to a past one."* **No owner ruling was named lifting it
for this correction, so the rule wins and the two lines above are LEFT AS WRITTEN.** They are not
misleading in any case: both **label** `:136-137` as defective rather than using it as a pointer, and
naming a bad citation is how you describe one. **This entry is the correction of record.**

**The defect.** `0182 brief.md:136-137` was the vault's reference for the `PROFILE_INTERNAL_TOKEN`
trap. 🚨 **It never pointed at that text at any commit where the citing sentence existed.** Per a
producer's git archaeology (2026-09-10), commit **`879b2f4`** (2026-09-04) wrote the citation **and,
in the same commit, inserted a correction banner above the target**, pushing the text down ~40 lines
— **it shipped already pointing elsewhere.** Mechanism named by the producer: **"self-invalidation
inside one commit"**, recorded in `ai-agents/knowledge-base/conventions/file-line-citations.md` as a
confirmed recurrence of **failure mode 4**.

🔴 **FRAME, DECLARED — the four target numbers below were content-matched against the UNCOMMITTED
WORKING TREE on 2026-09-10.** `ai-agents/tasks/done/0182-profile-04i-server-bring-up-runbook/brief.md`
shows as ` M` against `HEAD` = `589249c` because a producer edited it today. **These numbers are NOT
valid against `589249c` and will move again if that file is edited. Re-derive by content.**

| Target | Verified line | What is at it |
|---|---|---|
| Struck original sentence | `0182/brief.md:184` | `~~*"Optional — leave blank; the box auto-generates and persists it."*~~` (runs onto `:185`) |
| Same claim inside the code block | `0182/brief.md:216` | a `#` comment re-quoting it, under a `⚠️ SUPERSEDED 2026-09-04` header at `:215` |
| Correction banner | `0182/brief.md:181-207` | opens `> 🔴 **STOP — CORRECTION 2026-09-04…`, closes with the survey link at `:207` |
| Corrected value line | `0182/brief.md:220` | `PROFILE_INTERNAL_TOKEN=<generate-once-set-identically-on-both-sides>` |

**Corrected (2 pages + the index):** [[wiki/tasks/profile-server-bring-up-runbook]] (drift-1 block and
the TRAP block), [[wiki/tasks/profile-box-adopt-and-reprovision]] (the runbook-drift bullet and the
token-trap paragraph), `index.md:117`.

**Two claims of my own, withdrawn rather than quietly dropped:**

1. ⛔ **`0182 brief:175` / `:207` — WITHDRAWN.** Today's sync entry gave those as the real targets,
   inheriting them from `0215`'s worklog. **They do not match the content in the working tree.**
2. ⛔ **"Those two lines are a section header and a blank line" — HALF WRONG, corrected.**
   Content-checked: `0182 brief.md:136` is body prose (*"rate-limits certificate issuance, so do not
   run the deploy against a mispointed record."*) and `:137` **is** blank. **Neither is a section
   header.** Also inherited from `0215`'s worklog.

**Second correction, unrelated to the citation — the "nothing logs above `debug`" claim is REFUTED.**
🔴 **Three vault pages carried it; all three fixed.** A 401 is a non-5xx, non-429 status, so
`postWithRetry` gives up immediately and **logs at WARN** — `src/server/ProfileApiClient.ts:265-267`
(`profile <path> returned <status>; not retrying`) — and the caller warns **again** at `:147-149`
(`credit batch failed after retries; N award(s) dropped (idempotent — a later retry is safe)`).
⇒ **two WARN lines per failed batch.** 🔒 Frame: `src/server/ProfileApiClient.ts` is **clean at
`HEAD` = `589249c`**; verified by reading the file this turn, not taken on report.
✅ **THE XP-LOSS HALF STANDS IN FULL AND WAS NOT WEAKENED ANYWHERE** — the awards are **dropped and
never queued**. Only the *invisible-in-logs* half was wrong. Pages corrected:
[[wiki/tasks/profile-server-bring-up-runbook]], [[wiki/tasks/profile-box-adopt-and-reprovision]], and
[[wiki/decisions/config-parity-failure-class]] — **the third was NOT on the coordinator's list and was
found by scanning the vault for the claim.**

**Outside the write surface — reported, NOT touched:** the same refuted claim sits in
`0182/brief.md:192` and `:219` (⚠️ the coordinator said "around `:182`"; the verified lines are `:192`
and `:219`), and per the coordinator also in the owner's `MEMORY.md`. **Neither is the vault's to
edit.**

**Link check re-run on the touched pages: all links resolve, bidirectionality unchanged.** No sync was
run; **the watermark is deliberately UNCHANGED at `589249c`** — this entry corrects vault text, it
ingests nothing.

## 2026-09-10 — correction (second pass): the vault stops citing `0182` by line

**The numbers moved a THIRD time.** The set recorded in the entry above (`:184` / `:216` /
`:181-207` / `:220`) was correct when written and stale within hours — a producer's later edits
widened the correction banner and pushed every anchor down. `0182/brief.md` moved **four times on
2026-09-10 while uncommitted**, and **two successive line-number sets, both correctly derived by
careful agents, went stale before the vault could write them.**

🔴 **DECISION — the vault now cites `0182` (and files like it) BY CONTENT, not by line.** Recorded as
a standing rule in `schema.md` § *Citing source files*, so it does not drift back.

**Why this is permitted, checked rather than assumed.** `schema.md`'s two *"every claim cites
`file:line`"* requirements both sit inside the **Glossary Page** section and one is explicitly under
*"Rules binding on this page type"* — they govern `wiki/systems/glossary.md` alone. The **general**
Cross-Reference Rule for every other page type reads *"Link to source files with backtick paths"* —
**a path, no line number.** ⇒ Content anchors are not a relaxation; they are **closer to the schema's
general rule than line numbers were.** ✅ **The glossary exception is untouched and stays
`file:line`**: it cites committed `src/`, not a churning uncommitted brief, and its citation does a
different job.

**Anchors now used** (each verified to match **exactly once** in a 385-line `0182/brief.md` at the
moment of writing): `STOP — CORRECTION` · `~~*"Optional — leave blank` · `#     "Optional — leave
blank` · `PROFILE_INTERNAL_TOKEN=` · `Backups are local + weekly`.

**Changed:** [[wiki/tasks/profile-server-bring-up-runbook]], [[wiki/tasks/profile-box-adopt-and-reprovision]],
`index.md:117`, `schema.md` (new subsection).

🚨 **A FIFTH STALE CITATION WAS FOUND, ON NOBODY'S LIST.** `0182 brief:293-297`, cited on the runbook
page for the *"backups are local + weekly"* line, **now lands on a `ps -ef` secret-hygiene code
block.** Same file, same defect class; missed because attention was on the `:136-137` copies. Found
by re-running this vault's own citation check rather than only fixing the handed-in list. **Converted
to a content anchor.**

**Left alone, deliberately:** the `:136-137` mentions that remain on three pages are **labels**
(*"this citation is defective"*), not pointers — correct usage. `log.md`'s historical entries are
untouched per the append-only constraint. The one `0182/brief.md:184` still in `schema.md` is the
new rule's own **❌ counter-example**.

**Watermark deliberately UNCHANGED at `589249c`** — this corrects vault text and ingests nothing.

## 2026-09-10 — ingest (sync)

- Sync window: `589249c` → HEAD (`00058df`)
- **Changed files in window: 47. Ingest-worthy sources: 6.** Classification, because a raw count
  badly overstates the delta here: **32 of the 47 are the vault's own prior output** (`00058df`
  committed the previous run's pages *and* its sources together, and moved `.wiki-watermark` itself),
  1 is outside `ai-agents/` (`example.env.profile`), 14 are `ai-agents/` candidates, and Step 3
  filtering drops 8 of those (6 `backlog/*/brief.md` not done, plus `0215`'s `plan.md`/`worklog.md`).
- ⚠️ **Trap confirmed and avoided:** the `0216` and `0236` briefs **predate the watermark** and were
  already ingested; their vault pages merely *look* new because they were created in this commit. Not
  re-ingested.

**Ingested (6 sources → 6 pages updated, 0 created):**

- `ai-agents/knowledge-base/conventions/file-line-citations.md` → updated [[wiki/systems/agent-conventions]]
  (convention 10 extended: failure mode 4's second confirmed recurrence, three new named sub-shapes —
  self-invalidation inside one commit, wrong-FILE vs wrong-line, concurrent uncommitted edits — and
  the two operative rules)
- `ai-agents/tasks/done/0182-profile-04i-server-bring-up-runbook/brief.md` → updated
  [[wiki/tasks/profile-server-bring-up-runbook]] (403 "swallowed quietly" refuted; a **bare `:147-149`**
  on the page removed in favour of content anchors; the `:175`/`:207` attribution corrected)
- `ai-agents/knowledge-base/reports/2026-09-04-profile-backend-clean-slate-survey.md` → updated
  [[wiki/systems/project-brief]] (the ADR-005-routed correction the survey explicitly declined to make)
  and [[wiki/decisions/adr-101-fail-soft-xp-crediting]] (the "silent" wording refuted at source)
- `ai-agents/tasks/done/0215-profile-p1-stand-up-the-box/brief.md` → updated
  [[wiki/tasks/postgres-backup-routine]] (the 0-rows drill claim's near-deletion arc; the two 0-rows
  readings kept apart)
- `ai-agents/sprints/backlog.md` → updated [[wiki/decisions/sprint-backlog]] (task `0239` filed;
  ~2,186 bare `:NNN` refs recorded **as a hazard measurement, not a defect count**)
- `ai-agents/sprints/plan-sprint-4.md` → **no page change.** Its whole delta was citation corrections
  already captured above; [[wiki/decisions/sprint-4]] already carried the `0218` → `0219` → `0217`
  order and the not-deployed statement from the prior run. Recorded rather than manufactured.

**Skipped (with reason):** 6 backlog briefs `0004`/`0213`/`0217`/`0218`/`0219`/`0239` — not done, a
page would be premature (`0239` is recorded as a board row instead); `0215`'s `plan.md` and
`worklog.md` — in-folder working artifacts; all 32 `wiki-vault/**` paths — the vault's own output.

**Verified against source rather than accepted from summary:** both `ProfileApiClient` WARN sites
(file unchanged `589249c`→`00058df`); `0182/brief.md:175`/`:207` at `589249c`; their post-sweep
positions `:185`/`:241` at `00058df`.

⚠️ **One contradiction flagged, not resolved:** `conventions/file-line-citations.md` attributes the
third citation recurrence to the wiki librarian; the `0239` brief row says the opposite. **Checked:
the file supports `0239`.** The vault cannot edit that document (ADR-005) — routed to a human.

**Watermark advanced `589249c` → `00058df`.**

## 2026-09-11 — ingest

- Ingested: `ai-agents/tasks/done/0218-profile-p3-durability-proof-restore-drill-and-key-custody/worklog.md`
  (the drill's evidence packet), the sibling `brief.md` (closing record, seven verification verdicts,
  eight residuals), and the corrected
  `ai-agents/knowledge-base/profile-backup-restore-runbook.md` → **created**
  [[wiki/tasks/profile-durability-restore-drill]].
- **Purpose of this ingest: correct a now-FALSE claim carried vault-wide.** *"THE RESTORE PATH HAS
  NEVER BEEN TESTED"* — and its paraphrases (*"backups are encrypt-and-upload only"*, *"restore
  unproven"*, *"nobody has ever proven one restores"*) — appeared on **seven** pages plus `index.md`
  and is superseded as of 2026-09-11. Every occurrence was **struck, not deleted**, and replaced with
  the two-part statement below.
- ✅ **What replaces it:** a backup **RESTORES** — proven twice against **non-empty** data, into a
  throwaway database and, for the first time ever, **into the live database in place**; both
  `IDENTICAL` on row counts, per-table content digests, both sequences, schema shape and three
  behavioural checks. The nightly **schedule fires**, on three independent signals.
- ⛔ **What was deliberately NOT written, on the caller's instruction and the worklog's own wording:**
  no page says *"backups work"* or *"the restore path is proven"* full stop. Every restatement carries
  that **THE SCHEDULE AND THE DATA ARE PROVEN SEPARATELY, NEVER TOGETHER** (every cron-produced object
  that has ever existed is a dump of an empty database; the only non-empty backup was hand-run), that
  the measured RTOs are on 76 rows and **do not extrapolate**, that the **weekly-copy path has never
  run** (task `0241`, first attempt Sunday 2026-09-13), that backup history is **thin and was misread
  once already**, that the **`age` second-copy residual is carried, not closed**, and that `0218`
  closed **`(agent-closed — not owner-verified)` with EIGHT residuals**.
- Updated: [[wiki/tasks/postgres-backup-routine]], [[wiki/tasks/profile-box-adopt-and-reprovision]],
  [[wiki/tasks/profile-server-bring-up-runbook]], [[wiki/systems/player-profile-store]],
  [[wiki/systems/project-brief]], [[wiki/systems/architecture-overview]],
  [[wiki/decisions/sprint-4]], and `index.md` (three stale entries corrected, one new entry added).
- Also captured as durable knowledge: **two real defects in the backup/restore runbook, both found
  only by executing it and both now fixed** — it named a **docker network that does not exist on the
  box** (anyone following it in a real outage fails at `docker run`), and its live-recovery example
  **embedded the real database password in a URL**, leaking it into shell history and two argv lists.
  The **password-free local-socket target is now the documented form.** A third claim — that the
  documented command line no longer works — was **REFUTED BY EXECUTION**, and `0218`'s own brief had
  overstated the runbook's narrower claim.
- Mid-run scope addition from the caller: **`0241` became a canonical `Depends on` of `0219`** (owner
  ruling 2026-09-11). Recorded on [[wiki/systems/player-profile-store]] (with the per-item gate
  table), [[wiki/decisions/sprint-4]], [[wiki/systems/project-brief]] and the new `0218` page, in each
  case **with the nuance and not just the edge**: `0219` now reads as fully blocked on any
  dependency-aware view and **is not** — `0241` gates only the weekly-copy half of its
  backup-freshness work; log rotation, image prune, the uptime check and the daily-freshness half stay
  startable today. The vault carries **no dedicated `0219` or `0241` page**; those were the existing
  dependency views.
- Link check: **no rotted `0218` links found.** No vault page ever linked `0218` by path — every
  reference is the bare task id in backticks — so its `backlog/` → `done/` move on 2026-09-11 broke
  nothing. All twelve `tasks/backlog/<id>-<slug>` paths elsewhere in the vault were re-resolved and
  all twelve still exist.
- 🔒 No secrets written: no bucket name, endpoint, hostname, credential, key material or length
  thereof appears in any page touched by this ingest. Locations, custodian name and file names only.
- Nothing committed or pushed.

## 2026-09-11 — ingest

- Ingested: `ai-agents/tasks/done/0222-profile-cleanup-obsolete-secrets-and-old-bucket-objects/brief.md`
  (its `🔴 CLOSED BY OWNER DECISION — THE OLD S3 ACCESS KEY WILL DELIBERATELY NOT BE REVOKED` section)
  → created [[wiki/tasks/profile-cleanup-obsolete-secrets]]; updated [[wiki/decisions/sprint-4]],
  [[wiki/systems/architecture-overview]], [[wiki/systems/player-profile-store]],
  [[wiki/systems/project-brief]], [[wiki/tasks/postgres-backup-routine]],
  [[wiki/tasks/profile-server-bring-up-runbook]], [[wiki/tasks/profile-durability-restore-drill]],
  [[wiki/tasks/profile-box-adopt-and-reprovision]] (back-link only) and `index.md`.
- **A STANDING changed, not a fact.** Owner ruling 2026-09-11, given live in the lead session,
  verbatim: *"Forget about the old S3 keys, mark this task as cancelled."* The revocation of the old
  storage access key is **CLOSED BY OWNER DECISION — deliberately not done, not outstanding work, not
  a task, not to be re-raised.** ⚠️ **There was no open task to cancel**: the revocation was never
  re-filed as its own brief after `0222` closed on 2026-09-10, so the ruling is recorded against the
  residual in `0222`'s brief. ⛔ **`0222` was already `✅ Done` and stays Done — no task file moved and
  no mover skill was invoked, by this ingest or by the ruling.**
- ⛔ **What the ingest deliberately did NOT write:** nowhere does any page now say the key was revoked,
  that it is resolved, or that it is no longer a risk. Every touched page keeps, in the same breath as
  the standing: the key was **never revoked at the provider**; **nobody ever established its scope**
  (inert if bucket-scoped to the deleted bucket, reaching the **new** backup bucket if account-wide);
  the objection on that point was **overruled twice** (2026-09-10, 2026-09-11); and **a deliberate
  decision not to act is not the same as the risk not existing** — a future reader who finds an
  account-wide key is told to check **the key's policy at the provider** first, because nothing in
  this repository can answer it.
- Second stale standing corrected on the same pages: `0222`'s open question is **no longer
  "UNANSWERED"** — it was answered and closed 2026-09-10 (old bucket abandoned, already deleted), and
  its premise was **retracted**: the bucket was **empty** and always had been, so the "permanently
  unreadable objects" it was about never existed. ⛔ Retraction limited to the objects; the lost old
  `age` private identity is unchanged.
- ⛔ **No transfer to `0240`.** `0240` owns the `PROFILE_ID_PEPPER` / obsolete-variable purge **only**
  and remains open and tracked; every touched page says so explicitly.
- Superseded text is **struck, not deleted**, on all eight pages and in `index.md`.
- 🔒 No secrets written: no key, no value, no bucket name, no endpoint, no hostname and no account
  identifier appears in any page touched by this ingest.
- Nothing committed or pushed.

## 2026-09-11 — ingest

- Ingested: `ai-agents/tasks/done/0208-measure-clientless-leader-at-win-condition-in-production/brief.md`
  (its `🔴 CLOSING RECORD`) + `worklog.md` + `ai-agents/knowledge-base/analytics-event-reference.md`
  → updated [[wiki/tasks/measure-clientless-leader-and-solo-awards]],
  [[wiki/tasks/credit-participation-xp-elimination-or-match-end]],
  [[wiki/tasks/singleplayer-leaderboard-reporting-policy]], [[wiki/tasks/teams-bot-team-win-stall]],
  [[wiki/decisions/adr-110-ai-winner-allowed]], [[wiki/decisions/clientless-leader-win-policy]],
  [[wiki/decisions/sprint-4]], [[wiki/systems/analytics]], [[wiki/features/ai-players]], `index.md`.
  **0 pages created, 9 updated + `index.md`.**
- 🔧 **Rotted link repaired:** `wiki/tasks/measure-clientless-leader-and-solo-awards.md`'s `**Source**`
  still pointed at `ai-agents/tasks/backlog/0208-…/brief.md`; the folder moved to `done/` on close.
  ✅ Every other `**Source**` path in `wiki/tasks/` was verified to resolve. **No other rotted
  reference existed** — the vault cites tasks by bare id in backticks, not by path, exactly as the
  previous ingest found.
- `0208` recorded as **✅ Done (agent-closed — not owner-verified), closed 2026-09-11 on an owner
  ruling** — and ⛔ **explicitly NOT fully verified**: `V16` and `V17` close **untested**, argued from
  source only, with the owner offered the test and choosing to close. `V18` passed **by observation**.
- Measurements written with their caveats attached on every page that carries a figure: **the unit is
  CLIENT-MATCHES and ATTEMPTS**, never matches and never points banked; all rates are **lower bounds**;
  ⛔ *"52 % of Team matches stalled"* recorded as an **unsupported claim**, with the defensible
  sentence carried **verbatim**; **`Timer: 0` is expected** and must not be read as *"matches never run
  out of time"*, with the three uninstrumented termination paths named; 🔴 the **per-match stall rate
  will never be known** (owner ruling, option B) and the **pre-fix denominator dies when `0211` ships**.
- Durable knowledge captured beyond the figures: the **forbidden blended-share shortcut**, proved wrong
  by the cross-tab (~51.5K vs an actual 49.64K; the `Solo` share runs 79.7 % / 93 % / 100 %), and the
  **`PlacementLost:SoloTutorial` code-derived prediction now confirmed in production data**.
- Consequences recorded exactly as ruled: `0211`'s **ship gate CLEARED** with its status **unchanged**;
  `0210`'s incidence figure added with **status, scope and rank unchanged**; ADR-110's re-raise trigger
  recorded as **an input requiring an architect's read, NOT a conclusion about the ADR**.
- 🔧 One further correction the data forced: `clientless-leader-win-policy`'s *"a Nation leading public
  FFA has been OBSERVED ZERO TIMES"* caveat — `Nation` 50 firings, every FFA event in the window
  public. Narrowed in place: it records who led at the crossing, **not** how the match ended.
- ⚠️ Flagged, not resolved: **`0205` has not been re-ranked** on the new field figure and no ruling was
  sought — its status, scope and rank stand as they were.
- Superseded text is **struck, not deleted**, on every page touched and in `index.md`.
- 🔒 No secrets written: no dashboard id, no analytics key, no URL, no endpoint — file and symbol names
  only.
- Nothing committed or pushed.

## 2026-09-11 — ingest

- Ingested: `ai-agents/tasks/backlog/0205-teams-bot-team-win-stall-resolution-policy/brief.md`
  (its `## Priority` 2026-09-11 re-rank block) and
  `ai-agents/tasks/backlog/0211-credit-participation-xp-at-elimination-or-match-end/brief.md`
  (its `## Status` 2026-09-11 ruling box), plus the two amended sprint boards, →
  updated [[wiki/tasks/teams-bot-team-win-stall]] and
  [[wiki/tasks/credit-participation-xp-elimination-or-match-end]].
- **Two owner rulings of 2026-09-11, given live in the lead session, made two vault premises FALSE.
  Both are now corrected; the false text is struck, not deleted.**
- 🔴 **`0205` — THE OWNER RULED THAT IT BE RE-RANKED**, because its rank was explicitly held down by
  the premise *"production frequency is UNMEASURED"*, which `0208` disproved. The two halves are
  recorded **separately, with their different authors**: **THAT it be re-ranked is the OWNER'S
  ruling**; **`Medium` is the PRODUCER'S PROPOSAL, awaiting sign-off**. ⛔ **The rank IN FORCE is still
  `Low–Medium`** and is written that way everywhere. ⛔ `0205`'s **status, scope, folder and board are
  UNCHANGED** — `🔲 Backlog`, unscheduled on `backlog.md`.
  ⚠️ The previous vault line — *"Nobody has re-ranked this task on that figure and no ruling was
  sought"* — was carried on **five** pages plus `index.md` and the previous ingest's own log entry
  (2026-09-11, above). Every live instance is struck and corrected; the prior log entry stands as
  written, per the append-only rule, and is superseded by this one.
- 🔴 **`0211` — THE OWNER RULED: BUILD IT.** Status recorded as **`🔄 In progress`**, matching
  `plan-sprint-4.md` and the brief. ⚠️ **The token is recorded with its honest limits, not smoothed
  over:** it is the **least misleading of a vocabulary with no value for *"scheduled to build, not yet
  started"***; as of 2026-09-11 **no session owns it, no plan is approved, no code is written**, and
  `🔲 Backlog` was rejected only because its own definition is *"not picked up"*.
- 🚨 **The irreversible cost is recorded loudly on every page that carries the ruling:** shipping
  `0211` **permanently destroys `0208`'s pre-fix denominator** — the whole reason for the
  `0208`-before-`0211` sequencing. `0208` has been measured and closed, and **the owner is proceeding
  with that understood.** ⛔ Written as an **accepted cost, never as a gap for someone to close later.**
- `0211`'s settled rulings carried into the build, marked ⛔ none re-openable: **1 XP** per qualifying
  match (down from 10) · citizenship threshold divided by **exactly 10** · player-facing copy rescaled
  in **both `en.json` and `ru.json`** (verification step `4d`) · **survivors in scope, mechanism still
  open** · **Team mode covered** · **Singleplayer out of scope** · the leaver rule **deliberately
  reversed** for eliminated players. ⚠️ Also recorded: it lands in `src/core/`, so the project's *"all
  code changes in `src/core/` MUST be tested"* rule applies in full.
  🔧 Corrected in passing: the vault still said *"XP holds at 10 flat, a deliberate hold"* on the
  `0211` page and in `index.md` — **superseded by the owner's own reversal of 2026-09-10**.
- ⛔ **The 2026-09-11 ruling did NOT re-rank `0211`** — `Medium–High` stands, and it is recorded as
  **the producer's rank, not the owner's**, wherever it appears.
- 🚨 **The 52.4 % wording rule enforced on every page touched:** the figure is **never** restated as a
  stall rate. The defensible sentence is carried **verbatim** — *"in 52 % of measured Team-mode
  client-matches that reached the win condition, the leader at that moment was the all-bot team, and no
  winner could be declared at that moment."* — with its three limits (**client-match unit**, **lower
  bound**, **latched at the first crossing**), and with the honest limit that the measurement **removes
  *"we have no idea how often"* as a reason to rank low** but does **NOT** establish a per-match rate,
  which is **permanently unknowable by owner ruling** (option B) and ⛔ **not a gap to close**.
- The `0205` / `0211` distinction was kept intact throughout: `0205` is the **resolution policy**
  (*who should win a stalled Team match?*), `0211` is **crediting** (*do those players get their XP?*);
  `0211` may make part of `0205`'s justification moot **without settling `0205`'s own question**.
- Back-links kept bidirectional. Neighbour pages corrected where they asserted the now-false premises:
  [[wiki/tasks/measure-clientless-leader-and-solo-awards]],
  [[wiki/tasks/winmodal-participation-comment-correction]],
  [[wiki/decisions/clientless-leader-win-policy]], [[wiki/decisions/sprint-4]],
  [[wiki/decisions/sprint-backlog]], and `index.md`.
- 🔒 No secrets written — file, symbol and task names only.
- Nothing committed or pushed.

## 2026-09-11 — lint

- Issues found: 12
- Issues fixed: 9
- Issues flagged for human review: 3
- **Most significant: a stranded owner ruling of the "1 XP" kind was found — `0205`'s rank sign-off — plus four stale profile-epic premises the 2026-09-11 ingests left behind.**

**Structural checks — ALL CLEAN, nothing to fix.** 184 pages; index ↔ disk exact both ways (no index
entry without a file, no file missing from the index); **zero** broken `[[wikilinks]]`; **zero**
orphans; **zero** one-way links before the run and **zero** after it; every required inline metadata
field present across all four page types (`**Status**:`, `**Key files**:`, `**Source files**:`,
`**Layer**:`, `**Date**:`, `**Source**:`); every `src/` · `tests/` · `scripts/` · `resources/` path
cited in backticks resolves to a file that exists. ADR number/slug cross-check clean: vault ADRs
101–110 each have a same-numbered knowledge-base counterpart (compared numerically, case-insensitively,
regular files only), every `# ADR-NNN:` heading agrees with its own filename, slug abbreviation is the
vault's standing style per the 2026-08-23 owner ruling and was **not** flagged, and the separate pass
over `knowledge-base/decisions/` found **no** two regular files sharing a number.

**FIXED — stranded ruling 1: `0205`'s rank was signed off and the vault said the opposite.**
Seven vault sites still read *"producer proposes `Medium`, awaiting sign-off; the rank in force is
still `Low–Medium`"*, one of them instructing readers **not** to cite `Medium`. The owner **signed
`Medium` off on 2026-09-11**. Corrected, struck-not-deleted, in
[[wiki/tasks/teams-bot-team-win-stall]] (4 live sites; a fifth kept as labelled history),
[[wiki/tasks/measure-clientless-leader-and-solo-awards]] (3 live sites; a fourth, framed *"Consumers,
as they were"*, left as history), [[wiki/tasks/credit-participation-xp-elimination-or-match-end]],
[[wiki/decisions/sprint-backlog]] (the current-state site only — the 2026-09-03 hold stays as history),
[[wiki/decisions/clientless-leader-win-policy]], and `index.md`.
- ⛔ **The three authorship layers are recorded at every site and never flattened:** the **owner ruled
  THAT** it be re-ranked (its old premise, *"production frequency is UNMEASURED"*, being false) · the
  **producer proposed the VALUE `Medium`** · the **owner SIGNED `Medium` OFF**. Never *"the owner
  ranked it `Medium`"*, never *"the producer set it to `Medium`"* — neither is true alone.
- ⚠️ **Caveats do not weaken with sign-off, and were re-stated rather than dropped:** client-match
  unit · **lower bound** · latched at the **first crossing** · *"52 % of Team matches stalled"* stays
  **unsupported** · the per-match rate is **permanently unknowable by owner ruling** and ⛔ not a gap.
- ⛔ `0205`'s status, scope, folder and board are **unchanged** — `🔲 Backlog`, unscheduled. **Rank only.**

**FIXED — four stale profile-epic premises left behind by the 2026-09-11 ingests.** Each page already
carried the correction *somewhere*; these specific passages were not reached, and each read as current:
- [[wiki/systems/player-profile-store]] — a paragraph still calling the `age`-key question *"a live
  owner decision"* on a **reused** bucket holding **unreadable objects**, tracked in an open `0222`.
- [[wiki/tasks/profile-server-bring-up-runbook]] — the *Rebuild context* paragraph, same three dead
  premises; plus its *"the VPS and bucket are reused"* withdrawal, now partly re-instated (✅ the **VPS**
  half stands, ⛔ the **bucket** half does not).
- [[wiki/tasks/profile-box-adopt-and-reprovision]] — row **B9** asserting the old bucket's objects
  *"were, and remain, unreadable"*, which **re-asserts a RETRACTED premise**.
- Corrected to: the bucket is **BRAND-NEW, not reused** (owner ruling 2026-09-08, superseding the
  2026-09-04 reuse ruling **as to the bucket only** — ✅ the **VPS is still reused in place**); the old
  bucket was **EMPTY and always had been**, so its objects **NEVER EXISTED** — a **RETRACTION, not a
  supersession**; and **`0218` and `0222` are both CLOSED**.
- ⚠️ **Retraction held to the objects only.** The lost **old** `age` private identity is unchanged, and
  it was protecting nothing — **luck, not a control.**
- 🔒 **The old S3 access key is recorded everywhere as CLOSED BY OWNER DECISION 2026-09-11 —
  DELIBERATELY NOT DONE.** ⛔ Never "revoked", never "resolved", never "no longer live", never
  outstanding work: never revoked at the provider, scope never established, objection overruled twice.

**FIXED — the `1 XP` ruling's remaining reach.** The 2026-09-10 reversal (`1 XP` per qualifying match;
citizenship threshold ÷ **EXACTLY 10**; player-facing `en.json` **and** `ru.json` copy rescaled in the
same change, **verification step `4d`**) had reached `0211`'s own page and `index.md` but **not** four
pages still stating `10 XP` / `1,000 XP` flat: [[wiki/decisions/sprint-4]] (both the *Context* framing
and the *Locked Decisions* XP-economy block), [[wiki/systems/project-brief]], and
[[wiki/tasks/analytics-p0-session-match-count]].
- ⚠️ **Deliberately NOT rewritten to `1` / `100`.** Verified at this lint that **nothing has shipped**:
  `src/core/profile/Citizenship.ts` still defines `XP_PER_MATCH = 10` and
  `CITIZENSHIP_XP_THRESHOLD = 1000`. The figures are **current-in-code and superseded-by-ruling at the
  same time**, and each site now says exactly that. ⛔ A caveat was **added**, none resolved.
- ✅ Recorded where it matters that the ÷10 is **exact**, so **time-to-citizenship is UNCHANGED at ~100
  matches** — which leaves `analytics-p0-session-match-count`'s rationale **unaffected either way**.
- ✅ [[wiki/tasks/citizenship-xp-progress-ui]] left untouched **on purpose** — it records what `0191`
  **built**, and `CITIZENSHIP_XP_THRESHOLD = 1000` is still what that code reads.

**FLAGGED, NOT FIXED (3)** — `> **LINT WARNING:**` blockquotes placed in page, nothing rewritten:
1. [[wiki/decisions/adr-101-fail-soft-xp-crediting]] — body states `10 XP` / `1,000 XP`, and its
   *Re-raise only if* clause **argues from the size of the loss**. Whether an `accepted` ADR takes a
   dated clarification in place or needs a **superseding** ADR is a human call
   ([[wiki/decisions/adr-numbering-two-series]]), and the amount is context here, not the decision.
2. [[wiki/decisions/adr-103-identity-trust-seam]] — bounds the abuse ceiling at *"10 XP per (game,
   account)"*. The **mechanism** (the `(game_id, yandex_player_id)` primary key) is unaffected; only the
   number rides on the ruling, and it moves **downward**. Same ADR-immutability question.
3. **`0230`'s 2026-09-11 re-observation is in NO source file** — reported to this lint verbally, and
   the brief carries nothing dated 2026-09-11. ⛔ **Nothing written**: the vault records from sources.
   The vault's existing wording — **deferred, cause unknown, reopen condition *"if the problem
   repeats"*** — is **correct and was left exactly as-is**; ⛔ it is recorded as neither fixed nor
   reopened, which is the ruling.

**Checked and found CORRECT — no edit needed.** `0208`'s figures and every caveat riding on them
(6.86K client-matches · FFA ~1.6 % · Team ~53.2 % / stall-capable ~52.4 % · overall ~29.1 % · 79.11K
award **attempts** · 49.64K non-tutorial · `V16`/`V17` **closing UNTESTED** · `Timer: 0` expected ·
client-match and attempt units · lower bounds) reconcile exactly with the brief, with the units and
lower-bound language intact. `0218`'s **schedule × data proven SEPARATELY, NEVER TOGETHER**, the
non-extrapolating RTOs, the never-run weekly copy (`0241`) and the thin backup history are all recorded
with their caveats. `0240` / `0241` are covered on nine and eight pages respectively.

- 🔒 No secrets written — file, symbol, task and vault-page names only. No hostnames, buckets, keys,
  URLs or dashboard IDs; the diff was scanned before this entry was appended.
- Nothing committed or pushed.

## 2026-09-11 — ingest (ADR-111, ADR-101 amendment, ADR-103 mirror correction, `0211` ruling 8)

**Sources, all re-read from disk this run** (nothing carried from earlier in the session):
- `ai-agents/knowledge-base/decisions/adr-111-xp-economy-rescale-awards-move-up-never-down.md` — **new**
- `ai-agents/knowledge-base/decisions/adr-101-fail-soft-xp-crediting-no-durable-queue.md` — two dated
  clarification blocks added today (57 insertions, **zero deletions** — no existing line altered)
- `ai-agents/knowledge-base/decisions/adr-103-identity-trust-seam-client-asserted-yandex-id.md` —
  **unchanged, and takes no change**
- `ai-agents/tasks/backlog/0211-credit-participation-xp-at-elimination-or-match-end/brief.md` —
  search for `RULING 8, IN FULL`
- `src/core/profile/Citizenship.ts` — the `CITIZENSHIP_XP_THRESHOLD` and `XP_PER_MATCH` declarations,
  **read directly to verify nothing has shipped**

**CREATED (1).** [[wiki/decisions/adr-111-xp-economy-rescale]] — ADR-111, `accepted`, 2026-09-11
(owner ruling given 2026-09-10). Award `10` → `1`; threshold ÷ **EXACTLY** 10; both ship inside `0211`.
- 🔴 **The load-bearing part recorded as the standing directional constraint it is, not as a number:**
  players accept an award moving **UP** far more readily than **DOWN**, so `1` is a **deliberate floor**
  — ⛔ not to be rounded up, and not to be moved **down** without reopening the ADR.
- ✅ Time-to-citizenship **deliberately UNCHANGED** (~100 matches either side) — recorded as the
  *mechanism* by which ADR-101's and ADR-103's reasoning survives, not as a side effect.
- ⛔ Scaling / tuning recorded as a **deliberate hold, not an omission**.
- ⚠️ The architect's standing point (`0211` moves the trigger earlier, so dying 30 s in pays the same
  as playing to the end) recorded as **NOT dismissed** and still open.
- 🚨 The **free-grants ruling** carried in full as a dated clarification, unsoftened (see below).
- ⚠️ Slug **abbreviated** per the 2026-08-23 ADR-page-naming ruling; number verified free — the vault
  held 101–110 only.

**CORRECTED (1) — a WRONG CLAIM THIS VAULT PUT IN PLACE ON 2026-09-11.**
[[wiki/decisions/adr-101-fail-soft-xp-crediting]] — its `LINT WARNING` block concluded that the `1 XP`
rescale makes the *Re-raise only if* argument **strengthen**. 🔴 **That was WRONG; the architect ruled
so today.** It took the **numerator without the denominator**: the award falls 10× **and the threshold
falls 10×, by design**, so a dropped credit costs **1 % of the way to citizenship before and after**
(1/100 = 10/1,000), and the remedy the ADR already records — *"Affected players simply need one more
match"* — is **identical**. XP has **no denominator other than the threshold**; a unit whose only
denominator moves with it has been **renamed, not revalued**. ⇒ **The correct reading is UNCHANGED.**
- The whole `LINT WARNING` block was **replaced** by the amendment's substance: all three re-raise
  triggers **unmoved**, each with its own reason (trigger 1 is **categorical**, trigger 2 counts warn
  lines not XP, trigger 3 turns on funding and an owner call).
- ⛔ **The wrong conclusion's exact wording is deliberately NOT reproduced on the page** — a wrong claim
  quoted verbatim gets re-copied. A **struck** paraphrase carries the correction; the verbatim original
  stands untouched in this log's 2026-09-11 lint entry, which is its correct home. **Struck, not
  deleted, in substance.**
- The *Re-raise only if* bullet's `10 XP` was **given the unit-label gloss** (*"one match's earned
  progress"*) — ⛔ **the figure itself was NOT rewritten.**
- 🚩 The **separate, still-open** question recorded and NOT resolved: `0211` moves the crediting
  **TRIGGER**, which bears on this ADR's *"blast radius is one match, not a backlog"* consequence, its
  **3-attempt budget sizing**, and its **per-item pre-validation rationale**. **A candidate for a
  superseding ADR; not settled.** ⛔ Neither ADR-111 nor this amendment may be cited as having answered
  it. `0211` carries a **pre-committed gate** to decide it when the survivor mechanism is chosen.

**CORRECTED (2) — a figure that existed ONLY in the vault.**
[[wiki/decisions/adr-103-identity-trust-seam]] — its *Related* section bounded the abuse ceiling at
*"10 XP per (game, account)"*. 🚨 **That figure is NOT in the canonical ADR at all** — verified today:
the knowledge-base ADR states its abuse bound **qualitatively** (*"there is nothing to steal, only
something to gift or to farm"*) and carries **no number**.
- Rewritten to name the **MECHANISM**: one credit per `(game_id, yandex_player_id)`, enforced by a
  **database primary key** — i.e. exactly whatever `XP_PER_MATCH` holds (`src/core/profile/Citizenship.ts`,
  the `XP_PER_MATCH` declaration). **The mechanism does not move; the constant does.**
- ⛔ **Its lint reasoning corrected too:** the claim that the ruling makes this ADR's risk argument
  *"stronger, never weaker"* is **struck**. **Farming economics are IDENTICAL** — ~100 forged matches
  buys citizenship before and after — so **the risk grade is UNCHANGED, NOT lowered.**
- ⛔ **The canonical ADR-103 takes NO change, and none should be made on the strength of ADR-111** —
  ADR-111 says so itself.

**UPDATED (5).**
- [[wiki/tasks/credit-participation-xp-elimination-or-match-end]] — **ruling 8 added** to the settled
  table plus the full record, and the **pre-committed ADR-101 supersede gate** written in as still
  open; ruling 1 now points at ADR-111 and names the **floor**.
- [[wiki/systems/player-profile-store]] — ADR-111 back-link; flagged that the free grants land on the
  rows **this store holds**, and that **no migration is to be written**.
- [[wiki/tasks/citizenship-xp-progress-ui]] — ADR-111 back-link, with the reason this page's `1000` is
  **correct and deliberately not rewritten**: it records what `0191` **built**.
- [[wiki/decisions/adr-numbering-two-series]] — ADR-111 added to the 101-series list, noting the
  abbreviated slug and that it demonstrates the clarification-in-place route.
- `index.md` — ADR-111 catalogued; the ADR-101, ADR-103 and `0211` entries carry the corrections above.

**🔴 STANDING CONSTRAINT HONOURED THROUGHOUT: NOTHING HAS SHIPPED.** `src/core/profile/Citizenship.ts`
still declares `CITIZENSHIP_XP_THRESHOLD = 1000` and `XP_PER_MATCH = 10` — **read directly from the
working tree this run.** ⛔ **No live figure anywhere in the vault was rewritten to `1` / `100`.** Every
page states the rescale as a **dated ruling not yet in code**, so it reads correctly **both before and
after** `0211` ships.

**FLAGGED, NOT FIXED (1).** The `0211` brief and ADR-111 both cite `brief.md:NNN` / `file.ts:NN` line
coordinates. The vault's own citation convention (2026-09-10, *content anchors by default*) forbids
carrying those into vault pages, so **every citation written this run is a content anchor** and the
source line numbers were deliberately dropped rather than copied. ⚠️ **Reported, not corrected in the
sources — the vault does not write outside itself.**

- 🔒 No secrets written — file, symbol, constant, task and vault-page names only. No hostnames,
  buckets, keys, URLs, DSNs or dashboard IDs; the diff was scanned before this entry was appended.
- Nothing committed or pushed.

## 2026-09-11 — reconciliation record (task `0052`, optional step 7)

**Appended on the owner's instruction. ⛔ APPEND ONLY — no existing entry was opened, read for edit, or
modified.** This is the *"consider appending one `log.md` entry"* step from `0052`'s *What to build*,
which that task's completion record left **routed, not dropped**, because the producer may not write
this vault.

**Task `0052` — *"Wiki vault follow-up: legacy task filenames left stale by the folder migrations"* —
closed 2026-09-11 as `✅ Done (agent-closed — not owner-verified)`.**

🚨 **The fact worth recording, and the reason this entry exists: NOBODY EVER RAN THIS TASK.** It was
**completed incidentally** by `fkit-wiki` lint and ingest runs that were rewriting the same pages for
other reasons. ⛔ **Do not read the close as someone deliberately executing the brief** — it was never
picked up, planned, or worked.

**Where the work actually landed**, per the producer's `git log -S` trace:

| When | Run | What it swept |
|---|---|---|
| 2026-08-25 | lint — *"task-path sweep for `0003`"* | `0003`'s 119 `done/`+`cancelled/` renames across 89 pages |
| 2026-08-30 / 2026-08-31 | ingest (sync) + lint runs | the bulk of the `0002`-era backlog names — **not attributed to `0052` anywhere** |
| 2026-09-02 | lint | the last two, both bare *stems* inside prose; recorded then as **0 occurrences remain** |

**The migration this reconciles**, recorded here so the mapping is visible in the log without any past
entry being touched: `0002` moved 38 backlog briefs, and `0003` moved the `done/` and `cancelled/`
briefs, from flat `<slug>.md` files into ID-prefixed folders — the current form being
`ai-agents/tasks/<board>/<NNNN>-<slug>/brief.md`. **Older entries in this log name the pre-migration
paths, and that is CORRECT: on the date each was written, that path was the real one.**

⚠️ **`log.md` was and remains UNEDITED.** It holds ~60 further occurrences of the legacy filenames, and
**none of them may ever be rewritten** — a hard constraint ruled at `0002`'s plan gate (decision D3).
Rewriting a past entry to a path that **did not exist on that date** does not update the record, it
**falsifies** it. The producer verified the constraint **stronger than the brief asked**: the entire
commit history of this file was walked, and it shows **zero removed lines in any commit, ever.** This
entry is an **append**, which is exactly the sanctioned shape.

⚠️ **One soft spot, recorded rather than papered over:** `0052`'s verification criterion 6
(*"`git diff --stat` touches only the vault"*) is **moot as written** — there was no `0052` run to
diff. Its substance holds: the vault fixes landed inside `fkit-wiki` commits, and `0051` (the
knowledge-base side) is still open and untouched.

⛔ **Nothing in the vault needed changing for this** — that the vault is already correct is precisely
what `0052`'s close established. This entry is the record, and the whole of it.

- 🔒 No secrets. Nothing committed or pushed.

## 2026-09-12 — sync

- **Sync window:** `00058df` → HEAD (`77fbc98`), 17 commits. Watermark advanced to `77fbc98`.
- **Changed source files detected under `ai-agents/` (excl. vault):** 55 paths; **22 ingest-worthy**
  after the Step 3 filter (11 done/cancelled briefs · 9 knowledge-base files · 2 sprint boards).
- 🔴 **WINDOW LARGER THAN THE CALLER DESCRIBED, and the reason matters for future syncs:** the
  2026-09-11 runs logged above were **`ingest` runs, not `sync` runs**, and **an ingest does not write
  the watermark.** So the vault already held the ADR-111 / `0218` / `0222` / `0208` / `0052` work while
  the watermark still read 2026-09-10. ⚠️ **The true un-ingested delta was `bb1674f..HEAD` — the
  `0211` close and its ripples.** ⛔ **Nothing was lost; the watermark was merely stale.**

### Ingested

- `ai-agents/tasks/done/0211-…/brief.md` → **updated** [[wiki/tasks/credit-participation-xp-elimination-or-match-end]]
  (source path `backlog/` → `done/`; status → done; close record, what shipped, four residuals)
- `ai-agents/knowledge-base/decisions/adr-101-…md` → **updated** [[wiki/decisions/adr-101-fail-soft-xp-crediting]]
  (the 2026-09-12 architect clarification: **supersede gate closed, NO superseding ADR**)
- `ai-agents/knowledge-base/decisions/adr-111-…md` → **updated** [[wiki/decisions/adr-111-xp-economy-rescale]] (shipped; ruling 8 cost nothing)
- `ai-agents/knowledge-base/decisions/adr-110-…md` → **updated** [[wiki/decisions/adr-110-ai-winner-allowed]] (**T1's scheduled expiry FIRED**)
- `ai-agents/sprints/plan-sprint-4.md` → **updated** [[wiki/decisions/sprint-4]] (board re-counted at `77fbc98`)
- `ai-agents/tasks/done/0208-…/brief.md` → **updated** [[wiki/tasks/measure-clientless-leader-and-solo-awards]] (pre-fix denominator now **spent, not pending**)
- Ripple-corrected for the same ship: [[wiki/decisions/clientless-leader-win-policy]] ·
  [[wiki/systems/project-brief]] · [[wiki/systems/player-profile-store]] ·
  [[wiki/tasks/citizenship-xp-progress-ui]] · [[wiki/tasks/analytics-p0-session-match-count]] ·
  [[wiki/tasks/winmodal-participation-comment-correction]] · `index.md`

### Skipped

- **All `backlog/*/brief.md`** (Step 3 — a page for unfinished work is premature): `0014`, `0017`,
  `0205`, `0207`, `0209`, `0210`, `0213`, `0214`, `0217`, `0219`, `0223`, `0230`, `0234`, `0239`,
  `0240`, `0241`, and the newly filed `0242`, `0248`, `0249`, `0250`.
- **All in-folder `plan.md` / `worklog.md` / `review.md`** (working artifacts, not sources).
- **Already covered by the 2026-09-11 ingests:** the `0218`, `0222`, `0215`, `0182`, `0201`, `0206`,
  `0224`, `0052` and `0187` briefs, the profile runbook, the clean-slate survey, the two conventions
  files, `decisions/README.md` and `analytics-event-reference.md` — re-checked, no drift found.

### Corrected — the two stale-claim classes the sync was asked to hunt

- 🔴 **THE `0211` PATH ROT WAS REAL AND IS FIXED.** `wiki/tasks/credit-participation-xp-elimination-or-match-end.md`
  line 3 still pointed at `ai-agents/tasks/backlog/0211-…/brief.md`. **It was the ONLY such pointer in
  the `wiki/` tree** — a structural sweep for `tasks/backlog/<NNNN>` naming a now-moved folder found
  nothing else. ⛔ **`log.md`'s six historical occurrences are LEFT UNTOUCHED** — append-only; an entry
  recording a path that was correct on its date must not be rewritten (the `0002` D3 hard constraint).
- 🔴 **THE `10 XP` / `1,000 XP` CLAIMS WERE STALE — and more sweepingly than "figures".** The whole
  vault carried a standing *"NOTHING HAS SHIPPED — the code still reads `1000` / `10`"* annotation.
  ✅ **Verified against the code, not taken on report:** `src/core/profile/Citizenship.ts` at `77fbc98`
  declares `CITIZENSHIP_XP_THRESHOLD = 100` and `XP_PER_MATCH = 1`; both language files changed in the
  same commit; `winnerDeclarable` is now present in `src/`. Every page was struck-and-corrected, never
  overwritten.

### ⚠️ Flagged for human review — the vault cannot fix these (ADR-005)

1. **`ai-agents/knowledge-base/decisions/adr-101-…md`'s 2026-09-12 clarification contains a dated
   observation that was overtaken the SAME DAY.** It states *"Verified in the code on 2026-09-12:
   NOTHING HAS SHIPPED … `winnerDeclarable` appears nowhere in `src/`"* and declares its frame as
   `bb1674f`. `0211` shipped in `77fbc98` hours later. ⛔ **Its REASONING is unaffected** — it was
   written to read correctly both before and after — **only the liveness line is spent.** This is a
   textbook instance of `conventions/file-line-citations.md`'s failure mode 4 (self-invalidation
   within a day), recorded on the very ADR that discusses it.
2. **The pre-existing `file-line-citations.md` ↔ `0239` contradiction is UNCHANGED** and still
   unresolved from the 2026-09-10 sync. Not re-litigated here.

- 🔒 No secrets — scanned the touched pages; the only hit was the *variable name*
  `PROFILE_INTERNAL_TOKEN=` on a pre-existing line, with no value. Nothing committed or pushed.
- ⛔ **Closed nothing, moved no task file, edited no brief and no sprint plan** (ADR-033).

## 2026-09-18 — ingest (sync)

- **Sync window:** `77fbc98` → HEAD (`00fe479`) — **8 commits touching `ai-agents/`**, window verified
  this run (watermark read, `git rev-parse HEAD`, and `git status` confirming **zero uncommitted changes
  under `ai-agents/`** — a dirty tree here would have silently hidden two days of work).
- **Changed source files detected: 168 paths; 37 ingest-worthy after filtering** (backlog briefs and the
  in-folder `plan.md` / `worklog.md` / `review.md` skipped per the procedure).
- 🚩 **This sync closed a KNOWN INGEST GAP: the vault held NO page of any kind for the alerting area** —
  no `0277`, no `0284`, no ADR-114, no relay. A producer had checked and recorded the vault as behind.

**Created (14 pages):**

- Ingested `ai-agents/knowledge-base/alert-delivery-runbook.md` + `reports/2026-09-17-alert-rules-a1-a6-design.md`
  → created [[wiki/systems/alert-delivery]]
- Ingested `ai-agents/knowledge-base/decisions/adr-114-…-alert-relay-lives-there.md` → created [[wiki/decisions/adr-114-admin-server-alert-relay]]
- Ingested `ai-agents/knowledge-base/decisions/adr-113-profile-internal-player-id-and-platform-identities.md` → created [[wiki/decisions/adr-113-internal-player-id]]
- Ingested `ai-agents/knowledge-base/decisions/adr-112-free-xp-grants-…-once-per-account.md` (+ `reports/2026-09-14-0253-tenure-xp-grant-findings.md`) → created [[wiki/decisions/adr-112-free-xp-grants]]
- Ingested `ai-agents/tasks/done/0277-…/brief.md` → created [[wiki/tasks/uptrace-alert-delivery-to-telegram]]
- Ingested `ai-agents/tasks/done/0284-…/brief.md` → created [[wiki/tasks/alert-path-liveness-probe]]
- Ingested `ai-agents/tasks/done/0270-…/brief.md` → created [[wiki/tasks/profile-identity-s1-database-rekeying]]
- Ingested `ai-agents/tasks/done/0271-…/brief.md` → created [[wiki/tasks/profile-identity-s2-login-and-session-token]]
- Ingested `ai-agents/tasks/done/0275-…/brief.md` → created [[wiki/tasks/profile-backup-restore-reproof-006]]
- Ingested `ai-agents/tasks/done/0276-…/brief.md` → created [[wiki/tasks/internal-path-case-variant-allowlist-bypass]]
- Ingested `ai-agents/tasks/done/0257-…/brief.md` → created [[wiki/tasks/telemetry-cert-expired-renewal-cron]]
- Ingested `ai-agents/tasks/done/0259-…/brief.md` + `reports/2026-09-14-0259-uptrace-retention-findings.md` → created [[wiki/tasks/uptrace-retention-not-applied]]
- Ingested `ai-agents/tasks/done/0260-…/brief.md` → created [[wiki/tasks/client-source-map-upload-verification]]
- Ingested `ai-agents/tasks/done/0241-…/brief.md` → created [[wiki/tasks/profile-weekly-backup-copy-verified]]

**Updated (20 pages):**

- `ai-agents/knowledge-base/architecture.md` → updated [[wiki/systems/architecture-overview]] (source maps
  no longer symbolicated; the profile tier is the admin box and **does** export telemetry)
- Runbook + `0259`/`0260` findings → updated [[wiki/systems/telemetry]] (**three corrections**: retention is
  a fixed ~14 d cap, symbolication never worked, and the Monitoring-and-Alerting-Gap section is now
  **partly closed, with four named things it does not close**)
- `adr-113` + `0270`/`0271`/`0275`/`0276` → updated [[wiki/systems/player-profile-store]]
- `ai-agents/knowledge-base/analytics-event-reference.md` → updated [[wiki/systems/analytics]] (two new
  event families: `Profile:Login:*` and `Profile:Login:Restart:*`)
- `ai-agents/sprints/plan-sprint-4.md` → updated [[wiki/decisions/sprint-4]] (**board re-counted at
  `00fe479`: 104 rows, 27 open, 66 agent-closed cells**)
- `ai-agents/sprints/backlog.md` → updated [[wiki/decisions/sprint-backlog]] (**81 rows**; twelve new rows,
  five pulled into Sprint 4)
- `ai-agents/knowledge-base/container-log-retention.md` → updated [[wiki/tasks/container-log-retention]]
  (the profile box is now covered by `0219`; the telemetry box still is not)
- Back-link / correction updates: [[wiki/tasks/s4c-enable-client-source-maps]] (refuted),
  [[wiki/tasks/profile-durability-restore-drill]] (its "never tested" framing closed by `0275`, residual 2
  unchanged), [[wiki/tasks/profile-le-certificate-renewal-proof]], [[wiki/tasks/postgres-backup-routine]],
  [[wiki/tasks/profile-backend-db-api]], [[wiki/tasks/profile-deploy-hardening]],
  [[wiki/tasks/citizenship-name-change]], [[wiki/decisions/adr-101-fail-soft-xp-crediting]],
  [[wiki/decisions/adr-103-identity-trust-seam]], [[wiki/decisions/adr-111-xp-economy-rescale]],
  [[wiki/decisions/adr-numbering-two-series]], [[wiki/decisions/profile-storage-strategy]], and `index.md`
  (14 new catalog entries)

**Skipped (with reason):**

- `ai-agents/tasks/backlog/**` — **`0283`, `0285`, `0286` and ~30 other backlog briefs are NOT DONE**, so a
  page would be premature (procedure Step 3). Their *existence* is recorded on the two board pages only.
- Sibling `plan.md` / `worklog.md` / `review.md` — working artifacts, not sources. ⚠️ **Two exceptions,
  declared:** `0257`'s and `0260`'s briefs carry **no closing record**, so their outcomes were read from the
  sibling worklogs rather than invented. `0241`'s outcome likewise.
- `0206`, `0208`, `0211`, `0215`, `0227` briefs — 1–4 line status-marker edits, already covered by existing
  pages; no page change warranted.
- `conventions/task-id-allocation.md` — a one-line path fix (`0241` moved `backlog/` → `done/`), already
  reflected by the new `0241` page.

**Lint on the touched pages:** 199 unique link targets checked, **0 broken**; **28 one-way links found and
all 28 fixed** by adding the reciprocal entry.

- 🔒 **No secrets.** Scanned every changed vault file: no IP addresses, no chat or topic ids, no tokens, no
  endpoints, no connection strings. The only host-ish hits are the provider name `reg.ru`, the public
  vendor name `api.telegram.org` and pre-existing public hostnames covered by the 2026-08-29 owner ruling.
  ⚠️ **The alerting sources deliberately exclude hostnames and ids, and the vault pages honour that too.**
- ⛔ **Closed nothing, moved no task file, edited no brief and no sprint plan** (ADR-033). Nothing committed
  or pushed.

---

## 2026-09-18 — sync (idle — nothing ingested)

- Sync window: `00fe479` → HEAD (`6aa5b1f`)
- Commits in window: **1** — `6aa5b1f` *"Wiki sync"*
- Changed source files detected: **0**
- Ingested: *(nothing — no page created, no page updated, `index.md` untouched)*

**Skipped (with reason):**

- `ai-agents/wiki-vault/**` — the **entire** diff of `6aa5b1f` falls here: 36 files, all of them this
  vault. The commit is the owner committing the **2026-09-18 sync's own output** (the entry directly
  above). Step 2 excludes this path and Step 3 skips it: the vault is this procedure's *output*, never
  a source. Re-ingesting it would feed the wiki its own tail.
- No uncommitted work under `ai-agents/` outside the vault (`git status --porcelain ai-agents/` empty),
  so nothing was missed by reading committed history alone.

**Verified independently, not taken on trust from the caller:** watermark read from
`.wiki-watermark`, `HEAD` from `git rev-parse`, the file list re-derived with the Step 2 command
including its `':!ai-agents/wiki-vault/'` exclusion, and the unfiltered diff inspected to confirm
*why* the filtered list is empty. The computed delta agreed with the pre-check in every particular.

**Watermark advanced to `6aa5b1f`** so the next sync resumes past this window instead of re-examining it.

- No lint performed — an idle sync touches no page, so there is no changed-page set to lint. The vault's
  link health is as the 2026-09-18 ingest left it (199 targets, 0 broken, 28 one-way links fixed).
- 🔒 **No secrets.** Nothing was written beyond this entry and the watermark SHA.
- ⛔ **Closed nothing, moved no task file, edited no brief and no sprint plan** (ADR-033). Nothing
  committed or pushed.

---

## 2026-09-19 — ingest (sync)

- **Sync window:** `6aa5b1f` → HEAD (`ceb5454`), **2 commits** — `ceb5454` *"Sprint push"*, `016df4a`
  *"Wiki sync"*.
- **Changed source files detected:** 18 under `ai-agents/` excluding the vault; **8 ingest-worthy** after
  the Step 3 filter.
- ⚠️ **NOT an idle sync.** The two preceding invocations were no-ops; this one carried real content —
  **two tasks (`0282`, `0283`) moved `backlog/` → `done/` inside the window**, so their briefs became
  ingest-worthy for the first time.

**Ingested:**

- `ai-agents/tasks/done/0282-setup-profile-unquoted-heredoc-executes-compose-comments-as-root/brief.md`
  → **created** [[wiki/tasks/setup-profile-heredoc-root-command-execution]]
- `ai-agents/tasks/done/0283-daily-digest-of-pending-name-change-reviews/brief.md` **+**
  `ai-agents/knowledge-base/name-change-digest-runbook.md` (new file this window) → **created**
  [[wiki/tasks/name-change-daily-digest]]
- `ai-agents/sprints/plan-sprint-4.md` → **updated** [[wiki/decisions/sprint-4]] — board re-counted at
  `ceb5454`: **104 rows — 75 Done · 15 Blocked · 9 Backlog · 1 In progress · 3 Cancelled · 1 Moved;
  25 OPEN** (was 104 / 27 open at `00fe479`; **no new rows** — `0282` and `0283` flipped Done). Also
  recorded the three open follow-ups out of this track — `0285`, `0286` (Sprint 4) and `0287` (Backlog)
  — whose briefs stay unpaged per the backlog rule.
- `ai-agents/sprints/backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] — **81 rows — 57 Backlog ·
  16 Moved · 4 Done · 3 Blocked · 1 Cancelled; 60 OPEN**; the one new row is `0287`, and `0283`'s row is
  now `➡️ Moved to Sprint 4`.
- `ai-agents/knowledge-base/alert-delivery-runbook.md` → **updated** [[wiki/systems/alert-delivery]],
  [[wiki/systems/telemetry]], [[wiki/tasks/uptrace-alert-delivery-to-telegram]],
  [[wiki/tasks/alert-path-liveness-probe]], [[wiki/decisions/adr-114-admin-server-alert-relay]] — the
  three *"`0283`'s daily beat, **unbuilt**"* claims are struck as true-when-written and replaced with the
  observed state, and the *"actively misleading"* warnings are marked **live rather than anticipatory**.
- `ai-agents/tasks/done/0277-.../brief.md` and
  `ai-agents/tasks/done/0284-.../brief.md` → **read, no content change written.** Word-level diff confirms
  their only edits this window are **`0283` href repairs** (`../../backlog/0283-…` → `../0283-…`), not new
  work. Their pages were updated only where the `0283` facts changed a claim they carried.
- **Back-links:** [[wiki/tasks/profile-deploy-hardening]], [[wiki/tasks/citizenship-name-change]],
  [[wiki/tasks/internal-path-case-variant-allowlist-bypass]], [[wiki/systems/player-profile-store]] and
  `index.md` (two new entries + the `alert-delivery` entry corrected).

**Skipped (with reason):**

- `ai-agents/tasks/backlog/{0280,0285,0286,0287}-…/brief.md` — backlog briefs are not paged until done or
  cancelled (unchanged rule). Their **board rows** were recorded through the two sprint sources instead.
- `0282`'s and `0283`'s sibling `plan.md` / `review.md` / `worklog.md` — in-folder working artifacts, not
  sources (ADR-029). ⚠️ **One exception, read as EVIDENCE only and cited as such:** `0283`'s `worklog.md`
  § *OWNER-OBSERVED LIVE DELIVERY* is the sole source for the 2026-09-19 production observation, and it is
  **uncommitted** — the vault page declares that frame rather than pretending to a commit.

**🎯 The window's most load-bearing new fact, verified against the source rather than taken from the
caller:** `0283`'s digest has been **observed delivering in production, 2026-09-19** — two owner-watched
messages (deploy-time send `2026-09-18 18:33 UTC`; cron `2026-09-19 04:00 UTC`, delivered 07:00 MSK),
**both reading `Waiting for review: 0`**, in the owner-confirmed **Name Changes** topic. **The first real
(non-mocked) delivery this feature has ever produced.** Recorded on every page with **all four of its
limits intact**: ⛔ nothing about Uptrace alert delivery · ⛔ does not discharge `0274` amendment A1 ·
⏳ the second day's single message and check 12's first run are unobserved · ⛔ no non-zero count has ever
rendered. ⛔ **And it does NOT upgrade the `(agent-closed — not owner-verified)` marker.**

**Verified independently, not taken on trust from the caller:** watermark read from `.wiki-watermark`,
`HEAD` from `git rev-parse`, the 18-file list re-derived with the Step 2 command including its
`':!ai-agents/wiki-vault/'` exclusion, and the 8-file filter applied from Step 3. **The computed delta
agreed with the pre-check in every particular.**

**Flagged for human review (carried into the report):**

- 🚩 **A known-stale line in a source, deliberately NOT propagated:**
  `ai-agents/knowledge-base/alert-delivery-runbook.md` still states `0283`'s digest is *"BUILT but NOT YET
  OBSERVED ARRIVING"*. **That is false as of 2026-09-19.** The owner has been told and chose to leave it
  for now. The vault ingested the **true** state; ⛔ the runbook is outside the vault and was **not
  edited** (ADR-005).
- 🚩 **The same stale claim also sits in `plan-sprint-4.md`'s `0283` row** — *"nothing is deployed and no
  digest message has ever been sent or observed"*. Recorded on the vault page as **true when written and
  overtaken**; ⛔ the sprint plan was **not edited**.
- ✅ **No stale vault link to `tasks/backlog/0282-…` or `tasks/backlog/0283-…` was found — zero, checked
  repo-path-wise across the whole vault.** The closing producers' concern does not materialise here: the
  vault cites tasks by **ID in backticks and by `[[wiki/…]]` page link**, never by a `tasks/<board>/` path,
  so a board move cannot rot a vault link. **Nothing to repair.** The producer's count of *seven* vault
  files mentioning `0283` is confirmed and all seven are ID-only references.
- 🔧 **A previous sync's figure corrected:** the 2026-09-18 entry recorded `backlog.md` at **81 rows** as of
  `00fe479`; re-derived from that exact commit it was **80**. The row total was over by one (the Backlog
  sub-count was right). Corrected in place on the page with the correction shown.
- 🔧 **A counting-basis ambiguity made explicit** on [[wiki/decisions/sprint-4]]: the
  `(agent-closed — not owner-verified)` figure every earlier entry used is a **file-wide** count (**68** at
  `ceb5454`); counted strictly in the **status cell** it is **55 of 75 Done rows**. Both are correct — the
  page now says which basis it means.

- **Lint (Step 6, changed pages only):** 14 pages checked, **0 broken wiki-links**; the two new pages'
  **16 outbound links are all bidirectional** (6 and 10 targets, every one links back). One near-miss
  fixed: prose containing a doubled square bracket would have rendered as a wiki-link — reworded.
- 🔒 **No secrets.** Scanned both new pages for connection strings, IPs, project hostnames, bot tokens,
  chat/topic ids and key material — clean. Variable names, file paths and the cron expression only.
- ⛔ **Closed nothing, moved no task file, invoked no mover, edited no brief and no sprint plan** (ADR-033).
  **Nothing committed or pushed.**
- **Watermark advanced to `ceb5454`.**

## 2026-09-19 — ingest

**Sources (two, named by the caller — `fkit-lead`, on an owner ruling given via `AskUserQuestion`
2026-09-19/20 and relayed):**

1. `ai-agents/tasks/done/0274-profile-identity-s5-monitoring-and-creation-switch/brief.md` — an on-disk
   file, read in full.
2. 🚩 **A RELAYED, NON-FILE SOURCE, flagged as such so nobody later mistakes it for a document:** the
   read-only on-box payments verification performed by `fkit-lead` on 2026-09-19. **It is recorded in no
   committed report** — this vault entry and the pages below are its only written home. ⚠️ **Treat it as
   relayed observation, not as a citable artifact.**

**⚠️ Why this was an INGEST and not a `/fkit-wiki-sync`.** Today's work under `ai-agents/` is
**uncommitted** — roughly two dozen modified briefs plus the sprint plan. `/fkit-wiki-sync` detects
changed sources with `git log <watermark>..HEAD`, so it would have seen **none** of it while advancing
`.wiki-watermark` past a commit range that does not contain these changes. ⛔ **The watermark was
therefore NOT touched and still reads `ceb5454`.** A real sync is still owed once the owner commits.
A lint was also considered and rejected: its stale-claim check hunts **dead file/function references**,
which is not the failure here — these were stale claims about the **state of a running box**.

**Correction 1 — the payments routes are NOT failing closed.** Verified read-only on the box: a `POST`
to a deliberately non-existent sub-path under `/v1/payments/` on the **loopback** answered **404, not
503**, so the `paymentsEnabled` middleware (mounted across the whole prefix ahead of every handler)
**passed**; `YANDEX_PAYMENTS_SECRET` is **present in the running container, length 32** (⛔ **length
only — the value was never read into any log, file or transcript**); and the startup warning
`payments endpoints disabled` appears **0 times** in that container's logs.

🚨 **The limit of that evidence is stated on every page it was written to: it settles "is a non-empty
value there" and NOTHING MORE.** Not that the value is *correct*; **no real purchase was exercised**;
⚠️ **provenance UNVERIFIED — nothing shows `0014` issued a per-game key, and a 32-character placeholder
would present identically.** ⛔ **No page was made to say "payments work".**

⛔ **Deliberately NOT changed, because a producer checked and they are still true:** `POSTGRES_PASSWORD`
fails closed by design · `verifySignedPayload()` fails closed on an empty secret · the `paymentsEnabled`
middleware's own 503-on-empty behaviour.

- Updated [[tasks/yandex-payments-secret-forwarding]] — 6 edits: banner claim struck, full correction
  block added, the fail-closed paragraph scoped to *code* rather than *this box*, the Deferred-Live-Tail
  length check marked as now made (⛔ **NOT D1–D3 discharged**), `0065`'s gate rationale marked stale
  with the count left alone, and one Related line corrected.
- Updated [[tasks/yandex-payments-implementation]] — 4 edits: a correction banner after the metadata
  block, the *"the secret does not exist yet"* clause struck, and the two Related lines carrying the
  503-in-production narrative corrected.
- Updated [[systems/player-profile-store]] — 4 edits: the payments-endpoint summary, the
  *"Every payments route returns 503"* gotcha (struck with the full correction), one Related line, and
  the 2026-09-04 blanket *"UNVERIFIED"* banner amended to record that **this one statement is now
  actively DISPROVEN, not merely unverified**.
- Updated [[decisions/sprint-4]] — 3 payments edits: the `0065` row's 503 rationale, the `0195` row's
  *"a deploy today lands it empty"* clause, and the config-parity-class paragraph.
- 🚩 **Updated [[decisions/config-parity-failure-class]] — 6 edits. This page was NOT on the caller's
  list**; the producer's grep missed it and it carried the claim in five places, including the class
  table row. Also annotated the *"the configuration never arrived"* principle, and flagged the
  **unexplained provenance** of the on-box value as something someone should establish.
- Updated `index.md` — 2 edits: the profile *Current state* paragraph and the
  [[tasks/yandex-payments-secret-forwarding]] catalog line.
- ⛔ **`log.md` was NOT rewritten.** It is append-only; its historical entries carrying the old claim
  stay exactly as written, and this entry is the correction of record.

**Correction 2 — `0274` closed; one page said it could not.** [[decisions/sprint-4]]'s circular-dependency
note asserted *"`0274` cannot close without A1–A6."* `0274` closed **2026-09-19** as
`✅ Done (agent-closed — not owner-verified)` with A1, A2, A3 and A6 still deferred and that named in the
close record as an **accepted gap**; its folder now sits under `ai-agents/tasks/done/`. The claim was
struck and replaced in place. ✅ **Confirmed independently: no vault page carries a now-broken
`backlog/0274` path** — the folder move broke no link; this was a stale *claim* only.

- 🚩 **Also flagged there, not fixed:** that page's board re-count of 2026-09-19 **does not include
  `0274`'s close** — it names only `0282` and `0283` as closing in the window, and its `1 In progress`
  row was `0274`. ⛔ **Not re-counted here: the sprint plan is uncommitted and a re-count belongs to a
  sync or lint run against a committed tree.**

**Created [[tasks/profile-identity-s5-monitoring-and-creation-switch]]** — task `0274` had **no vault
page at all**, while S1 and S2 both did, and the board rule is that a task is paged once it is done.
Built from the brief only. Records: the OTEL metrics module and its *never `src/server/Logger.ts`* rule ·
`PROFILE_LOGIN_CREATE_ENABLED` and `503 creation_paused` · the junk-cleanup runbook · the
`profile-checks.sh` growth backstop · the nine live metric series that are the **first and only** evidence
the `Server.ts` wiring works · the three owner steps discharged 2026-09-19 · the alert drill and the
**defective plan fixture that cannot pass** · the circular dependency and the owner ruling on it, with the
lead's four-rule extension recorded as the **lead's application, not a separate ruling** · and all six
named accepted gaps, including 🚨 **the dashboard, monitors and channels being UI-ONLY state that
`setup-telemetry.sh` seeds nowhere**. Indexed under Tasks; **ten back-links added** so every link is
bidirectional ([[tasks/profile-identity-s1-database-rekeying]],
[[tasks/profile-identity-s2-login-and-session-token]], [[tasks/uptrace-alert-delivery-to-telegram]],
[[tasks/alert-path-liveness-probe]], [[tasks/name-change-daily-digest]], [[systems/alert-delivery]],
[[systems/telemetry]], [[systems/player-profile-store]], [[decisions/adr-113-internal-player-id]],
[[decisions/adr-114-admin-server-alert-relay]]; [[decisions/sprint-4]] links in from the corrected note).

**Totals: 2 sources · 1 page created · 8 pages updated (`index.md` included) · 10 back-links added ·
23 claim corrections.**

- ⛔ **Closed nothing, moved no task file, invoked no mover, edited no brief and no sprint plan**
  (ADR-033). **Wrote only inside `ai-agents/wiki-vault/`. Nothing committed or pushed.**
- ⛔ **`.wiki-watermark` NOT advanced — still `ceb5454`.** Today's sources are uncommitted.
- 🔒 **No secret, host, IP, DSN, token, chat id, topic id or player id was written.** The payments
  evidence is recorded as codes, counts and a length throughout.

## 2026-09-21 — ingest (sync)

- **Sync window:** `ceb5454` → HEAD (`7eebaf3`). Watermark verified against `git cat-file`; working tree
  **clean**, so this was a clean window — nothing ingest-worthy uncommitted.
- **Changed source files detected under `ai-agents/` (excluding the vault):** 39; **11 ingest-worthy**
  after the Step-3 filter (independently derived, and it matched the caller's count).
- **Reconciled against today's earlier targeted ingest, which deliberately did NOT advance the
  watermark** — so several sources in this window were already partly paged. Found **already current and
  ingested nothing new for:** `0271`, `0277`, `0283`, `0284` (all four were **link-path fixes only** in
  this window — `0274`'s folder moved `backlog/` → `done/`, nothing else changed) and
  `2026-09-17-alert-rules-a1-a6-design.md` (**same, link paths only**).
- Ingested: `ai-agents/tasks/done/0291-…/brief.md` → **created**
  [[wiki/tasks/citizenship-card-fail-closed-degraded-sdk]]
- Ingested: `ai-agents/tasks/done/0195-…/brief.md` → updated [[wiki/tasks/yandex-payments-secret-forwarding]]
  (payments-secret **provenance answered**, the D1/D2 ruling, the owner-confirmed blocker count)
- Ingested: `ai-agents/sprints/plan-sprint-4.md` → updated [[wiki/decisions/sprint-4]] (board recount at
  `7eebaf3`, `0291`'s close, **`0238`'s gate dropped**, the provenance answer)
- Ingested: `ai-agents/sprints/backlog.md` → updated [[wiki/decisions/sprint-backlog]] (recount; the two
  new rows `0288`, `0290`)
- Ingested: `ai-agents/knowledge-base/alert-delivery-runbook.md` → updated [[wiki/systems/alert-delivery]]
  (where the deferred alert rules actually went). ⚠️ **Its 2026-09-19 observed-delivery addendum was
  ALREADY paged** by the earlier targeted ingest, all five *"what this does not prove"* items included.
- Propagated (not separate sources): [[wiki/systems/player-profile-store]],
  [[wiki/tasks/citizenship-kill-switch-coverage]],
  [[wiki/tasks/profile-identity-s5-monitoring-and-creation-switch]], plus back-links added to
  [[wiki/tasks/hide-citizenship-card-flag]], [[wiki/tasks/citizenship-xp-progress-ui]],
  [[wiki/tasks/degraded-mode-ux-treatment]], [[wiki/tasks/citizen-verified-icon]] and
  [[wiki/systems/flashist-init]]. **13 pages touched, 1 created, 12 updated.**
- **Skipped, with reason:** 15 `tasks/backlog/*/brief.md` (not done — a page would be premature, and the
  filter was **deliberately NOT widened** to reach `0065`'s brief; the payments provenance was taken from
  `plan-sprint-4.md`'s dated addenda instead) · the in-folder `plan.md` / `worklog.md` / `review.md` of
  `0274`, `0277`, `0283`, `0286`, `0291`, `0273` (working artifacts, not sources).
- **Two vault errors found and corrected against the board files, not carried forward:**
  **(1)** [[wiki/tasks/profile-identity-s5-monitoring-and-creation-switch]] placed **`0288` on the Sprint 4
  board** — it is on the **Backlog** board; `0289` is the Sprint 4 one. **(2)** the `0238` **launch-gate**
  framing was live on three pages and in `index.md`; it is struck everywhere, struck **not deleted**.
- 🚩 **Flagged for a human, NOT fixed (ADR-005 — the vault may not edit a brief):** `0291`'s brief
  **contradicts itself** about the `0238` hand-off. Its `## Status` says `0238` was *not* edited and still
  records the fail-open as accepted; its `## Notes` says that bullet *is* struck and points to `0291`.
  **Verified against the file at `7eebaf3`: `## Notes` is right, `## Status` is FALSE** — `0238` was
  edited in the same commit, its bullet is struck, and it names `0291` four times. **Failure mode 4
  (self-invalidation inside one commit), arriving with a bare-style `:497` coordinate of exactly the form
  convention 10 bans.** ⚠️ **The owner's RULING is not in question** — only the brief's description of
  what was done.
- ⛔ **Closed nothing, moved no task file, invoked no mover, edited no brief and no sprint plan**
  (ADR-033). **Wrote only inside `ai-agents/wiki-vault/`. Nothing committed or pushed.**
- ✅ **`.wiki-watermark` advanced `ceb5454` → `7eebaf3`.**
- 🔒 **No secret, host, IP, DSN, token, chat id, topic id or player id was written.** The payments secret
  is recorded as a **length (32)** and a provenance **attestation** only; its value appears nowhere.

## 2026-09-22 — ingest (sync)

- **Sync window:** `7eebaf3` → HEAD (`6934226`), **4 commits**. Working tree **clean** at start; the
  caller's figures were independently re-derived and matched.
- **Changed source files detected under `ai-agents/` (excluding the vault):** 23; **5 ingest-worthy**
  after the Step-3 filter (2 done-task briefs + 3 sprint boards). ⚠️ **18 skipped, with reason:** 16
  `tasks/backlog/*/brief.md` (not done — a page would be premature; this deliberately excludes `0292`
  and `0293`, whose substance was taken from the **board** instead), and `0291`'s in-folder `review.md`
  (a working artifact, not a source).
- Ingested: `ai-agents/tasks/done/0014-yandex-catalog-registration/brief.md` → **created**
  [[wiki/tasks/yandex-catalog-registration]] — the close, the four 2026-09-22 owner rulings
  (test-purchase login **added**; cosmetics **deliberately not registered**; price unit **99 YAN, not
  rubles**, for a stated margin reason; `citizenship_ui` flag **set**), the fixed `citizenship` product
  id and its typo failure mode, the answered secret provenance, the dissolved list conflict, and the
  unconfirmed flag name/value residual.
- Ingested: `ai-agents/tasks/done/0291-…/brief.md` (modified this window) → updated
  [[wiki/tasks/citizenship-card-fail-closed-degraded-sdk]] — ✅ **the self-contradiction this vault
  flagged on 2026-09-21 is RESOLVED**: the false `## Status` paragraph was struck on an owner ruling
  (*"fix it"*). Recorded with each part's basis named separately — **end state repo-verified**,
  **ordering only AGENT-ATTESTED and git cannot establish it**, `0238` edited **hrefs only**, and the
  root cause (a stale question put to the owner).
- Ingested: `ai-agents/sprints/plan-sprint-4.md` → updated [[wiki/decisions/sprint-4]] — board recount
  at `6934226`, `0014`'s close, `0065` three → two blockers, and the **five separate 2026-09-22 rulings**
  (base re-rank · A epic-above-children · B three ranks ratified `Low` · C four labels ratified as they
  stand · D four checkups to Sprint 5 · E `0030` moved separately).
- Ingested: `ai-agents/sprints/plan-sprint-5.md` → updated [[wiki/decisions/sprint-5]] — five rows moved
  in (7 → 12), RULING D and RULING E kept apart, the declined three, `0030`'s uncarried blockers and its
  measured-but-repository-only blocker 2.
- Ingested: `ai-agents/sprints/backlog.md` → updated [[wiki/decisions/sprint-backlog]] — recount
  **85 rows / 64 open** (was 83 / 62); the two new rows `0292` and `0293` recorded in substance
  (**neither brief paged** — backlog rule); `0061`/`0238` moved-rows retargeted Sprint 4 → Sprint 5;
  `0248`/`0249`/`0250` link-path fixes only.
- **Targeted lint, three pages named by a spawned `fkit-architect` plus one I added:** the claim that
  archiving is **fully** disabled was corrected on [[wiki/decisions/adr-104-archiving-disabled]],
  [[wiki/decisions/archive-archival-strategy]], [[wiki/systems/match-logging]] and
  [[wiki/tasks/archive-endpoint-failures]] (the `0159` page, where a reader checks what that task turned
  off). ✅ **Verified in source this run, not taken on trust:** `archiveEnabled()` has exactly **two**
  consumers (`src/server/Archive.ts`, `src/client/LocalServer.ts`) and
  `src/client/JoinPrivateLobbyModal.ts`'s `checkArchivedGame()` is **not** one of them. ⚠️ **Both
  corrections to the finding were carried, neither overstated:** it fires **only for non-active lobby
  IDs**, and the destination is **our own infrastructure**, measured on the live prod deployment —
  ⛔ recorded as a **classification**, with the *"one reading, two fields, prod only, `0009` finding 1
  NOT discharged"* ceiling attached each time.
- **Second stale-claim flag cleared:** the payments **provenance-unverified** wording was struck on
  [[wiki/tasks/yandex-payments-implementation]], [[wiki/decisions/config-parity-failure-class]] and
  [[wiki/decisions/sprint-4]], and the stale *"payments have been silently 503"* sentence on
  [[wiki/tasks/citizenship-name-change]]. ⛔ **Deliberately NOT upgraded to "payments work"** — every
  page now says provenance is **owner-attested, not repo-verified**, correctness is **unproven**, and
  **no real purchase has ever been exercised.**
- **Back-links: 16 added** across [[wiki/decisions/licensing-compliance]],
  [[wiki/systems/player-profile-store]], [[wiki/tasks/citizenship-kill-switch-coverage]],
  [[wiki/tasks/hide-citizenship-card-flag]], [[wiki/tasks/yandex-payments-investigation]],
  [[wiki/tasks/yandex-payments-secret-forwarding]], [[wiki/decisions/adr-111-xp-economy-rescale]],
  [[wiki/systems/alert-delivery]], [[wiki/tasks/name-change-daily-digest]],
  [[wiki/tasks/profile-identity-s5-monitoring-and-creation-switch]],
  [[wiki/tasks/setup-profile-heredoc-root-command-execution]] and the four pages above. **Every
  wiki-link on every touched page resolves, and every one is now bidirectional** (checked
  programmatically). **Four of those one-way links were pre-existing, not created by this run.**
- **Totals: 5 sources · 1 page created · 22 pages updated (`index.md` included) · 16 back-links added.**
- ⛔ **Closed nothing, moved no task file, invoked no mover, edited no brief and no sprint plan**
  (ADR-033). **Wrote only inside `ai-agents/wiki-vault/`. Nothing committed or pushed.**
- ✅ **`.wiki-watermark` advanced `7eebaf3` → `6934226`.**
- 🔒 **No secret, host, IP, domain, DSN, token, key or credential was written.** The payments secret
  appears only as a **length (32)** and an **attestation**; the `/api/env` measurement appears only as a
  **classification** (*"own infra"*), with the host strings deliberately discarded.

## 2026-09-22 — lint (correction within the same window)

- **Correction, not a new sync.** ⛔ **`.wiki-watermark` NOT advanced — it stays `6934226`.** This
  corrects pages written by today's sync earlier, inside that same window.
- **What was wrong, and why the sync could not have known.** Today's sync reported the `0009` / `0030`
  blocker contradiction as **unresolved, the owner's call**. It had in fact been **settled earlier the
  same day**, before the synced commit. The resolution lives in `ai-agents/tasks/backlog/0030-…/brief.md`
  and `…/0009-…/brief.md` — **both under `backlog/`, which the Step-3 filter correctly skips** — and the
  two sprint plans the sync *did* read still carried the superseded flag. ⇒ **the vault reported
  faithfully what it was allowed to read.**
- ✅ **Verified against `0030`'s brief this run, not taken on relay** — search for
  `RESOLVED 2026-09-22 — THE BLOCKER COUNT STAYS`.
- **VERDICT RECORDED: `0009` does NOT block `0030`; the blocker count stays TWO.** Spawned
  `fkit-architect` verdict, **accepted by the owner** live via `AskUserQuestion` (⛔ not producer
  precedent). The reasoning was recorded in full rather than left to be re-derived: the **conditional**
  `architecture.md` §13 Q1 sentence flattened into *"Blocks"*, **a determination that was never run**;
  `0009`'s own parking reason was **destination ambiguity, since discharged**; `0030` **replaces** the
  archive POST with an S3 write, so **the arrow points the other way**; **the discriminator** is that
  citizen-gating reads `is_citizen` from the **profile server**, not upstream flares; and the
  `PlayerRecord.cosmetics` coupling is **real but non-blocking** — it changes what a record *contains*,
  never whether archival can ship.
- ⚠️ **Confidence recorded and deliberately NOT rounded up: ~90 % technical, ~70 % on intent** — ⛔ code
  cannot establish what *"Blocks"* meant to its author on 2026-08-09. **Accepted, not proven.**
- 🚩 **Recorded as a live re-derivation risk, because it was deliberately not fixed:** the owner was
  offered the correction to `ai-agents/knowledge-base/architecture.md` §13 Q1 and **DECLINED**, so the
  seeding conditional still stands there **by choice**.
- **Pages corrected — 6.** Named by the caller: [[wiki/decisions/sprint-4]] (full record, with the old
  flag kept **struck, not deleted**), [[wiki/decisions/sprint-5]], [[wiki/decisions/sprint-backlog]]
  (pointer on the `0292` row — ⛔ noting the resolution has **no bearing on `0292`**, a separate task).
  **Found by my own sweep, beyond the three named: [[wiki/index]] carried it TWICE** — in both the
  Sprint 4 and the Sprint 5 entries — **and [[wiki/systems/architecture-overview]]**, which is the
  vault's home for §13 Q1 and where the re-derivation risk now sits. ⚠️ **That page's `0008` /
  `PrivilegeRefresher` dependency on `0009` is a DIFFERENT and REAL dependency — deliberately left
  untouched.**
- ✅ **A suspicion in `0030`'s brief did NOT pan out, recorded so it is not re-checked:** it flagged
  `adr-104-archiving-disabled`, `archive-archival-strategy` and `match-logging` as *possibly* carrying
  the claim. **They do not.** Their only `0009` mention is *"`0009` finding 1 is NOT discharged"* — a
  **different and accurate** statement about the `0292` destination measurement.
- **Sweep re-run after the edits: every surviving mention carries the resolution or is struck history;
  zero live instances.** All wiki-links on the touched pages resolve and are bidirectional (one
  back-link added: `sprint-4` ↔ `architecture-overview`).
- ⛔ **Wrote only inside `ai-agents/wiki-vault/`.** ⛔ **`ai-agents/sprints/plan-sprint-4.md` and
  `plan-sprint-5.md` were NOT touched — a producer is fixing those concurrently.** ⛔ Closed nothing,
  moved no task file, invoked no mover, edited no brief. Nothing committed or pushed.
- 🔒 **No secret, host, IP, domain, DSN, token or key written.**

## 2026-09-22 — ingest (sync)

- **Sync window:** `6934226` → HEAD (`0d39e4d`). ⚠️ **Second sync of the day** — an earlier one
  advanced the watermark `7eebaf3` → `6934226` and then corrected pages within that window; this run
  covers **only what landed after it** (2 commits).
- **Changed source files detected under `ai-agents/` (vault excluded): 8. Ingest-worthy after the
  filter: 4.** ⛔ **Skipped by the filter, correctly: `0065`, `0220`, `0294`, `0295` — all four are
  `ai-agents/tasks/backlog/*/brief.md`** (a backlog brief is not a source; a page would be premature).
  **`0294`'s and `0295`'s substance was taken from the BOARDS instead**, which is where it belongs
  until they close.
- **Ingested:**
  - `ai-agents/knowledge-base/weekend-deploy-slot-runbook.md` → **created**
    [[wiki/systems/weekend-deploy-window]] (new page; the vault had **no entry of any kind** for the
    deploy window that orders eleven Sprint 4 tasks). Page type: System, per the
    `alert-delivery-runbook.md` → [[wiki/systems/alert-delivery]] precedent for an operator runbook.
  - `ai-agents/sprints/backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] — re-counted at
    `0d39e4d`: **86 rows — 62 `🔲 Backlog` · 16 `➡️ Moved` · 4 `✅ Done` · 3 `🚧 Blocked` · 1 Cancelled;
    65 OPEN** (was 85 / 64). ⚠️ **Counted by me this run, at this SHA.** One row added: **`0294`**.
  - `ai-agents/sprints/plan-sprint-5.md` → **updated** [[wiki/decisions/sprint-5]] — **13 rows, was
    12**, all `🔲 Backlog`. The sixth appended row **`0295`** is ⛔ **a NEW filing, not a move** — not
    RULING D, not RULING E; no row left Sprint 4 for it.
  - `ai-agents/sprints/plan-sprint-4.md` → **updated** [[wiki/decisions/sprint-4]]. ⚠️ **Its board
    delta this window was ALREADY COVERED** by the earlier sync (the `0009`/`0030` resolution and the
    *"`0009` was NOT edited"* correction were both already on the page — verified, not assumed). **No
    row was added, removed or re-statused after `6934226`** — established **from the diff, not
    re-counted**, since the only change is one **moved** row's cell prose. What was added is the
    window record and the cross-link.
- **Substance carried deliberately, because each is the kind of thing a summarising pass flattens:**
  - 🚨 **`PROFILE_INTERNAL_ALLOW_IPS` serves TWO callers** — the game server **and** the monitoring
    box's alert relay, mounted under `/internal/` **solely** to inherit that allowlist. A source-IP
    miss answers **403**, which **permanently and silently disables the notification channel**, and the
    variable has **no on-box persistence** ⇒ **APPEND, NEVER REPLACE.** ✅ **Both halves re-verified in
    the tree this run**, not taken from the runbook: the empty default in `setup-profile.sh`, and the
    *"solely to inherit"* wording in `alert-delivery-runbook.md`.
  - ⚠️ **`0220` §8 step 3 is recorded as ONE STEP DEFERRED, NOT as "unverified"** — steps 1–2 still
    run, and harness **T13** proves the rotation **against stubs** under `npm test` (✅ presence
    verified in the tree). ⛔ **Stubbed coverage is explicitly NOT live-box evidence**, and the page
    says so in both directions: not fully proven, not entirely unproven.
  - ⛔ **The missing rollback procedure is recorded as a DECISION, not an omission** (owner: *"Skip it
    — I know the boxes"*), **with the honest consequence kept attached**: the window's one step with
    zero prior production evidence has **no written way back**.
  - ⛔ **`0065` step 3 is out of the window** because `CITIZENSHIP_CARD_ENABLED` is a **compile-time
    `false`**. ✅ **Re-verified in `src/` this run: exactly three mentions across `src/` and
    `webpack.config.js`, no env override and no remote override**, so the button needs a source change
    **plus a second game deploy**.
- **Targeted lint on the changed pages: 0 unresolved wiki-links; back-links added so every link is
  bidirectional — 10 pages gained one** ([[wiki/systems/alert-delivery]],
  [[wiki/systems/player-profile-store]], [[wiki/systems/project-operations]],
  [[wiki/systems/telemetry]], [[wiki/decisions/adr-101-fail-soft-xp-crediting]],
  [[wiki/decisions/adr-113-internal-player-id]], [[wiki/decisions/config-parity-failure-class]],
  [[wiki/tasks/alert-path-liveness-probe]],
  [[wiki/tasks/internal-path-case-variant-allowlist-bypass]],
  [[wiki/tasks/profile-server-bring-up-runbook]]), plus the three board pages.
  **[[wiki/index]] updated in four places** — the new Systems entry and the Sprint 4 / 5 / Backlog
  entries.
- 🔒 **Secret scan on the new page: clean** — no IP, hostname, domain, URL, token or connection string.
  **Variable names, file paths, status codes and step letters only**, which is the only form in which
  the runbook's variables were allowed to appear.
- 📌 **Citations use CONTENT ANCHORS, not line numbers**, per the schema's 2026-09-10 rule — the
  caller supplied `alert-delivery-runbook.md:21` and `:39`, and they were converted to greppable
  anchors after matching the text.
- ⛔ **Wrote only inside `ai-agents/wiki-vault/`.** ⛔ Closed nothing, moved no task file, invoked no
  mover, edited no brief and no sprint plan (ADR-033). Nothing committed or pushed.
- 📌 **Page-type question RULED the same day by `fkit-lead` and recorded ON the page, not just here:**
  [[wiki/systems/weekend-deploy-window]] is a **System** page deliberately. The *"one-time window, so
  maybe a Decision page"* objection was **considered and answered** — the durable content is the
  **sequencing logic**, which the next window inherits, and the rulings live on the boards and in the
  briefs, which this page **cites rather than is**. ⛔ **Settled; a future lint must not re-type it**
  — consistency with the `alert-delivery-runbook.md` → [[wiki/systems/alert-delivery]] precedent beats
  a marginal taxonomy improvement, and re-typing would leave two operator runbooks classified
  differently for no reader benefit.
- 📌 **The source runbook's *"four deploys"* title: flagged, deliberately NOT fixed, and the flag is
  the artifact.** It is **accurate today**; what the page preserves is that it was **wrong when
  written (five)** and is right only by accident of the W8 cut. ⛔ A silently corrected number would
  hide that **this count has already drifted once.** The file is outside the vault boundary (ADR-005)
  regardless.

## 2026-09-23 — ingest (sync)

- **Sync window:** `0d39e4d` → HEAD (`b3ee5de`). 3 commits; `188d8e6` carried only vault output (the
  previous sync), so the source delta is `04221aa` + `b3ee5de`.
- **Changed source files detected under `ai-agents/` (vault excluded): 35. Ingest-worthy after the
  filter: 10.** Skipped by the filter: 15 `tasks/backlog/*/brief.md` (incl. **`0296`**, the new Sprint 5
  task) and 10 in-folder `plan.md` / `worklog.md` / `review.md` / `.png` working artifacts (moved with
  their folders). ⚠️ **`0062/worklog.md`'s new *D5 result* section and the three `review.md` files were
  READ as supporting evidence for the task pages**, not ingested as sources.
- **Ingested:**
  - `ai-agents/tasks/done/0062-forward-profile-internal-token-in-deploy/brief.md` → **created**
    [[wiki/tasks/forward-profile-internal-token]]
  - `ai-agents/tasks/done/0017-citizenship-earned/brief.md` → **created** [[wiki/tasks/citizenship-earned]]
  - `ai-agents/tasks/done/0012-personal-inbox/brief.md` → **created** [[wiki/tasks/personal-inbox]]
  - `ai-agents/sprints/plan-sprint-4.md` → **updated** [[wiki/decisions/sprint-4]] — the three closes,
    the knock-on re-points, `0032`'s stale cert blocker, the slipped window. **Re-counted at `b3ee5de`:
    106 rows — 81 Done · 11 Blocked · 4 Backlog · 1 In progress · 3 Cancelled · 6 Moved; 16 OPEN**
    (was 19). Marker: 104 mentions file-wide; **59 of 81** Done status cells. ⚠️ Counted by me this run.
  - `ai-agents/sprints/plan-sprint-5.md` → **updated** [[wiki/decisions/sprint-5]] — **14 rows, was 13**,
    all `🔲 Backlog`; `0296` recorded **from the board and its brief** (sections A/B, traps, depends on
    `0217` and `0065` §6, blocks `0065`), plus a `0030` blocker-1 note.
  - `ai-agents/knowledge-base/weekend-deploy-slot-runbook.md` → **updated**
    [[wiki/systems/weekend-deploy-window]] — window **slipped and undated**; G3 closed (the W14 watch);
    G4 closed **by half** (W0 snapshot + W15 by-hand delete; freshness-marker half unanswered); both
    certs measured live + the refused date swap; `RUNBOOK-A`–`G` namespacing and the accepted
    four-sequence collision; `0062`-D* → `0296`-A*; ruling 3 re-confirmed.
  - `ai-agents/knowledge-base/announcements-system-guide.md` → **updated** [[wiki/features/announcements]]
    (source path moved to `done/`; `0012` status).
  - `ai-agents/sprints/backlog.md` → **checked, no page change** — link-path updates only (`0062`/`0017`
    → `done/`); counts unchanged.
  - `ai-agents/tasks/done/0208-…/brief.md`, `ai-agents/tasks/done/0211-…/brief.md` → **checked, no page
    change** — link-path updates only.
- **Also updated (stale current-state claims about `0062`/`0017`/`0012`, dated notes, history kept):**
  [[wiki/decisions/config-parity-failure-class]], [[wiki/systems/player-profile-store]],
  [[wiki/tasks/profile-match-end-crediting]], [[wiki/tasks/hide-citizenship-card-flag]] (flip now
  `0065` §6's alone), [[wiki/tasks/yandex-payments-secret-forwarding]] (`0065` conditions now `0296` +
  `0195`), [[wiki/tasks/telemetry-cert-expired-renewal-cron]] and
  [[wiki/tasks/profile-le-certificate-renewal-proof]] (live cert readings, name-the-box).
- **Links fixed:** 1 path still pointing at `backlog/` — `features/announcements` → `0012` now `done/`.
  **Back-links added on 24 pages**; 3 one-way links found by the targeted lint and fixed
  (`systems/analytics` ↔ `systems/player-profile-store`, ↔ `tasks/citizenship-earned`;
  `systems/weekend-deploy-window` ↔ `tasks/citizenship-earned`). **0 unresolved links** on touched pages.
- **Verified in the tree this run:** the `deploy.sh` forwarding anchor (one match); `0211`'s rescale is
  **present in the repository** (`CITIZENSHIP_XP_THRESHOLD = 100`, `XP_PER_MATCH = 1`, en.json "100 XP")
  while `0017`'s brief still says it has not shipped — recorded as *true of production, stale about the
  repository*, flagged.
- ⚠️ **NOT done, deliberately: no `wiki/tasks/` page for `0296`.** The sync procedure skips backlog
  briefs (*"a page would be premature"*), and the prior sync applied that to `0294`/`0295`. The caller
  asked for one; returned as NEEDS-DECISION rather than overriding the procedure.
- 🔒 **Secret scan on the diff: clean** — variable names, file paths and verdict words only.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover,
  edited no brief / sprint plan / knowledge-base file. Nothing committed or pushed.

## 2026-09-24 — ingest (sync)

- **Sync window:** `b3ee5de` → HEAD (`6eeceeb`). 5 commits, all titled "Sprint push": `a27316f` (no
  `ai-agents/` source change), `571ded6`, `16f44e8`, `7daf386`, `6eeceeb`. The working tree was **clean**
  at sync time, so the window covers all of the 2026-09-23/24 work, including the four closes.
- **Changed source files detected under `ai-agents/` (vault excluded): 63. Ingest-worthy after the filter:
  17.** Skipped by the filter: 25 `tasks/backlog/*/brief.md` (incl. new `0297`, `0298`, `0299`) and 21
  in-folder `plan*.md` / `worklog.md` / `review.md` / `decision-prep-*.md` / `.patch` / `.README.md`
  working artifacts. ⚠️ The done tasks' `worklog.md` and `review.md` were **read as supporting evidence**
  for the task pages, not ingested as sources.
- **Ingested:**
  - `ai-agents/tasks/done/0064-deploy-time-config-parity-guard/brief.md` → **created** [[wiki/tasks/deploy-time-config-parity-guard]]
  - `ai-agents/tasks/done/0203-config-parity-guard-pre-arming-gate/brief.md` → **created** [[wiki/tasks/config-parity-guard-pre-arming-gate]]
  - `ai-agents/tasks/done/0253-tenure-xp-grant-for-existing-players-at-citizenship-launch-research-and-rule/brief.md` → **created** [[wiki/tasks/tenure-xp-grant]]
  - `ai-agents/tasks/done/0020-analytics-p1-ad-impression-tier/brief.md` → **created** [[wiki/tasks/analytics-p1-ad-impression-baseline]]
  - `ai-agents/sprints/plan-sprint-4.md` → **updated** [[wiki/decisions/sprint-4]] — rescope Q1–Q7, `0065` Correction 7, the four closes. **Re-counted at `6eeceeb`: 106 rows — 85 Done · 18 Moved · 3 Cancelled; 0 OPEN** (was 16). Marker: 63 of 85 Done status cells; 105 file-wide. ⚠️ Counted by me this run.
  - `ai-agents/sprints/plan-sprint-5.md` → **updated** [[wiki/decisions/sprint-5]] — **28 rows (19 Backlog · 9 Blocked), was 14**: 12 moved in + `0298` + `0297` (row 1).
  - `ai-agents/sprints/plan-sprint-6.md` → **updated** [[wiki/decisions/sprint-6]] — line-3 banner; stale selector warning struck.
  - `ai-agents/sprints/backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] — **87 rows, 66 open** (was 86 / 65); `0299` added.
  - `ai-agents/knowledge-base/weekend-deploy-slot-runbook.md` → **updated** [[wiki/systems/weekend-deploy-window]] — dated Saturday 2026-09-26; value-guard block at W12; ruling 3 lifted for `0203`; `0253` rides W3; W12 working-tree pre-check; W16; C1 resolved.
  - `ai-agents/knowledge-base/PROJECT.md` → **updated** [[wiki/systems/project-brief]] — `0065` Correction 7 and its accepted tradeoff.
  - `ai-agents/knowledge-base/analytics-event-reference.md` → **updated** [[wiki/systems/analytics]] — *Ad Events* and *Tenure Grant Events* sections.
  - `ai-agents/knowledge-base/conventions/sprint-status-vocabulary.md` and `.../durable-citation-anchors.md` → **updated** [[wiki/systems/agent-conventions]] (conventions 11 and 12; count 10 → 12).
  - `ai-agents/knowledge-base/decisions/adr-112-free-xp-grants-capped-server-clamped-acked-once-per-account.md` → **updated** [[wiki/decisions/adr-112-free-xp-grants]] (source change was two link paths only; page gained the build + risk-timing note from `0253`).
  - `ai-agents/knowledge-base/reports/2026-09-14-0253-tenure-xp-grant-findings.md` → **checked, no page change** (link path only).
  - `ai-agents/tasks/done/0062-…/brief.md`, `ai-agents/tasks/done/0270-…/brief.md` → **checked, no page change** (link path only).
- **Also updated (stale current-state claims, dated notes, history kept):** [[wiki/decisions/config-parity-failure-class]], [[wiki/decisions/adr-108-active-sprint-pointer]] (✅ `select-active` **run read-only this sync** → Sprint 4), [[wiki/tasks/yandex-payments-secret-forwarding]], [[wiki/tasks/forward-profile-internal-token]], [[wiki/tasks/profile-identity-s1-database-rekeying]], [[wiki/tasks/profile-identity-s5-monitoring-and-creation-switch]], [[wiki/tasks/citizenship-earned]], [[wiki/systems/player-profile-store]]. [[wiki/index]]: 4 new Tasks entries, 12 entries annotated, one sub-line under Sprint 4.
- **Verified in the tree this run:** `git status` clean at start; `0253`'s route, `0020`'s `AD_INTERSTITIAL` and `0064`'s `run_config_value_guard` are all in `HEAD`; `CITIZENSHIP_CARD_ENABLED: false`; no `--enforce` in `deploy.sh` / `build-deploy-profile.sh` / `package.json`; conventions `README.md` catalog lists 10 of 12.
- **Targeted lint on the 32 touched pages:** 0 broken links; **5 one-way links found and fixed** (2 pre-existing: `container-log-retention`→`player-profile-store`, `project-brief`→`adr-111`; 3 from this run's own edits); back-links added on 25 pages (24 existing + one new page). 0 unresolved index links.
- 🔒 **Secret scan on the diff and new pages: clean** — no IP, URL, domain, connection string or hex secret.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. Nothing committed or pushed.

## 2026-09-25 — ingest (sync)

- **Sync window:** `6eeceeb` → HEAD (`2df6bbf`). 1 commit, "Sprint push"; tree clean at sync time. It also
  carries the previous sync's vault edits, now committed.
- **Changed source files detected under `ai-agents/` (vault excluded): 17. Ingest-worthy after the filter:
  11.** Skipped: 6 `tasks/backlog/*/brief.md` (`0008`, `0018`, `0248`, `0249`, `0297`, `0299` — price wording).
- **Ingested:**
  - `ai-agents/knowledge-base/decisions/adr-108-owner-set-active-sprint-pointer.md` → **updated** [[wiki/decisions/adr-108-active-sprint-pointer]] — Status now *superseded in part by fkit ADR-047*; superseded / not-superseded table; the 2026-09-08 amendment stands.
  - `ai-agents/knowledge-base/decisions/adr-102-privilege-refresher-fails-open.md` → **updated** [[wiki/decisions/adr-102-privilege-refresher-fails-open]] — 249 Yan price note; decision unchanged.
  - `ai-agents/tasks/done/0014-yandex-catalog-registration/brief.md` → **updated** [[wiki/tasks/yandex-catalog-registration]] — the 2026-09-25 re-price, 99 YAN kept as history.
  - `ai-agents/knowledge-base/PROJECT.md` → **updated** [[wiki/systems/project-brief]] — paid path 249 Yan.
  - `ai-agents/sprints/plan-sprint-4.md` → **updated** [[wiki/decisions/sprint-4]] — price only; **re-counted, unchanged: 106 rows, 0 open.**
  - `ai-agents/sprints/backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] — `0248` row price only; **re-counted, unchanged: 87 rows, 66 open.**
  - `ai-agents/sprints/plan-index.md` → **updated** [[wiki/decisions/product-strategy]] — stale ADR-108 note struck; links into `done/`; Sprint 4b/4c rows; `cancelled-tasks.md` recorded as deleted 2026-04-21.
  - `ai-agents/knowledge-base/conventions/README.md` → **updated** [[wiki/systems/agent-conventions]] — catalog now lists 12 (8 scaffold + 4 project); the previous sync's flag **resolved**.
  - `ai-agents/knowledge-base/weekend-deploy-slot-runbook.md` → **updated** [[wiki/systems/weekend-deploy-window]] — the "uncommitted" wording is corrected at source; the previous sync's flag **resolved**.
  - `ai-agents/knowledge-base/mentor-monetization-analytics-spec.md` → **updated** [[wiki/tasks/monetization-analytics-spec]] — `price_rubles` naming note (nothing renamed).
  - `ai-agents/knowledge-base/geoconflict-producer-knowledge-base.md` → **checked, no page change** — price only, and neither page sourcing it ([[wiki/systems/project-operations]], [[wiki/systems/producer-workflow]]) states the price.
- **Also updated:** [[wiki/tasks/analytics-p1-citizenship-funnel]], [[wiki/tasks/analytics-p1-ad-impression-baseline]] (the old 99-ruble figure annotated). [[wiki/index]]: 5 entries annotated.
- **Targeted lint on 12 touched pages:** 0 broken links; 5 one-way links (all from this run's edits, all to [[wiki/tasks/yandex-catalog-registration]]) found and fixed. 0 unresolved index links.
- 🔒 **Secret scan on the diff: clean.**
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. Nothing committed or pushed.

## 2026-09-25 — manual redaction (not a sync)

- On an owner ruling (live via `AskUserQuestion` in the lead session, relayed): removed the owner's Yandex test-account username from the vault — **1 occurrence**, in [[wiki/tasks/yandex-catalog-registration]] (a quoted owner statement), replaced with *"[the owner's test account]"* (removed, not struck). Vault-wide grep afterwards: 0 occurrences. Watermark not moved. Nothing committed.

## 2026-09-26 — ingest (sync)

- **Sync window:** `2df6bbf` → HEAD (`8f1f76b`). 4 commits (`28befdf`, `f67c2dd`, `e646362` "DEPLOY prod: bump version to 0.0.152", `8f1f76b`); tree clean at sync time.
- **Changed source files detected under `ai-agents/` (vault excluded): 80. Ingest-worthy after the filter: 41** (5 knowledge-base, 5 sprint boards, 31 done briefs). Skipped by the filter: 28 `tasks/backlog/*/brief.md` (incl. new **`0300`** — recorded from the board, not paged) and 10 in-folder `plan.md` / `worklog.md` / `review.md` working artifacts (mostly moved with their folders). `ai-agents/sprints/plan-sprint-4.md` shows as changed only because the board **moved** to `sprints/done/`; ingested once, at its new path.
- **Ingested:**
  - `ai-agents/tasks/done/0061-investigate-prod-telegram-feedback-delivery-failure/brief.md` → **created** [[wiki/tasks/feedback-telegram-delivery-failure]]
  - `ai-agents/tasks/done/0217-profile-p2-wire-game-server-to-profile-box/brief.md` → **created** [[wiki/tasks/profile-p2-wire-game-server]]
  - `ai-agents/tasks/done/0220-profile-p5-secret-persistence-and-value-parity/brief.md` → **created** [[wiki/tasks/profile-secret-persistence-value-parity]] (RUNBOOK-G sentence carried verbatim)
  - `ai-agents/tasks/done/0266-profile-identity-internal-player-id-platform-logins-login-endpoint/brief.md` → **created** [[wiki/tasks/profile-identity-epic]]
  - `ai-agents/tasks/done/0272-profile-identity-s3-game-server-resolve-and-credit-by-player-id/brief.md` → **created** [[wiki/tasks/profile-identity-s3-game-server-resolve-and-credit]]
  - `ai-agents/tasks/done/0273-profile-identity-s4-client-login-session-and-bearer-token/brief.md` → **created** [[wiki/tasks/profile-identity-s4-client-login-session]]
  - `ai-agents/tasks/done/0295-measure-the-game-prod-egress-ip-and-append-it-to-the-profile-internal-allowlist/brief.md` → **created** [[wiki/tasks/game-prod-egress-ip-allowlist]] (method only; no address anywhere)
  - `ai-agents/knowledge-base/weekend-deploy-slot-runbook.md` → **updated** [[wiki/systems/weekend-deploy-window]] — THE WINDOW RAN: W0–W14 results table, W16 Sprint 4 close, findings F-A…F-E (no fix decided for any), still-owed list; the 2026-09-25 keep-the-ping-URL reversal; the old *"expect `alerting: no`"* and *"W12 zero evidence"* claims annotated, not deleted.
  - `ai-agents/sprints/done/plan-sprint-4.md` → **updated** [[wiki/decisions/sprint-4]] — closed 2026-09-26 (agent-closed); **re-counted at `8f1f76b`: 106 rows — 85 Done · 18 Moved · 3 Cancelled; 0 open** (unchanged); Source path moved to `done/`. Only other board change: the `0014` row's test-account redaction.
  - `ai-agents/sprints/plan-sprint-5.md` → **updated** [[wiki/decisions/sprint-5]] — **re-counted: 28 rows — 7 Done · 15 Backlog · 6 Blocked; 21 open** (was 19 Backlog · 9 Blocked, 28 open); banner still `🔲 Backlog` — not started. ⚠️ Counted by me this run.
  - `ai-agents/sprints/backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] — **88 rows, 67 open** (was 87 / 66); `0300` recorded from the board and its brief.
  - `ai-agents/knowledge-base/PROJECT.md` → **updated** [[wiki/systems/project-brief]] — the source's earned-path line corrected 2026-09-25 (1,000/10 → 100/1, ADR-111); dated note that the rescale and crediting are now in production, card still off.
  - `ai-agents/knowledge-base/decisions/adr-108-…`, `…/adr-114-…`, `ai-agents/knowledge-base/reports/2026-09-17-alert-rules-a1-a6-design.md`, `ai-agents/sprints/plan-index.md`, `ai-agents/sprints/plan-sprint-6.md` → **checked, no page change** — link paths only (`plan-sprint-4.md` → `done/`, `0061`/`0217` → `done/`).
  - `ai-agents/tasks/done/{0012,0014,0021,0062,0067,0182,0195,0206,0208,0211,0215,0222,0227,0241,0253,0270,0271,0274,0275,0276,0277,0282,0283,0284}/brief.md` → **checked, no page change** — link-path updates only (plus `0014`'s test-account redaction, already applied to the vault by the 2026-09-25 manual redaction).
- **Also updated (stale current-state claims, dated notes, history kept):** [[wiki/systems/player-profile-store]] (game server wired, credits + logins landing, F-A/F-B/F-C), [[wiki/features/feedback-button]] (delivery gotcha, `0300`), [[wiki/decisions/adr-112-free-xp-grants]] and [[wiki/tasks/tenure-xp-grant]] (🚨 claim-on-behalf risk OPEN from W3, 2026-09-26), [[wiki/decisions/adr-113-internal-player-id]], [[wiki/tasks/forward-profile-internal-token]] (`0296` A1–A4 ran), [[wiki/tasks/profile-match-end-crediting]], [[wiki/tasks/credit-participation-xp-elimination-or-match-end]], [[wiki/tasks/deploy-time-config-parity-guard]] and [[wiki/decisions/config-parity-failure-class]] (first real report-only prod run at W12), [[wiki/tasks/internal-path-case-variant-allowlist-bypass]] (11/11 → 403 re-run), [[wiki/systems/alert-delivery]], [[wiki/tasks/uptrace-alert-delivery-to-telegram]], [[wiki/decisions/incident-2026-08-22-public-lobbies-outage]] (`0061` closed). [[wiki/index]]: 7 new Tasks entries; 6 entries annotated (Sprint 4 no longer "THE ACTIVE SPRINT").
- **Targeted lint on 38 touched pages (+ `index.md`):** 0 broken wiki-links; 0 unresolved index links; every vault page has an index entry. **26 one-way links found and fixed** (all involving this run's new pages or new links). Moved-path sweep: every backtick `ai-agents/…` path in pages + index checked against the tree — only `sprints/plan-sprint-4.md` was broken (fixed on [[wiki/decisions/sprint-4]]'s Source line; one historical mention inside a struck note left as written); `sprints/.active-sprint` is an intentionally never-created file (ADR-108), not a defect. No vault page linked the moved `backlog/` task paths.
- 🔒 **Secret scan on the diff and new pages: clean** — no IP, URL, connection string, hex secret or test-account name; the egress address and image IDs deliberately omitted.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. Nothing committed or pushed.

## 2026-09-26 — ingest (sync)

- **Sync window:** `8f1f76b` → HEAD (`2177ea6`). 5 commits (`3386b90` the citizenship flip, `50eadad` "Sprint push", `917e571` / `5b3e6ec` "DEPLOY prod: bump version to 0.0.153 / 0.0.154", `2177ea6` "Sprint push"); tree clean at sync time.
- **Changed source files detected under `ai-agents/` (vault excluded): 69. Ingest-worthy after the filter: 19** (1 knowledge-base, 5 sprint boards, 13 done briefs). Skipped by the filter: 37 `tasks/backlog/*/brief.md` paths (incl. new **`0301`–`0318`**, recorded from the boards, not paged; and the pre-move `backlog/` paths of `0018`/`0065`, ingested at their `done/` paths) and 13 in-folder `plan.md` / `worklog.md` / `review.md` working artifacts. ⚠️ The four newly closed tasks' `worklog.md` files were **read as supporting evidence** for their pages, not ingested as sources.
- **Ingested:**
  - `ai-agents/tasks/done/0065-citizenship-paid-live-verification/brief.md` → **created** [[wiki/tasks/citizenship-go-live]]
  - `ai-agents/tasks/done/0018-citizenship-paid/brief.md` → **created** [[wiki/tasks/citizenship-paid]]
  - `ai-agents/tasks/done/0238-validate-citizenship-ui-kill-switch-in-a-real-build-launch-gate/brief.md` → **created** [[wiki/tasks/citizenship-kill-switch-launch-check]]
  - `ai-agents/tasks/done/0296-after-deploy-production-checks-profile-token-earned-citizenship-inbox/brief.md` → **created** [[wiki/tasks/after-deploy-production-checks]]
  - `ai-agents/sprints/plan-sprint-5.md` → **updated** [[wiki/decisions/sprint-5]] — renamed *Citizenship Launch*, started (`🔄 In progress — 2026-09-26`), 16 rows moved to Sprint 6, four closes. **Re-counted at `2177ea6`: 28 rows — 11 Done · 16 Moved · 1 Backlog; 1 open (`0297`).** ⚠️ Counted by me this run.
  - `ai-agents/sprints/plan-sprint-6.md` → **updated** [[wiki/decisions/sprint-6]] — renamed *Full F2P Loop & Social Features*; 16 rows in, 17 new briefs, `0248`/`0250` pulled in, four re-ranks. **Re-counted: 36 rows — 32 Backlog · 4 Blocked; all open** (was 5).
  - `ai-agents/sprints/backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] — **93 rows, 70 open** (was 88 / 67); `0304`–`0306`, `0309`, `0310` added; `0248`, `0250` moved out.
  - `ai-agents/sprints/done/plan-sprint-4.md` → **updated** [[wiki/decisions/sprint-4]] — link paths + eight moved rows repointed to Sprint 6; **re-counted, unchanged: 106 rows, 0 open.**
  - `ai-agents/sprints/plan-index.md` → **updated** [[wiki/decisions/product-strategy]] — active sprint is Sprint 5; both renames; F2P items now Sprint 6.
  - `ai-agents/knowledge-base/weekend-deploy-slot-runbook.md` → **updated** [[wiki/systems/weekend-deploy-window]] — appended *Second game deploy*: `0.0.153` never served, `0.0.154` live, finding **F-F** (cause unknown, no owning task), W15 filter now `0.0.152` + `0.0.154`, `0268` clock.
  - `ai-agents/tasks/done/{0012,0014,0017,0061,0062,0195,0217,0253,0291}/brief.md` → **checked, no page change from the source** — link-path updates only (`backlog/` → `done/` for `0065`/`0238`/`0296`). Their pages that carried stale current-state claims were annotated below.
- **Also updated (stale pre-launch claims, dated banners, history kept):** [[wiki/tasks/hide-citizenship-card-flag]], [[wiki/tasks/citizenship-kill-switch-coverage]], [[wiki/tasks/citizenship-card-fail-closed-degraded-sdk]], [[wiki/tasks/yandex-catalog-registration]], [[wiki/tasks/citizenship-earned]], [[wiki/tasks/personal-inbox]], [[wiki/features/announcements]], [[wiki/systems/player-profile-store]], [[wiki/tasks/yandex-payments-implementation]], [[wiki/tasks/yandex-payments-secret-forwarding]], [[wiki/tasks/forward-profile-internal-token]], [[wiki/tasks/tenure-xp-grant]], [[wiki/decisions/adr-112-free-xp-grants]], [[wiki/systems/analytics]], [[wiki/tasks/analytics-p1-citizenship-funnel]], [[wiki/tasks/citizenship-name-change]], [[wiki/tasks/citizenship-xp-progress-ui]], [[wiki/systems/project-brief]]. [[wiki/index]]: 4 new Tasks entries; 24 entries annotated. [[wiki/decisions/product-strategy]]: one exact-duplicate Related line removed.
- **Verified in the tree this run:** `git status` clean at start; `CITIZENSHIP_CARD_ENABLED: true` in `src/client/flashist/FlashistFacade.ts`; `3386b90` touches only that file, its test and `0065`'s worklog.
- **Targeted lint on 34 pages (+ `index.md`):** 0 broken wiki-links; 0 unresolved index links; every vault page indexed. **33 one-way links found and fixed** (all involving this run's new pages or new banners). **Moved-path sweep:** no vault page or index line cited `backlog/` paths for `0065`, `0018`, `0238` or `0296` — nothing to repoint; the only unresolved backtick paths are the two known ones (`sprints/.active-sprint`, intentional per ADR-108; `sprints/plan-sprint-4.md` inside a struck historical note).
- 🔒 **Secret scan on the diff and new pages: clean** — no IP, URL, connection string, hex secret, account id prefix, game id or image tag.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. Nothing committed or pushed.

## 2026-09-26 — ingest (sync)

- **Sync window:** `2177ea6` → HEAD (`899df29`). 4 commits (`fd288d3` "Wiki sync" — vault only, no source change; `9fc8dce`, `2cec601`, `899df29` "Sprint push"); tree clean at sync time (per the caller, and `git status` showed no changes at start).
- **Changed source files detected under `ai-agents/` (vault excluded): 24. Ingest-worthy after the filter: 10** (2 knowledge-base, 6 sprint boards, 2 done briefs). Skipped by the filter: 14 `tasks/backlog/*/brief.md` (`0001`, `0026`, `0029`, `0030`, `0032`, `0213`, `0219`, `0221`, `0234`, `0285`, `0286`, `0289`, `0297`, `0298` — backlog briefs are not paged; their board moves recorded from the boards). `plan-sprint-5.md` was **renamed and modified** (moved to `sprints/done/`), so it was ingested once, at its new path.
- **Ingested:**
  - `ai-agents/sprints/done/plan-sprint-5.md` → **updated** [[wiki/decisions/sprint-5]] — ✅ **closed 2026-09-26 by `/fkit-sprint-done` (agent-closed — not owner-verified)**; `0297` moved to the bottom of Sprint 6 on an owner ruling (*"Move it to the bottom of Sprint 6"*), superseding the 2026-09-23 row-1 ruling. **Re-counted at `899df29`: 28 rows — 11 Done · 17 Moved; 0 open** (was 1 open). Status line and Source path updated; the old "ACTIVE SPRINT" block struck as history. ⚠️ Counted by me this run.
  - `ai-agents/sprints/plan-sprint-6.md` → **updated** [[wiki/decisions/sprint-6]] — `0297` appended last (rank 34). **Re-counted: 37 rows — 33 Backlog · 4 Blocked; all open** (was 36). Still `🔲 Backlog`, not started. "Active sprint is Sprint 5" line struck.
  - `ai-agents/sprints/plan-index.md` → **updated** [[wiki/decisions/product-strategy]] — **no sprint is active**; Sprint 5 closed, in `done/`; Sprint 6 not started. Three "Sprint 5 active" claims struck.
  - `ai-agents/sprints/backlog.md` + `ai-agents/sprints/sprint-backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] — `0026` and `0029` moved from `sprint-backlog.md` to `backlog.md` as `🔲 Backlog` (two owner rulings; a narrow two-task exception to the 2026-09-08 no-flatten ruling). **`backlog.md` re-counted: 95 rows, 72 open** (was 93 / 70). **`sprint-backlog.md`: 25 rows — 21 No sprint · 2 Parked · 2 Moved.** ⚠️ The source says "21 are still open here"; how it counts the 2 Parked rows is not stated — recorded, not resolved.
  - `ai-agents/knowledge-base/decisions/adr-108-owner-set-active-sprint-pointer.md` → **updated** [[wiki/decisions/adr-108-active-sprint-pointer]] — link path only at source; added a dated path note (board now in `sprints/done/`, no sprint active) and fixed the stale "pre-scoped open plan" Related line.
  - `ai-agents/sprints/done/plan-sprint-4.md` → **checked, no page change** — link paths only (`plan-sprint-5.md` → `done/`; one `0250` link corrected `done/` → `backlog/`; no vault page cited the wrong `0250` path). Counts unchanged.
  - `ai-agents/knowledge-base/weekend-deploy-slot-runbook.md`, `ai-agents/tasks/done/0065-…/brief.md`, `ai-agents/tasks/done/0295-…/brief.md` → **checked, no page change from the source** — link paths only (`plan-sprint-5.md` → `done/`).
- **Also updated (caller-requested stale-claim and old-path sweep):** [[wiki/decisions/adr-105-compact-maps-out-of-rotation]] (old path annotated; `0026` now on `backlog.md`, still unscheduled), [[wiki/tasks/citizenship-paid]], [[wiki/tasks/yandex-payments-secret-forwarding]], [[wiki/systems/weekend-deploy-window]] (`0297` ~~Sprint 5~~ → Sprint 6). [[wiki/index]]: 6 entries annotated (sprint-5, sprint-6, product-strategy, sprint-backlog, adr-108, adr-105).
- **Old-path sweep:** 5 vault files mentioned `plan-sprint-5.md` — `log.md` (append-only history, left as written) and 4 pages ([[wiki/decisions/sprint-5]], [[wiki/decisions/adr-108-active-sprint-pointer]], [[wiki/decisions/adr-105-compact-maps-out-of-rotation]], [[wiki/decisions/sprint-backlog]]), all fixed or annotated with the `sprints/done/` path. No vault page used it as a live link; all were backtick paths or bare filenames.
- **Targeted lint on 9 touched pages (+ `index.md`):** 0 broken wiki-links; 0 unresolved index links; 0 one-way links (no new link targets were added).
- 🔒 **Secret scan on the diff: clean** — no IP, URL, connection string or hex secret.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. Nothing committed or pushed.

## 2026-09-28 — ingest (sync)

- **Sync window:** `899df29` → HEAD (`68303d5`). 4 commits (`f2edd3d`, `b72fad8` "Sprint push"; `390c4b4` "Sprint 6: ship 0307, 0302, 0312, 0313, 0315; park 0308; file 0319/0320"; `68303d5` "Sprint 6: ship 0327, 0322, 0326, 0328, 0329, 0330; file 0332-0336; ADR-115"). Spawned by `fkit-lead` after the owner committed (owner ruling *"Wait, sync after I commit"*). Tree clean at sync start.
- **Changed source files detected under `ai-agents/` (vault excluded): 134. Ingest-worthy after the filter: 43** (6 knowledge-base incl. 2 decisions, 4 reports, 6 sprint boards, 27 done briefs). Skipped by the filter: 36 `tasks/backlog/*` paths (briefs of open tasks incl. new `0319`–`0336`, recorded from the boards, not paged; plus `0250`/`0289`/`0308`/`0325` plans/worklogs and the `0325` helper `s0-hmac-check.mjs`) and 55 working artifacts in `tasks/done/` folders (54 `plan.md` / `worklog.md` / `review.md` + `0203`'s `decision-prep-2026-09-23.md`). ⚠️ The closed tasks' `worklog.md` files were **read as supporting evidence** (owner rulings, evidence, not-verified lists), not ingested as sources — the done briefs carry no outcome sections.
- **Ingested — 20 new task pages:**
  - `ai-agents/tasks/done/0307-…/brief.md` + `ai-agents/knowledge-base/reports/2026-09-26-0307-player-name-path-security-review.md` → **created** [[wiki/tasks/player-name-path-security-review]]
  - `ai-agents/tasks/done/0312-…/brief.md` → **created** [[wiki/tasks/name-change-operator-decide-command]]
  - `ai-agents/tasks/done/0313-…/brief.md` → **created** [[wiki/tasks/name-change-decision-resets-notify-limit]]
  - `ai-agents/tasks/done/0314-…/brief.md` → **created** [[wiki/tasks/name-change-dismiss-and-clear]]
  - `ai-agents/tasks/done/0315-…/brief.md` → **created** [[wiki/tasks/name-change-digest-pending-list]]
  - `ai-agents/tasks/done/0316-…/brief.md` → **created** [[wiki/tasks/name-change-approved-message-wording]]
  - `ai-agents/tasks/done/0311-…/brief.md` → **created** [[wiki/tasks/remove-game-name-from-player-texts]]
  - `ai-agents/tasks/done/0317-…/brief.md` + `ai-agents/knowledge-base/reports/2026-09-27-0317-approved-name-in-matches.md` → **created** [[wiki/tasks/approved-name-in-matches-investigation]]
  - `ai-agents/tasks/done/0321-…/brief.md` → **created** [[wiki/tasks/start-screen-approved-name-lock]]
  - `ai-agents/tasks/done/0322-…/brief.md` → **created** [[wiki/tasks/approved-name-in-multiplayer-matches]]
  - `ai-agents/tasks/done/0302-…/brief.md` → **created** [[wiki/tasks/private-lobby-citizen-perk]]
  - `ai-agents/tasks/done/0303-…/brief.md` → **created** [[wiki/tasks/citizenship-restart-prompt]]
  - `ai-agents/tasks/done/0327-…/brief.md` → **created** [[wiki/tasks/private-lobby-close-leaves-lobby]]
  - `ai-agents/tasks/done/0326-…/brief.md` → **created** [[wiki/tasks/citizenship-card-newest-profile-read]]
  - `ai-agents/tasks/done/0318-…/brief.md` + `ai-agents/knowledge-base/reports/2026-09-28-0318-citizenship-card-vanishes.md` → **created** [[wiki/tasks/citizenship-card-vanishes-investigation]] (the wiki ingest `0318`'s close note listed as still owed)
  - `ai-agents/tasks/done/0328-…/brief.md` → **created** [[wiki/tasks/platform-degraded-analytics-event]]
  - `ai-agents/tasks/done/0329-…/brief.md` → **created** [[wiki/tasks/citizenship-card-late-recovery-recheck]]
  - `ai-agents/tasks/done/0330-…/brief.md` → **created** [[wiki/tasks/sdk-loader-download-retry]]
  - `ai-agents/tasks/done/0285-…/brief.md` + `ai-agents/knowledge-base/alert-delivery-runbook.md` → **created** [[wiki/tasks/uptrace-channel-state-check]]
  - `ai-agents/tasks/done/0298-…/brief.md` → **created** [[wiki/tasks/config-parity-guard-arm-enforce]]
- **Ingested — decisions and boards:**
  - `ai-agents/knowledge-base/decisions/adr-115-approved-name-in-matches-runs-at-adr-103-trust-level.md` → **created** [[wiki/decisions/adr-115-approved-name-in-matches]] (function names cited instead of the source's `file:line`, per the vault citation rule)
  - `ai-agents/knowledge-base/decisions/adr-103-identity-trust-seam-client-asserted-yandex-id.md` → **updated** [[wiki/decisions/adr-103-identity-trust-seam]] (one Related line at source: ADR-115 widens the seam to a third user)
  - `ai-agents/sprints/plan-sprint-7.md` → **created** [[wiki/decisions/sprint-7]] — **11 rows, all open (8 Backlog · 3 Blocked)**; not started, no name, no goal
  - `ai-agents/sprints/plan-sprint-6.md` → **updated** [[wiki/decisions/sprint-6]] — **in progress since 2026-09-26; re-counted at `68303d5`: 46 rows — 20 Done · 16 Backlog · 5 Blocked · 5 Moved; 21 open** (was 37, all open)
  - `ai-agents/sprints/backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] — **99 rows, 74 open** (was 95 / 72); `0319`, `0320` added; `0326`, `0327` moved to Sprint 6
  - `ai-agents/sprints/plan-index.md` → **updated** [[wiki/decisions/product-strategy]] — Sprint 6 active; Sprint 7 listed
  - `ai-agents/sprints/done/plan-sprint-4.md`, `ai-agents/sprints/done/plan-sprint-5.md` → **updated** [[wiki/decisions/sprint-4]], [[wiki/decisions/sprint-5]] — link repoints only (moved rows → Sprint 7; Sprint 5 close-ruling addendum); counts unchanged (106 / 0 open; 28 / 0 open). ⚠️ Counted by me this run.
- **Ingested — knowledge-base docs and the remaining report:**
  - `ai-agents/knowledge-base/analytics-event-reference.md` → **updated** [[wiki/systems/analytics]] — `Session:PlatformInitTimeout` **once per boot (latched)**, not per stage; new `Session:PlatformDegraded:{Cause}`, `Session:PlatformRecovered`, `Session:SdkLoaderRetry:{Outcome}`, `Citizenship:RestartPrompt:*`, `LockedFeature:Tap:PrivateLobby`, the `private_lobbies` flag; `Citizenship:Earned:XP` dormant
  - (same sources) → **updated** [[wiki/systems/flashist-init]] — the loader download is now retried (`0330`), `init()` still never is; a late recovery re-checks the citizenship card (`0329`); every match exit is a full reload
  - `ai-agents/knowledge-base/name-change-digest-runbook.md` → **updated** [[wiki/tasks/name-change-daily-digest]] and [[wiki/tasks/citizenship-name-change]] (follow-ups banner; residual (b) re-stated STILL OPEN; residual (c) changed; ruling (b) superseded)
  - `ai-agents/knowledge-base/reports/2026-09-27-0250-authenticated-profile-read-design.md` → **updated** [[wiki/systems/player-profile-store]] (dated note; `0250` is 🚧 Blocked, not paged) — four paid-state leak channels, owner rulings D1–D5, S1 built, S3b waits on `0325`
  - `ai-agents/knowledge-base/weekend-deploy-slot-runbook.md` → **updated** [[wiki/systems/weekend-deploy-window]] — W12 checkboxes describe the window as it ran; later deploys armed by `0298`
  - `ai-agents/tasks/done/0049-…/brief.md` → **updated** [[wiki/tasks/degraded-mode-ux-treatment]] — "no active SDK retry" NARROWED by owner ruling D-1 (downloads only; `init()` still never)
  - `ai-agents/tasks/done/{0064,0203}/brief.md` → **updated** [[wiki/tasks/deploy-time-config-parity-guard]], [[wiki/tasks/config-parity-guard-pre-arming-gate]] (+ [[wiki/decisions/config-parity-failure-class]]) — link paths at source; dated "armed by `0298`" note added
  - `ai-agents/tasks/done/{0061,0217,0238,0296}/brief.md` → **checked, no page change** — link-path updates only (`0285`/`0298` → `done/`)
- **Also updated (back-links and stale current-state claims, history kept):** [[wiki/systems/alert-delivery]] (check 13; stale "0285/0289 sit on Sprint 5" line struck), [[wiki/tasks/alert-path-liveness-probe]] (residual 1 closed in code), [[wiki/systems/telemetry]], [[wiki/tasks/citizen-verified-icon]] (permission use on `0302`; R3 widened by ADR-115). [[wiki/index]]: 22 new entries (2 decisions, 20 tasks); 20 entries annotated.
- **Targeted lint on 57 touched pages (+ `index.md`):** 0 broken wiki-links (full vault also 0); every vault page indexed. **53 one-way links found and fixed** (all involving this run's new pages or new links); one auto-written back-link description was wrong and corrected by hand.
- **Old-path sweep (caller-requested):** every `tasks/backlog/NNNN…` reference in wiki pages and `index.md` checked against the tree — **10 references, all to tasks still in `backlog/`; nothing to repoint.** No vault page cited a `backlog/` path for any task closed in this window.
- 🔒 **Secret scan on the diff and new pages: clean** — no IP, URL, connection string, hex secret, host, token, player id or name. The runbooks' loopback address and box paths deliberately omitted.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. Nothing committed or pushed.

## 2026-09-30 — ingest (sync)

- **Sync window:** `68303d5` → HEAD (`b434732`). 12 commits (`789ebd3` … `b434732`, mostly "Sprint push", plus `00825f0` "DEPLOY prod: bump version to 0.0.155"). Spawned by `fkit-lead` after the owner ran `/fkit-wiki-sync`. ⚠️ **The lead's brief said tonight's Sprint 6 close / Sprint 7 start / briefs `0342`–`0350` were UNCOMMITTED; at sync time they were all COMMITTED in `b434732`** (`git status` clean outside the vault; the Sprint 6 board's move to `sprints/done/` is in that commit as a rename-with-edits). So they were in scope and were ingested.
- **Changed source files detected under `ai-agents/` (vault excluded): 88. Ingest-worthy after the filter: 29** (5 knowledge-base incl. 3 decisions, 8 sprint boards — the Sprint 6 board's old and new paths counted once — and 16 done briefs). Skipped by the filter: 47 `tasks/backlog/*` paths (open briefs, incl. new `0337`–`0350` — recorded from the boards, not paged; plus `0297`/`0325`/`0308` worklogs and plans) and 11 working artifacts in `tasks/done/` folders (`plan.md` / `worklog.md` / `review.md` of `0286`, `0298`, `0325`, `0331`, and `0325`'s helper `s0-hmac-check.mjs`). ⚠️ The `0286`, `0325` and `0331` worklogs were **read as supporting evidence** (rulings, residuals, close evidence), not ingested as sources.
- **Ingested — 3 new task pages:**
  - `ai-agents/tasks/done/0286-…/brief.md` → **created** [[wiki/tasks/deploy-apt-noninteractive]]
  - `ai-agents/tasks/done/0325-…/brief.md` → **created** [[wiki/tasks/verified-login-shadow-mode]] (closed as the S2 build only; S3a → `0340`, live check → `0339`)
  - `ai-agents/tasks/done/0331-…/brief.md` → **created** [[wiki/tasks/match-exit-keeps-query-string]] (live check → `0337`)
- **Ingested — decisions:**
  - `ai-agents/knowledge-base/decisions/adr-116-first-verified-identity-yandex-signed-player-data-at-login.md` → **created** [[wiki/decisions/adr-116-verified-login]] (accepted 2026-09-29; image digests and `file:line` coordinates omitted)
  - `ai-agents/knowledge-base/decisions/adr-103-identity-trust-seam-client-asserted-yandex-id.md` → **updated** [[wiki/decisions/adr-103-identity-trust-seam]] (key-issued trigger fired; amended, not superseded; exit now `0332`)
  - `ai-agents/knowledge-base/decisions/adr-108-owner-set-active-sprint-pointer.md` → **updated** [[wiki/decisions/adr-108-active-sprint-pointer]] (link path only; bare `plan-sprint-6.md` mentions are history / quoted tool output, left as written)
  - (ADR-116's pending note) → **updated** [[wiki/decisions/adr-113-internal-player-id]] (amendment listed as NOT yet applied) and [[wiki/decisions/adr-115-approved-name-in-matches]] (Related)
- **Ingested — sprint boards:**
  - `ai-agents/sprints/done/plan-sprint-6.md` (renamed from `plan-sprint-6.md` with edits) → **updated** [[wiki/decisions/sprint-6]] — **closed 2026-09-29; 49 rows — 23 Done · 26 Moved (15 → Sprint 7, 8 → Sprint 8, 3 → Backlog); 0 open** (was 46 / 21 open); Source line repointed to `done/`
  - `ai-agents/sprints/plan-sprint-7.md` → **updated** [[wiki/decisions/sprint-7]] — **active since 2026-09-29; 28 rows — 18 Backlog · 6 Blocked · 2 In progress · 2 Moved; 26 open** (was 11); rulings G1 (three top groups in parallel) and G2
  - `ai-agents/sprints/plan-sprint-8.md` → **created** [[wiki/decisions/sprint-8]] — *Paid Citizenship Perks and More Content*; 1 row (`0343`), not started, no goal
  - `ai-agents/sprints/backlog.md` + `ai-agents/sprints/sprint-backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] — **105 rows, 79 open** (was 99 / 74); six new rows; `0309` and `0035` → Sprint 7
  - `ai-agents/sprints/plan-index.md` → **updated** [[wiki/decisions/product-strategy]]
  - `ai-agents/sprints/done/plan-sprint-4.md`, `ai-agents/sprints/done/plan-sprint-5.md` → **updated** [[wiki/decisions/sprint-4]], [[wiki/decisions/sprint-5]] — link repoints only; counts unchanged (106 / 0 open; 28 / 0 open). ⚠️ All counts by me this run, by each row's leading status glyph.
- **Ingested — knowledge-base docs:**
  - `ai-agents/knowledge-base/analytics-event-reference.md` → **updated** [[wiki/systems/analytics]] — new section, the four `Profile:Login:Signature:*` events
  - `ai-agents/knowledge-base/weekend-deploy-slot-runbook.md` → **updated** [[wiki/systems/weekend-deploy-window]] — the 2026-09-29 window (telemetry → game → profile) as planned and as it ran; first armed config-guard runs; 4 pre-migration errors → `0346`; what is still owed
  - (same sources) → **updated** [[wiki/systems/flashist-init]] (the match exit now keeps the query string — the stale line flagged by `0331`'s close note, history kept) and [[wiki/systems/player-profile-store]] (Sprint 6 store changes deployed; `0325` S2)
- **Ingested — done briefs with substantive changes:** `0285` → **updated** [[wiki/tasks/uptrace-channel-state-check]] (`0341` pointer; deployed; drill still owed) · `0298` (via the runbook) → **updated** [[wiki/tasks/config-parity-guard-arm-enforce]] (first armed deploys; output not captured) · `0317` → **updated** [[wiki/tasks/approved-name-in-matches-investigation]] (D6 answered in `0308`) · `0318` → **updated** [[wiki/tasks/citizenship-card-vanishes-investigation]] (B4 `0331` done) · `0322` → **updated** [[wiki/tasks/approved-name-in-multiplayer-matches]] (`0325` S2 only; forged id waits on `0332`).
- **Skipped (already covered):** `0302`, `0303`, `0307`, `0326`, `0327`, `0328`, `0329`, `0330` done briefs — **link-path updates only** (`plan-sprint-6.md` → `done/`), no page change.
- **Targeted lint on 24 touched pages (+ `index.md`):** 0 broken wiki-links (full vault also 0); every vault page indexed. **23 one-way links found and fixed** (back-links added on 13 pages outside the ingest set: `sprint-5`, `adr-112`, `adr-numbering-two-series`, `personal-data-152fz-compliance`, `alert-path-liveness-probe`, `profile-deploy-hardening`, `setup-profile-heredoc-root-command-execution`, `profile-identity-s2-…`, `profile-identity-s4-…`, `yandex-payments-implementation`, `citizenship-card-late-recovery-recheck`, `platform-degraded-analytics-event`, `sdk-loader-download-retry`).
- **`plan-sprint-6.md` path check (caller-requested):** only **one** vault page cited the old path as a source — [[wiki/decisions/sprint-6]]'s Source line — **repointed**. The other mentions (`adr-108-active-sprint-pointer` ×2, `sprint-4` ×1) are quoted `select-active` output / history naming the file as it was then, **left as written** and noted on ADR-108's page.
- [[wiki/index]]: 5 new entries (2 decisions, 3 tasks); 19 entries annotated.
- 🔒 **Secret scan on the diff and new pages: clean** — no IP, URL, connection string, image digest, hex secret, token, player id or signature value. The runbook's image digests were deliberately omitted.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. Nothing committed or pushed.

## 2026-10-01 — ingest (sync)

- **Sync window:** `b434732` → HEAD (`d6a15e2`). Source commits in window: `9cb8ee4`, `26b85c0` ("Sprint push: 0336 tenure popup gating, 0309 HMAC construction log, Sprint 7 board updates"), `49a419d` (the `0355` code, ADR-117, briefs `0356`–`0359`, Sprint 7/8/Backlog board edits); plus `882def7` and `d6a15e2`, both "Wiki sync" commits touching only the vault. Spawned by `fkit-lead` after the owner ran `/fkit-wiki-sync`. ⚠️ **The lead's brief said HEAD was `26b85c0` and that `0355`, ADR-117, `0356`–`0359` and the board edits were UNCOMMITTED; at sync start HEAD was `49a419d` and the tree was clean — all of it was committed**, so it was in scope and was ingested. ⚠️ **`d6a15e2` ("Wiki sync", Mark Dolbyrev, 10:09:59 +0300) was committed by the owner WHILE this run was writing** — it captured this run's vault edits part-way (19 files); the rest remain uncommitted in the working tree. It touches nothing outside the vault, so the watermark is set to it with no source change skipped. The wiki role committed nothing.
- **Changed source files detected under `ai-agents/` (vault excluded): 60. Ingest-worthy after the filter: 17** (3 knowledge-base — `analytics-event-reference.md`, ADR-117, the `0335` report; 5 sprint boards; 9 done briefs). Skipped by the filter: 18 `tasks/backlog/*` paths (open briefs incl. new `0351`–`0354`, `0356`–`0359`, and `0297`'s worklog / `0308`'s plan — recorded from the boards, not paged) and 25 working artifacts in `tasks/done/` folders (`plan.md` / `worklog.md` / `review.md`). ⚠️ The nine closed tasks' `worklog.md` / `review.md` (and `0348`'s `plan.md`) were **read as supporting evidence**, not ingested as sources.
- **Ingested — 9 new task pages:**
  - `ai-agents/tasks/done/0347-…/brief.md` → **created** [[wiki/tasks/rejoin-after-failed-match-start]]
  - `ai-agents/tasks/done/0348-…/brief.md` → **created** [[wiki/tasks/worker-start-failure-reporting]]
  - `ai-agents/tasks/done/0035-…/brief.md` → **created** [[wiki/tasks/worker-reuses-page-map]] (dev-box IP from the brief deliberately omitted)
  - `ai-agents/tasks/done/0333-…/brief.md` → **created** [[wiki/tasks/host-create-leaves-public-lobby]]
  - `ai-agents/tasks/done/0334-…/brief.md` → **created** [[wiki/tasks/host-start-stops-after-window-close]]
  - `ai-agents/tasks/done/0335-…/brief.md` + `ai-agents/knowledge-base/reports/2026-09-30-0335-lobby-close-leftovers-findings.md` → **created** [[wiki/tasks/lobby-close-leftovers-investigation]] (the ingest the `0335` close record listed as owed)
  - `ai-agents/tasks/done/0336-…/brief.md` → **created** [[wiki/tasks/tenure-popup-never-over-match]]
  - `ai-agents/tasks/done/0309-…/brief.md` → **created** [[wiki/tasks/hmac-construction-log-label]] (closed with NO result)
  - `ai-agents/tasks/done/0355-…/brief.md` → **created** [[wiki/tasks/profile-deploy-version-tags]] (fills the deploy-versioning wiki gap the brief named)
- **Ingested — decision:** `ai-agents/knowledge-base/decisions/adr-117-server-deploy-version-names-base-server-n.md` → **created** [[wiki/decisions/adr-117-server-deploy-version-names]] (accepted 2026-09-30; content anchors only).
- **Ingested — sprint boards** (all counts by me this run, by each row's leading status glyph):
  - `ai-agents/sprints/plan-sprint-7.md` → **updated** [[wiki/decisions/sprint-7]] — **30 rows — 9 Done · 10 Backlog · 6 Blocked · 3 In progress · 2 Moved; 19 open** (was 28 / 26); `0355` + `0356` added; `0308` In progress; `0297`'s blocker changed
  - `ai-agents/sprints/plan-sprint-8.md` → **updated** [[wiki/decisions/sprint-8]] — **3 rows, 3 open**, not started; verify `0358` rank 1, `0351` rank 2, `0343` rank 3
  - `ai-agents/sprints/backlog.md` + `ai-agents/sprints/sprint-backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] — **110 rows, 84 open** (was 105 / 79); new `0352`, `0353`, `0354`, `0357`, `0359`; `0310` gate re-pointed to `0297`; `sprint-backlog.md` 25 rows unchanged
- **Ingested — knowledge-base doc:** `ai-agents/knowledge-base/analytics-event-reference.md` → **updated** [[wiki/systems/analytics]] (new *Worker Start & Reconnect Events* section; `Worker:InitFailedCause:{Cause}`; `0347` reconnect caveats; `0336` note on the tenure `Claimed` row).
- **Also updated (stale claims and back-links, history kept):** [[wiki/features/reconnection]] (0347/0348/0035 banner), [[wiki/systems/client-game-teardown]] (site B now stops the worker; `init_failed` exists for the start only — `0232` not claimed changed), [[wiki/systems/architecture-overview]] (**stale "5,000 ms" worker-init timeout struck → 15,000 ms**), [[wiki/tasks/private-lobby-close-leaves-lobby]], [[wiki/tasks/private-lobby-citizen-perk]], [[wiki/tasks/citizenship-card-late-recovery-recheck]], [[wiki/tasks/yandex-payments-implementation]]; Related back-links only on [[wiki/tasks/tenure-xp-grant]], [[wiki/tasks/citizenship-restart-prompt]], [[wiki/tasks/citizenship-paid]], [[wiki/tasks/citizenship-go-live]], [[wiki/tasks/yandex-payments-secret-forwarding]], [[wiki/systems/project-operations]], [[wiki/tasks/profile-deploy-hardening]], [[wiki/tasks/profile-deploy-wiring]], [[wiki/systems/player-profile-store]], [[wiki/systems/weekend-deploy-window]], [[wiki/systems/telemetry]], [[wiki/systems/game-loop]].
- **Skipped (already covered):** `ai-agents/sprints/done/plan-sprint-6.md` — link-path updates only (`0309` → `done/`); [[wiki/decisions/sprint-6]] cites no such path, no page change.
- [[wiki/index]]: 10 new entries (1 decision, 9 tasks); 6 entries annotated (`sprint-7`, `sprint-8`, `sprint-backlog`, `reconnection`, `private-lobby-close-leaves-lobby`, `yandex-payments-implementation`).
- **Targeted lint on 33 touched pages (+ `index.md`):** 0 broken wiki-links (full vault also 0); every vault page indexed. **2 one-way links found and fixed** (`sprint-backlog` → `profile-deploy-version-tags`; `architecture-overview` → `worker-reuses-page-map`).
- 🔒 **Secret scan on this run's vault diff: clean** — no IP, URL, connection string, hex secret, digest, token or player id. The dev-box IP in `0035`'s brief and the owner's game id in `0347`/`0348` were deliberately omitted.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. Committed or pushed nothing (`d6a15e2` is the owner's own commit).

## 2026-10-01 — ingest (sync)

- **Sync window:** `d6a15e2` → HEAD (`4f9f857`). Commits: `1dc601d` ("Wiki sync" — the vault only; it committed the rest of the previous run's edits, so nothing was left uncommitted from it), `05c3cfa`, `46ed1f0`, `4f9f857` ("Sprint push"). Spawned by `fkit-lead` after the owner ran `/fkit-wiki-sync`. The lead's description of the window matched what was found; tree clean at start.
- **Changed source files detected under `ai-agents/` (vault excluded): 42. Ingest-worthy after the filter: 16** (4 knowledge-base — ADR-115, ADR-116, ADR-117, the weekend runbook; 4 sprint boards; 8 done/cancelled briefs). Skipped by the filter: 19 `tasks/backlog/*` briefs (open — incl. new `0360`–`0366`; recorded from the boards, not paged) and 7 working artifacts (`0308` plan/worklog, `0325` worklog, `0339` worklog, `0356` plan/review/worklog). ⚠️ The `0308`, `0339` and `0356` worklogs and `0356`'s review were **read as supporting evidence**, not ingested as sources; `0365`'s brief was read only to confirm which `0307` hand-offs it covers.
- **Ingested — 3 new task pages:**
  - `ai-agents/tasks/done/0339-…/brief.md` → **created** [[wiki/tasks/verified-login-live-check]] (closed as a FAILED verification — S2 exit not met; follow-up `0366`)
  - `ai-agents/tasks/done/0356-…/brief.md` → **created** [[wiki/tasks/telemetry-deploy-version-tags]] (box marker path deliberately not written out)
  - `ai-agents/tasks/cancelled/0308-…/brief.md` → **created** [[wiki/tasks/player-name-lost-space]] (cancelled — not reproduced; leftovers `0364`, `0365`)
- **Ingested — decisions:**
  - `ai-agents/knowledge-base/decisions/adr-115-…md` → **updated** [[wiki/decisions/adr-115-approved-name-in-matches]] (Amendment 2026-10-01: D6 revisit `0308` → `0365`; no decision changed)
  - `ai-agents/knowledge-base/decisions/adr-116-…md` → **updated** [[wiki/decisions/adr-116-verified-login]] (source changed a link path only; page gained the `0339` FAILED note — from `0339`'s brief)
  - `ai-agents/knowledge-base/decisions/adr-117-…md` → **updated** [[wiki/decisions/adr-117-server-deploy-version-names]] (`0356` done; its decision-3 "not yet ruled" now ruled = refuse)
- **Ingested — sprint boards** (all counts by me this run, by each row's leading status glyph):
  - `ai-agents/sprints/plan-sprint-7.md` → **updated** [[wiki/decisions/sprint-7]] — **31 rows — 11 Done · 10 Backlog · 6 Blocked · 1 In progress · 2 Moved · 1 Cancelled; 17 open** (was 30 / 19); `0366` at append rank 30 (on merit below `0337`, flagged for owner confirmation)
  - `ai-agents/sprints/plan-sprint-8.md` → **updated** [[wiki/decisions/sprint-8]] — **4 rows, 4 open**, not started; verify `0363` rank 1
  - `ai-agents/sprints/backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] — **116 rows, 89 open** (was 110 / 84); new `0360`, `0361`, `0362`, `0364`, `0365`; `0366` moved to Sprint 7
- **Also updated (stale claims, history kept):** [[wiki/tasks/verified-login-shadow-mode]], [[wiki/systems/player-profile-store]], [[wiki/systems/analytics]] (the four signature events now have live counts), [[wiki/systems/weekend-deploy-window]] (`0339`'s watch closed; game version `0.0.155`), [[wiki/tasks/approved-name-in-matches-investigation]], [[wiki/tasks/player-name-path-security-review]] (`0308` hand-offs → `0365` / dropped), [[wiki/tasks/profile-deploy-version-tags]], [[wiki/systems/telemetry]]; Related back-links only on [[wiki/decisions/sprint-6]], [[wiki/tasks/citizenship-name-change]], [[wiki/tasks/hmac-construction-log-label]], [[wiki/tasks/profile-deploy-hardening]].
- **Skipped (already covered):** `ai-agents/knowledge-base/weekend-deploy-slot-runbook.md`, `ai-agents/sprints/done/plan-sprint-6.md`, and the done briefs `0314`, `0317`, `0321`, `0325`, `0355` — **link-path updates only** (`0308` → `cancelled/`, `0339` / `0356` → `done/`); covered via the pages above.
- [[wiki/index]]: 3 new entries (3 tasks); 8 entries annotated.
- **Targeted lint on 21 touched pages (+ `index.md`):** 0 broken wiki-links (full vault also 0); every vault page indexed. **1 one-way link found and fixed** (`sprint-backlog` → `adr-115`).
- 🔒 **Secret scan on this run's vault diff and new pages: clean** — no IP, URL, connection string, hex secret, token, player id or signature value.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. Nothing committed or pushed.

## 2026-10-01 — ingest (sync)

- **Sync window:** `4f9f857` → HEAD (`e581824441bbfe103c671b624d13f773f4b19c64`). Commits: `d1fd12b` ("Wiki sync" — vault only), `e581824` ("Sprint push"). Spawned by `fkit-lead` on the owner's `/fkit-wiki-sync` with no argument.
- ⚠️ **Caller's note was stale:** the spawn said task `0366`'s work was uncommitted and outside the window. It is **committed in `e581824`** (brief, plan, worklog, review, and its `src/profile-server/` + `tests/` changes; `git status` clean). Per the procedure, the committed brief was ingested.
- **Changed source files detected under `ai-agents/` (vault excluded): 9. Ingest-worthy after the filter: 4.** Skipped by the filter: `tasks/backlog/0340-…/brief.md` (open — link repoint only), and 4 working artifacts (`0339` worklog; `0366` plan / worklog / review).
- Ingested: `ai-agents/tasks/done/0366-measure-how-old-stale-login-signatures-are/brief.md` → **created** [[wiki/tasks/stale-login-signature-age]] (what was built taken from its Sprint 7 row and the committed code, since the brief is pre-build)
- Ingested: `ai-agents/sprints/plan-sprint-7.md` → **updated** [[wiki/decisions/sprint-7]] — **31 rows — 12 Done · 9 Backlog · 6 Blocked · 1 In progress · 2 Moved · 1 Cancelled; 16 open** (was 31 / 17; counted by me at `e581824`); `0366` done
- Ingested: `ai-agents/sprints/backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] — link repoint only; **116 rows, 89 open, unchanged** (re-counted)
- **Also updated (dated notes / back-links, history kept):** [[wiki/decisions/adr-116-verified-login]], [[wiki/systems/player-profile-store]], [[wiki/tasks/verified-login-live-check]], [[wiki/tasks/verified-login-shadow-mode]], [[wiki/tasks/hmac-construction-log-label]], [[wiki/systems/weekend-deploy-window]]
- Skipped (already covered): `ai-agents/tasks/done/0339-…/brief.md` — link-path update only (`0366` → `done/`); [[wiki/tasks/verified-login-live-check]] already covers it.
- [[wiki/index]]: 1 new entry (task); 1 entry annotated (`sprint-7`).
- **Targeted lint on 9 touched pages (+ `index.md`):** 0 broken wiki-links, every link target indexed, 0 one-way links from the new page.
- 🔒 **Secret scan on the new page: clean** — no IP, URL, connection string, token, player id or signature value.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. Nothing committed or pushed.

## 2026-10-02 — ingest (sync)

- **Sync window:** `e581824` → HEAD (`e11f2eb8a4e36c30dbd1ee8867422ed36c1ba409`). Commits: `bc40f8d`, `1bc69ce`, `e11f2eb` (all "Sprint push"). Spawned by `fkit-lead` on the owner's `/fkit-wiki-sync`.
- ⚠️ **Second attempt — the first run of this sync STALLED midway** (stream watchdog, no progress for 600 s) and was killed. It had left 5 uncommitted vault files and had not touched `index.md`, `log.md` or `.wiki-watermark`. This run **reviewed and completed** those files rather than recreating them. 🔧 **Defect found and fixed in them:** all three new pages ended with stray tool-markup lines (`</content>` / `</invoke>`) — removed. Content spot-checked against the sources (times, counts, the `0254`/`0255` split-outs, `setup-profile.sh` settings): no other fault found.
- **Changed source files detected under `ai-agents/` (vault excluded): 32. Ingest-worthy after the filter: 14.** Skipped by the filter: 9 backlog briefs (`0213`, `0219`, `0254`, `0255`, `0300`, `0346` — link repoints; `0367`, `0368`, `0369` new — open, not paged; their board rows are covered on the Sprint 7 page), and the in-folder `plan.md` / `worklog.md` / `review.md` files (worklogs of `0221`, `0289`, `0341`, `0369` read as supporting evidence only).
- Ingested: `ai-agents/tasks/done/0221-profile-p6-os-baseline-hardening/brief.md` → **created** [[wiki/tasks/profile-os-baseline-hardening]] (stalled run; completed here — markup removed, `0255` split-out added)
- Ingested: `ai-agents/tasks/done/0341-verify-0285-in-production-deploy-it-and-run-its-disabled-channel-drill/brief.md` → **created** [[wiki/tasks/uptrace-channel-state-production-check]] (stalled run; completed here — markup removed, back-link to `0277` added)
- Ingested: `ai-agents/tasks/done/0289-prove-a-telegram-alert-arrives-after-an-idle-period-0274-amendment-a1/brief.md` → **created** [[wiki/tasks/alert-delivery-after-idle]] (stalled run; completed here — markup removed, two back-links added)
- Ingested: `ai-agents/tasks/done/0285-…/brief.md` → **updated** [[wiki/tasks/uptrace-channel-state-check]] (stalled run: check 13 seen to trip via `0341`; reviewed, kept)
- Ingested: `ai-agents/tasks/done/0366-…/brief.md` → **updated** [[wiki/tasks/stale-login-signature-age]] (owner ruling: row corrected to committed; placed directly below `0337`, number stays 30)
- Ingested: `ai-agents/sprints/plan-sprint-7.md` → **updated** [[wiki/decisions/sprint-7]] — **34 rows — 15 Done · 11 Backlog · 4 Blocked · 1 In progress (`0369`) · 2 Moved · 1 Cancelled; 16 open** (was 31 / 16), counted by me by leading status glyph; `0221`, `0341`, `0289` closed; `0367`, `0368`, `0369` added with their owner rulings; new open-rows table at `e11f2eb`
- Ingested: `ai-agents/knowledge-base/weekend-deploy-slot-runbook.md` (link repoint only) + the closes above → **updated** [[wiki/systems/weekend-deploy-window]] (dated note on the "still owed" list: `0341` drill done, `0289` closed without a drill, `0221` B4 read)
- **Also updated (dated notes / back-links, history kept):** [[wiki/systems/alert-delivery]] (stalled run's notes reviewed and kept; + `sprint-7` link), [[wiki/systems/player-profile-store]] (`0221` close note; section heading marked history), [[wiki/tasks/profile-identity-s5-monitoring-and-creation-switch]], [[wiki/tasks/feedback-telegram-delivery-failure]], [[wiki/tasks/uptrace-alert-delivery-to-telegram]], [[wiki/tasks/alert-path-liveness-probe]], [[wiki/tasks/name-change-daily-digest]], [[wiki/tasks/game-prod-egress-ip-allowlist]]
- **Skipped (already covered — link repoints only, no content change):** `ai-agents/sprints/backlog.md`, `ai-agents/sprints/done/plan-sprint-{4,5,6}.md`, and the done briefs `0061`, `0238`, `0274` (each only repoints `0289`/`0221`/`0341` links from `backlog/` to `done/`). Old `backlog/` paths for `0221`/`0289`/`0341`: **none found in the vault**.
- [[wiki/index]]: 3 new entries (3 tasks); 6 entries annotated (`sprint-7`, `alert-delivery`, `player-profile-store`, `weekend-deploy-window`, `uptrace-channel-state-check`, `stale-login-signature-age`).
- **Targeted lint on 15 touched pages (+ `index.md`):** 0 broken wiki-links; every link target indexed; **1 one-way link found and fixed** (`uptrace-alert-delivery-to-telegram` → `uptrace-channel-state-production-check`).
- 🔒 **Secret scan on this run's vault diff and new pages: clean** — no IP, URL, connection string, hex secret, chat/topic id or token.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. Nothing committed or pushed.

## 2026-10-02 — ingest (sync)

- **Sync window:** `e11f2eb` → HEAD (`2247699ad717182e8359be980224434afd817067`). Commits: `40ccb06` ("Wiki sync" — vault only), `2247699` ("Sprint push"). Spawned by `fkit-lead` on the owner's `/fkit-wiki-sync`, no argument. The caller's description of the window matched what was found; tree clean at start.
- **Changed source files detected under `ai-agents/` (vault excluded): 28. Ingest-worthy after the filter: 11** (3 knowledge-base — `alert-delivery-runbook.md`, `architecture.md`, ADR-107; 3 sprint boards; 5 done briefs — `0367`, `0368`, `0371`, `0289`, `0341`). Skipped by the filter: 6 backlog briefs (`0343`, `0351`, `0358`, `0363` — rank cells; `0369` — link repoint; `0370` new — open, recorded from the Sprint 8 board, not paged) and 11 in-folder working artifacts. ⚠️ The `0367`, `0368` and `0371` worklogs were **read as supporting evidence**, not ingested as sources (`0371`'s brief is pre-build).
- Ingested: `ai-agents/tasks/done/0367-cut-the-public-lobby-wait-from-2-minutes-to-1-minute/brief.md` → **created** [[wiki/tasks/public-lobby-one-minute]]
- Ingested: `ai-agents/tasks/done/0368-runbook-document-the-proven-sql-re-enable-for-a-disabled-alert-channel/brief.md` → **created** [[wiki/tasks/alert-channel-sql-reenable-runbook]] (no URL, host or secret written; the command summarized, not copied)
- Ingested: `ai-agents/tasks/done/0371-make-the-profile-deploy-hardening-shell-harness-finish-inside-its-150-s-deadline/brief.md` → **created** [[wiki/tasks/hardening-harness-speedup]]
- Ingested: `ai-agents/knowledge-base/architecture.md` → **updated** [[wiki/systems/architecture-overview]] (lobby window 120,000 → 60,000 ms, old value kept struck)
- Ingested: `ai-agents/knowledge-base/decisions/adr-107-turn-interval-speed-up-1-5x.md` → **updated** [[wiki/decisions/adr-107-turn-interval-1-5x]] (dated note; sentence kept)
- Ingested: `ai-agents/knowledge-base/alert-delivery-runbook.md` → **updated** [[wiki/systems/alert-delivery]] (SQL fallback landed; idle line done)
- Ingested: `ai-agents/sprints/plan-sprint-7.md` → **updated** [[wiki/decisions/sprint-7]] — **35 rows — 18 Done · 9 Backlog · 4 Blocked · 1 In progress (`0369`) · 2 Moved · 1 Cancelled; 14 open** (was 34 / 16), counted by me by leading status glyph; new open-rows table at `2247699`
- Ingested: `ai-agents/sprints/plan-sprint-8.md` → **updated** [[wiki/decisions/sprint-8]] — **5 rows, 5 open** (was 4 / 4); verify `0370` at rank 1 with its two owner rulings
- Ingested: `ai-agents/sprints/backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] — **117 rows, 89 open** (was 116 / 89); `0371` row added as `➡️ Moved`
- **Also updated (dated notes / back-links, history kept):** [[wiki/features/ai-players]], [[wiki/tasks/alert-delivery-after-idle]], [[wiki/tasks/uptrace-channel-state-production-check]], [[wiki/tasks/uptrace-channel-state-check]], [[wiki/tasks/alert-path-liveness-probe]], [[wiki/tasks/profile-deploy-version-tags]], [[wiki/tasks/telemetry-deploy-version-tags]], [[wiki/tasks/supertest-profile-server-flake]]
- **Skipped (already covered):** the done briefs `0289` and `0341` — link-path updates only (`0368` → `done/`). Old `backlog/` paths for `0367` / `0368` / `0371`: **none found in the vault** (the vault named them by ID only).
- ⚠️ **Board text vs repo:** the Sprint 7 rows for `0367`, `0368`, `0371` say "not committed"; they **are committed in `2247699`** (checked: `DefaultConfig.ts`, the new test, the harness and the runbook are in that commit). Pages record committed, **not deployed**.
- [[wiki/index]]: 3 new entries (3 tasks); 6 entries annotated (`sprint-7`, `sprint-8`, `sprint-backlog`, `architecture-overview`, `alert-delivery`, `adr-107`).
- **Targeted lint on 18 touched pages (+ `index.md`):** 0 broken wiki-links; every link target exists; every link from the 3 new pages has a back-link; all 3 indexed.
- 🔒 **Secret scan on this run's vault diff and new pages: clean** — no URL, IP, connection string, hex secret, chat/topic id or token.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. Nothing committed or pushed.

## 2026-10-02 — ingest (sync)

- **Sync window:** `2247699` → HEAD (`57f31478ec69bc60b08d25a76189b826edea7cad`). Commits: `7db3a72` ("Wiki sync" — vault only), `5affb7d` and `57f3147` ("Sprint push"). Spawned by `fkit-lead` on the owner's `/fkit-wiki-sync`, no argument.
- **Changed source files detected under `ai-agents/` (vault excluded): 9. Ingest-worthy after the filter: 5** — `alert-delivery-runbook.md`, `plan-sprint-7.md`, and the done briefs `0369` (moved `backlog/` → `done/` *and* modified, so kept), `0341`, `0368`. Filtered out: `0369`'s `plan.md` / `worklog.md` / `review.md` and `0341`'s `worklog.md` (working artifacts; `0369`'s worklog and review read as supporting evidence only).
- Ingested: `ai-agents/tasks/done/0369-find-the-ui-re-enable-for-a-disabled-alert-channel-and-correct-the-runbook/brief.md` → **created** [[wiki/tasks/alert-channel-ui-reenable-runbook]] (control names, UTC times, yes/no only — no URL, host, id or secret)
- Ingested: `ai-agents/knowledge-base/alert-delivery-runbook.md` → **updated** [[wiki/systems/alert-delivery]] (UI control named as first choice; Test-channel liveness warning; stale drill-bounds bullet struck; "runbook not yet corrected" and "`0369` still open" struck as history)
- Ingested: `ai-agents/sprints/plan-sprint-7.md` → **updated** [[wiki/decisions/sprint-7]] — **35 rows — 19 Done · 9 Backlog · 4 Blocked · 2 Moved · 1 Cancelled; 13 open** (was 35 / 14), counted by me by leading status glyph; new open-row table at `57f3147`, the `2247699` table kept as history; the "committed in `2247699`; not deployed" correction to the `0367`/`0368`/`0371` rows recorded.
- **Also updated (dated notes / back-links, history kept):** [[wiki/tasks/alert-channel-sql-reenable-runbook]], [[wiki/tasks/uptrace-channel-state-production-check]], [[wiki/tasks/uptrace-channel-state-check]].
- **Skipped (already covered):** the done briefs `0341` and `0368` — link-path changes only (`backlog/0369` → `done/0369`). Old `backlog/0369` paths in the vault: **none found** (the vault named `0369` by ID only). The `0367` / `0371` pages already said "committed in `2247699`" from the previous sync.
- ⚠️ **Board text vs repo:** `0369`'s Sprint 7 row says "Not committed at close"; its runbook edit **is** in `57f3147` (checked with `git log`). Pages record that.
- [[wiki/index]]: 1 new entry (task `0369`); 4 entries annotated (`alert-delivery`, `sprint-7`, `uptrace-channel-state-check`, `uptrace-channel-state-production-check`).
- **Targeted lint on 6 touched pages (+ `index.md`):** 0 broken wiki-links; every link from the new page has a back-link; new page indexed.
- 🔒 **Secret scan on this run's vault diff and the new page: clean** — no URL, IP, connection string, hex secret, chat/topic id or token.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. Nothing committed or pushed.

## 2026-10-02 — ingest (sync)

- **Sync window:** `57f3147` → HEAD (`0c9a6202f33cb7987110647fba3b604df633ae7f`). Commits: `3e0e2d3` ("Wiki sync" — vault only) and `0c9a620` ("Sprint push"). Spawned by `fkit-lead` on the owner's `/fkit-wiki-sync`, no argument.
- **Changed source files detected under `ai-agents/` (vault excluded): 16. Ingest-worthy after the filter: 5** — `analytics-event-reference.md`, `plan-sprint-7.md`, `plan-sprint-8.md`, and the done briefs `0372` and `0339`. Filtered out: 7 backlog briefs (`0219`, `0340`, `0343`, `0351`, `0358`, `0363`, `0373` — not done; their changes are carried by the two boards) and 5 working artifacts (`0372`'s `plan.md` / `worklog.md` / `review.md`, `0339`'s `worklog.md`). `0373`'s brief was read as supporting context for the Sprint 8 page only — no page of its own.
- Ingested: `ai-agents/tasks/done/0372-client-diagnostics-for-stale-login-signatures/brief.md` → **created** [[wiki/tasks/stale-login-client-diagnostics]] (proof figures from its Sprint 7 board row; commit `0c9a620` checked with `git show --stat`)
- Ingested: `ai-agents/knowledge-base/analytics-event-reference.md` → **updated** [[wiki/systems/analytics]] (new section *Profile Login Signature Age Events* — A1 20 strings with the client↔server label map, A2 4 strings; `Ready`'s held-ms value; the Refetch-vs-the-four counting rule; key file `SignatureAgeAnalytics.ts`)
- Ingested: `ai-agents/sprints/plan-sprint-7.md` → **updated** [[wiki/decisions/sprint-7]] — **36 rows — 20 Done · 9 Backlog · 4 Blocked · 2 Moved · 1 Cancelled; 13 open** (was 35 / 13), counted by me by leading status glyph; goal set by owner ruling (verbatim); `0219` G3/G4 deferral re-affirmed (verbatim); `0372` row added and closed.
- Ingested: `ai-agents/sprints/plan-sprint-8.md` → **updated** [[wiki/decisions/sprint-8]] — **6 rows, 6 open, not started**; `0373` filed, owner-placed at rank 2; new order `0370`·`0373`·`0363`·`0358`·`0351`·`0343`.
- Ingested: `ai-agents/tasks/done/0339-verify-0325-s2-live-the-login-signature-check-in-production/brief.md` → **updated** [[wiki/tasks/verified-login-live-check]] (dated CORRECTION: `absent` exactly 1, not ≈ 26; `id_mismatch` 6, not ≈ 8; struck in the table, shares and result unchanged; follow-ups noted)
- **Also updated (dated notes / back-links, history kept):** [[wiki/tasks/stale-login-signature-age]] ("next, not filed" → filed as `0373`), [[wiki/decisions/adr-116-verified-login]] (vault note: `0340` now depends on `0373`; canonical ADR unchanged in this window), [[wiki/tasks/verified-login-shadow-mode]], [[wiki/systems/flashist-init]], [[wiki/tasks/platform-degraded-analytics-event]], [[wiki/tasks/match-exit-keeps-query-string]].
- ⚠️ **Board text vs repo:** `0372`'s Sprint 7 row says "Not committed"; its code **is** in `0c9a620` (checked). Pages record committed, **not deployed**. Its worklog deploy line was still a placeholder at close.
- [[wiki/index]]: 1 new entry (task `0372`); 6 entries annotated (`analytics`, `sprint-7`, `sprint-8`, `verified-login-live-check`, `stale-login-signature-age`, `adr-116-verified-login`).
- **Targeted lint on 11 touched pages (+ `index.md`):** 0 broken wiki-links; 2 one-way links found (`analytics` → `sprint-8`, `analytics` → `stale-login-signature-age`) and fixed; new page indexed.
- 🔒 **Secret scan on this run's vault diff and the new page: clean** — no URL, IP, connection string, hex secret, token, signature or player id.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. Nothing committed or pushed.

## 2026-10-02 — ingest (sync)

- **Sync window:** `0c9a620` → HEAD (`957a56b0b48b5229f6b5294f07a6c32d549e4f83`). Commits: `ea167be` ("Wiki sync" — vault only), `8a7f8c5` and `957a56b` ("Sprint push"). Spawned by `fkit-lead` on the owner's `/fkit-wiki-sync`, no argument. The caller's description of the window matched what was found.
- **Changed source files detected under `ai-agents/` (vault excluded): 4. Ingest-worthy after the filter: 2** — `ai-agents/sprints/plan-sprint-7.md`, `ai-agents/sprints/backlog.md`. Filtered out: 2 backlog briefs — `0250` (dated S1-deployed correction; the same text is on its Sprint 7 row, ingested from there) and `0374` (new, open — read as supporting context, not paged).
- Ingested: `ai-agents/sprints/plan-sprint-7.md` → **updated** [[wiki/decisions/sprint-7]] — **36 rows, 13 open (unchanged)**, counted by me by leading status glyph; three dated corrections recorded: `0250` S1 **went live in the 2026-09-29 deploy** (owner ruling *"Yes, correct it (Recommended)"*; deployed, **not verified in use**; still `🚧 Blocked`), `0369` → committed in `57f3147` (docs only), `0372` → committed in `0c9a620`, not deployed.
- Ingested: `ai-agents/sprints/backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] — **118 rows, 90 open** (was 117 / 89); `0374` added (R1/R2 of the 2026-10-02 deploy-readiness review; low; placement UNRULED).
- **Also updated (dated notes / back-links, history kept):** [[wiki/systems/player-profile-store]], [[wiki/systems/analytics]] (struck "no S1 deploy is recorded in the repo"), [[wiki/systems/weekend-deploy-window]], [[wiki/tasks/tenure-popup-never-over-match]], [[wiki/tasks/alert-channel-ui-reenable-runbook]], [[wiki/tasks/stale-login-client-diagnostics]].
- ✔️ **Re-checked this run:** `68303d5` is an ancestor of tag `0.0.155` (tag commit `00825f0`, 2026-09-29). The runbook's deploy record itself was not re-read; its "N2 / N3.2 not reported" is recorded as the board states it.
- [[wiki/index]]: 0 new entries; 5 entries annotated (`sprint-7`, `sprint-backlog`, `player-profile-store`, `analytics`, `tenure-popup-never-over-match`).
- **Targeted lint on 8 touched pages (+ `index.md`):** 0 broken wiki-links; every link target indexed; 0 one-way links (2 new pairs added both ways: `sprint-7` ↔ `player-profile-store`, `sprint-backlog` ↔ `tenure-popup-never-over-match`).
- 🔒 **Secret scan on this run's vault diff: clean** — no URL, IP, connection string, hex secret, chat/topic id or token.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. Nothing committed or pushed.

## 2026-10-03 — ingest (sync)

- **Sync window:** `957a56b` → HEAD (`bc39b82b40221aa0ea60d074ebba2d1d006ee532`). Commits: `204f931` ("Wiki sync" — vault only), `c60fd05` ("DEPLOY dev: bump version to 0.0.155-dev.1"), `f712263` ("DEPLOY prod: bump version to 0.0.156"), `bc39b82` ("Sprint push"). Spawned by `fkit-lead` on the owner's "Do wiki sync", no argument. The caller's description of the window matched what was found.
- **Changed source files detected under `ai-agents/` (vault excluded): 12. Ingest-worthy after the filter: 6** — `weekend-deploy-slot-runbook.md`, `backlog.md`, `plan-sprint-7.md`, `plan-sprint-8.md`, and the done briefs `0358` and `0363` (each moved `backlog/` → `done/` *and* modified — status line and relative links — so kept). Filtered out: 2 backlog briefs (`0370` — link repoint only; `0375` — new, open; read as context, carried by the Backlog board) and 4 working artifacts (`0358` / `0363` / `0370` / `0298` worklogs — read as supporting evidence only).
- Ingested: `ai-agents/tasks/done/0358-verify-0355-in-production-the-profile-deploy-is-tagged-with-its-version/brief.md` → **created** [[wiki/tasks/profile-deploy-version-tags-production-check]]
- Ingested: `ai-agents/tasks/done/0363-verify-0356-in-production-the-telemetry-deploy-is-tagged-with-its-version/brief.md` → **created** [[wiki/tasks/telemetry-deploy-version-tags-production-check]]
- Ingested: `ai-agents/knowledge-base/weekend-deploy-slot-runbook.md` → **updated** [[wiki/systems/weekend-deploy-window]] (new top banner for the 2026-10-03 window: order rulings, pre-flight incl. the re-run supertest flake, per-box results, watch findings — F-B recurred → `0375`, one XP award lost in the recreate — standing no-second-profile-deploy rule, still-owed list)
- Ingested: `ai-agents/sprints/plan-sprint-8.md` → **updated** [[wiki/decisions/sprint-8]] — **6 rows — 2 Done (agent-closed) · 4 Backlog; 4 open** (was 6 / 6), counted by me; `0370` Steps 1–3 from its worklog (baseline 11.8 %, owner threshold 15 %); `0373` clock started by ancestry only.
- Ingested: `ai-agents/sprints/plan-sprint-7.md` → **updated** [[wiki/decisions/sprint-7]] — **36 rows, 13 open (unchanged)**, counted by me; one link repoint (`0358` → `done/`).
- Ingested: `ai-agents/sprints/backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] — **119 rows, 91 open** (was 118 / 90), counted by me; `0375` added.
- **Also updated (dated notes / back-links, history kept):** [[wiki/tasks/profile-deploy-version-tags]], [[wiki/tasks/telemetry-deploy-version-tags]] (the "not recorded whether committed" note answered: last changed in `05c3cfa`, an ancestor of `204f931`), [[wiki/decisions/adr-117-server-deploy-version-names]], [[wiki/tasks/config-parity-guard-arm-enforce]] (owner step 3 record, from `0298`'s worklog), [[wiki/tasks/public-lobby-one-minute]] (live in `0.0.156`; `0370` Steps 1–3, from its worklog), [[wiki/tasks/hmac-construction-log-label]], [[wiki/tasks/profile-identity-s3-game-server-resolve-and-credit]], [[wiki/tasks/profile-p2-wire-game-server]], [[wiki/decisions/adr-101-fail-soft-xp-crediting]], [[wiki/systems/telemetry]].
- **Old `backlog/` paths for `0363` / `0358`:** **none found in the vault** (checked before and after; the vault named both by ID only). Nothing to repair.
- ✔️ **Re-checked this run:** tags `0.0.155-telemetry.1` → `204f931` and `0.0.156-profile.1` → `f712263` are annotated locally; `26b85c0` (`0309`), `0c9a620` (`0372`), `e581824` (`0366`), `2247699` (`0367`) are ancestors of `f712263`.
- ⚠️ **Board text vs board state:** Sprint 8's line-3 banner still reads `🔲 Backlog` (not started) while two of its rows are closed; the runbook's "Task records touched" list still says `0363` / `0358` "Not closed" (written before the close; left as history in the source). Pages record both as found.
- [[wiki/index]]: 2 new entries (tasks `0358`, `0363`); 11 entries annotated.
- **Targeted lint on 16 touched pages (+ `index.md`):** 0 broken wiki-links; every link target indexed; 2 one-way links found (`sprint-7` → the two new pages) and fixed.
- 🔒 **Secret scan on this run's vault diff and the 2 new pages: clean** — no URL, IP, connection string, full digest or hex secret, token. Env-var **names** only (no values); digests truncated.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. Nothing committed or pushed.

## 2026-10-04 — ingest (sync + working-tree ingest)

- **Sync window:** `bc39b82` → HEAD (`7324c1b195cd4f219b2dea7b36627da7d5f14941`). Commits: `a373c0c` ("Wiki sync" — vault only), `8e5a02d`, `19279c0`, `7324c1b` ("Sprint push"). Spawned by `fkit-lead` on the owner's *"Yes, sync now"* (2026-10-04), with an explicit list of working-tree sources to ingest **beyond** the commit window, because many of today's changes are uncommitted.
- **Changed source files detected under `ai-agents/` (vault excluded): 31 committed + 10 working-tree entries** (8 modified, the `0199` brief + worklog renamed `backlog/` → `done/`). **Ingest-worthy after the filter + the caller's list: 16** — ADR-118, ADR-119 (committed, then modified again in the tree), the eval report, `0199` (done), `0310` (cancelled), `0302` (done, modified), `plan-sprint-7.md`, `plan-sprint-8.md`, `backlog.md`, `weekend-deploy-slot-runbook.md`, plus the backlog briefs the caller named (`0376`–`0383`, `0297`, `0354`, `0362`) read as sources for the board, ADR and task pages (no page of their own — not done yet). Read as supporting context only: `0027`, `0030`, `0032`, `0228`, `0337`, `0342`, `0343`, `0373` brief diffs; `0199` and `0297` worklogs.
- Ingested: `ai-agents/knowledge-base/decisions/adr-118-archived-matches-read-through-game-server-bucket-private.md` → **created** [[wiki/decisions/adr-118-archive-read-through-game-server]]
- Ingested: `ai-agents/knowledge-base/decisions/adr-119-yandex-invites-sdk-portal-link-plus-code.md` (working tree, accepted) + `ai-agents/knowledge-base/reports/2026-10-03-eval-yandex-invite-links.md` → **created** [[wiki/decisions/adr-119-yandex-invite-sdk-link-plus-code]]
- Ingested: `ai-agents/tasks/done/0199-yandex-invite-link-leaves-portal-iframe/brief.md` (working tree; moved from `backlog/`) → **created** [[wiki/tasks/yandex-invite-link-decision]]; **updated** [[wiki/decisions/yandex-invite-portal-boundary]] → `Status: superseded` with a top banner; the 2026-08-28 text kept as history.
- Ingested: `ai-agents/tasks/cancelled/0310-drop-the-unused-yandex-hmac-construction/brief.md` → **updated** [[wiki/decisions/cancelled-tasks]] (new section; superseded by `0379`), [[wiki/tasks/hmac-construction-log-label]] (label read: `decoded_json`, `/complete`, n = 1)
- Ingested: `ai-agents/tasks/done/0302-private-lobby-as-a-locked-citizen-perk/brief.md` + `0354`/`0376`/`0377`/`0228` → **updated** [[wiki/tasks/private-lobby-citizen-perk]] (coupling broken; six-item release gate table), [[wiki/tasks/lobby-close-leftovers-investigation]]
- Ingested: `ai-agents/sprints/plan-sprint-7.md` → **updated** [[wiki/decisions/sprint-7]] — **36 rows — 20 Done · 8 Backlog · 3 Blocked · 4 Moved · 1 Cancelled; 11 open** (was 36 / 13), counted by me.
- Ingested: `ai-agents/sprints/plan-sprint-8.md` → **updated** [[wiki/decisions/sprint-8]] — **6 rows, 4 open (unchanged)**, counted by me; `0343` A + D on hold.
- Ingested: `ai-agents/sprints/backlog.md` (working tree) → **updated** [[wiki/decisions/sprint-backlog]] — **129 rows — 96 Backlog · 23 Moved · 5 Done · 3 Blocked · 2 Cancelled; 99 open** (was 119 / 91), counted by me from the working tree.
- Ingested: `ai-agents/knowledge-base/weekend-deploy-slot-runbook.md` → **updated** [[wiki/systems/weekend-deploy-window]] (profile freeze lifted 2026-10-04)
- **Also updated (dated notes / back-links, history kept):** [[wiki/decisions/windoworigin-url-join-defect]], [[wiki/decisions/adr-104-archiving-disabled]], [[wiki/decisions/archive-archival-strategy]], [[wiki/systems/match-logging]], [[wiki/decisions/config-parity-failure-class]], [[wiki/decisions/adr-103-identity-trust-seam]], [[wiki/decisions/adr-116-verified-login]], [[wiki/systems/flashist-init]], [[wiki/systems/networking]], [[wiki/tasks/match-exit-keeps-query-string]], [[wiki/tasks/private-lobby-start-url]], [[wiki/tasks/citizen-verified-icon]], [[wiki/tasks/yandex-payments-implementation]], [[wiki/tasks/citizenship-paid]].
- **Old `backlog/` paths for `0199` / `0310`:** **none found in the vault** (checked before editing; every page named both tasks by ID only). Nothing to repoint. The new pages cite the `done/` and `cancelled/` paths.
- ⚠️ **Board text vs board state:** the Backlog board's rows for `0376` and `0377` still say *"item 2 of 5"* / *"item 4 of 5"*, while `0354`'s brief and every later row say the gate has **six** items. Recorded on the pages, not changed (the board is not the vault's to edit).
- ⚠️ **Frame:** this run read uncommitted sources (ADR-119's final text, `backlog.md`, `0199`'s close, `0354`, `0376`, `0380`–`0383`). The watermark is `7324c1b`; when those edits are committed the next sync will see them again and should find them already covered.
- [[wiki/index]]: 3 new entries (ADR-118, ADR-119, task `0199`); 15 entries annotated.
- **Targeted lint on 26 touched pages (+ `index.md`):** 0 broken wiki-links; 3 one-way links found (`networking`, `citizen-verified-icon`, `private-lobby-start-url` → ADR-119) and fixed by back-links on the ADR-119 page.
- 🔒 **Secret scan on this run's vault diff and the 3 new pages: clean** — no URL, IP, connection string, hex secret, chat id, token or app id written. No hostname added (the caller's instruction is stricter than the standing public-hostname ruling; portals written as ".ru" / ".com"). One pre-existing hostname line in `flashist-init` was edited in place, not added.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. Nothing committed or pushed.

## 2026-10-04 — ingest (sync)

- **Sync window:** `7324c1b` → HEAD (`b99c1f1db49d12e50fe27a38c520c1171fdc74e5`). Commits: `52c3c42` ("Wiki sync, sprint push" — the previous run's vault edits plus the working-tree sources that run already read), `b99c1f1` ("Sprint push"). Spawned by `fkit-lead` on the owner's `/fkit-wiki-sync`, no argument.
- ⚠️ **Caller's context did not match the repo:** the caller said the `0337` close and the `0373` move were **uncommitted** and would fall outside the window. `git status` showed a **clean** tree before this run, and both changes are **in `b99c1f1`** (committed 2026-10-04 13:19 +0300). Per the procedure they were in the window and were ingested.
- **Changed source files detected under `ai-agents/` (vault excluded): 21. Ingest-worthy after the filter: 10** — ADR-119, `backlog.md`, `done/plan-sprint-6.md`, `plan-sprint-7.md`, `plan-sprint-8.md`, and the done briefs `0199`, `0331`, `0337`, `0339`, `0341`, `0358`. Of these, **new substance in 4**: the `0337` close, `plan-sprint-7.md`, `plan-sprint-8.md`, and `backlog.md`'s "of 6" text fix. Filtered out: 8 backlog briefs (`0351`, `0354`, `0373`, `0376`, `0380`–`0383` — not done; `0373`'s brief read as context for the move) and 4 worklogs (`0199`, `0331`, `0337` — read as supporting evidence for `0337`).
- Ingested: `ai-agents/tasks/done/0337-verify-0331-in-production-the-sdk-query-parameter-survives-a-match-exit/brief.md` (+ its `worklog.md`) → **created** [[wiki/tasks/match-exit-query-string-production-check]] — P1 passed (true / 138 after a match exit; was false / 0); GameAnalytics read informational and caveated.
- Ingested: `ai-agents/sprints/plan-sprint-7.md` → **updated** [[wiki/decisions/sprint-7]] — **37 rows — 21 Done · 8 Backlog · 3 Blocked · 4 Moved · 1 Cancelled; 11 open** (was 36 / 11), counted by me; `0337` closed; `0373` appended at rank 36 (owner ruling *"Pull into Sprint 7 (Recommended)"*; rank is the producer's placement, not owner-ruled).
- Ingested: `ai-agents/sprints/plan-sprint-8.md` → **updated** [[wiki/decisions/sprint-8]] — **6 rows — 2 Done · 3 Backlog · 1 Moved; 3 open** (was 6 / 4), counted by me.
- Ingested: `ai-agents/sprints/backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] — **129 rows, 99 open (unchanged)**, re-counted at `b99c1f1`; the previous run's working-tree frame warning discharged; the `0376`/`0377` "of 5" staleness resolved on the board (struck on the page).
- Skipped (already covered): ADR-119 (two link repoints), `done/plan-sprint-6.md` (one link repoint), `0199` brief (committed form of what the previous run read from the tree), `0331` / `0339` / `0341` / `0358` briefs (`0337` link repoints only).
- **Also updated (dated notes / back-links, history kept):** [[wiki/tasks/match-exit-keeps-query-string]], [[wiki/systems/flashist-init]], [[wiki/tasks/citizenship-card-vanishes-investigation]], [[wiki/tasks/platform-degraded-analytics-event]] (first production read of its event), [[wiki/decisions/adr-119-yandex-invite-sdk-link-plus-code]], [[wiki/systems/weekend-deploy-window]], [[wiki/tasks/private-lobby-citizen-perk]], [[wiki/tasks/verified-login-live-check]], [[wiki/decisions/adr-116-verified-login]], [[wiki/systems/analytics]], [[wiki/tasks/stale-login-signature-age]], [[wiki/tasks/stale-login-client-diagnostics]].
- ⚠️ **Board text vs repo:** `0337`'s Sprint 7 row ends *"Not committed"*; the close is in `b99c1f1` (checked). Recorded, not changed.
- [[wiki/index]]: 1 new entry (task `0337`); 9 entries annotated.
- **Targeted lint on 16 touched pages (+ `index.md`):** 0 broken wiki-links; every link target indexed; 0 one-way links.
- 🔒 **Secret scan on this run's vault diff and the new page: clean** — no URL, IP, hostname, connection string, hex secret, token, query string or id. Numbers and yes/no only.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. Nothing committed or pushed.

## 2026-10-04 — ingest (sync)

- **Sync window:** `b99c1f1` → HEAD (`72a223d8983607fa215c0f872a61d5bb35e4abaa`). Commits: `7db7afb` ("Wiki sync" — vault only), `72a223d` ("Sprint push"). Spawned by `fkit-lead` on the owner's "make wiki sync", no argument. The caller's context matched the repo: tree clean before this run; ADR-120 is `proposed` in its source and is recorded as proposed.
- **Changed source files detected under `ai-agents/` (vault excluded): 26. Ingest-worthy after the filter: 10** — ADR-120, `backlog.md`, `plan-sprint-7.md`, `done/plan-sprint-4.md` / `-5.md` / `-6.md`, and the done briefs `0032`, `0257`, `0259`, `0260`. Of these, **new substance in 4**: ADR-120, the `0032` close, `plan-sprint-7.md`, `backlog.md`. Filtered out: 13 backlog briefs (`0252`, `0258`, `0261`, `0353`, `0354`, `0374`, `0377`, `0380`, `0384`–`0388` — not done; `0384`/`0386`/`0388` read as context for the ADR page) and 3 working artifacts (`0032`'s `plan.md` / `review.md` / `worklog.md` — read as supporting evidence for `0032`).
- Ingested: `ai-agents/knowledge-base/decisions/adr-120-third-party-images-digest-pinned-postgres-upgrades-deliberate-backup-first.md` → **created** [[wiki/decisions/adr-120-third-party-images-digest-pinned]] — **Status `proposed`** (decision owner-ruled 2026-10-04; wording not owner-signed). Script anchors re-verified against the tree.
- Ingested: `ai-agents/tasks/done/0032-investigate-null-id-errors/brief.md` (+ `worklog.md`, `review.md`) → **created** [[wiki/tasks/client-null-id-errors]] — Step 5 re-check passed (agent-run, not owner-verified). ✔️ Re-checked this run: fix files changed in `a953271`, an ancestor of tags `0.0.152`/`0.0.154`/`0.0.155`/`0.0.156`, not of `0.0.151`.
- Ingested: `ai-agents/sprints/plan-sprint-7.md` → **updated** [[wiki/decisions/sprint-7]] — **42 rows — 22 Done · 13 Backlog · 2 Blocked · 4 Moved · 1 Cancelled; 15 open** (was 37 / 11), counted by me; `0032` closed; `0354`/`0380`/`0377`/`0353`/`0374` appended at 37–41 (owner ruling *"Yes: all 5 ready ones"*; order is the producer's).
- Ingested: `ai-agents/sprints/backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] — **134 rows — 96 Backlog · 28 Moved · 5 Done · 3 Blocked · 2 Cancelled; 99 open** (was 129 / 99), counted by me; `0384`–`0388` filed.
- Skipped (already covered): `done/plan-sprint-4.md` / `-5.md` / `-6.md` and the `0257` / `0259` / `0260` briefs — `0032` link repoints `backlog/` → `done/` only. **Old `backlog/` paths for `0032` in the vault: none found** (the vault named it by ID only).
- **Also updated (dated notes / back-links, history kept):** [[wiki/systems/weekend-deploy-window]] (W15 `0032` done; F-C direction decided), [[wiki/systems/player-profile-store]], [[wiki/systems/telemetry]], [[wiki/tasks/telemetry-cert-expired-renewal-cron]] (data-arriving boundary discharged), [[wiki/tasks/private-lobby-citizen-perk]], [[wiki/decisions/adr-119-yandex-invite-sdk-link-plus-code]], [[wiki/decisions/adr-117-server-deploy-version-names]], [[wiki/tasks/profile-backup-restore-reproof-006]], [[wiki/tasks/worker-reuses-page-map]], [[wiki/tasks/client-source-map-upload-verification]], [[wiki/tasks/s4c-enable-client-source-maps]], [[wiki/systems/client-game-teardown]].
- ⚠️ **Board text vs repo:** `0032`'s Sprint 7 row ends *"Not committed"*; the close is in `72a223d` (checked). Recorded, not changed.
- ⚠️ **Source-text note:** `0032`'s brief reads `✅ Done`, but its dated *CORRECTION 2* block still says the task *"stays `🚧 Blocked`"* (history from 2026-09-22). Recorded on the page.
- [[wiki/index]]: 2 new entries (ADR-120, task `0032`); 8 entries annotated.
- **Targeted lint on 16 touched pages (+ `index.md`):** 0 broken wiki-links; every link target indexed; 0 one-way links (all new links added both ways).
- 🔒 **Secret scan on this run's vault diff and the 2 new pages: clean** — no URL, IP, hostname, connection string, digest, token, user id or Uptrace group id. Short commit SHAs and counts only.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. Nothing committed or pushed.

## 2026-10-06 — ingest (sync)

- **Sync window:** `72a223d` → HEAD (`6f4ab77b0b919dcf4e481f639962d26060b2073d`). Commits: `a91015d` ("Wiki sync" — vault only), `8d74090` (Sprint 7 private-lobby tasks), `53da414`, `a5d3bb1`, `3ef6a63`, `800867f`, `6f4ab77` ("Sprint push"), `fba431a` (`0373` decided, ADR-121), `6eef01f` (`0391` built), `0aef613` (ADR-122, `0340` closed), `71efd10` (`0340` code). Spawned by `fkit-lead` on the owner's `/fkit-wiki-sync`, no argument. The caller's description of the window matched the repo (tree clean before this run).
- **Changed source files detected under `ai-agents/` (vault excluded): 113. Ingest-worthy after the filter: 49; new substance in 20.** Filtered out: 27 backlog briefs (not done — `0390`, `0392`–`0396` and the rest read as context only) and every in-folder `plan.md` / `plan-s3b.md` / `worklog.md` / `review.md` (read as supporting evidence for the done briefs).
- Ingested: `ai-agents/knowledge-base/decisions/adr-121-login-signature-freshness-window-24h-id-checked-first.md` → **created** [[decisions/adr-121-login-signature-24h-window]] (accepted; Decision 4 superseded)
- Ingested: `ai-agents/knowledge-base/decisions/adr-122-stale-login-gate-is-owner-judgment-no-fixed-window-or-threshold.md` → **created** [[decisions/adr-122-stale-login-gate-owner-judgment]]
- Ingested: `ai-agents/knowledge-base/decisions/adr-116-first-verified-identity-yandex-signed-player-data-at-login.md` (supersede pointers + 2026-10-05 clarification) → **updated** [[decisions/adr-116-verified-login]]
- Ingested: `ai-agents/tasks/done/0373-read-the-stale-login-data-and-choose-the-fix/brief.md` + `ai-agents/knowledge-base/reports/2026-10-05-0373-stale-login-findings.md` → **created** [[tasks/stale-login-fix-decision]]
- Ingested: `ai-agents/tasks/done/0391-accept-login-signatures-up-to-24-hours-old-checking-the-player-first/brief.md` (+ worklog) → **created** [[tasks/login-signature-24h-window]] (deployed 2026-10-06)
- Ingested: `ai-agents/tasks/done/0340-0325-s3a-enforce-mint-verified-sessions/brief.md` (+ worklog, review) → **created** [[tasks/verified-login-enforce]] (built + reviewed only; NOT deployed)
- Ingested: `ai-agents/tasks/done/0250-authenticated-profile-read-for-paid-entitlement/brief.md` (+ plans, worklog, review) → **created** [[tasks/authenticated-profile-read]] (S1 live; S3b committed `6f4ab77`, NOT deployed)
- Ingested: `ai-agents/tasks/done/0297-paid-citizenship-owner-run-test-buy-sequence/brief.md` (+ worklog) → **created** [[tasks/paid-citizenship-test-buy]] (three checks WAIVED, not verified)
- Ingested: `ai-agents/tasks/done/0354-…/brief.md` → **created** [[tasks/private-lobby-tester-default]]
- Ingested: `ai-agents/tasks/done/0380-…/brief.md` → **created** [[tasks/yandex-invite-copies-code]]
- Ingested: `ai-agents/tasks/done/0377-…/brief.md` → **created** [[tasks/private-lobby-idle-end]]
- Ingested: `ai-agents/tasks/done/0353-…/brief.md` → **created** [[tasks/host-window-poll-before-lobby]]
- Ingested: `ai-agents/tasks/done/0374-…/brief.md` → **created** [[tasks/lobby-window-joining-mark]]
- Ingested: `ai-agents/tasks/done/0389-make-the-private-lobby-code-easier-to-read-and-type/brief.md` → **created** [[tasks/private-lobby-code-format]]
- Ingested: `ai-agents/knowledge-base/weekend-deploy-slot-runbook.md` (2026-10-06 mid-week profile deploy + post-deploy checks) → **updated** [[systems/weekend-deploy-window]]
- Ingested: `ai-agents/knowledge-base/analytics-event-reference.md` (§A1 rewrite, `Citizenship:Earned:XP`, `private_lobbies_all`) → **updated** [[systems/analytics]]
- Ingested: `ai-agents/sprints/plan-sprint-7.md` → **updated** [[decisions/sprint-7]] — **46 rows — 33 Done · 7 Backlog · 1 Blocked · 4 Moved · 1 Cancelled; 8 open** (was 42 / 15), counted by me.
- Ingested: `ai-agents/sprints/plan-sprint-8.md` → **updated** [[decisions/sprint-8]] — **10 rows — 2 Done · 5 Backlog · 3 Moved; 5 open** (was 6 / 3), counted by me.
- Ingested: `ai-agents/sprints/backlog.md` → **updated** [[decisions/sprint-backlog]] — **136 rows — 98 Backlog · 28 Moved · 5 Done · 3 Blocked · 2 Cancelled; 101 open** (was 134 / 99), counted by me.
- Skipped (already covered — `backlog/` → `done/` link repoints only, checked by word diff): ADR-112, ADR-119, `reports/2026-09-27-0250-authenticated-profile-read-design.md`, `done/plan-sprint-4.md` / `-5.md` / `-6.md`, cancelled `0310`, and the done briefs `0018`, `0020`, `0065`, `0199`, `0217`, `0253`, `0266`, `0273`, `0296`, `0302`, `0303`, `0309`, `0317`, `0325`, `0335`, `0337`, `0339`, `0341`, `0355`, `0358`, `0366`, `0372`.
- **Also updated (dated banners / back-links, history kept):** [[systems/player-profile-store]], [[decisions/adr-113-internal-player-id]], [[decisions/adr-119-yandex-invite-sdk-link-plus-code]], [[decisions/adr-103-identity-trust-seam]], [[decisions/adr-112-free-xp-grants]], [[decisions/adr-109-worker-index-placement-contract]], [[decisions/adr-numbering-two-series]], [[decisions/cancelled-tasks]], [[tasks/private-lobby-citizen-perk]], [[tasks/lobby-close-leftovers-investigation]], [[tasks/verified-login-shadow-mode]], [[tasks/verified-login-live-check]], [[tasks/stale-login-signature-age]], [[tasks/stale-login-client-diagnostics]], [[tasks/citizenship-paid]], [[tasks/citizenship-go-live]], [[tasks/yandex-payments-implementation]], [[tasks/hmac-construction-log-label]], [[tasks/yandex-invite-link-decision]], [[tasks/private-lobby-close-leaves-lobby]], [[tasks/tenure-popup-never-over-match]], [[systems/networking]], [[systems/flashist-init]].
- **Stale `backlog/` paths (caller's request):** **none found for `0250`, `0340`, `0297`, `0373`, `0391` or the private-lobby tasks** — the named pages (`citizenship-go-live`, `verified-login-shadow-mode`, `player-profile-store`, `sprint-7`) cite those tasks by ID only. A vault-wide check of every cited `ai-agents/tasks/…/NNNN-…` path found **one** dead path, `tasks/backlog/0032-investigate-null-id-errors` in [[decisions/sprint-4]] → **repointed to `tasks/done/`**.
- ✔️ **Re-checked this run:** `8d74090` (private-lobby code), `6eef01f` (`0391`), `71efd10` (`0340`) and `6f4ab77` (`0250` S3b `src/` + tests) carry the code their briefs claim (`git show --stat`); newest game tag is `0.0.156`, so none of the private-lobby work is in a game release; code anchors (`LOGIN_SIGNATURE_MAX_AGE_SECONDS = 86_400`, `callerFromSession`, `privateLobbyIdleTimeout`, `generatePrivateLobbyCode`, `profileForCaller`, `createGameIfAbsent`) matched in the tree.
- [[wiki/index]]: 13 new entries (ADR-121, ADR-122, 11 task pages); 19 entries annotated.
- **Targeted lint on 43 touched pages (+ `index.md`):** 0 broken wiki-links; every link target indexed; 19 one-way links found (new pages ↔ existing pages) and fixed with back-links.
- 🔒 **Secret scan on this run's vault diff and the 13 new pages: clean** — no URL, IP, hostname, connection string, token, signature, key or player id. Short SHAs, version names, counts and env-var/flag names only.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. Nothing committed or pushed.

## 2026-10-06 — ingest (sync)

- **Sync window:** `6f4ab77` → HEAD (`036a5c8da113b918b1ffbf8f3d5264e2263f70b6`). Commits: `d2aeb80` ("Wiki sync" — vault only), `91eb99a` and `036a5c8` ("Sprint push"). Spawned by `fkit-lead` on the owner's `/fkit-wiki-sync`, no argument.
- ⚠️ **Caller's context did not match the repo:** the caller said today's `0248` / `0397` / `0399` closes, the `0278` cancel, the new briefs and a `CLAUDE.md` edit were **uncommitted**. `git status` showed a **clean** tree before this run, and all of it is **in `91eb99a` / `036a5c8`** (committed 2026-10-06 15:15 and 20:01 +0300; `CLAUDE.md`'s 4-worker subsection is in `036a5c8`). Per the procedure they were in the window and were ingested. No uncommitted file was read as a source.
- **Changed source files detected under `ai-agents/` (vault excluded): 35. Ingest-worthy after the filter: 16; new substance in 11.** Filtered out: 9 backlog briefs (`0249`, `0299`, `0301`, `0332`, `0370`, `0396`, `0397` (its pre-close `backlog/` copy), `0398`, `0400` — not done; `0398` / `0400` read as context for the Sprint 8 rows) and 11 working artifacts (`0248` / `0397` / `0399` `plan.md` / `worklog.md` / `review.md`, `0370` worklog — read as supporting evidence only).
- Ingested: `ai-agents/tasks/done/0248-suppress-interstitial-ads-for-paid-citizens/brief.md` + `ai-agents/knowledge-base/reports/2026-10-06-0248-step1-decision-gate.md` → **created** [[wiki/tasks/paid-citizen-ad-free]]
- Ingested: `ai-agents/tasks/done/0397-show-players-whether-their-session-is-verified/brief.md` + `ai-agents/knowledge-base/reports/2026-10-06-0397-step1-product-spec.md` → **created** [[wiki/tasks/session-verified-status-line]]
- Ingested: `ai-agents/tasks/done/0399-cap-jest-workers-so-npm-test-passes-when-terminal-is-in-the-background/brief.md` → **created** [[wiki/tasks/jest-worker-cap]]; **updated** [[wiki/tasks/test-suite-reliability-investigation]] — `0197`'s A2 ("no `--maxWorkers` cap") marked **superseded for background-throttling timeouts only** (owner ruling *"Yes, replace A2"*); the 2026-08 paragraph kept as history; no claim about the segfault.
- Ingested: `ai-agents/tasks/cancelled/0278-missing-session-surface-on-the-logged-in-citizenship-card/brief.md` → **updated** [[wiki/decisions/cancelled-tasks]] (new section; folded into `0397`)
- Ingested: `ai-agents/tasks/done/0273-profile-identity-s4-client-login-session-and-bearer-token/brief.md` (D3 widened by one button) → **updated** [[wiki/tasks/profile-identity-s4-client-login-session]]
- Ingested: `ai-agents/knowledge-base/analytics-event-reference.md` (four new events) → **updated** [[wiki/systems/analytics]]
- Ingested: `ai-agents/sprints/plan-sprint-7.md` → **updated** [[wiki/decisions/sprint-7]] — **48 rows — 36 Done · 6 Backlog · 1 Blocked · 4 Moved · 1 Cancelled; 7 open** (was 46 / 8), counted by me.
- Ingested: `ai-agents/sprints/plan-sprint-8.md` → **updated** [[wiki/decisions/sprint-8]] — **12 rows — 2 Done · 7 Backlog · 3 Moved; 7 open** (was 10 / 5), counted by me; `0398` (11), `0400` (12) appended.
- Ingested: `ai-agents/sprints/backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] — **136 rows — 97 Backlog · 28 Moved · 5 Done · 3 Blocked · 3 Cancelled; 100 open** (was 136 / 101), counted by me.
- Skipped (already covered — `backlog/` → `done/` or `cancelled/` link repoints only, checked by word diff): `done/plan-sprint-4.md`, `done/plan-sprint-6.md`, and the done briefs `0020`, `0250`, `0303`.
- **Also updated (dated notes / back-links, history kept):** [[wiki/tasks/authenticated-profile-read]], [[wiki/tasks/supertest-profile-server-flake]], [[wiki/tasks/hardening-harness-speedup]], [[wiki/tasks/citizenship-restart-prompt]], [[wiki/tasks/analytics-p1-ad-impression-baseline]], [[wiki/tasks/citizenship-paid]], [[wiki/tasks/citizenship-card-late-recovery-recheck]], [[wiki/tasks/verified-login-enforce]], [[wiki/decisions/adr-116-verified-login]], [[wiki/decisions/adr-121-login-signature-24h-window]], [[wiki/systems/project-brief]].
- ✔️ **Re-checked this run:** `0248`'s code is in `91eb99a`, `0397`'s and `0399`'s in `036a5c8` (`git show --stat`); neither commit is in any release tag (`git tag --contains 91eb99a` → none), so nothing here is deployed; anchors `maxWorkers: 4`, `isCurrentPlayerPaidCitizen`, `deriveProfileVerificationStatus`, `isInterstitialSuppressedForPaidCitizen` matched in the tree.
- [[wiki/index]]: 3 new entries (tasks `0248`, `0397`, `0399`); 7 entries annotated.
- **Targeted lint on 21 touched pages (+ `index.md`):** 0 broken wiki-links; every link target indexed; 3 one-way links found during writing (`verified-login-enforce`, `adr-121`, `sprint-backlog` ↔ the new `0397` page) and fixed both ways.
- 🔒 **Secret scan on this run's vault diff and the 3 new pages: clean** — no URL, IP, connection string, token, key or id. Short SHAs, counts, event and file names only.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. Nothing committed or pushed.

## 2026-10-06 — ingest (sync)

- **Sync window:** `036a5c8` → HEAD (`31bfb0612c02840b7351b5e1408b47370dd0cb38`). Commits: `9f1687d` ("Wiki sync" — vault only), `fc3f539`, `3a07f41`, `31bfb06` ("Sprint push", 2026-10-06 22:34–23:53 +0300). Spawned by `fkit-lead` on the owner's `/fkit-wiki-sync`, no argument.
- ⚠️ **Caller's context did not match the repo:** the caller said some of today's board and brief edits were **uncommitted**. `git status` showed a **clean** tree before this run; the `0301` close, its code, the `0401` filing and the `0396`/`0398`/`0400`/`0401` moves are all in `fc3f539` / `3a07f41` / `31bfb06`, so they were in the window. No uncommitted file was read as a source.
- **Changed source files detected under `ai-agents/` (vault excluded): 19. Ingest-worthy after the filter: 11; new substance in 4.** Filtered out: 5 backlog briefs (`0343`, `0396`, `0398`, `0400`, `0401` — not done; read as context for the board rows; `0343` changed only by two `0301` link repoints) and `0301`'s `plan.md` / `worklog.md` / `review.md` (read as supporting evidence).
- Ingested: `ai-agents/tasks/done/0301-citizenship-explainer-popup-and-purchase-funnel/brief.md` (+ worklog, review) → **created** [[wiki/tasks/citizenship-explainer-popup]] (built, committed `fc3f539`, NOT deployed; local browser look NOT done)
- Ingested: `ai-agents/knowledge-base/analytics-event-reference.md` (explainer events, two popup tap ids, Learn-more cost closed, locked-feature row reworded) → **updated** [[wiki/systems/analytics]]
- Ingested: `ai-agents/sprints/plan-sprint-7.md` → **updated** [[wiki/decisions/sprint-7]] — **52 rows — 37 Done · 9 Backlog · 1 Blocked · 4 Moved · 1 Cancelled; 10 open** (was 48 / 7), counted by me.
- Ingested: `ai-agents/sprints/plan-sprint-8.md` → **updated** [[wiki/decisions/sprint-8]] — **13 rows — 2 Done · 4 Backlog · 7 Moved; 4 open** (was 12 / 7), counted by me.
- Skipped (already covered — `backlog/` → `done/` link repoints for `0301` only, checked by diff): `done/plan-sprint-6.md` and the done briefs `0248`, `0250`, `0302`, `0303`, `0311`, `0354`.
- **Also updated (dated notes / back-links, history kept):** [[wiki/tasks/private-lobby-citizen-perk]] (interim popup removed by `0301`; gate item 5 met only on deploy), [[wiki/tasks/paid-citizen-ad-free]], [[wiki/tasks/authenticated-profile-read]], [[wiki/tasks/session-verified-status-line]] (their verify tasks `0398` / `0396` / `0400` now on Sprint 7 at 50 / 49 / 51 — the old "Sprint 8" pointers struck, not deleted), [[wiki/tasks/private-lobby-tester-default]], [[wiki/tasks/citizenship-paid]], [[wiki/tasks/citizenship-go-live]], [[wiki/tasks/citizenship-restart-prompt]], [[wiki/tasks/citizenship-kill-switch-coverage]], [[wiki/decisions/sprint-6]].
- **Stale `backlog/0301` paths (caller's request): none in the vault** — pages cite `0301` by ID only. A vault-wide check of every cited `ai-agents/tasks/…/NNNN-…` path found **0** dead paths.
- ✔️ **Re-checked this run:** `0301`'s code is in `fc3f539` (`git show --stat`), in no release tag (newest tag `0.0.156-profile.2`) — so NOT deployed; `CitizensOnlyModal.ts` is gone; anchors `deriveCitizenshipOffer`, `isPrivateLobbyRowEnabled` matched in the tree. ⚠️ The brief's and Sprint 7 row's *"Not committed"* is stale against `fc3f539` — recorded on the pages, sources not changed.
- 🔧 **Correction (same run, on `fkit-lead`'s report):** [[wiki/tasks/citizenship-explainer-popup]] and [[wiki/decisions/sprint-7]] first said `0401`'s open question (e) was still open. It was **answered** — OWNER RULING *"Accept the half test"*, 2026-10-06, committed in `HEAD`'s `0401` brief (3 matches, checked): no local production-build attempt; Snippet B half-tested on `npm run dev`; the owner's live check 4 in Yandex is the first full test of the locked look and tap. Cause: I took (e) from the Sprint 7/8 board addenda, which still say *open*, and did not read the `0401` brief. Both pages corrected; the board's stale wording is flagged on [[wiki/decisions/sprint-7]].
- ⚠️ Flagged, not changed: [[wiki/systems/analytics]]'s *Locked Feature Events* heading says *"not yet released"*, but `0302`'s code went live in `0.0.155` behind the flags.
- [[wiki/index]]: 1 new entry (task `0301`); 7 entries annotated.
- **Targeted lint on 15 touched pages (+ `index.md`):** 0 broken wiki-links; every link target indexed; 0 one-way links (all 12 links from the new page have back-links, added this run).
- 🔒 **Secret scan on this run's vault diff and the new page: clean** — no URL, IP, connection string, token or key. Short SHAs, counts, event and file names only.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. Nothing committed or pushed.

## 2026-10-07 — ingest (sync)

- **Sync window:** `31bfb06` → HEAD (`03d027be1d922d11f2c8f6768299290cb6d4cfe2`). Commits: `df36b95` ("Wiki sync" — also touched both sprint boards), `ead5503` and `03d027b` ("Sprint push"). Spawned by `fkit-lead` on the owner's `/fkit-wiki-sync`, no argument. Tree clean before the run.
- **Changed source files detected under `ai-agents/` (vault excluded): 24. Ingest-worthy after the filter: 12; new substance in 7.** Filtered out: 7 backlog briefs (`0319`, `0323`, `0332`, `0393`, `0396`, `0400` — word diff: `0392`/`0395` link repoints only; plus `0392`'s pre-move `backlog/` copy, superseded by its `done/` brief) and 5 worklogs (`0373`, `0391`, `0392` pre-move `backlog/` copy, `0392`, `0395`; the last two read as the evidence for their pages).
- Ingested: `ai-agents/tasks/done/0392-read-the-post-0391-login-numbers-before-the-0340-deploy/brief.md` (+ worklog) → **created** [[wiki/tasks/post-24h-window-login-read]] (stale 3.25 %, was 33.8 %; first attempt blocked by the session permission system; owner's *"Yes to both"* given after the deploy)
- Ingested: `ai-agents/tasks/done/0395-verify-0340-live-deploy-s3a-and-confirm-verified-logins-in-production/brief.md` (+ worklog) → **created** [[wiki/tasks/verified-login-enforce-live]] (`0340` deployed 2026-10-07 07:10:45Z as `0.0.156-profile.3`, `vfy: true`, ADR-113 note applied, rollback target `0.0.156-profile.2`; gate-timing deviation)
- Ingested: `ai-agents/knowledge-base/decisions/adr-113-profile-internal-player-id-and-platform-identities.md` (dated 2026-10-07 note — trigger fired) → **updated** [[wiki/decisions/adr-113-internal-player-id]]
- Ingested: `ai-agents/knowledge-base/decisions/adr-116-first-verified-identity-yandex-signed-player-data-at-login.md` (§ *Status* note; ADR-113 subsection ✅ APPLIED) → **updated** [[wiki/decisions/adr-116-verified-login]]
- Ingested: `ai-agents/knowledge-base/weekend-deploy-slot-runbook.md` (2026-10-07 rollback-target sections) → **updated** [[wiki/systems/weekend-deploy-window]]
- Ingested: `ai-agents/sprints/plan-sprint-7.md` → **updated** [[wiki/decisions/sprint-7]] — **52 rows — 39 Done · 7 Backlog · 1 Blocked · 4 Moved · 1 Cancelled; 8 open** (was 52 / 10), counted by me.
- Ingested: `ai-agents/sprints/plan-sprint-8.md` → **updated** [[wiki/decisions/sprint-8]] — **13 rows — 2 Done · 4 Backlog · 7 Moved; 4 open** (unchanged), counted by me; link repoints + the `0401` (e) strike only.
- Skipped (already covered — `backlog/` → `done/` link repoints for `0392`/`0395` only, checked by word diff): the done briefs `0250`, `0340`, `0373`, `0391`, `0397`.
- **Also updated (dated notes / back-links, history kept):** [[wiki/systems/player-profile-store]], [[wiki/systems/analytics]], [[wiki/decisions/adr-103-identity-trust-seam]], [[wiki/decisions/adr-121-login-signature-24h-window]], [[wiki/decisions/adr-122-stale-login-gate-owner-judgment]], [[wiki/tasks/verified-login-enforce]], [[wiki/tasks/verified-login-shadow-mode]], [[wiki/tasks/verified-login-live-check]], [[wiki/tasks/stale-login-fix-decision]], [[wiki/tasks/login-signature-24h-window]], [[wiki/tasks/stale-login-signature-age]], [[wiki/tasks/authenticated-profile-read]], [[wiki/tasks/session-verified-status-line]], [[wiki/tasks/approved-name-in-multiplayer-matches]]
- ⚠️ **Caller's context vs the window:** the `0396`/`0398`/`0400` Sprint 8 → Sprint 7 moves are **not** in this window — they landed in `3a07f41`/`31bfb06` and were ingested by the previous sync. The *"open question (e)"* strike on both boards **is** in this window (`df36b95`); the vault already carried that ruling (previous sync's correction), so only the boards' agreement was recorded.
- **Stale `backlog/0392` / `backlog/0395` paths (caller's request): none in the vault** — pages cited both tasks by ID only. A vault-wide check of every cited `ai-agents/tasks/…/NNNN-…` path found **0** dead paths.
- ✔️ **Re-checked this run:** tag `0.0.156-profile.3` points at `71efd10`; `6f4ab77` (`0250` S3b) is in no release tag ⇒ S3b not deployed; anchor `verified: claims.vfy === true` matched in `src/profile-server/Routes.ts`.
- 📌 **Brief over board:** the "four `verified` readers" question was read from the `0395` brief, not the board — its last note says their *"deploy only after `0395` confirms `vfy: true` live"* notes refer to the live check, now recorded (per `fkit-lead`), superseding its own earlier *"not decided here"* line. Recorded that way on the pages.
- [[wiki/index]]: 2 new entries (tasks `0392`, `0395`); 18 entries annotated.
- **Targeted lint on 21 touched pages (+ `index.md`):** 0 broken wiki-links (640 checked); every link target indexed; 11 one-way links found (the two new pages ↔ existing pages, and `0392` ↔ `stale-login-signature-age`) and fixed with back-links.
- 🔒 **Secret scan on this run's vault diff and the 2 new pages: clean** — no URL, IP, digest, full SHA, connection string or token. The image digests and the pasted-token incident are in the sources; the pages name the incident only, never token content, and carry no digest.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. Nothing committed or pushed.

## 2026-10-07 — ingest (sync)

- **Sync window:** `03d027b` → HEAD (`c24b132b22377d6cec2997acbaaca7a653b24d34`). Commits: `dc844dc` ("Wiki sync" — vault only) and `c24b132` ("Sprint push"). Spawned on `/fkit-wiki-sync`, no argument, plus an explicit request to ingest ADR-122 and ADR-123. Tree clean before the run.
- ⚠️ **Caller's premise vs the repo:** the caller said ADR-122 (amended) and ADR-123 (new) were **uncommitted working-tree** changes the git delta would miss. **Not so at the time of this run:** both are committed in `c24b132` (`git log` on both paths; `git status` clean, no diff vs HEAD). So they were ingested **from the committed git delta**, not from the uncommitted working tree — recorded as found, not as told.
- **Changed source files detected under `ai-agents/` (vault excluded): 10. Ingest-worthy after the filter: 3.** Filtered out: 5 backlog briefs (`0319`, `0323`, `0332`, `0396`, `0402` — not done; their 2026-10-07 notes are recorded via the Sprint 7 board) and `0396`'s `snippets.md` + `worklog.md` (working artifacts).
- Ingested: `ai-agents/knowledge-base/decisions/adr-123-post-0391-login-numbers-are-monitored-not-a-deploy-gate.md` (new, accepted 2026-10-07) → **created** [[wiki/decisions/adr-123-login-numbers-monitored-not-gate]] (slug abbreviated — standing style)
- Ingested: `ai-agents/knowledge-base/decisions/adr-122-stale-login-gate-is-owner-judgment-no-fixed-window-or-threshold.md` (dated ⛔ "amended by ADR-123" pointers appended) → **updated** [[wiki/decisions/adr-122-stale-login-gate-owner-judgment]] (status note + ⛔ markers on D2, the per-deploy-look sentence, the second re-raise bullet, the per-task owner-look note; history kept)
- Ingested: `ai-agents/sprints/plan-sprint-7.md` → **updated** [[wiki/decisions/sprint-7]] — **53 rows — 39 Done · 8 Backlog · 1 Blocked · 4 Moved · 1 Cancelled; 9 open** (was 52 / 8), counted by me by leading status glyph; `0402` appended at 52 (append rank, flagged for owner confirmation); `0396` gate 3 removed.
- **Also updated (back-links / dated notes, history kept):** [[wiki/decisions/adr-121-login-signature-24h-window]], [[wiki/decisions/adr-116-verified-login]], [[wiki/decisions/adr-numbering-two-series]], [[wiki/tasks/post-24h-window-login-read]], [[wiki/tasks/verified-login-enforce-live]], [[wiki/tasks/verified-login-enforce]], [[wiki/tasks/authenticated-profile-read]], [[wiki/tasks/paid-citizen-ad-free]], [[wiki/tasks/login-signature-24h-window]], [[wiki/tasks/stale-login-fix-decision]], [[wiki/systems/player-profile-store]]
- Skipped: none beyond the filter above. No vault page for `0402` (backlog — premature).
- ⚠️ **Not verified by the vault:** ADR-123's claim that `71efd10`'s edits to `LoginVerification.ts` / `Telemetry.ts` are comment-only is attributed to the ADR, not re-checked. The dated notes on the `0396`/`0319`/`0332`/`0323` briefs are recorded from the board only.
- [[wiki/index]]: 1 new entry (ADR-123); 2 entries annotated (ADR-122, Sprint 7).
- **Targeted lint on 14 touched pages (+ `index.md`):** 0 broken wiki-links (377 checked); every target indexed; 0 one-way links (11 back-links to ADR-123 added this run).
- 🔒 **Secret scan on this run's vault diff and the new page: clean** — no URL, IP, connection string, token, key, digest or full SHA in page content.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. Nothing committed or pushed.

## 2026-10-07 — ingest (sync)

- **Sync window:** `c24b132` → HEAD (`077c9e39a8ad7d620f6cb3003ff5f807d07dcfa4`). Commits: `3cee150` and `077c9e3` ("Sprint push", 2026-10-07 12:02 and 15:48 +0300). Spawned by `fkit-lead` on the owner's `/fkit-wiki-sync`, no argument. Tree clean before the run.
- **Changed source files detected under `ai-agents/` (vault excluded): 34** (matches the caller's count). **Ingest-worthy after the filter: 21; new substance in 14** (5 more were link repoints only, 2 annotation-only). Filtered out: 7 backlog briefs (`0267`, `0343`, `0403`, `0405`, `0406`, plus the pre-move `backlog/` copies of `0323` and `0332` — read as context for the board rows; `0343` changed only by link repoints) and 6 working artifacts (`0332` / `0404` `plan.md` / `worklog.md` / `review.md` — read as supporting evidence only).
- Ingested: `ai-agents/knowledge-base/decisions/adr-124-join-token-profile-server-vouches-for-the-game-servers-identity-funnel.md` (new, accepted 2026-10-07) + `ai-agents/knowledge-base/reports/2026-10-07-0332-join-token-design.md` → **created** [[wiki/decisions/adr-124-join-token]] (slug abbreviated — standing style)
- Ingested: `ai-agents/tasks/done/0332-join-token-game-server-has-the-profile-server-vouch-for-a-verified-session/brief.md` (+ worklog, review) → **created** [[wiki/tasks/join-token-identity-vouch]]
- Ingested: `ai-agents/tasks/done/0404-refresh-the-game-popup-after-about-24-hours-start-screen-only/brief.md` (+ worklog, review, Sprint 7 row) → **created** [[wiki/tasks/long-session-refresh-popup]]
- Ingested: `ai-agents/tasks/cancelled/0323-mark-a-server-confirmed-approved-name-in-matches/brief.md` → **updated** [[wiki/decisions/cancelled-tasks]] (new section)
- Ingested: `ai-agents/knowledge-base/decisions/adr-103-identity-trust-seam-client-asserted-yandex-id.md` (design rule 2 superseded in part; XP decision stands; exit revised) → **updated** [[wiki/decisions/adr-103-identity-trust-seam]]
- Ingested: `ai-agents/knowledge-base/decisions/adr-113-profile-internal-player-id-and-platform-identities.md` (point 6 clarified) → **updated** [[wiki/decisions/adr-113-internal-player-id]]
- Ingested: `ai-agents/knowledge-base/decisions/adr-115-approved-name-in-matches-runs-at-adr-103-trust-level.md` (two amendments: residual 1 open by Q5; `0323` cancelled) → **updated** [[wiki/decisions/adr-115-approved-name-in-matches]]
- Ingested: `ai-agents/knowledge-base/decisions/adr-116-first-verified-identity-yandex-signed-player-data-at-login.md` (residual 7 stays open) → **updated** [[wiki/decisions/adr-116-verified-login]]
- Ingested: `ai-agents/knowledge-base/decisions/adr-122-…md` and `adr-123-…md` (`0323` cancellation annotations only) → **updated** [[wiki/decisions/adr-122-stale-login-gate-owner-judgment]], [[wiki/decisions/adr-123-login-numbers-monitored-not-gate]]
- Ingested: `ai-agents/knowledge-base/analytics-event-reference.md` (6 `Session:LongSessionRefresh:*`, 10 `SignatureAge:AfterRefreshPopup:*`, `<BootKind>` gloss) → **updated** [[wiki/systems/analytics]]
- Ingested: `ai-agents/knowledge-base/uptrace-knowledge-base.md` (two identity counters) → **updated** [[wiki/systems/telemetry]]
- Ingested: `ai-agents/sprints/plan-sprint-7.md` → **updated** [[wiki/decisions/sprint-7]] — **54 rows — 41 Done · 6 Backlog · 1 Blocked · 4 Moved · 2 Cancelled; 7 open** (was 53 / 9), counted by me by leading status glyph.
- Ingested: `ai-agents/sprints/plan-sprint-8.md` → **updated** [[wiki/decisions/sprint-8]] — **16 rows — 2 Done · 6 Backlog · 8 Moved; 6 open** (was 13 / 4), counted by me.
- Ingested: `ai-agents/sprints/backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] — **137 rows — 98 Backlog · 28 Moved · 5 Done · 3 Blocked · 3 Cancelled; 101 open** (was 136 / 100), counted by me; `0403` filed.
- Skipped (already covered — `backlog/` → `done/`/`cancelled/` link repoints for `0323`/`0332` only, checked by word diff): the done briefs `0317`, `0322`, `0325`, `0340`, `0397`.
- **Also updated (dated notes / back-links, history kept):** [[wiki/decisions/adr-121-login-signature-24h-window]], [[wiki/decisions/adr-numbering-two-series]], [[wiki/systems/player-profile-store]], [[wiki/tasks/approved-name-in-multiplayer-matches]], [[wiki/tasks/approved-name-in-matches-investigation]], [[wiki/tasks/citizen-verified-icon]], [[wiki/tasks/private-lobby-citizen-perk]], [[wiki/tasks/session-verified-status-line]], [[wiki/tasks/verified-login-enforce]], [[wiki/tasks/verified-login-enforce-live]], [[wiki/tasks/verified-login-shadow-mode]], [[wiki/tasks/authenticated-profile-read]], [[wiki/tasks/supertest-profile-server-flake]], [[wiki/tasks/stale-build-detection]], [[wiki/tasks/stale-login-fix-decision]]
- ⚠️ **Source vs repo — "Not committed" is stale:** the `0332` and `0404` close records (briefs, Sprint 7 rows) say *"Not committed (owner commits)"*, but both builds' `src/` and `tests/` are in `077c9e3` (`git show --stat`). `git tag --contains 077c9e3` → none ⇒ **committed, not deployed**. Recorded on the pages; sources not changed.
- ⚠️ **Source vs repo — ADR-124 and its notes on ADR-103/113/115/116 say "accepted, not built"**; `0332`'s build closed later the same day. Recorded as a 🔧 note on each vault page; canonical ADRs not changed.
- ⚠️ **`0404`'s brief carries no close note**; its close record (verify, 7/7 browser check, review) was taken from the Sprint 7 row, which marks parts as *"relayed by `fkit-lead`; not in the worklog"*. The worklog's build entry still says the browser checks were *"NOT RUN"* (they ran afterwards, per the row).
- ✔️ **Re-checked this run:** anchors `export const MAX_LATE_PROFILE_SESSIONS_PER_CLIENT = 2`, `getCreditableIdentity(client`, `public identityVerified`, `export function clientFromJoin`, `LONG_SESSION_REFRESH_AFTER_MS = 23 * 60 * 60 * 1000`, `export function reloadWithoutHash`, `isLongSessionRefreshShowing` (in `Main.ts`), `z-index: 10002` and both counter names matched in the tree.
- [[wiki/index]]: 3 new entries (ADR-124, tasks `0332`, `0404`); 18 entries annotated.
- **Targeted lint on 30 touched pages (+ `index.md`):** 0 broken wiki-links (931 checked); every target indexed; 35 one-way links found while writing (the three new pages ↔ existing pages; `cancelled-tasks` ↔ ADR-122/123/`sprint-7`) and fixed with back-links.
- 🔒 **Secret scan on this run's vault diff and the 3 new pages: clean** — no URL, IP, connection string, token, key, digest or full SHA in page content (the plan blob SHAs in the sources were not copied).
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. Nothing committed or pushed.

## 2026-10-08 — ingest (sync)

- **Sync window:** `077c9e3` → HEAD (`6f1d737c7ae07f9a3757e4dad13010da3ed88bdd`). Commits: `f986ec5` ("Wiki sync" — vault only), `55598f2` ("Sprint push"), `c12cd8e` ("DEPLOY prod: bump version to 0.0.157"), `22189fd` and `6f1d737` ("Sprint push", 2026-10-08 15:16–15:17 +0300). Spawned by `fkit-lead` on the owner's `/fkit-wiki-sync`, no argument. Tree clean before the run.
- ⚠️ **Caller's premise vs the repo:** the caller said today's task work (briefs `0407`–`0413`, `0415`–`0418`; `0414` cancelled; `0396`/`0398`/`0400`/`0401` closed; three board edits) was **uncommitted** and outside the window. **Not so at the time of this run:** all of it is committed in `22189fd` / `6f1d737` (`git status` clean, no diff vs HEAD), so it was ingested **from the committed git delta**. Recorded as found, not as told.
- **Changed source files detected under `ai-agents/` (vault excluded): 34. Ingest-worthy after the filter: 12; new substance in 8.** Filtered out: 15 backlog briefs (`0382`, `0383`, `0402`, `0405`, `0407`–`0413`, `0415`–`0418` — open; summarised on the board pages only) and 7 working artifacts (worklogs of `0402`, `0396`, `0398`, `0400`, `0401`; snippets of `0396`, `0401` — the five done-task ones read as the evidence for their pages). The `0396`/`0398`/`0401` briefs are R099 renames with a status edit, so ingested.
- Ingested: `ai-agents/tasks/done/0396-verify-0250-s3b-live-deploy-the-verified-owner-view-and-confirm-it-in-production/brief.md` (+ worklog) → **created** [[wiki/tasks/authenticated-profile-read-live]]
- Ingested: `ai-agents/tasks/done/0398-verify-0248-live-paid-citizens-see-no-interstitial-ads-in-production/brief.md` (+ worklog) → **created** [[wiki/tasks/paid-citizen-ad-free-live]]
- Ingested: `ai-agents/tasks/done/0400-verify-0397-live-the-session-status-line-shows-the-right-state-in-production/brief.md` (+ worklog) → **created** [[wiki/tasks/session-verified-status-line-live]] (check 8 NOT passed → `0418`)
- Ingested: `ai-agents/tasks/done/0401-verify-0301-live-the-citizenship-explainer-popup-works-in-production/brief.md` (+ worklog) → **created** [[wiki/tasks/citizenship-explainer-popup-live]] (local look never done)
- Ingested: `ai-agents/tasks/cancelled/0414-error-modal-copy-button-copies-through-flashistfacade-copytext/brief.md` → **updated** [[wiki/decisions/cancelled-tasks]] (new section — merged into `0413` Part B)
- Ingested: `ai-agents/sprints/plan-sprint-7.md` → **updated** [[wiki/decisions/sprint-7]] — **64 rows — 45 Done · 11 Backlog · 1 Blocked · 4 Moved · 3 Cancelled; 12 open** (was 54 / 7), counted by me by leading status glyph.
- Ingested: `ai-agents/sprints/plan-sprint-8.md` → **updated** [[wiki/decisions/sprint-8]] — **17 rows — 2 Done · 7 Backlog · 8 Moved; 7 open** (was 16 / 6), counted by me; `0418` appended at 17.
- Ingested: `ai-agents/sprints/backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] — **143 rows — 99 Backlog · 33 Moved · 5 Done · 3 Blocked · 3 Cancelled; 102 open** (was 137 / 101), counted by me; `0410`, `0411`, `0415` filed; five rows moved to Sprint 7.
- Skipped (already covered — `backlog/` → `done/` link repoints for `0396`/`0401` only, checked by word diff): the done briefs `0248`, `0301`, `0397` and `ai-agents/knowledge-base/reports/2026-10-06-0248-step1-decision-gate.md`.
- **Also updated (dated notes / status lines / back-links, history kept):** [[wiki/tasks/authenticated-profile-read]], [[wiki/tasks/paid-citizen-ad-free]], [[wiki/tasks/session-verified-status-line]], [[wiki/tasks/citizenship-explainer-popup]] (Status lines now say LIVE, old wording kept in-line), [[wiki/tasks/join-token-identity-vouch]], [[wiki/tasks/long-session-refresh-popup]] (deployed, not yet verified), [[wiki/tasks/private-lobby-citizen-perk]], [[wiki/tasks/private-lobby-tester-default]], [[wiki/tasks/yandex-invite-copies-code]], [[wiki/systems/player-profile-store]], [[wiki/systems/analytics]], [[wiki/systems/weekend-deploy-window]]; back-links only: [[wiki/decisions/adr-116-verified-login]], [[wiki/decisions/adr-123-login-numbers-monitored-not-gate]], [[wiki/tasks/verified-login-enforce-live]], [[wiki/tasks/verified-login-enforce]], [[wiki/tasks/citizenship-kill-switch-coverage]], [[wiki/tasks/analytics-p1-ad-impression-baseline]], [[wiki/tasks/citizenship-restart-prompt]], [[wiki/tasks/citizenship-paid]].
- ✔️ **Re-checked this run:** `git tag --contains` puts `6f4ab77`, `91eb99a`, `036a5c8`, `fc3f539`, `077c9e3` in both `0.0.157` and `0.0.156-profile.4`; `8d74090` is in `0.0.157` (`git log 0.0.156..0.0.157`, 38 commits).
- ⚠️ **Runbook gap:** `ai-agents/knowledge-base/weekend-deploy-slot-runbook.md` has no 2026-10-08 section; the vault's rollback targets come from `0396`'s worklog.
- ⚠️ **Wider staleness, NOT fixed here:** game `0.0.157` shipped 38 commits since `0.0.156`; 55 vault pages carry *not deployed / not yet released / not yet live* wording, and only the 13 pages in this delta's chain were re-dated. A `/fkit-wiki-lint` pass is advised.
- **Stale `backlog/` paths for `0396`/`0398`/`0400`/`0401`/`0414` (caller's request): none in the vault.** A vault-wide check of all 243 cited `ai-agents/tasks/…/NNNN-…` paths found **0** dead paths.
- [[wiki/index]]: 4 new entries (tasks `0396`, `0398`, `0400`, `0401`); 16 entries annotated.
- **Targeted lint on 20 touched pages (+ `index.md`):** 0 broken wiki-links (705 checked); every target indexed; 14 one-way links found (the four new pages ↔ existing pages; `cancelled-tasks` ↔ `0398`) and fixed with back-links.
- 🔒 **Secret scan on this run's vault diff and the 4 new pages: clean** — no URL, IP, digest, full SHA, connection string or token. The sources' image digests, the snippet's placeholder id text, and the purchase token in the owner's screenshot were not copied.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. Nothing committed or pushed.

## 2026-10-08 — lint

- Issues found: 161
- Issues fixed: 160
- Issues flagged for human review: 1
- Most significant: **156 stale "not deployed / not yet released / not yet live" claims** (126 in 61 pages + 30 `index.md` lines) — each checked against git ancestry of the deploy tags (`0.0.152`, `0.0.155`, `0.0.156`, `0.0.157`, `0.0.156-profile.1`/`.3`/`.4`, `0.0.155-telemetry.1`) and the deploy records (`0396`, `0395`, `0358`, `0363` worklogs), then marked in place with a dated `📌 *2026-10-08 lint: …*` note. History kept, nothing deleted. Claims inside dated sync notes that a later note on the same page already corrects were left alone.
- **Cohorts:** `0211` → `0.0.152` (2026-09-26) · `0217` wiring → 2026-09-26 · `0328`/`0329`/`0330` (`68303d5`) → `0.0.155` · `9cb8ee4` (`0035`/`0333`/`0334`/`0347`/`0348`), `26b85c0` (`0336`), `2247699` (`0367`), `0c9a620` (`0372`) → `0.0.156` · `e581824` (`0366`), `0355` → profile `.1` · `0356` → telemetry `.1` (verified `0363`) · `0340` → profile `.3` · `0250` S3b and `0332` profile side → profile `.4` · `8d74090` (`0353`/`0354`/`0374`/`0377`/`0380`/`0389`), `036a5c8` (`0248`/`0397`), `fc3f539` (`0301`), `077c9e3` (`0332` game side, `0404`) → `0.0.157` · `2c23d22` (`0060`), `702a8ea` (`0225`), `c910452` (`0227`), `35afc64` (`0224`) → in every production-deploy tag from `0.0.141`/`0.0.142` on. Not-verified / live-check-owed caveats (`0381`, `0390`, `0405`, `0406`) kept.
- Structural: [[wiki/tasks/lobby-window-joining-mark]] was missing the template's `## Outcome` — added from `0374`'s worklog/brief. One-way link [[wiki/tasks/analytics-p0-session-match-count]] → [[wiki/decisions/adr-111-xp-economy-rescale]] — back-link added; one this run introduced ([[wiki/systems/analytics]] → [[wiki/decisions/adr-112-free-xp-grants]]) — back-link added. 0 broken links, 0 unindexed pages, 0 orphans after the fixes.
- Stale file references: [[wiki/systems/weekend-deploy-window]] Key files named `src/client/ProfileApiClient.ts` (never existed) → `src/server/ProfileApiClient.ts`. [[wiki/systems/telemetry]] gotcha on source-map key alignment struck (`0260` removed the upload; `scripts/upload-sourcemaps.js` is gone). Other dead paths found are kept on purpose as history (`plan-sprint-4/5/6.md` old paths, `Favicon.svg`, `tests/.../` ellipsis).
- **ADR number/slug cross-check:** 24 vault ADR pages (101–124), each has exactly one knowledge-base counterpart with the same number; every `# ADR-NNN` heading matches its filename; no knowledge-base number is used twice; no non-regular entries. All slugs are abbreviations of the same decision — accepted standing style (owner ruling 2026-08-23), not flagged. **0 flags.**
- ⚠️ **Flagged (LINT WARNING):** [[wiki/systems/project-brief]] — "IAP … **not yet live**" copies `ai-agents/knowledge-base/PROJECT.md`, which still says so, but paid citizenship is live since 2026-09-26. The source needs a human edit (ADR-005).
- Checked, nothing found: glossary duplication (no second vocabulary table); secret scan of the whole vault (no credentials, connection strings, private IPs; short SHAs only); the `0415` "Yandex forbids generic tooltips" rule — no page states it as fact ([[wiki/decisions/sprint-backlog]] attributes it to the owner and flags the gap).
- ⚠️ **Coverage, said plainly:** all 314 pages were checked by script (metadata, sections, links, file paths, deploy-claim phrases); pages were read in full only where a finding pointed. Stale claims in wording outside the searched phrases may remain.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. Nothing committed or pushed.

## 2026-10-08 — ingest (sync)

- **Sync window:** `6f1d737` → HEAD (`c592f0841938eda7b0516bb1ac8176a9c04ae3b6`). Commits: `bf5a9a1` ("Wiki sync, lint, docs update", 15:56 +0300 — also carries the vault's own earlier 2026-10-08 sync + lint edits, skipped as wiki output) and `c592f08` ("Docs update", 15:59 +0300). Spawned by `fkit-lead` on the owner's `/fkit-wiki-sync`, no argument. Tree clean before the run. An earlier run of this sync was stopped by the owner before it wrote anything.
- **Changed source files detected under `ai-agents/` (vault excluded): 3. Ingest-worthy after the filter: 3; new substance in 3.**
- Ingested: `ai-agents/knowledge-base/yandex-games-platform-rules.md` (new) → **created** [[wiki/systems/yandex-games-platform-rules]] — five rules, each with its repo source. Rule 1 (no generic tooltips/hints) is sourced to the owner's own statement of 2026-10-08 and **links to no Yandex page, by owner ruling** — kept that way.
- Ingested: `ai-agents/knowledge-base/PROJECT.md` (Overview + Business-model sentences corrected, struck not deleted; link to the rules note) → **updated** [[wiki/systems/project-brief]] — **the 2026-10-08 LINT WARNING is cleared** (struck, kept as history): IAP live, paid citizenship since `0.0.154` (2026-09-26), ad-free benefit `0248` since `0.0.157` (2026-10-08, verified by `0398`).
- Ingested: `ai-agents/knowledge-base/weekend-deploy-slot-runbook.md` (appended 2026-10-08 section) → **updated** [[wiki/systems/weekend-deploy-window]] — the earlier *runbook gap* warning struck; pre-flight, rollback targets, rollback rules (`citizenship_ui` off is the chosen pairing path), DevTools check, watch, counter restart, and the post-deploy pointers (`0416`, `0411`, `0418`, the empty player row) recorded.
- **Also updated (dated notes / back-links, history kept):** [[wiki/tasks/authenticated-profile-read-live]] (runbook-gap bullet now history), [[wiki/decisions/sprint-backlog]] (`0415`'s "rule not in the wiki" gap closed); back-links only: [[wiki/decisions/adr-106-flags-suppressed]], [[wiki/tasks/citizenship-xp-progress-ui]], [[wiki/decisions/adr-119-yandex-invite-sdk-link-plus-code]], [[wiki/tasks/yandex-invite-link-decision]], [[wiki/tasks/yandex-invite-copies-code]], [[wiki/tasks/telegram-link]], [[wiki/decisions/adr-118-archive-read-through-game-server]], [[wiki/systems/player-profile-store]], [[wiki/tasks/yandex-catalog-registration]], [[wiki/decisions/sprint-7]], [[wiki/tasks/private-lobby-citizen-perk]], [[wiki/tasks/paid-citizen-ad-free-live]].
- Skipped (already covered): none.
- [[wiki/index]]: 1 new entry (platform rules); 2 entries annotated (project brief, weekend deploy window).
- **Targeted lint on 17 touched pages (+ `index.md`):** 0 broken wiki-links (868 checked); every target indexed; 0 one-way links after adding 13 back-links this run.
- 🔒 **Secret scan on this run's vault diff: clean** — no URL, IP, digest, full SHA, connection string or token in page content. The runbook's image digests were not copied. No link to any Yandex page added.
- ⚠️ **Not verified by the vault:** the runbook section's facts are taken from closed worklogs (as the section itself says); nothing was re-checked on any server. The rules note's statuses (`0010` 🚧 Blocked, `0412`/`0415` 🔲 Backlog) are as the source read on 2026-10-08.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. Nothing committed or pushed.

## 2026-10-08 — ingest (sync)

- **Sync window:** `c592f08` → HEAD (`a555111c56e714c66881202d281d7e8f33c2640f`). Commits: `fcd2fed` ("Wiki sync" — vault only, skipped as wiki output) and `a555111` ("Sprint push", 2026-10-08 20:53 +0300). Spawned by `fkit-lead` on the owner's `/fkit-wiki-sync`, no argument. Tree clean before the run.
- ⚠️ **Caller's premise vs the repo:** the caller said today's Sprint 7 work (`0407`, `0408`, `0409`, `0412`, `0413`, `0416`, `0417`, `0382` moved to `done/`; new briefs `0419`, `0420`; the `CLAUDE.md` jest-worker note) was **uncommitted** and outside the window. **Not so at the time of this run:** all of it is in `a555111` (`git status` clean), so it was ingested **from the committed git delta**. 0 of today's changes were outside the window. Recorded as found, not as told.
- **Changed source files detected under `ai-agents/` (vault excluded): 61. Ingest-worthy after the filter: 19; new substance in 12.** Filtered out: 7 backlog briefs (`0376`, `0381`, `0383`, `0410`, `0411` — link repoints only; `0419`, `0420` — new, open; summarised on the board pages only) and 35 working artifacts (`plan.md` / `worklog.md` / `review.md` / `screenshots/` of the eight done tasks and `0199`'s worklog — the eight tasks' ones read as the evidence for their pages).
- Ingested: `ai-agents/tasks/done/0382-…/brief.md` (+ plan, worklog, review) → **created** [[wiki/tasks/yandex-invite-sdk-link]]
- Ingested: `ai-agents/tasks/done/0407-…/brief.md` (+ worklog, review) → **created** [[wiki/tasks/paid-citizen-thank-you-line]]
- Ingested: `ai-agents/tasks/done/0408-…/brief.md` (+ worklog, review) → **created** [[wiki/tasks/explainer-paid-only-subheading]]
- Ingested: `ai-agents/tasks/done/0409-…/brief.md` (+ worklog, review) → **created** [[wiki/tasks/explainer-buy-for-earned-citizens]]
- Ingested: `ai-agents/tasks/done/0412-…/brief.md` (+ worklog, review) → **created** [[wiki/tasks/start-screen-private-tab]]
- Ingested: `ai-agents/tasks/done/0413-…/brief.md` (+ worklog, review) → **created** [[wiki/tasks/join-modal-paste-hint]]
- Ingested: `ai-agents/tasks/done/0416-…/brief.md` (+ worklog, review) → **created** [[wiki/tasks/worker-route-query-string]]
- Ingested: `ai-agents/tasks/done/0417-…/brief.md` (+ worklog, review) → **created** [[wiki/tasks/explainer-popup-wider]]
- Ingested: `ai-agents/knowledge-base/analytics-event-reference.md` (`UI:Tap:PrivateTab`, `UI:Tap:PurchasePaidCitizenshipExplainer`, funnel line) → **updated** [[wiki/systems/analytics]]
- Ingested: `ai-agents/sprints/plan-sprint-7.md` → **updated** [[wiki/decisions/sprint-7]] — **64 rows — 53 Done · 3 Backlog · 1 Blocked · 4 Moved · 3 Cancelled; 4 open** (was 64 / 12), counted by me by leading status glyph.
- Ingested: `ai-agents/sprints/plan-sprint-8.md` → **updated** [[wiki/decisions/sprint-8]] — **18 rows — 2 Done · 8 Backlog · 8 Moved; 8 open** (was 17 / 7), counted by me; `0420` appended at 18 (owner: *"Keep rank 18"*).
- Ingested: `ai-agents/sprints/backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] — **144 rows — 100 Backlog · 33 Moved · 5 Done · 3 Blocked · 3 Cancelled; 103 open** (was 143 / 102), counted by me; `0419` filed.
- Skipped (already covered — `backlog/` → `done/` link repoints only, checked by word diff): the done briefs `0199`, `0354`, `0380`, `0389`; the cancelled brief `0414`; `ai-agents/knowledge-base/weekend-deploy-slot-runbook.md`; `ai-agents/knowledge-base/yandex-games-platform-rules.md` (its `0412` link moved to `done/`, but its text still says 🔲 Backlog — noted on the vault page, source not changed).
- **Also updated (dated notes / back-links, history kept):** [[wiki/decisions/cancelled-tasks]], [[wiki/decisions/adr-119-yandex-invite-sdk-link-plus-code]], [[wiki/systems/networking]] (new gotcha: the nginx query-string drop), [[wiki/systems/weekend-deploy-window]], [[wiki/systems/yandex-games-platform-rules]], [[wiki/tasks/session-verified-status-line]] (verified-paid wording superseded by `0407`, old table row kept), [[wiki/tasks/citizenship-explainer-popup]], [[wiki/tasks/citizenship-explainer-popup-live]], [[wiki/tasks/private-lobby-citizen-perk]], [[wiki/tasks/paid-citizen-ad-free-live]], [[wiki/tasks/yandex-invite-copies-code]], [[wiki/tasks/yandex-invite-link-decision]], [[wiki/tasks/private-lobby-code-format]], [[wiki/tasks/private-lobby-tester-default]]; back-links only: [[wiki/decisions/adr-116-verified-login]], [[wiki/systems/flashist-init]], [[wiki/tasks/authenticated-profile-read]], [[wiki/tasks/authenticated-profile-read-live]], [[wiki/tasks/match-exit-keeps-query-string]], [[wiki/tasks/paid-citizen-ad-free]], [[wiki/tasks/start-screen-redesign-implementation]], [[wiki/tasks/start-screen-redesign-investigation]].
- ✔️ **Re-checked this run:** `git tag --contains a555111` → none ⇒ all eight builds **committed, not deployed** (the same-day deploy cleared for `0407`–`0409`, `0416` has not happened as far as the tags show). Anchors matched in the tree: `export function buildInviteLink`, `export function claimInviteCode`, `export function openInviteFromPayload`, `export function shouldAutoLaunchTutorial`, `geoconflict.privateLobby.handledInvites`, `tutorialStarting`, `loadPortalGameUrl`, `whenYandexSdkAvailable`, `invite_link_hint`, `$2$is_args$args` (in `nginx.conf`), `citizen_buy`, `purchasePaidCitizenshipExplainer`, `paid_only_title`, `width: 600px`, `::-webkit-scrollbar`, `enablePrivateTab`, `privateTab`, `private-tab-content` (both templates), `clipboardReadAvailable`, `paste_hint`, `copyText(content`, the `0407` EN string, `tab_private`, `Только для платного гражданства:`.
- ⚠️ **Source vs repo:** the close notes on the Sprint 7 rows say *"Nothing committed or deployed by this close"* — true at close; the code is now committed (`a555111`), still not deployed. Recorded on the pages; sources not changed.
- [[wiki/index]]: 8 new entries; 18 entries annotated.
- **Targeted lint on 34 touched pages (+ `index.md`):** 0 broken wiki-links (855 checked); every touched page indexed; 16 one-way links found while writing (the eight new pages ↔ existing pages) and fixed with back-links; 0 left.
- 🔒 **Secret scan on this run's vault diff and the 8 new pages: clean** — no URL, IP (one `127.0.0.1` inside the quoted nginx directive — localhost), digest, full SHA in page content, connection string or token. Plan blob SHAs and the local image tag in the sources were not copied.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. No tests run (caller asked for low CPU). Nothing committed or pushed.

## 2026-10-09 — ingest (sync)

- **Sync window:** `a555111` → HEAD (`78f9c7ba68c1bea3d168bb56be1c1f25fdfb328b`). 11 commits: `a0b2485` (`0421`), deploy bumps `fc4fdcd` / `3ec3017` / `67889bf` / `d694bba` (tags `0.0.158`–`0.0.161`), `01d1ec1`, `50e8ab3`, `fd88852`, `cf561c8`, `7ec589d`, `78f9c7b` ("Sprint push" — carries the Sprint 7 close). Spawned by the coordinating session on the owner's `/fkit-wiki-sync`, no argument. The run was interrupted once (process exit) and resumed; no page was redone.
- ⚠️ **Caller's premise vs the repo:** the caller said HEAD was `7ec589d` with the Sprint 7 close **uncommitted**. At this run's start HEAD was already `78f9c7b` and the tree was clean — the close (board `git mv` to `sprints/done/`, link repoints, `plan-index.md`) is in the committed delta and was ingested from it. Recorded as found.
- **Changed source files detected under `ai-agents/` (vault excluded): 86. Ingest-worthy after the filter: 62; new substance in 9.** Filtered out: new/modified backlog briefs (`0213`, `0219`, `0415`, `0420`, `0423`–`0426` and others — open; summarised on the board pages only) and working artifacts (`worklog.md` of `0383`, `0402`, `0421`, `0420` — read as evidence).
- Ingested: `ai-agents/tasks/done/0421-…/brief.md` (+ worklog) → **created** [[wiki/tasks/explainer-popup-shorter-text]]
- Ingested: `ai-agents/tasks/done/0383-…/brief.md` (+ worklog) → **created** [[wiki/tasks/yandex-invite-sdk-link-live]]
- Ingested: `ai-agents/tasks/done/0402-…/brief.md` (+ worklog) → **created** [[wiki/tasks/post-0340-login-reread]]
- Ingested: `ai-agents/tasks/cancelled/0422-…/brief.md` (new) → **updated** [[wiki/decisions/cancelled-tasks]] (new section; folded into `0420` item 8)
- Ingested: `ai-agents/sprints/done/plan-sprint-7.md` (moved from `sprints/plan-sprint-7.md`) → **updated** [[wiki/decisions/sprint-7]] — **✅ closed 2026-10-09; 65 rows — 56 Done · 6 Moved · 3 Cancelled; 0 open** (was 64 / 4), counted by me by leading status glyph; Source path repointed; Status field → accepted.
- Ingested: `ai-agents/sprints/plan-sprint-8.md` → **updated** [[wiki/decisions/sprint-8]] — **25 rows — 2 Done · 13 Backlog · 1 In progress · 8 Moved · 1 Cancelled; 14 open** (was 18 / 8), counted by me; banner still `🔲 Backlog`.
- Ingested: `ai-agents/sprints/backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] — **145 rows, 103 open** (was 144 / 103), counted by me; `0415` moved, `0424` filed.
- Ingested: `ai-agents/sprints/plan-index.md` → **updated** [[wiki/decisions/product-strategy]] and [[wiki/decisions/adr-108-active-sprint-pointer]] — Sprint 7 closed; **no sprint in progress**.
- **Old-path links fixed:** `ai-agents/sprints/plan-sprint-7.md` → `ai-agents/sprints/done/plan-sprint-7.md` in [[wiki/decisions/sprint-7]], [[wiki/tasks/stale-login-signature-age]], [[wiki/tasks/stale-login-client-diagnostics]]. The fourth file naming the old path is this `log.md` — append-only history, left as written.
- **Stale "committed, not deployed" claims for `a555111` corrected** (dated notes, history kept; `git tag --contains a555111` → `0.0.158`–`0.0.161`; `0420`'s worklog says shipped in `0.0.160`): [[wiki/tasks/yandex-invite-sdk-link]], [[wiki/tasks/paid-citizen-thank-you-line]], [[wiki/tasks/explainer-paid-only-subheading]], [[wiki/tasks/explainer-buy-for-earned-citizens]], [[wiki/tasks/start-screen-private-tab]], [[wiki/tasks/join-modal-paste-hint]], [[wiki/tasks/worker-route-query-string]], [[wiki/tasks/explainer-popup-wider]], [[wiki/decisions/adr-119-yandex-invite-sdk-link-plus-code]], [[wiki/tasks/yandex-invite-link-decision]], [[wiki/systems/networking]], [[wiki/tasks/private-lobby-citizen-perk]], [[wiki/tasks/citizenship-explainer-popup]], [[wiki/tasks/citizenship-explainer-popup-live]], [[wiki/tasks/paid-citizen-ad-free-live]], [[wiki/decisions/cancelled-tasks]].
- **Also updated (dated notes / back-links):** [[wiki/decisions/adr-123-login-numbers-monitored-not-gate]], [[wiki/tasks/post-24h-window-login-read]] (`0402` closed); [[wiki/systems/weekend-deploy-window]], [[wiki/systems/player-profile-store]] (`0219` G3/G4 un-paused, fuse still unwatched); [[wiki/systems/yandex-games-platform-rules]] (`0412` live, `0415` to Sprint 8); back-links only: [[wiki/systems/localization]], [[wiki/decisions/yandex-invite-portal-boundary]], [[wiki/tasks/private-lobby-tester-default]], [[wiki/tasks/yandex-invite-copies-code]], [[wiki/decisions/adr-121-login-signature-24h-window]], [[wiki/decisions/adr-122-stale-login-gate-owner-judgment]], [[wiki/tasks/authenticated-profile-read-live]], [[wiki/tasks/stale-login-fix-decision]].
- Skipped (already covered — link repoints only): the done briefs `0032`, `0035`, `0199`, `0221`, `0248`, `0250`, `0289`, `0297`, `0301`, `0309`, `0317`, `0332`–`0337`, `0339`–`0341`, `0353`, `0354`, `0366`, `0367`, `0371`, `0373`, `0374`, `0377`, `0380`, `0382`, `0389`, `0391`, `0392`, `0395`, `0396`, `0398`, `0400`, `0401`, `0404`, `0407`–`0409`, `0412`, `0413`, `0416`, `0417`; cancelled `0308`, `0323`, `0414`; `sprints/done/plan-sprint-4/5/6.md`; `sprints/sprint-backlog.md`; `knowledge-base/weekend-deploy-slot-runbook.md`.
- [[wiki/index]]: 3 new entries; 28 entries annotated.
- **Targeted lint on 38 touched pages (+ `index.md`):** 0 broken wiki-links (914 checked); every touched page indexed; 1 one-way link found ([[wiki/decisions/sprint-8]] → [[wiki/systems/yandex-games-platform-rules]]) and fixed; 12 back-links added for the three new pages.
- 🔒 **Secret scan on this run's vault diff and the 3 new pages: clean** — no URL with an id, IP, digest, connection string or token. Invite links recorded as shapes only; public portal hostnames only (owner ruling 2026-08-29).
- ⚠️ **Source drift, not changed (ADR-005):** `plan-index.md`'s Sprint 7 row still says *"No goal set yet"* (goal set 2026-10-02).
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. No tests run. Nothing committed or pushed.

## 2026-10-09 — ingest (sync)

- **Sync window:** `78f9c7b` → HEAD (`9dd117ad5725b6a990e643f80f8b7057e804c0a4`). 4 commits: `512c0ed` (wiki sync), `1926f4c` (`0427` built), `b6ca6f6` (`0427` closed), `9dd117a` (Sprint 8: private-lobby gate tasks moved in, `0428` filed). Spawned by the coordinating session on the owner's *"Commit, and do wiki sync after"*, no argument. Tree clean at start.
- **Changed source files detected under `ai-agents/` (vault excluded): 12. Ingest-worthy after the filter: 3** — `sprints/plan-sprint-8.md`, `sprints/backlog.md`, `tasks/done/0427-…/brief.md`. Filtered out: 7 backlog briefs (`0228`, `0376`, `0381`, `0390`, `0426`, `0428`, and the pre-move `backlog/` copy of `0427`) — read as context for the board rows and gate notes only; 2 working artifacts (`0427`'s `worklog.md`, both locations) — read as evidence. Also read as input (outside `ai-agents/`): the committed `CLAUDE.md` § Testing diff, `package.json` test scripts, `jest.config.ts`, the head comment of `scripts/run-jest-with-project-lock.mjs`.
- Ingested: `ai-agents/tasks/done/0427-project-wide-lock-so-only-one-full-jest-run-happens-at-a-time/brief.md` (+ worklog) → **created** [[wiki/tasks/jest-full-run-lock]]
- Ingested: same source + `CLAUDE.md` § Testing → **updated** [[wiki/tasks/jest-worker-cap]] — ⚠️ **gap closed:** the 2026-10-08 owner ruling capping `npm test` at **1** worker (committed `a555111`) had never reached the vault; this page still said 4. Dated note added (cap now 1; `--maxWorkers=N` override a no-op since `0427`), history kept.
- Ingested: same → **updated** [[wiki/tasks/test-suite-reliability-investigation]] (unit run now has `--forceExit`; the integration no-`--forceExit` rule stands; §5 note on the 1-worker cap), [[wiki/tasks/supertest-profile-server-flake]] (the `did not exit` shape is cut short on the unit run), [[wiki/systems/architecture-overview]] (dated note on the no-`--forceExit` bullet).
- Ingested: `ai-agents/sprints/plan-sprint-8.md` → **updated** [[wiki/decisions/sprint-8]] — **30 rows — 3 Done · 17 Backlog · 1 In progress · 8 Moved · 1 Cancelled; 18 open** (was 25 / 14), counted by me by leading status glyph; banner still `🔲 Backlog`. Rows 26 `0427`, 27 `0376`, 28 `0228`, 29 `0381`, 30 `0428`; three owner rulings (`0390` must pass first; flip before the final Sprint 8 deploy; `0389`'s checks stay in `0376`).
- Ingested: `ai-agents/sprints/backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] — **145 rows, 100 open** (was 145 / 103), counted by me: 97 Backlog · 37 Moved · 5 Done · 3 Blocked · 3 Cancelled.
- Ingested: same two boards (+ `0428`'s brief as context) → **updated** [[wiki/tasks/private-lobby-citizen-perk]] (gate items moved to Sprint 8, `0428` filed, item 4 now needs `0390`; gate not met), [[wiki/tasks/private-lobby-idle-end]] (`0390` now gates the flip), [[wiki/tasks/yandex-invite-copies-code]] (`0381` moved to Sprint 8; steps 1 and 6 superseded by `0382`).
- Skipped: no ingest-worthy file skipped. `0428` and the moved gate tasks are open — no task pages, summarised on the board and gate pages only.
- [[wiki/index]]: 1 new entry; 6 entries annotated.
- **Targeted lint on 10 touched pages (+ `index.md`):** 0 broken wiki-links (296 checked); every link target indexed; every page the new page links to links back; 4 back-links added ([[wiki/decisions/sprint-8]] ↔ [[wiki/tasks/private-lobby-citizen-perk]] / [[wiki/tasks/yandex-invite-copies-code]], [[wiki/tasks/jest-worker-cap]] → [[wiki/systems/architecture-overview]]).
- 🔒 **Secret scan on this run's vault diff and the new page: clean** — no URL, IP, connection string, token, key or full SHA in page content (the only hit was pre-existing prose about an owner password change, no value).
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. No tests run. Nothing committed or pushed.

## 2026-10-10 — ingest (sync)

- **Sync window:** `9dd117a` → HEAD (`96c209e1e58e7813fd21e75fcce56cc3c89447b8`). Source commits: `bcc9bf0` ("Sprint push", 10:26 +0300 — the Sprint 8 ship-loop closes `0415`, `0423`, `0425`, `0228`, `0431` and their code) and `4fb073a` ("Sprint push", 19:01 +0300). Spawned by `fkit-lead` on the owner's `/fkit-wiki-sync`, no argument. Tree clean at start (HEAD `4fb073a`).
- ⚠️ **Caller's premise vs the repo:** the caller said the closes of `0351`, `0370`, `0376`, `0381`, `0390`, `0405`, `0406`, the new briefs `0432`–`0435` and the `plan-sprint-8.md` / `backlog.md` edits were **uncommitted**. **Not so at this run's start:** all of it is in `4fb073a` (`git status` clean), so it was ingested **from the committed delta**. Recorded as found.
- ⚠️ **A commit landed DURING this run, not made by the wiki role:** `96c209e` ("Wiki sync", 19:12:34 +0300, the owner's git identity) captured this run's **partial** vault edits (pages written up to that moment). It touches only `ai-agents/wiki-vault/` (checked), so the watermark is set to it without skipping any source. Edits made after it (the `index.md` entries, a back-link pass, one wording fix, this log entry, the watermark) are **uncommitted**.
- **Changed source files detected under `ai-agents/` (vault excluded): 133** (57 of them screenshots). **Ingest-worthy after the filter: 39; new substance in 16.** Filtered out: 13 backlog briefs (`0229`, `0230`, `0252`, `0419`, `0420`, `0424`, `0428`, `0429`, `0430`, `0432`–`0435` — open; summarised on the board pages only, `0428`/`0430` read as context) and the working artifacts (`plan.md` / `worklog.md` / `review.md` / `screenshots/` — the worklogs of the twelve newly closed tasks read as evidence).
- Ingested: `ai-agents/tasks/done/0228-…/brief.md` (+ worklog) → **created** [[wiki/tasks/join-lobby-race-fix]]
- Ingested: `ai-agents/tasks/done/0415-…/brief.md` (+ worklog) → **created** [[wiki/tasks/no-native-tooltips]]
- Ingested: `ai-agents/tasks/done/0423-…/brief.md` (+ worklog) → **created** [[wiki/tasks/dark-modal-scrollbar]]
- Ingested: `ai-agents/tasks/done/0425-…/brief.md` (+ worklog) → **created** [[wiki/tasks/tester-roles-command]]
- Ingested: `ai-agents/knowledge-base/profile-tester-roles-runbook.md` (new) → **created** [[wiki/systems/profile-tester-roles]]
- Ingested: `ai-agents/tasks/done/0431-…/brief.md` (+ worklog) → **created** [[wiki/tasks/routes-it-test-verified-field]]
- Ingested: `ai-agents/tasks/done/0351-…/brief.md` (+ worklog, incl. its later correction entry) → **created** [[wiki/tasks/worker-reuses-page-map-live]]
- Ingested: `ai-agents/tasks/done/0370-…/brief.md` (+ worklog) → **created** [[wiki/tasks/public-lobby-one-minute-live]]
- Ingested: `ai-agents/tasks/done/0376-…/brief.md` (+ worklog) → **created** [[wiki/tasks/private-lobby-production-test]]
- Ingested: `ai-agents/tasks/done/0381-…/brief.md` (+ worklog) → **created** [[wiki/tasks/yandex-invite-copies-code-live]]
- Ingested: `ai-agents/tasks/done/0390-…/brief.md` (+ worklog) → **created** [[wiki/tasks/private-lobby-idle-end-live]]
- Ingested: `ai-agents/tasks/done/0405-…/brief.md` (+ worklog) → **created** [[wiki/tasks/join-token-identity-vouch-live]]
- Ingested: `ai-agents/tasks/done/0406-…/brief.md` (+ worklog) → **created** [[wiki/tasks/long-session-refresh-popup-live]]
- Ingested: `ai-agents/knowledge-base/profile-backup-restore-runbook.md` (drill inventory 10 → 11 tables, `tester_role_snapshots`) → **updated** [[wiki/systems/player-profile-store]], [[wiki/tasks/profile-backup-restore-reproof-006]] (dated notes; the 2026-09-16 "all 10 tables" proof kept, marked not re-run on the 11-table schema)
- Ingested: `ai-agents/sprints/plan-sprint-8.md` → **updated** [[wiki/decisions/sprint-8]] — **34 rows — 15 Done · 9 Backlog · 1 In progress · 8 Moved · 1 Cancelled; 10 open** (was 30 / 18), counted by me by leading status glyph; line-3 banner still `🔲 Backlog — 2026-09-29`.
- Ingested: `ai-agents/sprints/backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] — **148 rows — 100 Backlog · 37 Moved · 5 Done · 3 Blocked · 3 Cancelled; 103 open** (was 145 / 100), counted by me; `0432`, `0434`, `0435` filed.
- **Updated with dated notes (history kept):** [[wiki/systems/client-game-teardown]] (`0228` fixed; ⚠️ flags its stale "open" rows for `0231`–`0233`), [[wiki/tasks/private-lobby-citizen-perk]], [[wiki/tasks/private-lobby-tester-default]], [[wiki/tasks/private-lobby-idle-end]], [[wiki/tasks/private-lobby-code-format]], [[wiki/tasks/yandex-invite-copies-code]], [[wiki/tasks/yandex-invite-sdk-link-live]], [[wiki/decisions/adr-119-yandex-invite-sdk-link-plus-code]], [[wiki/tasks/host-window-poll-before-lobby]], [[wiki/tasks/worker-reuses-page-map]], [[wiki/tasks/public-lobby-one-minute]], [[wiki/tasks/join-token-identity-vouch]], [[wiki/decisions/adr-124-join-token]], [[wiki/tasks/long-session-refresh-popup]], [[wiki/systems/yandex-games-platform-rules]], [[wiki/tasks/explainer-popup-wider]], [[wiki/systems/weekend-deploy-window]] (what waits for a deploy). **Back-links only:** [[wiki/tasks/yandex-invite-sdk-link]], [[wiki/decisions/yandex-invite-portal-boundary]], [[wiki/tasks/start-screen-private-tab]], [[wiki/tasks/crashed-game-teardown-seam]], [[wiki/tasks/orphaned-performance-monitors-lobby-rejoin]], [[wiki/tasks/lobby-close-leftovers-investigation]], [[wiki/tasks/name-change-operator-decide-command]], [[wiki/decisions/adr-116-verified-login]], [[wiki/tasks/test-suite-reliability-investigation]], [[wiki/features/reconnection]], [[wiki/systems/architecture-overview]], [[wiki/decisions/adr-121-login-signature-24h-window]], [[wiki/systems/analytics]], [[wiki/tasks/post-0340-login-reread]].
- Skipped (already covered — `backlog/` → `done/` link repoints only, checked by word diff): the done briefs `0199`, `0225`, `0227`, `0231`, `0232`, `0233`, `0332`, `0335`, `0353`, `0354`, `0358`, `0363`, `0373`, `0380`, `0382`, `0383`, `0389`, `0392`; `knowledge-base/decisions/adr-119-…md`, `knowledge-base/weekend-deploy-slot-runbook.md`, `knowledge-base/yandex-games-platform-rules.md`; `sprints/done/plan-sprint-4.md`, `sprints/done/plan-sprint-7.md`.
- ✔️ **Re-checked this run:** `git tag --contains bcc9bf0` → none ⇒ `0228`, `0415`, `0423`, `0425`, `0431` **committed, not deployed**. Anchors matched in the tree: `LobbyJoinSequence.ts` (`beginJoin`, `runJoin`), `Flashist Adaptation: task 0415` in `Button.ts` and `Modal.ts`, `darkScrollbarStyles` in the four components, `NoNativeTooltips.test.ts`, `DarkScrollbar.test.ts`, `max-age=300` in `Master.ts`, `migrations/008_tester_role_snapshots.sql`, the `tester-role` npm script.
- **Old-path check (caller's request):** no vault page links to a `tasks/backlog/` path of a task now in `done/`. The nine `tasks/backlog/` paths left in the vault (`0031`, `0048`, `0073`, `0205`, `0207`, `0209`, `0210`, `0212`, `0242`) all still resolve — those tasks are still on the Backlog board.
- [[wiki/index]]: 13 new entries (12 task pages, 1 system page); 21 entries annotated.
- **Targeted lint on 48 touched pages (+ `index.md`):** 0 broken wiki-links (1,011 checked); every touched page and link target indexed; 9 one-way links found while writing and fixed with back-links; 0 left.
- 🔒 **Secret scan on this run's vault diff: clean** — no URL, IP, connection string, token, full SHA in page content (the watermark file holds the commit SHA by design). No lobby code, game id, player id or log pattern copied from the worklogs.
- ⚠️ **Flagged, not fixed:** [[wiki/systems/client-game-teardown]] still marks `0231`, `0232`, `0233` "open" though all three are `✅ Done` in `done/` since 2026-09-13/14, and none has a task page — needs a dedicated ingest of those three briefs + worklogs (this window held only link repoints for them, so no outcome was invented).
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. No tests run. Nothing committed or pushed by the wiki role (`96c209e` was not made by this run).

## 2026-10-10 — lint

- Issues found: 24
- Issues fixed: 23
- Issues flagged for human review: 1
- Most significant: **the sync's flag on [[wiki/systems/client-game-teardown]] is resolved** — `0231`, `0232` and `0233` are recorded as done from their briefs + worklogs (all `✅ Done (agent-closed — not owner-verified)`, built 2026-09-13/14; code in `6822210` and `a953271`, both in every production-deploy tag from `0.0.152` on, checked with `git tag --contains`; code anchors `game_error`, `connectionCheckTimeout`, `isStopped` matched in the tree). Recorded: `0232` makes the tick error reach the main thread (site A now reachable); `0231` makes `stop()` run on every exit route, with its leak measured first and found reachable only on in-page routes; `0233` fixes the kick and pre-runner lobby-error sites and leaves the desync site running by owner ruling. Follow-ups named only as filed (`0251`, `0252`, `0256`, `0229` — Backlog). No production check of these fixes is recorded, and the page says so. No task page was created for the three (ingest's job, not lint's).
- **Stale claims fixed (dated `📌 2026-10-10 lint` notes, history kept, nothing deleted):** 19 spots on the `0231`–`0233` cluster — [[wiki/systems/client-game-teardown]] (the sync flag struck, 5 site-map rows, 2 class-table rows, 2 section headings, the "NOTHING IS DEPLOYED" line), [[wiki/systems/game-loop]], [[wiki/tasks/crashed-game-teardown-seam]], [[wiki/decisions/sprint-4]] (2), [[wiki/systems/analytics]], [[wiki/index]] (3 entries). 4 "still open / Backlog" claims for tasks closed 2026-10-09/10: [[wiki/tasks/yandex-invite-link-decision]] (`0381`), [[wiki/tasks/start-screen-private-tab]] (`0415`), [[wiki/decisions/windoworigin-url-join-defect]] (`0380`–`0383`, `0376`), [[wiki/decisions/yandex-invite-portal-boundary]] (`0381`–`0383`).
- One-way links: 0 before the fixes; 7 introduced by this run's notes and closed with back-links ([[wiki/tasks/private-lobby-production-test]], [[wiki/tasks/yandex-invite-copies-code]], [[wiki/tasks/yandex-invite-copies-code-live]], [[wiki/tasks/yandex-invite-sdk-link]], [[wiki/tasks/yandex-invite-sdk-link-live]]). Not counted above.
- Structural: 333 pages — 0 missing metadata fields, 0 missing template sections, 0 YAML frontmatter, 0 broken wiki-links, 0 broken index entries, 0 unindexed pages, 0 orphans. 1,736 cited repo paths checked; the 9 that do not resolve are the same deliberate history as the 2026-10-08 lint (old sprint-plan paths, `.active-sprint`, `Favicon.svg`, `upload-sourcemaps.js`, `src/client/ProfileApiClient.ts` correction note, `migrations/001` shorthand).
- **ADR number/slug cross-check (all three enumerations, numeric and case-insensitive, regular files only):** 24 vault ADR pages (101–124); each has exactly one knowledge-base counterpart with the same number and the same decision (titles compared); every `# ADR-NNN` heading matches its filename; no knowledge-base number used twice; no non-regular entries. 23 slugs are abbreviations — accepted standing style (owner ruling 2026-08-23), not flagged. **0 flags.**
- Deploy-state claims: every page with a "not deployed" claim for a commit now in `0.0.158`–`0.0.161` (`a555111`) already carries the 2026-10-09 correction; `bcc9bf0` / `4fb073a` are in no tag, so their "not deployed" claims stand.
- ⚠️ **Flagged for human review (no page to put a blockquote in):** `ai-agents/wiki-vault/2026-05-10.md` — an **empty, git-tracked** file at the vault root, outside `wiki/`, not a page, not indexed; likely a stray editor daily note. Deleting a tracked file is left to the owner.
- Checked, nothing found: glossary duplication; open `LINT WARNING` blocks (none left); secret scan of the whole vault (no non-localhost IP, connection string, key, token or full 40-hex SHA in pages or the index).
- Caller's premise vs the repo: the caller said the sync's 11 vault files were uncommitted. At this run's start they were already committed (`20beda2`, "Wiki sync", 19:23 +0300) and the tree was clean. Linted as found; nothing reverted.
- ⚠️ **Coverage, said plainly:** all 333 pages checked by script (metadata, sections, links, back-links, orphans, file paths, deploy-claim phrases, status claims for today's closed tasks); read in full: the 13 pages today's sync created and every page a finding pointed at. Stale wording outside the searched phrases may remain.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. No tests run. Nothing committed or pushed.

## 2026-10-12 — lint (single fix)

- Deleted `ai-agents/wiki-vault/2026-05-10.md` — the empty (0 bytes, re-checked before deleting), git-tracked stray file flagged by the 2026-10-10 lint. **Owner ruling, 2026-10-12, verbatim: "Delete file, skip pages (Recommended)"** — option text: "The librarian deletes the empty file. No new pages for 0231–0233: they're old and low value."
- Links to it: none in `index.md` or any page. The only mentions were this log (append-only, kept) and the untracked Obsidian editor state `.obsidian/workspace.json` (`lastOpenFiles` list — not a link; left alone, Obsidian prunes it).
- Per the same ruling, **no task pages created for `0231`–`0233`**; [[wiki/systems/client-game-teardown]] already records their outcome (2026-10-10 lint).
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Deletion is in the working tree only — not staged, not committed.

## 2026-10-12 — ingest (sync)

- **Sync window:** `96c209e` → HEAD (`5449571354f88f3d0a114186eea6e18369226c9c`). Commits: `20beda2` ("Wiki sync"), `6b2b2d2` ("Wiki lint") — vault only, skipped as wiki output; `1fd4066` / `c3e545a` (game version bumps `0.0.162` / `0.0.163`, no `ai-agents/` change); `c3f52eb` and `5449571` ("Sprint push", 2026-10-11 / 2026-10-12). Spawned by `fkit-lead` on the owner's `/fkit-wiki-sync`, no argument. Tree clean at start (HEAD `5449571`); the 2026-10-12 single-fix lint's file deletion was already committed.
- **Changed source files detected under `ai-agents/` (vault excluded): 39. Ingest-worthy after the filter: 16; new substance in 10.** Filtered out: 13 backlog files (`0384`, `0424`, `0428` — notes only, read as context; `0426`'s draft and worklog; new open briefs `0438`–`0443`, summarised on the board pages only) and the working artifacts (`plan.md` / `worklog.md` / `review.md` — the six closed tasks' ones read as evidence).
- Ingested: `ai-agents/tasks/done/0420-…/brief.md` (+ worklog) → **created** [[wiki/tasks/sprint-7-fixes-live-checklist]]
- Ingested: `ai-agents/tasks/done/0429-…/brief.md` (+ worklog) → **created** [[wiki/tasks/no-native-tooltips-live]]
- Ingested: `ai-agents/tasks/done/0430-…/brief.md` (+ worklog) → **created** [[wiki/tasks/tester-roles-live]]
- Ingested: `ai-agents/tasks/done/0433-…/brief.md` (+ worklog) → **created** [[wiki/tasks/join-lobby-race-fix-live]]
- Ingested: `ai-agents/tasks/done/0436-…/brief.md` (+ plan, worklog, review) → **created** [[wiki/tasks/backup-dryrun-minio-image]]
- Ingested: `ai-agents/tasks/done/0437-…/brief.md` (+ plan, worklog, review) → **created** [[wiki/tasks/exit-confirm-popup]]
- Ingested: `ai-agents/sprints/plan-sprint-8.md` + `plan-index.md` → **updated** [[wiki/decisions/sprint-8]] — **banner flipped to `🔄 In progress — 2026-10-12`** (owner ruling *"Mark it started (Recommended)"*); **40 rows — 21 Done · 9 Backlog · 1 In progress · 8 Moved · 1 Cancelled; 10 open** (was 34 / 10), counted by me by leading status glyph; `0440`–`0443` appended (summary only, open briefs).
- Ingested: `ai-agents/sprints/backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] — **152 rows — 102 Backlog · 39 Moved · 5 Done · 3 Blocked · 3 Cancelled; 105 open** (was 148 / 103), counted by me; `0436`/`0437` filed + moved, `0438`/`0439` filed.
- **Updated with dated `📌 2026-10-12 sync` notes (history kept, nothing deleted):** [[wiki/tasks/join-lobby-race-fix]], [[wiki/tasks/no-native-tooltips]], [[wiki/tasks/dark-modal-scrollbar]] (deployed in `0.0.162`/`0.0.163` — their "NOT deployed" lines marked history), [[wiki/tasks/tester-roles-command]], [[wiki/systems/profile-tester-roles]], [[wiki/systems/player-profile-store]] (on the box since 2026-10-10), [[wiki/tasks/profile-backup-restore-reproof-006]], [[wiki/tasks/postgres-backup-routine]] (dry-run harness green on 11 tables — local harness, not the live-box drill), [[wiki/tasks/private-lobby-citizen-perk]], [[wiki/tasks/private-lobby-tester-default]], [[wiki/systems/client-game-teardown]], [[wiki/systems/yandex-games-platform-rules]], [[wiki/systems/weekend-deploy-window]], and the eight `0420` build pages [[wiki/tasks/worker-route-query-string]], [[wiki/tasks/explainer-paid-only-subheading]], [[wiki/tasks/explainer-buy-for-earned-citizens]] (its "blocked" note now history), [[wiki/tasks/paid-citizen-thank-you-line]], [[wiki/tasks/explainer-popup-wider]], [[wiki/tasks/start-screen-private-tab]], [[wiki/tasks/join-modal-paste-hint]], [[wiki/tasks/explainer-popup-shorter-text]]. **Back-links only:** [[wiki/decisions/sprint-7]], [[wiki/decisions/cancelled-tasks]], [[wiki/tasks/yandex-invite-sdk-link-live]], [[wiki/systems/localization]].
- Skipped (already covered — `backlog/` → `done/` link repoints only, checked by word diff): the done briefs `0228`, `0415`, `0421` (+ worklog), `0423`, `0425`; the cancelled brief `0422`; `sprints/done/plan-sprint-7.md`.
- ✔️ **Re-checked this run:** `git tag --contains bcc9bf0` → `0.0.161-profile.1`, `0.0.162`, `0.0.163` ⇒ `0228`, `0415`, `0423`, `0425` deployed 2026-10-10. `git tag --contains 5449571` → none ⇒ `0437` **committed, not deployed**. Anchors matched in the tree: `askToLeaveMatch` in `GameRightSidebar.ts` and `SettingsModal.ts`, `exit_confirm_modal` in `en.json` and `ru.json`, `<exit-confirm-modal>` in both HTML templates, `pgsty/minio` in `tests/profile-backup-dryrun.sh`.
- **Old-path check (caller's request):** no vault page or index entry links to a `tasks/backlog/` path of `0420`, `0422`, `0429`, `0430`, `0433`, `0436` or `0437` — nothing to fix.
- [[wiki/index]]: 6 new task entries; 6 entries annotated (`sprint-8`, `sprint-backlog`, `join-lobby-race-fix`, `no-native-tooltips`, `dark-modal-scrollbar`, `tester-roles-command`).
- **Targeted lint on 33 touched pages (+ `index.md`):** 0 broken wiki-links (827 checked); every touched page indexed; 5 one-way links found and fixed with back-links; 0 left.
- 🔒 **Secret scan on this run's vault diff: clean** — no URL, IP, connection string, token, digest or full SHA in page content (the watermark file and this log line hold the commit SHA by design). No player id, lobby code, image digest or log line copied from the worklogs.
- ⚠️ **Flagged, not fixed:** `0430`'s worklog did not record the new profile version tag; a git tag `0.0.161-profile.1` (2026-10-10) exists and is recorded on the pages as **likely, not confirmed**. Why two game tags (`0.0.162`, `0.0.163`) were cut 27 minutes apart is not in the sources — left unexplained.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. No tests run. Nothing committed or pushed.
- 📌 **Correction, same run (relayed by `fkit-lead`, who ran the 2026-10-10 deploy):** game `0.0.162` was built and pushed but **never deployed** — the first `./build-deploy.sh prod` stopped at the copy step on an SSH password-login refusal; the second built `0.0.163` (image `20261010-212047`) and failed at the same step, and the owner shipped that image with `./deploy.sh prod 20261010-212047`. `0228`/`0415`/`0423` went live in `0.0.163` only (~18:43 UTC). The `0441` brief independently records the copy-step failure. Corrected on [[wiki/tasks/join-lobby-race-fix]], [[wiki/tasks/no-native-tooltips]], [[wiki/tasks/dark-modal-scrollbar]], [[wiki/tasks/explainer-popup-wider]], [[wiki/systems/client-game-teardown]], [[wiki/systems/weekend-deploy-window]], [[wiki/decisions/sprint-8]], [[wiki/index]]. The "two game tags 27 minutes apart, unexplained" ⚠️ above is withdrawn. The profile tag stays "likely `0.0.161-profile.1`, not confirmed" — the live container runs by digest only, so the tag cannot be read on the box (noted on [[wiki/tasks/tester-roles-live]]).

## 2026-10-13 — ingest (sync)

- **Sync window:** `5449571` → HEAD (`dd9a8fdc17592c91806a5dec87492ab4cffdea2a`). Source commits: `779ddc2` (`0441` + `0443`), `bf8c7c5` (`0447` moved to Sprint 8), `910bc14` (`0447` + verify task `0450`), `dd9a8fd` ("Sprint push" — `0428`/`0440` closes); `5df9541` is the previous wiki sync (vault only). Spawned by `fkit-lead` on the owner's `/fkit-wiki-sync`, no argument.
- ⚠️ **Caller's premise vs the repo:** the caller said the `0428`/`0440` closes and the `0426`/`0435`/`0433`/`plan-sprint-8.md` edits were **uncommitted** and out of scope. **Not so:** all of it is in `dd9a8fd`, and `git status` showed a clean tree at this run's start — so it was ingested **from the committed delta**. Recorded as found.
- **Changed source files detected under `ai-agents/` (vault excluded): 30. Ingest-worthy after the filter: 9; new substance in 8.** Filtered out: 7 open backlog briefs (`0435`, `0442`, `0444`–`0446`, `0448`–`0450` — summarised on the board pages only; `0442`/`0445`/`0449`/`0450` read from the board rows) and the working artifacts (`plan.md` / `worklog.md` / `review.md`; the worklogs, plans and review ledgers of `0428`, `0440`, `0441`, `0443`, `0447` read as evidence; `0426`'s worklog read for the flag values).
- Ingested: `ai-agents/tasks/done/0428-…/brief.md` (+ worklog) → **created** [[wiki/tasks/private-lobbies-everyone-flag-flip]]
- Ingested: `ai-agents/tasks/done/0440-…/brief.md` (+ worklog) → **created** [[wiki/tasks/yandex-outage-recovery-checklist]]
- Ingested: `ai-agents/tasks/done/0441-…/brief.md` (+ plan, review, worklog) → **created** [[wiki/tasks/deploy-ssh-key-login]]
- Ingested: `ai-agents/tasks/done/0443-…/brief.md` (+ plan, review, worklog) → **created** [[wiki/tasks/ssh-security-alerts]]
- Ingested: `ai-agents/tasks/done/0447-…/brief.md` (+ plan, review, worklog) → **created** [[wiki/tasks/game-deploy-env-file-cleanup]]
- Ingested: `ai-agents/knowledge-base/alert-delivery-runbook.md` (new SSH-alerts pointer) → **updated** [[wiki/systems/alert-delivery]]
- Ingested: `ai-agents/sprints/plan-sprint-8.md` → **updated** [[wiki/decisions/sprint-8]] — **44 rows — 26 Done · 8 Backlog · 1 In progress · 8 Moved · 1 Cancelled; 9 open** (was 40 / 10), counted by me by leading status glyph.
- Ingested: `ai-agents/sprints/backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] — **156 rows — 105 Backlog · 40 Moved · 5 Done · 3 Blocked · 3 Cancelled; 108 open** (was 152 / 105), counted by me; `0444`, `0446`, `0448` filed, `0447` filed + moved.
- **Updated with dated `2026-10-13 sync` notes (history kept, nothing deleted):** [[wiki/systems/weekend-deploy-window]] (deploy queue + exit-3 warning), [[wiki/tasks/private-lobby-citizen-perk]], [[wiki/tasks/private-lobby-tester-default]], [[wiki/tasks/private-lobby-code-format]], [[wiki/tasks/private-lobby-production-test]], [[wiki/tasks/yandex-invite-copies-code-live]], [[wiki/tasks/join-lobby-race-fix-live]], and ⚠️ **corrections against older claims** on [[wiki/tasks/deployment-credential-hardening]] and [[wiki/tasks/vps-access-hardening]] (the key-first / key-based target was not in effect on the game and telemetry boxes as of 2026-10-12). **Back-links only:** [[wiki/decisions/adr-114-admin-server-alert-relay]], [[wiki/tasks/uptrace-alert-delivery-to-telegram]], [[wiki/tasks/alert-path-liveness-probe]], [[wiki/tasks/profile-os-baseline-hardening]], [[wiki/decisions/vps-credential-leak-response]], [[wiki/tasks/container-log-retention]], [[wiki/systems/yandex-games-platform-rules]], [[wiki/tasks/exit-confirm-popup]], [[wiki/tasks/private-lobby-idle-end-live]].
- Skipped (already covered — `backlog/` → `done/` link repoint only, checked by diff): `ai-agents/tasks/done/0433-…/brief.md`.
- ✔️ **Re-checked this run:** `git tag --contains` → none for `5449571`, `779ddc2`, `910bc14`, `dd9a8fd` ⇒ `0437`, `0441`, `0443`, `0447` **committed, not deployed**. Content anchors matched in the tree: `SSH_ALERTS_PATH` in `SshAlerts.ts`, `PROFILE_SSH_ALERT_TOKEN` in `Server.ts`, `GAME IS DEPLOYED — HOST SETUP NOT DONE` and `run_game_host_setup()` in `deploy.sh`, `IdentitiesOnly=yes` in `deploy.sh` / `build-deploy-telemetry.sh` / `scripts/telemetry-tunnel.sh`, no `sshpass -p` left in either, `cleanup_env_file` + four signal traps in `update.sh`, `digest:ssh-security` in `package.json`, §7 and §8 headings in `docs/vps-deployment-guide.md`, `0444` item 5 marked REQUIRED.
- [[wiki/index]]: 5 new task entries; 8 entries annotated (`sprint-8`, `sprint-backlog`, `alert-delivery`, `weekend-deploy-window`, `private-lobby-citizen-perk`, `private-lobby-tester-default`, `deployment-credential-hardening`, `vps-access-hardening`).
- **Targeted lint on 26 touched pages (+ `index.md`):** 0 broken wiki-links (573 checked); every touched page indexed; 2 one-way links found and fixed with back-links; 0 left.
- 🔒 **Secret scan on this run's vault diff: clean** — no URL, IP, connection string, token value, digest or full SHA in page content (the watermark file and this log line hold the commit SHA by design). Variable names only; box counts only; no address, host, chat id or file contents copied from the worklogs.
- ⚠️ **Flagged, not fixed:** (1) 🚨 once `779ddc2` is deployed, every game deploy exits 3 until `0445` installs the root key — recorded on [[wiki/tasks/ssh-security-alerts]] and [[wiki/systems/weekend-deploy-window]]; deploy order matters. (2) `0428`'s and `0440`'s passes are owner summaries ("all good"), not itemised; 4d / item 5 not run. (3) `update.sh`'s header still says "Hetzner" (stale, reg.ru) — flagged by `0447`, unchanged in source.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. No tests run. Nothing committed or pushed.

## 2026-10-14 — ingest (sync)

- **Sync window:** `dd9a8fd` → HEAD (`2d2ab4a8ef106199f8481a50b51db071d4cf1f3f`). Commits: `f51a845` ("Wiki sync" — vault only, skipped as wiki output); `d798adb` ("DEPLOY prod: bump version to 0.0.164" — no `ai-agents/` change); `015b743`, `daa1bcc`, `2d2ab4a` ("Sprint push", 2026-10-13 / 2026-10-14). Spawned on `/fkit-wiki-sync`, no argument. Tree clean at start.
- **Changed source files detected under `ai-agents/` (vault excluded): 51. Ingest-worthy after the filter: 14; new substance in 12.** Filtered out: 21 backlog files — 20 briefs (`0009`, `0030`, `0212`, `0226`, `0230`, `0343`, `0439`, `0449`, `0450` — dated notes / link repoints; new open briefs `0452`, `0455`, `0457`, `0458`, `0460`, `0461`; `0292`/`0442`/`0453`/`0454`/`0456` intermediate backlog copies) plus `0456`'s backlog `plan.md` — summarised on the board pages only, `0452` read for the deploy consequence; and 16 working artifacts (`plan.md` / `worklog.md` / `review.md` of `0442`, `0445`, `0451`, `0453`, `0454`, `0456`, `0459` — read as evidence).
- Ingested: `ai-agents/tasks/done/0445-…/brief.md` (+ worklog) → **created** [[wiki/tasks/ssh-key-login-live]]
- Ingested: `ai-agents/tasks/done/0442-…/brief.md` (+ plan, review, worklog) → **created** [[wiki/tasks/ssh-password-login-off]]
- Ingested: `ai-agents/tasks/done/0453-…/brief.md` (+ plan, review, worklog) → **created** [[wiki/tasks/profile-deploy-key-only]]
- Ingested: `ai-agents/tasks/done/0451-…/brief.md` (+ plan, review, worklog) and `ai-agents/knowledge-base/analytics-event-reference.md` (§ *Private Lobby Events*) → **created** [[wiki/tasks/private-lobby-funnel-events]], **updated** [[wiki/systems/analytics]]
- Ingested: `ai-agents/tasks/done/0454-…/brief.md` (+ plan, review, worklog) → **created** [[wiki/tasks/private-lobby-wrong-code-not-found]]
- Ingested: `ai-agents/tasks/done/0456-…/brief.md` (+ plan, worklog) and `ai-agents/knowledge-base/reports/2026-10-14-0456-gameanalytics-per-user-event-limit-findings.md` → **created** [[wiki/tasks/gameanalytics-event-limit-recurring-spikes]], **updated** [[wiki/systems/analytics]] (limit section), [[wiki/tasks/gameanalytics-per-user-event-limit]]
- Ingested: `ai-agents/tasks/done/0459-…/brief.md` (+ worklog) → **created** [[wiki/tasks/gameanalytics-game-id-removed]]
- Ingested: `ai-agents/tasks/cancelled/0292-…/brief.md` → **updated** [[wiki/decisions/cancelled-tasks]] (new section)
- Ingested: `ai-agents/sprints/plan-sprint-8.md` → **updated** [[wiki/decisions/sprint-8]] — **51 rows — 33 Done · 8 Backlog · 1 In progress · 8 Moved · 1 Cancelled; 9 open** (was 44 / 9), counted by me by leading status glyph; banner unchanged.
- Ingested: `ai-agents/sprints/backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] — **160 rows — 108 Backlog · 40 Moved · 5 Done · 3 Blocked · 4 Cancelled; 111 open** (was 156 / 108), counted by me; `0457`, `0458`, `0460`, `0461` filed, `0292` cancelled.
- 🔴 **Corrections against older vault claims (dated notes, history kept):** the "benign — the 404 is handled as not-found" client archive read (flagged for `fkit-wiki` in `0454`'s brief) was wrong for production (200 HTML → generic error) — corrected on [[wiki/decisions/adr-104-archiving-disabled]], [[wiki/tasks/archive-endpoint-failures]], [[wiki/systems/match-logging]]; [[wiki/decisions/adr-118-archive-read-through-game-server]] notes the read is now gated. "Not deployed" lines for `0437`, `0441`, `0443`, `0447` marked history — all in game tag `0.0.164` (prod, 2026-10-13): [[wiki/tasks/exit-confirm-popup]], [[wiki/tasks/deploy-ssh-key-login]], [[wiki/tasks/ssh-security-alerts]], [[wiki/tasks/game-deploy-env-file-cleanup]].
- **Updated with dated `2026-10-14 sync` notes:** [[wiki/systems/weekend-deploy-window]] (mid-week `0.0.164`; 🚨 the next key deploy turns password login off), [[wiki/tasks/vps-access-hardening]], [[wiki/tasks/deployment-credential-hardening]] (key login now in effect), [[wiki/tasks/profile-os-baseline-hardening]], [[wiki/tasks/tutorial-abandonment-platform-segmentation]] (game ID removed; option F), [[wiki/tasks/private-lobbies-everyone-flag-flip]]. **Back-links only:** [[wiki/tasks/start-screen-private-tab]], [[wiki/tasks/private-lobby-citizen-perk]].
- Skipped (already covered — `backlog/` → `done/` / `cancelled/` link repoints only, checked by diff): `ai-agents/tasks/done/0441-…/brief.md`; `ai-agents/knowledge-base/decisions/adr-118-…md` (its vault page got a note from `0454`'s evidence instead).
- ✔️ **Re-checked this run:** `git tag --contains` → `0.0.164` and `0.0.163-telemetry.1` for `5449571`, `779ddc2`, `910bc14`; none for `daa1bcc`, `2d2ab4a` ⇒ `0442`, `0451`, `0453`, `0454` **committed, not deployed**. Anchors matched in the tree: `harden_sshd` and `00-geoconflict-hardening.conf` / `PermitRootLogin prohibit-password` in `sshd-hardening.sh`; `SSHD HARDENING (0442)` in `setup-game-host.sh` and `setup-telemetry.sh`; the option pair in the key branches of `build-deploy-profile.sh` and `build-deploy-telemetry.sh`; `archiveEnabled()` gate and `showJoinFailed` in `JoinPrivateLobbyModal.ts`; `src/client/PrivateLobbyAnalytics.ts`; 16 `PRIVATE_LOBBY_` keys in `FlashistFacade.ts`; §7 *Password login is off (task 0442)* in `docs/vps-deployment-guide.md`.
- [[wiki/index]]: 7 new task entries; 14 entries annotated.
- **Targeted lint on 28 touched pages (+ `index.md`):** 0 broken wiki-links (659 checked); every touched page indexed; one-way links introduced while writing were closed with back-links in the same run; 0 left.
- 🔒 **Secret scan on this run's vault diff: clean** — no URL, IP, connection string, token, key or full SHA in page content (the watermark file and this log line hold the commit SHA by design). **The GameAnalytics game ID is not written anywhere**; no fail2ban address, key contents, env value or `ps` line copied from the worklogs. Image tags only.
- ⚠️ **Flagged, not fixed:** (1) 🚨 with `0442` committed, the next key deploy of a game box or telemetry turns SSH password login off — `0452`'s pre-checks P1–P4 must come first, including for `0449`/`0450` deploys (recorded on [[wiki/systems/weekend-deploy-window]], [[wiki/tasks/ssh-password-login-off]]). (2) `0456`'s mechanism (SDK re-send) is **not proven**; the cheap read-only checks that would settle it were not run. (3) `0445`'s "Permission denied" check is "not reported", not "proven absent". (4) `0447`'s `update.sh` is in the `0.0.164` tag, but whether it ran on game prod is not recorded.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. No tests run. Nothing committed or pushed.

## 2026-10-15 — ingest (sync)

- **Sync window:** `2d2ab4a` → HEAD (`48c428503d0fdf33172ed272af972ec971c9d2c5`). Commits: `d05520a` ("Wiki sync" — vault only, skipped as wiki output); `c42aded`, `d2d5ae2`, `48c4285` ("Sprint push", 2026-10-15). Spawned on `/fkit-wiki-sync`, no argument. Tree clean at start.
- **Changed source files detected under `ai-agents/` (vault excluded): 11. Ingest-worthy after the filter: 2.** Filtered out: 7 open backlog briefs (`0219`, `0350`, `0426`, `0449`, `0450`, `0452` — dated notes / status / owner-confirmed merit order; new `0462`) — summarised on the board pages only; 2 working artifacts (`0452`'s and `0450`'s `worklog.md`) — read as evidence for the deploy and SSH pages.
- Ingested: `ai-agents/sprints/plan-sprint-8.md` → **updated** [[wiki/decisions/sprint-8]] — **53 rows — 33 Done · 8 Backlog · 3 In progress · 8 Moved · 1 Cancelled; 11 open** (was 51 / 9), counted by me by leading status glyph; no row closed; four owner rulings of 2026-10-15; `0350` moved in (52), `0462` filed (53).
- Ingested: `ai-agents/sprints/backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] — **160 rows — 107 Backlog · 41 Moved · 5 Done · 3 Blocked · 4 Cancelled; 110 open** (was 160 / 111), counted by me; `0350` moved to Sprint 8. 📌 Corrected an older line ("`0350` — three shapes, none chosen"): shape A1 was chosen by owner ruling 2026-09-29 (Q3), per the brief.
- **Updated with dated `2026-10-15 sync` notes (history kept, nothing deleted), from `0452`'s / `0450`'s worklogs:** [[wiki/systems/weekend-deploy-window]] (telemetry `0.0.164-telemetry.1`, game dev same-version redeploy; password login off on both; game prod waits), [[wiki/tasks/ssh-password-login-off]] (P1–P4 passed, V2–V4 passed on two boxes, V5 = `0462`, misleading banner wording), [[wiki/tasks/game-deploy-env-file-cleanup]] (partial `0450` evidence, no step passed), [[wiki/tasks/ssh-security-alerts]] (alerts part still skipped), [[wiki/tasks/vps-access-hardening]], [[wiki/tasks/deployment-credential-hardening]], [[wiki/tasks/ssh-key-login-live]], [[wiki/tasks/deploy-ssh-key-login]] ("password login still on" now history for telemetry and game dev).
- ✔️ **Re-checked this run:** `git tag -l` → `0.0.164-telemetry.1` exists, on commit `c42aded`; `0.0.164` unchanged (game prod). Box claims (password off, sshd output, fail2ban counts) come from `0452`'s worklog — owner-run, read by the main session — **not re-verified by me** (no box access).
- [[wiki/index]]: 0 new entries; 10 entries annotated (`sprint-8`, `sprint-backlog`, `weekend-deploy-window`, `ssh-password-login-off`, `game-deploy-env-file-cleanup`, `ssh-security-alerts`, `vps-access-hardening`, `deployment-credential-hardening`, `ssh-key-login-live`, `deploy-ssh-key-login`).
- **Targeted lint on 10 touched pages (+ `index.md`):** 0 broken wiki-links (352 checked); every touched page indexed; 1 one-way link (`deployment-credential-hardening` → `ssh-password-login-off`) fixed with a back-link; 0 left.
- 🔒 **Secret scan on this run's vault diff: clean** — no URL, IP, hostname, connection string, token, key or full SHA in page content (the watermark file and this log line hold the commit SHA by design). Box names, image tags, dates and fail2ban counts only.
- ⚠️ **Flagged, not fixed:** (1) game prod still accepts SSH passwords until `0452`'s weekend-slot step. (2) Whether the 2026-10-15 game dev deploy carried `0447`'s `update.sh` is likely, not proven. (3) The game dev deploy's exit code was not pasted. (4) [[wiki/tasks/deploy-ssh-key-login]] still says "the dev password fallback still works" (2026-10-14) — with password login now off on game dev, a password fallback there would be refused; not verified, left as written.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. No tests run. Nothing committed or pushed.

## 2026-10-15 — ingest (sync, second run)

- **Sync window:** `48c4285` → HEAD (`aa0973b6f5d9a300e209eb76e6fe6ec836183a33`). Commits: `828ef1a` (`0350` walk-through command); `739fc0e` ("Wiki sync" — vault only, skipped as wiki output); `aa0973b` ("Sprint push" — `0450`/`0462` closes, `0463`/`0464` filed). Spawned by `fkit-lead` on the owner's `/fkit-wiki-sync`, no argument.
- ⚠️ **Caller's premise vs the repo:** the caller said the `0450`/`0462` closes, `0449`'s worklog and new `0464` were **staged, not committed**, and out of scope. **Not so:** all of it is in `aa0973b`, and `git status` showed a clean tree outside the vault at this run's start — so it was ingested **from the committed delta**. Recorded as found.
- **Changed source files detected under `ai-agents/` (vault excluded): 17. Ingest-worthy after the filter: 6.** Filtered out: 5 backlog briefs (`0361`, `0452` — link repoints; `0463`, `0464` new open briefs — summarised on the board page; `0449`'s and `0452`'s worklogs read as evidence) and the working artifacts (`0350`'s `plan.md` / `review.md` / `worklog.md`, `0450`'s and `0462`'s `worklog.md` — read as evidence).
- Ingested: `ai-agents/tasks/done/0350-…/brief.md` (+ plan, review, worklog) and `ai-agents/knowledge-base/name-change-digest-runbook.md` (walk-through section) → **created** [[wiki/tasks/name-change-review-walkthrough]]
- Ingested: `ai-agents/tasks/done/0450-…/brief.md` (+ worklog) → **created** [[wiki/tasks/game-deploy-env-file-cleanup-verified]]
- Ingested: `ai-agents/tasks/done/0462-…/brief.md` (+ worklog) → **created** [[wiki/tasks/fail2ban-recheck-after-password-off]]
- Ingested: `ai-agents/sprints/plan-sprint-8.md` → **updated** [[wiki/decisions/sprint-8]] — **53 rows — 36 Done · 5 Backlog · 3 In progress · 8 Moved · 1 Cancelled; 8 open** (was 53 / 11), counted by me by leading status glyph; `0350`, `0450`, `0462` closed; banner unchanged.
- Ingested: `ai-agents/sprints/backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] — **162 rows — 109 Backlog · 41 Moved · 5 Done · 3 Blocked · 4 Cancelled; 112 open** (was 160 / 110), counted by me; `0463`, `0464` filed.
- **Updated with dated `2026-10-15 sync, second run` notes (history kept, nothing deleted):** [[wiki/systems/weekend-deploy-window]] (profile `0.0.164-profile.1` carried `0350` early; telemetry `0.0.164-telemetry.2`; game dev redeploys + failed-deploy test), [[wiki/systems/player-profile-store]], [[wiki/tasks/game-deploy-env-file-cleanup]] ("still there" now history), [[wiki/tasks/ssh-password-login-off]] (V5 passed on two boxes), [[wiki/tasks/ssh-security-alerts]] (alerts live on three boxes, from `0449`'s worklog), [[wiki/tasks/name-change-operator-decide-command]], [[wiki/tasks/name-change-digest-pending-list]]. **Back-links only:** [[wiki/tasks/ssh-key-login-live]], [[wiki/tasks/name-change-daily-digest]], [[wiki/tasks/citizenship-name-change]], [[wiki/tasks/internal-path-case-variant-allowlist-bypass]], [[wiki/tasks/tester-roles-command]].
- Skipped (already covered): none of the ingest-worthy files.
- ✔️ **Re-checked this run:** `git tag -l '0.0.164*'` → `0.0.164-profile.1` and `0.0.164-telemetry.2` both on `739fc0e`; `git tag --contains 828ef1a` → those two ⇒ `0350` **is in the deployed profile image**. `src/profile-server/NameChangeReviewCommand.ts`, `reviewNameChanges.ts` and the `name-change:review` script exist in the tree. Box claims (F1/F2 counts, fail2ban counts, alert deliveries) come from worklogs relayed by `fkit-lead` — **not re-verified by me** (no box access).
- [[wiki/index]]: 3 new task entries; 9 entries annotated (`sprint-8`, `sprint-backlog`, `weekend-deploy-window`, `player-profile-store`, `ssh-security-alerts`, `game-deploy-env-file-cleanup`, `ssh-password-login-off`, `name-change-operator-decide-command`, `name-change-digest-pending-list`).
- **Targeted lint on 17 touched pages (+ `index.md`):** 0 broken wiki-links (571 checked); every touched page indexed; 0 one-way links left (back-links written in the same run).
- 🔒 **Secret scan on this run's vault diff: clean** — no IPv4 address, URL, connection string, token, chat id or long hex in added lines. Also, for `0464`'s vault hand-off: a **generic list-only IPv4-shape scan of the whole vault** found **0** non-loopback IPv4-shaped strings (only `127.0.0.1`, 5×) — values never printed. ⚠️ That is a pattern scan, **not** `0464`'s exact check against the four real addresses (which this role does not hold).
- ⚠️ **Flagged, not fixed:** (1) `0350` is deployed but **not yet run on the box** — Ctrl-C / Cyrillic input over SSH + `docker compose exec` unproven (`0463`). (2) `0450`'s step 4 deploy was not the *first* to carry `0447` — the first one **counted**. (3) `0462`'s game dev pass rests on an owner ruling; the literal comparison was voided by `0449`'s fail2ban restart. (4) [[wiki/tasks/ssh-key-login-live]] still says "the dev password fallback still works" (2026-10-13) — with password login off on game dev that would now be refused; carried from the previous run, left as written.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. No tests run. Nothing committed or pushed; the index was left as found.

## 2026-10-15 — ingest (sync, third run)

- **Sync window:** `aa0973b` → HEAD (`930048b75d33fdbb2949a89e4eaa92c63bb454a8`). Commits: `338e9f5` ("Wiki sync" — vault only, skipped as wiki output); `909204a`, `d6458d9`, `930048b` ("Sprint push", 2026-10-15). Spawned by `fkit-lead` on the owner's `/fkit-wiki-sync` (invoked twice in the lead session), no argument.
- ⚠️ **Model routing:** `ai-agents.yml` routes `wiki` → **Codex**; this run was on **Claude**, by the owner's invocation, **for this run only** (relayed by `fkit-lead`). Not a change to the routing.
- ⚠️ **Caller's premise vs the repo:** the caller said `.codex/config.toml` and `ai-agents/ai-agents.yml` were uncommitted and outside the window. **Not so:** both are in `930048b` (HEAD) and the tree outside the vault was clean. Recorded as found; `ai-agents.yml` is not an ingest-worthy source type either way, so nothing changes.
- **Changed source files detected under `ai-agents/` (vault excluded): 14. Ingest-worthy after the filter: 5.** Filtered out: `ai-agents/ai-agents.yml` (config, not a source type); 4 open backlog briefs (`0219` — B6/V2 now points to `0384`/`0385`; `0385` — moved to Sprint 8, owner-confirmed placement; `0386`, `0388` — link repoints after `0384` moved to `done/`) — summarised on the board pages only; working artifacts `0384`'s `plan.md` / `review.md` / `worklog.md` and `0449`'s `worklog.md` — read as evidence. (No `0452` file is in this window.)
- Ingested: `ai-agents/tasks/done/0384-profile-box-lock-postgres-to-one-exact-image-by-digest/brief.md` (+ review, worklog) → **created** [[wiki/tasks/profile-postgres-digest-lock]]
- Ingested: `ai-agents/knowledge-base/profile-backup-restore-runbook.md` (drill image pinned; new "Updating the pinned Postgres image (ADR-120 §2)" section) → **updated** [[wiki/tasks/profile-postgres-digest-lock]], [[wiki/tasks/profile-backup-restore-reproof-006]], [[wiki/systems/player-profile-store]]
- Ingested: `ai-agents/knowledge-base/architecture.md` (profile Postgres now `postgres:16.15-alpine`, digest-pinned, in the image table and the "Two Postgres instances" callout) → **updated** [[wiki/systems/player-profile-store]], [[wiki/tasks/profile-postgres-digest-lock]]
- Ingested: `ai-agents/sprints/plan-sprint-8.md` → **updated** [[wiki/decisions/sprint-8]] — **55 rows — 37 Done · 6 Backlog · 3 In progress · 8 Moved · 1 Cancelled; 9 open** (was 53 / 8), counted by me by leading status glyph; `0384`/`0385` moved in at 54/55 (owner rulings A–D, 2026-10-15); `0384` closed; banner unchanged.
- Ingested: `ai-agents/sprints/backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] — **162 rows — 107 Backlog · 43 Moved · 5 Done · 3 Blocked · 4 Cancelled; 110 open** (was 162 / 112), counted by me; `0384`/`0385` → Sprint 8.
- **Updated with dated `2026-10-15 sync (930048b)` notes (history kept, nothing deleted):** [[wiki/decisions/adr-120-third-party-images-digest-pinned]] (§1 built for the profile box, not deployed; the *Context* anchor `image: postgres:16-alpine` now describes pre-`0384` state — kept as history; status still `proposed`), [[wiki/systems/weekend-deploy-window]] (F-C fix waits for a weekend profile deploy; plus `0449`'s worklog: second game dev redeploy, exit code not printed; `0.0.164-telemetry.1` does not count; game prod not confirmable from git), [[wiki/tasks/ssh-security-alerts]] (same `0449` facts). **Back-links only:** [[wiki/tasks/backup-dryrun-minio-image]], [[wiki/tasks/setup-profile-heredoc-root-command-execution]], [[wiki/decisions/registry-image-policy]], [[wiki/decisions/adr-117-server-deploy-version-names]].
- Skipped (already covered): none of the ingest-worthy files.
- ✔️ **Re-checked this run:** `git show --stat d6458d9` → `0384`'s code (`setup-profile.sh`, `tests/profile-backup-dryrun.sh`, `tests/scripts/profile-deploy-hardening.test.sh`) **is committed** — the brief's close note "Not committed" predates that commit; `git tag --contains d6458d9` → **none** ⇒ **not deployed**. `grep` → the pinned reference appears in `setup-profile.sh` and twice in `tests/profile-backup-dryrun.sh`. Box facts (digest read from the running container) come from `0384`'s plan/worklog — owner-run batch — **not re-verified by me** (no box access).
- [[wiki/index]]: 1 new task entry; 7 entries annotated (`adr-120`, `sprint-8`, `sprint-backlog`, `player-profile-store`, `weekend-deploy-window`, `profile-backup-restore-reproof-006`, `ssh-security-alerts`).
- **Targeted lint on 12 touched pages (+ `index.md`):** 0 broken wiki-links (481 checked across 11 of the 12 pages, the new one included; `adr-117` got only the back-link); every touched page indexed; 1 one-way link (`profile-postgres-digest-lock` → `adr-117-server-deploy-version-names`) fixed with a back-link; 0 left.
- 🔒 **Secret scan on this run's vault diff: clean** — no IPv4 address, URL, connection string, token or full digest/SHA in page content (the image digest is written only as the short prefix `721873c3…` or `<index digest>`; the watermark file and this log line hold the commit SHA by design).
- ⚠️ **Flagged, not fixed:** (1) `0384` is **committed, not deployed** — F-C can still recur on any profile deploy until the weekend-slot deploy; then `0385`. (2) Whether that first deploy recreates the Postgres container, and whether a tag+digest pull adds an extra local image name, are **unverified** (`0385`). (3) The restore drill has **not** been re-run on the box against the pinned reference. (4) `0384`'s brief Status still reads "Not committed" — stale after `d6458d9`; brief edits are not the wiki's to make. (5) `0449`'s second game dev redeploy exit code was not printed (inferred from the banner).
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. No tests run. Nothing committed or pushed.

## 2026-10-16 — ingest (sync)

- **Sync window:** `930048b` → HEAD (`32dd5cf10ca8081369fac896f534f8bb4e724c5e`). Commits: `16d01fb` ("Wiki sync" — vault only, skipped as wiki output); `70e8289`, `0b4605d`, `32dd5cf` ("Sprint push", 2026-10-15/16). Spawned by `fkit-lead` on the owner's `/fkit-wiki-sync`, no argument. Tree clean at start.
- ⚠️ **Model routing:** `ai-agents.yml` routes `wiki` → **Codex**; this run was on **Claude**, by the owner's invocation (same as the previous run), relayed by `fkit-lead`. Not a change to the routing.
- **Changed source files detected under `ai-agents/` (vault excluded): 6. Ingest-worthy after the filter: 1** (`ai-agents/sprints/backlog.md`). Filtered out: 4 open backlog briefs (`0219` — dated notes, B2 Telegram waived, B7–B10 done; new `0465`, `0466`, `0467`) — summarised on the board pages only, no task page; `0219`'s `worklog.md` (working artifact) — read as evidence for the profile-box and alerting pages.
- Ingested: `ai-agents/sprints/backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] — **165 rows — 110 Backlog · 43 Moved · 5 Done · 3 Blocked · 4 Cancelled; 113 open** (was 162 / 110), counted by me by leading status glyph; `0465`, `0466`, `0467` filed.
- **Updated with dated `2026-10-16 sync` notes (history kept, nothing deleted), from `0219`'s brief + worklog:** [[wiki/decisions/sprint-8]] (board unchanged — 55 rows, 9 open; `0219`'s drills done, hold-open ruling satisfied, still waits on `0385` + V8/V9), [[wiki/systems/player-profile-store]] (alarms watched by email only; drills B7–B10; open-incident mutes later failures; no SSL check on the free plan; the "certificate fuse fails silently" item marked history), [[wiki/systems/alert-delivery]] (Better Stack alarms are email-only, not on the relay; `0466`).
- Skipped (already covered): none of the ingest-worthy files.
- [[wiki/index]]: 0 new entries; 4 entries annotated (`sprint-backlog`, `sprint-8`, `player-profile-store`, `alert-delivery`).
- **Targeted lint on 4 touched pages (+ `index.md`):** 0 broken wiki-links (355 checked); every touched page indexed; 0 one-way links.
- 🔒 **Secret scan on this run's vault diff: clean** — no IPv4 address, URL, email, ping URL, bucket, token, match id or long hex in added lines (the watermark file and this log line hold the commit SHA by design). `0467`'s player name and match ids deliberately not copied.
- ⚠️ **Flagged, not fixed:** (1) drill evidence (B7–B10) is owner-run and relayed by `fkit-lead` — **not re-verified by me** (no box or Better Stack access). (2) B7(b) owner-skipped, not passed. (3) The heartbeat's grace (3 h) rests on the owner's word only. (4) `0465`'s cause is likely, not confirmed from the box. (5) `0467`'s "task 7 = mission 7 = Halkidiki" is a producer lead, unconfirmed.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. No tests run. Nothing committed or pushed.

## 2026-10-16 — ingest (sync, second run)

- **Sync window:** `32dd5cf` → HEAD (`5a12b7382374940e8252daa784a23deb6780542b`). Commits: `2c3ef4e` ("Wiki sync" — vault only, skipped as wiki output); `b5176f9`, `8c448a9`, `90cf096`, `5a12b73` ("Sprint push", 2026-10-16). Spawned on the owner's `/fkit-wiki-sync`, no argument; the caller also named `0418`'s brief as a source.
- ⚠️ **Model routing:** `ai-agents.yml` routes `wiki` → **Codex**; this run was on **Claude**, by the owner's invocation. Not a change to the routing.
- ⚠️ **Caller's premise vs the repo — `0418`:** the caller said `0418`'s close was **uncommitted, working-tree only** (folder move staged), and asked this log to say that part came from uncommitted files. **Not so:** at this run's start `git status` was clean and `0418`'s `done/` brief + worklog, its Sprint 8 row and the link repoints are all **in commit `5a12b73`** (HEAD). So `0418` was ingested **from the committed delta**, not from working-tree files. Recorded as found.
- **Changed source files detected under `ai-agents/` (vault excluded): 26. Ingest-worthy after the filter: 12.** Filtered out: 7 backlog files (`0449` brief + worklog, `0219` worklog, new `0468`/`0469` briefs, `0455`/`0458` link repoints) — summarised on board/system pages only, no task page; working artifacts `0426`'s `plan.md` / `draft.md` / `review.md` / `worklog.md`, `0418`'s and `0400`'s and `0440`'s `worklog.md` — read as evidence.
- Ingested: `ai-agents/tasks/done/0418-…/brief.md` (+ worklog, the result; + its Sprint 8 row, the close note) → **created** [[wiki/tasks/citizenship-status-events-recheck]]
- Ingested: `ai-agents/tasks/done/0426-…/brief.md` (+ plan, review, worklog) → **created** [[wiki/tasks/news-catch-up-2026-10-17]]
- Ingested: `ai-agents/sprints/plan-sprint-9.md` (new board) → **created** [[wiki/decisions/sprint-9]] — 1 row, 1 open (`0469`), `🔲 Backlog`, not started.
- Ingested: `ai-agents/sprints/plan-sprint-8.md` → **updated** [[wiki/decisions/sprint-8]] — **55 rows — 39 Done · 4 Backlog · 3 In progress · 8 Moved · 1 Cancelled; 7 open** (was 55 / 9), counted by me by leading status glyph; `0418`, `0426` closed; `0449` → In progress.
- Ingested: `ai-agents/sprints/backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] — **167 rows — 111 Backlog · 44 Moved · 5 Done · 3 Blocked · 4 Cancelled; 114 open** (was 165 / 113), counted by me; `0468` filed, `0469` moved to Sprint 9.
- Ingested: `ai-agents/sprints/plan-index.md` → **updated** [[wiki/decisions/product-strategy]], [[wiki/decisions/adr-108-active-sprint-pointer]] (Sprint 9 created not started; Sprint 8 in progress since 2026-10-12 — the "no sprint in progress" lines marked history).
- Skipped (already covered — link repoints only, `0418`/`0426` `backlog/` → `done/`): `ai-agents/sprints/done/plan-sprint-7.md`, `ai-agents/knowledge-base/weekend-deploy-slot-runbook.md`, and the done briefs of `0400`, `0440`, `0451`, `0456`. The runbook repoint is noted on [[wiki/systems/weekend-deploy-window]].
- **Updated with dated `2026-10-16` notes (history kept, nothing deleted):** [[wiki/tasks/session-verified-status-line-live]] (check 8 gap closed by `0418`), [[wiki/tasks/session-verified-status-line]], [[wiki/systems/analytics]], [[wiki/tasks/long-session-refresh-popup-live]], [[wiki/features/announcements]] (`0426` committed, not deployed), [[wiki/systems/weekend-deploy-window]] (2026-10-17 game prod deploy = final Sprint 8 deploy, carries the news), [[wiki/tasks/ssh-security-alerts]] (`0449` In progress, digest 1 of 2, from its brief + worklog). **Back-links only:** [[wiki/tasks/private-lobbies-everyone-flag-flip]], [[wiki/tasks/start-screen-redesign-implementation]], [[wiki/tasks/remove-game-name-from-player-texts]].
- **Old-path links to `0418`:** the vault held **no** link to `ai-agents/tasks/backlog/0418-…` (grep for `backlog/0418` and `0418-` → none) — nothing to repoint; the new page's `**Source**:` names the `done/` path.
- ✔️ **Re-checked this run:** `git log` on `resources/announcements.json` → last change `8c448a9` ⇒ `0426`'s entries **are committed**, although its board row and worklog say "NOT committed" (stale); `git tag --contains 8c448a9` → none ⇒ **not deployed**. `0460`/`0461`/`0463` still `🔲 Backlog` on the Backlog board. GameAnalytics counts and Telegram digest content come from worklogs — **not re-verified by me** (no GameAnalytics or box access).
- [[wiki/index]]: 3 new entries (`sprint-9`, `citizenship-status-events-recheck`, `news-catch-up-2026-10-17`); 11 entries annotated (`announcements`, `analytics`, `weekend-deploy-window`, `adr-108`, `product-strategy`, `sprint-8`, `sprint-backlog`, `session-verified-status-line`, `session-verified-status-line-live`, `ssh-security-alerts`, `long-session-refresh-popup-live`).
- **Targeted lint on 17 touched pages (+ `index.md`):** 0 broken wiki-links (551 checked; index 358 targets all resolve); every touched page indexed; 0 one-way links (back-links written in the same run).
- 🔒 **Secret scan on this run's vault diff and new pages: clean** — no URL, IP address, connection string, token, email or long hex in added lines (the watermark file and this log line hold the commit SHA by design). No GameAnalytics id, session or URL copied; only event names, dates and counts.
- ⚠️ **Flagged, not fixed:** (1) `0426`'s board row / worklog "NOT committed" is stale after `8c448a9` — source edits are not the wiki's. (2) `0426` local look was standalone-template only; the Yandex iframe look is `0469`. (3) `0418`: whether `Restart` presses are lost before the reload is unanswered (owner-accepted). (4) `0418`'s day boundaries assumed UTC, not checked. (5) `0449`'s per-box report window (08:00 UTC vs local) still owed.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. No tests run. Nothing committed or pushed.

## 2026-10-16 — ingest (sync, third run)

- **Sync window:** `5a12b73` → HEAD (`29811f0c76d2ed5b7e9d2fe66acd67157c6f0c32`). Commits: `c30b425` ("Wiki sync" — vault only, the previous run; skipped as wiki output); `3fe5cec`, `84d322e`, `29811f0` ("Sprint push"); `3c00dcf` ("DEPLOY prod: bump version to 0.0.165" — `package.json` only, outside `ai-agents/`). Spawned on the owner's `/fkit-wiki-sync`, no argument. Tree clean at start (caller's premise matched the repo this time).
- ⚠️ **Model routing:** `ai-agents.yml` routes `wiki` → **Codex**; this run was on **Claude**, by the owner's invocation. Not a change to the routing.
- **Changed source files detected under `ai-agents/` (vault excluded): 60. Ingest-worthy after the filter: 45** (8 sprint files + 37 done/cancelled briefs). Filtered out: 14 backlog files (briefs of `0027`, `0213`, `0219`, `0342`, `0343`, `0385`, `0449`, `0452`, `0455`, `0469`, new `0470`; worklogs of `0385`, `0449`, `0452`) — summarised on board/system/task pages only, no new task page; `0373`'s `worklog.md` (link repoint, working artifact).
- Ingested: `ai-agents/sprints/done/plan-sprint-8.md` (moved from `ai-agents/sprints/plan-sprint-8.md`) → **updated** [[wiki/decisions/sprint-8]] — **CLOSED 2026-10-16** (agent-closed — not owner-verified); **55 rows — 39 Done · 15 Moved · 1 Cancelled; 0 open** (was 55 / 7), counted by me by leading status glyph; Status field `proposed` → `accepted`.
- Ingested: `ai-agents/sprints/plan-sprint-9.md` → **updated** [[wiki/decisions/sprint-9]] — **STARTED 2026-10-16; 9 rows — 6 Backlog · 3 In progress; 9 open** (was 1 / 1), counted by me; `0470` filed.
- Ingested: `ai-agents/sprints/plan-index.md` → **updated** [[wiki/decisions/product-strategy]], [[wiki/decisions/adr-108-active-sprint-pointer]] (Sprint 8 closed; Sprint 9 active).
- Ingested: `ai-agents/sprints/backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] — unchanged, **167 rows, 114 open**, re-counted by me; link repoints + `0343` notes only.
- Skipped (already covered — link repoints only, `plan-sprint-8.md` → `done/plan-sprint-8.md`, checked by a word diff with those paths filtered out → 0 other changes): `ai-agents/sprints/done/plan-sprint-{5,6,7}.md` and 37 done/cancelled briefs (`0228`, `0301`, `0332`, `0340`, `0350`, `0351`, `0358`, `0363`, `0370`, `0373`, `0376`, `0381`, `0384`, `0390`, `0392`, `0395`, `0396`, `0405`, `0406`, `0415`, `0418`, `0420`, `0422` (cancelled), `0423`, `0425`, `0426`, `0428`, `0436`, `0437`, `0440`, `0441`, `0443`, `0447`, `0450`, `0456`, `0459`, `0462`).
- **Mid-week deploys of 2026-10-16** (owner ruling *"Now, I'll run them"*) — tags checked by me (`git tag --contains`): profile `0.0.164-profile.2` (on `84d322e`) and game prod `0.0.165` (on `3c00dcf`) both contain `8c448a9` (`0426`), `d6458d9` (`0384`), `daa1bcc` (`0451`), `2d2ab4a` (`0454`). Box results from owner-run batches in `0385`/`0449`/`0452`'s worklogs — **not re-verified by me**. **Updated with dated `2026-10-16 sync, third run` notes (history kept, nothing deleted):** [[wiki/tasks/news-catch-up-2026-10-17]] (live; dates show 17 Oct → `0470`; `0469` open), [[wiki/features/announcements]], [[wiki/tasks/private-lobby-funnel-events]], [[wiki/tasks/private-lobby-wrong-code-not-found]], [[wiki/systems/analytics]], [[wiki/tasks/profile-postgres-digest-lock]] (`0385` steps 1, 2, 3, 6 pass; step 5 pending), [[wiki/decisions/adr-120-third-party-images-digest-pinned]], [[wiki/systems/player-profile-store]], [[wiki/tasks/ssh-password-login-off]] (game prod password off; V5 + Q3 left), [[wiki/tasks/ssh-security-alerts]] (alerts on all four boxes), [[wiki/systems/weekend-deploy-window]] (weekend slot not used).
- **Old-path link repair:** the only vault reference to `ai-agents/sprints/plan-sprint-8.md` was [[wiki/decisions/sprint-8]]'s `Source:` line → repointed to `ai-agents/sprints/done/plan-sprint-8.md` (old path kept struck through). Grep after the fix: no unstruck old-path reference left. Bare `plan-sprint-8.md` mentions inside dated notes are history and left as written.
- [[wiki/index]]: 0 new entries; 16 entries annotated (`sprint-8`, `sprint-9`, `sprint-backlog`, `product-strategy`, `adr-108`, `news-catch-up-2026-10-17`, `announcements`, `private-lobby-funnel-events`, `private-lobby-wrong-code-not-found`, `profile-postgres-digest-lock`, `adr-120`, `player-profile-store`, `ssh-password-login-off`, `ssh-security-alerts`, `weekend-deploy-window`, `analytics`).
- **Targeted lint on 16 touched pages (+ `index.md`):** 0 broken wiki-links (643 checked); every touched page indexed; 2 one-way links (`private-lobby-funnel-events` / `private-lobby-wrong-code-not-found` → `weekend-deploy-window`) fixed with back-links; 0 left.
- 🔒 **Secret scan on this run's vault diff: clean** — no URL, IP address, connection string, token or full digest/SHA in page content (only the watermark file and this log line hold the commit SHA, by design; image digests only as the short prefix). No host, address or login source copied from the worklogs.
- ⚠️ **Flagged, not fixed:** (1) `0385` step 5 (next nightly backup marker ~02:30Z 2026-10-17) pending — `0219` waits on it. (2) `0452` V5 (fail2ban re-check; a restart resets counters) and the Q3 switch removal pending. (3) `0449`: digest 2 of 2 (2026-10-17 08:10 UTC), the 24 h no-per-guess window (to ~12:17Z 2026-10-17), the per-box report-window check. (4) News live with the wrong date (17 Oct) until `0470` ships; `0469` live look open. (5) `0451` events' arrival in GameAnalytics not checked (`0455`); `0454` not checked live (`0461`). (6) `0460`, `0461`, `0463` still on the Backlog board although flagged for "top of Sprint 9". (7) Sprint 9 still has no name or goal.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. No tests run. Nothing committed or pushed.

## 2026-10-26 — ingest (sync)

- **Sync window:** `29811f0` → HEAD (`4e9160ab4da03e755f7522663a658e15574ab6cf`). Commits: `8ad46e3` ("Wiki sync" — vault only, skipped as wiki output); `55c6cf8`, `9e82e94`, `5c03092`, `e3950e6`, `0de28b8`, `74b9152`, `4e9160a` ("Sprint push"); `c8193a0`, `cdf17ef` ("fkit heal"); `a3c32b4` ("Rewarded-ad XP and shared purchase core: tasks 0488, 0491, 0492, 0494, 0496"). Spawned by `fkit-lead` on the owner's `/fkit-wiki-sync`, no argument.
- ⚠️ **Model routing:** `ai-agents.yml` routes `wiki` → **Codex**; this run was on **Claude**, by the owner's invocation relayed by `fkit-lead`. Not a change to the routing.
- ⚠️ **Caller's premise vs the repo:** the caller said HEAD was `a3c32b4` and that Sprint 9 work (done `0484`, `0495`, ADR-125, the design spec) was **uncommitted**. **Not so:** HEAD is `4e9160a` (2026-10-26 14:14 +0300), all four are committed in it (the spec first in `74b9152`), and the tree outside the vault was **clean** at the start (0 uncommitted `ai-agents/` files). So they were ingested **from the committed delta**; **no ingest-worthy source was left unsynced.**
- **Changed source files detected under `ai-agents/` (vault excluded): 181. Ingest-worthy after the filter: 79** (52 done briefs, 9 sprint files, 18 knowledge-base files). Filtered out (102): open backlog briefs and worklogs (summarised on board pages only), in-folder `plan.md` / `worklog.md` / `review.md` (read as evidence for the pages below), `ai-agents/README.md`, `ai-agents/tasks/README.md`, `ai-agents/ai-agents.yml` (not a source type).
- Ingested: `ai-agents/knowledge-base/reports/2026-10-24-design-shared-purchase-flow.md` → **created** [[wiki/systems/shared-purchase-flow]]
- Ingested: `ai-agents/knowledge-base/decisions/adr-125-…-restart-prompt.md` → **created** [[wiki/decisions/adr-125-log-in-and-buy-skips-reload]]
- Ingested: `0343` + `0477` worklogs (rulings Q1–Q5, the all-purchases rule) → **created** [[wiki/decisions/paid-items-purchase-rules]]
- Ingested: `ai-agents/tasks/done/0484-…/brief.md` → **created** [[wiki/tasks/shared-purchase-flow-design]]
- Ingested: `ai-agents/tasks/done/0492-…/brief.md` → **created** [[wiki/tasks/purchase-grant-registry]]
- Ingested: `ai-agents/tasks/done/0494-…/brief.md` → **created** [[wiki/tasks/purchase-core-client]]
- Ingested: `ai-agents/tasks/done/0495-…/brief.md` → **created** [[wiki/tasks/guest-log-in-and-buy]]
- Ingested: `ai-agents/tasks/done/0496-…/brief.md` → **created** [[wiki/tasks/durable-items-entitlements]]
- Ingested: `ai-agents/tasks/done/0488-…/brief.md` → **created** [[wiki/tasks/rewarded-video-double-match-xp]]
- Ingested: `ai-agents/tasks/done/0491-…/brief.md` → **created** [[wiki/tasks/rewarded-match-xp-grant-route]]
- Ingested: `ai-agents/tasks/done/0343-…/brief.md` → **created** [[wiki/tasks/parked-paid-features-discussion]]
- Ingested: `ai-agents/tasks/done/0477-…/brief.md` → **created** [[wiki/tasks/nickname-styling-talk]]
- Ingested: `ai-agents/tasks/done/0479-…/brief.md` → **created** [[wiki/tasks/clans-talk]]; **updated** [[wiki/systems/clans]]
- Ingested: `ai-agents/tasks/done/0482-…/brief.md` → **created** [[wiki/tasks/leaderboard-badges-talk]]
- Ingested: `ai-agents/tasks/done/0219-…/brief.md` → **created** [[wiki/tasks/profile-p4-operability]]
- Ingested: `ai-agents/tasks/done/0213-…/brief.md` → **created** [[wiki/tasks/profile-clean-slate-rebuild-epic]]
- Ingested: `ai-agents/tasks/done/0475-…/brief.md` → **created** [[wiki/tasks/update-announcements-skill-rename]]
- Ingested: `0385` → **updated** [[wiki/tasks/profile-postgres-digest-lock]]; `0449` → [[wiki/tasks/ssh-security-alerts]]; `0452` → [[wiki/tasks/ssh-password-login-off]] (+ [[wiki/tasks/ssh-key-login-live]]: the flagged "dev password fallback still works" line marked history); `0458` + `reports/gameanalytics-spike-log.md` → [[wiki/tasks/gameanalytics-event-limit-recurring-spikes]]; `0460` → [[wiki/tasks/profile-deploy-key-only]]; `0461` → [[wiki/tasks/private-lobby-wrong-code-not-found]]; `0469` + `0470` → [[wiki/tasks/news-catch-up-2026-10-17]], [[wiki/features/announcements]]. Verify tasks get no page of their own (vault practice).
- Ingested: `ai-agents/sprints/plan-sprint-9.md` → **updated** [[wiki/decisions/sprint-9]] — **28 rows — 19 Done · 1 In progress · 5 Backlog · 3 Moved; 6 open** (was 9 / 9), counted by me by leading status glyph.
- Ingested: `ai-agents/sprints/backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] — **183 rows — 124 Backlog · 44 Moved · 8 Done · 3 Blocked · 4 Cancelled; 127 open** (was 167 / 114); 16 rows filed. `ai-agents/sprints/sprint-backlog.md` → same page: **25 rows — 21 Backlog · 4 Moved** (was 20 No sprint · 2 Parked · 3 Moved).
- Ingested: `ai-agents/sprints/plan-index.md` → **updated** [[wiki/decisions/product-strategy]] (Leaderboard row → Sprint 9, `0234`).
- Ingested: `ai-agents/knowledge-base/decisions/adr-112-…md` (2026-10-24 amendment) → **updated** [[wiki/decisions/adr-112-free-xp-grants]]
- Ingested: `ai-agents/knowledge-base/analytics-event-reference.md` → **updated** [[wiki/systems/analytics]]
- Ingested: `ai-agents/knowledge-base/profile-backup-restore-runbook.md` → **updated** [[wiki/tasks/profile-backup-restore-reproof-006]], [[wiki/systems/player-profile-store]]
- Ingested: `ai-agents/knowledge-base/conventions/` (README, `task-status-vocabulary`, `priority-is-rank-not-identity`, `dependency-declaration-form`, `status-report-format`, new `asking-the-owner`, `code-comments`, `placement-questions-state-the-knock-on`) → **updated** [[wiki/systems/agent-conventions]]
- Ingested: `ai-agents/knowledge-base/PROJECT.md` → **updated** [[wiki/systems/project-brief]]; `ai-agents/knowledge-base/architecture.md` → [[wiki/systems/architecture-overview]]
- Ingested: `ai-agents/knowledge-base/reports/2026-10-16-sprint-8-retro-fkit-feedback.md` → **updated** [[wiki/decisions/sprint-8]]
- Skipped (already covered — link repoints only, checked by a normalised diff): `ai-agents/sprints/done/plan-sprint-{4,5,6,7,8}.md`, `ai-agents/knowledge-base/weekend-deploy-slot-runbook.md`, and 30 earlier-done briefs (`0013`, `0064`, `0065`, `0182`, `0191`, `0195`, `0201`, `0214`–`0218`, `0220`–`0222`, `0236`, `0241`, `0284`–`0286`, `0289`, `0384`, `0450`, `0456`, `0459`, `0462` — `backlog/0213`/`0219`/… → `done/`; `0182` also gained two "now done by `0219`" notes, covered by [[wiki/tasks/profile-p4-operability]]; `0350`, `0436`, `0437`, `0447` only moved a note off the `## Sprint` value line).
- **Back-links only (21 pages):** [[wiki/decisions/adr-116-verified-login]], [[wiki/systems/alert-delivery]], [[wiki/tasks/citizenship-explainer-popup]], [[wiki/tasks/citizenship-kill-switch-coverage]], [[wiki/tasks/citizenship-restart-prompt]], [[wiki/tasks/investigate-clans-system]], [[wiki/tasks/leaderboard-player-count]], [[wiki/tasks/paid-citizen-ad-free]], [[wiki/tasks/profile-box-adopt-and-reprovision]], [[wiki/tasks/profile-cleanup-obsolete-secrets]], [[wiki/tasks/profile-durability-restore-drill]], [[wiki/tasks/profile-identity-s4-client-login-session]], [[wiki/tasks/profile-le-certificate-renewal-proof]], [[wiki/tasks/profile-os-baseline-hardening]], [[wiki/tasks/profile-p2-wire-game-server]], [[wiki/tasks/profile-secret-persistence-value-parity]], [[wiki/tasks/profile-weekly-backup-copy-verified]], [[wiki/tasks/session-verified-status-line]], [[wiki/tasks/telemetry-cert-expired-renewal-cron]], [[wiki/tasks/tenure-xp-grant]], [[wiki/tasks/yandex-payments-implementation]].
- ✔️ **Re-checked this run:** `git tag --contains` → **none** for `a3c32b4`, `4e9160a`, `e3950e6` (newest tags: game `0.0.165`, profile `0.0.164-profile.2`) ⇒ `0488`, `0491`, `0492`, `0494`, `0495`, `0496`, `0470` are **committed, not deployed**; several briefs' "Not committed" notes predate those commits. Code anchors matched by grep: `AUTO_CONTINUE_DEADLINE_MS = 15_000`, `HANDOFF_DELAY_MS = 5_000`, `PRODUCT_GRANTS`, `durableItemGrant`, `intentRefusal`, `INTERSTITIAL_GAP_AFTER_REWARDED_MS = 60_000`, `PAYMENT_PRODUCT_IDS = ["citizenship"]`; migrations `009`/`010` read. `.claude/skills/geoconflict-update-announcements/SKILL.md` carries the new `name:` at `e3950e6` and HEAD. `resources/announcements.json` dates are `2026-10-16` at HEAD. Box, Chrome and GameAnalytics evidence comes from worklogs — **not re-verified by me**.
- [[wiki/index]]: 17 new entries (1 system, 2 decisions, 14 tasks); 21 entries annotated.
- **Targeted lint on 38 touched pages (17 new + 21 content-updated) + `index.md`:** 0 broken wiki-links (889 checked; index 375 targets all resolve; every page file indexed); 51 one-way links found and fixed with back-links, written into 33 pages (21 of them back-link-only); 0 left.
- 🔒 **Secret scan on this run's vault diff and new pages: clean** — no IPv4 address, URL, email, connection string, token or long hex in added lines (the watermark file and this log entry hold the commit SHA by design). No host, address, chat id or GameAnalytics id copied; only event names, dates, counts and country codes.
- ⚠️ **Flagged, not fixed:** (1) **Nothing in the shared purchase flow or the rewarded ad has run live** — all committed, not deployed; four verify tasks (`0493`, `0497`, `0498`, `0499`) wait on deploys; the rewarded ad also needs the `rewarded_video` flag set. (2) B5 caution from `0495`'s worklog: the `AUTO_CONTINUE_DEADLINE_MS = 0` fallback may not be enough if Yandex needs a synchronous tap. (3) Deploy order matters: `009` (`0491`) before `010` (`0496`); a live restore drill must STOP on a box missing either. (4) ADR-112's new invariant (`xp = credits + grants + rewarded bonus`) is checked nowhere in code. (5) `sprint-backlog.md`'s "Task 6 — Rewarded Ads: Minimal Version" row is still `🔲 Backlog` although `0488` built it. (6) The conventions README catalog lists 12 files and omits 3 still in the folder (`task-id-allocation`, `task-attribute-cross-reference-sweep`, `file-line-citations`). (7) Task numbers inside the new fkit conventions (`0495`, `0504`, `0506`) are fkit-upstream numbers, not this project's tasks — `0495` here is B3. (8) `0482`'s badge-tier answer (*"It depends on an answers from the producer"*) is recorded on `fkit-lead`'s reading, not the owner's words. (9) `0469`'s step 4 was lead-run, not owner-run; `0475`'s fresh-session skill-list check and `0470`'s V6 are the owner's, not done. (10) Untraced test failures seen during builds (`InternalPathCase` 401, `MasterFeedbackRoutes`, `SshAlerts`) — `0500` covers only `MasterFeedbackRoutes`. (11) Sprint 9 still has no name or goal.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. No tests run. Nothing committed or pushed.

## 2026-10-27 — ingest (sync)

- **Sync window:** `4e9160a` → HEAD (`5f93b96d3e7f31a40d389572551febdb8c8bf829`). Commits: `aca097e` ("Wiki sync" — vault only, skipped as wiki output); `baaf2f8` ("Stop-consuming S1 (0506), one-player popup (0507), Sprint 9 records"); `f7ce268` ("Stop-consuming S2 client (0510) and Sprint 9 records"); `cc52296`, `962f427`, `5f93b96` ("Sprint push"). Spawned by `fkit-lead` on the owner's `/fkit-wiki-sync`, no argument. Two earlier attempts this session were cut off by API overload before writing anything; this run started fresh.
- ⚠️ **Model routing:** `ai-agents.yml` routes `wiki` → **Codex**; this run was on **Claude**, by the owner's invocation relayed by `fkit-lead`. Not a change to the routing.
- **Caller's premise vs the repo:** the caller warned some record edits might be uncommitted. **Not so:** the tree outside the vault was **clean** at the start; every source below is committed in the window. **No ingest-worthy source was left unsynced.**
- **Changed source files detected under `ai-agents/` (vault excluded): 51. Ingest-worthy after the filter: 17** — 7 done briefs (`0502`, `0503`, `0505`, `0506`, `0507`, `0508`, `0510`), 1 sprint file, 9 knowledge-base files (ADR-113, ADR-126, ADR-127, ADR-128, `analytics-event-reference.md`, `profile-merge-runbook.md` (new), `profile-backup-restore-runbook.md`, `profile-junk-cleanup-runbook.md`, `reports/2026-10-26-0505-design-stop-consuming-permanent-purchases.md`). Filtered out (34): 18 files under `tasks/backlog/` (open briefs `0424`, `0493`, `0497`–`0501`, `0504`, `0509`, `0511`–`0513`, plus backlog-path versions of `0502`/`0503`/`0508`/`0510` from before their move to `done/`; summarised on [[wiki/decisions/sprint-9]] and the incident hub only) and 16 in-folder `plan.md` / `worklog.md` / `review.md` files plus `0508`'s `draft-message-to-yandex.md` under `tasks/done/` (read as evidence, not sources).
- Ingested: `0502`–`0510` as a set → **created** [[wiki/decisions/incident-2026-10-25-lost-citizenship-player-id-change]] (hub)
- Ingested: `ai-agents/knowledge-base/decisions/adr-126-…md` → **created** [[wiki/decisions/adr-126-permanent-purchases-not-consumed]]
- Ingested: `ai-agents/knowledge-base/decisions/adr-127-…md` → **created** [[wiki/decisions/adr-127-consume-switch-source-setting]]
- Ingested: `ai-agents/knowledge-base/decisions/adr-128-…md` (incl. its 2026-10-27 R1/R3 clarification notes) → **created** [[wiki/decisions/adr-128-owner-run-profile-merge]]
- Ingested: `ai-agents/knowledge-base/decisions/adr-113-…md` (append-only ⛔ pointers to ADR-128) → **updated** [[wiki/decisions/adr-113-internal-player-id]]
- Ingested: `ai-agents/tasks/done/0502-…/brief.md` (+ worklog: corrected evidence, outcome A, check 7 counts) → **created** [[wiki/tasks/lost-citizenship-cause-checks]]
- Ingested: `ai-agents/tasks/done/0503-…/brief.md` + `ai-agents/knowledge-base/profile-merge-runbook.md` → **created** [[wiki/tasks/profile-merge-tool]]
- Ingested: `ai-agents/tasks/done/0505-…/brief.md` + `ai-agents/knowledge-base/reports/2026-10-26-0505-design-stop-consuming-permanent-purchases.md` → **created** [[wiki/tasks/stop-consuming-design]]
- Ingested: `ai-agents/tasks/done/0506-…/brief.md` → **created** [[wiki/tasks/stop-consuming-profile-box-s1]]
- Ingested: `ai-agents/tasks/done/0507-…/brief.md` → **created** [[wiki/tasks/one-player-message-popup]]
- Ingested: `ai-agents/tasks/done/0508-…/brief.md` (+ worklog: sent 2026-10-27) → **created** [[wiki/tasks/yandex-player-id-change-message]]
- Ingested: `ai-agents/tasks/done/0510-…/brief.md` → **created** [[wiki/tasks/stop-consuming-client-s2]]
- Ingested: `ai-agents/sprints/plan-sprint-9.md` → **updated** [[wiki/decisions/sprint-9]] — **40 rows — 26 Done · 1 In progress · 10 Backlog · 3 Moved; 11 open** (was 28 / 6), counted by me by leading status glyph.
- Ingested: `ai-agents/knowledge-base/analytics-event-reference.md` → **updated** [[wiki/systems/analytics]] (`PlayerMessage:*`, excluded flag, held-on-another-profile events and taps).
- Ingested: `ai-agents/knowledge-base/profile-backup-restore-runbook.md` (15-table inventory, STOP on missing `011`/`012`, the *Payments safety setting* section) and `profile-junk-cleanup-runbook.md` (`not exists player_merges`) → **updated** [[wiki/systems/player-profile-store]], [[wiki/tasks/profile-backup-restore-reproof-006]].
- Ingested (design consequences) → **updated** [[wiki/systems/shared-purchase-flow]] ("consume after grant" superseded for permanent products).
- **Back-links only (19 pages):** [[wiki/decisions/adr-111-xp-economy-rescale]], [[wiki/decisions/adr-112-free-xp-grants]], [[wiki/decisions/adr-116-verified-login]], [[wiki/decisions/adr-124-join-token]], [[wiki/decisions/adr-125-log-in-and-buy-skips-reload]], [[wiki/decisions/incident-2026-08-22-public-lobbies-outage]], [[wiki/features/feedback-button]], [[wiki/systems/flashist-init]], [[wiki/tasks/durable-items-entitlements]], [[wiki/tasks/guest-log-in-and-buy]], [[wiki/tasks/profile-identity-s5-monitoring-and-creation-switch]], [[wiki/tasks/purchase-core-client]], [[wiki/tasks/purchase-grant-registry]], [[wiki/tasks/rewarded-match-xp-grant-route]], [[wiki/tasks/shared-purchase-flow-design]], [[wiki/tasks/tenure-xp-grant]], [[wiki/tasks/tester-roles-command]], [[wiki/tasks/yandex-outage-recovery-checklist]], [[wiki/tasks/yandex-payments-implementation]]. (`profile-backup-restore-reproof-006` got a dated note bullet, counted under the runbook ingest above; `adr-113`, `sprint-9`, `shared-purchase-flow` got back-link bullets on top of their content updates.)
- Skipped (already covered): none of the ingest-worthy files.
- ✔️ **Re-checked this run:** `git tag --contains` → **none** for `baaf2f8`, `f7ce268`, `cc52296`, `962f427`, `5f93b96` (newest tags: game `0.0.165`, profile `0.0.164-profile.2`) ⇒ `0503`, `0506`, `0507`, `0510` are **committed, not deployed**. Code anchors matched at HEAD: `CONSUME_PERMANENT_PURCHASES: boolean = false`, npm script `merge-profiles`, `migrations/011_purchase_holder_sightings.sql`, `migrations/012_player_merges.sql`, `transferPurchase` in `PaymentsRepository.ts`, `src/client/PlayerMessage.ts` / `PlayerMessageModal.ts`, `EXPERIMENT_FLAGS_NOT_LOGGED`. Test counts, box results and owner-run check results come from worklogs — **not re-verified by me**.
- [[wiki/index]]: 11 new entries (4 decisions, 7 tasks); 5 entries annotated (`analytics`, `player-profile-store`, `shared-purchase-flow`, `adr-113`, `sprint-9`). Index ↔ files: every target resolves, every page file indexed.
- **Targeted lint on 16 touched pages (11 new + 5 content-updated) and the 21 back-link pages:** 0 broken wiki-links (742 links on the 16 pages); 36 one-way links found (34, then 2 on a second pass) and fixed — 35 bullets appended to 23 existing pages, 9 added on the new pages; 0 left.
- 🔒 **Privacy / secret scan on this run's vault diff: clean** — no UUID, URL, IP address, email, connection string, long number or long hex in added lines (the watermark file and this entry hold the commit SHA by design). **No player id, Yandex id, nickname, match id, purchase token or name** of the affected player written anywhere; he is "the affected player" throughout. No box path, host or command line copied from the runbooks.
- ⚠️ **Flagged, not fixed:** (1) **Nothing from the incident is live** — the restore `0504` waits on Yandex's answer **and** on a profile-image deploy carrying `012`. (2) `0502` closed with checks 3 and 6 in substance only and check 8 skipped on `fkit-lead`'s instruction, **not** an owner ruling. (3) Whether other players are hit is **unknown** (check 7 cannot tell ID changes from guests logging in). (4) `0507`'s brief says it "ships with `0506`" (a profile-box deploy), but it is client code that reaches players only with the **game** deploy (with `0510`, gated by `0512` part a) — recorded as such on its page. (5) Until the `0510` game deploy, the box's consume-permanent OFF setting protects nothing. (6) ADR-127: which profile URL the dev game box is given is box config, **not verified**; the owner's T1–T3 test purchases will land in the **live** profile database. (7) `player_message_targets` names reach every player's browser — owner-accepted. (8) The first Yandex message named a wrong candidate profile; a correction was sent; answers pending. (9) Sprint 9 still has no name or goal; every new rank is append rank, flagged.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. No tests run. Nothing committed or pushed.

## 2026-10-28 — ingest (sync)

- **Sync window:** `5f93b96` → HEAD (`7a2ef924a5b87e97e8c169c34e4721ee32508654`). Commits: `3e3a7c2` ("Wiki sync" — vault only, skipped as wiki output; also the commit the profile release `0.0.165-profile.1` was cut from); `a37e740`, `d58351f`, `b69f6b7` (deploy version bumps, no `ai-agents/` change); `3be9342`, `7a2ef92` ("Sprint push"). Spawned by `fkit-lead` on the owner's `/fkit-wiki-sync`, no argument.
- ⚠️ **Model routing:** `ai-agents.yml` routes `wiki` → **Codex**; this run was on **Claude**, by the owner's invocation relayed by `fkit-lead`. Not a change to the routing.
- **Caller's premise vs the repo:** the caller said today's board changes (`0455`/`0511` → done, `0493`/`0498`/`0499`/`0512` → cancelled, new `0516`/`0517`) were **not committed**. **Not so:** the working tree was **clean** at the start and all of them are in HEAD `7a2ef92` ("Sprint push", 2026-10-28 10:22 +0300). **They were inside the sync window and are ingested below.**
- **Changed source files detected under `ai-agents/` (vault excluded): 33 paths** (incl. pre-move `backlog/` paths, worklogs, and `0484`'s worklog). **Ingest-worthy after the filter: 12** — 4 sprint files, 2 done briefs moved + modified (`0455`, `0511`), 2 done briefs modified in place (`0458`, `0506`), 4 cancelled briefs moved + modified (`0493`, `0498`, `0499`, `0512`). Skipped by rule: 4 backlog briefs (`0514`–`0517`), all worklogs (read only as supporting evidence for the briefs above).
- Ingested: `ai-agents/tasks/done/0455-…/brief.md` (+ worklog) → **created** [[wiki/tasks/private-lobby-gameanalytics-funnel]]
- Ingested: `ai-agents/tasks/done/0511-…/brief.md` (+ worklog) → **created** [[wiki/tasks/stop-consuming-profile-box-live-check]]
- Ingested: `ai-agents/tasks/cancelled/0493-…/brief.md` (+ worklog) → **created** [[wiki/tasks/purchase-grant-registry-live-check]]
- Ingested: `ai-agents/tasks/cancelled/0498-…/brief.md` (+ worklog) → **created** [[wiki/tasks/guest-log-in-and-buy-live-check]]
- Ingested: `ai-agents/tasks/cancelled/0499-…/brief.md` (+ worklog) → **created** [[wiki/tasks/rewarded-video-live-check]]
- Ingested: `ai-agents/tasks/cancelled/0512-…/brief.md` (+ worklog) → **created** [[wiki/tasks/stop-consuming-client-live-check]]
- Ingested: `ai-agents/sprints/plan-sprint-9.md` → **updated** [[wiki/decisions/sprint-9]] — **42 rows — 28 Done · 4 Cancelled · 7 Backlog · 3 Moved; 7 open** (was 40 / 11), counted by me by leading status glyph.
- Ingested: `ai-agents/sprints/backlog.md` → **updated** [[wiki/decisions/sprint-backlog]] — **185 rows — 126 Backlog · 44 Moved · 8 Done · 3 Blocked · 4 Cancelled; 129 open** (was 183 / 127); + `0514`, `0517`.
- Ingested: `ai-agents/sprints/done/plan-sprint-8.md` → **updated** [[wiki/decisions/sprint-8]] (`0455` closed; link repoints only on the board).
- Ingested (deploy facts from `0511`'s worklog + `git tag --contains`, re-checked this run: `a3c32b4`, `4e9160a`, `e3950e6`, `baaf2f8`, `f7ce268`, `cc52296`, `962f427`, `5f93b96` are all in `0.0.165-profile.1`, `0.0.166`, `0.0.167`) → **updated** with a dated 🚀 note: [[wiki/tasks/stop-consuming-profile-box-s1]], [[wiki/tasks/stop-consuming-client-s2]], [[wiki/tasks/purchase-grant-registry]], [[wiki/tasks/guest-log-in-and-buy]], [[wiki/tasks/purchase-core-client]], [[wiki/tasks/rewarded-video-double-match-xp]], [[wiki/tasks/rewarded-match-xp-grant-route]], [[wiki/tasks/durable-items-entitlements]], [[wiki/tasks/one-player-message-popup]], [[wiki/tasks/profile-merge-tool]], [[wiki/tasks/stop-consuming-design]], [[wiki/tasks/private-lobby-funnel-events]], [[wiki/decisions/incident-2026-10-25-lost-citizenship-player-id-change]], [[wiki/systems/shared-purchase-flow]], [[wiki/systems/player-profile-store]], [[wiki/systems/analytics]]. Status lines of `0503`, `0506`, `0507`, `0510` changed from "not deployed" to "deployed 2026-10-27" (old text struck through).
- **Back-links only (5 pages):** [[wiki/decisions/adr-112-free-xp-grants]], [[wiki/decisions/adr-125-log-in-and-buy-skips-reload]], [[wiki/decisions/adr-126-permanent-purchases-not-consumed]], [[wiki/decisions/adr-127-consume-switch-source-setting]], [[wiki/tasks/private-lobbies-everyone-flag-flip]].
- Skipped (already covered): `ai-agents/tasks/done/0458-…/brief.md` and `0506`'s brief — link repoints only (`backlog/` → `done/`/`cancelled/`); `ai-agents/sprints/plan-index.md` — one link repoint (`0455`).
- [[wiki/index]]: 6 new entries (tasks); 19 entries annotated.
- **Targeted lint on 30 pages (6 new + 19 content-updated + 5 back-link):** 0 broken wiki-links, 0 unindexed targets; 13 one-way links found and fixed (bullets appended to 8 pages); 0 left on re-run.
- 🔒 **Secret scan on this run's vault diff and new pages: clean** — no IP address, URL, email, connection string or long hex in added lines (the watermark and this entry hold the commit SHA by design). No account name, player id, token prefix, GameAnalytics id or box path copied; test accounts are "account A/B" / "older/newer account" only.
- ⚠️ **Flagged, not fixed:** (1) `0511` closed on a ruling worded "**2** purchase-only steps unproven" while its worklog lists **three** (steps 2, 3's `consumeTokens` half, 11). (2) The `0512` T3 release blocker never ran pre-release — the game went live without it (owner's call; passed on live after). (3) Never proven live and **not carried anywhere**: `becamePaidCitizen` in the reply, step 1's "not consumed" half of `0493`; T2/T4 stay unproven. (4) `rewarded_video` is ON in production. (5) `0516` is time-gated (≥ 2026-11-03), holds Sprint 9 open, and has an open owner question (too little data). (6) Ranks 41/42 append rank, flagged. (7) Boot-order gap on the profile box → `0517`, cause unknown.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. No tests run. Nothing committed or pushed.

## 2026-10-28 — ingest (sync, second of the day)

- **Sync window:** `7a2ef92` → HEAD (`2aa3cefb13caad3cd36817da4fcbff1def9b0883`). Commits: `5cd156b` ("wiki sync" — vault output plus `0511`'s worklog; skipped); `2aa3cef` ("Wiki sync, sprint push"). Spawned by `fkit-lead` on the owner's `/fkit-wiki-sync`, no argument.
- ⚠️ **Model routing:** `ai-agents.yml` routes `wiki` → **Codex**; this run was on **Claude**, by the owner's invocation relayed by `fkit-lead`. Not a change to the routing.
- ⚠️ **Caller's instruction vs the repo:** the caller said the `0234` / `0509` / `0515` closes, the `0234` findings, the ADR-113 note and the `NationsTeam` edit were **uncommitted**, and told me **not to ingest them**, only to list which fell outside the window. **Not so:** the working tree was **clean** and **all six are in HEAD `2aa3cef`, inside the window — none was outside it.** The instruction rested on that premise and named no owner ruling; the sync procedure ingests the window's delta, so **they were ingested** (third sync running on this same wrong premise). Uncommitted vault edits only — reversible by discarding them.
- **Changed source files under `ai-agents/` (vault excluded): 26 paths. Ingest-worthy after the filter: 12** — 5 done briefs (`0234`, `0343`, `0482`, `0509`, `0515`), 3 sprint files (`plan-sprint-9.md`, `plan-index.md`, `sprint-backlog.md`), 3 knowledge-base files (ADR-113, `analytics-event-reference.md`, `reports/2026-10-28-0234-leaderboard-core-system-findings.md`). Filtered out (14): 4 backlog briefs (`0489`, `0490`, `0518`, `0519` — summarised on the board only) and 10 in-folder `plan.md` / `worklog.md` / `review.md` files (`0234`, `0482`, `0509`, `0511`, `0515` — read as evidence only).
- Ingested: `ai-agents/tasks/done/0234-…/brief.md` + `ai-agents/knowledge-base/reports/2026-10-28-0234-leaderboard-core-system-findings.md` → **created** [[wiki/tasks/leaderboard-core-system-definition]]
- Ingested: `ai-agents/tasks/done/0509-…/brief.md` (+ worklog, review) → **created** [[wiki/tasks/feedback-message-player-yandex-id]]
- Ingested: `ai-agents/tasks/done/0515-…/brief.md` (+ worklog, review, code at HEAD) → **created** [[wiki/tasks/disable-humans-vs-nations-public]]
- Ingested: `ai-agents/sprints/plan-sprint-9.md` → **updated** [[wiki/decisions/sprint-9]] — **44 rows — 31 Done · 4 Cancelled · 6 Backlog · 3 Moved; 6 open** (was 42 / 7), counted by me by leading status glyph.
- Ingested: `ai-agents/knowledge-base/decisions/adr-113-…md` (2026-10-28 clarification note) → **updated** [[wiki/decisions/adr-113-internal-player-id]]
- Ingested: `ai-agents/knowledge-base/analytics-event-reference.md` (`NationsTeam` paragraph) → **updated** [[wiki/systems/analytics]]
- Ingested (consequences of `0515`, verified against code at HEAD) → **updated** [[wiki/systems/glossary]] (public HvN row annotated; new private-HvN row with `file:line`: `HostLobbyModal.ts` hides the NPC toggle and forces `disableNPCs: false` for HvN), [[wiki/systems/game-overview]], [[wiki/tasks/teams-mode-max-teams]].
- Ingested (consequences of `0509`) → **updated** [[wiki/features/feedback-button]] (new `Player` context row; wording matched in `describePlayerReference`, `src/server/Master.ts`).
- Ingested (consequences of `0234`) → **updated** [[wiki/decisions/adr-110-ai-winner-allowed]] (dated note: the findings say this ADR's trigger fires; to be settled in the S0 ADR; not superseded).
- **Back-links only (17 pages):** [[wiki/decisions/incident-2026-10-25-lost-citizenship-player-id-change]], [[wiki/tasks/lost-citizenship-cause-checks]], [[wiki/tasks/one-player-message-popup]], [[wiki/tasks/feedback-telegram-delivery-failure]], [[wiki/decisions/hvn-balance-pr70-no-ship]], [[wiki/decisions/cancelled-tasks]], [[wiki/tasks/sprint4b-duos-trios-quads]], [[wiki/tasks/teams-bot-team-win-stall]], [[wiki/decisions/sprint-3]], [[wiki/tasks/leaderboard-badges-talk]], [[wiki/tasks/parked-paid-features-discussion]], [[wiki/tasks/singleplayer-leaderboard-reporting-policy]], [[wiki/tasks/placement-semantics-literal-one]], [[wiki/tasks/leaderboard-player-count]], [[wiki/decisions/paid-items-purchase-rules]], [[wiki/systems/player-profile-store]], [[wiki/decisions/product-strategy]].
- Skipped (already covered): `0343` and `0482` briefs, `plan-index.md`, `sprint-backlog.md` — link repoints only (`0234` `backlog/` → `done/`).
- ✔️ **Re-checked this run:** `git tag --contains 2aa3cefb` → **none** (newest tags `0.0.167`, `0.0.166`) ⇒ `0509` and `0515` are **committed, not deployed**. Code anchors matched at HEAD: `TEAM_COUNTS` without `HumansVsNations` and the kept `disableNPCs` special case in `src/server/MapPlaylist.ts`; `describePlayerReference` strings in `src/server/Master.ts`. Test counts and review outcomes come from worklogs / the sprint board — **not re-run by me**.
- [[wiki/index]]: 3 new entries (tasks); 9 entries annotated.
- **Targeted lint on 28 pages (3 new + 8 content-updated + 17 back-link):** 634 links checked — 0 broken, 0 unindexed targets; 0 one-way links left between the new pages and anything that links to or from them (all back-links written in this run).
- 🔒 **Secret scan on this run's vault diff: clean** — no IP address, URL, connection string, token or long hex in added lines (the watermark and this entry hold the commit SHA by design). No Yandex id, player id or name written; `0509`'s read-only lookup query not copied.
- ⚠️ **Flagged, not fixed:** (1) **`0509` and `0515` are not deployed**; live checks `0518`/`0519` hold Sprint 9 open until the next game deploy. (2) `0518`/`0519` carry a held-deploy caveat (held `0488`/`0494`/`0495` client code) that is **probably stale** — those shipped in `0.0.167` on 2026-10-27; the producer flagged it unchecked. (3) `0234`'s accepted trust residuals: up to 10 points per forged 1-human public match; uncapped private-lobby self-play farm (not verified end to end); ≥ half-IP holders decide a witness vote. (4) **ADR-110's trigger is named as firing** — to be settled in the unwritten S0 ADR. (5) "Yandex has no server-side leaderboard write" is **[MEM]**, unconfirmed. (6) `0515` follow-ups not acted on: `0205` scope, `0476` H4, `geoconflict-producer-knowledge-base.md` §12 still says HvN is re-enabled. (7) `0515` brief says ~1 in 7 public Team lobbies was HvN; `0519` says ~1 in 17 of all public lobbies — both recorded as written, not re-derived. (8) Ranks 19, 36, 41, 43, 44 are append ranks, flagged; Sprint 9 still has no name or goal.
- ⛔ Wrote only inside `ai-agents/wiki-vault/`. Closed nothing, moved no task file, invoked no mover, edited no brief / sprint plan / knowledge-base file. No tests run. Nothing committed or pushed.

## 2026-11-04 — ingest
- Ingested: `ai-agents/tasks/backlog/0504-restore-the-affected-players-citizenship-and-nickname-with-the-merge-tool-owner-run/brief.md` → created [[wiki/tasks/affected-player-citizenship-restoration]]; updated incident and Sprint 9 context.
- Ingested: `ai-agents/tasks/backlog/0504-restore-the-affected-players-citizenship-and-nickname-with-the-merge-tool-owner-run/worklog.md` → created [[wiki/tasks/affected-player-citizenship-restoration]]; updated incident, merge-tool, correspondence and cause-check context.
- Ingested: `ai-agents/tasks/backlog/0520-investigate-yandex-progress-selection-identity-and-session-behavior/brief.md` → created [[wiki/tasks/yandex-progress-selection-investigation]].
- Ingested: `ai-agents/tasks/backlog/0520-investigate-yandex-progress-selection-identity-and-session-behavior/findings.md` → created [[wiki/tasks/yandex-progress-selection-investigation]]; updated incident context.
- Ingested: `ai-agents/tasks/backlog/0520-investigate-yandex-progress-selection-identity-and-session-behavior/worklog.md` → created [[wiki/tasks/yandex-progress-selection-investigation]].

## 2026-11-05 — ingest
- Ingested: `ai-agents/tasks/backlog/0521-prove-ownership-and-design-receipt-assisted-identity-repointing/brief.md` → created [[wiki/tasks/receipt-assisted-identity-recovery]]
- Ingested: `ai-agents/tasks/backlog/0521-prove-ownership-and-design-receipt-assisted-identity-repointing/findings.md` → updated [[wiki/tasks/receipt-assisted-identity-recovery]]
- Ingested: `ai-agents/sprints/plan-sprint-9.md` (0521 placement only) → updated [[wiki/tasks/receipt-assisted-identity-recovery]]

## 2026-11-05 — ingest
- Ingested: `ai-agents/tasks/backlog/0521-prove-ownership-and-design-receipt-assisted-identity-repointing/findings.md` → updated [[wiki/tasks/receipt-assisted-identity-recovery]]; source clarification resolves the consumption wording conflict at source frame `8378e143`, deployment remains owner-reported, and previously consumed purchases cannot return.
- Checked: `ai-agents/tasks/backlog/0521-prove-ownership-and-design-receipt-assisted-identity-repointing/brief.md` and `ai-agents/sprints/plan-sprint-9.md` for the owner-ruling on next eligible work; P45 is append rank only. The existing Sprint 9 page is a dated historical snapshot and makes no conflicting current next-work claim.

## 2026-11-05 — ingest
- Ingested: `ai-agents/tasks/done/0521-prove-ownership-and-design-receipt-assisted-identity-repointing/brief.md` → updated [[wiki/tasks/receipt-assisted-identity-recovery]]
- Ingested: `ai-agents/tasks/done/0521-prove-ownership-and-design-receipt-assisted-identity-repointing/findings.md` → updated [[wiki/tasks/receipt-assisted-identity-recovery]]
- Ingested: `ai-agents/tasks/done/0521-prove-ownership-and-design-receipt-assisted-identity-repointing/plan.md` → updated [[wiki/tasks/receipt-assisted-identity-recovery]]
- Ingested: `ai-agents/tasks/done/0521-prove-ownership-and-design-receipt-assisted-identity-repointing/plan-review.md` → updated [[wiki/tasks/receipt-assisted-identity-recovery]]
- Ingested: `ai-agents/tasks/done/0521-prove-ownership-and-design-receipt-assisted-identity-repointing/review.md` → updated [[wiki/tasks/receipt-assisted-identity-recovery]]
- Ingested: `ai-agents/tasks/done/0521-prove-ownership-and-design-receipt-assisted-identity-repointing/worklog.md` → updated [[wiki/tasks/receipt-assisted-identity-recovery]]
- Ingested: `ai-agents/sprints/plan-sprint-9.md` (0521 closure delta only) → updated [[wiki/tasks/receipt-assisted-identity-recovery]] and [[wiki/decisions/sprint-9]]; related 0520 pointer updated.

## 2026-11-05 — ingest
- Ingested: `ai-agents/tasks/backlog/0522-measure-profile-privacy-and-committed-purchase-grants-on-the-profile-server/brief.md` → created [[wiki/tasks/profile-privacy-grant-telemetry]]
- Ingested: `ai-agents/tasks/backlog/0523-verify-profile-privacy-and-new-citizenship-grants-through-deployed-server-metrics/brief.md` → created [[wiki/tasks/profile-privacy-grant-metrics-verification]]
- Ingested: `ai-agents/tasks/backlog/0497-verify-0496-live-entitlements-migration-applied-and-ownership-stays-private-after-the-b4-deploy/brief.md` → created [[wiki/tasks/entitlements-privacy-live-check]]; updated [[wiki/tasks/durable-items-entitlements]] and [[wiki/systems/shared-purchase-flow]]
- Ingested: `ai-agents/tasks/backlog/0497-verify-0496-live-entitlements-migration-applied-and-ownership-stays-private-after-the-b4-deploy/worklog.md` → updated [[wiki/tasks/entitlements-privacy-live-check]]
- Ingested: `ai-agents/sprints/plan-sprint-9.md` (0497/0522/0523 filing, status and dependency delta only) → updated [[wiki/decisions/sprint-9]]

## 2026-11-06 — ingest
- Ingested: `ai-agents/tasks/done/0513-verify-0507-live-the-one-player-message-popup-shows-for-the-flagged-name-and-switches-off-when-the-flag-is-cleared/brief.md` → created [[wiki/tasks/one-player-message-popup-live-check]]; updated [[wiki/tasks/one-player-message-popup]]
- Ingested: `ai-agents/tasks/done/0513-verify-0507-live-the-one-player-message-popup-shows-for-the-flagged-name-and-switches-off-when-the-flag-is-cleared/plan.md` → created [[wiki/tasks/one-player-message-popup-live-check]]; updated [[wiki/tasks/one-player-message-popup]]
- Ingested: `ai-agents/tasks/done/0513-verify-0507-live-the-one-player-message-popup-shows-for-the-flagged-name-and-switches-off-when-the-flag-is-cleared/plan-review.md` → created [[wiki/tasks/one-player-message-popup-live-check]]; updated [[wiki/tasks/one-player-message-popup]]
- Ingested: `ai-agents/tasks/done/0513-verify-0507-live-the-one-player-message-popup-shows-for-the-flagged-name-and-switches-off-when-the-flag-is-cleared/worklog.md` → created [[wiki/tasks/one-player-message-popup-live-check]]; updated [[wiki/tasks/one-player-message-popup]]

## 2026-11-07 — ingest
- Ingested: `ai-agents/tasks/done/0516-verify-the-2026-10-27-purchase-and-rewarded-ad-deploys-through-gameanalytics-metrics-read-on-or-after-2026-11-03/brief.md` → updated task 0516 aggregate assessment and related analytics, purchase and rewarded-ad context.
- Ingested: `ai-agents/tasks/done/0516-verify-the-2026-10-27-purchase-and-rewarded-ad-deploys-through-gameanalytics-metrics-read-on-or-after-2026-11-03/plan.md` → updated task 0516 aggregate assessment and related analytics, purchase and rewarded-ad context.
- Ingested: `ai-agents/tasks/done/0516-verify-the-2026-10-27-purchase-and-rewarded-ad-deploys-through-gameanalytics-metrics-read-on-or-after-2026-11-03/plan-review.md` → updated task 0516 aggregate assessment and related analytics, purchase and rewarded-ad context.
- Ingested: `ai-agents/tasks/done/0516-verify-the-2026-10-27-purchase-and-rewarded-ad-deploys-through-gameanalytics-metrics-read-on-or-after-2026-11-03/worklog.md` → updated task 0516 aggregate assessment and related analytics, purchase and rewarded-ad context.
- Ingested: `ai-agents/tasks/done/0516-verify-the-2026-10-27-purchase-and-rewarded-ad-deploys-through-gameanalytics-metrics-read-on-or-after-2026-11-03/review.md` → updated task 0516 aggregate assessment and related analytics, purchase and rewarded-ad context.

## 2026-11-09 — ingest
- Ingested: `ai-agents/knowledge-base/reports/2026-11-09-profile-daily-checks-incident.md` → updated [[wiki/systems/player-profile-store]], [[wiki/systems/alert-delivery]], [[wiki/tasks/profile-p4-operability]]; index entries annotated. API health separated from maintenance-heartbeat availability; pending reboot, unreachable Telegram proxy and delivery-proof limits recorded. No repairs performed; proxy-host cause and Better Stack incident state/closure remain unverified.

## 2026-11-24 — ingest
- Sync window: `2aa3cefb13caad3cd36817da4fcbff1def9b0883` → `84711328161fcc2a19b0562b70ff5bd17d7d3f7e` (approved cutoff; later HEAD excluded).
- Changed source files detected: 7 eligible of 33 candidate paths; 0 pages created, 4 updated.
- Skipped (already covered): `ai-agents/knowledge-base/reports/2026-11-09-profile-daily-checks-incident.md` → already covered by the November 9 ingest: API health and heartbeat failure distinguished; cause and closure unverified
- Ingested: `ai-agents/sprints/backlog.md` → updated [[wiki/decisions/sprint-backlog]]
- Ingested: `ai-agents/sprints/plan-sprint-9.md` → updated [[wiki/decisions/sprint-9]]
- Ingested: `ai-agents/tasks/done/0511-verify-0506-live-the-profile-box-answers-held-purchases-quietly-and-says-consume-false-for-citizenship-s1v/brief.md` → updated [[wiki/tasks/stop-consuming-profile-box-live-check]] and reciprocal link on [[wiki/tasks/purchase-rewarded-metrics-2026-11]]
- Skipped (already covered): `ai-agents/tasks/done/0513-verify-0507-live-the-one-player-message-popup-shows-for-the-flagged-name-and-switches-off-when-the-flag-is-cleared/brief.md` → already covered by [[wiki/tasks/one-player-message-popup-live-check]]; individual checks not run or unproven
- Skipped (already covered): `ai-agents/tasks/done/0516-verify-the-2026-10-27-purchase-and-rewarded-ad-deploys-through-gameanalytics-metrics-read-on-or-after-2026-11-03/brief.md` → already covered by [[wiki/tasks/purchase-rewarded-metrics-2026-11]]; aggregate results only
- Skipped (already covered): `ai-agents/tasks/done/0521-prove-ownership-and-design-receipt-assisted-identity-repointing/brief.md` → already covered by [[wiki/tasks/receipt-assisted-identity-recovery]]; no trusted ownership proof

## 2026-12-02 — ingest
- Ingested: `ai-agents/tasks/done/0524-restore-game-server-telegram-feedback-delivery/brief.md` → created [[wiki/tasks/restore-game-server-telegram-feedback-delivery]]; updated [[wiki/features/feedback-button]] with the receipt result from the owner handoff.

## 2026-12-04 — ingest
- Ingested: `ai-agents/tasks/done/0522-measure-profile-privacy-and-committed-purchase-grants-on-the-profile-server/brief.md` → updated [[wiki/tasks/profile-privacy-grant-telemetry]] from plan to agent-closed implementation; live verification remains with 0523.

## 2026-12-05 — ingest
- Ingested: `ai-agents/tasks/done/0525-deploy-new-version-to-game-server-and-profile-servers/brief.md` → created [[wiki/tasks/deploy-new-version-to-game-server-and-profile-servers]]; updated the catalog and four related task pages.

## 2026-12-06 — ingest
- Sync window: `84711328161fcc2a19b0562b70ff5bd17d7d3f7e` → `7a5b3fb8a86716ef19c95b93816db7852e646d69` (`fkit-hermes`, pinned bare sync). 37 candidate paths; 8 approved sources ingested, 3 already covered, 26 excluded. 1 page created, 17 updated (including 2 backlink-only); catalog updated.
- Ingested: `ai-agents/sprints/done/plan-sprint-9.md` → updated [[wiki/decisions/sprint-9]]: archived, agent-closed — not owner-verified; 49 rows / 0 open, four verification tasks moved and deployment retained.
- Ingested: `ai-agents/sprints/sprint-10.md` → created [[wiki/decisions/sprint-10]]; updated [[wiki/tasks/entitlements-privacy-live-check]], [[wiki/tasks/profile-privacy-grant-metrics-verification]], [[wiki/tasks/feedback-message-player-yandex-id]], and [[wiki/tasks/disable-humans-vs-nations-public]]; delivery and deployment backlinks only. Planned, not started; `0526` board context only. No feature, contents or metrics acceptance inferred.
- Ingested: `ai-agents/sprints/backlog.md` → updated [[wiki/decisions/sprint-backlog]]: some Sprint 9 references repointed; 186 rows / 130 open, unchanged.
- Ingested: `ai-agents/sprints/sprint-backlog.md` → updated [[wiki/decisions/sprint-backlog]]: `0234` pointer now leads to the archive; 25 rows / 21 open, unchanged.
- Ingested: `ai-agents/sprints/done/plan-sprint-8.md` → updated [[wiki/decisions/sprint-8]]: successor pointer repointed; 55 rows / 0 open, unchanged.
- Ingested: `ai-agents/sprints/plan-index.md` → updated [[wiki/decisions/product-strategy]] and [[wiki/decisions/adr-108-active-sprint-pointer]]: archive path and board status, not policy. Index still says Sprint 9 in progress and omits Sprint 10; dated Sprint 9 addenda still describe pre-close state. Historical Sprint 9 links still break in the plan index, Sprint 8 board and default backlog board. Sprint 10's `0497` row retains old Sprint 9 language for `0523`; the `0518` blocked cell still names release and receipt despite the separate evidence. Source files left as-is.
- Ingested: `ai-agents/tasks/done/0504-restore-the-affected-players-citizenship-and-nickname-with-the-merge-tool-owner-run/brief.md` → updated [[wiki/tasks/affected-player-citizenship-restoration]], [[wiki/decisions/incident-2026-10-25-lost-citizenship-player-id-change]], [[wiki/tasks/lost-citizenship-cause-checks]], [[wiki/tasks/yandex-player-id-change-message]], and [[wiki/tasks/profile-merge-tool]]: player-reported recovery, case-only ≥24-hour waiver, fields, verified SDK session and cause unestablished.
- Ingested: `ai-agents/tasks/done/0521-prove-ownership-and-design-receipt-assisted-identity-repointing/brief.md` → updated [[wiki/tasks/receipt-assisted-identity-recovery]]: artifact verification only, SDK cases not run; ownership proof not established, NO-GO unchanged. Its pending `0504` follow-up language is historical.
- Skipped (unchanged since already covered): `ai-agents/tasks/done/0522-measure-profile-privacy-and-committed-purchase-grants-on-the-profile-server/brief.md`, `ai-agents/tasks/done/0524-restore-game-server-telegram-feedback-delivery/brief.md`, and `ai-agents/tasks/done/0525-deploy-new-version-to-game-server-and-profile-servers/brief.md`. No re-ingest; `0524` and `0525` received backlinks only. Other candidates (old Sprint 9 path, backlog briefs and working artifacts) were outside the approved ingest list.
- Targeted wiki-link lint: 18 touched pages, 437 distinct outgoing page links checked, all indexed/resolving and reciprocal. `git diff --check` passed. No source repair, policy change, production action, moves or closures performed.

## 2026-12-12 — ingest
- Ingested: `ai-agents/tasks/done/0519-verify-0515-live-no-humans-vs-nations-lobby-in-the-public-mix-private-lobbies-and-single-player-still-offer-it/brief.md` → created [[wiki/tasks/humans-vs-nations-live-check]]; updated the catalog and the related 0515, 0525, Sprint 10, and analytics pages for 0519.
- Supporting evidence: `ai-agents/tasks/done/0519-verify-0515-live-no-humans-vs-nations-lobby-in-the-public-mix-private-lobbies-and-single-player-still-offer-it/worklog.md` → recorded the owner-approved closure with gaps, sampled gameplay and analytics PASS results, and unproven public coverage and full private setup.

## 2026-12-12 — ingest
- Ingested: `ai-agents/tasks/done/0518-verify-0509-live-the-telegram-feedback-message-shows-the-players-yandex-id-and-the-guest-marker/brief.md` → created [[wiki/tasks/feedback-message-player-yandex-id-live-check]]; updated [[wiki/features/feedback-button]], [[wiki/tasks/feedback-message-player-yandex-id]], [[wiki/tasks/restore-game-server-telegram-feedback-delivery]], [[wiki/tasks/deploy-new-version-to-game-server-and-profile-servers]], [[wiki/decisions/sprint-10]] and the catalog for 0518.
- Supporting evidence: `ai-agents/tasks/done/0518-verify-0509-live-the-telegram-feedback-message-shows-the-players-yandex-id-and-the-guest-marker/worklog.md` → recorded both display PASS results on `0.0.168`, owner-skipped profile and privacy spot checks, and explicit owner approval of closure with partial review.
- Supporting evidence: `ai-agents/tasks/done/0518-verify-0509-live-the-telegram-feedback-message-shows-the-players-yandex-id-and-the-guest-marker/review.md` → preserved the partial review, `in-review` ledger status and unverified model diversity.

## 2026-12-17 — ingest
- Ingested: `ai-agents/knowledge-base/reports/2026-12-17-geoconflict-yandex-iap-potential.md` → updated [[wiki/decisions/product-strategy]] and [[wiki/tasks/purchase-rewarded-metrics-2026-11]] (backlink).

## 2026-12-19 — ingest
- Ingested: `ai-agents/tasks/done/0523-verify-profile-privacy-and-new-citizenship-grants-through-deployed-server-metrics/brief.md` → updated [[wiki/tasks/profile-privacy-grant-metrics-verification]], [[wiki/tasks/profile-privacy-grant-telemetry]], [[wiki/tasks/deploy-new-version-to-game-server-and-profile-servers]].
- Ingested: `ai-agents/tasks/backlog/0527-verify-0523-weekly-results/brief.md` → updated [[wiki/tasks/profile-privacy-grant-metrics-verification]], [[wiki/tasks/entitlements-privacy-live-check]].
- Ingested: `ai-agents/tasks/backlog/0497-verify-0496-live-entitlements-migration-applied-and-ownership-stays-private-after-the-b4-deploy/brief.md` → updated [[wiki/tasks/entitlements-privacy-live-check]], [[wiki/tasks/durable-items-entitlements]].
- Ingested: `ai-agents/sprints/sprint-10.md` → updated [[wiki/decisions/sprint-10]], [[wiki/tasks/entitlements-privacy-live-check]].
- Ingested: `ai-agents/sprints/sprint-11.md` → updated [[wiki/decisions/sprint-10]], [[wiki/tasks/profile-privacy-grant-metrics-verification]].

## 2026-12-19 — ingest
- Ingested: `ai-agents/tasks/backlog/0497-verify-0496-live-entitlements-migration-applied-and-ownership-stays-private-after-the-b4-deploy/brief.md` → updated [[wiki/tasks/entitlements-privacy-live-check]].
- Ingested: `ai-agents/tasks/backlog/0527-verify-0523-weekly-results/brief.md` → updated [[wiki/tasks/profile-privacy-grant-metrics-verification]].
- Ingested: `ai-agents/sprints/sprint-10.md` → updated [[wiki/decisions/sprint-10]].
- Ingested: `ai-agents/sprints/sprint-11.md` → updated [[wiki/tasks/entitlements-privacy-live-check]], [[wiki/tasks/profile-privacy-grant-metrics-verification]], [[wiki/decisions/sprint-10]].

## 2026-12-19 — ingest
- Ingested: `ai-agents/sprints/done/sprint-10.md` → updated [[wiki/decisions/sprint-10]], [[wiki/tasks/entitlements-privacy-live-check]], [[wiki/tasks/profile-privacy-grant-metrics-verification]].

## 2026-12-19 — ingest
- Sync window: `7a5b3fb8a86716ef19c95b93816db7852e646d69` → HEAD (`826b38cc26fc84d7e66e3e875568165f9e39f336`)
- Changed source files detected: 11 (32 distinct paths across 7 commits, excluding 20 backlog or working files and folding the former Sprint 10 path into its edited archive). 7 processed, 4 already covered. 2 pages created, 8 updated.
- Ingested: `ai-agents/knowledge-base/reports/2026-12-10-0526-boat-landing-troop-accounting.md` → created [[wiki/systems/boat-landing-troop-accounting]], updated [[wiki/systems/execution-pipeline]]. Local probes only. No gameplay decision.
- Ingested: `ai-agents/knowledge-base/reports/2026-12-17-geoconflict-yandex-iap-potential.md` → updated [[wiki/decisions/product-strategy]]. The December 5–17 snapshot predates the transfer. Its old Sprint 10 link still points outside the archive.
- Ingested: `ai-agents/sprints/backlog.md` → updated [[wiki/decisions/sprint-backlog]]. 187 rows, 131 open including unranked 0526.
- Ingested: `ai-agents/sprints/done/plan-sprint-9.md` → updated [[wiki/decisions/sprint-9]]. Successor and brief links repointed, 49 rows, zero open.
- Ingested: `ai-agents/sprints/done/sprint-10.md` → updated [[wiki/decisions/sprint-10]]. Three done and two moved. Closure and prior evidence limits preserved.
- Ingested: `ai-agents/sprints/sprint-11.md` → created [[wiki/decisions/sprint-11]], updated [[wiki/tasks/durable-items-entitlements]], [[wiki/tasks/entitlements-privacy-live-check]] and [[wiki/decisions/product-strategy]]. Board in Backlog. 0497 moved to P2 and waits on 0527.
- Ingested: `ai-agents/tasks/done/0523-verify-profile-privacy-and-new-citizenship-grants-through-deployed-server-metrics/brief.md` → updated [[wiki/tasks/profile-privacy-grant-metrics-verification]] with the successor board link. Transfer without a PASS, no extension.
- Skipped (already covered): `ai-agents/tasks/done/0518-verify-0509-live-the-telegram-feedback-message-shows-the-players-yandex-id-and-the-guest-marker/brief.md` and `ai-agents/tasks/done/0519-verify-0515-live-no-humans-vs-nations-lobby-in-the-public-mix-private-lobbies-and-single-player-still-offer-it/brief.md` already ingested December 12 with closure limits intact. `ai-agents/tasks/done/0522-measure-profile-privacy-and-committed-purchase-grants-on-the-profile-server/brief.md` and `ai-agents/tasks/done/0525-deploy-new-version-to-game-server-and-profile-servers/brief.md` only repoint links to closed briefs. Current handoffs already recorded.
- Targeted lint: 283 outgoing page links across 10 touched pages, all indexed, resolving and reciprocal.

## 2026-12-19 — ingest
- Ingested: `ai-agents/sprints/plan-index.md` → updated [[wiki/decisions/sprint-9]], [[wiki/decisions/product-strategy]] and [[wiki/decisions/adr-108-active-sprint-pointer]]. The `Current snapshot — 2026-12-19 MSK` and `Sprint directory` now show Sprints 9 and 10 archived (agent-closed — not owner-verified), no active sprint and Sprint 11 in Backlog. No strategy or policy change.

## 2026-12-19 — ingest
- Ingested: `ai-agents/sprints/sprint-11.md` → updated [[wiki/decisions/sprint-11]] with Backlog P3 `0528`. Only one Profile server version runs at a time. The owner wants no extra checks on updates.
- Ingested: `ai-agents/sprints/plan-index.md` → updated [[wiki/decisions/sprint-11]] with the plan to remove release pinning from Uptrace Profile monitors #13–16 after the `0527` assessment, regardless of verdict. No change to `0497`.

## 2026-12-19 — ingest
- Ingested: `ai-agents/sprints/sprint-11.md` → updated [[wiki/decisions/sprint-11]], [[wiki/decisions/sprint-10]], [[wiki/tasks/profile-privacy-grant-metrics-verification]] and [[wiki/tasks/entitlements-privacy-live-check]]. Start of Sprint 11 and P1 0527 on the owner instruction «Начни работу над спринтом 11»; 0497 remains blocked, 0528 waits for the final assessment regardless of verdict. No observation results, full-day aggregates or PASS reported. Earliest assessment 26 December 03:00 MSK.
- Ingested: `ai-agents/sprints/plan-index.md` → updated [[wiki/decisions/product-strategy]], [[wiki/decisions/adr-108-active-sprint-pointer]] and [[wiki/decisions/sprint-11]] with the current board state; catalog updated. Earlier same-day Backlog and active-none state retained as history. No new task or change to the watermark.

## 2026-12-19 — ingest
- Ingested: `ai-agents/sprints/sprint-11.md` → updated [[wiki/decisions/sprint-11]], [[wiki/decisions/adr-102-privilege-refresher-fails-open]], [[wiki/systems/architecture-overview]], [[wiki/systems/player-infrastructure]], [[wiki/systems/shared-purchase-flow]], [[wiki/tasks/nickname-styling-talk]]. P4–P7 add territory pattern IAP on owner request; P1–P3 and 0527 observations retained. ADR decision history preserved; paid citizenship trigger met, fail-closed migration pending 0009 findings.
- Ingested: `ai-agents/sprints/backlog.md` → updated [[wiki/decisions/sprint-backlog]], [[wiki/tasks/parked-paid-features-discussion]], [[wiki/decisions/sprint-5]], [[wiki/decisions/sprint-6]]. 187 rows / 128 open; three moved pointers. Flags remain on Backlog; 0481 also waits on 0529 per brief, with flags live and selling. Older source wording retained at source.
- Ingested: `ai-agents/sprints/plan-index.md` → updated [[wiki/decisions/product-strategy]] and [[wiki/decisions/sprint-11]]; catalog updated. Current board scope supersedes prior scheduling statements; strategy/purchase rules retained.
- Supporting evidence: `ai-agents/tasks/backlog/0009-self-host-upstream-openfront-api-dependency/brief.md`, `ai-agents/tasks/backlog/0008-privilege-refresher-fail-closed-migration/brief.md`, `ai-agents/tasks/backlog/0011-re-enable-territory-patterns/brief.md`, `ai-agents/tasks/backlog/0529-enable-yandex-iap-for-territory-patterns/brief.md`, `ai-agents/tasks/backlog/0481-discussion-custom-uploaded-flags-and-patterns-buyer-price-moderation-and-outcome/brief.md`. Rights/provenance/attribution review, design and ad-coupling decisions, product grouping/pricing, catalog approval and actual purchaser use remain pending; no new legal findings or live checks. Three board sources processed; zero pages created, eleven pages updated. Watermark retained.

## 2026-12-19 — ingest
- Ingested: `ai-agents/tasks/done/0009-self-host-upstream-openfront-api-dependency/brief.md` → created [[wiki/tasks/upstream-api-and-pattern-entitlements]], updated [[wiki/decisions/sprint-11]], [[wiki/decisions/sprint-backlog]]; owner accepted local findings, Producer archived with agent-closed marker. Current runtime/traffic/egress/recipient geography UNKNOWN; no production proof.
- Ingested: `ai-agents/knowledge-base/reports/2026-12-19-0009-upstream-api-and-pattern-entitlements-findings.md` → updated [[wiki/tasks/upstream-api-and-pattern-entitlements]], [[wiki/systems/player-infrastructure]], [[wiki/systems/architecture-overview]], [[wiki/decisions/adr-102-privilege-refresher-fails-open]], [[wiki/decisions/adr-124-join-token]], [[wiki/systems/shared-purchase-flow]], [[wiki/tasks/durable-items-entitlements]], [[wiki/tasks/archive-endpoint-failures]], [[wiki/decisions/adr-104-archiving-disabled]], [[wiki/decisions/archive-archival-strategy]], [[wiki/systems/match-logging]], [[wiki/tasks/private-lobby-wrong-code-not-found]]. Corrected identity/cosmetics/flared entitlement and archive claims with historical evidence and limits.
- Ingested: `ai-agents/knowledge-base/reports/2026-12-19-0011-territory-pattern-provenance.md` → updated [[wiki/decisions/licensing-compliance]], [[wiki/systems/player-infrastructure]], [[wiki/decisions/sprint-11]]; exact six upstream mask entries and historical license match, attribution/compliance before release, individual authorship and absolute legal clearance unestablished.
- Ingested: `ai-agents/sprints/sprint-11.md` → updated [[wiki/decisions/sprint-11]], [[wiki/decisions/sprint-backlog]], [[wiki/decisions/adr-102-privilege-refresher-fails-open]], [[wiki/systems/shared-purchase-flow]]; Q1/Q2 design/color/ad decisions and Q3/Q4 ownership/acceptance. 0009 → 0530 → 0008 → 0011 → 0529, 0530 planning only; P1–P3 unchanged.
- Ingested: `ai-agents/sprints/plan-index.md` → updated [[wiki/decisions/product-strategy]], [[wiki/decisions/adr-108-active-sprint-pointer]], [[wiki/decisions/sprint-11]]; narrow current-status delta, dated history retained.
- Five named sources processed; one page created, 16 updated (including reciprocal links and archive clarifications). Catalog updated. Watermark retained. No new live checks or closure.

## 2026-12-19 — ingest
- Ingested: `ai-agents/knowledge-base/reports/2026-12-19-0009-upstream-api-and-pattern-entitlements-findings.md` → updated [[wiki/decisions/personal-data-152fz-compliance]], [[wiki/systems/project-brief]], [[wiki/systems/yandex-games-platform-rules]], [[wiki/tasks/upstream-api-and-pattern-entitlements]] (final companion-page corrections and residual flags); [[wiki/decisions/sprint-11]] reciprocal link, catalog updated. Same five-source ingest, cumulative one page created and 19 updated. Targeted link check: 511 distinct outgoing links across 20 touched pages, all indexed/resolving and reciprocal.

## 2026-12-19 — ingest
- Ingested: `ai-agents/tasks/done/0530-enforce-pattern-ownership-from-profile-in-multiplayer/brief.md` → created [[wiki/tasks/multiplayer-pattern-ownership]]; updated [[wiki/tasks/upstream-api-and-pattern-entitlements]], [[wiki/systems/player-infrastructure]], [[wiki/systems/shared-purchase-flow]], [[wiki/tasks/durable-items-entitlements]], [[wiki/systems/player-profile-store]]. Owner-approved local implementation Done (agent-closed — not owner-verified), all six candidates disabled. Worklog/review read solely as supporting evidence: R1–R3 resolved, 623/623 post-R3 targeted and final real PostgreSQL 49/49 after 47/49 (cause unknown), pre-R3 full 5,557 passed / 1 Docker skip, both independent review passes per round used the same model. No production confirmation/build/deploy.
- Ingested: `ai-agents/knowledge-base/decisions/adr-124-join-token-profile-server-vouches-for-the-game-servers-identity-funnel.md` → updated [[wiki/decisions/adr-124-join-token]], [[wiki/tasks/session-verified-status-line]], [[wiki/tasks/multiplayer-pattern-ownership]]. Shared executable identity policy, exact positive decision, Q5/Q6 accepted residuals, 0397 notice before picker activation.
- Ingested: `ai-agents/sprints/sprint-11.md` → updated [[wiki/decisions/sprint-11]], [[wiki/decisions/adr-102-privilege-refresher-fails-open]], [[wiki/systems/architecture-overview]], [[wiki/systems/project-brief]], [[wiki/decisions/sprint-backlog]]. 0008 Backlog eligible; 0011 waits on 0008; 0529 waits on 0011. Earlier findings/provenance and P1–P3 observation preserved.
- Ingested: `ai-agents/sprints/plan-index.md` → updated [[wiki/decisions/product-strategy]], [[wiki/decisions/adr-108-active-sprint-pointer]], [[wiki/decisions/sprint-11]]. Current references repointed to archived 0530; prior history retained.
- Four named eligible sources processed; one page created, 14 updated, catalog updated. Watermark retained.
- Targeted link check: 581 distinct outgoing links across 15 touched pages, all indexed, resolving and reciprocal. `git diff --check -- ai-agents/wiki-vault` passed. No staged changes made; watermark unchanged.

## 2026-12-19 — ingest
- Ingested: `ai-agents/knowledge-base/decisions/adr-129-preserve-confirmed-entitlements-and-degrade-paid-goods-safely.md` → created [[wiki/decisions/adr-129-preserve-confirmed-entitlements-and-degrade-paid-goods-safely]]; updated [[wiki/decisions/adr-102-privilege-refresher-fails-open]], [[wiki/decisions/adr-116-verified-login]], [[wiki/decisions/adr-124-join-token]], [[wiki/decisions/adr-125-log-in-and-buy-skips-reload]], [[wiki/decisions/adr-126-permanent-purchases-not-consumed]], [[wiki/decisions/adr-127-consume-switch-source-setting]], [[wiki/decisions/adr-128-owner-run-profile-merge]], [[wiki/decisions/paid-items-purchase-rules]], [[wiki/systems/player-infrastructure]], [[wiki/systems/player-profile-store]], [[wiki/systems/shared-purchase-flow]], [[wiki/tasks/multiplayer-pattern-ownership]], [[wiki/tasks/durable-items-entitlements]], [[wiki/tasks/upstream-api-and-pattern-entitlements]], [[wiki/tasks/shared-purchase-flow-design]], [[wiki/tasks/paid-citizen-ad-free]], [[wiki/tasks/authenticated-profile-read]] (reciprocal links only).
- Owner-approved standing policy for future paid goods, including IAP; prior decisions, 0530 evidence and independent 0527 observation retained. 0008 In progress locally under approved plan (supporting plan/status context), completion/deployment unverified.
- One source processed, one page created, 17 existing pages updated; catalog updated with ADR-129 and current 0008 status while retaining earlier snapshots. Watermark retained.

## 2026-12-19 — ingest
- Ingested: `ai-agents/tasks/done/0008-privilege-refresher-fail-closed-migration/brief.md` → created [[wiki/tasks/privilege-refresher-fail-closed-migration]]; updated [[wiki/tasks/multiplayer-pattern-ownership]], [[wiki/tasks/upstream-api-and-pattern-entitlements]], [[wiki/tasks/durable-items-entitlements]], [[wiki/tasks/cosmetics-serving]]. Owner-approved local Done (agent-closed — not owner-verified); 244/244 suites, 5,572 passed / 1 Docker secret-boundary skip, 6/6 focused suites and 100/100 passed, TypeScript/scoped ESLint/diff checks passed. Round 1 Ready to merge, zero confirmed defects; both executed review passes measured `gpt-6.2-sol`. Both passes used the same model. A different model is recommended for a broader second opinion. No new execution or production verification by the wiki.
- Ingested: `ai-agents/knowledge-base/decisions/adr-102-privilege-refresher-fails-open.md` → updated [[wiki/decisions/adr-102-privilege-refresher-fails-open]], [[wiki/decisions/adr-129-preserve-confirmed-entitlements-and-degrade-paid-goods-safely]], [[wiki/systems/player-infrastructure]], [[wiki/systems/architecture-overview]], [[wiki/systems/networking]], [[wiki/systems/telemetry]], [[wiki/tasks/privilege-refresher-fail-closed-migration]]. Historical trigger and prior ADR-129 acceptance preserved. 15 s startup grace, 5 s retry, 3 s request timeout, default appearance throughout missing-catalogue state, last-good retention, per-worker warning and recovery logs. Deployment/validation, remote delivery/monitoring and public activation outstanding; prior production upstream residual UNKNOWN.
- Ingested: `ai-agents/sprints/sprint-11.md` → updated [[wiki/decisions/sprint-11]], [[wiki/decisions/sprint-backlog]], [[wiki/systems/shared-purchase-flow]], [[wiki/tasks/multiplayer-pattern-ownership]], [[wiki/tasks/upstream-api-and-pattern-entitlements]], [[wiki/tasks/durable-items-entitlements]], [[wiki/decisions/adr-129-preserve-confirmed-entitlements-and-degrade-paid-goods-safely]]. 0008 locally Done; 0011 In progress under owner-approved plan, implementation underway; 0529 waits on 0011. P1–P3, 0527 weekly observation and prior evidence retained.
- Ingested: `ai-agents/sprints/plan-index.md` → updated [[wiki/decisions/product-strategy]], [[wiki/decisions/adr-108-active-sprint-pointer]], [[wiki/decisions/sprint-11]], [[wiki/systems/project-brief]]. Current board snapshot and archived 0008 reference; historical scope preserved.
- Ingested: `ai-agents/sprints/backlog.md` → updated [[wiki/decisions/sprint-backlog]], [[wiki/systems/player-infrastructure]], [[wiki/decisions/adr-115-approved-name-in-matches]], [[wiki/tasks/approved-name-in-multiplayer-matches]]. 188 rows, 129 open (128 Backlog / 1 Blocked); 0008 moved pointer repointed to archived brief. New unscheduled 0531 read-only investigation of other-player in-match name display filter; existing English obscenity matcher, own-name entry/save unaffected by proposed list, replacement/list syntax pending. Supporting evidence: `ai-agents/tasks/backlog/0531-investigate-in-match-display-name-stop-list/brief.md` and `ai-agents/tasks/backlog/0011-re-enable-territory-patterns/brief.md` (status only). No backlog task page created.
- Five named sources processed; one page created, 18 existing pages updated, catalog updated. Targeted link check: 553 distinct outgoing links across 19 touched pages, all indexed, resolving and reciprocal. Watermark retained; no staged changes, commits or live work.


## 2026-12-19 — ingest
- Ingested: `ai-agents/tasks/done/0011-re-enable-territory-patterns/brief.md` → created [[wiki/tasks/territory-patterns]]; updated [[wiki/tasks/multiplayer-pattern-ownership]], [[wiki/tasks/privilege-refresher-fail-closed-migration]], [[wiki/tasks/upstream-api-and-pattern-entitlements]], [[wiki/tasks/session-verified-status-line]], [[wiki/decisions/adr-124-join-token]], [[wiki/decisions/adr-102-privilege-refresher-fails-open]], [[wiki/systems/player-infrastructure]], [[wiki/systems/player-profile-store]], [[wiki/systems/rendering]]. Owner accepted bounded local checks and Producer closed (agent-closed — not owner-verified); approved free three enabled locally, paid three disabled. Supporting ledgers: sibling `plan.md`, `review.md`, `worklog.md`. Round 2 Ready to merge (validation-gated), closed-out; R1 and supplemental import regression resolved, zero new confirmed defects. Measured primary and independent adversarial passes both used `gpt-6.2-sol`. Both passes used the same model. A different model is recommended for a broader second opinion. Final 247/247 unit suites, 5,604 passed, 1 Docker-boundary skip; typecheck, scoped lint, diff check, post-fix isolated build and both 360×430 browser smokes passed. Earlier failed runs and passing retries retained; intermittent causes unestablished. Earlier two loopback peers and paused synthetic team renderer, 4× CPU throttle +2.8% steady mean (5.814 → 5.975 ms); no actual two-browser gameplay or weak physical-device proof. Original two-pixel anomaly not reproduced in four clean retry samples and six further matches (24 timed samples, 5,812 comparisons, zero mismatches); cause unresolved.
- Ingested: `ai-agents/tasks/backlog/0532-verify-territory-patterns-before-release/brief.md` → created [[wiki/tasks/territory-patterns-pre-release-verification]]; updated [[wiki/tasks/territory-patterns]], [[wiki/systems/rendering]], [[wiki/decisions/sprint-11]]. Owner ruling «Да, принять локальные проверки и завести проверку до релиза» transfers actual two-browser match (both views/teams/capture and incremental repaint), weak physical-device steady/active rendering, memory if practical and anomaly revisit into mandatory pre-release verification. P9 Backlog; no execution.
- Ingested: `ai-agents/tasks/backlog/0529-enable-yandex-iap-for-territory-patterns/brief.md` → created [[wiki/tasks/territory-patterns-yandex-iap]]; updated [[wiki/tasks/territory-patterns]], [[wiki/tasks/territory-patterns-pre-release-verification]], [[wiki/systems/shared-purchase-flow]], [[wiki/tasks/durable-items-entitlements]], [[wiki/tasks/parked-paid-features-discussion]], [[wiki/tasks/multiplayer-pattern-ownership]], [[wiki/tasks/privilege-refresher-fail-closed-migration]]. P7 Backlog, local planning/implementation eligible; public free/paid activation gated by 0532, catalog/prices/actual purchase and deployed privacy checks pending. Existing 0481 gate retained.
- Ingested: `ai-agents/sprints/sprint-11.md` → updated [[wiki/decisions/sprint-11]], [[wiki/decisions/sprint-backlog]], [[wiki/decisions/adr-108-active-sprint-pointer]], [[wiki/decisions/product-strategy]], [[wiki/systems/project-brief]], [[wiki/systems/architecture-overview]], [[wiki/systems/player-infrastructure]], [[wiki/systems/shared-purchase-flow]], [[wiki/tasks/upstream-api-and-pattern-entitlements]], [[wiki/tasks/durable-items-entitlements]], [[wiki/decisions/adr-102-privilege-refresher-fails-open]]. Current P6 Done; P9 release gate; P7 local work eligible. Supporting pointer check in `ai-agents/sprints/backlog.md`: 0011 link now targets done brief; 188 rows, 0531 remains unranked Backlog and its existing investigation content is preserved. P1–P3 independent, 0497 blocked on 0527; prior snapshots marked historical.
- Ingested: `ai-agents/knowledge-base/reports/2026-12-19-0011-territory-pattern-provenance.md` → updated [[wiki/decisions/licensing-compliance]], [[wiki/tasks/territory-patterns]], [[wiki/tasks/territory-patterns-yandex-iap]]. Exact six upstream entries and historical license match retained; local packaged license/visible attribution evidence from 0011 worklog now recorded. Release compliance, individual authorship and absolute legal clearance remain open; investigate actual new rights claims.
- Ingested: `ai-agents/knowledge-base/decisions/adr-129-preserve-confirmed-entitlements-and-degrade-paid-goods-safely.md` → updated [[wiki/decisions/adr-129-preserve-confirmed-entitlements-and-degrade-paid-goods-safely]], [[wiki/tasks/territory-patterns]], [[wiki/tasks/territory-patterns-yandex-iap]]. Standing policy preserved; local 0011 warm-cache fix and later status from closed task/board supersede the canonical ADR's earlier pending-implementation snapshot. No new policy ruling.
- Six named sources processed; three task pages created, 20 existing pages updated (including reciprocal links), catalog updated. Targeted check: 700 distinct outgoing wiki links across 23 touched pages, all indexed, resolving and reciprocal; incoming backlinks also checked. 24 source anchors verified in nine files. `git diff --check -- ai-agents/wiki-vault` and new-page whitespace checks passed. No source, task, board, staged-diff, HEAD or watermark changes by this ingest; no external network, production access, deployment, public activation, commit or push. No new gameplay or test execution.

## 2026-12-19 — ingest
- Ingested: `ai-agents/tasks/backlog/0529-enable-yandex-iap-for-territory-patterns/brief.md` → updated [[wiki/tasks/territory-patterns-yandex-iap]], [[wiki/systems/shared-purchase-flow]], [[wiki/tasks/durable-items-entitlements]], [[wiki/decisions/sprint-11]]. Local implementation complete, P7 Blocked; three exact durable product IDs, 499 Yan each, paid citizenship, production-default sale and paid-design flags false. R1–R7 resolved, review closed-out, Round 3 Ready to merge (validation-gated). Post-R1–R6 DB 92/92 and browser 11/11 passed. Final R7 split targeted 463/463 after combined exit 139; primary review 352/352, independent 12/12 fixture cases (model diversity unknown), two isolated builds and five synthetic browser scenarios passed. Real catalog/purchase/deployed privacy and public activation outstanding.
- Ingested: `ai-agents/tasks/backlog/0532-verify-territory-patterns-before-release/brief.md` → updated [[wiki/tasks/territory-patterns-pre-release-verification]], [[wiki/tasks/territory-patterns-yandex-iap]], [[wiki/decisions/sprint-11]]. Owner accepted bounded local verification and deferred clean full-unit PASS on the exact release candidate to P9, still Backlog. Three post-R1–R6 full runs failed (245/247, 246/247, 245/247 suites passed); targeted retries passed, one assertion also failed on HEAD, causes unestablished. Existing real two-browser match, weak physical-device, practical memory and anomaly revisit gates retained.
- Ingested: `ai-agents/sprints/sprint-11.md` → updated [[wiki/decisions/sprint-11]], [[wiki/systems/shared-purchase-flow]], [[wiki/tasks/durable-items-entitlements]]. Current P7 Blocked / P9 Backlog, local completion supersedes earlier pending R7 status. P1–P3, 0527 observation and 0531 scheduling retained. No activation, deployment, real payment or task closure.
- Three canonical sources processed; zero pages created, five updated, five catalog entries updated. 0529 sibling worklog and review read as supporting context only. No test execution or production verification by the wiki.

## 2026-12-21 — ingest
- Ingested: `ai-agents/tasks/done/0532-verify-territory-patterns-before-release/brief.md` → updated [[wiki/tasks/territory-patterns-pre-release-verification]], [[wiki/decisions/sprint-11]]. Done (agent-closed — not owner-verified) for this candidate only. All 395 production files matched R7. After the test-only repair 247/247 suites passed, 5,682 tests passed, one Docker skip. Two completed matches, 50 and 99 opposing tiles captured, clean final samples. Owner accepted the M4 Pro substitute and transient paint risk. Weak hardware, memory, cause and visible duration remain unverified. Prior 92/92 PostgreSQL on unchanged server code before R7, no rerun after repair.
- Ingested: `ai-agents/tasks/backlog/0529-enable-yandex-iap-for-territory-patterns/brief.md` → updated [[wiki/tasks/territory-patterns-yandex-iap]], [[wiki/systems/shared-purchase-flow]]. P7 Blocked on separately authorized catalog registration/approval, real test purchase and use, deployed ownership/privacy checks and activation. Sales disabled.
- Ingested: `ai-agents/sprints/sprint-11.md` → updated [[wiki/decisions/sprint-11]], [[wiki/tasks/territory-patterns-pre-release-verification]], [[wiki/tasks/territory-patterns-yandex-iap]], [[wiki/systems/shared-purchase-flow]]. P9 cleared for this candidate. Relevant changes require fresh evidence including a full unit rerun. No release action.
- Ingested: `ai-agents/sprints/plan-index.md` → updated [[wiki/decisions/sprint-11]], [[wiki/tasks/territory-patterns]] for the moved 0532 reference only.
- Ingested: `ai-agents/tasks/done/0011-re-enable-territory-patterns/brief.md` → updated [[wiki/tasks/territory-patterns]] for the moved 0532 reference only.
- Five sources, zero pages created, five pages and five catalog entries updated. Sibling worklogs and reviews supplied evidence only. Preserved historical notes, 0527 observation and 0531 scheduling. No tests rerun or live checks by the wiki.

## 2026-12-23 — ingest
- Ingested: `ai-agents/tasks/backlog/0529-enable-yandex-iap-for-territory-patterns/brief.md` → updated [[wiki/tasks/territory-patterns-yandex-iap]], [[wiki/systems/shared-purchase-flow]], [[wiki/tasks/territory-patterns-pre-release-verification]], [[wiki/decisions/sprint-11]]. Owner reports three catalog products added and two existing test accounts; independent catalog/SDK confirmation outstanding. Approved main game server rollout via existing Yandex `territory_patterns_purchase_ui`: exact `enabled` only, default off including dev, missing/invalid/failing flag; `tester=1` browser targeting. Three shared sale/access pairs true in the local candidate. UI exposure/new client purchase entry gated; verified ownership, free use and signed recovery preserved. Globally enabled server sales retain existing verified authorization/signed-payment rules.
- Ingested: `ai-agents/sprints/sprint-11.md` → updated [[wiki/decisions/sprint-11]], [[wiki/tasks/territory-patterns-yandex-iap]], [[wiki/systems/shared-purchase-flow]]. P7 🚧 Blocked — runtime purchase UI gate implemented, awaiting main-server deployment, console configuration and purchaser verification. Separate authorization required for main Profile/game deployment and purchaser/deployed ownership/privacy checks after the 0527 observation, plus eventual public activation. P9 retains its canonical Done (agent-closed — not owner-verified) status; no change to 0527 or 0497 scheduling.
- Supporting evidence: `ai-agents/tasks/backlog/0529-enable-yandex-iap-for-territory-patterns/plan.md`, `ai-agents/tasks/backlog/0529-enable-yandex-iap-for-territory-patterns/worklog.md`, `ai-agents/tasks/backlog/0529-enable-yandex-iap-for-territory-patterns/review.md`. Local current full unit 247/247 suites, 5,705 passed, one Docker skip, TypeScript/scoped ESLint, isolated production build and 15/15 synthetic browser scenarios passed. Round 4 closed-out, zero new defects; primary 901/901 focused tests and independent 15/15 fixture groups passed, model diversity unknown. Current PostgreSQL unavailable; prior 92/92 predates amendment. Relevant 0532 revalidation passed; only three client purchase/flag modules differ from the prior enabled match fixture, rendering/simulation/server/rendering assets match, prior accepted device/paint residuals carry forward. No new match or physical-device run. `ai-agents/tasks/done/0532-verify-territory-patterns-before-release/brief.md` consulted for exact closed status and revalidation requirement only.
- Two canonical sources processed, three sibling evidence files and one closed-task reference consulted; zero new pages, four pages and four index entries updated. Targeted link check: 75 outgoing and 75 incoming links across the four pages, all resolving, indexed and reciprocal. No new test execution, independent catalog inspection, deployment, console action, actual payment or public activation by the wiki. Watermark retained.

## 2026-12-24 — ingest
- Ingested: `ai-agents/tasks/done/0548-centralize-game-feature-flags/brief.md` → created [[wiki/tasks/centralize-game-feature-flags]], updated [[wiki/systems/flashist-init]].
- Ingested: `ai-agents/tasks/done/0548-centralize-game-feature-flags/plan.md` → updated [[wiki/tasks/centralize-game-feature-flags]] with scope and profile boundary.
- Ingested: `ai-agents/tasks/done/0548-centralize-game-feature-flags/worklog.md` → updated [[wiki/tasks/centralize-game-feature-flags]] with full reruns and review outcome.
- Three sources processed, one page created, one system page updated, two catalog entries updated. Verified reciprocal links and code anchors. Status from the closed brief. No live verification or new test run by the wiki. Watermark retained.

## 2026-12-24 — ingest
- Ingested: `ai-agents/tasks/done/0547-review-feature-flags-and-game-defaults/brief.md` → created [[wiki/tasks/review-feature-flags-and-game-defaults]].
- Ingested: `ai-agents/tasks/done/0547-review-feature-flags-and-game-defaults/report.md` → updated [[wiki/tasks/review-feature-flags-and-game-defaults]], [[wiki/tasks/centralize-game-feature-flags]], [[wiki/tasks/territory-patterns-yandex-iap]].
- Two sources processed, one page created, two updated. Future decisions only. Added reciprocal links and the v27 qualification for 0529. Watermark retained.

## 2026-12-24 — ingest
- Ingested: `ai-agents/tasks/done/0549-make-citizenship-and-private-lobbies-permanent/brief.md` → created [[wiki/tasks/make-citizenship-and-private-lobbies-permanent]], updated [[wiki/tasks/territory-patterns-yandex-iap]].
- Ingested: `ai-agents/tasks/done/0550-make-rewarded-match-xp-offer-permanent/brief.md` → created [[wiki/tasks/make-rewarded-match-xp-offer-permanent]].
- Ingested: `ai-agents/tasks/done/0551-prevent-permanent-purchase-consumption/brief.md` → created [[wiki/tasks/prevent-permanent-purchase-consumption]].
- Ingested: `ai-agents/tasks/done/0552-remove-profile-login-creation-switch/brief.md` → created [[wiki/tasks/remove-profile-login-creation-switch]].
- Ingested: `ai-agents/tasks/done/0553-retire-obsolete-yandex-game-flags/brief.md` → created [[wiki/tasks/retire-obsolete-yandex-game-flags]].
- Ingested: `ai-agents/tasks/backlog/0555-verify-combined-release-and-retire-yandex-flags/brief.md` → created [[wiki/tasks/verify-combined-release-and-retire-yandex-flags]], updated [[wiki/tasks/review-feature-flags-and-game-defaults]], [[wiki/tasks/centralize-game-feature-flags]], [[wiki/tasks/territory-patterns-yandex-iap]], [[wiki/decisions/sprint-11]], [[wiki/systems/flashist-init]].
- Six sources processed, six pages created, five updated. Local closure only. Remaining checks transferred to 0555. Release unconfirmed. Watermark retained.

## 2026-12-24 — ingest
- Ingested: `ai-agents/tasks/backlog/0528-standardize-uptrace-profile-monitors/brief.md` → created [[wiki/tasks/standardize-uptrace-profile-monitors]], updated [[wiki/tasks/profile-privacy-grant-metrics-verification]], [[wiki/tasks/verify-combined-release-and-retire-yandex-flags]].
- Ingested: `ai-agents/sprints/sprint-11.md` → updated [[wiki/decisions/sprint-11]], [[wiki/decisions/product-strategy]].
- Ingested: `ai-agents/sprints/sprint-12.md` → created [[wiki/decisions/sprint-12]]. Updated index for 0528 only.

## 2026-12-24 — ingest
- Ingested: `ai-agents/sprints/sprint-11.md` → updated [[wiki/decisions/sprint-11]], [[wiki/decisions/product-strategy]], [[wiki/tasks/profile-privacy-grant-metrics-verification]].
- Ingested: `ai-agents/sprints/sprint-12.md` → updated [[wiki/decisions/sprint-12]].
- Ingested: `ai-agents/tasks/backlog/0528-standardize-uptrace-profile-monitors/brief.md` → updated [[wiki/tasks/standardize-uptrace-profile-monitors]].
- Ingested: `ai-agents/tasks/backlog/0555-verify-combined-release-and-retire-yandex-flags/brief.md` → updated [[wiki/tasks/verify-combined-release-and-retire-yandex-flags]].
- Решение Марка через Lead от 24.12.2026 МСК. Уточнены условия закрытия Sprint 11, старта 0528 и переключения #16 в 0555. Обновлён index.md.

## 2026-12-24 — ingest
- Ingested: `ai-agents/tasks/cancelled/0554-investigate-private-match-start-after-citizenship-change/brief.md` → updated [[wiki/decisions/cancelled-tasks]].
- Ingested: `ai-agents/tasks/done/0549-make-citizenship-and-private-lobbies-permanent/brief.md` → updated [[wiki/tasks/make-citizenship-and-private-lobbies-permanent]].
- Ingested: `ai-agents/tasks/backlog/0555-verify-combined-release-and-retire-yandex-flags/brief.md` → updated [[wiki/tasks/verify-combined-release-and-retire-yandex-flags]].
- Отмена исследования 0554 по решению Марка через Lead. Проверки 0555 сохранены. Обновлён index.md.

## 2026-12-24 — ingest
- Ingested: `ai-agents/tasks/backlog/0531-investigate-in-match-display-name-stop-list/brief.md` → created [[wiki/tasks/investigate-in-match-display-name-stop-list]], updated [[wiki/systems/player-infrastructure]], [[wiki/decisions/adr-115-approved-name-in-matches]], [[wiki/tasks/approved-name-in-multiplayer-matches]].
- Ingested: `ai-agents/sprints/sprint-11.md` → updated [[wiki/decisions/sprint-11]].
- Ingested: `ai-agents/sprints/backlog.md` → updated [[wiki/decisions/sprint-backlog]].
- 0531 — перенос в Sprint 11 P17, Backlog по решению Марка через Lead. Обновлён index.md.

## 2026-12-25 — Ingest · 0529, видимость выбора узоров и проверка
- Ingested: `ai-agents/tasks/backlog/0529-enable-yandex-iap-for-territory-patterns/brief.md` → updated [[wiki/tasks/territory-patterns-yandex-iap]], [[wiki/tasks/verify-combined-release-and-retire-yandex-flags]], [[wiki/systems/shared-purchase-flow]].
- Ingested: `ai-agents/tasks/backlog/0529-enable-yandex-iap-for-territory-patterns/plan.md` → updated [[wiki/tasks/territory-patterns-yandex-iap]], [[wiki/systems/shared-purchase-flow]].
- Ingested: `ai-agents/tasks/backlog/0555-verify-combined-release-and-retire-yandex-flags/brief.md` → updated [[wiki/tasks/verify-combined-release-and-retire-yandex-flags]], [[wiki/decisions/sprint-11]].
- Ingested: `ai-agents/tasks/done/0547-review-feature-flags-and-game-defaults/report.md` → updated [[wiki/tasks/review-feature-flags-and-game-defaults]].
- Ingested: `ai-agents/tasks/done/0548-centralize-game-feature-flags/worklog.md` → updated [[wiki/tasks/centralize-game-feature-flags]].
- Ingested: `ai-agents/sprints/sprint-11.md` → updated [[wiki/decisions/sprint-11]].
