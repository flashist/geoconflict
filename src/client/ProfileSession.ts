// The client's login session against the profile server (task 0273, S4; ADR-113).
// One `POST /v1/login` per logged-in page load; every other profile call then goes
// out with `Authorization: Bearer <token>` and no Yandex id in the URL or body.
//
// 🔓 A `vfy:false` token adds NO security (anyone asserting a platform id gets one).
// It takes Yandex ids out of URLs and logs. It must never count as a proven owner
// (paid state, task 0250).
//
// Task 0325: each login also sends Yandex's signed player data (`signature`) when
// the facade has one. Since 0340 (S3a) a verified signature yields a `vfy:true`
// session. No signature — the signed call failed, hung past the facade's 60 s safety
// net, anything — just means the body goes without it and the session is
// `vfy:false`; it never fails the login.
// ⛔ The signature is a credential too: memory only, like the token, for the one
// request that carries it. Never logged, never persisted.
//
// ⛔ Never log the token, and never persist it. It lives in a module variable for
// the life of the page load only:
//   * the client logs in every load anyway, so storage buys nothing;
//   * cookies are third-party inside the Yandex Games iframe;
//   * localStorage/sessionStorage would keep a credential alive across tabs and
//     after the player logs out of Yandex.
//
// Expiry is handled by the server's 401 alone — `expiresAt` is parsed but never
// used for a decision, so a wrong device clock cannot force a login before every
// call. The 401 path re-logs-in ONCE and retries ONCE.
//
// [D3, owner ruling 2026-09-16] A login that FAILS is final for this page load:
// `ensureSession()` latches and returns null from then on, and never starts a
// second login. The player-visible recovery is a full restart, only ever from
// the player's own press: of the card's login button (GameRestart.ts; also the
// hand-off after a "Log in and buy" that ended without a grant, ADR-125), or —
// widened by owner ruling Q3, 2026-10-06 (task 0397), by exactly this one
// button — of the card's "couldn't load your profile" Restart game button
// (ProfileReadRestart.ts). Neither ever fires on its own.

import { getServerConfigFromClient } from "../core/configuration/ConfigLoader";
import { accountGeneration, onYandexAccountChanged } from "./YandexAccount";
import {
  LoginResponseSchema,
  SIGNATURE_MAX,
  type LoginResponse,
} from "../core/profile/LoginContract";
import type { Platform } from "../core/profile/Platform";
import {
  FlashistFacade,
  flashist_logEventAnalytics,
  flashistConstants,
} from "./flashist/FlashistFacade";
import { PROFILE_LOGIN_RESTART_LATCH_KEY } from "./GameRestart";

/** Matches PlayerProfileView's PROFILE_FETCH_TIMEOUT_MS — one bounded wait shape. */
const LOGIN_TIMEOUT_MS = 5000;

const PLATFORM: Platform = "yandex_games";

/**
 * Backstop only (task 0325). The facade's own hang net (SIGNED_PLAYER_HANG_MS,
 * 60 s) always answers first; this exists so a take that somehow never settles can
 * never hold the login forever. A literal because the tests mock the facade module
 * wholesale — SignedPlayerFacade.test.ts pins it above the facade's constant.
 */
export const SIGNATURE_TAKE_BACKSTOP_MS = 65_000;

/** What `getLoginOutcome()` exposes — task 0253's seam. Never the token. */
export type LoginOutcome = Pick<LoginResponse, "created" | "grantChecks">;

export type ProfileFetchResult =
  /** Empty profileApiUrl, or the config read threw — caller's "no backend" path. */
  | { kind: "unconfigured" }
  /** Guest, no Yandex id, or the login failed (D3 latch) — caller's failure path. */
  | { kind: "no_session" }
  | { kind: "response"; response: Response; accountId: string }
  | { kind: "network_error" };

export interface ProfileFetchOptions {
  /** A deferred action must never use a different player's session. */
  expectedAccountId?: string;
  method?: string;
  /** Already-serialized JSON body. `Content-Type` is set automatically. */
  body?: string;
  timeoutMs: number;
}

export interface Session {
  token: string;
  /** The account the token was minted for; a changed id discards it. */
  yandexId: string;
}

let session: Session | null = null;
/** [D3] Set by the first failed login; only a fresh page load clears it. */
let loginFailed = false;
let inflight: Promise<Session | null> | null = null;
onYandexAccountChanged(() => {
  inflight = null;
  session = null;
  outcome = null;
});
/**
 * The last successful login's outcome. Written and cleared together with
 * `session`, so it can never describe an account we no longer hold a token for —
 * `getLoginOutcome()`'s "null when there is no session" depends on that pairing.
 */
let outcome: LoginOutcome | null = null;

/** Test seam — forget the token, the failure latch, the in-flight login and the outcome. */
export function resetProfileSessionForTests(): void {
  session = null;
  loginFailed = false;
  inflight = null;
  outcome = null;
}

/**
 * Kick the login off at start-up (called fire-and-forget from `startClient()`).
 * Never awaited by the caller and never rejects; guests, degraded boots and an
 * unconfigured API make no call at all.
 */
