import compression from "compression";
import express, { NextFunction, Request, Response } from "express";
import rateLimit from "express-rate-limit";
import http from "http";
import ipAnonymize from "ip-anonymize";
import path from "path";
import { fileURLToPath } from "url";
import { WebSocket, WebSocketServer } from "ws";
import { z } from "zod";
import { getServerConfigFromServer } from "../core/configuration/ConfigLoader";
import { GameType } from "../core/game/Game";
import { TokenPayload } from "../core/ApiSchemas";
import { PatternSelectionSchema } from "../core/PatternAccess";
import {
  ClientJoinMessage,
  ClientMessage,
  ClientMessageSchema,
  GameID,
  ID,
  PartialGameRecordSchema,
  PlayerCosmetics,
  PrivateLobbyCodeSchema,
  ServerErrorMessage,
} from "../core/Schemas";
import { generateID } from "../core/Util";
import { CreateGameInputSchema, GameInputSchema } from "../core/WorkerSchemas";
import { archive, finalizeGameRecord } from "./Archive";
import { Client } from "./Client";
import { GameManager } from "./GameManager";
import { getUserMe, verifyClientToken } from "./jwt";
import { errorName, formatError, logger } from "./Logger";

import { MapPlaylist } from "./MapPlaylist";
import { PrivilegeRefresher } from "./PrivilegeRefresher";
import { ProfileApiClient } from "./ProfileApiClient";
import { initWorkerMetrics } from "./WorkerMetrics";
import { initOtelTracing } from "./OtelTracing";
import { localCosmeticsJsonUrl } from "./ServerEndpoints";

const config = getServerConfigFromServer();

const workerId = parseInt(process.env.WORKER_ID ?? "0");
const log = logger.child({ comp: `w_${workerId}` });
const playlist = new MapPlaylist(false);

// 0194: a create whose requester has already gone away has no legitimate outcome — the
// master aborted it (Master.ts CREATE_GAME_TIMEOUT_MS, :615) and dropped the ID from
// publicLobbyIDs (:638), so it will never list the ID and nobody can join the game.
// Aborting the master's side does not retract bytes already buffered in a stopped
// worker's socket, so on SIGCONT the worker parses them and creates orphans (0192
// worklog run 4: 5 orphans of 6 drained creates).
//
// Measured on Node v24.13.0 / express 4.21.2, 90 buffered-then-aborted requests and 15
// live ones (0194 Step 0 probe, worklog): the departure is NOT visible synchronously at
// handler entry (0/90), nor at process.nextTick (0/90), nor after one setImmediate
// (0/90). It surfaces as res.destroyed / req.socket.destroyed flipping — true for 90/90
// by the 5 ms checkpoint — accompanied by a "close" event on res whose delivery ranged
// 0.15–10.81 ms (median 0.90 ms). The destroyed flags, not the event, are the decisive
// signal: the settle helper re-reads them when its timer expires, so a late "close"
// costs nothing. No live request was ever reported gone, at any checkpoint through
// 200 ms (0/15). `req.aborted` stays false throughout (the request completed out of the
// kernel buffer) and `req.destroyed` is true even for a healthy request (the readable
// side auto-destroys after the body is read) — neither is usable here.
export const REQUESTER_SETTLE_MS = 10;

// Task 0302. How long `start_game` waits for a private-lobby creator's profile
// resolve before refusing. The resolve's own retries can take ~30 s; the host is
// waiting on a button, so this caps it.
const PRIVATE_LOBBY_START_CITIZEN_WAIT_MS = 5000;

interface SocketState {
  destroyed: boolean;
}
interface RequestLike {
  socket: SocketState | null;
}
interface ResponseLike {
  destroyed: boolean;
  socket: SocketState | null;
  once(event: "close", listener: () => void): unknown;
  removeListener(event: "close", listener: () => void): unknown;
}

