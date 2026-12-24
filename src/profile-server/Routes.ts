// HTTP routes for the profile backend, wired as a factory so the app can be built
// with a real or mocked repository and WITHOUT binding a port (Server.ts owns
// listen()). This is the testable seam — route tests import createApp, never Server.

import express, {
  type ErrorRequestHandler,
  type Express,
  type Request,
  type RequestHandler,
  type Response,
} from "express";
import {
  arrayShape,
  completeReason,
  observeResponse,
  profileContext,
  profileVerification,
  type Lookup,
} from "./ProfileObservation";
import { guardedMetrics } from "./Telemetry";
import rateLimit from "express-rate-limit";
import {
  CreditBatchRequestSchema,
  PlayerResolveRequestSchema,
} from "../core/profile/CreditContract";
import type {
  CreditResult,
  PatternDecision,
  PlayerResolveRequest,
  PlayerResolveResponse,
} from "../core/profile/CreditContract";
import {
  getPatternAccess,
  type PatternAccessPolicy,
} from "../core/PatternAccess";
import {
  MarkReadRequestSchema,
  SendMessageRequestSchema,
} from "../core/profile/InboxContract";
import {
  LoginRequestSchema,
  type LoginResponse,
  type SessionErrorCode,
} from "../core/profile/LoginContract";
import {
  NameChangeCancelRequestSchema,
  NameChangeDecisionRequestSchema,
  NameChangeDismissRequestSchema,
  NameChangeRequestSchema,
  type NameChangeState,
} from "../core/profile/NameChangeContract";
import {
  isPermanentProductKind,
  PRODUCT_DEFINITIONS,
  PaymentProductIdSchema,
  PurchaseCompleteRequestSchema,
  PurchaseIntentRequestSchema,
  PurchaseReconcileRequestSchema,
  type PaymentProductId,
  type ProductKind,
} from "../core/profile/PaymentsContract";
import type { PlayerProfile } from "../core/profile/PlayerProfile";
import {
  RewardedMatchXpRequestSchema,
  type RewardedMatchXpResponse,
} from "../core/profile/RewardedMatchXpContract";
import {
  TenureGrantRequestSchema,
  tenureGrantForEvidence,
  type TenureEvidence,
  type TenureGrantResponse,
} from "../core/profile/TenureGrantContract";
import type {
  ListOutcome,
  MarkReadOutcome,
  SendMessageInput,
  SendOutcome,
} from "./InboxRepository";
import {
  ALERT_WEBHOOK_PATH,
  createAlertRelay,
  type AlertRelayConfig,
} from "./AlertRelay";
import { UNKNOWN_BUILD_INFO, type BuildInfo } from "./BuildInfo";
import { internalAuth } from "./InternalAuth";
import { formatError, logger } from "./Logger";
import { classifyLoginSignature } from "./LoginVerification";
import type {
  CancelOutcome,
  ClearOutcome,
  DecideOutcome,
  DismissOutcome,
  RequestOutcome,
} from "./NameChangeRepository";
import {
  plausibleIssuedAt,
  type GrantOutcome,
  type HolderSighting,
  type PaidPurchaseGrant,
  type ProcessedPurchase,
  type PurchaseIntent,
} from "./PaymentsRepository";
import {
  type Platform,
  type ResolveSource,
  type ResolvedPlayer,
} from "./PlayerIdentityRepository";
import type {
  CreditOutcome,
  RewardedMatchXpOutcome,
  TenureCheckOutcome,
  XpGrantKind,
} from "./PlayerProfileRepository";
import {
  hiddenInboxMessageIds,
  inboxMessagesForCaller,
  profileForCaller,
  xpForCaller,
} from "./PublicProjection";
import {
  isUsableSessionSecret,
  signSessionToken,
  verifySessionToken,
  type SessionClaims,
} from "./SessionToken";
import { vouchForSession, type ResolveVouchOutcome } from "./SessionVouch";
import {
  createSshAlertsRoute,
  SSH_ALERTS_PATH,
  type SshAlertsConfig,
} from "./SshAlerts";
import {
  entryStatusLabel,
  metricPlatform,
  noopProfileMetrics,
  payloadIssuedAtBracket,
  statusClassOf,
  type LoginOutcome,
  type LoginVerificationOutcome,
  type MetricPlatform,
  type PaymentsShadowRoute,
  type ProfileMetrics,
  type ReconcileCallerState,
  type ReconcileEntryOutcome,
  type SessionRejectedReason,
  type StaleSignatureAgeBracket,
} from "./Telemetry";
import {
  verifySignedPayload,
  type VerifiedPayload,
  type VerifiedPurchase,
} from "./YandexSignature";

const log = logger.child({ comp: "routes" });

// Leave the identity response well inside the private-lobby start gate's budget.
const PATTERN_AUTHORIZATION_BUDGET_MS = 500;

/**
 * The repository surface the routes depend on (structural — eases mocking).
 * Server.ts binds it over PlayerProfileRepository + PlayerIdentityRepository.
 * Everything is keyed by the INTERNAL player id (task 0270, ADR-113) except the
 * two identity lookups, which are the only way in from a platform id.
 *
 * ⚠️ `findPlayerByIdentity` is no longer called by ANY route since task 0273 (S4)
 * removed the legacy fallback — `POST /v1/login` and the internal resolve route both
 * use `resolveOrCreatePlayer`. Task 0274 (S5)'s creation switch turned out to need a
 * find-only lookup that also returns the PROFILE, which is `resolveExistingPlayer`
 * below, not this id-only one. It stays declared because the route tests assert it is
 * never called (the regression guard for the removal).
 */
export interface ProfileRepo {
  ping(): Promise<void>;
  getProfile(playerId: string): Promise<PlayerProfile | null>;
  creditMatchXp(
    gameId: string,
    playerId: string,
    xpAwarded: number,
  ): Promise<CreditOutcome>;
  findPlayerByIdentity(
    platform: Platform,
    platformUserId: string,
  ): Promise<string | null>;
  /**
   * Find-only, profile included (task 0274). `POST /v1/login` uses this INSTEAD of
   * resolveOrCreatePlayer while the creation switch is off, so the switch cannot be
   * defeated by the route. It must never insert.
   */
  resolveExistingPlayer(
    platform: Platform,
    platformUserId: string,
  ): Promise<ResolvedPlayer | null>;
  resolveOrCreatePlayer(
    platform: Platform,
    platformUserId: string,
    source: ResolveSource,
  ): Promise<ResolvedPlayer>;
  hasMappedEntitlement?(
    platform: Platform,
    platformUserId: string,
    playerId: string,
    productId: string,
  ): Promise<boolean>;
  /** Whether a one-off XP grant of `kind` exists for the player (task 0271). */
  hasXpGrant(playerId: string, kind: XpGrantKind): Promise<boolean>;
}

/** The payments-repository surface the routes depend on (structural — eases mocking). */
export interface PaymentsRepo {
  createIntent(playerId: string, productId: string): Promise<string>;
  findIntent(intentId: string): Promise<PurchaseIntent | null>;
  getProcessedPurchase(
    purchaseToken: string,
  ): Promise<ProcessedPurchase | null>;
  grantPaidPurchase(
    grant: PaidPurchaseGrant,
    source?: PaymentsShadowRoute | "other",
  ): Promise<GrantOutcome>;
  /** Owned durable product ids (task 0496). */
  listEntitlements(playerId: string): Promise<string[]>;
  /** Evidence for the manual merge (task 0506); the route treats it as best-effort. */
  recordHolderSighting(sighting: HolderSighting): Promise<void>;
}

/** Payments wiring for createApp. Omitted (or an empty secret) ⇒ payments routes fail closed with 503. */
export interface PaymentsConfig {
  paymentsRepo: PaymentsRepo;
  yandexPaymentsSecret: string;
  /**
   * Task 0506: let clients consume permanent purchases again. Server.ts passes
   * ConsumePermanentSetting.ts (a one-way door per purchase; see there). Absent ⇒ false.
   */
  consumePermanent?: boolean;
}

/** The inbox-repository surface the routes depend on (structural — eases mocking). */
export interface InboxRepo {
  listMessages(playerId: string): Promise<ListOutcome>;
  markRead(playerId: string, ids?: readonly number[]): Promise<MarkReadOutcome>;
  sendMessage(input: SendMessageInput): Promise<SendOutcome>;
}

/**
 * Login-session wiring for createApp (task 0271). Omitted, or a secret that
 * `isUsableSessionSecret` refuses ⇒ POST /v1/login and every Bearer request answer
 * 503 `session_unavailable`. Since task 0273 (S4) there is no fallback behind it:
 * without a usable secret, no player-facing route can identify anyone.
 */
export interface SessionConfig {
  secret: string;
}

/**
 * Everything task 0274 (S5) adds to the app, both optional so every existing caller
 * and every existing test keeps its behaviour unchanged.
 *
 * `loginCreateEnabled` defaults to TRUE — fail-open by owner ruling D3: pausing
 * creation is an operator's deliberate act during an incident, never a default and
 * never the consequence of a typo.
 */
export interface AppOptions {
  loginCreateEnabled?: boolean;
  /** Fixture override; production uses the shared policy. */
  patternAccessPolicy?: PatternAccessPolicy;
  metrics?: ProfileMetrics;
  /** Task 0277. Absent ⇒ the alert webhook route is not mounted at all. */
  alertRelay?: AlertRelayConfig;
  /** Task 0443. Absent ⇒ the SSH alert route is not mounted at all. */
  sshAlerts?: SshAlertsConfig;
  /**
   * Task 0253. Absent ⇒ `POST /v1/profile/tenure-grant` answers 503
   * `tenure_grant_unavailable` (the name-change / inbox fail-closed pattern).
   * Here rather than on ProfileRepo so the many ProfileRepo mocks stay unchanged.
   */
  tenureGrant?: TenureGrantRepo;
  /** Task 0491. Absent ⇒ the route answers 503, like `tenureGrant`. */
  rewardedMatchXp?: RewardedMatchXpRepo;
  /**
   * Task 0325. The Yandex per-game secret that signs player data — the SAME key as
   * the payments secret (Server.ts passes one value to both). Absent or "" ⇒ every
   * login's signature check counts `no_secret`; the login itself is unaffected.
   * ⛔ Never logged.
   */
  playerSignatureSecret?: string;
  /**
   * Task 0355. The deploy's version name + commit, echoed by GET /health. Absent ⇒
   * both "unknown" (tests, and any caller that predates it).
   */
  buildInfo?: BuildInfo;
}

/**
 * The tenure-check surface the tenure-grant route depends on (task 0253;
 * structural — eases mocking). PlayerProfileRepository implements it.
 */
export interface TenureGrantRepo {
  recordTenureCheck(
    playerId: string,
    xpAwarded: number,
    evidence: TenureEvidence,
  ): Promise<TenureCheckOutcome>;
}

/** Structural, so tests can mock it (task 0491). */
export interface RewardedMatchXpRepo {
  grantRewardedMatchXp(
    gameId: string,
    playerId: string,
  ): Promise<RewardedMatchXpOutcome>;
}

