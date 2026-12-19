import { z } from "zod";
import quickChatData from "../../resources/QuickChat.json" with { type: "json" };
import countries from "../client/data/countries.json" with { type: "json" };
import {
  ColorPaletteSchema,
  PatternDataSchema,
  PatternNameSchema,
} from "./CosmeticSchemas";
import {
  AllPlayers,
  Difficulty,
  Duos,
  GameMapSize,
  GameMapType,
  GameMode,
  GameType,
  HumansVsNations,
  Quads,
  Trios,
  UnitType,
} from "./game/Game";
import {
  PRIVATE_LOBBY_CODE_ALPHABET,
  PRIVATE_LOBBY_CODE_LENGTH,
} from "./PrivateLobbyCode";
import { PlayerStatsSchema } from "./StatsSchemas";
import { flattenedEmojiTable } from "./Util";
import { checkUsernameRules } from "./validations/usernameRules";

export type GameID = string;
export type ClientID = string;

export type Intent =
  | SpawnIntent
  | AttackIntent
  | CancelAttackIntent
  | BoatAttackIntent
  | CancelBoatIntent
  | AllianceRequestIntent
  | AllianceRequestReplyIntent
  | AllianceExtensionIntent
  | BreakAllianceIntent
  | TargetPlayerIntent
  | EmojiIntent
  | DonateGoldIntent
  | DonateTroopsIntent
  | BuildUnitIntent
  | EmbargoIntent
  | QuickChatIntent
  | MoveWarshipIntent
  | MarkDisconnectedIntent
  | EmbargoAllIntent
  | UpgradeStructureIntent
  | DeleteUnitIntent
  | KickPlayerIntent;

export type AttackIntent = z.infer<typeof AttackIntentSchema>;
export type CancelAttackIntent = z.infer<typeof CancelAttackIntentSchema>;
export type SpawnIntent = z.infer<typeof SpawnIntentSchema>;
export type BoatAttackIntent = z.infer<typeof BoatAttackIntentSchema>;
export type EmbargoAllIntent = z.infer<typeof EmbargoAllIntentSchema>;
export type CancelBoatIntent = z.infer<typeof CancelBoatIntentSchema>;
export type AllianceRequestIntent = z.infer<typeof AllianceRequestIntentSchema>;
export type AllianceRequestReplyIntent = z.infer<
  typeof AllianceRequestReplyIntentSchema
>;
export type BreakAllianceIntent = z.infer<typeof BreakAllianceIntentSchema>;
export type TargetPlayerIntent = z.infer<typeof TargetPlayerIntentSchema>;
export type EmojiIntent = z.infer<typeof EmojiIntentSchema>;
export type DonateGoldIntent = z.infer<typeof DonateGoldIntentSchema>;
export type DonateTroopsIntent = z.infer<typeof DonateTroopIntentSchema>;
export type EmbargoIntent = z.infer<typeof EmbargoIntentSchema>;
export type BuildUnitIntent = z.infer<typeof BuildUnitIntentSchema>;
export type UpgradeStructureIntent = z.infer<
  typeof UpgradeStructureIntentSchema
>;
export type MoveWarshipIntent = z.infer<typeof MoveWarshipIntentSchema>;
export type QuickChatIntent = z.infer<typeof QuickChatIntentSchema>;
export type MarkDisconnectedIntent = z.infer<
  typeof MarkDisconnectedIntentSchema
>;
export type AllianceExtensionIntent = z.infer<
  typeof AllianceExtensionIntentSchema
>;
export type DeleteUnitIntent = z.infer<typeof DeleteUnitIntentSchema>;
export type KickPlayerIntent = z.infer<typeof KickPlayerIntentSchema>;

export type Turn = z.infer<typeof TurnSchema>;
export type GameConfig = z.infer<typeof GameConfigSchema>;

export type ClientMessage =
  | ClientSendWinnerMessage
  | ClientPingMessage
  | ClientIntentMessage
  | ClientJoinMessage
  | ClientLogMessage
  | ClientHashMessage
  | ClientUpdateIdentityMessage
  | ClientParticipationMessage;
