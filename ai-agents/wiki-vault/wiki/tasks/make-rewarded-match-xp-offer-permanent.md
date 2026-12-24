# 0550 — Сделать предложение видео за двойной XP постоянным в клиенте

**Source**: `ai-agents/tasks/done/0550-make-rewarded-match-xp-offer-permanent/brief.md` — `## Status`, `## What to build`, `## Verification steps`
**Status**: done (agent-closed — not owner-verified)
**Sprint/Tag**: Sprint 11 P13

## Goal

Предлагать видео за двойной XP по условиям матча и статусу игрока.

## Key Changes

Ключ `rewarded_video` убран из каталога, FlashistFacade, WinModal и RewardedMatchXpOffer. Для участников Public и Private сохраняются проверки SDK, участия и статуса. Гостю предлагают войти для начисления со следующего матча. При гражданстве или неизвестном статусе предложение скрыто. До `onRewarded` можно повторить попытку. После него один запрос за матч даже при ошибке. Сервер добавляет базовый XP один раз, без базы начисляет ноль.

## Outcome

Закрыта только локальная реализация. Общий прогон Lead относится к отдельному кандидату. Выпуск и результат на проде не подтверждены. Остаток проверок передан в 0555 [[tasks/verify-combined-release-and-retire-yandex-flags]]. Сверить показы, события и начисления, затем независимые настройки VK, Telegram, подписки и адресных сообщений.

## Related

- [[tasks/make-citizenship-and-private-lobbies-permanent]]
- [[tasks/prevent-permanent-purchase-consumption]]
- [[tasks/verify-combined-release-and-retire-yandex-flags]]