// Pure. True only once Node has marked the connection dead; a live peer — however slow —
// is never reported gone.
export function requesterGone(req: RequestLike, res: ResponseLike): boolean {
  return (
    res.destroyed ||
    res.socket === null ||
    res.socket.destroyed ||
    req.socket === null ||
    req.socket.destroyed
  );
}

// Resolves as soon as the departure surfaces (~0.9 ms median for a buffered, aborted
// request), or after settleMs for a live one. Never rejects; arms no timer when the
// answer is already known; removes its own listener on both exits.
export async function awaitRequesterSettled(
  req: RequestLike,
  res: ResponseLike,
  settleMs: number = REQUESTER_SETTLE_MS,
): Promise<boolean> {
  if (requesterGone(req, res)) return true;
  await new Promise<void>((resolve) => {
    const done = () => {
      clearTimeout(timer);
      res.removeListener("close", done);
      resolve();
    };
    const timer = setTimeout(done, settleMs);
    res.once("close", done);
  });
  return requesterGone(req, res);
}

// Worker setup
/**
 * Task 0332. The log line for a message that arrived before `join`. Names the
 * message TYPE only: it used to print the whole message, which can carry a Yandex
 * id and — since ADR-124 — a profile session token (a credential).
 */
export function preJoinRejectLogLine(msg: ClientMessage): string {
  return `Invalid message before join: ${msg.type}`;
}

/**
 * The server-side Client for a join that passed every check. Pulled out of the
 * socket handler (task 0332, review R3) so a test can prove the join's profile
 * session token reaches the Client — every game-side test sets it by hand.
 */
export function clientFromJoin(
  clientMsg: ClientJoinMessage,
  auth: {
    persistentId: string;
    claims: TokenPayload | null;
    roles: string[] | undefined;
    flares: string[] | undefined;
  },
  ip: string,
  ws: WebSocket,
  cosmetics: PlayerCosmetics,
): Client {
  const selection = PatternSelectionSchema.safeParse({
    patternName: clientMsg.cosmetics?.patternName,
    patternColorPaletteName: clientMsg.cosmetics?.patternColorPaletteName,
  });
  const client = new Client(
    clientMsg.clientID,
    auth.persistentId,
    auth.claims,
    auth.roles,
    auth.flares,
    ip,
    clientMsg.username,
    ws,
    cosmetics,
    // UNTRUSTED: stored as-is, never signature-verified. See Client.yandexPlayerId.
    clientMsg.yandexPlayerId ?? null,
    selection.success ? selection.data : undefined,
  );
  // Task 0332 (ADR-124). Written once, here; never read by Worker. ⛔ A
  // credential — see Client.profileSession.
  client.profileSession = clientMsg.profileSession ?? null;
  return client;
}

