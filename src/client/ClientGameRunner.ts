import { translateText } from "../client/Utils";
import { EventBus } from "../core/EventBus";
import {
  ClientID,
  GameID,
  GameRecord,
  GameStartInfo,
  PlayerCosmeticRefs,
  PlayerRecord,
  ServerMessage,
} from "../core/Schemas";
import { createPartialGameRecord, replacer, simpleHash } from "../core/Util";
import { PseudoRandom } from "../core/PseudoRandom";
import { ServerConfig } from "../core/configuration/Config";
import { getConfig } from "../core/configuration/ConfigLoader";
import {
  GameMapSize,
  GameMapType,
  PlayerActions,
  PlayerType,
  UnitType,
} from "../core/game/Game";
import { TileRef } from "../core/game/GameMap";
import { GameMapLoader } from "../core/game/GameMapLoader";
import {
  ErrorUpdate,
  GameUpdateType,
  GameUpdateViewData,
  HashUpdate,
  WinUpdate,
} from "../core/game/GameUpdates";
import { GameView, PlayerView } from "../core/game/GameView";
import {
  getCachedMap,
  loadTerrainMap,
  TerrainMapData,
} from "../core/game/TerrainMapLoader";
import { UserSettings } from "../core/game/UserSettings";
import {
  WorkerClient,
  WorkerInitTimeoutError,
} from "../core/worker/WorkerClient";
import {
  AutoUpgradeEvent,
  DoBoatAttackEvent,
  DoGroundAttackEvent,
  InputHandler,
  MouseMoveEvent,
  MouseUpEvent,
} from "./InputHandler";
import { endGame, startGame, startTime } from "./LocalPersistantStats";
import {
  logMatchSpawnedConfirmedAnalytics,
  logMatchStartAnalytics,
  setActiveMatchStartTime,
  shouldLogMatchSpawnedConfirmedAnalytics,
} from "./MatchStartAnalytics";
import { isEliminated } from "./PlayerElimination";
import {
  clearReconnectSession,
  loadReconnectSession,
  saveReconnectSession,
} from "./ReconnectSession";
import {
  logWinConditionCheckAnalytics,
  shouldLogWinConditionCheck,
} from "./WinConditionAnalytics";
import { getPersistentID, PreloadMapConfig } from "./Main";
import { terrainMapFileLoader } from "./TerrainMapFileLoader";
import {
  SendAttackIntentEvent,
  SendBoatAttackIntentEvent,
  SendHashEvent,
  SendSpawnIntentEvent,
  SendUpgradeStructureIntentEvent,
  Transport,
} from "./Transport";
import { GoToPlayerEvent } from "./graphics/layers/Leaderboard";
import { createCanvas } from "./Utils";
import { createRenderer, GameRenderer } from "./graphics/GameRenderer";
import SoundManager from "./sound/SoundManager";
import {
  humanWonPlacement,
  reportParticipation,
  reportPlacement,
} from "./leaderboard/LeaderboardReporter";
import { FlashistGameSettings } from "./flashist-game/FlashistGameSettings";
import {
  flashist_logEventAnalytics,
  flashistConstants,
  FlashistFacade,
} from "./flashist/FlashistFacade";
import { logOtelWarn } from "./OtelBrowserInit";
import { paidPatternProduct } from "./Cosmetics";
import { getProductClientConfig } from "./ProductClientConfig";

export interface LobbyConfig {
  serverConfig: ServerConfig;
  cosmetics: PlayerCosmeticRefs;
  playerName: string;
  clientID: ClientID;
  gameID: GameID;
  token: string;
  // GameStartInfo only exists when playing a singleplayer game.
  gameStartInfo?: GameStartInfo;
  // GameRecord exists when replaying an archived game.
  gameRecord?: GameRecord;
  isReconnect?: boolean;

  // UNTRUSTED: client-asserted Yandex player ID (null for guests). Resolved once at
  // lobby join and forwarded in the join payload. The server does NOT verify it — treat
  // it as an opaque, forgeable value. Crediting/entitlements must verify before trusting.
  yandexPlayerId?: string | null;

  preloadMapData?: PreloadMapConfig;
}

