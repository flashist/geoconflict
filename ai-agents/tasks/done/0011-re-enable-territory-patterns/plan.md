# 0011 — Approved implementation plan

2026-12-19 MSK — planning-only fkit-coder consult; no separate plan review. Mark approved implementation conditional on 0008 closure. The owner's Q1 and Q2 in the brief and ADR-129 remain binding.

## Plan presented to the owner (verbatim)

План 0011 готов. Можно утвердить его заранее, реализацию начнём после закрытия 0008.

1. Включить 3 бесплатных узора и подготовить 3 платных согласно уже утверждённому набору, без новых палитр. Реальные платные товары активируем отдельно в 0529.
2. Вернуть существующую кнопку, выбор, превью и сохранение узора в обоих шаблонах игры, включая Яндекс.Игры. Оставить остальные старые элементы скрытыми. Использовать прежнюю отрисовку территории.
3. Подключить существующую проверку прав 0530 и ADR-129. Удалить старую связь узора с боковой рекламой и старый путь Stripe из этой функции. Обновить уведомление о подтверждении аккаунта на русском и английском.
4. Сохранить необходимую атрибуцию OpenFront и условия CC BY-SA. Проверить локально одиночную и сетевую игру, одинаковую отрисовку для двух игроков, смену владельца территории, команды, мобильный интерфейс 360×430, производительность и защиту прав. Полный набор тестов, сборка, если доступна без рабочих секретов, и независимое ревью.

Покупки через каталог Яндекса стоят отдельно в 0529. Дополнительных продуктовых решений не требуется. Утверждаешь этот план?

## Owner approval (verbatim)

«Да, реализовать 0011 после 0008»

## Implementation context

See [0011 brief](brief.md), [ADR-129](../../../knowledge-base/decisions/adr-129-preserve-confirmed-entitlements-and-degrade-paid-goods-safely.md), [provenance report](../../../knowledge-base/reports/2026-12-19-0011-territory-pattern-provenance.md), [0530](../../done/0530-enforce-pattern-ownership-from-profile-in-multiplayer/brief.md), [0529](../../backlog/0529-enable-yandex-iap-for-territory-patterns/brief.md).
Approved free: stripes_v, stripes_h, checkerboard. Paid candidates: diagonal, mountain_ridge, circuit_board; no real product activation until 0529. Use existing colors, including team colors, and default. No new sale flow or production deployment authorized. Use existing picker/preview and renderer, verified ownership, and the established graceful degradation policy. 0008 must be closed before source edits commence.