export type ServerMessage =
  | ServerTurnMessage
  | ServerStartGameMessage
  | ServerPingMessage
  | ServerDesyncMessage
  | ServerPrestartMessage
  | ServerErrorMessage;

export type ServerTurnMessage = z.infer<typeof ServerTurnMessageSchema>;
export type ServerStartGameMessage = z.infer<
  typeof ServerStartGameMessageSchema
>;
export type ServerPingMessage = z.infer<typeof ServerPingMessageSchema>;
export type ServerDesyncMessage = z.infer<typeof ServerDesyncSchema>;
export type ServerPrestartMessage = z.infer<typeof ServerPrestartMessageSchema>;
export type ServerErrorMessage = z.infer<typeof ServerErrorSchema>;
export type ClientSendWinnerMessage = z.infer<typeof ClientSendWinnerSchema>;
export type ClientPingMessage = z.infer<typeof ClientPingMessageSchema>;
export type ClientIntentMessage = z.infer<typeof ClientIntentMessageSchema>;
export type ClientJoinMessage = z.infer<typeof ClientJoinMessageSchema>;
export type ClientLogMessage = z.infer<typeof ClientLogMessageSchema>;
export type ClientHashMessage = z.infer<typeof ClientHashSchema>;
export type ClientUpdateIdentityMessage = z.infer<
  typeof ClientUpdateIdentitySchema
>;
export type ClientParticipationMessage = z.infer<
  typeof ClientParticipationSchema
>;

export type AllPlayersStats = z.infer<typeof AllPlayersStatsSchema>;
export type Player = z.infer<typeof PlayerSchema>;
export type AiPlayer = z.infer<typeof AiPlayerSchema>;
export type PlayerCosmetics = z.infer<typeof PlayerCosmeticsSchema>;
export type PlayerCosmeticRefs = z.infer<typeof PlayerCosmeticRefsSchema>;
export type PlayerPattern = z.infer<typeof PlayerPatternSchema>;
export type PlayerColor = z.infer<typeof PlayerColorSchema>;
export type Flag = z.infer<typeof FlagSchema>;
export type GameStartInfo = z.infer<typeof GameStartInfoSchema>;

export interface GameInfo {
  gameID: GameID;
  clients?: ClientInfo[];
  numClients?: number;
  aiPlayersCount?: number;
  msUntilStart?: number;
  gameConfig?: GameConfig;
}
export interface ClientInfo {
  clientID: ClientID;
  username: string;
  /**
   * Server-authored citizen display flag on the 1 Hz lobby poll payload (task 0068).
   * Optional so a client build that predates it, or a poll from a server that does
   * not yet send it, still parses — the lobby lists treat absent as "not a citizen".
   */
  isCitizen?: boolean;
}
export enum LogSeverity {
  Debug = "DEBUG",
  Info = "INFO",
  Warn = "WARN",
  Error = "ERROR",
  Fatal = "FATAL",
}

//
// Utility types
//

const TeamCountConfigSchema = z.union([
  z.number(),
  z.literal(Duos),
  z.literal(Trios),
  z.literal(Quads),
  z.literal(HumansVsNations),
]);
export type TeamCountConfig = z.infer<typeof TeamCountConfigSchema>;

export const GameConfigSchema = z.object({
  gameMap: z.enum(GameMapType),
  difficulty: z.enum(Difficulty),
  donateGold: z.boolean(), // Configures donations to humans only
  donateTroops: z.boolean(), // Configures donations to humans only
  gameType: z.enum(GameType),
  gameMode: z.enum(GameMode),
  gameMapSize: z.enum(GameMapSize),
  disableNPCs: z.boolean(),
  bots: z.number().int().min(0).max(400),
  infiniteGold: z.boolean(),
  startGold: z.number().int().nonnegative().default(0),
  infiniteTroops: z.boolean(),
  instantBuild: z.boolean(),
  maxPlayers: z.number().optional(),
  maxTimerValue: z.number().int().min(1).max(120).optional(),
  disabledUnits: z.enum(UnitType).array().optional(),
  playerTeams: TeamCountConfigSchema.optional(),
  singlePlayMission: z
    .object({
      level: z.number().int().min(1),
      seed: z.number().int().nonnegative().optional(),
    })
    .optional(),
  nationDifficulties: z.enum(Difficulty).array().optional(),
  isTutorial: z.boolean().optional(),
});