export function joinLobby(
  eventBus: EventBus,
  lobbyConfig: LobbyConfig,
  onPrestart: () => void,
  onJoin: () => void,
  // Called once when the game ends or never comes into existence: a worker
  // crash, a failed worker init, or a rejected createClientGame. The receiver
  // must be safe to call more than once and must not re-enter Main's lobby
  // teardown.
  onGameEnd: () => void,
): () => void {
  console.log(
    `joining lobby: gameID: ${lobbyConfig.gameID}, clientID: ${lobbyConfig.clientID}`,
  );

  const userSettings: UserSettings = new UserSettings();
  startGame(lobbyConfig.gameID, lobbyConfig.gameStartInfo?.config ?? {});

  const transport = new Transport(lobbyConfig, eventBus);
  // Task 0231. The returned closure is Main.gameStop; it must reach stop() so
  // the worker, the connection-check timer and the bus listeners die with the
  // game. `left` covers a leave that lands while the game is still being built.
  let runner: ClientGameRunner | null = null;
  let left = false;
  // Task 0035. Aborted wherever `left` is set: stops a worker that is still
  // starting at once, and makes its start failure silent (no popup, no
  // telemetry) — the player already left.
  const leaveController = new AbortController();
  // Task 0347. True once this join wrote reconnect-session. The lobby-error
  // branch clears only then, and only while the stored IDs are still this
  // join's (localStorage is shared across tabs).
  let savedReconnectSession = false;

  const onconnect = () => {
    console.log(`Joined game lobby ${lobbyConfig.gameID}`);
    transport.joinGame(0);
  };
  let terrainLoad: Promise<TerrainMapData> | null = null;
  let preloadStartTime: number | null = null;

  let lastPreloadGameMapType: GameMapType;
  let lastPreloadGameMapSize: GameMapSize;
  //
  const resetPreloadMap = () => {
    terrainLoad = null;
    preloadStartTime = null;
  };
  const preloadMap = (mapType: GameMapType, mapSize: GameMapSize) => {
    if (terrainLoad) {
      if (
        mapType === lastPreloadGameMapType &&
        mapSize === lastPreloadGameMapSize
      ) {
        return;
      } else {
        resetPreloadMap();
      }
    }

    lastPreloadGameMapType = mapType;
    lastPreloadGameMapSize = mapSize;

    preloadStartTime = Date.now();
    flashist_logEventAnalytics(
      flashistConstants.analyticEvents.MATCH_PRELOAD_STARTED,
    );

    terrainLoad = loadTerrainMap(mapType, mapSize, terrainMapFileLoader);

    terrainLoad
      .then(() => {
        flashist_logEventAnalytics(
          flashistConstants.analyticEvents.MATCH_PRELOAD_READY,
          preloadStartTime !== null
            ? Math.floor((Date.now() - preloadStartTime) / 1000)
            : undefined,
        );
      })
      .catch(() => {
        resetPreloadMap();
      });
  };

  // Preloading maps when players click the "join-multiplayer" button
  if (lobbyConfig.preloadMapData) {
    preloadMap(
      lobbyConfig.preloadMapData.mapType,
      lobbyConfig.preloadMapData.mapSize,
    );
  }

  const onmessage = (message: ServerMessage) => {
    if (message.type === "prestart") {
      console.log(
        `lobby: game prestarting: ${JSON.stringify(message, replacer)}`,
      );

      preloadMap(message.gameMap, message.gameMapSize);

      onPrestart();
    }
    if (message.type === "start") {
      // Re-call the preloading logic, to make sure the correct type+size of map is loaded,
      // and to make sure there are not edge-cases with unsync
      // (when the preloaded map differs from what actually should be preloaded based on the information from the server)
      preloadMap(
        message.gameStartInfo.config.gameMap,
        message.gameStartInfo.config.gameMapSize,
      );

      // Trigger prestart for singleplayer games
      onPrestart();
      console.log(
        `lobby: game started: ${JSON.stringify(message, replacer, 2)}`,
      );
      onJoin();
      // For multiplayer games, GameStartInfo is not known until game starts.
      lobbyConfig.gameStartInfo = message.gameStartInfo;
      // Task 0347. Save before the worker is built: a worker start failure
      // returns before the runner exists, and the runner's own save (in start())
      // never runs — so a refresh had nothing to rejoin. Multiplayer only.
      if (!transport.isLocal && !left) {
        saveReconnectSession(lobbyConfig.gameID, lobbyConfig.clientID);
        savedReconnectSession = true;
      }
      createClientGame(
        lobbyConfig,
        eventBus,
        transport,
        userSettings,
        terrainLoad,
        preloadStartTime,
        terrainMapFileLoader,
        onGameEnd,
        leaveController.signal,
      )
        .then((r) => {
          if (r === undefined) {
            // Worker init failed: createClientGame already showed the modal and
            // returned without constructing a runner, so stop() never runs —
            // or the join was already left, and it returned silently (task
            // 0035).
            onGameEnd();
            return;
          }
          if (left) {
            // The player left while the game was still being built: the worker
            // is already initialized, so tear it down instead of starting it.
            r.stop();
            return;
          }
          runner = r;
          r.start();
        })
        .catch((err) => {
          // createClientGame rejected before a runner existed.
          onGameEnd();
          // Re-thrown on purpose: the rejection must stay unhandled so the
          // global unhandledrejection reporters still see it, exactly as they
          // do today.
          throw err;
        });
    }
    if (message.type === "error") {
      showErrorModal(
        message.error,
        message.message,
        lobbyConfig.gameID,
        lobbyConfig.clientID,
        true,
        false,
        "error_modal.connection_error",
      );
      // Task 0233. The server closes the socket right after an `error`: a
      // kick (1000) also refuses a rejoin; a join-message schema failure
      // (1002 — a client bug or version skew) is treated as terminal here by
      // choice (review.md R1). This handler only runs while runner === null
      // (r.start() swaps the transport's onmessage), so
      // `left` makes a still-building runner stop instead of start (the .then
      // branch above), leaveGame() ends the ping loop, and onGameEnd() stops
      // the monitor when onJoin already started one — a no-op otherwise.
      left = true;
      leaveController.abort();
      transport.leaveGame();
      onGameEnd();
      // Task 0347. A `start` may already have saved the session (the worker
      // can still be starting, or have failed). The server refuses this
      // clientID now, so a Rejoin offer would be a dead end (task 0256's bug).
      // Another tab may have written its own session since, so only a session
      // that still holds this join's IDs is cleared. Last, so a throwing
      // storage call cannot skip the teardown above.
      if (savedReconnectSession) {
        const stored = loadReconnectSession();
        if (
          stored?.gameID === lobbyConfig.gameID &&
          stored.clientID === lobbyConfig.clientID
        ) {
          clearReconnectSession();
        }
      }
    }
  };
  transport.connect(onconnect, onmessage);
  return () => {
    console.log("leaving game");
    left = true;
    leaveController.abort();
    if (runner !== null) {
      // stop() calls transport.leaveGame() itself.
      runner.stop();
    } else {
      transport.leaveGame();
    }
  };
}

