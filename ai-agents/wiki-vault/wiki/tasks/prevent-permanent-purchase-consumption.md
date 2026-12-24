# 0551 — Исключить погашение постоянных покупок в Profile Server

**Source**: `ai-agents/tasks/done/0551-prevent-permanent-purchase-consumption/brief.md` — `## Status`, `## What to build`, `## Verification steps`
**Status**: done (agent-closed — not owner-verified)
**Sprint/Tag**: Sprint 11 P14

## Goal

Исключить погашение постоянных покупок в Profile Server.

## Key Changes

Удалён `CONSUME_PERMANENT_PURCHASES`. При завершении и сверке сервер исключает гражданство и три платных узора из разрешений на погашение. Сохранены контракт старых клиентов, проверка чеков, приватность, запрет автоматического переноса между профилями и правила расходуемых товаров. Снимок 0551 сохраняет переключатель создания профиля для проверки перед 0552.

## Outcome

Закрыта только локальная реализация. Общий прогон Lead относится к отдельному кандидату. Выпуск и результат на проде не подтверждены. Остаток проверок передан в 0555 [[tasks/verify-combined-release-and-retire-yandex-flags]]. До проверки входа сверить оба клиента, подписанные чеки, повторные и параллельные запросы, единственную выдачу и восстановление без оплаты.

## Related

- [[tasks/make-rewarded-match-xp-offer-permanent]]
- [[tasks/remove-profile-login-creation-switch]]
- [[tasks/verify-combined-release-and-retire-yandex-flags]]
