// Personal inbox — client logic (task 0012). Loads a citizen's system messages
// from the profile server, exposes one shared state to the bell (unread dot)
// and the announcements modal (Personal tab), and marks messages read.
//
// Deliberately does NOT call loadPlayerProfileView(): that function has a side
// effect (it fires `Citizenship:Earned:XP` off a localStorage transition), and
// a second concurrent caller could double-fire it. The `/v1/messages` 403 IS
// the citizen check, so no separate profile fetch is needed here.

import {
  INBOX_TEMPLATE_REQUIRED_PARAMS,
  InboxListResponseSchema,
  MarkReadResponseSchema,
  isKnownInboxTemplateKey,
  type InboxMessage,
} from "../core/profile/InboxContract";
import { getCurrentAnnouncementLanguage } from "./Announcements";
import {
  FlashistFacade,
  flashist_logEventAnalytics,
  flashistConstants,
} from "./flashist/FlashistFacade";
import { profileFetch } from "./ProfileSession";
import { translateText } from "./Utils";
import { onYandexAccountChanged } from "./YandexAccount";

/** Fired on `window` whenever the shared inbox state changes. */
export const INBOX_STATE_CHANGED_EVENT = "inbox-state-changed";

export interface InboxState {
  /**
   * True only after a successful `GET /v1/messages` — i.e. the server confirmed
   * the player is a citizen. False for guests, non-citizens (403), an
   * unconfigured profile API and every failure. The
   */
  available: boolean;
  /** Newest first, as served. Empty unless `available`. */
  messages: InboxMessage[];
  unreadCount: number;
  /**
   * True when the load FAILED (network, 5xx, timeout, malformed body) as
   * opposed to legitimately unavailable. A failed load hides the tab rather
   * than showing a partial/misleading one (plan risk 4); reported once per
   * failure as `Inbox:LoadFailed`.
   */
  error: boolean;
}

// Bound the read so an unreachable/slow profile API can never hang the bell or
// the modal — matches PlayerProfileView / Bootstrap degraded-mode philosophy.
const INBOX_FETCH_TIMEOUT_MS = 5000;

const UNAVAILABLE: InboxState = Object.freeze({
  available: false,
  messages: [],
  unreadCount: 0,
  error: false,
});

// Module-level cache + single-flight promise so the bell and the modal share
// ONE fetch per load instead of racing two.
let cachedState: InboxState = UNAVAILABLE;
let inflight: Promise<InboxState> | null = null;
let inboxAccountId: string | null = null;
let accountGeneration = 0;
// Bumped by every successful mark-read (review R1). A refresh whose GET was
// snapshotted BEFORE a PATCH landed must not put read messages back to unread:
// `refreshInbox` compares the generation it started at and merges instead.
let generation = 0;

function clearInbox(): void {
  accountGeneration += 1;
  inboxAccountId = null;
  cachedState = UNAVAILABLE;
  inflight = null;
  generation = 0;
}

export const resetInboxForTests = clearInbox;

onYandexAccountChanged(() => {
  clearInbox();
  window.dispatchEvent(new CustomEvent(INBOX_STATE_CHANGED_EVENT));
});

/** The last loaded state (UNAVAILABLE until the first load completes). */
export function getInboxState(): InboxState {
  return cachedState;
}

/**
 * Load the inbox once and share the result; subsequent calls return the cached
 * state (use `refreshInbox()` to re-fetch). Never throws.
 */
export function loadInboxState(): Promise<InboxState> {
  if (inflight !== null) {
    return inflight;
  }
  if (cachedState !== UNAVAILABLE) {
    return Promise.resolve(cachedState);
  }
  return refreshInbox();
}

/** Force a re-fetch (bell open, a purchase reconciled mid-session). Never throws. */
export function refreshInbox(): Promise<InboxState> {
  if (inflight !== null) {
    return inflight;
  }
  const startedAt = generation;
  const owner = accountGeneration;
  inflight = fetchInboxState(owner)
    .catch(() => failedState())
    .then((state) => {
      if (owner !== accountGeneration) return UNAVAILABLE;
      // A mark-read landed while this GET was in flight: its snapshot may
      // predate the PATCH, so read state is merged forward, never rolled back.
      cachedState =
        startedAt === generation ? state : keepLocalReadState(state);
      inflight = null;
      window.dispatchEvent(new CustomEvent(INBOX_STATE_CHANGED_EVENT));
      return state;
    });
  return inflight;
}

/**
 * Read state is monotonic within a session (the server never un-reads): where
 * the fresh snapshot still says unread but this session already marked the
 * message read, keep the local `readAt`.
 */
function keepLocalReadState(fresh: InboxState): InboxState {
  if (!fresh.available || !cachedState.available) {
    return fresh;
  }
  const localReadAt = new Map(
    cachedState.messages
      .filter((message) => message.readAt !== null)
      .map((message) => [message.id, message.readAt]),
  );
  return withUnreadCount(
    fresh.messages.map((message) =>
      message.readAt === null && localReadAt.has(message.id)
        ? { ...message, readAt: localReadAt.get(message.id) ?? null }
        : message,
    ),
  );
}

function failedState(): InboxState {
  flashist_logEventAnalytics(
    flashistConstants.analyticEvents.INBOX_LOAD_FAILED,
  );
  return { available: false, messages: [], unreadCount: 0, error: true };
}