const BEARER_PREFIX = "Bearer ";

/** The route label for a request that matched no route. Bounded on purpose. */
const UNMATCHED_ROUTE = "unmatched";

// Chromium caps a cached preflight at 7200 s; Firefox allows more, so this is the
// largest value every target browser honours.
const CORS_MAX_AGE_SECONDS = 7200;

// Postgres `foreign_key_violation`: a Bearer token names a player that no longer
// exists (e.g. after a DB restore without rotating the session key) — token routes
// skip the DB lookup, so the insert is the first thing to notice.
const PG_FOREIGN_KEY_VIOLATION = "23503";

function isForeignKeyViolation(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    (error as { code?: string }).code === PG_FOREIGN_KEY_VIOLATION
  );
}

/**
 * The ONE CORS shape for every public (player-facing) route. The game runs on a
 * different origin (geoconflict.ru / the Yandex Games iframe) than this API, so the
 * browser needs these headers to read any response — including a 401/429/503, which
 * is why callers mount this BEFORE the limiter and before any auth answer.
 * `Authorization` makes every Bearer request preflighted: OPTIONS is answered 204
 * right here, before a limiter can spend budget on it or a repository is touched,
 * and `Max-Age` keeps a session's preflights to one per route per cache window.
 * `*` grants nothing a server-side request couldn't already get: no cookies, and
 * the token travels in a header the page itself sets. NEVER mounted on /internal/*.
 */
function publicCors(methods: string): RequestHandler {
  return (req, res, next) => {
    res.set("Access-Control-Allow-Origin", "*");
    res.set("Access-Control-Allow-Methods", methods);
    res.set("Access-Control-Allow-Headers", "Content-Type, Authorization");
    res.set("Access-Control-Max-Age", String(CORS_MAX_AGE_SECONDS));
    if (req.method === "OPTIONS") {
      res.status(204).end();
      return;
    }
    next();
  };
}

/** The name-change-repository surface the routes depend on (structural — eases mocking). */
export interface NameChangeRepo {
  requestNameChange(
    playerId: string,
    requestedName: string,
  ): Promise<RequestOutcome>;
  cancelNameChange(playerId: string): Promise<CancelOutcome>;
  dismissRejection(playerId: string): Promise<DismissOutcome>;
  decideNameChange(
    playerId: string,
    decision: "approve" | "reject",
    reason?: string,
    expectedName?: string,
  ): Promise<DecideOutcome>;
  clearDisplayName(
    playerId: string,
    expectedName: string,
    reason: string,
  ): Promise<ClearOutcome>;
  getLatestState(playerId: string): Promise<NameChangeState | null>;
}

/**
 * Who is asking, as far as a player-facing route can tell. Since task 0273 (S4)
 * there is exactly ONE way to be `ok`: a valid session token. The `via`
 * discriminator that recorded which path resolved the caller went with the legacy
 * fallback — there is nothing left to distinguish, and task 0274 (S5) must NOT
 * implement a `legacy_fallback_used` metric reason against it.
 *
 * ⚠️ `ok` alone is NOT a proven owner — anyone asserting an id at login gets a
 * `vfy:false` token. Only `verified: true` is: since task 0340 (0325 S3a) the login
 * mints `vfy:true` for a fresh, genuine Yandex signature of the asserted id, and
 * this carries it. Paid state (0250) must never trust `ok` without it.
 *
 * Since 0250 S3b the profile, login, inbox and tenure routes read `verified`: a
 * verified caller gets its OWN true view (paid facts included), every other caller
 * the EQUALIZED view (PublicProjection.ts, task 0250 S1) — a paid and an earned
 * citizen look the same. Name change does not read it yet (0319). Payments read it
 * only to refuse an owned durable item at `/intent` (task 0496, `intentRefusal`).
 */
export type SessionCaller = {
  status: "ok";
  playerId: string;
  verified: boolean;
};

type CallerResolution = SessionCaller | CallerFailure;

/**
 * A verified session token's claims, as the caller every route sees. Pure, no
 * database read. Strictly `=== true`, like the mint: anything else is unverified.
 */
export function callerFromSession(claims: SessionClaims): SessionCaller {
  return { status: "ok", playerId: claims.pid, verified: claims.vfy === true };
}

/**
 * Why `/intent` refuses (task 0496, spec §5.3), or null. Only a durable item
 * the VERIFIED caller already owns is refused: an unverified caller's "owned"
 * would be a paid-state oracle, and citizenship is never refused here.
 */
export function intentRefusal(
  kind: ProductKind,
  isOwned: boolean,
  callerVerified: boolean,
): "already_owned" | null {
  return kind === "durable_item" && callerVerified && isOwned
    ? "already_owned"
    : null;
}

/**
 * Whether the client may consume a purchase of `productId` (task 0506, ADR-126).
 * An unknown product is never consumable: the safe default is to consume nothing.
 */
export function mayConsume(
  productId: string,
  consumePermanent: boolean,
): boolean {
  if (!Object.prototype.hasOwnProperty.call(PRODUCT_DEFINITIONS, productId)) {
    return false;
  }
  const kind = PRODUCT_DEFINITIONS[productId as PaymentProductId].kind;
  return !isPermanentProductKind(kind) || consumePermanent;
}

/** A reconcile entry already in the ledger, against the optional caller (task 0506). */
export type HeldOutcome = Extract<
  ReconcileEntryOutcome,
  | "held"
  | "held_no_caller"
  | "held_elsewhere_verified"
  | "held_elsewhere_unverified"
>;

/**
 * Only `held_elsewhere_verified` may reach the answer: an unverified caller's id is
 * merely claimed, so answering it would tell anyone whose a purchase is (G8).
 */
export function classifyHeld(
  holderPlayerId: string,
  caller: SessionCaller | null,
): HeldOutcome {
  if (caller === null) {
    return "held_no_caller";
  }
  if (caller.playerId === holderPlayerId) {
    return "held";
  }
  return caller.verified
    ? "held_elsewhere_verified"
    : "held_elsewhere_unverified";
}

/** Status labels as `label:count`, sorted, for the shadow log line. */
function statusCounts(purchases: readonly VerifiedPurchase[]): string {
  const counts = new Map<string, number>();
  for (const purchase of purchases) {
    const label = entryStatusLabel(purchase.status);
    counts.set(label, (counts.get(label) ?? 0) + 1);
  }
  return formatCounts(counts);
}

function formatCounts(counts: ReadonlyMap<string, number>): string {
  if (counts.size === 0) {
    return "none";
  }
  return [...counts.entries()]
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([label, count]) => `${label}:${count}`)
    .join(",");
}

type CallerFailure =
  | {
      status: "unauthorized";
      error: Extract<SessionErrorCode, "session_expired" | "session_invalid">;
    }
  | { status: "session_unavailable" };

/**
 * Answers the session failures every route shares (401 / 503) and reports whether
 * it did. When it reports false the caller is `ok`, so each route goes straight to
 * its own work; a token whose player is gone or not a citizen still gets that
 * route's own answer (404 profile & intent, 403 inbox & name change).
 */
function sendCallerFailure(
  res: Response,
  caller: CallerResolution,
): caller is CallerFailure {
  if (caller.status === "unauthorized") {
    res.status(401).json({ error: caller.error });
    return true;
  }
  if (caller.status === "session_unavailable") {
    res.status(503).json({ error: "session_unavailable" });
    return true;
  }
  return false;
}

// purchase_intents.id is a Postgres uuid; validate the client-supplied
// developerPayload BEFORE it reaches a query, so a garbage value is a clean 409
// instead of a pg 22P02 error (which would surface as a 500).
const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// ── Error handler (task 0271) — createApp registers it LAST ───────────────
// Replaces Express's default handler, which (a) prints `err.stack` to stderr —
// and on Node 24 a JSON.parse message quotes part of the request body, so a
// malformed login/legacy body put a fragment of a Yandex id into the container
// log — and (b) answers with an HTML stack page, because the profile image sets
// no NODE_ENV.
//
//  * A CLIENT error keeps its own 4xx (review R1): body-parser tags every error it
//    raises with `status`/`statusCode` — 400 malformed/aborted, 413 too large,
//    415 unsupported charset or Content-Encoding. The caller controls these, so
//    they are answered as JSON and NOT logged (they are not server faults, and S5
//    counts 5xx).
//  * Anything else is a genuine unknown fault: 500, logged by the error's NAME
//    only — no message, no query string, no body.
//  * Headers already sent (review R4/R5): log by NAME and destroy the connection
//    here, so a half-written body can never look complete. NOT next(err): Express's
//    final handler would print `err.stack` (message included) outside `test`.
//    No route reaches this today (each answers in one res.json inside try/catch).
export const profileErrorHandler: ErrorRequestHandler = (
  err,
  req,
  res,
  _next,
) => {
  if (res.headersSent) {
    logUnhandledError(req, err);
    res.destroy();
    return;
  }
  // A public route's error must stay readable cross-origin; /internal/* never gets CORS.
  // Task 0276: req.path keeps the request's ORIGINAL case, so compare lowercased —
  // `/INTERNAL/v1/credit` is an internal path too. `toLowerCase`, never
  // `toLocaleLowerCase`: the latter is locale-dependent (Turkish dotless ı) and
  // would make this check depend on the box's locale.
  // Defensive only since `case sensitive routing` (above) 404s a case variant before
  // the body parser can throw — kept so this stays correct if that is ever reverted.
  const lowerPath = req.path.toLowerCase();
  if (lowerPath !== "/internal" && !lowerPath.startsWith("/internal/")) {
    res.set("Access-Control-Allow-Origin", "*");
  }
  const status = clientErrorStatus(err);
  if (status !== null) {
    res.status(status).json({ error: clientErrorCode(status) });
    return;
  }
  logUnhandledError(req, err);
  res.status(500).json({ error: "internal_error" });
};

/** The one log line for a server fault: method, path and the error's NAME — never its message. */
function logUnhandledError(req: Request, err: unknown): void {
  const name = err instanceof Error ? err.name : typeof err;
  log.error(`unhandled error on ${req.method} ${req.path}: ${name}`);
}

/** The error's own 4xx (`status`, else `statusCode`), or null when it carries none. */
function clientErrorStatus(err: unknown): number | null {
  if (typeof err !== "object" || err === null) {
    return null;
  }
  const { status, statusCode } = err as {
    status?: unknown;
    statusCode?: unknown;
  };
  const candidate = status ?? statusCode;
  return typeof candidate === "number" &&
    Number.isInteger(candidate) &&
    candidate >= 400 &&
    candidate < 500
    ? candidate
    : null;
}

function clientErrorCode(status: number): string {
  if (status === 413) {
    return "payload_too_large";
  }
  if (status === 415) {
    return "unsupported_media_type";
  }
  return "bad_request";
}

