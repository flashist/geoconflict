import { Logger } from "winston";
import { ServerConfig } from "../core/configuration/Config";
import {
  Difficulty,
  GameMapSize,
  GameMapType,
  GameMode,
  GameType,
} from "../core/game/Game";
import { GameConfig, GameID } from "../core/Schemas";
import { Client } from "./Client";
import {
  GamePhase,
  GameServer,
  MATCH_IDENTITY_STATES,
  MatchIdentityState,
  emptyMatchIdentityCounts,
} from "./GameServer";
import { formatError } from "./Logger";
import { ProfileApiClient } from "./ProfileApiClient";
import { PrivilegeChecker } from "./Privilege";

export class GameManager {
  private games: Map<GameID, GameServer> = new Map();
  private _totalBytesSent: number = 0;
  private _totalBytesReceived: number = 0;
  // Task 0332 (ADR-124). Start-time identity counts of the games already removed.
  private _matchIdentityTotals: Record<MatchIdentityState, number> =
    emptyMatchIdentityCounts();

  constructor(
    private config: ServerConfig,
    private log: Logger,
    private profileApiClient: ProfileApiClient,
    private getPrivilegeChecker?: () => PrivilegeChecker,
  ) {
    setInterval(() => this.tick(), 1000);
  }

  public game(id: GameID): GameServer | null {
    return this.games.get(id) ?? null;
  }

  addClient(client: Client, gameID: GameID, lastTurn: number): boolean {
    const game = this.games.get(gameID);
    if (game) {
      game.addClient(client, lastTurn);
      return true;
    }
    return false;
  }

  createGame(
    id: GameID,
    gameConfig: GameConfig | undefined,
    creatorClientID?: string,
  ) {
    const game = new GameServer(
      id,
      this.log,
      Date.now(),
      this.config,
      {
        donateGold: false,
        donateTroops: false,
        gameMap: GameMapType.World,
        gameType: GameType.Private,
        gameMapSize: GameMapSize.Normal,
        difficulty: Difficulty.Medium,
        disableNPCs: false,
        infiniteGold: false,
        startGold: 0,
        infiniteTroops: false,
        maxTimerValue: undefined,
        instantBuild: false,
        gameMode: GameMode.FFA,
        bots: 400,
        disabledUnits: [],
        ...gameConfig,
      },
      this.profileApiClient,
      creatorClientID,
      this.getPrivilegeChecker,
    );
    this.games.set(id, game);
    return game;
  }

  // Task 0389: create_game refuses an id already in use instead of silently
  // replacing that lobby. Synchronous, so nothing can slip in between the
  // check and the create: the caller must not await between this and using
  // the result.
  createGameIfAbsent(
    id: GameID,
    gameConfig: GameConfig | undefined,
    creatorClientID?: string,
  ): GameServer | null {
    if (this.games.has(id)) {
      return null;
    }
    return this.createGame(id, gameConfig, creatorClientID);
  }

  activeGames(): number {
    return this.games.size;
  }

  activeClients(): number {
    let totalClients = 0;
    this.games.forEach((game: GameServer) => {
      totalClients += game.activeClients.length;
    });
    return totalClients;
  }

  activeMatches(): number {
    let count = 0;
    this.games.forEach((game: GameServer) => {
      if (game.hasStarted()) count++;
    });
    return count;
  }

  totalBytesSent(): number {
    let total = this._totalBytesSent;
    this.games.forEach((game: GameServer) => {
      total += game.bytesSent;
    });
    return total;
  }

  totalBytesReceived(): number {
    let total = this._totalBytesReceived;
    this.games.forEach((game: GameServer) => {
      total += game.bytesReceived;
    });
    return total;
  }

  /**
   * Task 0332 (ADR-124). Roster players by identity state at match start, summed
   * over every match this worker has started (cumulative — the
   * `geoconflict.server.match.identity` counter). Removed games' counts are kept in
   * `_matchIdentityTotals`; live games add their own.
   */
  matchIdentityTotals(): Record<MatchIdentityState, number> {
    const totals = { ...this._matchIdentityTotals };
    this.games.forEach((game: GameServer) => {
      for (const state of MATCH_IDENTITY_STATES) {
        totals[state] += game.matchIdentityCounts[state];
      }
    });
    return totals;
  }

  tick() {
    const active = new Map<GameID, GameServer>();
    for (const [id, game] of this.games) {
      const phase = game.phase();
      if (phase === GamePhase.Active) {
        if (!game.hasStarted()) {
          // Prestart tells clients to start loading the game.
          game.prestart();
          // Start game on delay to allow time for clients to connect.
          setTimeout(() => {
            try {
              game.start();
            } catch (error) {
              this.log.error(`error starting game ${id}: ${formatError(error)}`);
            }
          }, 2000);
        }
      }

      if (phase === GamePhase.Finished) {
        // Accumulate before removing from this.games so totalBytesSent/Received
        // never double-counts — Node.js single-threaded event loop guarantees
        // tick() runs to completion before any OTEL callback can observe totals.
        this._totalBytesSent += game.bytesSent;
        this._totalBytesReceived += game.bytesReceived;
        // Task 0332: same reason — accumulated before the game leaves this.games.
        for (const state of MATCH_IDENTITY_STATES) {
          this._matchIdentityTotals[state] += game.matchIdentityCounts[state];
        }
        try {
          game.end();
        } catch (error) {
          this.log.error(`error ending game ${id}: ${formatError(error)}`);
        }
      } else {
        active.set(id, game);
      }
    }
    this.games = active;
  }
}