async function fetchInboxState(owner: number): Promise<InboxState> {
  if (!(await FlashistFacade.instance.isYandexAuthorized())) {
    return UNAVAILABLE;
  }
  // Kept after the authorization check even though S4 no longer SENDS the id:
  // an authorized player with no id (a broken SDK player object) would otherwise
  // reach profileFetch, come back as `no_session` and be reported as a failed
  // load. This keeps it the same quiet "unavailable" it has always been.
  const accountId = await FlashistFacade.instance.getYandexUniqueId();
  if (accountId === null || owner !== accountGeneration) {
    return UNAVAILABLE;
  }

  // Identity now travels as the login session's Bearer token (task 0273, S4).
  // `unconfigured` (no /api/env, or PROFILE_API_URL unset locally) means "no
  // profile backend" and is not an inbox failure worth an analytics event.
  const result = await profileFetch("/v1/messages", {
    expectedAccountId: accountId,
    timeoutMs: INBOX_FETCH_TIMEOUT_MS,
  });
  if (result.kind === "unconfigured") {
    return UNAVAILABLE;
  }
  if (result.kind !== "response") {
    // `no_session` here means the login FAILED (guests never get this far), which
    // is a load failure like any other transport failure.
    return failedState();
  }
  const { response } = result;
  if (owner !== accountGeneration || result.accountId !== accountId) {
    return UNAVAILABLE;
  }
  if (response.status === 403) {
    // The server-side citizen gate: not a citizen (or no profile yet).
    return UNAVAILABLE;
  }
  if (!response.ok) {
    return failedState();
  }
  const body: unknown = await response.json().catch(() => null);
  const parsed = InboxListResponseSchema.safeParse(body);
  if (!parsed.success) {
    return failedState();
  }
  // A template key this bundle cannot render (server deployed ahead of the
  // client — review R3) drops THAT message only; the list survives.
  if (owner !== accountGeneration) return UNAVAILABLE;
  inboxAccountId = accountId;
  return withUnreadCount(
    parsed.data.messages.filter(
      (message) =>
        message.templateKey === null ||
        isKnownInboxTemplateKey(message.templateKey),
    ),
  );
}

function withUnreadCount(messages: InboxMessage[]): InboxState {
  return {
    available: true,
    messages,
    unreadCount: messages.filter((message) => message.readAt === null).length,
    error: false,
  };
}

/**
 * Mark all (no `ids`) or specific messages read on the server, then mirror it
 * locally and notify listeners. Resolves false (state untouched) when the inbox
 * isn't available or the PATCH fails — the next load re-syncs. Never throws.
 */
export async function markInboxRead(ids?: number[]): Promise<boolean> {
  const owner = accountGeneration;
  // Work off the freshest state: a refresh kicked by the modal opening may
  // still be in flight when the Personal tab is selected (review R1).
  if (inflight !== null) {
    await inflight;
  }
  if (
    owner !== accountGeneration ||
    !cachedState.available ||
    inboxAccountId === null
  ) {
    return false;
  }
  if (cachedState.unreadCount === 0) {
    return true;
  }
  const result = await profileFetch("/v1/messages/read", {
    expectedAccountId: inboxAccountId,
    method: "PATCH",
    body: JSON.stringify(ids !== undefined ? { ids } : {}),
    timeoutMs: INBOX_FETCH_TIMEOUT_MS,
  });
  if (
    result.kind !== "response" ||
    result.accountId !== inboxAccountId ||
    !result.response.ok
  ) {
    return false;
  }
  const body: unknown = await result.response.json().catch(() => null);
  if (
    owner !== accountGeneration ||
    !MarkReadResponseSchema.safeParse(body).success
  ) {
    return false;
  }
  generation += 1;
  const readAt = new Date().toISOString();
  const target = ids === undefined ? null : new Set(ids);
  cachedState = withUnreadCount(
    cachedState.messages.map((message) =>
      message.readAt === null && (target === null || target.has(message.id))
        ? { ...message, readAt }
        : message,
    ),
  );
  window.dispatchEvent(new CustomEvent(INBOX_STATE_CHANGED_EVENT));
  return true;
}

/**
 * Presentation text for one message in the current language: templates render
 * through `inbox.templates.<key>.{title,body}` with their params; literal
 * messages render as stored.
 */
export function renderInboxMessage(message: InboxMessage): {
  title: string;
  body: string;
} {
  if (isKnownInboxTemplateKey(message.templateKey)) {
    const prefix = `inbox.templates.${message.templateKey}`;
    // The send boundary rejects missing params (review R4); default any that
    // slipped through anyway so IntlMessageFormat never throws and leaks the
    // raw ICU source to the player.
    const params: Record<string, string> = {};
    for (const name of INBOX_TEMPLATE_REQUIRED_PARAMS[message.templateKey]) {
      params[name] = "";
    }
    Object.assign(params, message.templateParams);
    return {
      title: translateText(`${prefix}.title`, params),
      body: translateText(`${prefix}.body`, params),
    };
  }
  // Literal message (an unknown template key never reaches here — filtered
  // at load — but a literal fallback is the safe rendering either way).
  return { title: message.title ?? "", body: message.body ?? "" };
}

/** `sentAt` as a short date in the current UI language (falls back to the raw ISO date). */
export function formatInboxDate(sentAt: string): string {
  const date = new Date(sentAt);
  if (Number.isNaN(date.getTime())) {
    return sentAt;
  }
  try {
    return date.toLocaleDateString(getCurrentAnnouncementLanguage());
  } catch {
    return date.toLocaleDateString();
  }
}