export async function startWorker() {
  log.info(`Worker starting...`);

  if (config.enableMatchmaking()) {
    log.info("Starting matchmaking");
    setTimeout(
      () => {
        pollLobby(gm);
      },
      1000 + Math.random() * 2000,
    );
  } else {
    log.info("Matchmaking disabled");
  }

  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);

  const app = express();
  const server = http.createServer(app);
  const wss = new WebSocketServer({ server });

  // Single shared profile-backend client for the worker (fail-soft; no-op when
  // PROFILE_API_URL / PROFILE_INTERNAL_TOKEN are unset).
  const profileApiClient = new ProfileApiClient(config, log);

  const privilegeRefresher = new PrivilegeRefresher(
    localCosmeticsJsonUrl(),
    log,
  );
  privilegeRefresher.start();

  const gm = new GameManager(config, log, profileApiClient, () =>
    privilegeRefresher.get(),
  );

  if (config.otelEnabled()) {
    initWorkerMetrics(gm);
    initOtelTracing();
  }

  // Middleware to handle /wX path prefix
  app.use((req, res, next) => {
    // Extract the original path without the worker prefix
    const originalPath = req.url;
    const match = originalPath.match(/^\/w(\d+)(.*)$/);

    if (match) {
      const pathWorkerId = parseInt(match[1]);
      const actualPath = match[2] || "/";

      // Verify this request is for the correct worker
      if (pathWorkerId !== workerId) {
        return res.status(404).json({
          error: "Worker mismatch",
          message: `This is worker ${workerId}, but you requested worker ${pathWorkerId}`,
        });
      }

      // Update the URL to remove the worker prefix
      req.url = actualPath;
    }

    next();
  });

  app.set("trust proxy", 3);
  app.use(compression());
  app.use(express.json());
  app.use(express.static(path.join(__dirname, "../../out")));
  app.use(
    rateLimit({
      windowMs: 1000, // 1 second
      max: 20, // 20 requests per IP per second
    }),
  );

  app.post("/api/create_game/:id", async (req, res) => {
    const id = req.params.id;
    const creatorClientID = (() => {
      if (typeof req.query.creatorClientID !== "string") return undefined;

      const trimmed = req.query.creatorClientID.trim();
      return ID.safeParse(trimmed).success ? trimmed : undefined;
    })();

    if (!id) {
      log.warn(`cannot create game, id not found`);
      return res.status(400).json({ error: "Game ID is required" });
    }
    // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
    const clientIP = req.ip || req.socket.remoteAddress || "unknown";
    const result = CreateGameInputSchema.safeParse(req.body);
    if (!result.success) {
      const error = z.prettifyError(result.error);
      return res.status(400).json({ error });
    }

    const gc = result.data;
    if (
      gc?.gameType === GameType.Public &&
      req.headers[config.adminHeader()] !== config.adminToken()
    ) {
      log.warn(
        `cannot create public game ${id}, ip ${ipAnonymize(clientIP)} incorrect admin token`,
      );
      return res.status(401).send("Unauthorized");
    }

    // Task 0389: a public create (admin token checked just above) keeps the
    // shared id format; anything else is a private lobby and must carry a
    // private-lobby code.
    const idSchema =
      gc?.gameType === GameType.Public ? ID : PrivateLobbyCodeSchema;
    if (!idSchema.safeParse(id).success) {
      log.warn(
        `cannot create game ${id}, ip ${ipAnonymize(clientIP)} invalid game id`,
      );
      return res.status(400).json({ error: "Invalid game ID" });
    }

    // Double-check this worker should host this game
    const expectedWorkerId = config.workerIndex(id);
    if (expectedWorkerId !== workerId) {
      log.warn(
        `This game ${id} should be on worker ${expectedWorkerId}, but this is worker ${workerId}`,
      );
      return res.status(400).json({ error: "Worker, game id mismatch" });
    }

    // 0194: give a departed requester the ~1 ms it needs to surface (Step 0 probe), then
    // skip a create nobody can ever join. Sits after the 400/401/worker-index checks, so
    // those responses are unchanged. Cannot fire for a live peer.
    if (await awaitRequesterSettled(req, res)) {
      log.warn(
        `cannot create game ${id}, requester went away before creation (worker ${workerId}, ip ${ipAnonymize(clientIP)}, settle ${REQUESTER_SETTLE_MS}ms)`,
        {
          gameID: id,
          workerIndex: workerId,
          // gc is GameConfig | undefined (CreateGameInputSchema maps an empty body to
          // undefined — the bodyless private-lobby create), so this matches the `gc?.`
          // idiom at the admin-token check above. Still a plain boolean, never null:
          // Uptrace drops null-valued attributes (0056 Step 3a).
          isPublic: gc?.gameType === GameType.Public,
          settleMs: REQUESTER_SETTLE_MS,
        },
      );
      return res.status(503).json({ error: "Requester gone" });
    }

    // Task 0389: refuse an id already in use rather than silently replacing
    // that lobby. No await between this check and the create.
    const game = gm.createGameIfAbsent(id, gc, creatorClientID);
    if (game === null) {
      log.warn(
        `cannot create game ${id}, ip ${ipAnonymize(clientIP)} id already in use`,
      );
      return res.status(409).json({ error: "game_id_taken" });
    }

    log.info(
      `Worker ${workerId}: IP ${ipAnonymize(clientIP)} creating ${game.isPublic() ? "Public" : "Private"}${gc?.gameMode ? ` ${gc.gameMode}` : ""} game with id ${id}${creatorClientID ? `, creator: ${creatorClientID}` : ""}`,
    );
    res.json(game.gameInfo());
  });

  // Add other endpoints from your original server
  app.post("/api/start_game/:id", async (req, res) => {
    log.info(`starting private lobby with id ${req.params.id}`);
    const game = gm.game(req.params.id);
    if (!game) {
      // Task 0302, review R3: answer, so the host modal shows its generic
      // "couldn't start" line instead of waiting on a request that never ends.
      return res.status(404).json({ error: "Game not found" });
    }
    if (game.isPublic()) {
      // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
      const clientIP = req.ip || req.socket.remoteAddress || "unknown";
      log.info(
        `cannot start public game ${game.id}, game is public, ip: ${ipAnonymize(clientIP)}`,
      );
      return;
    }
    // Task 0302: a private match starts only if its creator is a citizen.
    if (
      !(await game.creatorMayStartPrivateLobby(
        PRIVATE_LOBBY_START_CITIZEN_WAIT_MS,
      ))
    ) {
      log.info(
        `refused to start private lobby ${game.id}: creator not a citizen`,
      );
      return res.status(403).json({ error: "citizens_only" });
    }
    game.start();
    res.status(200).json({ success: true });
  });

  app.put("/api/game/:id", async (req, res) => {
    const result = GameInputSchema.safeParse(req.body);
    if (!result.success) {
      const error = z.prettifyError(result.error);
      return res.status(400).json({ error });
    }
    const config = result.data;
    // TODO: only update public game if from local host
    const lobbyID = req.params.id;
    if (config.gameType === GameType.Public) {
      log.info(`cannot update game ${lobbyID} to public`);
      return res.status(400).json({ error: "Cannot update public game" });
    }
    const game = gm.game(lobbyID);
    if (!game) {
      return res.status(400).json({ error: "Game not found" });
    }
    if (game.isPublic()) {
      // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
      const clientIP = req.ip || req.socket.remoteAddress || "unknown";
      log.warn(
        `cannot update public game ${game.id}, ip: ${ipAnonymize(clientIP)}`,
      );
      return res.status(400).json({ error: "Cannot update public game" });
    }
    if (game.hasStarted()) {
      log.warn(`cannot update game ${game.id} after it has started`);
      return res
        .status(400)
        .json({ error: "Cannot update game after it has started" });
    }
    game.updateGameConfig(config);
    res.status(200).json({ success: true });
  });

  app.get("/api/game/:id/exists", async (req, res) => {
    const lobbyId = req.params.id;
    res.json({
      exists: gm.game(lobbyId) !== null,
    });
  });

  app.get("/api/game/:id/active", (req, res) => {
    const game = gm.game(req.params.id);
    res.json({ active: game !== null && game.isActive() });
  });

  app.get("/api/game/:id", async (req, res) => {
    const game = gm.game(req.params.id);
    if (game === null) {
      log.info(`lobby ${req.params.id} not found`);
      return res.status(404).json({ error: "Game not found" });
    }
    res.json(game.gameInfo());
  });

  app.post("/api/archive_singleplayer_game", async (req, res) => {
    try {
      const record = req.body;

      const result = PartialGameRecordSchema.safeParse(record);
      if (!result.success) {
        const error = z.prettifyError(result.error);
        log.info(error);
        return res.status(400).json({ error });
      }
      const gameRecord = result.data;

      if (gameRecord.info.config.gameType !== GameType.Singleplayer) {
        log.warn(
          `cannot archive singleplayer with game type ${gameRecord.info.config.gameType}`,
          {
            gameID: gameRecord.info.gameID,
          },
        );
        return res.status(400).json({ error: "Invalid request" });
      }

      if (result.data.info.players.length !== 1) {
        log.warn(`cannot archive singleplayer game multiple players`, {
          gameID: gameRecord.info.gameID,
        });
        return res.status(400).json({ error: "Invalid request" });
      }

      log.info("archiving singleplayer game", {
        gameID: gameRecord.info.gameID,
      });

      archive(finalizeGameRecord(gameRecord));
      res.json({
        success: true,
      });
    } catch (error) {
      log.error(`Error processing archive request: ${formatError(error)}`);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/kick_player/:gameID/:clientID", async (req, res) => {
    if (req.headers[config.adminHeader()] !== config.adminToken()) {
      res.status(401).send("Unauthorized");
      return;
    }

    const { gameID, clientID } = req.params;

    const game = gm.game(gameID);
    if (!game) {
      res.status(404).send("Game not found");
      return;
    }

    game.kickClient(clientID);
    res.status(200).send("Player kicked successfully");
  });

  // WebSocket handling
  wss.on("connection", (ws: WebSocket, req) => {
    ws.on("message", async (message: string) => {
      const forwarded = req.headers["x-forwarded-for"];
      const ip = Array.isArray(forwarded)
        ? forwarded[0]
        : // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
          forwarded || req.socket.remoteAddress || "unknown";

      try {
        // Parse and handle client messages
        const parsed = ClientMessageSchema.safeParse(
          JSON.parse(message.toString()),
        );
        if (!parsed.success) {
          const error = z.prettifyError(parsed.error);
          log.warn("Error parsing client message", error);
          ws.send(
            JSON.stringify({
              type: "error",
              error: error.toString(),
            } satisfies ServerErrorMessage),
          );
          ws.close(1002, "ClientJoinMessageSchema");
          return;
        }
        const clientMsg = parsed.data;

        if (clientMsg.type === "ping") {
          // Ignore ping
          return;
        } else if (clientMsg.type !== "join") {
          log.warn(preJoinRejectLogLine(clientMsg));
          return;
        }

        // Verify this worker should handle this game
        const expectedWorkerId = config.workerIndex(clientMsg.gameID);
        if (expectedWorkerId !== workerId) {
          log.warn(
            `Worker mismatch: Game ${clientMsg.gameID} should be on worker ${expectedWorkerId}, but this is worker ${workerId}`,
          );
          return;
        }

        // Verify token signature
        const result = await verifyClientToken(clientMsg.token, config);
        if (result === false) {
          log.warn("Unauthorized: Invalid token");
          ws.close(1002, "Unauthorized");
          return;
        }
        const { persistentId, claims } = result;

        let roles: string[] | undefined;
        let flares: string[] | undefined;

        const allowedFlares = config.allowedFlares();
        if (claims === null) {
          if (allowedFlares !== undefined) {
            log.warn("Unauthorized: Anonymous user attempted to join game");
            ws.close(1002, "Unauthorized");
            return;
          }
        } else {
          // Verify token and get player permissions
          const result = await getUserMe(clientMsg.token, config);
          if (result === false) {
            log.warn("Unauthorized: Invalid session");
            ws.close(1002, "Unauthorized");
            return;
          }
          roles = result.player.roles;
          flares = result.player.flares;

          if (allowedFlares !== undefined) {
            const allowed =
              allowedFlares.length === 0 ||
              allowedFlares.some((f) => flares?.includes(f));
            if (!allowed) {
              log.warn(
                "Forbidden: player without an allowed flare attempted to join game",
              );
              ws.close(1002, "Forbidden");
              return;
            }
          }
        }

        const cosmeticResult = privilegeRefresher
          .get()
          .isAllowed(flares ?? [], clientMsg.cosmetics ?? {});

        if (cosmeticResult.type === "forbidden") {
          log.warn(`Forbidden: ${cosmeticResult.reason}`, {
            clientID: clientMsg.clientID,
          });
          ws.close(1002, cosmeticResult.reason);
          return;
        }

        // Create client and add to game
        const client = clientFromJoin(
          clientMsg,
          { persistentId, claims, roles, flares },
          ip,
          ws,
          cosmeticResult.cosmetics,
        );

        const wasFound = gm.addClient(
          client,
          clientMsg.gameID,
          clientMsg.lastTurn,
        );

        if (!wasFound) {
          log.info(`game ${clientMsg.gameID} not found on worker ${workerId}`);
          // Handle game not found case
        }

        // Handle other message types
      } catch (error) {
        ws.close(1011, "Internal server error");
        // Task 0332: the error's TYPE only — a JSON parse error quotes the bytes
        // it failed on, and a join may carry a profile session token.
        log.warn(
          `error handling websocket message for ${ipAnonymize(ip)}: ${errorName(error)}`.substring(
            0,
            250,
          ),
        );
      }
    });

    ws.on("error", (error: Error) => {
      if ((error as any).code === "WS_ERR_UNEXPECTED_RSV_1") {
        ws.close(1002, "WS_ERR_UNEXPECTED_RSV_1");
      }
    });
    ws.on("close", () => {
      ws.removeAllListeners();
    });
  });

  // The load balancer will handle routing to this server based on path
  const PORT = config.workerPortByIndex(workerId);
  server.listen(PORT, () => {
    log.info(`running on http://localhost:${PORT}`);
    log.info(`Handling requests with path prefix /w${workerId}/`);
    // Signal to the master process that this worker is ready
    if (process.send) {
      process.send({
        type: "WORKER_READY",
        workerId: workerId,
      });
      log.info(`signaled ready state to master`);
    }
  });

  // Global error handler
  app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    log.error(`Error in ${req.method} ${req.path}: ${formatError(err)}`);
    res.status(500).json({ error: "An unexpected error occurred" });
  });

  // Process-level error handlers
  process.on("uncaughtException", (err) => {
    log.error(`uncaught exception: ${formatError(err)}`);
  });

  process.on("unhandledRejection", (reason) => {
    log.error(`unhandled rejection at: ${formatError(reason)}`);
  });
}