async function createClientGame(
  lobbyConfig: LobbyConfig,
  eventBus: EventBus,
  transport: Transport,
  userSettings: UserSettings,
  terrainLoad: Promise<TerrainMapData> | null,
  preloadStartTime: number | null,
  mapLoader: GameMapLoader,
  onGameEnd: () => void,
  // Task 0035: aborted when the player leaves the join (see joinLobby).
  signal: AbortSignal,
): Promise<ClientGameRunner | undefined> {
  if (lobbyConfig.gameStartInfo === undefined) {
    throw new Error("missing gameStartInfo");
  }
  const config = await getConfig(
    lobbyConfig.gameStartInfo.config,
    userSettings,
    lobbyConfig.gameRecord !== undefined,
  );
  let gameMap: TerrainMapData | null = null;

  if (terrainLoad) {
    const cachedMap = getCachedMap(
      lobbyConfig.gameStartInfo.config.gameMap,
      lobbyConfig.gameStartInfo.config.gameMapSize,
    );
    // Checking if the preloaded map is already loaded, if yes, then trigger one analytic event,
    // if not trigger another analytic event
    if (cachedMap) {
      flashist_logEventAnalytics(
        flashistConstants.analyticEvents.MATCH_PRELOAD_HIT_LOADED,
        preloadStartTime !== null
          ? Math.floor((Date.now() - preloadStartTime) / 1000)
          : undefined,
      );
    } else {
      flashist_logEventAnalytics(
        flashistConstants.analyticEvents.MATCH_PRELOAD_HIT_NOT_LOADED,
        preloadStartTime !== null
          ? Math.floor((Date.now() - preloadStartTime) / 1000)
          : undefined,
      );
    }
    gameMap = await terrainLoad;
  } else {
    flashist_logEventAnalytics(
      flashistConstants.analyticEvents.MATCH_PRELOAD_MISS,
    );
    gameMap = await loadTerrainMap(
      lobbyConfig.gameStartInfo.config.gameMap,
      lobbyConfig.gameStartInfo.config.gameMapSize,
      mapLoader,
    );
  }
  // Task 0035: hand the worker the map bytes this page just loaded, so it does
  // not download the map a second time. Same key, so the same object the load
  // above cached before it resolved.
  const mapSource = getCachedMap(
    lobbyConfig.gameStartInfo.config.gameMap,
    lobbyConfig.gameStartInfo.config.gameMapSize,
  );
  if (mapSource === undefined) {
    console.warn(
      "createClientGame: no cached map source after the map load; the worker will download the map itself",
    );
  }
  // Task 0035: left while the config or the map was loading — never start a
  // worker.
  if (signal.aborted) {
    console.log("createClientGame: join left before the worker start");
    return;
  }
  let worker: WorkerClient | undefined;
  const workerStartTime = Date.now();
  // Task 0035: leaving while the worker is starting stops it at once. Removed
  // once the start settles, so after a successful start joinLobby's
  // `left → r.stop()` alone owns teardown (task 0231).
  const stopStartingWorker = () => worker?.cleanup();
  signal.addEventListener("abort", stopStartingWorker, { once: true });
  try {
    worker = new WorkerClient(
      lobbyConfig.gameStartInfo,
      lobbyConfig.clientID,
      mapSource,
    );
    await worker.initialize();
  } catch (err) {
    // Task 0348 — stop the left-over worker. Deliberately NO
    // clearReconnectSession here: a worker start failure must keep the Rejoin
    // session (task 0347).
    worker?.cleanup();
    // Task 0035: the player already left, so this failure is theirs to never
    // see — no popup, no Worker:InitFailed*, no Uptrace line.
    if (signal.aborted) {
      console.log(
        "createClientGame: worker start ended after the join was left",
      );
      return;
    }
    const reason = err instanceof Error ? err.message : String(err);
    const cause = err instanceof WorkerInitTimeoutError ? "Timeout" : "Crash";
    flashist_logEventAnalytics(
      flashistConstants.analyticEvents.WORKER_INIT_FAILED,
    );
    flashist_logEventAnalytics(
      flashistConstants.analyticEvents.WORKER_INIT_FAILED_CAUSE_FIRST_PART +
        cause,
      Math.floor((Date.now() - workerStartTime) / 1000),
    );
    logOtelWarn(`Worker init failed (${cause}): ${reason}`);
    showErrorModal(
      reason,
      undefined,
      lobbyConfig.gameStartInfo.gameID,
      lobbyConfig.clientID,
      true,
      false,
      "error_modal.worker_init_failed",
    );
    return;
  } finally {
    signal.removeEventListener("abort", stopStartingWorker);
  }
  flashist_logEventAnalytics(
    flashistConstants.analyticEvents.WORKER_INIT_SUCCESS,
  );
  const gameView = new GameView(
    worker,
    config,
    gameMap,
    lobbyConfig.clientID,
    lobbyConfig.gameStartInfo.gameID,
    lobbyConfig.gameStartInfo.players,
  );

  const canvas = createCanvas();
  const gameRenderer = createRenderer(canvas, gameView, eventBus);

  console.log(
    `creating private game got difficulty: ${lobbyConfig.gameStartInfo.config.difficulty}`,
  );

  return new ClientGameRunner(
    lobbyConfig,
    eventBus,
    gameRenderer,
    new InputHandler(gameRenderer.uiState, canvas, eventBus),
    transport,
    worker,
    gameView,
    onGameEnd,
  );
}

export class ClientGameRunner {
  private myPlayer: PlayerView | null = null;
  private isActive = false;
  private hasReportedParticipation = false;
  // Task 0211. ⛔ Distinct from hasReportedParticipation above, which belongs to the
  // platform-leaderboard reporter and has nothing to do with XP. Merging them would
  // silently couple two unrelated features. Latched independently of each other: a
  // stalled-match survivor can later be eliminated, and neither report should
  // suppress the other. A duplicate is a no-op at the profile server's primary key,
  // so these latches are efficiency, not the double-credit guard.
  private hasReportedXpEliminationParticipation = false;
  private hasReportedXpStallParticipation = false;
  private hasProcessedWin = false;
  private hasReportedWinConditionCheck = false;
  private _autoSpawnSent = false;
  private _autoSpawnBlockedByCatchup = false;
  private _spawnMissedReported = false;
  private _autoZoomDone = false;
  private matchStartTimeMs: number | null = null;
  private hasReportedSpawnConfirmed = false;

  private turnsSeen = 0;
  private hasJoined = false;
  private lastMousePosition: { x: number; y: number } | null = null;

  private lastMessageTime: number = 0;
  private connectionCheckTimeout: ReturnType<typeof setTimeout> | null = null;
  private connectionCheckInterval: NodeJS.Timeout | null = null;
  // Task 0231. Latched independently of isActive so a runner that was built but
  // never started (the player left mid-construction) can still be torn down.
  private isStopped = false;

