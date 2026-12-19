# 0530 — Approved implementation plan

2026-12-19 MSK — approved by Mark through Lead. The plain, planning-only fkit-coder consult prepared this plan. No independent plan review was run. The owner ruled on the two lifecycle choices before approving implementation.

## Plan presented to the owner (verbatim)

Утверждаем план реализации 0530?

1. Добавить общую конфигурацию разрешённых узоров, существующих цветов и привязки платного узора к товару. Продажи и интерфейс пока выключены до 0011/0529.
2. Расширить существующий запрос игрового сервера к Profile: проверять только выбранный узор по подтверждённой сессии и сохранённому праву. Полный список покупок остаётся закрытым. Новые таблицы и платёжная система не нужны.
3. Перенести окончательный допуск узора к моменту формирования карты матча. Бесплатные разрешённые узоры доступны всем. Платный узор появляется только после подтверждения владельца. Неизвестный или просроченный ответ, ошибка Profile, неверный узор или цвет дают обычную заливку и не задерживают матч.
4. По твоим решениям: право проверяем при входе в лобби в пределах срока сессии. При новой сессии, смене аккаунта или новом матче получаем новое подтверждение. В уже начатом матче сохраняем обычное переподключение и зафиксированное оформление. Поздние ответы не меняют карту начатого матча.
5. Проверить локально выбор узора, подмену прав, гостевой вход, истечение сессии, повторный вход, объединение профилей, совместимость старой и новой версии, отсутствие раскрытия покупок. Использовать существующие тесты и точечные проверки новых сценариев. Затем независимый review кода.

Работа локальная. Выкладка серверов отдельно, с сохранением текущего наблюдения 0527. План Coder подготовлен без отдельного plan review; реализация пройдёт обычную проверку.

## Owner approvals (verbatim)

- Authorization freshness: «Один раз при входе в лобби, в пределах действующей сессии (рекомендую)».
- Already-started match rejoin: «Сохранять обычное переподключение к начатому матчу без дополнительной проверки узора».
- Plan: «Да, начать реализацию 0530».

The frozen roster is intentionally retained during an ordinary already-started match reconnect. A new match admission requires new trusted authorization. The already-started slot inherits the existing reconnect identity policy. Do not add a Profile-dependent reconnect gate.

## Scope references

See [0530 brief](brief.md), [accepted 0009 findings](../../../knowledge-base/reports/2026-12-19-0009-upstream-api-and-pattern-entitlements-findings.md), [0011](../../done/0011-re-enable-territory-patterns/brief.md), [0529](../../backlog/0529-enable-yandex-iap-for-territory-patterns/brief.md). Owner approval is for the local implementation, verification and code review. Deploys remain separately authorized.
