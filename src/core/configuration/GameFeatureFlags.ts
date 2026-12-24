/**
 * Игровые переключатели. Локальные значения задаются в коде (boolean,
 * true/false), без разбора внешних данных. GAME_ENV выбирает конфигурацию
 * и влияет на проверки ниже. Права, настройки матча и игрока читаются отдельно.
 *
 * Яндекс Игры — FlashistFacade.loadExperimentFlags ждёт инициализацию.
 * Без SDK запрос откладывается до следующего чтения. С SDK один getFlags
 * на экземпляр, включая параллельные и повторные обращения. null → {},
 * отказ или тайм-аут 5 с → флаги недоступны до перезагрузки. После общего
 * дедлайна запуска флаги ещё могут успеть прийти до тайм-аута запроса.
 * logExperimentEvents один раз передаёт Experiment:<ключ>:<String(значение)>
 * для всех полученных полей, кроме адресатов. До получения данных не фиксирует
 * отправку.
 */
const enabledValue = "enabled";

// Три асинхронные проверки через FlashistFacade.checkExperimentFlag:
// GAME_ENV=dev → true сразу, иначе после загрузки только точная строка
// "enabled" даёт true. Отсутствие, иной тип, другое значение, сбой → false.
export const experiments = {
  // GameStartingModal и graphics/layers/WinModal при каждом connectedCallback
  // параллельно читают три флага в loadCtaFlags. Кнопка подписки и ссылки
  // Telegram и VK изначально скрыты. Оба экрана применяют результаты вместе,
  // если ещё подключены. Повторный show() использует сохранённые значения.
  // WinModal показывает эти элементы только после revealButtons (через 3 с).
  // По нажатию кнопки openSubscribeModal вызывает EmailSubscribeModal.show().
  // Это окно тоже начинает с false и читает флаг подписки при подключении.
  // При каждом show() повторяет проверку только при false. Открывается
  // при true, если ещё скрыто. После hide() сохраняет результат.
  EMAIL_SUBSCRIBE_BUTTON_FLAG_NAME: "email_subscribe_button",
  EMAIL_SUBSCRIBE_BUTTON_ENABLED_VALUE: enabledValue,
  TELEGRAM_LINK_FLAG_NAME: "telegram_link",
  TELEGRAM_LINK_ENABLED_VALUE: enabledValue,
  VK_LINK_FLAG_NAME: "vk_link",
  VK_LINK_ENABLED_VALUE: enabledValue,

  // PrivateLobbyAccess.isCreateLocked снимает блокировку создания только
  // при подтверждённом статусе citizen или в клиентском GAME_ENV=dev.
  // При смене статуса кнопка обновляется.
  // При старте Worker отдельно проверяет через GameServer гражданство
  // подключённого создателя. Без подтверждения старт запрещён. Серверный
  // обход требует одновременно GameEnv.Dev и GAME_ENV=dev.

  // Исключение: ProductClientConfig.canShowPatternOffers читает текущие
  // флаги синхронно даже в dev, без запроса. До загрузки, при сбое, неверном
  // типе или несовпадении → false. Нужны также YaGames и отсутствие деградации.
  // TerritoryPatternsModal проверяет при рендере, getProductCatalogPrice при чтении
  // цены узора. Выбор уже доступного узора обходится без этой проверки.
  TERRITORY_PATTERNS_PURCHASE_UI_FLAG_NAME: "territory_patterns_purchase_ui",
  TERRITORY_PATTERNS_PURCHASE_UI_ENABLED_VALUE: enabledValue,

  // Исключение: PlayerMessage один раз ждёт флаги, включая dev. Только строка,
  // иначе undefined. Разделитель — запятая, пробелы по краям и пустые
  // элементы удаляются. Точное совпадение имени с учётом регистра.
  // Main запускает PlayerMessage.startPlayerMessage. Без адресатов или при
  // ошибке показа нет. Иначе проверяется текущее имя и его изменения.
  // После совпадения окно показывается один раз на свободном стартовом экране.
  // Значение исключено из Experiment:*.
  PLAYER_MESSAGE_TARGETS_FLAG_NAME: "player_message_targets",
};

// Только точное "1" добавляет clientFeatures перед getFlags. При ошибке
// хранилища getFlags вызывается без аргументов. Маркер не даёт прав.
export const testerMarker = {
  STORAGE_KEY: "geoconflict_tester",
  STORAGE_VALUE: "1",
  CLIENT_FEATURE_NAME: "tester",
  CLIENT_FEATURE_VALUE: "1",
};

// DefaultServerConfig читает при вызове методов. Matchmaking и Worker
// проверяют подбор при запуске. Archive, LocalServer и JoinPrivateLobbyModal
// проверяют архив при обращении. GameServer использует AI в публичных
// матчах, humanPriority резервирует места людям. DevConfig и ProdConfig
// переопределяют только enabled. PreprodConfig наследует базовые значения.
export const serverFeatures = {
  enableMatchmaking: false,
  archiveEnabled: false,
  aiPlayersConfig: {
    enabled: false,
    humanPriority: true,
  },
  devAiPlayersEnabled: true,
  prodAiPlayersEnabled: true,
};

// PaymentsContract.PRODUCT_DEFINITIONS копирует значения при загрузке.
// profile-server/Routes проверяет saleEnabled при создании намерения покупки.
// Для узоров TerritoryPatternsModal и ProductClientConfig проверяют продажу
// при показе предложения и цены. Три isUiEnabled объявлены без вызовов в src.
// Цена гражданства и его интерфейс не проверяют saleEnabled.
export const saleEnabled = {
  citizenship: true,
  territory_pattern_diagonal: true,
  territory_pattern_mountain_ridge: true,
  territory_pattern_circuit_board: true,
};

// PatternAccess.PATTERN_ACCESS_POLICY копирует значения при загрузке.
// getPatternAccess отклоняет неизвестный, выключенный узор и отдельную
// палитру. Первые три бесплатны. Для остальных canSelectPattern требует
// подтверждённый товар независимо от продажи и флага предложения.
// Чтения: Cosmetics, TerritoryPatternsModal, UserSettings, ProductClientConfig,
// server/Privilege и profile-server/Routes (проверка владения по сессии).
export const patternAccessEnabled = {
  stripes_v: true,
  stripes_h: true,
  checkerboard: true,
  diagonal: true,
  mountain_ridge: true,
  circuit_board: true,
};

// Только начальные значения. Main переключает DevMode через Shift+D,
// PublicLobby обновляет счётчик игроков. Utils проверяет мобильное устройство
// и _mobileOptsEnabled при рендере в GameRenderer, FxLayer, NukeFx.
// У enableMobileRenderingOpts нет активного вызова в src.
export const initialDevModeEnabled = false;
export const initialMobileOptsEnabled = false;

// UserSettings.focusLocked всегда возвращает false из-за производительности,
// независимо от сохранённого значения. toggleFocusLocked пишет обратное.
export const focusLocked = false;