  // Task 0231. Bound once, so stop() can hand EventBus.off() the same
  // references start() registered — a fresh .bind(this) would remove nothing.
  private readonly boundInputEvent = this.inputEvent.bind(this);
  private readonly boundOnMouseMove = this.onMouseMove.bind(this);
  private readonly boundAutoUpgradeEvent = this.autoUpgradeEvent.bind(this);
  private readonly boundDoBoatAttackUnderCursor =
    this.doBoatAttackUnderCursor.bind(this);
  private readonly boundDoGroundAttackUnderCursor =
    this.doGroundAttackUnderCursor.bind(this);

  private catchingUp = false;
  private catchUpTarget = 0;
  private catchUpProcessed = 0;
  private catchUpOverlay: HTMLDivElement | null = null;
  private static readonly CATCHUP_THRESHOLD = 30; // turns (~30 s)
  // heartbeats per RAF frame during catch-up
  // Originally was 10x of normal speed of the game
  // private static readonly CATCHUP_BATCH_SIZE = 10;
  private static readonly CATCHUP_BATCH_SIZE = 20;

  constructor(
    private lobby: LobbyConfig,
    private eventBus: EventBus,
    private renderer: GameRenderer,
    private input: InputHandler,
    private transport: Transport,
    private worker: WorkerClient,
    private gameView: GameView,
    private onGameEnd: () => void,
  ) {
    this.lastMessageTime = Date.now();
  }

  private saveGame(update: WinUpdate) {
    if (this.myPlayer === null) {
      return;
    }
    const players: PlayerRecord[] = [
      {
        persistentID: getPersistentID(),
        username: this.lobby.playerName,
        clientID: this.lobby.clientID,
        stats: update.allPlayersStats[this.lobby.clientID],
        // Carried from the frozen start roster via the view (task 0068). Display
        // data only; the record just keeps the field it already saw on the wire.
        isCitizen: this.myPlayer.isCitizen(),
      },
    ];

    if (this.lobby.gameStartInfo === undefined) {
      throw new Error("missing gameStartInfo");
    }
    const record = createPartialGameRecord(
      this.lobby.gameStartInfo.gameID,
      this.lobby.gameStartInfo.config,
      players,
      // Not saving turns locally
      [],
      startTime(),
      Date.now(),
      update.winner,
    );
    endGame(record);
  }

  private reportPlacements(_winUpdate: WinUpdate) {
    const me = this.myPlayer ?? this.gameView.myPlayer();
    if (!me || me.type() !== PlayerType.Human) return;

    const humanPlayers = this.gameView
      .players()
      .filter((p) => p.type() === PlayerType.Human);
    if (humanPlayers.length === 0) return;

    const ranked = humanPlayers
      .slice()
      .sort((a, b) => b.numTilesOwned() - a.numTilesOwned());

    const myIndex = ranked.findIndex((p) => p === me);
    if (myIndex === -1 || myIndex > 2) return; // only 1st/2nd/3rd

    const awardTable = [
      FlashistGameSettings.leaderboardPoints.first,
      FlashistGameSettings.leaderboardPoints.second,
      FlashistGameSettings.leaderboardPoints.third,
    ];
    const points = awardTable[myIndex];
    const placement = +1;

    // Task 0208 Part B. The parameter keeps its `_winUpdate` name on purpose:
    // task 0209 owns this signature, and renaming it here would put a needless
    // conflict in its way.
    //
    // The winner-shape handling lives in the reporter module so it can be unit
    // tested — every shape `makeWinner()` emits, including the team tuple a
    // solo Team match produces. See humanWonPlacement().
    const humanWon = humanWonPlacement(
      _winUpdate.winner,
      this.lobby.clientID,
      me.team(),
    );
    const gameConfig = this.gameView.config().gameConfig();

    reportPlacement({
      gameId: this.lobby.gameID,
      player: me,
      placement,
      points,
      gameType: gameConfig.gameType,
      isTutorial: gameConfig.isTutorial === true,
      humanWon,
    });
  }

