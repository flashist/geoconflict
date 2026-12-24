# 0552 — Убрать паузу создания профиля при входе и обновить эксплуатацию

**Source**: `ai-agents/tasks/done/0552-remove-profile-login-creation-switch/brief.md` — `## Status`, `## What to build`, `## Verification steps`
**Status**: done (agent-closed — not owner-verified)
**Sprint/Tag**: Sprint 11 P15

## Goal

Разрешить создание профиля при допустимом входе и подготовить замену мониторинга паузы.

## Key Changes

Из `POST /v1/login`, конфигурации и скриптов убран `PROFILE_LOGIN_CREATE_ENABLED`. Сохранены проверки сессии, подписи, личности и прав, повторное использование профиля и счётчики создания и отказов. Возврат паузы требует прежней версии и значения `false` в окружении и сохранённом файле.

## Outcome

Закрыта только локальная реализация. Общий прогон Lead относится к отдельному кандидату. Выпуск и результат на проде не подтверждены. Остаток проверок передан в 0555 [[tasks/verify-combined-release-and-retire-yandex-flags]]. До выпуска проверить откат, замену правила #16 для удаляемой метрики `geoconflict.profile.login.create_enabled` и доставку оповещений. После выпуска сверить вход, рост, ошибки и права.

## Related

- [[tasks/prevent-permanent-purchase-consumption]]
- [[tasks/retire-obsolete-yandex-game-flags]]
- [[tasks/verify-combined-release-and-retire-yandex-flags]]