export const TeamSchema = z.string();

const SafeString = z
  .string()
  .regex(
    /^([\p{L}\p{N}\s.,!?@#$%&*()\-_+=[\]{}|;:"'/\\]|[\u00a9\u00ae]|[\u2000-\u3300]|\ud83c[\ud000-\udfff]|\ud83d[\ud000-\udfff]|\ud83e[\ud000-\udfff])*$/u,
  )
  .max(1000);

export const PersistentIdSchema = z.uuid();
const JwtTokenSchema = z.jwt();
const TokenSchema = z
  .string()
  .refine(
    (v) =>
      PersistentIdSchema.safeParse(v).success ||
      JwtTokenSchema.safeParse(v).success,
    {
      message: "Token must be a valid UUID or JWT",
    },
  );

const EmojiSchema = z
  .number()
  .nonnegative()
  .max(flattenedEmojiTable.length - 1);
export const ID = z
  .string()
  .regex(/^[a-zA-Z0-9]+$/)
  .length(8);

// Task 0389: a private-lobby code, exactly as generatePrivateLobbyCode() makes
// it (clean typed text with cleanLobbyCode() first). Checked only where a code
// must be a private lobby's: the Join window, the website's `#join=`, and a
// private create_game. Every new code also passes `ID`, so the shared game-id
// fields stay on `ID`.
export const PrivateLobbyCodeSchema = z
  .string()
  .regex(new RegExp(`^[${PRIVATE_LOBBY_CODE_ALPHABET}]+$`))
  .length(PRIVATE_LOBBY_CODE_LENGTH);

export const AllPlayersStatsSchema = z.record(ID, PlayerStatsSchema);

export const UsernameSchema = SafeString;

// Task 0307: the name a client JOINS with must pass the same rule the name input
// enforces (length 3–27 in UTF-16 units, the shared character set). Before this
// the server took any SafeString — up to 1000 characters, including the
// right-to-left override U+202E and zero-width characters — and relayed it raw
// to every other player's lobby list.
//
// Used ONLY by ClientJoinMessageSchema. PlayerSchema / AiPlayerSchema /
// GameStartInfo keep the wide UsernameSchema on purpose: bot, nation and
// archived names must never be able to fail a game start. An unmodified client
// never sends a name that fails this (UsernameInput hands out only the last
// accepted name, and sanitizeUsernameForJoin's output always passes); a refusal gets
// the existing 1002 close in Worker.ts / GameServer.ts.
//
// TRIM FIRST, then the rule (0307 review R2) — exactly what the name input
// (UsernameInput.handleChange) and the profile server (NameChangeRepository)
// do. Checked untrimmed, "   " is three characters of `\s` and passed, so a
// modified client could join with a blank name. The trimmed name is also what
// the server keeps and relays to every other player.
export const JoinUsernameSchema = z
  .string()
  .trim()
  .refine((name) => checkUsernameRules(name) === null, {
    message: "Username breaks the name rule",
  });
const countryCodes = countries.filter((c) => !c.restricted).map((c) => c.code);

export const QuickChatKeySchema = z.enum(
  Object.entries(quickChatData).flatMap(([category, entries]) =>
    entries.map((entry) => `${category}.${entry.key}`),
  ) as [string, ...string[]],
);

//
// Intents
//

const BaseIntentSchema = z.object({
  clientID: ID,
});

export const AllianceExtensionIntentSchema = BaseIntentSchema.extend({
  type: z.literal("allianceExtension"),
  recipient: ID,
});

export const AttackIntentSchema = BaseIntentSchema.extend({
  type: z.literal("attack"),
  targetID: ID.nullable(),
  troops: z.number().nonnegative().nullable(),
});

export const SpawnIntentSchema = BaseIntentSchema.extend({
  type: z.literal("spawn"),
  tile: z.number(),
});

export const BoatAttackIntentSchema = BaseIntentSchema.extend({
  type: z.literal("boat"),
  targetID: ID.nullable(),
  troops: z.number().nonnegative(),
  dst: z.number(),
  src: z.number().nullable(),
});

export const AllianceRequestIntentSchema = BaseIntentSchema.extend({
  type: z.literal("allianceRequest"),
  recipient: ID,
});

export const AllianceRequestReplyIntentSchema = BaseIntentSchema.extend({
  type: z.literal("allianceRequestReply"),
  requestor: ID, // The one who made the original alliance request
  accept: z.boolean(),
});

export const BreakAllianceIntentSchema = BaseIntentSchema.extend({
  type: z.literal("breakAlliance"),
  recipient: ID,
});

export const TargetPlayerIntentSchema = BaseIntentSchema.extend({
  type: z.literal("targetPlayer"),
  target: ID,
});

export const EmojiIntentSchema = BaseIntentSchema.extend({
  type: z.literal("emoji"),
  recipient: z.union([ID, z.literal(AllPlayers)]),
  emoji: EmojiSchema,
});

export const EmbargoIntentSchema = BaseIntentSchema.extend({
  type: z.literal("embargo"),
  targetID: ID,
  action: z.union([z.literal("start"), z.literal("stop")]),
});

export const EmbargoAllIntentSchema = BaseIntentSchema.extend({
  type: z.literal("embargo_all"),
  action: z.union([z.literal("start"), z.literal("stop")]),
});

export const DonateGoldIntentSchema = BaseIntentSchema.extend({
  type: z.literal("donate_gold"),
  recipient: ID,
  gold: z.number().nullable(),
});

export const DonateTroopIntentSchema = BaseIntentSchema.extend({
  type: z.literal("donate_troops"),
  recipient: ID,
  troops: z.number().nullable(),
});

export const BuildUnitIntentSchema = BaseIntentSchema.extend({
  type: z.literal("build_unit"),
  unit: z.enum(UnitType),
  tile: z.number(),
});

export const UpgradeStructureIntentSchema = BaseIntentSchema.extend({
  type: z.literal("upgrade_structure"),
  unit: z.enum(UnitType),
  unitId: z.number(),
});

export const CancelAttackIntentSchema = BaseIntentSchema.extend({
  type: z.literal("cancel_attack"),
  attackID: z.string(),
});

export const CancelBoatIntentSchema = BaseIntentSchema.extend({
  type: z.literal("cancel_boat"),
  unitID: z.number(),
});

export const MoveWarshipIntentSchema = BaseIntentSchema.extend({
  type: z.literal("move_warship"),
  unitId: z.number(),
  tile: z.number(),
});

export const DeleteUnitIntentSchema = BaseIntentSchema.extend({
  type: z.literal("delete_unit"),
  unitId: z.number(),
});

export const QuickChatIntentSchema = BaseIntentSchema.extend({
  type: z.literal("quick_chat"),
  recipient: ID,
  quickChatKey: QuickChatKeySchema,
  target: ID.optional(),
});

export const MarkDisconnectedIntentSchema = BaseIntentSchema.extend({
  type: z.literal("mark_disconnected"),
  isDisconnected: z.boolean(),
});

export const KickPlayerIntentSchema = BaseIntentSchema.extend({
  type: z.literal("kick_player"),
  target: ID,
});

const IntentSchema = z.discriminatedUnion("type", [
  AttackIntentSchema,
  CancelAttackIntentSchema,
  SpawnIntentSchema,
  MarkDisconnectedIntentSchema,
  BoatAttackIntentSchema,
  CancelBoatIntentSchema,
  AllianceRequestIntentSchema,
  AllianceRequestReplyIntentSchema,
  BreakAllianceIntentSchema,
  TargetPlayerIntentSchema,
  EmojiIntentSchema,
  DonateGoldIntentSchema,
  DonateTroopIntentSchema,
  BuildUnitIntentSchema,
  UpgradeStructureIntentSchema,
  EmbargoIntentSchema,
  EmbargoAllIntentSchema,
  MoveWarshipIntentSchema,
  QuickChatIntentSchema,
  AllianceExtensionIntentSchema,
  DeleteUnitIntentSchema,
  KickPlayerIntentSchema,
]);

//
// Server utility types
//

export const TurnSchema = z.object({
  turnNumber: z.number(),
  intents: IntentSchema.array(),
  // The hash of the game state at the end of the turn.
  hash: z.number().nullable().optional(),
});

export const FlagSchema = z
  .string()
  .max(128)
  .optional()
  .refine(
    (val) => {
      if (val === undefined || val === "") return true;
      if (val.startsWith("!")) return true;
      return countryCodes.includes(val);
    },
    { message: "Invalid flag: must be a valid country code or start with !" },
  );

export const PlayerCosmeticRefsSchema = z.object({
  flag: FlagSchema.optional(),
  color: z.string().optional(),
  patternName: PatternNameSchema.optional().catch(undefined),
  // A malformed palette must not become an approved absence of a palette.
  patternColorPaletteName: z.string().max(128).optional().catch(""),
});

export const PlayerPatternSchema = z.object({
  name: PatternNameSchema,
  patternData: PatternDataSchema,
  colorPalette: ColorPaletteSchema.optional(),
});

export const PlayerColorSchema = z.object({
  color: z.string(),
});

export const PlayerCosmeticsSchema = z.object({
  flag: FlagSchema.optional(),
  pattern: PlayerPatternSchema.optional(),
  color: PlayerColorSchema.optional(),
});

export const PlayerSchema = z.object({
  clientID: ID,
  username: UsernameSchema,
  cosmetics: PlayerCosmeticsSchema.optional(),
  /**
   * Server-authored "this player is a citizen" display flag (task 0068). Read off
   * the profile upsert the game server already makes at join, frozen once into the
   * start roster, and identical for every client in the match — so it is display
   * data, never simulation input.
   *
   * Server-authored **on the live game path**: there, clients only parse this
   * schema — `GameServer.start()` (frozen start roster) and `gameInfo()` (lobby
   * poll) are its only producers. One path is NOT server-authored:
   * `PlayerRecordSchema` extends this schema (see "Records" below), and
   * `POST /api/archive_singleplayer_game` (`src/server/Worker.ts`) parses a
   * client-POSTed body, so a client can author any value into an archived record.
   * That is harmless today — nothing anywhere reads `isCitizen` off a record, and
   * `archive()` is a no-op behind `config.archiveEnabled()` (ADR-104) — but never
   * trust a record's value, and never gate anything of value on this flag on any
   * path: the profile server's SQL is the only authority on citizenship.
   *
   * `.default(false)` keeps it optional on the wire (old server → new client) while
   * the parsed type stays a plain `boolean`. `.catch(false)` is load-bearing, not
   * decoration: `GameServer.start()` aborts the whole game start if
   * `GameStartInfoSchema.safeParse` fails, so one malformed value must degrade to
   * "no icon", never to "nobody's game starts".
   */
  isCitizen: z.boolean().default(false).catch(false),
});

export const AiPlayerSchema = z.object({
  clientID: ID,
  username: UsernameSchema,
});

export const GameStartInfoSchema = z.object({
  gameID: ID,
  config: GameConfigSchema,
  players: PlayerSchema.array(),
  aiPlayers: AiPlayerSchema.array().optional(),
});

export const WinnerSchema = z
  .union([
    z.tuple([z.literal("player"), ID]).rest(ID),
    z.tuple([z.literal("team"), SafeString]).rest(ID),
    z.tuple([z.literal("opponent"), SafeString]),
  ])
  .optional();
export type Winner = z.infer<typeof WinnerSchema>;

//
// Server
//

export const ServerTurnMessageSchema = z.object({
  type: z.literal("turn"),
  turn: TurnSchema,
});

export const ServerPingMessageSchema = z.object({
  type: z.literal("ping"),
});

export const ServerPrestartMessageSchema = z.object({
  type: z.literal("prestart"),
  gameMap: z.enum(GameMapType),
  gameMapSize: z.enum(GameMapSize),
});

export const ServerStartGameMessageSchema = z.object({
  type: z.literal("start"),
  // Turns the client missed if they are late to the game.
  turns: TurnSchema.array(),
  gameStartInfo: GameStartInfoSchema,
});

export const ServerDesyncSchema = z.object({
  type: z.literal("desync"),
  turn: z.number(),
  correctHash: z.number().nullable(),
  clientsWithCorrectHash: z.number(),
  totalActiveClients: z.number(),
  yourHash: z.number().optional(),
});

export const ServerErrorSchema = z.object({
  type: z.literal("error"),
  error: z.string(),
  message: z.string().optional(),
});

export const ServerMessageSchema = z.discriminatedUnion("type", [
  ServerTurnMessageSchema,
  ServerPrestartMessageSchema,
  ServerStartGameMessageSchema,
  ServerPingMessageSchema,
  ServerDesyncSchema,
  ServerErrorSchema,
]);

//
// Client
//

// Per-player end-of-match participation, sent by the client alongside the winner
// message so the server (a turn relay that does NOT run the simulation) can decide
// XP-credit qualification. Keyed by clientID, not persistentID: the client does not
// know remote players' server-derived persistentID (it is the JWT `sub`, PII, never
// shipped to other clients), and `allPlayersStats` is already clientID-keyed.
export const PlayerParticipationSchema = z.object({
  clientID: ID,
  hasSpawned: z.boolean(),
  isAliveAtEnd: z.boolean(),
  // Tick at which the player was eliminated, if any. Distinguishes a legitimately
  // killed player (qualifies) from one who spawned then vanished without dying.
  killedAt: z.number().optional(),
});
export type PlayerParticipation = z.infer<typeof PlayerParticipationSchema>;

export const ClientSendWinnerSchema = z.object({
  type: z.literal("winner"),
  winner: WinnerSchema,
  allPlayersStats: AllPlayersStatsSchema,
  // Optional so older clients still validate; absent ⇒ no match-end XP crediting
  // for that match (fail-soft). The server applies the qualification predicate
  // (src/core/profile/MatchQualification.ts) to these entries server-side.
  playerParticipation: z.array(PlayerParticipationSchema).optional(),
});

export const ClientHashSchema = z.object({
  type: z.literal("hash"),
  hash: z.number(),
  turnNumber: z.number(),
});

export const ClientLogMessageSchema = z.object({
  type: z.literal("log"),
  severity: z.enum(LogSeverity),
  log: ID,
});

export const ClientPingMessageSchema = z.object({
  type: z.literal("ping"),
});

/**
 * Task 0332 (ADR-124). The player's profile-server session token, carried so the
 * game server can have the profile server vouch for it (the "join token").
 *
 * ⛔ A CREDENTIAL (a 24 h bearer token, no revocation). The game server never logs
 * it, never stores it beyond the resolve that carries it, and never relays it — not
 * to other players, not in game info, turns or the archive.
 *
 * `.catch(undefined)` is load-bearing: a malformed value (wrong type, empty, too
 * long) is read as ABSENT, so a bad token can never fail — and so close — a join.
 */
const ProfileSessionFieldSchema = z
  .string()
  .min(1)
  .max(1024)
  .optional()
  .catch(undefined);

// Late identity refresh: an authorized Yandex user can join with a null
// yandexPlayerId if the Yandex SDK was still initializing at the platform-init
// deadline (degraded mode). Once it resolves, the client sends this so the server
// can still credit the match. The server applies it null→value ONLY (never
// overwrites a non-null id) so it cannot be used to hijack another account's id.
// UNTRUSTED — same posture/risk as the join-time field; safe only as an opaque
// earned-XP store key until signed-payload verification lands (Payments task).
//
// Task 0332 (ADR-124): may also carry the profile session token (`profileSession`)
// when the client's profile login finished only after the join. `yandexPlayerId`
// stays REQUIRED: an older game server would close the socket (1002) on a message
// without it.
export const ClientUpdateIdentitySchema = z.object({
  type: z.literal("update_identity"),
  yandexPlayerId: z.string().min(1).max(256),
  profileSession: ProfileSessionFieldSchema,
});

/**
 * Task 0211. Per-player participation self-report, sent the moment THIS player's
 * match is over — at the elimination edge, and (for a survivor) at the instant the
 * simulation reports the win condition met with no declarable winner. It exists
 * because a match that never reaches a normal end has no other moment to credit at.
 *
 * ⛔ Carries NO clientID. The server uses the authenticated socket's
 * `client.clientID`, mirroring the intent guard (`intent.clientID !== client.clientID`
 * → rejected), so a client can only ever report ITSELF. A clientID sent anyway is
 * stripped by this schema and is unreachable server-side.
 *
 * This is a REPORT, not a command: the server decides whether it credits, combining
 * it with server-only signals (frozen roster, kicked, out-of-sync, a server-observed
 * spawn intent, and the trusted Yandex id). See MatchQualification.selectMatchCredits.
 */
export const ClientParticipationSchema = z.object({
  type: z.literal("participation"),
  hasSpawned: z.boolean(),
  isAliveNow: z.boolean(),
  // Tick at which this player was eliminated, if they were. Distinguishes a
  // legitimately killed player (qualifies) from one who simply stopped playing.
  killedAt: z.number().int().nonnegative().optional(),
});

export const ClientIntentMessageSchema = z.object({
  type: z.literal("intent"),
  intent: IntentSchema,
});

// WARNING: never send this message to clients.
export const ClientJoinMessageSchema = z.object({
  type: z.literal("join"),
  clientID: ID,
  token: TokenSchema, // WARNING: PII
  gameID: ID,
  lastTurn: z.number(), // The last turn the client saw.
  username: JoinUsernameSchema,
  // Server replaces the refs with the actual cosmetic data.
  cosmetics: PlayerCosmeticRefsSchema.optional(),
  // UNTRUSTED: client-asserted Yandex player ID (null for guests). NOT identity-verified —
  // the server performs no Yandex signature check on this value. Safe only as an opaque
  // store key for non-sensitive earned-XP. Any crediting/entitlement write MUST first
  // verify a Yandex signed payload (deferred to the Yandex Payments task / T6).
  // Bounded length (matches the discipline of other client strings, e.g. SafeString)
  // so a retained value can't inflate server memory; generous cap to avoid rejecting
  // a valid authorized ID (a too-tight cap would mis-credit an authorized user).
  yandexPlayerId: z.string().max(256).nullable().optional(),
  // Task 0332 (ADR-124): the profile session token, when the client already holds
  // one at join. ⛔ A credential — see ProfileSessionFieldSchema.
  profileSession: ProfileSessionFieldSchema,
});

export const ClientMessageSchema = z.discriminatedUnion("type", [
  ClientSendWinnerSchema,
  ClientPingMessageSchema,
  ClientIntentMessageSchema,
  ClientJoinMessageSchema,
  ClientLogMessageSchema,
  ClientHashSchema,
  ClientUpdateIdentitySchema,
  ClientParticipationSchema,
]);

//
// Records
//

export const PlayerRecordSchema = PlayerSchema.extend({
  persistentID: PersistentIdSchema.nullable(), // WARNING: PII
  clanTag: z.string().optional(),
  stats: PlayerStatsSchema,
});
export type PlayerRecord = z.infer<typeof PlayerRecordSchema>;

export const GameEndInfoSchema = GameStartInfoSchema.extend({
  players: PlayerRecordSchema.array(),
  start: z.number(),
  end: z.number(),
  duration: z.number().nonnegative(),
  num_turns: z.number(),
  winner: WinnerSchema,
});
export type GameEndInfo = z.infer<typeof GameEndInfoSchema>;

const GitCommitSchema = z
  .string()
  .regex(/^[0-9a-fA-F]{40}$/)
  .or(z.literal("DEV"));

export const PartialAnalyticsRecordSchema = z.object({
  info: GameEndInfoSchema,
  version: z.literal("v0.0.2"),
});
export type ClientAnalyticsRecord = z.infer<
  typeof PartialAnalyticsRecordSchema
>;

export const AnalyticsRecordSchema = PartialAnalyticsRecordSchema.extend({
  gitCommit: GitCommitSchema,
  deployment: z.string(),
  publicHost: z.string(),
});

export type AnalyticsRecord = z.infer<typeof AnalyticsRecordSchema>;

export const GameRecordSchema = AnalyticsRecordSchema.extend({
  turns: TurnSchema.array(),
});

export const PartialGameRecordSchema = PartialAnalyticsRecordSchema.extend({
  turns: TurnSchema.array(),
});

export type PartialGameRecord = z.infer<typeof PartialGameRecordSchema>;

export type GameRecord = z.infer<typeof GameRecordSchema>;