  public start() {
    // Task 0231. A torn-down runner stays torn down: re-arming its timers,
    // listeners and transport after stop() would leak all of them.
    if (this.isStopped) return;
    SoundManager.playBackgroundMusic();
    console.log("starting client game");

    this.isActive = true;
    this.lastMessageTime = Date.now();
    this.connectionCheckTimeout = setTimeout(() => {
      this.connectionCheckTimeout = null;
      // Task 0231. A crash before this fires already ran stop(); arming the
      // interval then would reconnect a torn-down game (0232 §4.5).
      if (!this.isActive) return;
      this.connectionCheckInterval = setInterval(
        () => this.onConnectionCheck(),
        1000,
      );
    }, 20000);

    this.eventBus.on(MouseUpEvent, this.boundInputEvent);
    this.eventBus.on(MouseMoveEvent, this.boundOnMouseMove);
    this.eventBus.on(AutoUpgradeEvent, this.boundAutoUpgradeEvent);
    this.eventBus.on(DoBoatAttackEvent, this.boundDoBoatAttackUnderCursor);
    this.eventBus.on(DoGroundAttackEvent, this.boundDoGroundAttackUnderCursor);

    this.renderer.initialize();
    this.input.initialize();
    this.worker.start((gu: GameUpdateViewData | ErrorUpdate) => {
      if (this.lobby.gameStartInfo === undefined) {
        throw new Error("missing gameStartInfo");
      }
      if ("errMsg" in gu) {
        showErrorModal(
          gu.errMsg,
          gu.stack ?? "missing",
          this.lobby.gameStartInfo.gameID,
          this.lobby.clientID,
        );
        console.error(gu.stack);
        this.stop();
        return;
      }
      this.transport.turnComplete();
      gu.updates[GameUpdateType.Hash].forEach((hu: HashUpdate) => {
        this.eventBus.emit(new SendHashEvent(hu.tick, hu.hash));
      });
      this.gameView.update(gu);
      this.tryAutoSpawn();
      this.tryLogSpawnConfirmed();
      if (
        !this._spawnMissedReported &&
        !this.gameView.inSpawnPhase() &&
        this.gameView.myPlayer() === null
      ) {
        this._spawnMissedReported = true;
        flashist_logEventAnalytics(
          this._autoSpawnSent
            ? flashistConstants.analyticEvents.MATCH_SPAWN_MISSED_TIMING_RACE
            : this._autoSpawnBlockedByCatchup
              ? flashistConstants.analyticEvents
                  .MATCH_SPAWN_MISSED_CATCHUP_TOO_LONG
              : flashistConstants.analyticEvents.MATCH_SPAWN_MISSED_NO_ATTEMPT,
        );
      }
      this.tryAutoZoom();

      this.myPlayer ??= this.gameView.myPlayer();
      if (
        !this.hasReportedParticipation &&
        this.myPlayer !== null &&
        this.lobby.gameRecord === undefined
      ) {
        this.hasReportedParticipation = true;
        const participationGameConfig = this.gameView.config().gameConfig();
        reportParticipation({
          gameId: this.lobby.gameID,
          player: this.myPlayer,
          // Task 0208 Part B. Read straight off the config rather than
          // re-derived: a fourth game-type predicate would be a fourth thing
          // to keep in sync.
          gameType: participationGameConfig.gameType,
          isTutorial: participationGameConfig.isTutorial === true,
        });
      }

      // Task 0211. The XP participation self-report, at the moment THIS player's
      // match is over. Reporting is not a UI concern, so it lives here and not in
      // WinModal (which carries the same elimination predicate for its own reasons —
      // see isEliminated()). Suppressed for replays; deliberately NOT suppressed on
      // reconnect, because a duplicate is absorbed by the profile server's primary
      // key whereas suppressing could lose a real credit. Transport also refuses to
      // send in local (Singleplayer / replay) mode.
      if (
        !this.hasReportedXpEliminationParticipation &&
        this.lobby.gameRecord === undefined &&
        isEliminated(this.gameView, this.myPlayer)
      ) {
        this.hasReportedXpEliminationParticipation = true;
        this.transport.sendParticipation({
          hasSpawned: true,
          isAliveNow: false,
          killedAt: this.gameView.ticks(),
        });
      }

      // Task 0208. The execution already latches this to one update per game;
      // this second, independent latch is belt and braces, and also carries the
      // replay / reconnect suppression the simulation cannot know about.
      const winConditionChecks = gu.updates[GameUpdateType.WinConditionCheck];
      if (winConditionChecks.length > 0) {
        const winConditionState = {
          isReplay: this.lobby.gameRecord !== undefined,
          isReconnect: this.lobby.isReconnect === true,
          hasReported: this.hasReportedWinConditionCheck,
        };
        if (shouldLogWinConditionCheck(winConditionState)) {
          this.hasReportedWinConditionCheck = true;
          logWinConditionCheckAnalytics(
            winConditionChecks[0],
            winConditionState,
          );
        }

        // Task 0211. The survivor's moment. `winnerDeclarable === false` means the
        // simulation met the win condition and the clientless-leader guard turned
        // the leader away, so this match will never reach a normal end and there is
        // no later moment to credit at. Credit the local player now, if they are
        // still in it. ⛔ Kept out of the analytics `if` above on purpose: that one
        // suppresses reconnects, and this one must not.
        if (
          !this.hasReportedXpStallParticipation &&
          winConditionChecks[0].winnerDeclarable === false &&
          this.lobby.gameRecord === undefined &&
          this.myPlayer !== null &&
          this.myPlayer.hasSpawned() &&
          this.myPlayer.isAlive()
        ) {
          this.hasReportedXpStallParticipation = true;
          this.transport.sendParticipation({
            hasSpawned: true,
            isAliveNow: true,
          });
        }
      }

      const gameEnded = gu.updates[GameUpdateType.Win].length > 0;
      if (this.catchingUp) {
        this.catchUpProcessed++;
        this.updateCatchUpOverlay();
        if (this.catchUpProcessed >= this.catchUpTarget || gameEnded) {
          this.catchingUp = false;
          this.renderer.tick();
          this.renderer.redraw();
          this.hideCatchUpOverlay();
        }
      } else {
        this.renderer.tick();
      }

      if (gameEnded) {
        const winUpdate = gu.updates[GameUpdateType.Win][0];
        this.saveGame(winUpdate);
        if (!this.hasProcessedWin && this.lobby.gameRecord === undefined) {
          this.hasProcessedWin = true;
          this.reportPlacements(winUpdate);
        }
      }
    });
    const worker = this.worker;
    const keepWorkerAlive = () => {
      if (this.isActive) {
        const batch = this.catchingUp ? ClientGameRunner.CATCHUP_BATCH_SIZE : 1;
        for (let i = 0; i < batch; i++) {
          worker.sendHeartbeat();
        }
        requestAnimationFrame(keepWorkerAlive);
      }
    };
    requestAnimationFrame(keepWorkerAlive);

    const onconnect = () => {
      console.log("Connected to game server!");
      this.transport.joinGame(this.turnsSeen);
    };
    const onmessage = (message: ServerMessage) => {
      this.lastMessageTime = Date.now();
      if (message.type === "start") {
        //
        const didLogMatchStartAnalytics = logMatchStartAnalytics(
          message.gameStartInfo,
          {
            hasJoined: this.hasJoined,
            isReconnect: this.lobby.isReconnect === true,
            isReplay: this.lobby.gameRecord !== undefined,
          },
          this.lobby.clientID,
        );
        if (didLogMatchStartAnalytics) {
          this.matchStartTimeMs = Date.now();
          setActiveMatchStartTime(this.matchStartTimeMs);
        }

        this.hasJoined = true;
        // Re-save on (re)connect; the first save is in joinLobby (task 0347).
        if (!this.transport.isLocal) {
          saveReconnectSession(this.lobby.gameID, this.lobby.clientID);
        }
        console.log("starting game!");
        let turnsQueued = 0;
        for (const turn of message.turns) {
          if (turn.turnNumber < this.turnsSeen) {
            continue;
          }
          while (turn.turnNumber - 1 > this.turnsSeen) {
            this.worker.sendTurn({
              turnNumber: this.turnsSeen,
              intents: [],
            });
            this.turnsSeen++;
            turnsQueued++;
          }
          this.worker.sendTurn(turn);
          this.turnsSeen++;
          turnsQueued++;
        }
        if (turnsQueued > ClientGameRunner.CATCHUP_THRESHOLD) {
          this.catchingUp = true;
          this.catchUpTarget = turnsQueued;
          this.catchUpProcessed = 0;
          this.showCatchUpOverlay();
        }
      }
      if (message.type === "desync") {
        if (this.lobby.gameStartInfo === undefined) {
          throw new Error("missing gameStartInfo");
        }
        showErrorModal(
          `desync from server: ${JSON.stringify(message)}`,
          "",
          this.lobby.gameStartInfo.gameID,
          this.lobby.clientID,
          true,
          false,
          "error_modal.desync_notice",
        );
      }
      if (message.type === "error") {
        showErrorModal(
          message.error,
          message.message,
          this.lobby.gameID,
          this.lobby.clientID,
          true,
          false,
          "error_modal.connection_error",
        );
        // Task 0233. The server closes the socket right after an `error`: a
        // kick (1000) also refuses a rejoin; a message-schema failure (1002 —
        // a client bug or version skew, which HEAD auto-rejoined) is treated
        // as terminal by choice (review.md R1). Tear down like the crash
        // branch. stop() is latched; a second error is a no-op.
        this.stop();
      }
      if (message.type === "turn") {
        if (!this.hasJoined) {
          this.transport.joinGame(0);
          return;
        }
        if (this.turnsSeen !== message.turn.turnNumber) {
          console.error(
            `got wrong turn have turns ${this.turnsSeen}, received turn ${message.turn.turnNumber}`,
          );
        } else {
          this.worker.sendTurn(message.turn);
          this.turnsSeen++;
        }
      }
    };
    this.transport.connect(onconnect, onmessage);
  }

