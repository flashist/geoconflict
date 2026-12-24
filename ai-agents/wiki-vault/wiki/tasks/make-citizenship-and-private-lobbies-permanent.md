# 0549 — Сделать гражданство и вкладку приватных лобби постоянными в клиенте

**Source**: `ai-agents/tasks/done/0549-make-citizenship-and-private-lobbies-permanent/brief.md` — `## Status`, `## What to build`, `## Verification steps`
**Status**: done (agent-closed — not owner-verified)
**Sprint/Tag**: Sprint 11 P12

## Goal

Показывать карточку гражданства и вкладку приватных лобби без переключателей.

## Key Changes

Из каталога, фасада и условий видимости убраны `citizenship_ui`, `CITIZENSHIP_CARD_ENABLED` и `private_lobbies_all`. Маркер тестера остался для SDK. Значок, награды, покупки и льготы зависят от фактического статуса. Вход по коду открыт всем. Создание требует гражданства. Worker и GameServer проверяют подключённого создателя при старте.

## Outcome

Закрыта только локальная реализация. Общий прогон Lead относится к отдельному кандидату. Выпуск и результат на проде не подтверждены. Остаток проверок передан в 0555 [[tasks/verify-combined-release-and-retire-yandex-flags]]. Сверить видимость, права, рекламу, покупки и запуск на обеих версиях клиента. 24.12.2026 Марк через Lead отменил исследование 0554 без реализации. Действующая политика сохранена. [[decisions/cancelled-tasks]]

## Related

- [[decisions/cancelled-tasks]]
- [[tasks/make-rewarded-match-xp-offer-permanent]]
- [[tasks/territory-patterns-yandex-iap]]
- [[tasks/verify-combined-release-and-retire-yandex-flags]]
