# 0553 — Сверить и вывести из обращения старые ключи Яндекс Игр

**Source**: `ai-agents/tasks/done/0553-retire-obsolete-yandex-game-flags/brief.md` — `## Status`, `## What to build`, `## Verification steps`
**Status**: done (agent-closed — not owner-verified)
**Sprint/Tag**: Sprint 11 P16

## Goal

Убрать устаревшие ссылки из кода и подготовить проверку шести ключей Яндекс Игр.

## Key Changes

Локальная очистка охватывает GameFeatureFlags, GameServer, FlashistFacade, Utils и Main, включая `JOIN_MORE_ADS` и `MOBILE_RENDERING`. Локальный рендер сохранён. Для сверки оставлены `private_lobbies`, `join_more_ads`, `mobile_rendering`, `citizenship_ui`, `private_lobbies_all` и `rewarded_video`.

## Outcome

Закрыта только локальная реализация. Общий прогон Lead относится к отдельному кандидату. Выпуск и результат на проде не подтверждены. Остаток проверок передан в 0555 [[tasks/verify-combined-release-and-retire-yandex-flags]]. Сохранить правила до проверки старых клиентов, сессий, кэша и аналитики. Сверка, удаление и публикация требуют отдельных решений Марка.

## Related

- [[tasks/remove-profile-login-creation-switch]]
- [[tasks/verify-combined-release-and-retire-yandex-flags]]