export function createApp(
  repo: ProfileRepo,
  payments?: PaymentsConfig,
  inbox?: InboxRepo,
  nameChange?: NameChangeRepo,
  session?: SessionConfig,
  options?: AppOptions,
): Express {
  // Fail CLOSED: an unset or short secret disables login and every Bearer request.
  const sessionSecret = session?.secret ?? "";
  const sessionEnabled = isUsableSessionSecret(sessionSecret);
  // Task 0274 (S5). Both default to "as before": creation on, nothing recorded.
  const metrics = guardedMetrics(options?.metrics ?? noopProfileMetrics);
  const loginCreateEnabled = options?.loginCreateEnabled ?? true;
  // Task 0277. Undefined ⇒ no route, which is how every existing test and caller
  // keeps its behaviour unchanged without opting out of anything.
  const alertRelayConfig = options?.alertRelay;
  // Task 0443. Undefined ⇒ no SSH alert route (every existing test and caller unchanged).
  const sshAlertsConfig = options?.sshAlerts;
  // Task 0253. Undefined ⇒ the tenure-grant route fails closed with 503.
  const tenureGrant = options?.tenureGrant;
  // Task 0491. Undefined ⇒ the rewarded-match-xp route fails closed with 503.
  const rewardedMatchXp = options?.rewardedMatchXp;
  // Task 0325. "" ⇒ the login's signature check counts `no_secret`, nothing else.
  const playerSignatureSecret = options?.playerSignatureSecret ?? "";

  async function authorizeRequestedPattern(
    request: PlayerResolveRequest,
    playerId: string,
    vouch: ResolveVouchOutcome,
    deadline: number,
  ): Promise<PatternDecision | undefined> {
    const selection = request.requestedPattern;
    if (
      !selection ||
      vouch !== "verified" ||
      request.sessionToken === undefined
    ) {
      return undefined;
    }
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      const access = getPatternAccess(selection, options?.patternAccessPolicy);
      if (access?.kind !== "paid" || !repo.hasMappedEntitlement)
        return undefined;
      // Keep the decision bounded by the signed session even if the query stalls.
      const session = verifySessionToken(sessionSecret, request.sessionToken);
      if (session.status !== "ok") return undefined;
      const expiresAtMs = session.claims.exp * 1000;
      const remaining = deadline - performance.now();
      if (remaining <= 0) return undefined;
      const owned = await Promise.race([
        repo.hasMappedEntitlement(
          request.platform,
          request.platformUserId,
          playerId,
          access.productId,
        ),
        new Promise<boolean>((resolve) => {
          timer = setTimeout(() => resolve(false), remaining);
        }),
      ]);
      if (
        !owned ||
        performance.now() >= deadline ||
        expiresAtMs <= Date.now()
      ) {
        return undefined;
      }
      return { ...selection, productId: access.productId, expiresAtMs };
    } catch {
      // SQL errors may include private values; identity resolution still succeeds.
      log.warn(
        "POST /internal/v1/players/resolve: pattern authorization unavailable",
      );
      return undefined;
    } finally {
      clearTimeout(timer);
    }
  }

  /**
   * The ONE place every player-facing route learns who is asking (task 0012
   * owner-ruled D1; 0270 moved it onto the internal player id; 0271 put the login
   * session in front; 0273 made it the only path). The Yandex signature is checked
   * ONCE, at login (ADR-116); this carries its result from the token's `vfy` claim
   * as `verified` (task 0340), with no database read.
   *
   * The `Authorization` header decides, alone. A valid Bearer token is the caller,
   * with NO database read; an expired or invalid one is a 401; no header at all is
   * a 401 too (owner ruling D4).
   *
   * ⚠️ Task 0273 (S4), owner ruling D1: the LEGACY client-asserted `yandexPlayerId`
   * (query on GET, body otherwise) is GONE. It is not read, not parsed and not
   * looked up — a caller still sending one gets the same 401 as a caller sending
   * nothing, and `repo.findPlayerByIdentity` is no longer called by any route. Do
   * NOT reinstate it: the client's `POST /v1/login` is the only way in, and the
   * whole point is that Yandex ids never travel in a URL or a body again.
   */
  // Task 0274: ONE funnel for every 401, so no Bearer route can be added later that
  // refuses a caller without it being counted. ⛔ There are exactly two reasons —
  // `expired` and `invalid`. There is NO `legacy_fallback_used`: task 0273 deleted
  // the branch it would have counted, and S5 must not invent one.
  //
  // The metric REASON and the wire ANSWER are deliberately not the same thing
  // (owner ruling, review R9). On the wire, "no header" and "a header that did not
  // verify" are both `401 session_invalid` — a caller learns nothing either way. In
  // the metric they are `absent` and `invalid`, because folding them together buried
  // the one thing this counter exists to surface: a forged-token spike, invisible
  // inside the benign baseline of clients that have simply not logged in yet.
  // The label set stays bounded at three: absent | invalid | expired.
  const rejectCaller = (
    error: Extract<SessionErrorCode, "session_expired" | "session_invalid">,
    reason: SessionRejectedReason,
  ): CallerFailure => {
    metrics.sessionRejected(reason);
    return { status: "unauthorized", error };
  };

  const resolveCaller = async (req: Request): Promise<CallerResolution> => {
    const authorization = req.get("authorization");
    if (authorization === undefined) {
      // Benign and high-volume: a client that has not logged in yet.
      return rejectCaller("session_invalid", "absent");
    }
    if (!sessionEnabled) {
      return { status: "session_unavailable" };
    }
    if (!authorization.startsWith(BEARER_PREFIX)) {
      // A header WAS sent and it is not a Bearer token — that is `invalid`.
      return rejectCaller("session_invalid", "invalid");
    }
    const verification = verifySessionToken(
      sessionSecret,
      authorization.slice(BEARER_PREFIX.length),
    );
    if (verification.status === "ok") {
      return callerFromSession(verification.claims);
    }
    return verification.status === "expired"
      ? rejectCaller("session_expired", "expired")
      : rejectCaller("session_invalid", "invalid");
  };

  /**
   * `/reconcile`'s caller (task 0506, spec §4.5): optional, so it never refuses and
   * never counts a `session.rejected` — a logged-out page is not a rejection.
   */
  const resolveOptionalCaller = (
    req: Request,
  ): { caller: SessionCaller | null; state: ReconcileCallerState } => {
    const authorization = req.get("authorization");
    if (authorization === undefined) {
      return { caller: null, state: "none" };
    }
    if (!sessionEnabled) {
      return { caller: null, state: "session_unavailable" };
    }
    if (!authorization.startsWith(BEARER_PREFIX)) {
      return { caller: null, state: "invalid" };
    }
    const verification = verifySessionToken(
      sessionSecret,
      authorization.slice(BEARER_PREFIX.length),
    );
    if (verification.status !== "ok") {
      return {
        caller: null,
        state: verification.status === "expired" ? "expired" : "invalid",
      };
    }
    const caller = callerFromSession(verification.claims);
    return { caller, state: caller.verified ? "verified" : "unverified" };
  };

  const app = express();
  // Task 0276. Express 4 routes case-INSENSITIVELY by default; nginx's
  // `location ~* ^/internal/` allowlist in setup-profile.sh is the network half of
  // the pair InternalAuth.ts:3-7 argues for. Before this, `/INTERNAL/v1/credit`
  // missed nginx's then-case-SENSITIVE prefix location, fell through to
  // `location /`, and still routed here — leaving PROFILE_INTERNAL_TOKEN alone
  // against an unthrottled, unlogged guessing oracle. Now every case variant 404s
  // in the app too, whatever reaches it.
  //
  // ⚠️ MUST stay above the first app.use: Express 4 builds its router lazily on the
  // first route registration and reads app settings AT THAT MOMENT. Moved below
  // one, this line silently does nothing and its tests pass for the wrong reason.
  //
  // App-WIDE, and that is the owner-approved trade (2026-09-16): public routes are
  // now exact too, so `GET /HEALTH` and `POST /V1/Login` are 404. Every in-repo
  // caller uses lowercase literals. This is NOT `strict routing` — a trailing slash
  // still matches, unchanged.
  app.set("case sensitive routing", true);
  // Exactly one proxy hop (host nginx) — so req.ip is the real client for the
  // rate limiter, not nginx's address.
  app.set("trust proxy", 1);

  // ── Request timing (task 0274, S5) ─────────────────────────────────────────
  // Mounted FIRST, before express.json(), so the answers the body parser itself
  // produces (400 malformed, 413 too large, 415 unsupported) are timed too — those
  // are exactly the requests a broken or hostile client sends most of.
  //
  // ⛔ `route` is the Express ROUTE PATTERN, never req.path or req.originalUrl. A
  // path label would be unbounded (a scanner mints one time series per URL) and
  // would carry any id a caller put in the URL straight into Uptrace (ADR-113).
  // A request that matched no route is therefore ONE label value, not a thousand.
  //
  // Known nuance, accepted: a CORS preflight answered by an `app.use`-mounted
  // handler has no req.route, so it is labelled `unmatched` alongside genuine 404s.
  // Bounded and harmless; it only means `unmatched` is not by itself a scanner
  // signal.
  //
  // `finish` does NOT fire for a request the client aborted — those go uncounted.
  app.use((req, res, next) => {
    const startedAt = process.hrtime.bigint();
    res.once("finish", () => {
      const route =
        req.route === undefined
          ? UNMATCHED_ROUTE
          : `${req.baseUrl}${(req.route as { path: string }).path}`;
      const elapsedMs = Number(process.hrtime.bigint() - startedAt) / 1e6;
      metrics.httpRequest(
        route,
        req.method,
        statusClassOf(res.statusCode),
        elapsedMs,
      );
    });
    next();
  });

  app.use((req, res, next) => {
    observeResponse(req.method, req.path, res, metrics);
    next();
  });
  app.use(express.json());
  app.use(
    (
      error: unknown,
      _req: Request,
      res: Response,
      next: import("express").NextFunction,
    ) => {
      completeReason(res, "parser_rejected");
      next(error);
    },
  );

  // Liveness — dependency-free, never rate-limited (probes hit it constantly). Task 0355:
  // it also says WHICH build is running. The compose healthcheck reads the status code only.
  const build = options?.buildInfo ?? UNKNOWN_BUILD_INFO;
  app.get("/health", (_req, res) => {
    res
      .status(200)
      .json({ status: "ok", version: build.version, commit: build.commit });
  });

  // Readiness — DB-backed. 200 only when Postgres answers a trivial query; 503
  // otherwise. Distinct from /health: this is the first real DATABASE_URL consumer.
  app.get("/ready", async (_req, res) => {
    try {
      await repo.ping();
      res.status(200).json({ status: "ready" });
    } catch (error) {
      log.error(`/ready DB check failed: ${formatError(error)}`);
      res.status(503).json({ status: "not_ready" });
    }
  });

  // Client-facing profile read. Rate-limited per-IP: since task 0273 the caller must
  // hold a session token, so there is no id to enumerate here any more, but the cap
  // still bounds abuse of the read itself. A `vfy:true` caller (task 0340) gets its
  // own owner view, every other caller the equalized S1 view (0250 S3b).
  const profileReadLimiter = rateLimit({
    windowMs: 60_000,
    max: 60,
    standardHeaders: true,
    legacyHeaders: false,
  });
  // Without the CORS header the cross-origin fetch rejects and the citizenship card
  // silently degrades to a zero-XP state for every authorized player. Runs BEFORE
  // the limiter so even a 429 carries it. A Bearer GET is preflighted, so the exact
  // path also answers OPTIONS — registered on its own so a preflight never reaches
  // profileReadLimiter (and never matches the name-change sub-paths below).
  const profileCors = publicCors("GET");
  /**
   * Name-change state for the profile projection (task 0067), or undefined when
   * the feature is unwired or its lookup fails.
   *
   * The failure is DELIBERATELY swallowed rather than propagated. `GET
   * /v1/profile` drives the whole citizenship card (XP, citizen badge, buy CTA);
   * letting a newly-added secondary subsystem 500 that read would take the card
   * down over a feature the player may not even be using. The cost of degrading
   * instead is small and bounded: the card shows no pending state, and a second
   * request is refused cleanly by the DB's one-pending index (409
   * `pending_exists`) rather than silently double-writing.
   */
  const readNameChangeState = async (
    playerId: string,
  ): Promise<NameChangeState | undefined> => {
    if (nameChange === undefined) {
      return undefined;
    }
    try {
      return (await nameChange.getLatestState(playerId)) ?? undefined;
    } catch (error) {
      log.error(`name-change state lookup failed: ${formatError(error)}`);
      return undefined;
    }
  };
  /**
   * Owned durable items for the owner view (task 0496), or null = unknown:
   * payments unwired, or the read failed. Fails soft like the name-change read —
   * and it must, since a profile deploy serves this before migration 010 exists.
   */
  const readEntitlements = async (
    playerId: string,
  ): Promise<{ value: string[] | null; lookup: Lookup }> => {
    const entitlementsRepo = payments?.paymentsRepo;
    if (entitlementsRepo === undefined) {
      return { value: null, lookup: "unwired" };
    }
    try {
      const value = await entitlementsRepo.listEntitlements(playerId);
      return { value, lookup: arrayShape(value) };
    } catch (error) {
      log.error(`entitlements lookup failed: ${formatError(error)}`);
      return { value: null, lookup: "failed" };
    }
  };
  app.options("/v1/profile", profileCors);
  app.get("/v1/profile", profileCors, profileReadLimiter, async (req, res) => {
    try {
      const caller = await resolveCaller(req);
      if (sendCallerFailure(res, caller)) {
        return;
      }
      // A valid token whose player row is gone (a restore without rotating the
      // session key) is 404 — never a silently created profile.
      profileVerification(res, caller.verified);
      const profile = await repo.getProfile(caller.playerId);
      if (!profile) {
        res.status(404).json({ error: "not_found" });
        return;
      }
      // The view is chosen by the caller's own token alone (0250 S3b): its own
      // true values and paid facts when verified, the equalized S1 view otherwise.
      // Entitlements are read for every caller so the query pattern says nothing
      // about the token; only the owner view uses them.
      const name = await readNameChangeState(caller.playerId);
      const ent = await readEntitlements(caller.playerId);
      profileContext(
        res,
        caller.verified,
        profile,
        ent.lookup,
        ent.lookup === "unwired" ? "not_attempted" : "queried",
      );
      const body = profileForCaller(profile, name, caller.verified, ent.value);
      // May carry purchase facts: no cache may keep it. Set for EVERY caller — it
      // depends only on the route, so it is no paid signal.
      res.set("Cache-Control", "no-store");
      res.status(200).json(body);
    } catch (error) {
      log.error(`GET /v1/profile failed: ${formatError(error)}`);
      res.status(500).json({ error: "internal_error" });
    }
  });

  // ── Login (task 0271, S2; ADR-113; design §4) ──────────────────────────────
  // Find-or-create the player for a platform login and hand back a 24 h session
  // token. 🔓 A `vfy:false` session adds NO security: anyone asserting an id gets
  // one for it. Only a `vfy:true` session (below) says anything about ownership.
  // NO rate limiter — owner-accepted; S5's monitoring replaces it (junk profile
  // rows are the accepted, monitored risk). ⛔ Never log the platform id, the
  // player id or the token on this path.
  //
  // ── The login-creation switch (task 0274, S5) ──────────────────────────────
  // `loginCreateEnabled === false` makes this route find-only: an existing player
  // still logs in (pausing creation is not an outage), a NEW platform id gets
  // 503 `creation_paused` and NOTHING is written. This is the ONLY place the switch
  // is checked — `POST /internal/v1/players/resolve` always creates, by design: a
  // real match must stay creditable even mid-incident.
  //
  // ⚠️ Accepted, monitored risk that the switch does NOT close: anyone can open a
  // WebSocket join with a made-up Yandex id and create a player through the game
  // server. That path is slow, and alert A1 counts creations from BOTH sources.
  //
  // ── Signed player data (task 0325; S3a — ENFORCE, task 0340) ────────────────
  // An optional `signature` (Yandex's signed player data) is checked and its outcome
  // COUNTED (`geoconflict.profile.login.verification`). Outcome `ok` mints a
  // `vfy:true` session; every other outcome, or a check that throws, mints
  // `vfy:false` — NEVER a refused login. The resolve and the status are exactly as
  // without a signature; the token's `vfy` claim differs, and so does `profile`
  // (0250 S3b): the owner view for exactly the session minted `vfy:true`.
  // ⛔ Never log the signature, never persist it, never pass it to the repository.
  // `verified` is a YANDEX-only proof: a second platform must not reuse this check
  // (ADR-116 re-raise: a second login method).
  // Task 0366: a `stale` outcome also counts its age bracket
  // (`geoconflict.profile.login.verification.stale_age`) — fixed values, never the
  // raw age, and its own try/catch so it can never cost a login.
  // ADR-121 (task 0391): the window is 24 h old / 5 min ahead, and the id is checked
  // before the age, so `stale` is always the asserted player's own signature.
  app.use("/v1/login", publicCors("POST"));
  app.post("/v1/login", async (req, res) => {
    // The order below is load-bearing and asserted by tests: unavailable, then
    // malformed, then paused. Each earlier answer means strictly less work and
    // strictly less written.
    const recordLogin = (platform: MetricPlatform, outcome: LoginOutcome) =>
      metrics.loginRequest(platform, outcome);
    // Checked FIRST — before parsing and before any write — so no player is ever
    // created for a caller who cannot be given a token.
    if (!sessionEnabled) {
      // The body is not parsed yet, so the platform is genuinely not known here.
      recordLogin("unknown", "session_unavailable");
      res.status(503).json({ error: "session_unavailable" });
      return;
    }
    const parsed = LoginRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      // metricPlatform() collapses anything that is not the one allowed spelling to
      // "unknown" — the raw body value is NEVER a label (ADR-113 + cardinality).
      recordLogin(
        metricPlatform(
          (req.body as { platform?: unknown } | undefined)?.platform,
        ),
        "bad_request",
      );
      res.status(400).json({ error: "bad_request" });
      return;
    }
    const platformLabel = metricPlatform(parsed.data.platform);
    // Task 0325: count what the signature proves; since S3a (task 0340) `ok` also
    // mints a verified session. Its own try/catch — a throw here must never cost the
    // player their login, and leaves `verified` false.
    let verificationOutcome: LoginVerificationOutcome;
    let staleAgeBracket: StaleSignatureAgeBracket | undefined;
    let verified = false;
    try {
      const verification = classifyLoginSignature(
        parsed.data.signature,
        parsed.data.platformUserId,
        playerSignatureSecret,
        Date.now(),
      );
      verificationOutcome = verification.outcome;
      staleAgeBracket = verification.staleAgeBracket;
      verified = verification.verified === true;
    } catch {
      verificationOutcome = "bad_signature";
    }
    profileVerification(res, verified);
    metrics.loginVerification(verificationOutcome);
    if (staleAgeBracket !== undefined) {
      try {
        metrics.loginStaleSignatureAge(staleAgeBracket);
      } catch {
        // Never costs a login (task 0366).
      }
    }
    try {
      // Resolved by the ASSERTED id, as always. When `verified`, it equals the signed
      // id by construction (LoginVerification.ts: id checked first), so the signed id
      // never has to leave the classifier (ADR-121).
      const resolved = loginCreateEnabled
        ? await repo.resolveOrCreatePlayer(
            parsed.data.platform,
            parsed.data.platformUserId,
            "login",
          )
        : await repo.resolveExistingPlayer(
            parsed.data.platform,
            parsed.data.platformUserId,
          );
      if (resolved === null) {
        // Switch off + no player for this id. CORS is already on the route, so the
        // client can read this; task 0273's client treats ANY 503 from login as
        // fail-soft with no retry, so nothing on the client side changes for it.
        recordLogin(platformLabel, "creation_paused");
        res.status(503).json({ error: "creation_paused" });
        return;
      }
      // A brand-new player cannot have a grant row yet — no query needed.
      const tenureDone =
        !resolved.created &&
        (await repo.hasXpGrant(resolved.playerId, "tenure"));
      const name = resolved.created
        ? undefined
        : await readNameChangeState(resolved.playerId);
      const ent = !resolved.created
        ? await readEntitlements(resolved.playerId)
        : payments?.paymentsRepo === undefined
          ? { value: null, lookup: "unwired" as const }
          : { value: [], lookup: "empty" as const };
      profileContext(
        res,
        verified,
        resolved.profile,
        ent.lookup,
        ent.lookup === "unwired"
          ? "not_attempted"
          : resolved.created
            ? "created_empty"
            : "queried",
      );
      const body: LoginResponse = {
        created: resolved.created,
        // The SAME `verified` that is signed into the session below, so the
        // view and the token always agree (0250 S3b).
        profile: profileForCaller(resolved.profile, name, verified, ent.value),
        grantChecks: { tenure: tenureDone ? "done" : "pending" },
        session: signSessionToken(sessionSecret, {
          playerId: resolved.playerId,
          platform: parsed.data.platform,
          verified,
        }),
      };
      recordLogin(platformLabel, resolved.created ? "created" : "existing");
      // The body carries a credential: no cache may keep it.
      res.set("Cache-Control", "no-store");
      res.status(200).json(body);
    } catch (error) {
      recordLogin(platformLabel, "error");
      // pg error messages carry no key values (those are in `detail`, not logged),
      // and the repository's give-up message names no ids.
      log.error(`POST /v1/login failed: ${formatError(error)}`);
      res.status(500).json({ error: "internal_error" });
    }
  });

  // Internal, service-authenticated find-or-create (task 0272, S3; ADR-113). The
  // game server calls this when it first learns a creditable identity — join, a
  // late update_identity, a reconnect — and credits by the returned playerId.
  // Replaces /internal/v1/profile/upsert (removed). Source `game_server`: this
  // ALWAYS creates, independent of any login-creation switch. A playerId in this
  // internal response is allowed (ADR-113 point 3); it never reaches a client.
  // Never sets xp, citizenship, or paid flags. Never logs the display name.
  //
  // Task 0332 (ADR-124): an optional `sessionToken` — the player's own login
  // session, forwarded by the game server — is vouched for AFTER the resolve: the
  // reply's `verified` is true only for a valid, unexpired `vfy:true` session of
  // exactly the player this id resolved to. Counted once per successful resolve
  // (`geoconflict.profile.resolve.vouch`). The vouch runs in its own try/catch: a
  // throw answers `verified:false`, counts `invalid`, and never costs the resolve.
  // ⛔ Never log the token, never pass it to the repository. A malformed token is
  // already `undefined` from the schema, so it still answers 200.
  app.post("/internal/v1/players/resolve", internalAuth, async (req, res) => {
    const patternDeadline = performance.now() + PATTERN_AUTHORIZATION_BUDGET_MS;
    const parsed = PlayerResolveRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "bad_request" });
      return;
    }
    try {
      const resolved = await repo.resolveOrCreatePlayer(
        parsed.data.platform,
        parsed.data.platformUserId,
        "game_server",
      );
      let vouch: ResolveVouchOutcome;
      try {
        vouch = vouchForSession(sessionSecret, parsed.data.sessionToken, {
          playerId: resolved.playerId,
          platform: parsed.data.platform,
        });
      } catch {
        // A fixed line: no error text, which could in principle quote the token.
        log.warn(
          "POST /internal/v1/players/resolve: session vouch threw; answered verified:false",
        );
        vouch = "invalid";
      }
      metrics.resolveVouch(vouch);
      const body: PlayerResolveResponse = {
        playerId: resolved.playerId,
        isCitizen: resolved.profile.is_citizen,
        // Task 0322: the approved display name (null when none, or cleared by
        // task 0314), so the game server can show it to other players. Sent
        // whatever the citizen status. Already in the row this read returned —
        // no extra query. The game server re-checks it against the join rule.
        displayName: resolved.profile.display_name,
        verified: vouch === "verified",
      };
      const patternDecision = await authorizeRequestedPattern(
        parsed.data,
        resolved.playerId,
        vouch,
        patternDeadline,
      );
      if (patternDecision) body.patternDecision = patternDecision;
      res.status(200).json(body);
    } catch (error) {
      // No player or platform id in the line (ADR-113 / design §6).
      log.error(
        `POST /internal/v1/players/resolve failed: ${formatError(error)}`,
      );
      res.status(500).json({ error: "internal_error" });
    }
  });

  // Internal, service-authenticated batch crediting, keyed by `(game_id, player_id)`
  // since task 0272. Each item is credited in its own transaction (in the repo), so
  // one bad item never rolls back the others; per-item status lets the caller retry
  // safely (idempotent). No identity lookup: the game server already holds the id.
  app.post("/internal/v1/credit", internalAuth, async (req, res) => {
    const parsed = CreditBatchRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "bad_request" });
      return;
    }
    const results: CreditResult[] = [];
    for (const item of parsed.data.credits) {
      try {
        // The wire contract stays status-only: `citizenshipNewlyGranted` has no
        // consumer on the game server (the client detects the grant by re-fetching
        // the profile — task 0017), and the earned-inbox trigger fires inside the
        // repository's post-commit seam, not here. A player erased in between is
        // the repository's `no_profile` (foreign-key violation).
        const outcome = await repo.creditMatchXp(
          item.gameId,
          item.playerId,
          item.xpAwarded,
        );
        results.push({
          gameId: item.gameId,
          playerId: item.playerId,
          status: outcome.status,
        });
      } catch (error) {
        // No player or platform id in the line (ADR-113 / design §6).
        log.error(`credit failed for ${item.gameId}: ${formatError(error)}`);
        results.push({
          gameId: item.gameId,
          playerId: item.playerId,
          status: "error",
        });
      }
    }
    res.status(200).json({ results });
  });

  // ── Alert relay (task 0277) ────────────────────────────────────────────────
  // ⛔ NOT behind internalAuth: the secret arrives in the JSON BODY, not in an
  // Authorization header, because Uptrace 2.0.2 provably cannot send a custom header
  // (its webhook request carries exactly User-Agent and Content-Type). Everything
  // else — the limiter, the secret compare, the status contract — lives in
  // AlertRelay.ts, which is also where the 401/403/404 channel-disable trap is
  // documented. Two lines here by design.
  if (alertRelayConfig !== undefined) {
    const relay = createAlertRelay(alertRelayConfig, metrics);
    app.post(ALERT_WEBHOOK_PATH, relay.limiter, relay.handler);
  }

  // ── SSH security alerts (task 0443) ────────────────────────────────────────
  // Each box's ssh-alerts.sh agent posts here with its own bearer token
  // (PROFILE_SSH_ALERT_TOKEN — NOT internalAuth, which is tied to PROFILE_INTERNAL_TOKEN).
  // Ordinary status codes on purpose; everything else lives in SshAlerts.ts.
  if (sshAlertsConfig !== undefined) {
    const sshAlerts = createSshAlertsRoute(sshAlertsConfig);
    app.post(SSH_ALERTS_PATH, sshAlerts.limiter, sshAlerts.handler);
  }

  // ── Yandex payments (task 0019) ────────────────────────────────────────────
  // Cross-origin JSON POSTs from the game origin ⇒ preflighted. publicCors is
  // scoped to /v1/payments/* ONLY — never /internal/* — and mounted before the
  // limiter (see publicCors).
  // Stricter than the profile read: purchases are rare, enumeration/abuse isn't.
  const paymentsLimiter = rateLimit({
    windowMs: 60_000,
    max: 20,
    standardHeaders: true,
    legacyHeaders: false,
  });
  // Fail CLOSED: without a configured secret nothing can be verified, so every
  // payments route (including /intent, which creates DB rows) is disabled.
  const paymentsSecret = payments?.yandexPaymentsSecret ?? "";
  const consumePermanent = payments?.consumePermanent ?? false;
  // Task 0506 (spec §4.7): shadow measurement, labels only. Returns the bracket for
  // the route's one log line.
  const recordPayloadShadow = (
    route: PaymentsShadowRoute,
    verified: VerifiedPayload,
  ): string => {
    const bracket = payloadIssuedAtBracket(
      verified.issuedAt,
      verified.issuedAtPresent,
      Date.now(),
    );
    metrics.paymentsPayloadIssuedAt(route, bracket);
    for (const purchase of verified.purchases) {
      metrics.paymentsEntryStatus(route, entryStatusLabel(purchase.status));
    }
    return bracket;
  };
  // Captured once so the handlers below stay free of non-null assertions; the
  // paymentsEnabled middleware guarantees they never run without a config.
  const paymentsRepo = payments?.paymentsRepo;
  const paymentsEnabled: RequestHandler = (_req, res, next) => {
    if (paymentsRepo === undefined || paymentsSecret.length === 0) {
      completeReason(res, "unavailable");
      res.status(503).json({ error: "payments_unavailable" });
      return;
    }
    next();
  };
  app.use("/v1/payments", publicCors("POST"), paymentsLimiter, paymentsEnabled);

  // Handlers are only registered with a live repo; without one the
  // paymentsEnabled middleware above 503s every /v1/payments request.
  if (paymentsRepo !== undefined) {
    // Create a purchase intent BEFORE the payment frame opens. The caller (since
    // task 0273: a session token, and nothing else — same trust level ADR-103
    // accepted for crediting) is only who the intent is FOR; the GRANT is bound to
    // the Yandex-signed payload via developerPayload → intent row, so the worst
    // abuse is paying real money to gift citizenship to a chosen id. `verified` is
    // read only for a durable item, to refuse one the caller owns (task 0496,
    // `intentRefusal`); citizenship never reads it. A token for a player that no
    // longer exists hits the FK — 404 (0271).
    app.post("/v1/payments/yandex/intent", async (req, res) => {
      const parsed = PurchaseIntentRequestSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: "bad_request" });
        return;
      }
      try {
        const caller = await resolveCaller(req);
        if (sendCallerFailure(res, caller)) {
          return;
        }
        const productId = parsed.data.productId;
        const { kind, saleEnabled } = PRODUCT_DEFINITIONS[productId];
        if (!saleEnabled) {
          res.status(403).json({ error: "product_unavailable" });
          return;
        }
        // A read error falls to the 500 below: no intent, so fail closed.
        const isOwned =
          caller.verified && kind === "durable_item"
            ? (await paymentsRepo.listEntitlements(caller.playerId)).includes(
                productId,
              )
            : false;
        const refusal = intentRefusal(kind, isOwned, caller.verified);
        if (refusal !== null) {
          res.status(409).json({ error: refusal });
          return;
        }
        const intentId = await paymentsRepo.createIntent(
          caller.playerId,
          productId,
        );
        res.status(200).json({ intentId });
      } catch (error) {
        if (isForeignKeyViolation(error)) {
          res.status(404).json({ error: "not_found" });
          return;
        }
        log.error(
          `POST /v1/payments/yandex/intent failed: ${formatError(error)}`,
        );
        res.status(500).json({ error: "internal_error" });
      }
    });

    // Complete a purchase: verify the Yandex HMAC, then grant. The idempotency
    // check runs BEFORE the intent-open check on purpose: an interrupted-consume
    // retry (grant done, intent used, consume failed) must return success + the
    // token again — not "intent_used".
    app.post("/v1/payments/yandex/complete", async (req, res) => {
      const parsed = PurchaseCompleteRequestSchema.safeParse(req.body);
      if (!parsed.success) {
        completeReason(res, "bad_request");
        res.status(400).json({ error: "bad_request" });
        return;
      }
      const verified = verifySignedPayload(
        parsed.data.signature,
        paymentsSecret,
      );
      if (verified === null) {
        completeReason(res, "invalid_signature");
        res.status(400).json({ error: "invalid_signature" });
        return;
      }
      // Task 0309: which HMAC construction real purchases match. The label only
      // (a fixed two-value union) — never the signature, the signed string, the
      // payload, the token or the secret. Logged before the count check: the
      // question is about the signature, not the grant.
      log.info(
        `yandex purchase signature verified (complete): construction=${verified.construction}`,
      );
      const issuedAtBracket = recordPayloadShadow("complete", verified);
      log.info(
        `yandex purchase payload shadow (complete): issued_at=${issuedAtBracket} statuses=${statusCounts(verified.purchases)}`,
      );
      if (verified.purchases.length !== 1) {
        completeReason(res, "invalid_entry_count");
        res.status(400).json({ error: "invalid_signature" });
        return;
      }
      const purchase = verified.purchases[0];
      try {
        const processed = await paymentsRepo.getProcessedPurchase(
          purchase.purchaseToken,
        );
        if (processed !== null) {
          completeReason(res, "replay");
          res.status(200).json({
            success: true,
            purchaseToken: purchase.purchaseToken,
            consume: mayConsume(processed.productId, consumePermanent),
          });
          return;
        }
        const intentId = purchase.developerPayload;
        if (intentId === null || !UUID_RE.test(intentId)) {
          completeReason(res, "unmapped_payload");
          res.status(409).json({ error: "unknown_intent" });
          return;
        }
        const intent = await paymentsRepo.findIntent(intentId);
        if (intent === null) {
          completeReason(res, "unknown_intent");
          res.status(409).json({ error: "unknown_intent" });
          return;
        }
        if (intent.productId !== purchase.productId) {
          completeReason(res, "product_mismatch");
          res.status(409).json({ error: "product_mismatch" });
          return;
        }
        if (intent.usedAt !== null) {
          // Same intent, DIFFERENT token (a replayed token returns above):
          // /complete refuses it here, but this is NOT a system-wide
          // guarantee — /reconcile below deliberately grants any-state
          // intents so interrupted purchases still land (accepted residual,
          // see the task's review.md). Each token is still a real paid
          // purchase and flags are idempotent, so no entitlement is gained.
          completeReason(res, "intent_used");
          res.status(409).json({ error: "intent_used" });
          return;
        }
        const outcome = await paymentsRepo.grantPaidPurchase(
          {
            purchaseToken: purchase.purchaseToken,
            productId: purchase.productId,
            playerId: intent.playerId,
            intentId: intent.id,
            rawPayload: verified.rawPayload,
          },
          "complete",
        );
        // already_processed here = a parallel /reconcile won the token race;
        // like the replay above, the field is left out rather than guessed.
        completeReason(
          res,
          outcome.status === "granted" ? "granted" : "already_processed_race",
        );
        res.status(200).json({
          success: true,
          purchaseToken: purchase.purchaseToken,
          ...(outcome.status === "granted"
            ? { becamePaidCitizen: outcome.becamePaidCitizen }
            : {}),
          consume: mayConsume(purchase.productId, consumePermanent),
        });
      } catch (error) {
        log.error(
          `POST /v1/payments/yandex/complete failed: ${formatError(error)}`,
        );
        completeReason(res, "error");
        res.status(500).json({ error: "internal_error" });
      }
    });

    // Session-start reconciliation: verify the signed getPurchases() output and
    // grant anything still unprocessed, idempotently. `processedTokens` is every
    // token granted or already held, unchanged for clients older than 0506; the
    // 0506 lists say what was granted now, what may be consumed, and which products
    // a different profile than the VERIFIED caller holds (ADR-126). Entries whose
    // developerPayload maps to no known intent are logged (token prefix only) and
    // skipped: nothing is ever granted off an unmapped payload. An entry that
    // throws is logged and skipped too, so one bad entry cannot strand the rest.
    // Nothing here moves or revokes a purchase, and an absent one changes nothing.
    app.post("/v1/payments/yandex/reconcile", async (req, res) => {
      const parsed = PurchaseReconcileRequestSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: "bad_request" });
        return;
      }
      const verified = verifySignedPayload(
        parsed.data.signature,
        paymentsSecret,
      );
      if (verified === null) {
        res.status(400).json({ error: "invalid_signature" });
        return;
      }
      // Task 0309: the label only — never the signature, the signed string, the
      // payload, a token or the secret (see /complete above).
      log.info(
        `yandex purchase signature verified (reconcile): construction=${verified.construction}`,
      );
      const issuedAtBracket = recordPayloadShadow("reconcile", verified);
      const { caller, state: callerState } = resolveOptionalCaller(req);
      const supportsPatterns = parsed.data.supportsTerritoryPatterns === true;
      metrics.paymentsReconcileCaller(callerState);

      const processedTokens: string[] = [];
      const grantedTokens: string[] = [];
      const grantedProductIds = new Set<PaymentProductId>();
      const productOfToken = new Map<string, string>();
      const heldElsewhere = new Set<PaymentProductId>();
      const outcomeCounts = new Map<ReconcileEntryOutcome, number>();
      const countOutcome = (outcome: ReconcileEntryOutcome) => {
        metrics.paymentsReconcileEntry(outcome);
        outcomeCounts.set(outcome, (outcomeCounts.get(outcome) ?? 0) + 1);
      };
      const markProcessed = (purchaseToken: string, productId: string) => {
        processedTokens.push(purchaseToken);
        productOfToken.set(purchaseToken, productId);
      };
      const skip = (
        purchase: VerifiedPurchase,
        reason: "unmapped_payload" | "unknown_intent" | "product_mismatch",
      ) => {
        countOutcome(`skip_${reason}`);
        log.warn(
          `reconcile skip (${reason}): token=${purchase.purchaseToken.slice(0, 8)}…`,
        );
      };
      // Evidence only (spec §6.2): never moves anything, and its own catch keeps a
      // failed write out of failedCount and the answer.
      const noteHeldElsewhere = async (
        purchase: VerifiedPurchase,
        productId: string,
        holderPlayerId: string,
        verifiedCaller: SessionCaller,
      ) => {
        if (
          !Object.prototype.hasOwnProperty.call(PRODUCT_DEFINITIONS, productId)
        ) {
          return;
        }
        const knownProductId = productId as PaymentProductId;
        if (!isPermanentProductKind(PRODUCT_DEFINITIONS[knownProductId].kind)) {
          return;
        }
        heldElsewhere.add(knownProductId);
        try {
          await paymentsRepo.recordHolderSighting({
            purchaseToken: purchase.purchaseToken,
            holderPlayerId,
            seenPlayerId: verifiedCaller.playerId,
            payloadIssuedAt: plausibleIssuedAt(verified.issuedAt, Date.now()),
          });
        } catch (error) {
          const name = error instanceof Error ? error.name : typeof error;
          log.error(`reconcile holder sighting failed: ${name}`);
        }
      };
      let failedCount = 0;
      for (const purchase of verified.purchases) {
        try {
          const processed = await paymentsRepo.getProcessedPurchase(
            purchase.purchaseToken,
          );
          if (processed !== null) {
            markProcessed(purchase.purchaseToken, processed.productId);
            const held = classifyHeld(processed.playerId, caller);
            countOutcome(held);
            if (held === "held_elsewhere_verified" && caller !== null) {
              await noteHeldElsewhere(
                purchase,
                processed.productId,
                processed.playerId,
                caller,
              );
            }
            continue;
          }
          const intentId = purchase.developerPayload;
          if (intentId === null || !UUID_RE.test(intentId)) {
            skip(purchase, "unmapped_payload");
            continue;
          }
          const intent = await paymentsRepo.findIntent(intentId);
          if (intent === null) {
            skip(purchase, "unknown_intent");
            continue;
          }
          if (intent.productId !== purchase.productId) {
            skip(purchase, "product_mismatch");
            continue;
          }
          // Any intent state: reconcile exists precisely to land purchases whose
          // /complete never arrived — grantPaidPurchase is idempotent by token.
          const outcome = await paymentsRepo.grantPaidPurchase(
            {
              purchaseToken: purchase.purchaseToken,
              productId: purchase.productId,
              playerId: intent.playerId,
              intentId: intent.id,
              rawPayload: verified.rawPayload,
            },
            "reconcile",
          );
          if (outcome.status !== "granted") {
            const winner = await paymentsRepo.getProcessedPurchase(
              purchase.purchaseToken,
            );
            if (winner === null) {
              throw new Error("reconcile race winner missing");
            }
            markProcessed(purchase.purchaseToken, winner.productId);
            countOutcome("already_processed_race");
            if (
              caller !== null &&
              classifyHeld(winner.playerId, caller) ===
                "held_elsewhere_verified"
            ) {
              await noteHeldElsewhere(
                purchase,
                winner.productId,
                winner.playerId,
                caller,
              );
            }
            continue;
          }
          markProcessed(purchase.purchaseToken, purchase.productId);
          grantedTokens.push(purchase.purchaseToken);
          const product = PaymentProductIdSchema.safeParse(purchase.productId);
          if (product.success) grantedProductIds.add(product.data);
          countOutcome("granted");
          // Owner-approved deviation 3: granted to the profile that started the
          // purchase while another verified profile is calling — tell it now, or
          // its page keeps offering Buy and it could pay twice.
          if (
            caller !== null &&
            caller.verified &&
            caller.playerId !== intent.playerId
          ) {
            await noteHeldElsewhere(
              purchase,
              purchase.productId,
              intent.playerId,
              caller,
            );
          }
        } catch (error) {
          failedCount += 1;
          countOutcome("failed");
          log.error(
            `reconcile entry failed: token=${purchase.purchaseToken.slice(0, 8)}… ${formatError(error)}`,
          );
        }
      }
      const consumeTokens = processedTokens.filter((token) =>
        mayConsume(productOfToken.get(token) ?? "", consumePermanent),
      );
      // Labels and counts only — never a token, payload, id or signature.
      log.info(
        `yandex purchase payload shadow (reconcile): caller=${callerState} issued_at=${issuedAtBracket} statuses=${statusCounts(verified.purchases)} outcomes=${formatCounts(outcomeCounts)}`,
      );
      // Older clients understand citizenship only and may consume processedTokens.
      const supportsProduct = (productId: string | undefined) =>
        supportsPatterns ||
        productId === "citizenship" ||
        !Object.prototype.hasOwnProperty.call(
          PRODUCT_DEFINITIONS,
          productId ?? "",
        );
      res.status(200).json({
        processedTokens: processedTokens.filter((token) =>
          supportsProduct(productOfToken.get(token)),
        ),
        grantedTokens,
        ...(supportsPatterns
          ? { grantedProductIds: [...grantedProductIds] }
          : {}),
        consumeTokens: consumeTokens.filter((token) =>
          supportsProduct(productOfToken.get(token)),
        ),
        heldElsewhere: [...heldElsewhere].filter(supportsProduct),
        ...(failedCount > 0 ? { failedCount } : {}),
      });
    });
  }

  // ── Personal inbox (task 0012) ─────────────────────────────────────────────
  // Player-facing reads/writes are cross-origin (game origin → api.*); PATCH+JSON
  // and any Bearer request are preflighted. publicCors is scoped to /v1/messages
  // ONLY — never /internal/* — and mounted before the limiter (see publicCors).
  // Without an inbox repository (tests / tools) the player routes fail closed.
  const inboxEnabled: RequestHandler = (_req, res, next) => {
    if (inbox === undefined) {
      res.status(503).json({ error: "inbox_unavailable" });
      return;
    }
    next();
  };
  // The profile-read limiter is SHARED (owner-ruled D1): the card's profile
  // fetch + the inbox fetch + bell-open refetches sit far under 60/min.
  app.use(
    "/v1/messages",
    publicCors("GET, PATCH"),
    profileReadLimiter,
    inboxEnabled,
  );

  if (inbox !== undefined) {
    // A citizen's messages, newest first. 403 `not_citizen` covers BOTH a
    // non-citizen and a missing profile (the gate runs in SQL on every call,
    // never on client-side citizenship state).
    app.get("/v1/messages", async (req, res) => {
      try {
        const caller = await resolveCaller(req);
        if (sendCallerFailure(res, caller)) {
          return;
        }
        const outcome = await inbox.listMessages(caller.playerId);
        if (outcome.status === "not_citizen") {
          res.status(403).json({ error: "not_citizen" });
          return;
        }
        // Projected at the route, never in InboxRepository: the true stored keys
        // for a verified caller (0250 S3b), the equalized S1 list for any other.
        // May name a purchase: no cache may keep it (every caller — no signal).
        res.set("Cache-Control", "no-store");
        res.status(200).json({
          messages: inboxMessagesForCaller(outcome.messages, caller.verified),
        });
      } catch (error) {
        log.error(`GET /v1/messages failed: ${formatError(error)}`);
        res.status(500).json({ error: "internal_error" });
      }
    });

    // Mark all (no `ids`) or specific messages read. Scoped in SQL to the
    // caller's own id; idempotent, so a re-open is a harmless no-op.
    //
    // Equalized (task 0250 S1, review R2): `updated` counts only messages the
    // caller can SEE in `GET /v1/messages`. A citizenship message the list hides
    // (a second one ⇒ at least one purchase) is never counted by mark-all and
    // never confirmed by id — a hidden id answers like a foreign one, 0. Mark-all
    // still marks the hidden rows read, in a call whose count is discarded; the
    // hidden-ids call is made even when there are none, so the number of queries
    // does not depend on paid state either. Mark-all covers the messages listed
    // here, so one that arrives mid-request is left for the next open to show.
    //
    // A VERIFIED caller (0250 S3b) sees every one of its own messages, so nothing
    // is hidden from it: `updated` counts all of its own unread rows. The query
    // pattern is the same for both views.
    app.patch("/v1/messages/read", async (req, res) => {
      const parsed = MarkReadRequestSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: "bad_request" });
        return;
      }
      try {
        const caller = await resolveCaller(req);
        if (sendCallerFailure(res, caller)) {
          return;
        }
        const listed = await inbox.listMessages(caller.playerId);
        if (listed.status === "not_citizen") {
          res.status(403).json({ error: "not_citizen" });
          return;
        }
        const hiddenIds = caller.verified
          ? new Set<number>()
          : hiddenInboxMessageIds(listed.messages);
        let visibleIds: number[];
        if (parsed.data.ids === undefined) {
          await inbox.markRead(caller.playerId, [...hiddenIds]);
          visibleIds = inboxMessagesForCaller(listed.messages, caller.verified)
            .filter((message) => message.readAt === null)
            .map((message) => message.id);
        } else if (caller.verified) {
          visibleIds = parsed.data.ids;
        } else {
          // A hidden row may be absent from the capped list or arrive later.
          // Only positively visible IDs may reach the counted UPDATE.
          const allowedIds = new Set(
            inboxMessagesForCaller(listed.messages, false).map(
              (message) => message.id,
            ),
          );
          visibleIds = parsed.data.ids.filter((id) => allowedIds.has(id));
        }
        const outcome = await inbox.markRead(caller.playerId, visibleIds);
        if (outcome.status === "not_citizen") {
          res.status(403).json({ error: "not_citizen" });
          return;
        }
        res.status(200).json({ updated: outcome.updated });
      } catch (error) {
        log.error(`PATCH /v1/messages/read failed: ${formatError(error)}`);
        res.status(500).json({ error: "internal_error" });
      }
    });
  }

  // Internal, service-authenticated send — the brief's "POST /admin/player-message"
  // (path per owner-ruled D2). Called by server-side flows (today: the
  // citizenship seams send DIRECTLY through InboxRepository, not over HTTP; the
  // name-change task will call this endpoint or the repo) and for manual /
  // admin sends. Two auth layers: nginx `location /internal/` IP allowlist +
  // this bearer token (InternalAuth.ts). Never CORS-enabled.
  //
  //   Request (JSON) — addressed by the INTERNAL playerId (a uuid, task 0270), never
  //   a Yandex id. An operator holding only a Yandex id looks the player up first
  //   (player_identities on the box). EITHER a template OR literal content:
  //     { "playerId": "…", "templateKey": "citizenship_earned",
  //       "templateParams": { "name": "…" } }          // rendered client-side, localised
  //     { "playerId": "…", "title": "…", "body": "…" }   // literal, ≤200 / ≤4000 chars
  //   Responses: 200 { "id": <message id> } · 400 bad_request (schema / not a uuid /
  //   neither template nor title+body) · 401 unauthorized · 404 no_profile (no
  //   players row for that id) ·
  //   503 inbox_unavailable · 500 internal_error.
  //   Example:
  //     curl -sS -X POST "$PROFILE_API_URL/internal/v1/messages/send" \
  //       -H "Authorization: Bearer $PROFILE_INTERNAL_TOKEN" \
  //       -H "Content-Type: application/json" \
  //       -d '{"playerId":"<player uuid>","title":"Hello","body":"Welcome aboard."}'
  app.post("/internal/v1/messages/send", internalAuth, async (req, res) => {
    if (inbox === undefined) {
      res.status(503).json({ error: "inbox_unavailable" });
      return;
    }
    const parsed = SendMessageRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "bad_request" });
      return;
    }
    try {
      const outcome = await inbox.sendMessage(parsed.data);
      if (outcome.status === "no_profile") {
        res.status(404).json({ error: "no_profile" });
        return;
      }
      res.status(200).json({ id: outcome.id });
    } catch (error) {
      // Never log the message body — only the failure.
      log.error(
        `POST /internal/v1/messages/send failed: ${formatError(error)}`,
      );
      res.status(500).json({ error: "internal_error" });
    }
  });

  // ── Citizen name change (task 0067) ────────────────────────────────────────
  // Player-facing JSON POSTs from the game origin ⇒ preflighted. publicCors is
  // scoped to the /v1/profile/name-change-* paths listed below ONLY — never
  // /internal/*, and mounted per path rather than on /v1/profile (whose exact path
  // has its own).
  const nameChangeCors = publicCors("POST");
  // Stricter than the shared 60/min profile-read limiter — a name change is a
  // rare, human-paced action — but deliberately NOT as tight as it first looks
  // like it should be. Two facts set the number:
  //   * This is per-IP, and Russian mobile carriers CGNAT thousands of players
  //     behind one address. Rejected probes (403/400) burn the same budget, so
  //     too low a cap locks real citizens out for a minute over someone else's
  //     traffic.
  //   * Operator Telegram spam is NOT bounded by this limiter anyway — it is
  //     bounded by the one-pending partial unique index: a second request from
  //     the same player 409s WITHOUT inserting or notifying. So the notification
  //     volume is capped by distinct citizen accounts, not by request rate.
  // 30/min therefore stays 2x stricter than the profile read while leaving a
  // shared-IP citizen room to submit, mistype, retry and cancel.
  const nameChangeLimiter = rateLimit({
    windowMs: 60_000,
    max: 30,
    standardHeaders: true,
    legacyHeaders: false,
  });
  // Without a repository (tests / tools) the player routes fail closed — the
  // `inboxEnabled` pattern.
  const nameChangeEnabled: RequestHandler = (_req, res, next) => {
    if (nameChange === undefined) {
      res.status(503).json({ error: "name_change_unavailable" });
      return;
    }
    next();
  };
  for (const path of [
    "/v1/profile/name-change-request",
    "/v1/profile/name-change-cancel",
    "/v1/profile/name-change-dismiss",
  ]) {
    app.use(path, nameChangeCors, nameChangeLimiter, nameChangeEnabled);
  }

  if (nameChange !== undefined) {
    // Submit a request. 403 `not_citizen` covers BOTH a non-citizen and a
    // missing profile — the gate runs in SQL on every call, never on
    // client-side citizenship state (brief step 1: a direct POST from a
    // non-citizen must be rejected server-side).
    app.post("/v1/profile/name-change-request", async (req, res) => {
      const parsed = NameChangeRequestSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: "bad_request" });
        return;
      }
      try {
        const caller = await resolveCaller(req);
        if (sendCallerFailure(res, caller)) {
          return;
        }
        const outcome = await nameChange.requestNameChange(
          caller.playerId,
          parsed.data.requestedName,
        );
        switch (outcome.status) {
          case "not_citizen":
            res.status(403).json({ error: "not_citizen" });
            return;
          case "invalid":
            // 400 + the broken rule, so the card can show the SAME message the
            // in-game username input shows for that rule.
            res
              .status(400)
              .json({ error: "invalid", violation: outcome.violation });
            return;
          case "name_taken":
            res.status(409).json({ error: "name_taken" });
            return;
          case "pending_exists":
            res.status(409).json({ error: "pending_exists" });
            return;
          default:
            res.status(200).json({ status: "ok" });
            return;
        }
      } catch (error) {
        log.error(
          `POST /v1/profile/name-change-request failed: ${formatError(error)}`,
        );
        res.status(500).json({ error: "internal_error" });
      }
    });

    // Withdraw your OWN pending request (owner amendment 2). It was what made the
    // ADR-103 client-asserted-id posture survivable here (anyone who knew a
    // citizen's non-secret id could park a pending request the victim could never
    // clear). Task 0273 removed that id path, so the griefing vector now needs a
    // token minted for the victim's own Yandex id — but the self-service cancel
    // stays: it is still the only way to clear a request you did not want.
    app.post("/v1/profile/name-change-cancel", async (req, res) => {
      const parsed = NameChangeCancelRequestSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: "bad_request" });
        return;
      }
      try {
        const caller = await resolveCaller(req);
        if (sendCallerFailure(res, caller)) {
          return;
        }
        const outcome = await nameChange.cancelNameChange(caller.playerId);
        if (outcome.status === "not_citizen") {
          res.status(403).json({ error: "not_citizen" });
          return;
        }
        if (outcome.status === "no_pending") {
          res.status(404).json({ error: "no_pending" });
          return;
        }
        res.status(200).json({ status: "ok" });
      } catch (error) {
        log.error(
          `POST /v1/profile/name-change-cancel failed: ${formatError(error)}`,
        );
        res.status(500).json({ error: "internal_error" });
      }
    });

    // Hide your OWN declined request from the card (task 0314, owner ruling
    // Q1). Remembered on the server, so it is hidden on every device; only the
    // newest row, and only while it is a decline, can be hidden (see
    // NameChangeRepository.dismissRejection). Hiding twice is still 200.
    //   Responses: 200 { "status": "ok" } · 400 bad_request · 401/503 session
    //   failures · 403 not_citizen · 500 internal_error.
    app.post("/v1/profile/name-change-dismiss", async (req, res) => {
      const parsed = NameChangeDismissRequestSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: "bad_request" });
        return;
      }
      try {
        const caller = await resolveCaller(req);
        if (sendCallerFailure(res, caller)) {
          return;
        }
        const outcome = await nameChange.dismissRejection(caller.playerId);
        if (outcome.status === "not_citizen") {
          res.status(403).json({ error: "not_citizen" });
          return;
        }
        res.status(200).json({ status: "ok" });
      } catch (error) {
        log.error(
          `POST /v1/profile/name-change-dismiss failed: ${formatError(error)}`,
        );
        res.status(500).json({ error: "internal_error" });
      }
    });
  }

  // Internal, service-authenticated moderation decision — the brief's "minimal
  // admin endpoint", same PROFILE_INTERNAL_TOKEN posture as /internal/v1/credit.
  // No moderation UI exists by owner ruling (a); the operator is notified of new
  // pending requests over Telegram and decides by pasting that message's Approve or
  // Reject line ON THE PROFILE BOX: it runs `npm run name-change:decide` inside the
  // running profile-api container, which posts here on 127.0.0.1 with the container's
  // own token (task 0312; src/profile-server/decideNameChange.ts; runbook:
  // ai-agents/knowledge-base/name-change-digest-runbook.md). Nginx allows /internal/
  // only from the game and monitoring boxes (task 0276), so a laptop curl gets 403 —
  // correct, keep it. Never CORS-enabled.
  //
  //   Request (JSON) — addressed by the INTERNAL playerId (a uuid, task 0270), which
  //   is what the Telegram notification carries; Yandex ids no longer go there:
  //     { "playerId": "…", "decision": "approve", "expectedName": "…" }
  //     { "playerId": "…", "decision": "reject", "reason": "…" }  // reason REQUIRED
  //     { "playerId": "…", "decision": "clear", "expectedName": "…", "reason": "…" }
  //   `clear` (task 0314) removes the player's APPROVED name — it is not a decision
  //   on a pending request, and a pending request is left alone. Both the reason
  //   and `expectedName` are REQUIRED for it, and `expectedName` is bound to the
  //   player's CURRENT name. Clear answers: 200 { "status": "ok" } · 404
  //   no_custom_name (the player has no name to remove) · 409 name_mismatch
  //   carrying `current_name` (nothing was changed) · plus the 400/401/503/500
  //   below. The command's form is in the runbook, "Removing an approved name".
  //   `expectedName` is OPTIONAL on the wire but is what the Telegram notification's
  //   ready-to-paste commands send (the decide command refuses to run without it),
  //   and it is what makes deciding from that message safe — see
  //   NameChangeContract. Omitting it decides on whatever is pending right now,
  //   which is the pre-existing behavior.
  //   Responses: 200 { "status": "ok" } · 400 bad_request (schema, not a uuid, or a
  //   reject with no/blank reason) · 401 unauthorized · 404 no_pending · 409 name_taken
  //   (the name was claimed between request and approval — the request stays
  //   PENDING and can be retried or rejected) · 409 name_mismatch (the pending
  //   name is not the one you passed; nothing was applied, and the response
  //   carries `pending_name` so the command can be re-issued) · 503
  //   name_change_unavailable · 500 internal_error.
  //   Example (on the profile box; the Telegram message carries both lines ready-made):
  //     docker compose -f <profile dir>/docker-compose.yml exec -T \
  //       -e NAME_CHANGE_DECISION='{"playerId":"<player uuid>","decision":"reject","expectedName":"<name>"}' \
  //       -e NAME_CHANGE_REASON='<reason>' profile-api npm run -s name-change:decide
  app.post(
    "/internal/v1/name-change/decide",
    internalAuth,
    async (req, res) => {
      if (nameChange === undefined) {
        res.status(503).json({ error: "name_change_unavailable" });
        return;
      }
      const parsed = NameChangeDecisionRequestSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: "bad_request" });
        return;
      }
      const request = parsed.data;
      if (request.decision === "clear") {
        try {
          // The schema guarantees both for a clear; `?? ""` only satisfies the
          // types (an empty expectedName can never match a set name).
          const outcome = await nameChange.clearDisplayName(
            request.playerId,
            request.expectedName ?? "",
            request.reason ?? "",
          );
          if (outcome.status === "no_custom_name") {
            res.status(404).json({ error: "no_custom_name" });
            return;
          }
          if (outcome.status === "name_mismatch") {
            // Same reasoning as pending_name below: internal-auth'd, and the
            // player's current name is already public.
            res.status(409).json({
              error: "name_mismatch",
              current_name: outcome.currentName,
            });
            return;
          }
          res.status(200).json({ status: "ok" });
        } catch (error) {
          // Never log the operator's reason text or the name — only the failure.
          log.error(
            `POST /internal/v1/name-change/decide (clear) failed: ${formatError(error)}`,
          );
          res.status(500).json({ error: "internal_error" });
        }
        return;
      }
      try {
        const outcome = await nameChange.decideNameChange(
          request.playerId,
          request.decision,
          request.reason,
          request.expectedName,
        );
        if (outcome.status === "no_pending") {
          res.status(404).json({ error: "no_pending" });
          return;
        }
        if (outcome.status === "name_taken") {
          res.status(409).json({ error: "name_taken" });
          return;
        }
        if (outcome.status === "name_mismatch") {
          // The pending name rides along: this route is internal-auth'd, and the
          // string is already public on GET /v1/profile, so it leaks nothing and
          // saves the operator a second lookup.
          res.status(409).json({
            error: "name_mismatch",
            pending_name: outcome.pendingName,
          });
          return;
        }
        res.status(200).json({ status: "ok" });
      } catch (error) {
        // Never log the operator's reason text — only the failure.
        log.error(
          `POST /internal/v1/name-change/decide failed: ${formatError(error)}`,
        );
        res.status(500).json({ error: "internal_error" });
      }
    },
  );

  // ── Tenure XP grant (task 0253; ADR-112 as amended 2026-09-15) ────────────
  // ONE block on purpose: task 0268 removes the claim path by deleting it.
  //
  // A player-facing JSON POST with a Bearer token from the game origin ⇒
  // preflighted; publicCors is scoped to this one path, never /internal/*.
  //
  // ⛔ NO rate limiter — owner ruling (redesign item 5). The claim fires at most
  // once per page load until the check lands, and abuse is bounded by the cap
  // and by the one-row-per-player primary key, not by request rate.
  //
  // CALLER: the Bearer session alone (resolveCaller) — the body carries no id.
  // ⚠️ Accepted risk (ADR-112 amended; closes with 0268): the CLAIM is not gated on
  // `verified`, so anyone who can mint a `vfy:false` token for a player can still
  // claim for them. `verified` only picks which `xp` the response shows (0250 S3b).
  //
  // AMOUNT: computed HERE from the evidence by the shared rule. zod strips any
  // amount a client sends. Every checked claim writes a row, 0 XP included.
  //
  //   Responses: 200 { status: "granted" | "below_minimum" | "duplicate",
  //   xpAwarded, xp } · 400 bad_request · 401 session_expired | session_invalid ·
  //   503 session_unavailable | tenure_grant_unavailable · 404 not_found ·
  //   500 internal_error.
  const tenureGrantEnabled: RequestHandler = (_req, res, next) => {
    if (tenureGrant === undefined) {
      metrics.tenureClaim("unavailable");
      res.status(503).json({ error: "tenure_grant_unavailable" });
      return;
    }
    next();
  };
  app.use("/v1/profile/tenure-grant", publicCors("POST"), tenureGrantEnabled);

  if (tenureGrant !== undefined) {
    app.post("/v1/profile/tenure-grant", async (req, res) => {
      const parsed = TenureGrantRequestSchema.safeParse(req.body);
      if (!parsed.success) {
        metrics.tenureClaim("bad_request");
        res.status(400).json({ error: "bad_request" });
        return;
      }
      try {
        const caller = await resolveCaller(req);
        if (sendCallerFailure(res, caller)) {
          metrics.tenureClaim(
            caller.status === "unauthorized" ? "unauthorized" : "unavailable",
          );
          return;
        }
        const { xpAwarded } = tenureGrantForEvidence(parsed.data.evidence);
        const outcome = await tenureGrant.recordTenureCheck(
          caller.playerId,
          xpAwarded,
          parsed.data.evidence,
        );
        metrics.tenureClaim(outcome.status);
        // Outcome and amount only — never the player id, the token or the
        // evidence values.
        log.info(
          `tenure grant ${outcome.status}: xpAwarded=${outcome.xpAwarded}`,
        );
        if (outcome.status === "not_found") {
          res.status(404).json({ error: "not_found" });
          return;
        }
        const body: TenureGrantResponse = {
          status: outcome.status,
          // Deliberately the TRUE amount, citizen or not (task 0250 S1, review
          // R1): it is a pure function of this request's evidence (or, on
          // `duplicate`, of the evidence the first claim sent), never of paid
          // state, so a paid and an earned citizen sending the same evidence get
          // the same number. With `xp` constant for citizens it reveals no
          // movement that tells them apart — and it keeps the thank-you popup
          // and `Citizenship:TenureGrant:Claimed` working for every citizen.
          xpAwarded: outcome.xpAwarded,
          // Equalized for an UNVERIFIED caller (task 0250 S1, owner ruling Q-A):
          // EVERY citizen — paid, earned, or one this very claim just made a
          // citizen — is shown exactly the threshold. A non-citizen sees their
          // true total, and so does a verified caller (its own, 0250 S3b).
          xp: xpForCaller(outcome.xp, outcome.isCitizen, caller.verified),
        };
        res.status(200).json(body);
      } catch (error) {
        metrics.tenureClaim("error");
        log.error(
          `POST /v1/profile/tenure-grant failed: ${formatError(error)}`,
        );
        res.status(500).json({ error: "internal_error" });
      }
    });
  }

  // Rewarded-ad match XP (task 0491). No rate limiter, like tenure-grant: the base-credit
  // rule and the per-match primary key bound abuse, and the client retries on purpose.
  const rewardedMatchXpEnabled: RequestHandler = (_req, res, next) => {
    if (rewardedMatchXp === undefined) {
      metrics.rewardedMatchXpGrant("unavailable");
      res.status(503).json({ error: "rewarded_match_xp_unavailable" });
      return;
    }
    next();
  };
  app.use(
    "/v1/profile/rewarded-match-xp",
    publicCors("POST"),
    rewardedMatchXpEnabled,
  );

  if (rewardedMatchXp !== undefined) {
    app.post("/v1/profile/rewarded-match-xp", async (req, res) => {
      const parsed = RewardedMatchXpRequestSchema.safeParse(req.body);
      if (!parsed.success) {
        metrics.rewardedMatchXpGrant("bad_request");
        res.status(400).json({ error: "bad_request" });
        return;
      }
      try {
        const caller = await resolveCaller(req);
        if (sendCallerFailure(res, caller)) {
          metrics.rewardedMatchXpGrant(
            caller.status === "unauthorized" ? "unauthorized" : "unavailable",
          );
          return;
        }
        const outcome = await rewardedMatchXp.grantRewardedMatchXp(
          parsed.data.gameId,
          caller.playerId,
        );
        metrics.rewardedMatchXpGrant(outcome.status);
        // Outcome and amount only — never the player id, the token or the game id.
        log.info(
          `rewarded match xp ${outcome.status}: xpAwarded=${outcome.xpAwarded}`,
        );
        if (outcome.status === "not_found") {
          res.status(404).json({ error: "not_found" });
          return;
        }
        const body: RewardedMatchXpResponse = {
          status: outcome.status,
          xpAwarded: outcome.xpAwarded,
          // Equalized for an unverified citizen, as on the tenure grant (0250 S1).
          xp: xpForCaller(outcome.xp, outcome.isCitizen, caller.verified),
        };
        res.status(200).json(body);
      } catch (error) {
        metrics.rewardedMatchXpGrant("error");
        log.error(
          `POST /v1/profile/rewarded-match-xp failed: ${formatError(error)}`,
        );
        res.status(500).json({ error: "internal_error" });
      }
    });
  }

  // Registered LAST — see profileErrorHandler.
  app.use(profileErrorHandler);

  return app;
}
