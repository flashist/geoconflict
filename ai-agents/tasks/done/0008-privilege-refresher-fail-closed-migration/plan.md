# 0008 — Approved implementation plan

2026-12-19 MSK — prepared by Coder in a planning-only consult. Separate plan review was not run. The user confirmed the general future-purchases policy and instructed Lead to record it and continue development.

## Plan presented to owner (verbatim)

Утверждаем план 0008?

• Если каталог ещё не загрузился или оказался невалидным, матч начинается с обычной заливкой. Это касается и платных, и бесплатных узоров, которым пока недоступны данные для отрисовки.
• Первые 15 секунд после запуска worker повторяем загрузку каждые 5 секунд. Каждый запрос ограничен 3 секундами. Затем предупреждаем в существующей телеметрии и повторяем загрузку штатно раз в 3 минуты.
• Если каталог уже был успешно загружен, при сбое обновления сохраняем последнюю исправную версию. Сохраняем проверку прав 0530 и обычное переподключение к начатому матчу.
• Проверяем ошибки, таймаут, восстановление, независимые workers и игровой вход существующими тестами. Затем полный локальный прогон, TypeScript, ESLint и независимое ревью. Обновляем ADR-102.

План подготовлен Coder без отдельного plan review. Настройки Uptrace и рабочие серверы остаются за рамками реализации.

## Live owner instruction (verbatim)

«Давай зафиксируем вот это вот решение, что оно в целом мы будем его придерживаться и в будущем, чтобы у нас в будущем не возникало таких вопросов. Я думаю нужно создать отдельный файл с ADR, чтобы, наверное, Architect зафиксировал это, по-моему, у нас по процессам Architect это делает. Давай зафиксируем это в файлах и продолжим разработку.»

Lead treated the explicit instruction to continue development following confirmation of the existing policy as approval to implement the presented 0008 plan. No change of the 0530 Q5/Q6 decisions.

## Context

[0008 brief](brief.md), [ADR-102](../../../knowledge-base/decisions/adr-102-privilege-refresher-fails-open.md), [0530](../../done/0530-enforce-pattern-ownership-from-profile-in-multiplayer/brief.md), [approved 0530 plan](../../done/0530-enforce-pattern-ownership-from-profile-in-multiplayer/plan.md). 0530 code is still uncommitted, and must be preserved. Source/test baseline before 0008 was captured locally at /private/tmp/fkit-0008-baseline-6kuemx_h. No production deploy or monitoring changes are authorized by this plan.