export async function startProfileSession(): Promise<void> {
  try {
    await ensureSession();
  } catch {
    // ensureSession already fails soft; this is belt-and-braces so a boot can
    // never be taken down by the profile backend.
  }
}

/**
 * The session token for the current player, or null for a guest / an unconfigured
 * API / a failed login. Concurrent callers share ONE login.
 */
export async function ensureSession(): Promise<string | null> {
  return (await ensureSessionWithAccount())?.token ?? null;
}

export function ensureSessionWithAccount(): Promise<Session | null> {
  if (inflight !== null) {
    return inflight;
  }
  const pending = resolveSession().finally(() => {
    if (inflight === pending) {
      inflight = null;
    }
  });
  inflight = pending;
  return pending;
}

async function resolveSession(): Promise<Session | null> {
  const owner = accountGeneration();
  if (!(await FlashistFacade.instance.isYandexAuthorized())) {
    return null;
  }
  const yandexId = await FlashistFacade.instance.getYandexUniqueId();
  if (yandexId === null || owner !== accountGeneration()) {
    return null;
  }
  if (session !== null) {
    if (session.yandexId === yandexId) {
      return session;
    }
    // A different account than the one this token names — it is not ours to send.
    session = null;
    outcome = null;
  }
  if (loginFailed) {
    return null;
  }
  const base = await resolveApiBase();
  if (base === null || owner !== accountGeneration()) {
    return null;
  }
  return await login(base, yandexId);
}

/** The profile-API base, or null when unconfigured / the config read throws. */
async function resolveApiBase(): Promise<string | null> {
  let base: string;
  try {
    base = (await getServerConfigFromClient())
      .profileApiUrl()
      .replace(/\/+$/, "");
  } catch {
    return null;
  }
  return base.length > 0 ? base : null;
}

type LoginAttempt =
  | { kind: "ok"; data: LoginResponse }
  | { kind: "timeout" }
  | { kind: "unavailable" }
  | { kind: "error" };

async function login(base: string, yandexId: string): Promise<Session | null> {
  const owner = accountGeneration();
  const signature = await takeSignature();
  if (owner !== accountGeneration()) return null;
  const attempt = await postLogin(base, yandexId, signature);
  if (owner !== accountGeneration()) return null;
  if (attempt.kind !== "ok") {
    loginFailed = true;
    // No `outcome = null` here on purpose: login() is only ever reached with
    // `session === null`, and both sites that discard a session clear the
    // outcome with it, so there is nothing stale left to clear.
    flashist_logEventAnalytics(FAILURE_EVENTS[attempt.kind]);
    return null;
  }
  // Written together with `outcome`, with no await between them — that pairing
  // is what makes "no session ⇒ no outcome" hold.
  session = { token: attempt.data.session.token, yandexId };
  outcome = {
    created: attempt.data.created,
    grantChecks: attempt.data.grantChecks,
  };
  clearRestartLatch();
  flashist_logEventAnalytics(
    flashistConstants.analyticEvents.PROFILE_LOGIN_SUCCEEDED,
  );
  if (attempt.data.created) {
    flashist_logEventAnalytics(
      flashistConstants.analyticEvents.PROFILE_LOGIN_CREATED,
    );
  }
  return session;
}

const FAILURE_EVENTS: Record<Exclude<LoginAttempt["kind"], "ok">, string> = {
  timeout: flashistConstants.analyticEvents.PROFILE_LOGIN_FAILED_TIMEOUT,
  unavailable:
    flashistConstants.analyticEvents.PROFILE_LOGIN_FAILED_UNAVAILABLE,
  error: flashistConstants.analyticEvents.PROFILE_LOGIN_FAILED_ERROR,
};

/**
 * The signed player data for this login, or null. Never rejects, never throws:
 * a missing facade method, a rejection, a non-string or an over-long value, or
 * the backstop firing all read as "no signature" — sent without, never refused.
 */
async function takeSignature(): Promise<string | null> {
  let backstopTimer: ReturnType<typeof setTimeout> | undefined;
  try {
    const backstop = new Promise<null>((resolve) => {
      backstopTimer = setTimeout(
        () => resolve(null),
        SIGNATURE_TAKE_BACKSTOP_MS,
      );
    });
    const signature: unknown = await Promise.race([
      FlashistFacade.instance.takeYandexPlayerSignature(),
      backstop,
    ]);
    // Over-long would be a 400, which latches D3 — absent beats refused.
    return typeof signature === "string" &&
      signature.length > 0 &&
      signature.length <= SIGNATURE_MAX
      ? signature
      : null;
  } catch {
    return null;
  } finally {
    clearTimeout(backstopTimer);
  }
}