  private showCatchUpOverlay(): void {
    const overlay = document.createElement("div");
    overlay.id = "catch-up-overlay";
    Object.assign(overlay.style, {
      position: "fixed",
      inset: "0",
      backgroundColor: "rgba(0,0,0,0.75)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      zIndex: "9998",
      color: "white",
      fontFamily: "sans-serif",
      gap: "16px",
    });

    const title = document.createElement("div");
    title.textContent = translateText("reconnect.catching_up");
    title.style.fontSize = "20px";

    const barOuter = document.createElement("div");
    Object.assign(barOuter.style, {
      width: "220px",
      height: "5px",
      backgroundColor: "rgba(255,255,255,0.2)",
      borderRadius: "3px",
    });
    const barFill = document.createElement("div");
    barFill.id = "catch-up-bar-fill";
    Object.assign(barFill.style, {
      height: "100%",
      width: "0%",
      backgroundColor: "rgba(37,99,235,0.9)",
      borderRadius: "3px",
      transition: "width 0.1s",
    });
    barOuter.appendChild(barFill);

    overlay.appendChild(title);
    overlay.appendChild(barOuter);
    this.catchUpOverlay = overlay;
    document.body.appendChild(overlay);
  }

  private updateCatchUpOverlay(): void {
    const fill =
      this.catchUpOverlay?.querySelector<HTMLElement>("#catch-up-bar-fill");
    if (fill) {
      const pct = Math.round(
        (this.catchUpProcessed / this.catchUpTarget) * 100,
      );
      fill.style.width = `${pct}%`;
    }
  }

  private hideCatchUpOverlay(): void {
    this.catchUpOverlay?.remove();
    this.catchUpOverlay = null;
  }

  public stop() {
    // Task 0231. Idempotent full teardown; every exit route ends here
    // (Main.gameStop, the crash branch). Behind the latch, so a stale second
    // call cannot silence the next game's music.
    if (this.isStopped) return;
    this.isStopped = true;
    // Only a started runner played music: a runner torn down before start()
    // (the player left mid-construction) must not silence a later game's track.
    if (this.isActive) {
      SoundManager.stopBackgroundMusic();
    }
    this.hideCatchUpOverlay();
    this.catchingUp = false;
    this.isActive = false;
    if (this.connectionCheckTimeout !== null) {
      clearTimeout(this.connectionCheckTimeout);
      this.connectionCheckTimeout = null;
    }
    if (this.connectionCheckInterval) {
      clearInterval(this.connectionCheckInterval);
      this.connectionCheckInterval = null;
    }
    this.eventBus.off(MouseUpEvent, this.boundInputEvent);
    this.eventBus.off(MouseMoveEvent, this.boundOnMouseMove);
    this.eventBus.off(AutoUpgradeEvent, this.boundAutoUpgradeEvent);
    this.eventBus.off(DoBoatAttackEvent, this.boundDoBoatAttackUnderCursor);
    this.eventBus.off(DoGroundAttackEvent, this.boundDoGroundAttackUnderCursor);
    this.worker.cleanup();
    this.transport.leaveGame();
    // Last, and behind the latch above, so it fires exactly once and only
    // after the runner has torn down its own things.
    this.onGameEnd();
  }

  private tryAutoZoom(): void {
    if (this._autoZoomDone) return;
    if (this.catchingUp) return;
    const player = this.gameView.myPlayer();
    if (player?.hasSpawned() && player.nameLocation()) {
      this.eventBus.emit(new GoToPlayerEvent(player, true));
      this._autoZoomDone = true;
    }
  }