async function pollLobby(gm: GameManager) {
  try {
    const url = `${config.jwtIssuer() + "/matchmaking/checkin"}`;
    const gameId = generateGameIdForWorker();
    if (gameId === null) {
      log.warn(`Failed to generate game ID for worker ${workerId}`);
      return;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 20000);
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": config.apiKey(),
      },
      body: JSON.stringify({
        id: workerId,
        gameId: gameId,
        ccu: gm.activeClients(),
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      log.warn(
        `Failed to poll lobby: ${response.status} ${response.statusText}`,
      );
      return;
    }

    const data = await response.json();
    log.info(`Lobby poll successful:`, data);

    if (data.assignment) {
      // TODO: Only allow specified players to join the game.
      console.log(`Creating game ${gameId}`);
      const game = gm.createGame(gameId, playlist.gameConfig());
      setTimeout(() => {
        // Wait a few seconds to allow clients to connect.
        console.log(`Starting game ${gameId}`);
        game.start();
      }, 5000);
    }
  } catch (error) {
    log.error(`Error polling lobby: ${formatError(error)}`);
  } finally {
    setTimeout(
      () => {
        pollLobby(gm);
      },
      5000 + Math.random() * 1000,
    );
  }
}

// TODO: This is a hack to generate a game ID for the worker.
// It should be replaced with a more robust solution.
function generateGameIdForWorker(): GameID | null {
  let attempts = 1000;
  while (attempts > 0) {
    const gameId = generateID();
    if (workerId === config.workerIndex(gameId)) {
      return gameId;
    }
    attempts--;
  }
  log.warn(`Failed to generate game ID for worker ${workerId}`);
  return null;
}
