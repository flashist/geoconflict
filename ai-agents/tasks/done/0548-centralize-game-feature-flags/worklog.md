# 0548 · P11 · 2026-12-24 МСК

Марк через Lead утвердил [план](plan.md). [Бриф](brief.md) и [доска](../../../sprints/sprint-11.md) в In progress. Реализация локальная. Независимое ревью впереди.

## Каталог и потребители

[GameFeatureFlags.ts](../../../../src/core/configuration/GameFeatureFlags.ts) — точка входа. Для двух переключателей профиля использован реэкспорт из [ProfileFeatureFlags.ts](../../../../src/core/profile/ProfileFeatureFlags.ts). Прямой импорт в профиль из core/configuration нарушил проверку partition assumption в [ConfigParity.test.ts](../../../../tests/scripts/ConfigParity.test.ts#L2446). Общий модуль профиля содержит только два объявления. Буквальный process.env.PROFILE_LOGIN_CREATE_ENABLED сохранён в [Server.ts](../../../../src/profile-server/Server.ts#L56).

Перед изменением выполнен fkit-query по [[systems/flashist-init]], [[systems/analytics]], [[tasks/private-lobby-tester-default]], [[tasks/one-player-message-popup]], [[tasks/territory-patterns-yandex-iap]]. После watermark 826b38cc26fc84d7e66e3e875568165f9e39f336 — 3 коммита в источниках ai-agents. Правила сверены с исходниками.

[FlashistFacade](../../../../src/client/flashist/FlashistFacade.ts#L658) использует те же объекты experiments, testerMarker, features. Проверены ссылки по идентичности и изменение boolean карточки. [Загрузка](../../../../src/client/flashist/FlashistFacade.ts#L1763) и [проверки](../../../../src/client/flashist/FlashistFacade.ts#L1835) сохранены. Шесть асинхронных проверок в dev сразу дают true. В остальных режимах требуется точная строка enabled. При отсутствии SDK запрос возможен позже. При отказе или тайм-ауте запроса повторной попытки в том же экземпляре нет. Общий дедлайн запуска допускает позднее получение.

| Ключ | Чтение и назначение |
| --- | --- |
| email_subscribe_button | Подписка в [EmailSubscribeModal](../../../../src/client/EmailSubscribeModal.ts#L129), [GameStartingModal](../../../../src/client/GameStartingModal.ts#L34), [WinModal](../../../../src/client/graphics/layers/WinModal.ts#L127) |
| telegram_link | Ссылка в [GameStartingModal](../../../../src/client/GameStartingModal.ts#L35) и [WinModal](../../../../src/client/graphics/layers/WinModal.ts#L128) |
| vk_link | Ссылка в [GameStartingModal](../../../../src/client/GameStartingModal.ts#L36) и [WinModal](../../../../src/client/graphics/layers/WinModal.ts#L129) |
| citizenship_ui | [Карточка](../../../../src/client/CitizenshipCard.ts#L202), [повторная проверка](../../../../src/client/CitizenshipCard.ts#L344), [общая проверка и снимок](../../../../src/client/flashist/FlashistFacade.ts#L1927), [значок](../../../../src/client/CitizenBadge.ts#L31), [подавление рекламы](../../../../src/client/flashist/FlashistFacade.ts#L2848), [сверка покупок](../../../../src/client/PaymentsReconciliation.ts#L134), [входящие](../../../../src/client/Inbox.ts#L150), [награда за стаж](../../../../src/client/TenureGrantClaim.ts#L84), [справка](../../../../src/client/CitizenshipHelpSection.ts#L30) |
| private_lobbies_all | [Видимость](../../../../src/client/PrivateLobbyAccess.ts#L25) и [справка](../../../../src/client/CitizenshipExplainerModal.ts#L313). [Старт](../../../../src/server/Worker.ts#L351) проверяется отдельно по [правам создателя](../../../../src/server/GameServer.ts#L1095) |
| rewarded_video | [WinModal](../../../../src/client/graphics/layers/WinModal.ts#L364), [условия награды](../../../../src/client/RewardedMatchXpOffer.ts#L42), [видео](../../../../src/client/flashist/FlashistFacade.ts#L2964) |
| territory_patterns_purchase_ui | [Синхронная проверка](../../../../src/client/flashist/FlashistFacade.ts#L1912), [предложения и цена](../../../../src/client/ProductClientConfig.ts#L223), [модальное окно](../../../../src/client/TerritoryPatternsModal.ts#L127). В dev также требуется enabled |
| player_message_targets | [Строка](../../../../src/client/flashist/FlashistFacade.ts#L1896), [разбор](../../../../src/client/PlayerMessage.ts#L23), [однократное чтение](../../../../src/client/PlayerMessage.ts#L92), [исключение из аналитики](../../../../src/client/flashist/FlashistFacade.ts#L674) |

| Локальные и серверные значения | Потребители |
| --- | --- |
| geoconflict_tester = "1" | [Маркер и tester=1](../../../../src/client/flashist/FlashistFacade.ts#L711), [лобби](../../../../src/client/PrivateLobbyAccess.ts#L25) |
| CITIZENSHIP_CARD_ENABLED = true | [Карточка](../../../../src/client/CitizenshipCard.ts#L202), [короткое замыкание](../../../../src/client/flashist/FlashistFacade.ts#L1927) |
| enableMatchmaking = false | [DefaultConfig](../../../../src/core/configuration/DefaultConfig.ts#L310), [Matchmaking](../../../../src/client/Matchmaking.ts#L159), [Worker](../../../../src/server/Worker.ts#L171) |
| archiveEnabled = false | [DefaultConfig](../../../../src/core/configuration/DefaultConfig.ts#L317), [Archive](../../../../src/server/Archive.ts#L21), [LocalServer](../../../../src/client/LocalServer.ts#L271), [JoinPrivateLobbyModal](../../../../src/client/JoinPrivateLobbyModal.ts#L368) |
| aiPlayersConfig.enabled = false в базе и staging, true в dev и prod. humanPriority = true | [База](../../../../src/core/configuration/DefaultConfig.ts#L252), [dev](../../../../src/core/configuration/DevConfig.ts#L26), [prod](../../../../src/core/configuration/ProdConfig.ts#L13), [публичные матчи](../../../../src/server/GameServer.ts#L245), [резерв мест](../../../../src/server/GameServer.ts#L776) |
| saleEnabled = true отдельно для citizenship, territory_pattern_diagonal, territory_pattern_mountain_ridge, territory_pattern_circuit_board | [Определения](../../../../src/core/profile/PaymentsContract.ts#L52), [намерение](../../../../src/profile-server/Routes.ts#L1340), [предложение узора](../../../../src/client/TerritoryPatternsModal.ts#L131), [цена](../../../../src/client/ProductClientConfig.ts#L233). Цена гражданства не проверяет saleEnabled |
| PATTERN_ACCESS_POLICY.enabled = true отдельно для stripes_v, stripes_h, checkerboard, diagonal, mountain_ridge, circuit_board | [Политика](../../../../src/core/PatternAccess.ts#L28), [выбор](../../../../src/core/PatternAccess.ts#L69), [косметика](../../../../src/client/Cosmetics.ts#L105), [настройки](../../../../src/core/game/UserSettings.ts#L147), [сервер](../../../../src/server/Privilege.ts#L79), [владение](../../../../src/profile-server/Routes.ts#L652). Последние три требуют подтверждённого товара |
| CONSUME_PERMANENT_PURCHASES = false | [Экспорт](../../../../src/profile-server/ConsumePermanentSetting.ts), [запуск](../../../../src/profile-server/Server.ts#L144), [потребление](../../../../src/profile-server/Routes.ts#L436) |
| PROFILE_LOGIN_CREATE_ENABLED по умолчанию true | [Разбор](../../../../src/profile-server/LoginCreationSwitch.ts#L25), [вход](../../../../src/profile-server/Routes.ts#L1074), [метрика](../../../../src/profile-server/Telemetry.ts#L614) |
| DevMode.enabled изначально false | [Состояние](../../../../src/client/DevMode.ts#L6), [Shift+D](../../../../src/client/Main.ts#L383), [счётчик](../../../../src/client/PublicLobby.ts#L179) |
| _mobileOptsEnabled изначально false | [Utils](../../../../src/client/Utils.ts#L269), [GameRenderer](../../../../src/client/graphics/GameRenderer.ts#L361), [FxLayer](../../../../src/client/graphics/layers/FxLayer.ts#L56), [NukeFx](../../../../src/client/graphics/fx/NukeFx.ts#L87) |
| focusLocked всегда false | [UserSettings](../../../../src/core/game/UserSettings.ts#L83). Запись настройки игрока отдельно |

Поиск по src, конфигурациям и webpack охватил прямые строки, getFlags, checkExperimentFlag, динамический доступ, обёртки, политики и process.env. Внешние ключи объявлены по одному разу. Совпадения вне объявлений — комментарии, строка журнала и обязательное буквальное чтение переменной профиля. private_lobbies, join_more_ads и mobile_rendering встречаются только в комментариях. У enableMobileRenderingOpts нет активного вызова. Три isUiEnabled в ProductClientConfig объявлены без вызовов в src. experimental у юнитов — метаданные без чтения. GAME_ENV, disableNPCs, права, пользовательские настройки, тайминги рекламы, аналитика, USE_REMOTE_DEV и otelEnabled вне каталога.

## Проверки

Изолированные копии в /private/tmp/flags0548.HdpQiq, исходная before и итоговая fixed. Имеющиеся зависимости, без .git, .env, секретов и артефактов деплоя. Для паритета использованы текстовые проекции имён, ссылок переменных, границ heredoc и отдельных строк сборки и путей. Для теста инструкции извлечена одна строка команды. GIT_COMMIT=local0548 и отдельный JEST_LOCK_PATH. Сверены все исходные TS-файлы итоговой копии с рабочими. Тестовые данные локальные.

| Проверка | До | После |
| --- | --- | --- |
| tsc --noEmit | 0 | 0 |
| npm run lint | 0 | 0 |
| npm run build-dev | 0 | 0 |
| npm run build-prod | 0, 2 предупреждения о размере | 0, те же 2 предупреждения |
| npm run check:config-parity | 0, REQUIRED 0 во всех трёх каналах | 0, идентичный вывод |
| npm test | 1, 244/247 наборов, 5677 прошли, 28 упали, 1 пропущен | 1, те же наборы и тесты |

Итоговая выборка 13 наборов, 712/712. FlashistFacade, PrivateLobbyAccess, PlatformDegradedFacade, ProductClientConfig, PlayerMessage, CitizenshipCard, RewardedVideo, WinModal, SubscribeFeatureFlag, PaymentsReconciliation, ConsumePermanentSetting, LoginCreationSwitch, ConfigParity. Полный прогон также подтвердил PrivateLobbyStartGate, PaymentsRoutes, RewardedMatchXpRoutes, InterstitialAfterRewarded, PrivilegeRefresher и проверки узоров. Пропуск Docker.

Одинаковые 28 сбоев в [ConfigValues](../../../../tests/scripts/ConfigValues.test.ts#L803), [ConfigParityCallSites](../../../../tests/scripts/ConfigParityCallSites.test.ts#L32) и [ShellHarnesses](../../../../tests/scripts/ShellHarnesses.test.ts#L1). Требуются исходные функции, запускаемые скрипты и оболочки, исключённые из копий. Сравнены имена упавших тестов и результаты наборов. Первый исходный прогон в песочнице дал 797 сбоев, включая listen EPERM на 127.0.0.1. Повтор с локальным сокетом и уточнёнными проекциями устранил эти ошибки. Начальный lint потребовал .gitignore. В первой реализации исправлены неверный путь импорта PatternAccess и прямые импорты профиля, обнаруженные tsc и ConfigParity.test.ts.

Временная проверка в обеих копиях дала побайтово одинаковые результаты. 18 сценариев SDK (dev и prod × отсутствие ключей, неверный тип, регистр, enabled, отказ, тайм-аут, ответ на 4999 мс, позднее появление SDK, null). Сравнены параллельные и повторные чтения, синхронные результаты до, во время и после загрузки, один запрос, аргументы с маркером и без него, пары ключ/значение событий и исключение адресатов. Дополнительно проверены локальное отключение карточки в dev без SDK-запроса, конфигурации трёх режимов, четыре продажи, шесть правил доступа с товаром и без него, переключение DevMode, focusLocked, потребление и варианты входа. Временный тест удалён из копий.

Ограничения: реальные Яндекс SDK и консоль, покупки, реклама, продакшен, БД, Docker и запуск скриптов деплоя не проверялись. Состояние продакшена по коду не определялось. Постоянных тестов, коммитов и публикаций нет.

## Повторный полный прогон · Lead

В двух полных временных копиях с исходными скриптами и документацией выполнен `npm test` до переноса (`e0e74817`) и после. В обоих случаях код выхода 0, 247/247 наборов, 5 705 тестов прошли, один пропуск Docker, ошибок нет. Файлы TypeScript после переноса сверены побайтово с копией. Журналы в `/private/tmp/0548-full-bn4hsss1/before.log` и `after.log`. Это уточняет результат выше для неполных копий. Два отдельных запуска Reviewer завершились по тайм-ауту подключения. Независимое ревью не завершено.

## 2026-12-24 МСК · Независимое ревью и уточнение описаний

По переданным владельцем результатам независимые проходы gpt-6.2-sol и gpt-6.2-astra завершены. Оба без регрессий, замечания только к описаниям. fkit-coder сверил их с исходниками и уточнил комментарии [реестра](../../../../src/core/configuration/GameFeatureFlags.ts). Статус 0548 — In progress.

- [PrivateLobbyAccess](../../../../src/client/PrivateLobbyAccess.ts#L57) разделяет видимость, блокировку создания и свободное присоединение. [Worker](../../../../src/server/Worker.ts#L351) проверяет право старта отдельно.
- [WinModal](../../../../src/client/graphics/layers/WinModal.ts#L358) и [RewardedMatchXpOffer](../../../../src/client/RewardedMatchXpOffer.ts#L42) подтверждают условия предложения и блокировку повтора с начала запроса, включая ошибку и отсутствие базового XP. При закрытии без onRewarded возможен повтор.
- [GameStartingModal](../../../../src/client/GameStartingModal.ts#L26) и [WinModal](../../../../src/client/graphics/layers/WinModal.ts#L119) читают три флага при подключении. [EmailSubscribeModal](../../../../src/client/EmailSubscribeModal.ts#L122) дополнительно проверяет подписку при show(), если сохранено false.
- Сверены все восемь ключей, локальные и серверные значения, маркер тестера, ошибки SDK, синхронное чтение узоров в dev, адресаты и три исторических имени. Уточнены места чтения и условия показа.

Сравнение с `/private/tmp/0548-full-bn4hsss1/after/src` до правок дало 378/378 побайтных совпадений .ts. После правок 377/378 совпали побайтно. В реестре совпали все строки кода и AST TypeScript 5.8.3 по видам узлов, порядку детей и тексту листьев. Первый проход включал изменённый JSDoc, повторный исключил узлы документации. Ошибок разбора нет.

`git diff --check`, `npm run lint`, `node_modules/.bin/tsc --noEmit` завершились с кодом 0. Для нового файла отдельно выполнен `git diff --no-index --check` с копией. Код 1 из-за наличия diff, сообщений об ошибках пробелов нет. Полный прогон тестов выше относится к переносу. На этом этапе тесты, сборка и внешние проверки повторно не запускались. Без коммитов.

24.12.2026 МСК · После уточнения описаний Reviewer gpt-6.2-sol повторно проверил изменения и подтвердил, что оставшихся дефектов нет.

**25.12.2026 МСК · [Решение Марка по 0529](../../backlog/0529-enable-yandex-iap-for-territory-patterns/plan.md#2026-12-25-msk--marks-decision-via-lead).** В локальной реализации `territory_patterns_purchase_ui` управляет и квадратом предпросмотра, и всем выбором узоров на главном экране. В v27 маркер `tester=1` действует на браузер при смене аккаунта. Только точное `enabled` и готовый SDK с объектом игрока открывают выбор. При `disabled`, недоступности, ошибке или деградации квадрат и выбор скрыты, в том числе после возврата из матча. Сохранение выбора, применение при наличии прав и восстановление покупок действуют как прежде. [Привязка в Main](../../../../src/client/Main.ts#L516), [условие показа](../../../../src/client/ProductClientConfig.ts#L223), [чтение флага](../../../../src/client/flashist/FlashistFacade.ts#L1870).