  private tryLogSpawnConfirmed(): void {
    const player = this.gameView.myPlayer();
    const matchStartTimeMs = this.matchStartTimeMs;
    if (
      !shouldLogMatchSpawnedConfirmedAnalytics({
        matchStartTimeMs,
        hasReportedSpawnConfirmed: this.hasReportedSpawnConfirmed,
        hasSpawned: player?.hasSpawned() ?? false,
        tilesOwned: player?.numTilesOwned() ?? 0,
      }) ||
      matchStartTimeMs === null
    ) {
      return;
    }

    this.hasReportedSpawnConfirmed = true;
    logMatchSpawnedConfirmedAnalytics(matchStartTimeMs);
    const pattern = player?.cosmetics?.pattern;
    if (
      pattern &&
      this.gameView.config().userSettings().territoryPatterns() &&
      !this.lobby.gameRecord &&
      !this.lobby.isReconnect
    ) {
      const productId = paidPatternProduct(pattern.name);
      if (productId !== null) {
        const analytics = getProductClientConfig(productId).patternAnalytics;
        if (analytics) flashist_logEventAnalytics(analytics.applied);
      }
    }
  }

  private tryAutoSpawn(): void {
    if (this._autoSpawnSent) return;
    if (this.gameView.myPlayer()?.hasSpawned()) return;
    // Hold spawn until catch-up is complete so the intent reaches the server
    // while the spawn phase is still active. This method is called on every
    // tick (unconditionally, not gated on inSpawnPhase), so it will naturally
    // retry on the next tick after catch-up ends.
    // catchingUp is set when queued turns exceed CATCHUP_THRESHOLD on initial
    // batch receive, and cleared when the batch is fully processed.
    if (this.catchingUp) {
      // One-way latch: stays true after catch-up ends so the missed-spawn
      // reporter can distinguish "catch-up outlasted spawn phase" (Problem 2)
      // from "never attempted at all".
      this._autoSpawnBlockedByCatchup = true;
      return;
    }
    if (!this.gameView.inSpawnPhase()) return;
    if (this.gameView.ticks() === 0) return;

    const random = new PseudoRandom(simpleHash(this.lobby.clientID));
    for (let i = 0; i < 1000; i++) {
      const x = random.nextInt(0, this.gameView.width());
      const y = random.nextInt(0, this.gameView.height());
      const tile = this.gameView.ref(x, y);
      if (this.gameView.isLand(tile) && !this.gameView.hasOwner(tile)) {
        // Only emit OTEL breadcrumb for deferred spawns (catch-up retries) to
        // avoid per-player log volume on every normal auto-spawn.
        if (this._autoSpawnBlockedByCatchup) {
          logOtelWarn(
            `tryAutoSpawn: tile (${x}, ${y}) deferred from catch-up, retrying for player ${this.lobby.clientID}`,
          );
        }
        this.eventBus.emit(new SendSpawnIntentEvent(tile));
        this._autoSpawnSent = true;
        flashist_logEventAnalytics(
          flashistConstants.analyticEvents.MATCH_SPAWN_AUTO,
        );
        if (this._autoSpawnBlockedByCatchup) {
          flashist_logEventAnalytics(
            flashistConstants.analyticEvents.MATCH_SPAWN_RETRY_AFTER_CATCHUP,
          );
        }
        return;
      }
    }
  }

  private inputEvent(event: MouseUpEvent) {
    if (!this.isActive || this.renderer.uiState.ghostStructure !== null) {
      return;
    }
    const cell = this.renderer.transformHandler.screenToWorldCoordinates(
      event.x,
      event.y,
    );
    if (!this.gameView.isValidCoord(cell.x, cell.y)) {
      return;
    }
    console.log(`clicked cell ${cell}`);
    const tile = this.gameView.ref(cell.x, cell.y);
    if (
      this.gameView.isLand(tile) &&
      !this.gameView.hasOwner(tile) &&
      this.gameView.inSpawnPhase()
    ) {
      flashist_logEventAnalytics(
        flashistConstants.analyticEvents.MATCH_SPAWN_CHOSEN,
      );
      this.eventBus.emit(new SendSpawnIntentEvent(tile));
      return;
    }
    if (this.gameView.inSpawnPhase()) {
      return;
    }
    if (this.myPlayer === null) {
      const myPlayer = this.gameView.playerByClientID(this.lobby.clientID);
      if (myPlayer === null) return;
      this.myPlayer = myPlayer;
    }
    this.myPlayer.actions(tile).then((actions) => {
      if (this.myPlayer === null) return;
      if (actions.canAttack) {
        const ownerId = this.gameView.owner(tile)?.id();
        if (ownerId === undefined) return;
        this.eventBus.emit(
          new SendAttackIntentEvent(
            ownerId,
            this.myPlayer.troops() * this.renderer.uiState.attackRatio,
          ),
        );
      } else if (this.canAutoBoat(actions, tile)) {
        this.sendBoatAttackIntent(tile);
      }
    });
  }

  private autoUpgradeEvent(event: AutoUpgradeEvent) {
    if (!this.isActive) {
      return;
    }

    const cell = this.renderer.transformHandler.screenToWorldCoordinates(
      event.x,
      event.y,
    );
    if (!this.gameView.isValidCoord(cell.x, cell.y)) {
      return;
    }

    const tile = this.gameView.ref(cell.x, cell.y);

    if (this.myPlayer === null) {
      const myPlayer = this.gameView.playerByClientID(this.lobby.clientID);
      if (myPlayer === null) return;
      this.myPlayer = myPlayer;
    }

    if (this.gameView.inSpawnPhase()) {
      return;
    }

    this.findAndUpgradeNearestBuilding(tile);
  }

  private findAndUpgradeNearestBuilding(clickedTile: TileRef) {
    this.myPlayer!.actions(clickedTile).then((actions) => {
      const upgradeUnits: {
        unitId: number;
        unitType: UnitType;
        distance: number;
      }[] = [];

      for (const bu of actions.buildableUnits) {
        if (bu.canUpgrade !== false) {
          const existingUnit = this.gameView
            .units()
            .find((unit) => unit.id() === bu.canUpgrade);
          if (existingUnit) {
            const distance = this.gameView.manhattanDist(
              clickedTile,
              existingUnit.tile(),
            );

            upgradeUnits.push({
              unitId: bu.canUpgrade,
              unitType: bu.type,
              distance: distance,
            });
          }
        }
      }

      if (upgradeUnits.length > 0) {
        upgradeUnits.sort((a, b) => a.distance - b.distance);
        const bestUpgrade = upgradeUnits[0];

        this.eventBus.emit(
          new SendUpgradeStructureIntentEvent(
            bestUpgrade.unitId,
            bestUpgrade.unitType,
          ),
        );
      }
    });
  }

