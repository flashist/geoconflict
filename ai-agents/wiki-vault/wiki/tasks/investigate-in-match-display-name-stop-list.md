# 0531 — Investigate a configurable stop list for other players’ in-match displayed names

**Source**: `ai-agents/tasks/backlog/0531-investigate-in-match-display-name-stop-list/brief.md`
**Status**: backlog
**Sprint/Tag**: Sprint 11 P17

## Goal

Выяснить, какие слова сейчас фильтруются и как работает замена имени для других игроков в матче. Оценить возможность повторного использования фильтра для настраиваемого стоп-листа. Совпадение не должно влиять на ввод имени, вход в матч, собственное отображение, смену и сохранение ника или имя в профиле. Независимая валидация и модерация сохраняются.

## Key Changes

19.12.2026 МСК задачу добавили на доску Backlog. 24.12.2026 МСК Марк через Lead перенёс её в Sprint 11. P17 отражает порядок добавления. Предложение поставить задачу сразу после 0527 ждёт подтверждения Марка. Зависимостей и блокировок нет. Исследование отдельно от общего выпуска.

Источники — `ai-agents/sprints/sprint-11.md` под `Addendum — 0531 moved from Backlog`, `ai-agents/sprints/backlog.md` в строке `0531-investigate-in-match-display-name-stop-list` и brief в разделах `Priority` и `Notes`.

## Outcome

План ждёт согласования. Ожидается отчёт с проверкой путей отображения, обходов фильтра, ложных срабатываний и предупреждений модератору. В отчёте нужна рекомендация по минимальному расширению фильтра. Марк решит, какие слова включить, как сопоставлять имена и что показывать вместо них. Реализация требует отдельного разрешения. См. `What to build` и `Verification steps` в brief.

## Related

- [[decisions/sprint-11]] — текущая доска
- [[decisions/sprint-backlog]] — исходная доска
- [[systems/player-infrastructure]] — отображение имён
- [[decisions/adr-115-approved-name-in-matches]] — фильтр и предупреждения
- [[tasks/approved-name-in-multiplayer-matches]] — общий механизм 0322