/** ⛔ Never log the request body or the response — both carry identity. */
async function postLogin(
  base: string,
  yandexId: string,
  signature: string | null,
): Promise<LoginAttempt> {
  const controller = new AbortController();
  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, LOGIN_TIMEOUT_MS);
  try {
    const response = await fetch(`${base}/v1/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // The key is omitted, never "", when there is no signature (a "" is a 400).
      body: JSON.stringify({
        platform: PLATFORM,
        platformUserId: yandexId,
        ...(signature !== null ? { signature } : {}),
      }),
      signal: controller.signal,
    });
    // Any 503 is fail-soft and indistinguishable to the client: today
    // `session_unavailable` or a legacy server response.
    if (response.status === 503) {
      return { kind: "unavailable" };
    }
    if (!response.ok) {
      return { kind: "error" };
    }
    const parsed = LoginResponseSchema.safeParse(await response.json());
    return parsed.success
      ? { kind: "ok", data: parsed.data }
      : { kind: "error" };
  } catch {
    return timedOut ? { kind: "timeout" } : { kind: "error" };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Re-login because the server rejected a token we actually held. NOT a retry of a
 * failed login (see D3 above) — it is the refresh mechanism the 24 h TTL needs.
 * Concurrent 401s on the same stale token share one login; a caller whose stale
 * token has already been replaced gets the fresh one without a second call.
 *
 * `Profile:Session:Relogin` is fired by the caller that actually DISCARDS the
 * stale token — exactly once per re-login. A later 401 on the same token finds
 * `session` already null and joins the login in flight without counting a second
 * one; N concurrent 401s on one token must read as 1 re-login, not N (0274's
 * monitoring reads this count).
 */
async function relogin(staleToken: string): Promise<Session | null> {
  if (session === null) {
    // Another caller's 401 on this same token already discarded it and fired the
    // event; join whatever it started (or its D3 failure) silently.
    return await ensureSessionWithAccount();
  }
  if (session.token !== staleToken) {
    // The request checks the returned account before retrying its 401.
    return session;
  }
  session = null;
  outcome = null;
  flashist_logEventAnalytics(
    flashistConstants.analyticEvents.PROFILE_SESSION_RELOGIN,
  );
  return await ensureSessionWithAccount();
}

/**
 * One authenticated profile-server call. Resolves the base URL, attaches the
 * session token as `Bearer <token>` (the exact spelling S2 parses — Routes.ts's
 * BEARER_PREFIX), and on a 401 re-logs-in once and retries once. A second 401 is
 * returned to the caller as-is. Never throws.
 */
export async function profileFetch(
  path: string,
  options: ProfileFetchOptions,
): Promise<ProfileFetchResult> {
  const owner = accountGeneration();
  const base = await resolveApiBase();
  if (base === null) {
    return { kind: "unconfigured" };
  }
  if (owner !== accountGeneration()) return { kind: "no_session" };
  let requestSession = await ensureSessionWithAccount();
  if (
    owner !== accountGeneration() ||
    requestSession === null ||
    (options.expectedAccountId !== undefined &&
      options.expectedAccountId !== requestSession.yandexId)
  ) {
    return { kind: "no_session" };
  }
  const first = await send(base, path, options, requestSession);
  if (first.kind !== "response" || first.response.status !== 401) {
    return first;
  }
  if (owner !== accountGeneration()) return first;
  const refreshed = await relogin(requestSession.token);
  if (
    owner !== accountGeneration() ||
    refreshed === null ||
    refreshed.yandexId !== requestSession.yandexId
  ) {
    // Nothing left to retry with — hand the 401 back so the caller degrades the
    // same way it would for any other rejection.
    return first;
  }
  requestSession = refreshed;
  return await send(base, path, options, requestSession);
}

async function send(
  base: string,
  path: string,
  options: ProfileFetchOptions,
  requestSession: Session,
): Promise<ProfileFetchResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), options.timeoutMs);
  const headers: Record<string, string> = {
    Authorization: `Bearer ${requestSession.token}`,
  };
  if (options.body !== undefined) {
    headers["Content-Type"] = "application/json";
  }
  try {
    const response = await fetch(`${base}${path}`, {
      method: options.method ?? "GET",
      headers,
      ...(options.body !== undefined ? { body: options.body } : {}),
      signal: controller.signal,
    });
    return { kind: "response", response, accountId: requestSession.yandexId };
  } catch {
    return { kind: "network_error" };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Task 0332 (ADR-124). The session token already held for `yandexId`, or null —
 * for the game server's join (the "join token"), so the profile server can vouch
 * for this player there. Synchronous: it NEVER starts a login and never waits for
 * one (a caller that wants to wait awaits `ensureSession()` first). Null for a
 * token minted for a different account. ⛔ Never logged by this module.
 */
export function heldSessionTokenFor(yandexId: string): string | null {
  return session?.yandexId === yandexId ? session.token : null;
}

/**
 * The login's one-off outcome — `created` and the tenure grant check — for task
 * 0253's launch grant. Null when there is no session. Never exposes the token.
 */
export async function getLoginOutcome(): Promise<LoginOutcome | null> {
  const resolved = await ensureSessionWithAccount();
  return resolved !== null && resolved === session ? outcome : null;
}

/** Mirrors Bootstrap.ts:62 — a good boot forgets the latch. Storage may throw. */
function clearRestartLatch(): void {
  try {
    sessionStorage.removeItem(PROFILE_LOGIN_RESTART_LATCH_KEY);
  } catch {
    // Private mode / iframe storage policy — the latch simply stays as it is.
  }
}