  private doBoatAttackUnderCursor(): void {
    const tile = this.getTileUnderCursor();
    if (tile === null) {
      return;
    }

    if (this.myPlayer === null) {
      const myPlayer = this.gameView.playerByClientID(this.lobby.clientID);
      if (myPlayer === null) return;
      this.myPlayer = myPlayer;
    }

    this.myPlayer.actions(tile).then((actions) => {
      if (this.canBoatAttack(actions) !== false) {
        this.sendBoatAttackIntent(tile);
      }
    });
  }

  private doGroundAttackUnderCursor(): void {
    const tile = this.getTileUnderCursor();
    if (tile === null) {
      return;
    }

    if (this.myPlayer === null) {
      const myPlayer = this.gameView.playerByClientID(this.lobby.clientID);
      if (myPlayer === null) return;
      this.myPlayer = myPlayer;
    }

    this.myPlayer.actions(tile).then((actions) => {
      if (this.myPlayer === null) return;
      if (actions.canAttack) {
        const ownerId = this.gameView.owner(tile)?.id();
        if (ownerId === undefined) return;
        this.eventBus.emit(
          new SendAttackIntentEvent(
            ownerId,
            this.myPlayer.troops() * this.renderer.uiState.attackRatio,
          ),
        );
      }
    });
  }

  private getTileUnderCursor(): TileRef | null {
    if (!this.isActive || !this.lastMousePosition) {
      return null;
    }
    if (this.gameView.inSpawnPhase()) {
      return null;
    }
    const cell = this.renderer.transformHandler.screenToWorldCoordinates(
      this.lastMousePosition.x,
      this.lastMousePosition.y,
    );
    if (!this.gameView.isValidCoord(cell.x, cell.y)) {
      return null;
    }
    return this.gameView.ref(cell.x, cell.y);
  }

  private canBoatAttack(actions: PlayerActions): false | TileRef {
    const bu = actions.buildableUnits.find(
      (bu) => bu.type === UnitType.TransportShip,
    );
    if (bu === undefined) {
      console.warn(`no transport ship buildable units`);
      return false;
    }
    return bu.canBuild;
  }

  private sendBoatAttackIntent(tile: TileRef) {
    if (!this.myPlayer) return;

    this.myPlayer.bestTransportShipSpawn(tile).then((spawn: number | false) => {
      if (this.myPlayer === null) throw new Error("not initialized");
      const ownerId = this.gameView.owner(tile)?.id();
      if (ownerId === undefined) return;
      this.eventBus.emit(
        new SendBoatAttackIntentEvent(
          ownerId,
          tile,
          this.myPlayer.troops() * this.renderer.uiState.attackRatio,
          spawn === false ? null : spawn,
        ),
      );
    });
  }

  private canAutoBoat(actions: PlayerActions, tile: TileRef): boolean {
    if (!this.gameView.isLand(tile)) return false;

    const canBuild = this.canBoatAttack(actions);
    if (canBuild === false) return false;

    // TODO: Global enable flag
    // TODO: Global limit autoboat to nearby shore flag
    // if (!enableAutoBoat) return false;
    // if (!limitAutoBoatNear) return true;
    const distanceSquared = this.gameView.euclideanDistSquared(tile, canBuild);
    const limit = 100;
    const limitSquared = limit * limit;
    return distanceSquared < limitSquared;
  }

  private onMouseMove(event: MouseMoveEvent) {
    this.lastMousePosition = { x: event.x, y: event.y };
  }

  private onConnectionCheck() {
    if (!this.isActive || this.transport.isLocal) {
      return;
    }
    const now = Date.now();
    const timeSinceLastMessage = now - this.lastMessageTime;
    if (timeSinceLastMessage > 5000) {
      console.log(
        `No message from server for ${timeSinceLastMessage} ms, reconnecting`,
      );
      this.lastMessageTime = now;
      this.transport.reconnect();
    }
  }
}

// Exported for tests (task 0413).
export function showErrorModal(
  error: string,
  message: string | undefined,
  gameID: GameID,
  clientID: ClientID,
  closable = false,
  showDiscord = true,
  heading = "error_modal.crashed",
) {
  if (document.querySelector("#error-modal")) {
    return;
  }

  const modal = document.createElement("div");
  modal.id = "error-modal";

  const content = [
    showDiscord ? translateText("error_modal.paste_discord") : null,
    translateText(heading),
    `game id: ${gameID}`,
    `client id: ${clientID}`,
    `Error: ${error}`,
    message ? `Message: ${message}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  // Create elements
  const pre = document.createElement("pre");
  pre.textContent = content;

  const button = document.createElement("button");
  button.textContent = translateText("error_modal.copy_clipboard");
  button.className = "copy-btn";
  // Task 0413: through the facade (Yandex SDK first, browser clipboard as the
  // fallback), called first in the click with nothing awaited before it — the
  // SDK copy fails once the click's focus is gone.
  button.addEventListener("click", async () => {
    let copied = false;
    try {
      copied = await FlashistFacade.instance.copyText(content);
    } catch {
      // copyText never throws; kept so the click can never leave an unhandled
      // rejection.
      copied = false;
    }
    button.textContent = translateText(
      copied ? "error_modal.copied" : "error_modal.failed_copy",
    );
  });

  // Add to modal
  modal.appendChild(pre);
  modal.appendChild(button);
  if (closable) {
    const closeButton = document.createElement("button");
    closeButton.textContent = "X";
    closeButton.className = "close-btn";
    closeButton.addEventListener("click", () => {
      modal.remove();
    });
    modal.appendChild(closeButton);
  }

  document.body.appendChild(modal);
}
