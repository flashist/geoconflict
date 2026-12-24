import type { LangSelector } from "../LangSelector";
import { GameAnalytics } from "gameanalytics";
import { setOtelUser } from "../OtelBrowserInit";
import { isMobileDevice } from "../Utils";
import version from "../../version";
import { SIGNATURE_MAX } from "../../core/profile/LoginContract";
import { logDaysPlayedAnalytics } from "../DaysPlayedAnalytics";
import { isCurrentPlayerPaidCitizen } from "../CitizenshipStatus";
import {
  consumePendingSessionEnd,
  startSessionMatchTracking,
} from "../SessionMatchAnalytics";
import {
  classifyPlatformDegradedCause,
  consumeLongSessionRefreshMarker,
  consumeMatchExitMarker,
  markLongSessionRefresh,
  markMatchExit,
} from "../PlatformDegradedAnalytics";
import { beginPlatformDialog } from "../PlatformDialogPresence";
import {
  compareIssuedAt,
  isPastStale,
  readSignatureIssuedAtSeconds,
  signatureAgeLabel,
  type SignatureAgeLabel,
  type SignatureRefetchResult,
} from "../SignatureAgeAnalytics";
import {
  reinsertSdkLoaderScript,
  runSdkLoaderRetries,
  SDK_LOADER_BACKGROUND_RETRY_DELAYS_MS,
  SDK_LOADER_IN_DEADLINE_RETRY_DELAYS_MS,
  type SdkLoaderAttemptResult,
  type SdkLoaderRetryOutcome,
} from "../SdkLoaderRetry";

export const TELEGRAM_CHANNEL_URL = "https://t.me/gameworldwar";
export const VK_CHANNEL_URL = "https://vk.com/gameworldwar";

export const flashistConstants = {
  analyticEvents: {
    UI_CLICK_MULTIPLAYER: "UI:ClickMultiplayer",
    UI_CLICK_SINGLE_PLAYER: "UI:ClickSinglePlayer",
    UI_CLICK_MISSION: "UI:ClickMission",
    UI_CLICK_STALE_BUILD_REFRESH: "UI:ClickStaleBuildRefresh",
    UI_CLICK_STALE_BUILD_CONTACT: "UI:ClickStaleBuildContact",
    ANNOUNCEMENTS_OPENED: "Announcements:Opened",
    ANNOUNCEMENTS_CLOSED: "Announcements:Closed",
    // Personal inbox (task 0012): Opened = the citizen selected the Personal
    // tab; LoadFailed = the inbox fetch failed (network/5xx/timeout/bad body),
    // never a 403 (that is the ordinary non-citizen answer).
    INBOX_OPENED: "Inbox:Opened",
    INBOX_LOAD_FAILED: "Inbox:LoadFailed",

    GAME_START: "Game:Start",
    GAME_MODE_MULTIPLAYER: "Game:Mode:Multiplayer",
    GAME_MODE_SOLO: "Game:Mode:Solo",
    GAME_END: "Game:End",
    GAME_WIN: "Game:Win",
    GAME_LOSS: "Game:Loss",
    GAME_ABANDON: "Game:Abandon",
    PLAYER_ELIMINATED: "Player:Eliminated",

    RECONNECT_PROMPT_SHOWN: "Reconnect:PromptShown",
    RECONNECT_ACCEPTED: "Reconnect:Accepted",
    RECONNECT_DECLINED: "Reconnect:Declined",
    RECONNECT_SUCCEEDED: "Reconnect:Succeeded",
    RECONNECT_FAILED: "Reconnect:Failed",

    FEEDBACK_BUTTON_OPENED: "Feedback:ButtonOpened",
    FEEDBACK_SUBMITTED: "Feedback:Submitted",

    SUBSCRIBE_BUTTON_OPENED: "Subscribe:Opened",
    SUBSCRIBE_SUBMITTED: "Subscribe:Submitted",

    SESSION_START: "Session:Start",
    SESSION_HEARTBEAT: "Session:Heartbeat",
    SESSION_FIRST_ACTION: "Session:FirstAction",
    SESSION_MATCHES_PLAYED: "Session:MatchesPlayed",
    SESSION_PLATFORM_INIT_TIMEOUT: "Session:PlatformInitTimeout",
    // Why the Yandex platform is degraded on this page load — SDK, player or
    // flags missing (task 0328). Only missing flags hide the citizenship card,
    // so this is not a count of hidden cards. The suffix is a PlatformDegradedCause from the closed list in
    // PlatformDegradedAnalytics.ts, appended at the call site. Value 1 = this
    // load follows a match exit, 0 otherwise. Recovered = the flags arrived
    // late after a degraded-without-flags check (what 0329 would rescue).
    SESSION_PLATFORM_DEGRADED_FIRST_PART: "Session:PlatformDegraded:",
    SESSION_PLATFORM_RECOVERED: "Session:PlatformRecovered",
    // What the SDK loader download retry did (task 0330). Fires at most once
    // per page, only when the first loader download failed. The suffix is a
    // SdkLoaderRetryOutcome from the closed list in SdkLoaderRetry.ts, appended
    // at the call site. Value = number of re-downloads made.
    SESSION_SDK_LOADER_RETRY_FIRST_PART: "Session:SdkLoaderRetry:",
    // The forced "please refresh" popup after 23 h on one page (task 0404).
    // Each at most once per page load. Due = the threshold passed with the tab
    // visible (value = minutes since page load); the popup may still wait for
    // the start screen or a payment/login dialog. Shown = it appeared (value =
    // minutes since page load). Refresh = the player pressed its button.
    // Waited = it appeared later than Due (value = whole minutes waited).
    // DeferredByDialog = a payment/login dialog held it back at least once.
    // PreemptedByStaleBuild = it was clear to show but the stale-build popup
    // was already up, so it never appeared.
    LONG_SESSION_REFRESH_DUE: "Session:LongSessionRefresh:Due",
    LONG_SESSION_REFRESH_SHOWN: "Session:LongSessionRefresh:Shown",
    LONG_SESSION_REFRESH_PRESSED: "Session:LongSessionRefresh:Refresh",
    LONG_SESSION_REFRESH_WAITED: "Session:LongSessionRefresh:Waited",
    LONG_SESSION_REFRESH_DEFERRED_BY_DIALOG:
      "Session:LongSessionRefresh:DeferredByDialog",
    LONG_SESSION_REFRESH_PREEMPTED_BY_STALE_BUILD:
      "Session:LongSessionRefresh:PreemptedByStaleBuild",
    // One-player message popup (task 0507). Never carries the player's name.
    PLAYER_MESSAGE_SHOWN: "PlayerMessage:Shown",
    PLAYER_MESSAGE_CLOSED: "PlayerMessage:Closed",
    PLAYER_MESSAGE_CLICK_TELEGRAM: "PlayerMessage:ClickTelegram",
    PLAYER_MESSAGE_CLICK_VK: "PlayerMessage:ClickVk",
    MATCH_SPAWN_CHOSEN: "Match:SpawnChosen",
    MATCH_SPAWN_AUTO: "Match:SpawnAuto",
    MATCH_SPAWNED_CONFIRMED: "Match:Spawned",
    MATCH_DURATION: "Match:Duration",
    MATCH_SPAWN_MISSED_TIMING_RACE: "Match:SpawnMissed:TimingRace",
    MATCH_SPAWN_MISSED_NO_ATTEMPT: "Match:SpawnMissed:NoAttempt",
    MATCH_SPAWN_RETRY_AFTER_CATCHUP: "Match:SpawnRetryAfterCatchup",
    MATCH_SPAWN_MISSED_CATCHUP_TOO_LONG: "Match:SpawnMissed:CatchupTooLong",
    MATCH_LOSS_OPPONENT_WON: "Match:Loss:OpponentWon",
    MATCH_WIN_CONDITION: "Match:WinCondition",
    MATCH_LEADERBOARD_AWARD: "Match:Leaderboard:Award",

    MATCH_PRELOAD_STARTED: "Match:PreloadStarted",
    MATCH_PRELOAD_READY: "Match:PreloadReady",
    MATCH_PRELOAD_HIT_LOADED: "Match:PreloadHitLoaded",
    MATCH_PRELOAD_HIT_NOT_LOADED: "Match:PreloadHitNotLoaded",
    MATCH_PRELOAD_MISS: "Match:PreloadMiss",

    PERFORMANCE_FPS_AVERAGE: "Performance:FPSAverage",
    PERFORMANCE_FPS_ABOVE30: "Performance:FPS:Above30",
    PERFORMANCE_FPS_15TO30: "Performance:FPS:15to30",
    PERFORMANCE_FPS_BELOW15: "Performance:FPS:Below15",
    PERFORMANCE_MEMORY_HIGH: "Performance:Memory:High",
    PERFORMANCE_MEMORY_MEDIUM: "Performance:Memory:Medium",
    PERFORMANCE_MEMORY_LOW: "Performance:Memory:Low",

    DEVICE_MOBILE: "Device:mobile",
    DEVICE_DESKTOP: "Device:desktop",
    DEVICE_TABLET: "Device:tablet",
    DEVICE_TV: "Device:tv",

    PLATFORM_ANDROID: "Platform:android",
    PLATFORM_IOS: "Platform:ios",
    PLATFORM_WINDOWS: "Platform:windows",
    PLATFORM_MACOS: "Platform:macos",
    PLATFORM_LINUX: "Platform:linux",
    PLATFORM_OTHER: "Platform:other",

    PLAYER_NEW: "Player:New",
    PLAYER_RETURNING: "Player:Returning",
    PLAYER_DAYS_PLAYED: "Player:DaysPlayed",
    PLAYER_YANDEX_LOGGED_IN: "Player:YandexLoggedIn",
    PLAYER_YANDEX_GUEST: "Player:YandexGuest",
    PLAYER_YANDEX_UNKNOWN: "Player:YandexUnknown",

    WORKER_INIT_SUCCESS: "Worker:InitSuccess",
    WORKER_INIT_FAILED: "Worker:InitFailed",
    // Task 0348: fired right after WORKER_INIT_FAILED with the cause appended
    // (Timeout | Crash); value = whole seconds from worker start to failure.
    WORKER_INIT_FAILED_CAUSE_FIRST_PART: "Worker:InitFailedCause:",

    TUTORIAL_STARTED: "Tutorial:Started",
    TUTORIAL_TOOLTIP_SHOWN_FIRST_PART: "Tutorial:TooltipShown:",
    TUTORIAL_TOOLTIP_CLOSED_FIRST_PART: "Tutorial:TooltipClosed:",
    // TUTORIAL_TOOLTIP_SHOWN_1: "Tutorial:TooltipShown:1",
    // TUTORIAL_TOOLTIP_SHOWN_2: "Tutorial:TooltipShown:2",
    // TUTORIAL_TOOLTIP_SHOWN_3: "Tutorial:TooltipShown:3",
    // TUTORIAL_TOOLTIP_SHOWN_4: "Tutorial:TooltipShown:4",
    // TUTORIAL_TOOLTIP_SHOWN_5: "Tutorial:TooltipShown:5",
    // TUTORIAL_TOOLTIP_SHOWN_6: "Tutorial:TooltipShown:6",
    // TUTORIAL_TOOLTIP_SHOWN_7: "Tutorial:TooltipShown:7",
    TUTORIAL_SKIPPED: "Tutorial:Skipped",
    TUTORIAL_COMPLETED: "Tutorial:Completed",
    TUTORIAL_DURATION: "Tutorial:Duration",

    UI_TAP_FIRST_PART: "UI:Tap:",

    // Tap on a feature shown LOCKED to a non-citizen (task 0302). The suffix is
    // a lockedFeatureIds value, e.g. LockedFeature:Tap:PrivateLobby.
    LOCKED_FEATURE_TAP_FIRST_PART: "LockedFeature:Tap:",

    CITIZENSHIP_SURFACE_SEEN: "Citizenship:Seen",
    // Fired client-side when a re-fetched profile first shows the server-side
    // earned-citizenship grant (citizenship_earned_at set) — task 0017, spec
    // 0021 §6. Server write is authoritative; this reports its first observation.
    CITIZENSHIP_EARNED_XP: "Citizenship:Earned:XP",

    // One-time tenure XP grant (task 0253; ADR-112 as amended 2026-09-15).
    // Claimed fires only after the SERVER granted (value = XP). Rejected takes a
    // suffix at the call site — :BelowMinimum | :Duplicate. ClaimFailed = no
    // usable server answer: retried next load if the server wrote nothing; if
    // the answer was lost after the server committed, never (and no popup).
    CITIZENSHIP_TENURE_GRANT_CLAIMED: "Citizenship:TenureGrant:Claimed",
    CITIZENSHIP_TENURE_GRANT_REJECTED: "Citizenship:TenureGrant:Rejected",
    CITIZENSHIP_TENURE_GRANT_CLAIM_FAILED:
      "Citizenship:TenureGrant:ClaimFailed",

    // "Restart to apply" popup after a mid-session grant (task 0303): a
    // confirmed purchase, or the tenure gift that made the player a citizen.
    // Not split by source — gift count = Shown − Purchase:Completed:Citizenship.
    // Shown fires when the popup actually appears (not while it waits for the
    // player to leave a lobby); Restart right before the reload; Later = dismiss.
    CITIZENSHIP_RESTART_PROMPT_SHOWN: "Citizenship:RestartPrompt:Shown",
    CITIZENSHIP_RESTART_PROMPT_RESTART: "Citizenship:RestartPrompt:Restart",
    CITIZENSHIP_RESTART_PROMPT_LATER: "Citizenship:RestartPrompt:Later",

    // The "What is citizenship?" explainer popup actually opened (task 0301).
    // The suffix is a citizenshipExplainerSources value; a locked-perk tap adds
    // ":" + its lockedFeatureIds value, e.g.
    // Citizenship:Explainer:Opened:LockedFeature:PrivateLobby. Not fired while
    // the citizenship kill switch is off (the popup does not open).
    CITIZENSHIP_EXPLAINER_OPENED_FIRST_PART: "Citizenship:Explainer:Opened:",

    // The citizenship card's session status line (task 0397). Unverified = the
    // "not confirmed" notice shown to a citizen (paid AND earned — it cannot
    // count paid alone, on purpose); ReadFailed = the "couldn't load" notice
    // (including its "still not working" variant). Each at most once per page.
    // Restart fires right before the reload from that notice's button, never on
    // a press refused in a lobby or match — separate from Profile:Login:Restart:*.
    // No ids, no paid flag, no value.
    CITIZENSHIP_STATUS_UNVERIFIED: "Citizenship:Status:Unverified",
    CITIZENSHIP_STATUS_READ_FAILED: "Citizenship:Status:ReadFailed",
    CITIZENSHIP_STATUS_RESTART: "Citizenship:Status:Restart",

    // Paid-citizenship purchase funnel (task 0018; spec 0021 §3–5). Started
    // fires as the Yandex payment frame is opened (last client-controlled
    // moment); Completed only after the SERVER confirmed the grant (never on
    // the client-side callback alone); Abandoned when a started flow ends
    // without a Completed — dialog closed, SDK error, or a failed /complete.
    PURCHASE_STARTED_CITIZENSHIP: "Purchase:Started:Citizenship",
    PURCHASE_COMPLETED_CITIZENSHIP: "Purchase:Completed:Citizenship",
    PURCHASE_ABANDONED_CITIZENSHIP: "Purchase:Abandoned:Citizenship",
    // A guest's "Log in and buy" (task 0495, ADR-125): the login dialog asked,
    // passed or closed; ProfileFailed = no profile session after the login.
    // Continue:Ready = the flow went on to the payment frame by itself (value =
    // ms since the dialog closed); NeedsTap = it stopped and asks for one more
    // tap. Blocked:AlreadyOwned = the fresh read or /intent says owned.
    // Blocked:EarlierPurchasePending = a tap's re-check found a paid purchase
    // the server could not grant, so no payment window opened (review R1).
    PURCHASE_LOGIN_REQUESTED_CITIZENSHIP:
      "Purchase:Login:Requested:Citizenship",
    PURCHASE_LOGIN_SUCCEEDED_CITIZENSHIP:
      "Purchase:Login:Succeeded:Citizenship",
    PURCHASE_LOGIN_CANCELLED_CITIZENSHIP:
      "Purchase:Login:Cancelled:Citizenship",
    PURCHASE_LOGIN_PROFILE_FAILED_CITIZENSHIP:
      "Purchase:Login:ProfileFailed:Citizenship",
    PURCHASE_CONTINUE_READY_CITIZENSHIP: "Purchase:Continue:Ready:Citizenship",
    PURCHASE_CONTINUE_NEEDS_TAP_CITIZENSHIP:
      "Purchase:Continue:NeedsTap:Citizenship",
    PURCHASE_BLOCKED_ALREADY_OWNED_CITIZENSHIP:
      "Purchase:Blocked:AlreadyOwned:Citizenship",
    PURCHASE_BLOCKED_EARLIER_PURCHASE_PENDING_CITIZENSHIP:
      "Purchase:Blocked:EarlierPurchasePending:Citizenship",
    // ADR-126 (task 0510). HeldOnOtherProfile = the reconcile says another
    // profile of this verified login holds it (once per page per product);
    // Blocked:OtherProfile = a purchase tap ended there, no payment window.
    PURCHASE_HELD_ON_OTHER_PROFILE_CITIZENSHIP:
      "Purchase:HeldOnOtherProfile:Citizenship",
    PURCHASE_BLOCKED_OTHER_PROFILE_CITIZENSHIP:
      "Purchase:Blocked:OtherProfile:Citizenship",

    PATTERN_STARTED_DIAGONAL: "Purchase:Started:TerritoryPatternDiagonal",
    PATTERN_COMPLETED_DIAGONAL: "Purchase:Completed:TerritoryPatternDiagonal",
    PATTERN_ABANDONED_DIAGONAL: "Purchase:Abandoned:TerritoryPatternDiagonal",
    PATTERN_LOGIN_REQUESTED_DIAGONAL:
      "Purchase:Login:Requested:TerritoryPatternDiagonal",
    PATTERN_LOGIN_SUCCEEDED_DIAGONAL:
      "Purchase:Login:Succeeded:TerritoryPatternDiagonal",
    PATTERN_LOGIN_CANCELLED_DIAGONAL:
      "Purchase:Login:Cancelled:TerritoryPatternDiagonal",
    PATTERN_LOGIN_PROFILE_FAILED_DIAGONAL:
      "Purchase:Login:ProfileFailed:TerritoryPatternDiagonal",
    PATTERN_CONTINUE_READY_DIAGONAL:
      "Purchase:Continue:Ready:TerritoryPatternDiagonal",
    PATTERN_CONTINUE_NEEDS_TAP_DIAGONAL:
      "Purchase:Continue:NeedsTap:TerritoryPatternDiagonal",
    PATTERN_BLOCKED_ALREADY_OWNED_DIAGONAL:
      "Purchase:Blocked:AlreadyOwned:TerritoryPatternDiagonal",
    PATTERN_BLOCKED_EARLIER_PURCHASE_PENDING_DIAGONAL:
      "Purchase:Blocked:EarlierPurchasePending:TerritoryPatternDiagonal",
    PATTERN_BLOCKED_CANNOT_VERIFY_DIAGONAL:
      "Purchase:Blocked:CannotVerify:TerritoryPatternDiagonal",
    PATTERN_HELD_ON_OTHER_PROFILE_DIAGONAL:
      "Purchase:HeldOnOtherProfile:TerritoryPatternDiagonal",
    PATTERN_BLOCKED_OTHER_PROFILE_DIAGONAL:
      "Purchase:Blocked:OtherProfile:TerritoryPatternDiagonal",
    PATTERN_RESTART_SHOWN_DIAGONAL:
      "Purchase:RestartPrompt:Shown:TerritoryPatternDiagonal",
    PATTERN_RESTART_RESTART_DIAGONAL:
      "Purchase:RestartPrompt:Restart:TerritoryPatternDiagonal",
    PATTERN_RESTART_LATER_DIAGONAL:
      "Purchase:RestartPrompt:Later:TerritoryPatternDiagonal",
    PATTERN_OFFER_SHOWN_DIAGONAL:
      "Purchase:Offer:Shown:TerritoryPatternDiagonal",
    PATTERN_PAYMENT_RETURNED_DIAGONAL:
      "Purchase:Payment:Returned:TerritoryPatternDiagonal",
    PATTERN_RECOVERED_DIAGONAL:
      "Purchase:Grant:Recovered:TerritoryPatternDiagonal",
    PATTERN_SELECTED_DIAGONAL: "Pattern:Selected:TerritoryPatternDiagonal",
    PATTERN_APPLIED_DIAGONAL: "Pattern:Applied:TerritoryPatternDiagonal",
    PATTERN_STARTED_MOUNTAIN_RIDGE:
      "Purchase:Started:TerritoryPatternMountainRidge",
    PATTERN_COMPLETED_MOUNTAIN_RIDGE:
      "Purchase:Completed:TerritoryPatternMountainRidge",
    PATTERN_ABANDONED_MOUNTAIN_RIDGE:
      "Purchase:Abandoned:TerritoryPatternMountainRidge",
    PATTERN_LOGIN_REQUESTED_MOUNTAIN_RIDGE:
      "Purchase:Login:Requested:TerritoryPatternMountainRidge",
    PATTERN_LOGIN_SUCCEEDED_MOUNTAIN_RIDGE:
      "Purchase:Login:Succeeded:TerritoryPatternMountainRidge",
    PATTERN_LOGIN_CANCELLED_MOUNTAIN_RIDGE:
      "Purchase:Login:Cancelled:TerritoryPatternMountainRidge",
    PATTERN_LOGIN_PROFILE_FAILED_MOUNTAIN_RIDGE:
      "Purchase:Login:ProfileFailed:TerritoryPatternMountainRidge",
    PATTERN_CONTINUE_READY_MOUNTAIN_RIDGE:
      "Purchase:Continue:Ready:TerritoryPatternMountainRidge",
    PATTERN_CONTINUE_NEEDS_TAP_MOUNTAIN_RIDGE:
      "Purchase:Continue:NeedsTap:TerritoryPatternMountainRidge",
    PATTERN_BLOCKED_ALREADY_OWNED_MOUNTAIN_RIDGE:
      "Purchase:Blocked:AlreadyOwned:TerritoryPatternMountainRidge",
    PATTERN_BLOCKED_EARLIER_PURCHASE_PENDING_MOUNTAIN_RIDGE:
      "Purchase:Blocked:EarlierPurchasePending:TerritoryPatternMountainRidge",
    PATTERN_BLOCKED_CANNOT_VERIFY_MOUNTAIN_RIDGE:
      "Purchase:Blocked:CannotVerify:TerritoryPatternMountainRidge",
    PATTERN_HELD_ON_OTHER_PROFILE_MOUNTAIN_RIDGE:
      "Purchase:HeldOnOtherProfile:TerritoryPatternMountainRidge",
    PATTERN_BLOCKED_OTHER_PROFILE_MOUNTAIN_RIDGE:
      "Purchase:Blocked:OtherProfile:TerritoryPatternMountainRidge",
    PATTERN_RESTART_SHOWN_MOUNTAIN_RIDGE:
      "Purchase:RestartPrompt:Shown:TerritoryPatternMountainRidge",
    PATTERN_RESTART_RESTART_MOUNTAIN_RIDGE:
      "Purchase:RestartPrompt:Restart:TerritoryPatternMountainRidge",
    PATTERN_RESTART_LATER_MOUNTAIN_RIDGE:
      "Purchase:RestartPrompt:Later:TerritoryPatternMountainRidge",
    PATTERN_OFFER_SHOWN_MOUNTAIN_RIDGE:
      "Purchase:Offer:Shown:TerritoryPatternMountainRidge",
    PATTERN_PAYMENT_RETURNED_MOUNTAIN_RIDGE:
      "Purchase:Payment:Returned:TerritoryPatternMountainRidge",
    PATTERN_RECOVERED_MOUNTAIN_RIDGE:
      "Purchase:Grant:Recovered:TerritoryPatternMountainRidge",
    PATTERN_SELECTED_MOUNTAIN_RIDGE:
      "Pattern:Selected:TerritoryPatternMountainRidge",
    PATTERN_APPLIED_MOUNTAIN_RIDGE:
      "Pattern:Applied:TerritoryPatternMountainRidge",
    PATTERN_STARTED_CIRCUIT_BOARD:
      "Purchase:Started:TerritoryPatternCircuitBoard",
    PATTERN_COMPLETED_CIRCUIT_BOARD:
      "Purchase:Completed:TerritoryPatternCircuitBoard",
    PATTERN_ABANDONED_CIRCUIT_BOARD:
      "Purchase:Abandoned:TerritoryPatternCircuitBoard",
    PATTERN_LOGIN_REQUESTED_CIRCUIT_BOARD:
      "Purchase:Login:Requested:TerritoryPatternCircuitBoard",
    PATTERN_LOGIN_SUCCEEDED_CIRCUIT_BOARD:
      "Purchase:Login:Succeeded:TerritoryPatternCircuitBoard",
    PATTERN_LOGIN_CANCELLED_CIRCUIT_BOARD:
      "Purchase:Login:Cancelled:TerritoryPatternCircuitBoard",
    PATTERN_LOGIN_PROFILE_FAILED_CIRCUIT_BOARD:
      "Purchase:Login:ProfileFailed:TerritoryPatternCircuitBoard",
    PATTERN_CONTINUE_READY_CIRCUIT_BOARD:
      "Purchase:Continue:Ready:TerritoryPatternCircuitBoard",
    PATTERN_CONTINUE_NEEDS_TAP_CIRCUIT_BOARD:
      "Purchase:Continue:NeedsTap:TerritoryPatternCircuitBoard",
    PATTERN_BLOCKED_ALREADY_OWNED_CIRCUIT_BOARD:
      "Purchase:Blocked:AlreadyOwned:TerritoryPatternCircuitBoard",
    PATTERN_BLOCKED_EARLIER_PURCHASE_PENDING_CIRCUIT_BOARD:
      "Purchase:Blocked:EarlierPurchasePending:TerritoryPatternCircuitBoard",
    PATTERN_BLOCKED_CANNOT_VERIFY_CIRCUIT_BOARD:
      "Purchase:Blocked:CannotVerify:TerritoryPatternCircuitBoard",
    PATTERN_HELD_ON_OTHER_PROFILE_CIRCUIT_BOARD:
      "Purchase:HeldOnOtherProfile:TerritoryPatternCircuitBoard",
    PATTERN_BLOCKED_OTHER_PROFILE_CIRCUIT_BOARD:
      "Purchase:Blocked:OtherProfile:TerritoryPatternCircuitBoard",
    PATTERN_RESTART_SHOWN_CIRCUIT_BOARD:
      "Purchase:RestartPrompt:Shown:TerritoryPatternCircuitBoard",
    PATTERN_RESTART_RESTART_CIRCUIT_BOARD:
      "Purchase:RestartPrompt:Restart:TerritoryPatternCircuitBoard",
    PATTERN_RESTART_LATER_CIRCUIT_BOARD:
      "Purchase:RestartPrompt:Later:TerritoryPatternCircuitBoard",
    PATTERN_OFFER_SHOWN_CIRCUIT_BOARD:
      "Purchase:Offer:Shown:TerritoryPatternCircuitBoard",
    PATTERN_PAYMENT_RETURNED_CIRCUIT_BOARD:
      "Purchase:Payment:Returned:TerritoryPatternCircuitBoard",
    PATTERN_RECOVERED_CIRCUIT_BOARD:
      "Purchase:Grant:Recovered:TerritoryPatternCircuitBoard",
    PATTERN_SELECTED_CIRCUIT_BOARD:
      "Pattern:Selected:TerritoryPatternCircuitBoard",
    PATTERN_APPLIED_CIRCUIT_BOARD:
      "Pattern:Applied:TerritoryPatternCircuitBoard",

    // Ad impressions (task 0020). Fired on a real impression (onClose
    // wasShown === true), not per attempt; no tier dimension — the tiered
    // variants are task 0299. No banner events: our code never shows one.
    AD_INTERSTITIAL: "Ad:Interstitial",
    // Task 0248: an interstitial REQUEST the paid-citizen gate suppressed (SDK
    // present). Counts requests, not ads — an upper bound on impressions given
    // up. Deliberately outside `Ad:Interstitial:*`, which 0299 reserves for
    // tiered SHOWN ads. No value, no placement.
    AD_INTERSTITIAL_SUPPRESSED_PAID_CITIZEN:
      "Ad:InterstitialSuppressed:PaidCitizen",
    // Task 0488: an interstitial request skipped because a rewarded video
    // closed under a minute ago — no back-to-back ads.
    AD_INTERSTITIAL_SUPPRESSED_AFTER_REWARDED:
      "Ad:InterstitialSuppressed:AfterRewarded",

    // Rewarded video funnel (task 0488): offer → press → open → watched →
    // server-confirmed reward. No ids, no game id; value only on Granted (XP).
    AD_REWARDED_OFFER_SHOWN: "Ad:Rewarded:OfferShown",
    AD_REWARDED_PRESSED: "Ad:Rewarded:Pressed",
    AD_REWARDED_OPENED: "Ad:Rewarded:Opened",
    AD_REWARDED_WATCHED: "Ad:Rewarded:Watched",
    AD_REWARDED_CLOSED_EARLY: "Ad:Rewarded:ClosedEarly",
    AD_REWARDED_ERROR: "Ad:Rewarded:Error",
    AD_REWARDED_UNAVAILABLE: "Ad:Rewarded:Unavailable",
    AD_REWARDED_REWARD_GRANTED: "Ad:Rewarded:Reward:Granted",
    AD_REWARDED_REWARD_DUPLICATE: "Ad:Rewarded:Reward:Duplicate",
    AD_REWARDED_REWARD_NOT_CREDITED: "Ad:Rewarded:Reward:NotCredited",
    AD_REWARDED_REWARD_FAILED: "Ad:Rewarded:Reward:Failed",
    AD_REWARDED_LOGIN_OFFER_SHOWN: "Ad:Rewarded:LoginOfferShown",
    AD_REWARDED_LOGIN_PRESSED: "Ad:Rewarded:LoginPressed",
    AD_REWARDED_LOGIN_COMPLETED: "Ad:Rewarded:LoginCompleted",
    // Paid and earned citizens alike, on purpose: it cannot tell them apart.
    AD_REWARDED_SUPPRESSED_CITIZEN: "Ad:RewardedSuppressed:Citizen",

    BUILD_STALE_DETECTED: "Build:StaleDetected",

    // Profile login session (task 0273, S4). One login per logged-in page load,
    // fired even while the citizenship card is hidden — nothing else is visible,
    // so these are the only signal that the session path works. Never fired for a
    // guest or with the profile API unconfigured.
    PROFILE_LOGIN_SUCCEEDED: "Profile:Login:Succeeded",
    // Additional to Succeeded, when the server created the player row.
    PROFILE_LOGIN_CREATED: "Profile:Login:Created",
    PROFILE_LOGIN_FAILED_TIMEOUT: "Profile:Login:Failed:Timeout",
    // Any 503: today `session_unavailable`, later S5's `creation_paused`.
    PROFILE_LOGIN_FAILED_UNAVAILABLE: "Profile:Login:Failed:Unavailable",
    // Network error, any other non-2xx, or a body that fails the schema.
    PROFILE_LOGIN_FAILED_ERROR: "Profile:Login:Failed:Error",
    // A held token was rejected (401) and a fresh login was started for it.
    PROFILE_SESSION_RELOGIN: "Profile:Session:Relogin",

    // Yandex signed player data for the login (task 0325, S2; owner ruling D2).
    // At most ONE of these four per login's take of the signature; guests fire
    // none. They carry
    // nothing but the name — plus, on Ready, the ms held (task 0372), and on
    // Waited/Timeout, the wait in ms as the value.
    // The pre-fetch had already finished when login asked for it.
    PROFILE_LOGIN_SIGNATURE_READY: "Profile:Login:Signature:Ready",
    // Login waited for it and it arrived; value = ms waited.
    PROFILE_LOGIN_SIGNATURE_WAITED: "Profile:Login:Signature:Waited",
    // The 60 s hang safety net fired (owner ruling D1); value = ms waited. The
    // player logs in unverified. This is the event that sizes the hang problem.
    PROFILE_LOGIN_SIGNATURE_TIMEOUT: "Profile:Login:Signature:Timeout",
    // The signed call threw, returned no string, or returned an over-long one.
    PROFILE_LOGIN_SIGNATURE_FAILED: "Profile:Login:Signature:Failed",

    // Signature age at take, by boot kind (task 0372, A1). One per take that
    // returns a signature, relogins included. No value — the label is the bracket
    // (device clock), never the raw age. Labels map one to one to 0366's server
    // brackets (SignatureAgeAnalytics.ts); Unreadable = issuedAt could not be read.
    PROFILE_LOGIN_SIGNATURE_AGE_FIRST_BOOT_FRESH:
      "Profile:Login:SignatureAge:FirstBoot:Fresh",
    PROFILE_LOGIN_SIGNATURE_AGE_FIRST_BOOT_FUTURE_5M_15M:
      "Profile:Login:SignatureAge:FirstBoot:Future5m15m",
    PROFILE_LOGIN_SIGNATURE_AGE_FIRST_BOOT_FUTURE_OVER_15M:
      "Profile:Login:SignatureAge:FirstBoot:FutureOver15m",
    PROFILE_LOGIN_SIGNATURE_AGE_FIRST_BOOT_PAST_15M_20M:
      "Profile:Login:SignatureAge:FirstBoot:Past15m20m",
    PROFILE_LOGIN_SIGNATURE_AGE_FIRST_BOOT_PAST_20M_30M:
      "Profile:Login:SignatureAge:FirstBoot:Past20m30m",
    PROFILE_LOGIN_SIGNATURE_AGE_FIRST_BOOT_PAST_30M_1H:
      "Profile:Login:SignatureAge:FirstBoot:Past30m1h",
    PROFILE_LOGIN_SIGNATURE_AGE_FIRST_BOOT_PAST_1H_6H:
      "Profile:Login:SignatureAge:FirstBoot:Past1h6h",
    PROFILE_LOGIN_SIGNATURE_AGE_FIRST_BOOT_PAST_6H_24H:
      "Profile:Login:SignatureAge:FirstBoot:Past6h24h",
    PROFILE_LOGIN_SIGNATURE_AGE_FIRST_BOOT_PAST_OVER_24H:
      "Profile:Login:SignatureAge:FirstBoot:PastOver24h",
    PROFILE_LOGIN_SIGNATURE_AGE_FIRST_BOOT_UNREADABLE:
      "Profile:Login:SignatureAge:FirstBoot:Unreadable",
    PROFILE_LOGIN_SIGNATURE_AGE_AFTER_MATCH_FRESH:
      "Profile:Login:SignatureAge:AfterMatch:Fresh",
    PROFILE_LOGIN_SIGNATURE_AGE_AFTER_MATCH_FUTURE_5M_15M:
      "Profile:Login:SignatureAge:AfterMatch:Future5m15m",
    PROFILE_LOGIN_SIGNATURE_AGE_AFTER_MATCH_FUTURE_OVER_15M:
      "Profile:Login:SignatureAge:AfterMatch:FutureOver15m",
    PROFILE_LOGIN_SIGNATURE_AGE_AFTER_MATCH_PAST_15M_20M:
      "Profile:Login:SignatureAge:AfterMatch:Past15m20m",
    PROFILE_LOGIN_SIGNATURE_AGE_AFTER_MATCH_PAST_20M_30M:
      "Profile:Login:SignatureAge:AfterMatch:Past20m30m",
    PROFILE_LOGIN_SIGNATURE_AGE_AFTER_MATCH_PAST_30M_1H:
      "Profile:Login:SignatureAge:AfterMatch:Past30m1h",
    PROFILE_LOGIN_SIGNATURE_AGE_AFTER_MATCH_PAST_1H_6H:
      "Profile:Login:SignatureAge:AfterMatch:Past1h6h",
    PROFILE_LOGIN_SIGNATURE_AGE_AFTER_MATCH_PAST_6H_24H:
      "Profile:Login:SignatureAge:AfterMatch:Past6h24h",
    PROFILE_LOGIN_SIGNATURE_AGE_AFTER_MATCH_PAST_OVER_24H:
      "Profile:Login:SignatureAge:AfterMatch:PastOver24h",
    PROFILE_LOGIN_SIGNATURE_AGE_AFTER_MATCH_UNREADABLE:
      "Profile:Login:SignatureAge:AfterMatch:Unreadable",
    // Task 0404 (§2.9): the boot follows a press of the long-session refresh
    // popup. PastOver24h here = Yandex handed back the same old signed data, so
    // that player came back unverified.
    PROFILE_LOGIN_SIGNATURE_AGE_AFTER_REFRESH_POPUP_FRESH:
      "Profile:Login:SignatureAge:AfterRefreshPopup:Fresh",
    PROFILE_LOGIN_SIGNATURE_AGE_AFTER_REFRESH_POPUP_FUTURE_5M_15M:
      "Profile:Login:SignatureAge:AfterRefreshPopup:Future5m15m",
    PROFILE_LOGIN_SIGNATURE_AGE_AFTER_REFRESH_POPUP_FUTURE_OVER_15M:
      "Profile:Login:SignatureAge:AfterRefreshPopup:FutureOver15m",
    PROFILE_LOGIN_SIGNATURE_AGE_AFTER_REFRESH_POPUP_PAST_15M_20M:
      "Profile:Login:SignatureAge:AfterRefreshPopup:Past15m20m",
    PROFILE_LOGIN_SIGNATURE_AGE_AFTER_REFRESH_POPUP_PAST_20M_30M:
      "Profile:Login:SignatureAge:AfterRefreshPopup:Past20m30m",
    PROFILE_LOGIN_SIGNATURE_AGE_AFTER_REFRESH_POPUP_PAST_30M_1H:
      "Profile:Login:SignatureAge:AfterRefreshPopup:Past30m1h",
    PROFILE_LOGIN_SIGNATURE_AGE_AFTER_REFRESH_POPUP_PAST_1H_6H:
      "Profile:Login:SignatureAge:AfterRefreshPopup:Past1h6h",
    PROFILE_LOGIN_SIGNATURE_AGE_AFTER_REFRESH_POPUP_PAST_6H_24H:
      "Profile:Login:SignatureAge:AfterRefreshPopup:Past6h24h",
    PROFILE_LOGIN_SIGNATURE_AGE_AFTER_REFRESH_POPUP_PAST_OVER_24H:
      "Profile:Login:SignatureAge:AfterRefreshPopup:PastOver24h",
    PROFILE_LOGIN_SIGNATURE_AGE_AFTER_REFRESH_POPUP_UNREADABLE:
      "Profile:Login:SignatureAge:AfterRefreshPopup:Unreadable",

    // Second signed call (task 0372, A2): only on the page load's FIRST take, only
    // when that signature is past-stale; never retried. Compares the two issuedAt
    // values (no clock). Login sends the ORIGINAL signature (owner ruling); the
    // second call is started, not awaited, inside the take, so login is not held up.
    // Failed = threw, no usable signature, Unreadable, or silent for 60 s.
    PROFILE_LOGIN_SIGNATURE_REFETCH_NEWER:
      "Profile:Login:Signature:Refetch:Newer",
    PROFILE_LOGIN_SIGNATURE_REFETCH_SAME:
      "Profile:Login:Signature:Refetch:Same",
    PROFILE_LOGIN_SIGNATURE_REFETCH_OLDER:
      "Profile:Login:Signature:Refetch:Older",
    PROFILE_LOGIN_SIGNATURE_REFETCH_FAILED:
      "Profile:Login:Signature:Refetch:Failed",

    // Restart-after-login (task 0273, owner ruling D3). Requested fires when the
    // auth dialog reported success; exactly one of Performed / Suppressed:* follows.
    PROFILE_LOGIN_RESTART_REQUESTED: "Profile:Login:Restart:Requested",
    PROFILE_LOGIN_RESTART_PERFORMED: "Profile:Login:Restart:Performed",
    // The player closed the dialog / it failed — no reload, card stays guest.
    PROFILE_LOGIN_RESTART_CANCELLED: "Profile:Login:Restart:Cancelled",
    PROFILE_LOGIN_RESTART_SUPPRESSED_IN_MATCH:
      "Profile:Login:Restart:Suppressed:InMatch",
    PROFILE_LOGIN_RESTART_SUPPRESSED_LATCHED:
      "Profile:Login:Restart:Suppressed:Latched",
    // sessionStorage is null or throws, so the once-per-load cap cannot be held
    // and no reload happens. Owner-approved sixth event (review round 1, R4) —
    // the approved plan §3.6 named five; without it these two paths leave a
    // Requested with no outcome at all.
    PROFILE_LOGIN_RESTART_SUPPRESSED_NO_STORAGE:
      "Profile:Login:Restart:Suppressed:NoStorage",

    // Private-lobby usage funnel (task 0451), all fired through
    // PrivateLobbyAnalytics.ts. One per player action, never on a timer; no
    // lobby code, link or id ever goes into a name or a value.
    // Host window: the create request answered OK while the window was still
    // open / the create request failed.
    PRIVATE_LOBBY_CREATED: "PrivateLobby:Created",
    PRIVATE_LOBBY_CREATE_FAILED: "PrivateLobby:CreateFailed",
    // The host's first successful invite copy in this opening of the window:
    // Link = a link was copied, Code = the bare code. Failed = the first copy
    // that failed (task 0380's copy-failed state), latched on its own.
    PRIVATE_LOBBY_INVITE_COPIED_LINK: "PrivateLobby:InviteCopied:Link",
    PRIVATE_LOBBY_INVITE_COPIED_CODE: "PrivateLobby:InviteCopied:Code",
    PRIVATE_LOBBY_INVITE_COPY_FAILED: "PrivateLobby:InviteCopyFailed",
    // Start let through (a second tap while starting is ignored) / Start
    // failed, value = HTTP status, 0 when the request threw.
    PRIVATE_LOBBY_START_TAPPED: "PrivateLobby:Start:Tapped",
    PRIVATE_LOBBY_START_FAILED: "PrivateLobby:Start:Failed",
    // A fresh private match start (never a reconnect or a replay), fired right
    // after Game:Start and Game:Mode:Multiplayer, which keep their meaning.
    PRIVATE_LOBBY_MATCH_STARTED_HOST: "PrivateLobby:MatchStarted:Host",
    PRIVATE_LOBBY_MATCH_STARTED_GUEST: "PrivateLobby:MatchStarted:Guest",
    // That match ended (a finish or a leave), value = match seconds, beside
    // Match:Duration.
    PRIVATE_LOBBY_MATCH_ENDED: "PrivateLobby:MatchEnded",
    // The player closed the lobby window themselves while in the lobby.
    PRIVATE_LOBBY_LEFT_HOST: "PrivateLobby:Left:Host",
    PRIVATE_LOBBY_LEFT_GUEST: "PrivateLobby:Left:Guest",
    // A guest's join was sent: Link = the window opened with a code (invite
    // payload or #join=), Code = typed or pasted, then Join pressed.
    PRIVATE_LOBBY_JOINED_LINK: "PrivateLobby:Joined:Link",
    PRIVATE_LOBBY_JOINED_CODE: "PrivateLobby:Joined:Code",
    // A guest's lookup found no such lobby / errored (network or HTTP).
    PRIVATE_LOBBY_JOIN_FAILED_NOT_FOUND: "PrivateLobby:JoinFailed:NotFound",
    PRIVATE_LOBBY_JOIN_FAILED_ERROR: "PrivateLobby:JoinFailed:Error",
  },

  uiElementIds: {
    announcementsBell: "AnnouncementsBell",
    // Tab strip inside the announcements popup — rendered only for citizens
    // (task 0012), so non-citizens/guests never fire these.
    announcementsTabGlobal: "AnnouncementsTabGlobal",
    announcementsTabPersonal: "AnnouncementsTabPersonal",
    telegramLinkStartScreen: "TelegramLinkStartScreen",
    telegramLinkGameEnd: "TelegramLinkGameEnd",
    vkLinkStartScreen: "VkLinkStartScreen",
    vkLinkGameEnd: "VkLinkGameEnd",
    // Under the "held on another profile" line, card and explainer (task 0510).
    telegramLinkHeldElsewhere: "TelegramLinkHeldElsewhere",
    vkLinkHeldElsewhere: "VkLinkHeldElsewhere",
    tutorialSkipBtnCorner: "TutorialSkipBtnCorner",
    tutorialSkipBtnInline: "TutorialSkipBtnInline",
    multiplayerTab: "MultiplayerTab",
    singleplayerTab: "SingleplayerTab",
    // The start screen's Private tab (task 0412); exists only when the
    // private-lobby rule is on.
    privateTab: "PrivateTab",
    citizenshipLoginToEarn: "CitizenshipLoginToEarn",
    // Fired by 0018's "Buy Citizenship" CTA (via logUiTapEvent) — no UI in 0019.
    purchaseCitizenship: "PurchaseCitizenship",
    // The Buy and Login buttons inside the citizenship explainer popup (task
    // 0301) — separate from the card's own, so the popup's share is countable.
    purchaseCitizenshipExplainer: "PurchaseCitizenshipExplainer",
    // An earned citizen's Buy in the explainer popup (task 0409) — counts
    // upgrades apart from first purchases.
    purchasePaidCitizenshipExplainer: "PurchasePaidCitizenshipExplainer",
    citizenshipLoginExplainer: "CitizenshipLoginExplainer",
    // The guest's "Log in and buy" in the explainer popup (task 0495).
    purchaseLoginCitizenshipExplainer: "PurchaseLoginCitizenshipExplainer",
  },

  // Where the citizenship explainer popup was opened from (task 0301): the
  // suffix of Citizenship:Explainer:Opened:{Source}.
  citizenshipExplainerSources: {
    cardLink: "CardLink",
    instructions: "Instructions",
    lockedFeature: "LockedFeature",
  },

  // Citizen perks shown locked to everyone else (task 0302). One id per perk;
  // later perks (0249, 0030, ...) add theirs here.
  lockedFeatureIds: {
    privateLobby: "PrivateLobby",
  },

  progressionEventStatus: {
    Undefined: 0,
    Start: 1,
    Complete: 2,
    Fail: 3,
  },

  experiments: {
    // Yandex.Games remote flag for testing of showing more ads during interstitial
    // JOIN_MORE_ADS_FLAG_NAME: "join_more_ads",
    // JOIN_MORE_ADS_FLAG_VALUE: "enabled",
    EMAIL_SUBSCRIBE_BUTTON_FLAG_NAME: "email_subscribe_button",
    EMAIL_SUBSCRIBE_BUTTON_ENABLED_VALUE: "enabled",
    TELEGRAM_LINK_FLAG_NAME: "telegram_link",
    TELEGRAM_LINK_ENABLED_VALUE: "enabled",
    VK_LINK_FLAG_NAME: "vk_link",
    VK_LINK_ENABLED_VALUE: "enabled",
    CITIZENSHIP_UI_FLAG_NAME: "citizenship_ui",
    CITIZENSHIP_UI_ENABLED_VALUE: "enabled",
    TERRITORY_PATTERNS_PURCHASE_UI_FLAG_NAME: "territory_patterns_purchase_ui",
    TERRITORY_PATTERNS_PURCHASE_UI_ENABLED_VALUE: "enabled",
    // Shows the private-lobby row to NON-testers (task 0354); testers see it by
    // the tester marker below, with no flag. Starts unset: the owner sets it in
    // the console only once the release gate in 0354's brief is met. Visibility
    // only — the server never sees Yandex flags, so security is the server's
    // citizens-only start check, which runs whether this is on or off. Replaces
    // 0302's `private_lobbies` flag, which is no longer read.
    PRIVATE_LOBBIES_ALL_FLAG_NAME: "private_lobbies_all",
    PRIVATE_LOBBIES_ALL_ENABLED_VALUE: "enabled",
    // Remote on/off for the rewarded-video offer (task 0488). Unset = off, so
    // the offer stays dark until the owner turns it on in the console.
    REWARDED_VIDEO_FLAG_NAME: "rewarded_video",
    REWARDED_VIDEO_ENABLED_VALUE: "enabled",
    // Comma-separated player names for the one-player message popup (task
    // 0507). Its value is names, so it is never sent as an Experiment:* event.
    PLAYER_MESSAGE_TARGETS_FLAG_NAME: "player_message_targets",
  },

  // Tester marker (task 0302). When this localStorage key equals "1", getFlags()
  // is sent the client feature tester=1, so a Yandex console condition can turn
  // a flag on for testers only. Not a secret and carries no id or personal data.
  // Since task 0354 it also shows the private-lobby row directly.
  testerMarker: {
    STORAGE_KEY: "geoconflict_tester",
    STORAGE_VALUE: "1",
    CLIENT_FEATURE_NAME: "tester",
    CLIENT_FEATURE_VALUE: "1",
  },

  features: {
    // Local compile-time gate for the start-screen citizenship card (task 0054).
    // ON since the citizenship launch (0065 §6, owner ruling 2026-09-26). The
    // remote "citizenship_ui" Yandex experiment flag above is the runtime kill
    // switch; setting this back to false is the code-level rollback. This local
    // flag is checked first and absolutely, including in dev (no GAME_ENV
    // bypass — owner-ruled 2026-08-21).
    CITIZENSHIP_CARD_ENABLED: true,
  },

  ads: {
    interstitial: {
      join: {
        minDurationBeforeGameSec: 15,
        minOpenSlotsCount: 3,
      },
    },
  },
};

// Flags whose values must never reach analytics (task 0507: player names).
const EXPERIMENT_FLAGS_NOT_LOGGED: ReadonlySet<string> = new Set([
  flashistConstants.experiments.PLAYER_MESSAGE_TARGETS_FLAG_NAME,
]);

/** Only what reloadWithoutHash touches, so a test can pass plain objects. */
export interface ReloadWithoutHashTarget {
  location: Pick<Location, "pathname" | "search" | "hash" | "reload">;
  history: Pick<History, "replaceState" | "state">;
}

/**
 * Reload the current page without its hash, keeping the path and query string
 * (task 0404). If `replaceState` throws, it still reloads — the worst case is
 * today's `reloadApp()`, which keeps the hash.
 */
export function reloadWithoutHash(
  target: ReloadWithoutHashTarget = window,
): void {
  const { location, history } = target;
  if (location.hash !== "") {
    try {
      history.replaceState(
        history.state,
        "",
        location.pathname + location.search,
      );
    } catch {
      // Reload anyway (see above)
    }
  }
  location.reload();
}

/**
 * True only when the tester marker is set to exactly "1" (tasks 0302, 0354).
 * Never throws: storage that is blocked or throws (private mode, iframe policy)
 * just means "not a tester".
 */
export function isTesterMarkerSet(): boolean {
  const marker = flashistConstants.testerMarker;
  try {
    return localStorage.getItem(marker.STORAGE_KEY) === marker.STORAGE_VALUE;
  } catch {
    return false;
  }
}

/**
 * The client features to send with getFlags(), or null to call it with no
 * parameters exactly as before (task 0302). Only the tester marker is ever sent.
 * Never throws (see isTesterMarkerSet).
 */
export function readTesterClientFeatures(): Array<{
  name: string;
  value: string;
}> | null {
  if (!isTesterMarkerSet()) {
    return null;
  }
  const marker = flashistConstants.testerMarker;
  return [
    { name: marker.CLIENT_FEATURE_NAME, value: marker.CLIENT_FEATURE_VALUE },
  ];
}

// Working with analytics logs
export const flashist_logEventAnalytics = (event: string, value?: number) => {
  if (process.env.DEPLOY_ENV !== "prod") {
    console.log(
      "flashist_logEventAnalytics | logEvent __ event: ",
      event,
      " | value: ",
      value,
    );
    return;
  }

  try {
    let isNeedToSendValue: boolean = false;
    if (value !== undefined) {
      isNeedToSendValue = true;
    }
    GameAnalytics.addDesignEvent(event, value, isNeedToSendValue);
  } catch (error) {
    flashist_logErrorToAnalytics(
      "ERROR! flashist_logEventAnalytics | logEvent __ error: ",
      error,
    );
  }
};
//
// export const logProgressionEvent = (status, id1, id2?, id3?) => {
//     try {
//         GameAnalytics.addProgressionEvent(status, id1, id2, id3);

//     } catch (error) {
//         flashist_logErrorToAnalytics("ERROR! logProgressionEvent | addProgressionEvent __ error: ", error);
//     }
// }

// Working iwth unhendled errors
export const flashist_logErrorTypes = {
  UNDEFINED: "Undefined",
  ERROR: "Error",
  DEBUG: "Debug",
  INFO: "Info",
  WARNING: "Warning",
  CRITICAL: "Critical",
};
export const flashist_logErrorToAnalytics = (
  errorText: string,
  severity?: string,
) => {
  console.log(
    "flashist_logErrorToAnalytics __ errorText: ",
    errorText,
    " | severity: ",
    severity,
  );

  if (process.env.DEPLOY_ENV !== "prod") {
    return;
  }

  severity ??= flashist_logErrorTypes.ERROR;

  // Available strings for severity
  // "Undefined", "Debug", "Info", "Warning", "Error", "Critical"
  // GameAnalytics.addErrorEvent("Error", errorText);
  GameAnalytics.addErrorEvent(severity, errorText);

  //     EGAErrorSeverity[EGAErrorSeverity[] = 0] = "Undefined";
  //     EGAErrorSeverity[EGAErrorSeverity[] = 1] = "Debug";
  //     EGAErrorSeverity[EGAErrorSeverity[] = 2] = "Info";
  //     EGAErrorSeverity[EGAErrorSeverity[] = 3] = "Warning";
  //     EGAErrorSeverity[EGAErrorSeverity[] = 4] = "Error";
  //     EGAErrorSeverity[EGAErrorSeverity[] = 5] = "Critical";
};
window.onerror = function (msg, url, line, col, error) {
  // Note that col & error are new to the HTML 5 spec and may not be
  // supported in every browser.  It worked for me in Chrome.
  let extra = !col ? "" : "\ncolumn: " + col;
  extra += !error ? "" : "\nerror: " + error;

  // You can view the information in an alert to see things working like this:
  // alert("Error: " + msg + "\nurl: " + url + "\nline: " + line + extra);
  const errorText =
    "Error: " + msg + "\nurl: " + url + "\nline: " + line + extra;

  // TODO: Report this error via ajax so you can keep track
  //       of what pages have JS issues

  // var suppressErrorAlert = true;
  // // If you return true, then error alerts (like in older versions of
  // // Internet Explorer) will be suppressed.
  // return suppressErrorAlert;

  // GameIframeCommunicationManager.sendErrorAnalyticsEvent(errorText, ErrorEventSeverity.ERROR);
  flashist_logErrorToAnalytics(errorText, flashist_logErrorTypes.ERROR);

  return false;
};
window.addEventListener("unhandledrejection", (event) => {
  // console.error('Unhandled rejection (promise: ', event.promise, ', reason: ', event.reason, ').');
  let errorText =
    "Unhandled rejection:\npromise: " +
    event.promise +
    ",\nreason: " +
    event.reason;
  if (event.reason?.stack) {
    errorText += ",\nstack: " + event.reason?.stack;
  }
  errorText += "\n).";

  // GameIframeCommunicationManager.sendErrorAnalyticsEvent(errorText, ErrorEventSeverity.ERROR);
  flashist_logErrorToAnalytics(errorText, flashist_logErrorTypes.DEBUG);
});

// declare let YaGames: any;

const YANDEX_SDK_INIT_TIMEOUT_MS = 1000;
// Hard deadline for the blocking part of platform init (SDK init, player data,
// experiment flags). On expiry the app continues in degraded mode instead of
// hanging on the loading screen.
const PLATFORM_INIT_DEADLINE_MS = 5000;
/**
 * Task 0325 (S2). The longest `takeYandexPlayerSignature()` waits for the signed
 * call, counted from the moment login asks. A HANG safety net only — owner ruling
 * D1 (2026-09-29): no limit on a slow answer; only a request still silent after
 * this long counts as failed (the player then logs in unverified). A real failure
 * falls back at once, never waiting on this.
 */
export const SIGNED_PLAYER_HANG_MS = 60_000;
/**
 * A pre-fetched signature held longer than this (timed from when it was fetched)
 * is discarded and a fresh call made (ADR-116 B4). Kept after ADR-121 widened the
 * server's freshness window from 900 s to 24 h (task 0391); no longer needed for
 * freshness, but it still makes a login send a recently fetched signature.
 */
export const SIGNED_PLAYER_HELD_MAX_AGE_MS = 300_000;
const analyticEvents = flashistConstants.analyticEvents;
/**
 * Task 0372 (A1): the SignatureAge event for each boot kind and label. Typed as a
 * full Record, so a label added to SignatureAgeLabel without an event is a
 * compile error.
 */
const SIGNATURE_AGE_EVENTS: Record<
  "FirstBoot" | "AfterMatch" | "AfterRefreshPopup",
  Record<SignatureAgeLabel, string>
> = {
  FirstBoot: {
    Fresh: analyticEvents.PROFILE_LOGIN_SIGNATURE_AGE_FIRST_BOOT_FRESH,
    Future5m15m:
      analyticEvents.PROFILE_LOGIN_SIGNATURE_AGE_FIRST_BOOT_FUTURE_5M_15M,
    FutureOver15m:
      analyticEvents.PROFILE_LOGIN_SIGNATURE_AGE_FIRST_BOOT_FUTURE_OVER_15M,
    Past15m20m:
      analyticEvents.PROFILE_LOGIN_SIGNATURE_AGE_FIRST_BOOT_PAST_15M_20M,
    Past20m30m:
      analyticEvents.PROFILE_LOGIN_SIGNATURE_AGE_FIRST_BOOT_PAST_20M_30M,
    Past30m1h:
      analyticEvents.PROFILE_LOGIN_SIGNATURE_AGE_FIRST_BOOT_PAST_30M_1H,
    Past1h6h: analyticEvents.PROFILE_LOGIN_SIGNATURE_AGE_FIRST_BOOT_PAST_1H_6H,
    Past6h24h:
      analyticEvents.PROFILE_LOGIN_SIGNATURE_AGE_FIRST_BOOT_PAST_6H_24H,
    PastOver24h:
      analyticEvents.PROFILE_LOGIN_SIGNATURE_AGE_FIRST_BOOT_PAST_OVER_24H,
    Unreadable:
      analyticEvents.PROFILE_LOGIN_SIGNATURE_AGE_FIRST_BOOT_UNREADABLE,
  },
  AfterMatch: {
    Fresh: analyticEvents.PROFILE_LOGIN_SIGNATURE_AGE_AFTER_MATCH_FRESH,
    Future5m15m:
      analyticEvents.PROFILE_LOGIN_SIGNATURE_AGE_AFTER_MATCH_FUTURE_5M_15M,
    FutureOver15m:
      analyticEvents.PROFILE_LOGIN_SIGNATURE_AGE_AFTER_MATCH_FUTURE_OVER_15M,
    Past15m20m:
      analyticEvents.PROFILE_LOGIN_SIGNATURE_AGE_AFTER_MATCH_PAST_15M_20M,
    Past20m30m:
      analyticEvents.PROFILE_LOGIN_SIGNATURE_AGE_AFTER_MATCH_PAST_20M_30M,
    Past30m1h:
      analyticEvents.PROFILE_LOGIN_SIGNATURE_AGE_AFTER_MATCH_PAST_30M_1H,
    Past1h6h: analyticEvents.PROFILE_LOGIN_SIGNATURE_AGE_AFTER_MATCH_PAST_1H_6H,
    Past6h24h:
      analyticEvents.PROFILE_LOGIN_SIGNATURE_AGE_AFTER_MATCH_PAST_6H_24H,
    PastOver24h:
      analyticEvents.PROFILE_LOGIN_SIGNATURE_AGE_AFTER_MATCH_PAST_OVER_24H,
    Unreadable:
      analyticEvents.PROFILE_LOGIN_SIGNATURE_AGE_AFTER_MATCH_UNREADABLE,
  },
  AfterRefreshPopup: {
    Fresh: analyticEvents.PROFILE_LOGIN_SIGNATURE_AGE_AFTER_REFRESH_POPUP_FRESH,
    Future5m15m:
      analyticEvents.PROFILE_LOGIN_SIGNATURE_AGE_AFTER_REFRESH_POPUP_FUTURE_5M_15M,
    FutureOver15m:
      analyticEvents.PROFILE_LOGIN_SIGNATURE_AGE_AFTER_REFRESH_POPUP_FUTURE_OVER_15M,
    Past15m20m:
      analyticEvents.PROFILE_LOGIN_SIGNATURE_AGE_AFTER_REFRESH_POPUP_PAST_15M_20M,
    Past20m30m:
      analyticEvents.PROFILE_LOGIN_SIGNATURE_AGE_AFTER_REFRESH_POPUP_PAST_20M_30M,
    Past30m1h:
      analyticEvents.PROFILE_LOGIN_SIGNATURE_AGE_AFTER_REFRESH_POPUP_PAST_30M_1H,
    Past1h6h:
      analyticEvents.PROFILE_LOGIN_SIGNATURE_AGE_AFTER_REFRESH_POPUP_PAST_1H_6H,
    Past6h24h:
      analyticEvents.PROFILE_LOGIN_SIGNATURE_AGE_AFTER_REFRESH_POPUP_PAST_6H_24H,
    PastOver24h:
      analyticEvents.PROFILE_LOGIN_SIGNATURE_AGE_AFTER_REFRESH_POPUP_PAST_OVER_24H,
    Unreadable:
      analyticEvents.PROFILE_LOGIN_SIGNATURE_AGE_AFTER_REFRESH_POPUP_UNREADABLE,
  },
};
/** Task 0372 (A2): the Refetch event for each comparison outcome. */
const SIGNATURE_REFETCH_EVENTS: Record<SignatureRefetchResult, string> = {
  Newer: analyticEvents.PROFILE_LOGIN_SIGNATURE_REFETCH_NEWER,
  Same: analyticEvents.PROFILE_LOGIN_SIGNATURE_REFETCH_SAME,
  Older: analyticEvents.PROFILE_LOGIN_SIGNATURE_REFETCH_OLDER,
  Failed: analyticEvents.PROFILE_LOGIN_SIGNATURE_REFETCH_FAILED,
};
const sleepMs = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));
type YandexLoginStatus = "logged-in" | "guest" | "unknown";
/** One `getPlayer({ signed: true })` outcome. ⛔ `signature` is a credential. */
interface SignedPlayerFetch {
  signature: string | null;
  fetchedAtMs: number;
}
interface SignedPlayerPrefetch {
  promise: Promise<SignedPlayerFetch>;
  /** Set once `promise` settles, so a take can tell "ready" from "still waiting". */
  settled?: SignedPlayerFetch;
}

// Yandex catalog product shape (docs: sdk-purchases, re-checked 2026-08-14).
// Note it's `priceCurrencyCode`, not `currencyCode`.
export interface IProduct {
  id: string;
  title: string;
  description: string;
  imageURI: string;
  price: string;
  priceValue: string;
  priceCurrencyCode: string;
  getPriceCurrencyImage(size: "small" | "medium" | "svg"): string;
}

export type PaymentsCatalogStatus = "idle" | "ready" | "failed" | "unavailable";

export type SignedPurchasesResult =
  | { kind: "none" }
  | { kind: "signed"; signature: string }
  | { kind: "failed" };

/** How one rewarded video ended. Only `onRewarded` grants; this never does. */
export type RewardedVideoResult =
  | "watched"
  | "closed_early"
  | "error"
  | "unavailable";

/** Task 0488: no interstitial this soon after a rewarded video was on screen. */
export const INTERSTITIAL_GAP_AFTER_REWARDED_MS = 60_000;

// Module-level, not per instance: every showInterstitial() call site must see it.
let lastRewardedVideoClosedAtMs: number | null = null;

/** Test seam — forget the last rewarded video. */
export function resetRewardedVideoForTests(): void {
  lastRewardedVideoClosedAtMs = null;
}

function isInterstitialSuppressedAfterRewarded(): boolean {
  if (lastRewardedVideoClosedAtMs === null) {
    return false;
  }
  const elapsedMs = Date.now() - lastRewardedVideoClosedAtMs;
  return elapsedMs >= 0 && elapsedMs < INTERSTITIAL_GAP_AFTER_REWARDED_MS;
}

/** Analytics must never break an ad flow (the showInterstitial pattern). */
function logAdEventSafely(event: string): void {
  try {
    flashist_logEventAnalytics(event);
  } catch (error) {
    console.log(`FlashistFacade | ad event logging failed: ${event}`, error);
  }
}

export class FlashistFacade {
  private static _instance: FlashistFacade;
  public static get instance(): FlashistFacade {
    if (!FlashistFacade._instance) {
      FlashistFacade._instance = new FlashistFacade();
    }

    return FlashistFacade._instance;
  }

  // CONSTANTS
  public windowOrigin: string =
    window.location.origin + window.location.pathname;
  public rootPathname: string = window.location.pathname;

  public yaGamesAvailable: boolean = false;
  private hasLoggedYandexLoginStatus = false;
  private hasLoggedExperimentEvents = false;

  // Session:PlatformDegraded:{Cause} state (task 0328), each recorded where it
  // happens. The loader's own failure is read from the template's
  // window.flashist_sdkScriptLoadFailed at check time.
  private bootFollowsMatchExit = false;
  // Task 0404 (§2.9): this load follows the long-session popup's refresh.
  // Feeds only the SignatureAge boot kind, never the PlatformDegraded value.
  private bootFollowsLongSessionRefresh = false;
  // The SDK loader script has loaded or failed (set in yandexSdkInit).
  private sdkScriptSettled = false;
  // Which part of stage 1 the 5 s deadline caught. Stage-2 (player/flags)
  // deadlines leave it unset — those read as NoPlayer / NoFlags.
  private platformInitTimeoutStage: "script" | "init" | undefined;
  // YaGames.init() itself rejected (not a later step in its then-branch).
  private sdkInitRejected = false;
  private hasCheckedPlatformDegraded = false;
  private platformDegradedWithoutFlags = false;
  private hasLoggedPlatformRecovered = false;

  // SDK loader download retry (task 0330). Lazily created / optional, because
  // tests build facades via Object.create, which skips class-field initializers.
  private sdkLoaderReadyPromise?: Promise<void>;
  // A retry loaded the loader after the template's download failed.
  private sdkLoaderRecoveredByRetry?: boolean;
  // ...and it did so inside the 5 s deadline, so the boot was never degraded
  // by the download. Only this clears the ScriptFailed cause (review R1).
  private sdkLoaderRecoveredInDeadline?: boolean;
  // The loader tag was missing, so there is nothing to retry.
  private sdkLoaderRetryStopped?: boolean;
  private sdkLoaderRetriesMade?: number;
  private hasStartedSdkLoaderBackgroundRetry?: boolean;
  private hasLoggedSdkLoaderRetryOutcome?: boolean;

  public yandexGamesSDK: any;

  constructor() {
    // Platform detection. The production iframe template sets
    // window.flashist_isYandexPlatform before the (async) SDK script tag, so
    // this is reliable even before sdk.js has loaded. The YaGames check is a
    // fallback for HTML that loads sdk.js synchronously.
    if (
      (window as any).flashist_isYandexPlatform === true ||
      typeof (window as any).YaGames !== "undefined"
    ) {
      this.yaGamesAvailable = true;
    }

    // Deferred promises: created here so every internal
    // `await this.yandexInitPromise` contract holds regardless of when
    // initializePlatform() is called. Resolved during platform init — they
    // always resolve (never reject), even on SDK failure or timeout.
    this.yandexInitPromise = new Promise((resolve) => {
      this.yandexInitPromiseResolve = resolve;
    });
    this.yandexSdkInitPlayerPromise = new Promise((resolve) => {
      this.yandexSdkInitPlayerPromiseResolve = resolve;
    });
    this.initializationPromise = new Promise((resolve) => {
      this.initializationPromiseResolve = resolve;
    });
  }

  // Part 1 of initialization — everything that must NOT wait on external SDKs:
  // analytics bootstrap, device/platform info, session tracking. Called by
  // Bootstrap.ts at the very start, before the platform init gate blocks.
  private hasInitializedImmediate = false;
  public initializeImmediate(): void {
    if (this.hasInitializedImmediate) return;
    this.hasInitializedImmediate = true;

    // Read AND remove on every boot, healthy ones included, so a marker never
    // carries over to a later load (task 0328). Never throws.
    this.bootFollowsMatchExit = consumeMatchExitMarker();
    this.bootFollowsLongSessionRefresh = consumeLongSessionRefreshMarker();

    consumePendingSessionEnd((matchesPlayed) => {
      flashist_logEventAnalytics(
        flashistConstants.analyticEvents.SESSION_MATCHES_PLAYED,
        matchesPlayed,
      );
    });

    // Setting up Game Analytics — disabled for dev and staging builds to avoid
    // polluting production analytics data with non-production sessions.
    if (process.env.DEPLOY_ENV === "prod") {
      GameAnalytics.setEnabledInfoLog(true);
      GameAnalytics.setEnabledVerboseLog(true);

      // Platform custom dimensions
      const isMobile = isMobileDevice();
      const isYandex = this.yaGamesAvailable;
      GameAnalytics.setCustomDimension01(isMobile ? "mobile" : "desktop");
      GameAnalytics.setCustomDimension02(isYandex ? "yandex" : "web");

      GameAnalytics.configureBuild(version);
      GameAnalytics.initialize(
        "a1f0fb4335fe32696c3b76eb49612ead",
        "ba57db678bc9a1181bde9430bad83c6fa3b71862",
      );
      flashist_logEventAnalytics(
        flashistConstants.analyticEvents.SESSION_START,
      );
    }

    startSessionMatchTracking();

    // Device:Type — fired once per session after Session:Start
    const ua = navigator.userAgent;
    let deviceType: string;
    if (
      /SmartTV|SMART-TV|HbbTV|Tizen|WebOS|VIDAA|PlayStation|Xbox|Nintendo/i.test(
        ua,
      )
    ) {
      deviceType = flashistConstants.analyticEvents.DEVICE_TV;
    } else if (/iPad|Android(?!.*Mobile)/i.test(ua)) {
      deviceType = flashistConstants.analyticEvents.DEVICE_TABLET;
    } else if (
      window.matchMedia("(pointer: coarse)").matches ||
      /Android|iPhone/i.test(ua)
    ) {
      deviceType = flashistConstants.analyticEvents.DEVICE_MOBILE;
    } else {
      deviceType = flashistConstants.analyticEvents.DEVICE_DESKTOP;
    }
    flashist_logEventAnalytics(deviceType);

    // Platform:OS — fired once per session after Device:Type
    let osType: string;
    if (/Android/i.test(ua)) {
      osType = flashistConstants.analyticEvents.PLATFORM_ANDROID;
    } else if (/iPhone|iPad|iPod/i.test(ua)) {
      osType = flashistConstants.analyticEvents.PLATFORM_IOS;
    } else if (/Windows/i.test(ua)) {
      osType = flashistConstants.analyticEvents.PLATFORM_WINDOWS;
    } else if (/Mac OS X/i.test(ua)) {
      osType = flashistConstants.analyticEvents.PLATFORM_MACOS;
    } else if (/CrOS/i.test(ua)) {
      osType = flashistConstants.analyticEvents.PLATFORM_OTHER; // Chrome OS → other
    } else if (/Linux/i.test(ua)) {
      osType = flashistConstants.analyticEvents.PLATFORM_LINUX;
    } else {
      osType = flashistConstants.analyticEvents.PLATFORM_OTHER;
    }
    flashist_logEventAnalytics(osType);

    // Player:New — fired once ever (first visit); Player:Returning — fired every subsequent session start
    const FIRST_SEEN_KEY = "geoconflict.player.firstSeen";
    try {
      if (localStorage.getItem(FIRST_SEEN_KEY) === null) {
        localStorage.setItem(FIRST_SEEN_KEY, String(Date.now()));
        flashist_logEventAnalytics(flashistConstants.analyticEvents.PLAYER_NEW);
      } else {
        flashist_logEventAnalytics(
          flashistConstants.analyticEvents.PLAYER_RETURNING,
        );
      }
    } catch {
      // silently skip if storage is unavailable (e.g. sandboxed iframe)
    }

    logDaysPlayedAnalytics();
  }

  public readonly initializationPromise: Promise<void>;
  private initializationPromiseResolve!: () => void;

  // Part 2 of initialization — everything that depends on waiting: Yandex SDK
  // init, player data, experiment flags, language. Bounded by
  // PLATFORM_INIT_DEADLINE_MS; on timeout or SDK failure the app continues in
  // degraded mode (default flags, localStorage username, browser language, no ads).
  private hasStartedPlatformInit = false;
  public initializePlatform(): Promise<void> {
    if (!this.hasStartedPlatformInit) {
      this.hasStartedPlatformInit = true;
      // Checked at the citizenship card's own decision point — the game-init
      // gate, after the same flags wait — so merely slow flags are not counted
      // as missing (task 0328).
      void flashist_waitGameInitComplete().then(() =>
        this.logPlatformDegradedEvent(),
      );
      this.runPlatformInit()
        .catch((error) => {
          flashist_logErrorToAnalytics(
            `ERROR! FlashistFacade | initializePlatform __ error: ${error}`,
          );
        })
        .finally(() => {
          // Whatever happened above, unblock everything: the gate must never hang.
          this.yandexInitPromiseResolve();
          this.yandexSdkInitPlayerPromiseResolve();
          this.initializationPromiseResolve();
        });
    }
    return this.initializationPromise;
  }

  private async runPlatformInit(): Promise<void> {
    // ONE shared deadline for the whole blocking part of platform init: SDK
    // script + YaGames.init() + player/flags together may consume at most
    // PLATFORM_INIT_DEADLINE_MS before the app continues in degraded mode.
    const deadlinePromise = new Promise<"deadline">((resolve) =>
      setTimeout(() => resolve("deadline"), PLATFORM_INIT_DEADLINE_MS),
    );
    let deadlineEventLogged = false;
    const logDeadlineEvent = () => {
      if (deadlineEventLogged) return;
      deadlineEventLogged = true;
      flashist_logEventAnalytics(
        flashistConstants.analyticEvents.SESSION_PLATFORM_INIT_TIMEOUT,
      );
    };

    const sdkInitDone = this.yandexSdkInit();
    // The 1s login-status window starts only once the SDK script itself is
    // ready: before the async-script change the tag was synchronous (fully
    // downloaded before any bundle code ran), so the window measured
    // YaGames.init() latency only — preserved here. "Ready" includes the
    // in-deadline download retries (task 0330), so the window starts from the
    // loader that actually loaded. A never-loading script is covered by the
    // deadline race further down.
    const sdkReadyForSessionPromise = this.waitForSdkLoader().then(() =>
      this.waitForYandexSdkForSession(),
    );

    const sdkOutcome = await Promise.race([
      sdkInitDone.then(() => "done" as const),
      deadlinePromise,
    ]);
    if (sdkOutcome === "deadline") {
      this.platformInitTimeoutStage = this.sdkScriptSettled ? "init" : "script";
      logDeadlineEvent();
    }
    // SDK is ready, or we are committed to degraded mode — either way the
    // internal `await this.yandexInitPromise` consumers can proceed. If the
    // SDK arrives after the deadline, yandexGamesSDK is still assigned, so
    // runtime-only features (e.g. interstitials) recover late.
    this.yandexInitPromiseResolve();

    const sdkReady = await Promise.race([
      sdkReadyForSessionPromise,
      deadlinePromise.then(() => false as const),
    ]);
    if (!sdkReady) {
      // SDK timed out — yaGamesAvailable distinguishes "slow Yandex" from "no Yandex"
      this.logYandexLoginStatusEvent(
        this.yaGamesAvailable ? "unknown" : "guest",
      );
    } else if (!this.yandexGamesSDK) {
      // Init settled but produced no SDK object. On the Yandex platform this
      // means a failed script load or a rejected YaGames.init() — ambiguous,
      // not a real guest; only standalone/non-Yandex contexts are guests.
      this.logYandexLoginStatusEvent(
        this.yaGamesAvailable ? "unknown" : "guest",
      );
    } else {
      // SDK ready in time — schedule deferred status after player auth resolves
      this.scheduleYandexLoginStatusEvent();
    }

    // Player data, experiment flags, and the payments catalog in parallel,
    // sharing the same overall deadline — a hung getPlayer()/getFlags()/
    // getPayments() call must not block app start. A catalog that settles after
    // the deadline still flips to 'ready' late (same pattern as the flags).
    const playerInitResultPromise = this.initPlayer();
    this.playerInitResultPromise = playerInitResultPromise;
    const settledPromise = Promise.allSettled([
      playerInitResultPromise,
      this.loadExperimentFlags(),
      this.initPayments(),
    ]);
    const settledResults = await Promise.race([
      settledPromise,
      deadlinePromise.then(() => null),
    ]);
    this.yandexSdkInitPlayerPromiseResolve();
    // Task 0397 (0278 folded in): the boot's answer to "is the Yandex player
    // logged in?" — what isYandexAuthorized(), the citizenship card's first read
    // and startProfileSession() all see. A boot getPlayer() that lands only after
    // the deadline can flip it; whenYandexAuthorizedLate() tells the card to read
    // again. Never awaited; a rejected initPlayer() simply fires nothing.
    this.wasYandexAuthorizedAtBoot = this.isYandexLoggedIn();
    void playerInitResultPromise
      .then(() => this.markYandexAuthorizedLate())
      .catch(() => {});
    // Experiment cohort events fire when the flags actually settle — possibly
    // after the deadline; logExperimentEvents latches only once flags exist.
    void settledPromise.then(() => this.logExperimentEvents());
    // Sync flag snapshot for renderCitizenBadge(), which cannot await (0236).
    // Kicked off here, before Bootstrap loads Main.ts, and never awaited — it
    // must not extend the platform-init deadline.
    this.primeCitizenshipSurfacesSnapshot();

    if (settledResults === null) {
      logDeadlineEvent();
    } else {
      const [playerResult, flagsResult, paymentsResult] = settledResults;
      if (playerResult.status === "rejected") {
        console.warn("Init step failed: player init", playerResult.reason);
      }
      if (flagsResult.status === "rejected") {
        console.warn("Init step failed: experiment flags", flagsResult.reason);
      }
      if (paymentsResult.status === "rejected") {
        // initPayments never throws by design — belt and suspenders only.
        console.warn("Init step failed: payments", paymentsResult.reason);
      }
    }

    // Language code resolved here (after SDK settle) so LangSelector can read
    // it synchronously at upgrade time, before its first render.
    this.resolvedLanguageCode = await this.getLanguageCode().catch(() => "");

    // Apply experiment-driven config mutations — guaranteed to be after flags are loaded
    // const joinMoreAdsEnabled = await this.checkExperimentFlag(
    //     flashistConstants.experiments.JOIN_MORE_ADS_FLAG_NAME,
    //     flashistConstants.experiments.JOIN_MORE_ADS_FLAG_VALUE,
    // );
    // if (joinMoreAdsEnabled) {
    //     flashistConstants.ads.interstitial.join = flashistConstants.ads.interstitial.joinMoreAds;
    // }

    // OTEL user context (best-effort)
    const name = await this.getCurPlayerName().catch(() => undefined);
    if (name) setOtelUser(name);
  }

  private waitForYandexSdkForSession(): Promise<boolean> {
    const timeout = new Promise<false>((resolve) =>
      setTimeout(() => resolve(false), YANDEX_SDK_INIT_TIMEOUT_MS),
    );
    return Promise.race([
      this.yandexInitPromise.then(() => true as const),
      timeout,
    ]);
  }

  // The real initPlayer() promise (unlike yandexSdkInitPlayerPromise, which is
  // a deferred force-resolved at the deadline). Used by the late-SDK recovery
  // in yandexSdkInit: the field is only assigned once stage 2 of platform init
  // has run, so the recovery chain can tell a degraded boot (field set, no
  // player) from the normal path (field still unset at SDK-arrival time).
  private playerInitResultPromise: Promise<void> | undefined;

  private async resolveYandexLoginStatus(): Promise<YandexLoginStatus> {
    // Resolves at the latest when the platform deadline force-resolves the
    // deferred — the status event must fire exactly once per session even if
    // getPlayer() never settles.
    await this.yandexSdkInitPlayerPromise.catch(() => {});
    if (!this.yandexSdkPlayerObject) {
      // getPlayer() still pending past the deadline, or settled without a
      // player object — auth state undetermined.
      return "unknown";
    }
    return this.isYandexLoggedIn() ? "logged-in" : "guest";
  }

  private logYandexLoginStatusEvent(status: YandexLoginStatus): void {
    if (this.hasLoggedYandexLoginStatus) return;
    this.hasLoggedYandexLoginStatus = true;
    if (status === "logged-in") {
      flashist_logEventAnalytics(
        flashistConstants.analyticEvents.PLAYER_YANDEX_LOGGED_IN,
      );
    } else if (status === "guest") {
      flashist_logEventAnalytics(
        flashistConstants.analyticEvents.PLAYER_YANDEX_GUEST,
      );
    } else {
      flashist_logEventAnalytics(
        flashistConstants.analyticEvents.PLAYER_YANDEX_UNKNOWN,
      );
    }
  }

  private scheduleYandexLoginStatusEvent(): void {
    this.resolveYandexLoginStatus().then((status) => {
      this.logYandexLoginStatusEvent(status);
    });
  }

  /**
   * Session:PlatformDegraded:{Cause} (task 0328) — at most once per page, at the
   * game-init gate. Awaits the same flags load the citizenship card awaits, so
   * flags that are merely slow do not count as missing. Never throws.
   */
  private async logPlatformDegradedEvent(): Promise<void> {
    try {
      if (this.hasCheckedPlatformDegraded) return;
      this.hasCheckedPlatformDegraded = true;
      if (!this.yaGamesAvailable) return;

      await this.loadExperimentFlags();

      const cause = classifyPlatformDegradedCause({
        // A download a retry recovered inside the 5 s deadline is not why this
        // page is degraded (0330). A later save is: the boot already degraded.
        scriptFailed:
          (window as any).flashist_sdkScriptLoadFailed === true &&
          this.sdkLoaderRecoveredInDeadline !== true,
        scriptTimedOut: this.platformInitTimeoutStage === "script",
        initFailed: this.sdkInitRejected === true,
        initTimedOut: this.platformInitTimeoutStage === "init",
        hasSdk: !!this.yandexGamesSDK,
        hasPlayer: !!this.yandexSdkPlayerObject,
        hasFlags: !!this.yandexExperimentFlags,
      });
      if (cause === null) return;

      this.platformDegradedWithoutFlags = !this.yandexExperimentFlags;
      flashist_logEventAnalytics(
        flashistConstants.analyticEvents.SESSION_PLATFORM_DEGRADED_FIRST_PART +
          cause,
        this.bootFollowsMatchExit ? 1 : 0,
      );
    } catch {
      // Analytics only — must never affect boot
    }
  }

  /**
   * Session:PlatformRecovered (task 0328) — once per page, only when the
   * degraded event fired with the flags missing and the flags have now arrived
   * (late-SDK recovery). Those are the loads 0329 would rescue.
   */
  private logPlatformRecoveredIfDegraded(): void {
    if (this.hasLoggedPlatformRecovered) return;
    if (!this.platformDegradedWithoutFlags) return;
    if (!this.yandexExperimentFlags) return;
    this.hasLoggedPlatformRecovered = true;
    flashist_logEventAnalytics(
      flashistConstants.analyticEvents.SESSION_PLATFORM_RECOVERED,
      this.bootFollowsMatchExit ? 1 : 0,
    );
  }

  // Single place for working with URLS
  public changeHref(value) {
    let href = value;
    // Only the match exits navigate to the root path (the Stripe checkout URL
    // does not): mark the next boot as "follows a match exit" (task 0328).
    // markMatchExit never throws, so navigation always happens.
    if (value === this.rootPathname) {
      markMatchExit();
      // Flashist Adaptation (task 0331): keep the query string the platform
      // gave this iframe — Yandex's loader reads its SDK address from `sdk`.
      // Read now, not at construction. The hash is still dropped, so a
      // #join= / #refresh / #token-login is never replayed.
      href = value + window.location.search;
    }
    // window.location.href = value;
    window.location.href = href;
  }

  /**
   * Reload the CURRENT url, query string and hash included (task 0273, S4).
   * Deliberately not `changeHref(this.rootPathname)`: that drops the hash (and,
   * before task 0331, dropped the query too), and the Yandex Games iframe url is
   * handed to us by the platform — a reload keeps the whole url. Same primitive
   * as Bootstrap.ts's recovery reload and StaleBuildModal's REFRESH.
   */
  public reloadApp() {
    window.location.reload();
  }

  /**
   * The long-session refresh popup's reload (task 0404): keeps the query string
   * Yandex needs (task 0331) but drops the hash, so a leftover #join= /
   * #refresh is never replayed. Not `changeHref(this.rootPathname)`: that writes
   * the match-exit marker and would put these reloads into the "after match"
   * analytics. Writes its own marker instead (§2.9, the AfterRefreshPopup boot
   * kind). Never throws before the reload.
   */
  public reloadAppWithoutHash() {
    markLongSessionRefresh();
    reloadWithoutHash();
  }

  public readonly yandexInitPromise: Promise<void>;
  private yandexInitPromiseResolve!: () => void;

  private async waitForSdkScript(): Promise<void> {
    // Resolves when the async sdk.js script tag has loaded or failed (see
    // yandex-games_iframe.html, which loads it with `async` so a slow CDN
    // cannot stall HTML parsing); resolves instantly on templates without the
    // SDK script, where the global is undefined.
    await (window as any).flashist_sdkScriptReadyPromise;
  }

  /**
   * The template's loader download, plus the quick in-deadline retries when it
   * failed (task 0330). Memoized: yandexSdkInit and the login-status window
   * share one run. Never rejects.
   */
  private waitForSdkLoader(): Promise<void> {
    this.sdkLoaderReadyPromise ??= this.loadSdkLoaderWithQuickRetries();
    return this.sdkLoaderReadyPromise;
  }

  private async loadSdkLoaderWithQuickRetries(): Promise<void> {
    await this.waitForSdkScript();
    if (!this.isSdkLoaderDownloadFailed()) {
      return;
    }
    const result = await runSdkLoaderRetries(
      SDK_LOADER_IN_DEADLINE_RETRY_DELAYS_MS,
      () => this.attemptSdkLoaderDownload(),
      sleepMs,
    );
    this.sdkLoaderRetriesMade = result.retriesMade;
    if (result.outcome === "loaded") {
      this.sdkLoaderRecoveredByRetry = true;
      // An attempt still downloading at the deadline can load after it — the
      // boot has already gone degraded then, so that save counts as late.
      const isLate = this.platformInitTimeoutStage === "script";
      this.sdkLoaderRecoveredInDeadline = !isLate;
      this.logSdkLoaderRetryOutcome(isLate ? "RecoveredLate" : "Recovered");
    } else if (result.outcome === "noTag") {
      this.sdkLoaderRetryStopped = true;
      this.logSdkLoaderRetryOutcome("GaveUp");
    }
  }

  /**
   * The template's onerror ran — nothing executed — and no loader has defined
   * YaGames since. The only state a retry may start from: never after onload.
   */
  private isSdkLoaderDownloadFailed(): boolean {
    return (
      (window as any).flashist_sdkScriptLoadFailed === true &&
      typeof (window as any).YaGames === "undefined" &&
      this.sdkLoaderRecoveredByRetry !== true &&
      this.sdkLoaderRetryStopped !== true
    );
  }

  // One re-download of the loader. A method so tests can stub it.
  private attemptSdkLoaderDownload(): Promise<SdkLoaderAttemptResult> {
    return reinsertSdkLoaderScript(document);
  }

  /**
   * Quiet background retries after the quick ones failed (task 0330), started
   * at most once per page. A success hands off to initLoadedYandexSdk(), which
   * by then takes the existing late-recovery path (0328/0329).
   */
  private startSdkLoaderBackgroundRetry(): void {
    if (this.hasStartedSdkLoaderBackgroundRetry) return;
    this.hasStartedSdkLoaderBackgroundRetry = true;
    void runSdkLoaderRetries(
      SDK_LOADER_BACKGROUND_RETRY_DELAYS_MS,
      () => this.attemptSdkLoaderDownload(),
      sleepMs,
    )
      .then((result) => {
        this.sdkLoaderRetriesMade =
          (this.sdkLoaderRetriesMade ?? 0) + result.retriesMade;
        if (result.outcome !== "loaded") {
          this.logSdkLoaderRetryOutcome("GaveUp");
          return;
        }
        this.sdkLoaderRecoveredByRetry = true;
        this.logSdkLoaderRetryOutcome("RecoveredLate");
        if (typeof (window as any).YaGames !== "undefined") {
          return this.initLoadedYandexSdk();
        }
      })
      .catch(() => {
        // Best-effort recovery — must never surface as an unhandled rejection
      });
  }

  /** Session:SdkLoaderRetry:{Outcome} (task 0330) — at most once per page. */
  private logSdkLoaderRetryOutcome(outcome: SdkLoaderRetryOutcome): void {
    if (this.hasLoggedSdkLoaderRetryOutcome) return;
    this.hasLoggedSdkLoaderRetryOutcome = true;
    flashist_logEventAnalytics(
      flashistConstants.analyticEvents.SESSION_SDK_LOADER_RETRY_FIRST_PART +
        outcome,
      this.sdkLoaderRetriesMade ?? 0,
    );
  }

  private async yandexSdkInit(): Promise<void> {
    await this.waitForSdkLoader();
    // Lets the deadline branch tell "loader still downloading" from "init()
    // hung" (task 0328). Settled = after the quick download retries (0330).
    this.sdkScriptSettled = true;

    if (typeof (window as any).YaGames === "undefined") {
      // Not on the Yandex platform, the loader left no SDK, or its download
      // failed and the quick retries did not recover it. In that last case the
      // boot degrades now and the download keeps retrying quietly (task 0330).
      if (this.isSdkLoaderDownloadFailed()) {
        this.startSdkLoaderBackgroundRetry();
      }
      return;
    }
    await this.initLoadedYandexSdk();
  }

  /**
   * YaGames.init() and everything after it. Reached at most once per page —
   * from yandexSdkInit, or from a background download retry, never both — so
   * init() is never called twice. A rejected or hung init() is never retried.
   */
  private async initLoadedYandexSdk(): Promise<void> {
    this.yaGamesAvailable = true;

    try {
      const sdk = await (window as any).YaGames.init();
      console.log("FlashistFacade | Main | yandexInit > then __ sdk: ", sdk);
      this.yandexGamesSDK = sdk;
      this.markYandexSdkAvailable();
      // If the SDK arrived only after the gate (degraded boot that recovered
      // late), the template's one-shot reveal handler has already run without
      // an SDK and Yandex never got its LoadingAPI.ready() signal — deliver it
      // now. The latch in yandexGamesReadyCallback keeps ready() single-shot
      // on the normal path where the reveal handler also calls it.
      flashist_waitGameInitComplete().then(() => {
        this.yandexGamesReadyCallback();
      });
      // Same recovery for experiment flags: the boot-time fetch ran without an
      // SDK and was deliberately not memoized — fetch for real now so flag
      // checks later in the session work and cohort events fire (the latch in
      // logExperimentEvents dedupes). No-op on the normal path (memo present).
      // Session:PlatformRecovered fires from here if the card's check already
      // ran without flags (task 0328); a no-op otherwise.
      void this.initExperimentFlags().then(() =>
        this.logPlatformRecoveredIfDegraded(),
      );
      // Badge snapshot recovery, same pattern: the boot-time prime resolved
      // against the no-SDK flags above, so re-prime now that the real ones are
      // in — otherwise the async helper reports enabled while the sync snapshot
      // the badge reads stays false for the rest of the session.
      this.primeCitizenshipSurfacesSnapshot();
      // Payments recovery, same pattern: a degraded boot left the catalog
      // status 'idle' (not memoized), so fetch it for real now that the SDK
      // exists. No-op on the normal path (paymentsInitPromise memo present).
      void this.initPayments();
      // Player recovery, same pattern: chained on the boot-time initPlayer()
      // attempt, whose promise is only assigned once stage 2 has run — on the
      // normal path (SDK arrives mid-stage-1) the field is still unset here,
      // so this skips entirely and never duplicates getPlayer(). The
      // Player:Yandex* status event is NOT re-logged (latched); late state is
      // for callers that ask after recovery.
      const playerRecovery = this.playerInitResultPromise
        ?.catch(() => {})
        .then(async () => {
          if (this.yandexSdkPlayerObject || !this.yandexGamesSDK) {
            return;
          }
          try {
            this.yandexSdkPlayerObject = await this.yandexGamesSDK.getPlayer();
            // Task 0397: a logged-in player recovered late — a card already
            // showing a guest card reads again.
            this.markYandexAuthorizedLate();
            // Best-effort OTEL user context, mirroring the boot path
            const name = await this.getCurPlayerName().catch(() => undefined);
            if (name) setOtelUser(name);
          } catch {
            // Recovery is best-effort — the session stays in guest state
          }
        });
      // Task 0329: a degraded boot recovered late — let the citizenship card
      // re-check its gate. Waits for the player too, so the card's profile read
      // is not a false "guest" (bounded by the shared deadline).
      if (playerRecovery !== undefined) {
        void Promise.all([
          // Memoized: joins the re-fetch above, never a second getFlags().
          this.loadExperimentFlags(),
          Promise.race([
            playerRecovery,
            new Promise<void>((resolve) =>
              setTimeout(resolve, PLATFORM_INIT_DEADLINE_MS),
            ),
          ]),
        ])
          .then(() => this.markPlatformRecoveredLate())
          .catch(() => {});
      }
    } catch (error) {
      // No SDK assigned means YaGames.init() itself rejected, not a later step
      // above — only that case is the InitFailed cause (task 0328).
      if (!this.yandexGamesSDK) {
        this.sdkInitRejected = true;
      }
      // A rejected YaGames.init() must not kill app start — degrade instead.
      flashist_logErrorToAnalytics(
        `ERROR! FlashistFacade | yandexSdkInit __ error: ${error}`,
      );
    }
  }

  // ready() must reach Yandex exactly once per session; callable both from the
  // template's reveal handler and from the late-SDK recovery in yandexSdkInit.
  private hasCalledYandexLoadingReady = false;
  public yandexGamesReadyCallback() {
    console.log(
      "FlashistFacade | yandexGamesReadyCallback | yandexGamesSDK: ",
      this.yandexGamesSDK,
    );

    if (this.yandexGamesSDK && !this.hasCalledYandexLoadingReady) {
      this.hasCalledYandexLoadingReady = true;
      console.log(
        "FlashistFacade | yandexGamesReadyCallback | ready callback __ BEFORE",
      );
      this.yandexGamesSDK.features?.LoadingAPI?.ready();
      console.log(
        "FlashistFacade | yandexGamesReadyCallback | ready callback __ AFTER",
      );
    }

    // TEST
    console.log(
      "FlashistFacade | yandexGamesReadyCallback __ yandexGamesReadyCallback __ COMPLETE _ 2",
    );
  }

  // FLAGS (Experiments)
  protected yandexInitExperimentsPromise: Promise<any>;
  protected yandexExperimentFlags: any;

  protected async loadExperimentFlags(): Promise<void> {
    await this.yandexInitPromise;

    if (!this.yandexGamesSDK) {
      // No SDK (yet — possibly a degraded boot whose SDK recovers late):
      // don't memoize a no-SDK result, so a later call can still fetch.
      return;
    }

    this.yandexInitExperimentsPromise ??= this.fetchExperimentFlags();

    return this.yandexInitExperimentsPromise;
  }

  private async fetchExperimentFlags(): Promise<void> {
    let experiments: any;

    if (this.yandexGamesSDK) {
      try {
        // Bounded: a hung getFlags() must not leave the memoized promise
        // pending forever — flag checks made later in the session await it.
        // One attempt; on timeout the session keeps default (absent) flags,
        // same as a failed fetch. No refetch.
        const clientFeatures = readTesterClientFeatures();
        experiments = await Promise.race([
          clientFeatures === null
            ? this.yandexGamesSDK.getFlags()
            : this.yandexGamesSDK.getFlags({ clientFeatures }),
          new Promise((_, reject) =>
            setTimeout(
              () => reject(new Error("getFlags timed out")),
              PLATFORM_INIT_DEADLINE_MS,
            ),
          ),
        ]);
        experiments ??= {};
      } catch (error) {
        flashist_logErrorToAnalytics(
          `ERROR! FlashistFacade | loadExperimentFlags __ error: ${error}`,
          flashist_logErrorTypes.DEBUG,
        );
      }
    }

    this.yandexExperimentFlags = experiments;
  }

  protected logExperimentEvents(): void {
    if (this.hasLoggedExperimentEvents) return;
    if (!this.yandexExperimentFlags) {
      // Flags not loaded (yet, or no SDK) — don't latch, so flags that settle
      // after the init deadline still produce cohort events on arrival.
      return;
    }
    this.hasLoggedExperimentEvents = true;
    for (const [name, value] of Object.entries(this.yandexExperimentFlags)) {
      if (EXPERIMENT_FLAGS_NOT_LOGGED.has(name)) continue;
      this.logExperimentEvent(name, String(value));
    }
  }

  protected async initExperimentFlags(): Promise<void> {
    await this.loadExperimentFlags();
    this.logExperimentEvents();
  }

  // public async getExperimentFlags(): Promise<any> {
  //     await this.initExperimentFlags();

  //     return this.yandexExperimentFlags;
  // }

  public async checkExperimentFlag(
    name: string,
    value: string,
  ): Promise<boolean> {
    if (process.env.GAME_ENV === "dev") {
      return true;
    }

    await this.initExperimentFlags();

    let result: boolean = false;

    if (this.yandexExperimentFlags) {
      if (this.yandexExperimentFlags[name] === value) {
        result = true;
      }
    }

    return result;
  }

  public async isEmailSubscribeButtonEnabled(): Promise<boolean> {
    return this.checkExperimentFlag(
      flashistConstants.experiments.EMAIL_SUBSCRIBE_BUTTON_FLAG_NAME,
      flashistConstants.experiments.EMAIL_SUBSCRIBE_BUTTON_ENABLED_VALUE,
    );
  }

  public async isTelegramLinkEnabled(): Promise<boolean> {
    return this.checkExperimentFlag(
      flashistConstants.experiments.TELEGRAM_LINK_FLAG_NAME,
      flashistConstants.experiments.TELEGRAM_LINK_ENABLED_VALUE,
    );
  }

  public async isVkLinkEnabled(): Promise<boolean> {
    return this.checkExperimentFlag(
      flashistConstants.experiments.VK_LINK_FLAG_NAME,
      flashistConstants.experiments.VK_LINK_ENABLED_VALUE,
    );
  }

  public async isPrivateLobbiesForEveryoneEnabled(): Promise<boolean> {
    return this.checkExperimentFlag(
      flashistConstants.experiments.PRIVATE_LOBBIES_ALL_FLAG_NAME,
      flashistConstants.experiments.PRIVATE_LOBBIES_ALL_ENABLED_VALUE,
    );
  }

  public async isRewardedVideoEnabled(): Promise<boolean> {
    return this.checkExperimentFlag(
      flashistConstants.experiments.REWARDED_VIDEO_FLAG_NAME,
      flashistConstants.experiments.REWARDED_VIDEO_ENABLED_VALUE,
    );
  }

  /**
   * The raw `player_message_targets` value, or undefined when unset, not a
   * string, or flags are unavailable. Skips checkExperimentFlag: its dev-mode
   * `true` has no meaning for a list.
   */
  public async getPlayerMessageTargetsFlagValue(): Promise<string | undefined> {
    await this.initExperimentFlags();
    const value =
      this.yandexExperimentFlags?.[
        flashistConstants.experiments.PLAYER_MESSAGE_TARGETS_FLAG_NAME
      ];
    return typeof value === "string" ? value : undefined;
  }

  public async isCitizenshipUiEnabled(): Promise<boolean> {
    return this.checkExperimentFlag(
      flashistConstants.experiments.CITIZENSHIP_UI_FLAG_NAME,
      flashistConstants.experiments.CITIZENSHIP_UI_ENABLED_VALUE,
    );
  }

  public isTerritoryPatternsPurchaseUiEnabledSync(): boolean {
    // Paid offers require the actual remote flag even in dev.
    return (
      this.yandexExperimentFlags?.[
        flashistConstants.experiments.TERRITORY_PATTERNS_PURCHASE_UI_FLAG_NAME
      ] ===
      flashistConstants.experiments.TERRITORY_PATTERNS_PURCHASE_UI_ENABLED_VALUE
    );
  }

  /**
   * Layer 1 AND layer 2 — the single combined read behind every citizenship
   * surface (task 0236). `&&` short-circuits, so while the local launch flag is
   * false this never reads the remote flag at all.
   */
  public async isCitizenshipSurfacesEnabled(): Promise<boolean> {
    return (
      flashistConstants.features.CITIZENSHIP_CARD_ENABLED &&
      (await this.isCitizenshipUiEnabled())
    );
  }

  /**
   * Sync snapshot of the above, for the two readers that are synchronous and
   * cannot await: renderCitizenBadge(), and the paid-citizen interstitial gate
   * isInterstitialSuppressedForPaidCitizen() (task 0248). Primed during platform
   * init, and re-primed on late-SDK recovery from yandexSdkInit().
   *
   * DEFAULT FALSE, deliberately (task 0236): a kill switch fails CLOSED.
   * Weigh any change to this default for BOTH readers: for the badge false
   * hides it, for the ad gate false means ads SHOW (fail-open for ads).
   *
   * On the HAPPY path the pre-resolution window is empty: Bootstrap.ts loads
   * Main.ts (which pulls in all four badge call sites) only AFTER
   * initializePlatform() has returned, and the prime is kicked off inside it
   * once the flags have settled. On the DEADLINE, DEGRADED and early-throw
   * paths the window is REAL and the snapshot can still be false when the UI
   * becomes interactive — on a degraded boot that never recovers, for the whole
   * session. That is the fail-closed default doing its job, not a gap: a late
   * snapshot is picked up on the next natural re-render, and a degraded boot
   * that DOES recover re-primes from yandexSdkInit().
   *
   * All four citizenship surfaces now fail closed: the card's degraded-mode
   * fail-OPEN carve-out was withdrawn in task 0291.
   */
  private citizenshipSurfacesSnapshot = false;

  public isCitizenshipSurfacesEnabledSync(): boolean {
    // `=== true` normalizes the type rather than changing behavior: the test
    // suites build facades via Object.create(FlashistFacade.prototype), which
    // skips class-field initializers, so the field is `undefined` there and
    // this keeps the declared `boolean` return honest. (`!undefined` is already
    // truthy and `undefined && …` is already falsy, so both callers behave the
    // same either way.)
    return this.citizenshipSurfacesSnapshot === true;
  }

  protected primeCitizenshipSurfacesSnapshot(): void {
    void this.isCitizenshipSurfacesEnabled().then((enabled) => {
      this.citizenshipSurfacesSnapshot = enabled;
    });
  }

  // PAYMENTS (task 0019). Same memoized-startup-capability pattern as the
  // experiment flags: never throws, never blocks boot, degrades to an
  // empty/unavailable catalog outside Yandex or on any failure.
  private paymentsObject: any | null = null;
  private paymentsAccountId: string | null = null;
  private paymentsGeneration = 0;
  private paymentsRefreshGeneration = 0;

  public paymentsContext(): {
    accountId: string | null;
    generation: number;
  } | null {
    const accountId = this.currentYandexAccountId();
    if (
      !this.paymentsObject ||
      this.paymentsCatalogStatus !== "ready" ||
      ((this.paymentsAccountId ?? null) !== null &&
        this.paymentsAccountId !== accountId)
    ) {
      return null;
    }
    // The accepted guest/unknown-object fallback may be used after login, but
    // must not follow another known account switch.
    if (accountId !== null && (this.paymentsAccountId ?? null) === null)
      this.paymentsAccountId = accountId;
    return { accountId, generation: this.paymentsGeneration ?? 0 };
  }

  public isPaymentsContextCurrent(context: {
    accountId: string | null;
    generation: number;
  }): boolean {
    const current = this.paymentsContext();
    return (
      current !== null &&
      current.accountId === context.accountId &&
      current.generation === context.generation
    );
  }
  private paymentsCatalog: IProduct[] = [];
  private paymentsCatalogById = new Map<string, IProduct>();
  private paymentsCatalogStatus: PaymentsCatalogStatus = "idle";
  private paymentsInitPromise?: Promise<void>;

  public getPaymentsCatalogStatus(): PaymentsCatalogStatus {
    return this.paymentsCatalogStatus;
  }

  // Resolvers parked by whenPaymentsCatalogSettled() while the catalog is
  // still 'idle'. Lazily created (`??=`) because tests build facade instances
  // via Object.create, which skips class-field initializers.
  private paymentsCatalogSettledResolvers?: Array<
    (status: PaymentsCatalogStatus) => void
  >;

  /**
   * Resolves once the catalog status leaves 'idle' — immediately when it
   * already has. Platform init races the catalog fetch against the shared
   * deadline, so the catalog can settle AFTER consumers first render; the
   * citizenship card (task 0018) uses this to reveal the buy CTA when a late
   * 'ready' lands. May never resolve (a degraded Yandex boot can stay 'idle'
   * all session) — subscribe with .then(), never block on it.
   */
  public whenPaymentsCatalogSettled(): Promise<PaymentsCatalogStatus> {
    if (this.paymentsCatalogStatus !== "idle") {
      return Promise.resolve(this.paymentsCatalogStatus);
    }
    return new Promise((resolve) => {
      (this.paymentsCatalogSettledResolvers ??= []).push(resolve);
    });
  }

  // Late platform recovery (task 0329). Lazily created, like the catalog
  // resolvers above, because tests build facades via Object.create.
  private hasPlatformRecoveredLate?: boolean;
  private platformRecoveredLateResolvers?: Array<() => void>;

  /**
   * Resolves once a DEGRADED boot has recovered late: YaGames.init() settled
   * only after stage 2 of platform init had run, the experiment flags now
   * exist, and the player recovery settled (or the shared deadline passed).
   * Fires at most once per page; resolves immediately for a waiter that
   * arrives after it fired. Never resolves on a healthy boot, nor when the
   * flags never arrive — subscribe with .then(), never block on it. The
   * citizenship card (task 0329) re-checks its flag gate on it.
   */
  public whenPlatformRecoveredLate(): Promise<void> {
    if (this.hasPlatformRecoveredLate) {
      return Promise.resolve();
    }
    return new Promise((resolve) => {
      (this.platformRecoveredLateResolvers ??= []).push(resolve);
    });
  }

  /** Sole writer of hasPlatformRecoveredLate — fires only with flags present, once. */
  private markPlatformRecoveredLate(): void {
    if (!this.yandexExperimentFlags || this.hasPlatformRecoveredLate) {
      return;
    }
    this.hasPlatformRecoveredLate = true;
    const resolvers = this.platformRecoveredLateResolvers ?? [];
    this.platformRecoveredLateResolvers = [];
    resolvers.forEach((resolve) => resolve());
  }

  // Late Yandex login (task 0397; 0278 folded in). Lazily created, like the
  // recovery resolvers above, because tests build facades via Object.create.
  // `wasYandexAuthorizedAtBoot` is undefined until runPlatformInit records it.
  private wasYandexAuthorizedAtBoot?: boolean;
  private hasYandexAuthorizedLate?: boolean;
  private yandexAuthorizedLateResolvers?: Array<() => void>;

  /**
   * Resolves once the Yandex player turned out to be logged in only AFTER the
   * boot answered "not logged in": the boot getPlayer() landed after the
   * platform-init deadline, or the late-SDK player recovery found a logged-in
   * player. The citizenship card (task 0397) then reads the profile again, so it
   * is not left on a guest card. Fires at most once per page; resolves at once
   * for a waiter that arrives after it fired. Never resolves on a healthy boot,
   * for a real guest, or for a guest's own login from the auth dialog (that keeps
   * task 0273's restart path) — subscribe with .then(), never block on it.
   */
  public whenYandexAuthorizedLate(): Promise<void> {
    if (this.hasYandexAuthorizedLate) {
      return Promise.resolve();
    }
    return new Promise((resolve) => {
      (this.yandexAuthorizedLateResolvers ??= []).push(resolve);
    });
  }

  /** Sole writer of hasYandexAuthorizedLate — fires only after a "no" boot answer, once. */
  private markYandexAuthorizedLate(): void {
    if (
      this.wasYandexAuthorizedAtBoot !== false ||
      this.hasYandexAuthorizedLate ||
      !this.isYandexLoggedIn()
    ) {
      return;
    }
    this.hasYandexAuthorizedLate = true;
    const resolvers = this.yandexAuthorizedLateResolvers ?? [];
    this.yandexAuthorizedLateResolvers = [];
    resolvers.forEach((resolve) => resolve());
  }

  /** Sole writer of paymentsCatalogStatus — wakes settle waiters on any non-idle value. */
  private setPaymentsCatalogStatus(status: PaymentsCatalogStatus): void {
    this.paymentsCatalogStatus = status;
    if (status === "idle") {
      return;
    }
    const resolvers = this.paymentsCatalogSettledResolvers ?? [];
    this.paymentsCatalogSettledResolvers = [];
    resolvers.forEach((resolve) => resolve(status));
  }

  private async initPayments(): Promise<void> {
    await this.yandexInitPromise;

    if (!this.yandexGamesSDK) {
      if (!this.yaGamesAvailable) {
        this.setPaymentsCatalogStatus("unavailable");
      }
      // On the Yandex platform with no SDK (yet — possibly a degraded boot
      // whose SDK recovers late): stay 'idle' and don't memoize, so the
      // late-SDK recovery in yandexSdkInit can still init payments for real.
      return;
    }

    this.paymentsInitPromise ??= this.fetchPaymentsCatalog();
    return this.paymentsInitPromise;
  }

  private async fetchPaymentsCatalog(): Promise<void> {
    try {
      const accountId = this.currentYandexAccountId();
      const payments = await this.yandexGamesSDK.getPayments({ signed: true });
      const catalog = await payments.getCatalog();
      this.paymentsObject = payments;
      this.paymentsAccountId = accountId;
      this.paymentsGeneration = (this.paymentsGeneration ?? 0) + 1;
      this.applyPaymentsCatalog(catalog);
      this.setPaymentsCatalogStatus("ready");
      // Session-start reconciliation (Yandex moderation compliance): catch
      // purchases whose /complete never landed. Fire-and-forget, gated inside
      // on flashist_waitGameInitComplete(). Dynamic import breaks the static
      // module cycle (the reconciliation module imports this facade).
      void import("../PaymentsReconciliation")
        .then((module) => module.schedulePaymentsReconciliation())
        .catch(() => {
          // Reconciliation is best-effort — never let it surface at boot.
        });
    } catch (error) {
      this.setPaymentsCatalogStatus("failed");
      flashist_logErrorToAnalytics(
        `ERROR! FlashistFacade | initPayments __ error: ${error}`,
        flashist_logErrorTypes.DEBUG,
      );
    }
  }

  private applyPaymentsCatalog(catalog: unknown): void {
    this.paymentsCatalog = Array.isArray(catalog) ? catalog : [];
    this.paymentsCatalogById.clear();
    this.paymentsCatalog.forEach((product: IProduct) => {
      this.paymentsCatalogById.set(product.id, product);
    });
  }

  /**
   * Task 0495: after a mid-page login, swap in a payments object made for the
   * logged-in player. Best-effort and bounded: on a failure, a timeout or a
   * late answer the old object stays. Never changes the catalog status and
   * never schedules reconciliation — that stays fetchPaymentsCatalog's, once.
   * Resolves true only when the new object is in place.
   */
  public async refreshPaymentsAfterLogin(timeoutMs: number): Promise<boolean> {
    if (this.paymentsCatalogStatus !== "ready" || !this.yandexGamesSDK) {
      return false;
    }
    const accountId = this.currentYandexAccountId();
    const generation = (this.paymentsRefreshGeneration =
      (this.paymentsRefreshGeneration ?? 0) + 1);
    const refreshed = (async () => {
      const payments = await this.yandexGamesSDK.getPayments({ signed: true });
      const catalog: unknown = await payments.getCatalog();
      return { payments, catalog };
    })();
    // A rejection after the timeout has nobody waiting on it.
    refreshed.catch(() => {});
    let timer: ReturnType<typeof setTimeout> | undefined;
    const timedOut = new Promise<null>((resolve) => {
      timer = setTimeout(() => resolve(null), timeoutMs);
    });
    try {
      const result = await Promise.race([refreshed, timedOut]);
      if (
        result === null ||
        accountId !== this.currentYandexAccountId() ||
        generation !== this.paymentsRefreshGeneration
      ) {
        return false;
      }
      this.paymentsObject = result.payments;
      this.paymentsAccountId = accountId;
      this.paymentsGeneration = (this.paymentsGeneration ?? 0) + 1;
      this.applyPaymentsCatalog(result.catalog);
      return true;
    } catch {
      // Keep the boot payments object.
      return false;
    } finally {
      clearTimeout(timer);
    }
  }

  /** Sync catalog checks — false/null unless the catalog is 'ready'. */
  public hasCatalogProduct(id: string): boolean {
    return this.paymentsContext() !== null && this.paymentsCatalogById.has(id);
  }

  public getCatalogProduct(id: string): IProduct | null {
    if (this.paymentsContext() === null) {
      return null;
    }
    return this.paymentsCatalogById.get(id) ?? null;
  }

  /**
   * Open the Yandex payment frame for a catalog item. Rejects when payments
   * aren't ready, and rejects when the player closes the frame or the purchase
   * fails — the caller (0018's purchase flow) owns the UX for both. In signed
   * mode the resolved value is `{ signature }` (no plain purchaseToken).
   */
  public async purchaseCatalogItem(
    id: string,
    developerPayload: string,
  ): Promise<{ signature: string }> {
    if (this.paymentsContext() === null) {
      throw new Error("payments_not_ready");
    }
    return await this.paymentsObject.purchase({ id, developerPayload });
  }

  /**
   * Signed output of getPurchases() for server reconciliation. Null when
   * payments aren't ready, on any SDK failure, or when the purchase list is
   * verifiably empty (nothing to reconcile — skip the network round-trip).
   */
  public async getSignedPurchases(): Promise<{ signature: string } | null> {
    const result = await this.getSignedPurchasesResult();
    return result.kind === "signed" ? { signature: result.signature } : null;
  }

  /**
   * The same read, keeping "nothing pending" apart from "could not tell"
   * (task 0495): a purchase flow must not go on by itself after a failure.
   */
  public async getSignedPurchasesResult(): Promise<SignedPurchasesResult> {
    if (this.paymentsContext() === null) {
      return { kind: "failed" };
    }
    try {
      const purchases = await this.paymentsObject.getPurchases();
      if (Array.isArray(purchases) && purchases.length === 0) {
        return { kind: "none" };
      }
      const signature = purchases?.signature;
      return typeof signature === "string" && signature.length > 0
        ? { kind: "signed", signature }
        : { kind: "failed" };
    } catch {
      return { kind: "failed" };
    }
  }

  /**
   * Consume a processed purchase. Only call AFTER the server confirmed the
   * grant (consuming earlier can lose purchases). No-op without a payments
   * object; rejections propagate to the caller (reconciliation catches each).
   */
  public async consumePurchase(purchaseToken: string): Promise<void> {
    if (this.paymentsContext() === null) {
      return;
    }
    await this.paymentsObject.consumePurchase(purchaseToken);
  }

  /**
   * True when this is a Yandex-platform session that never obtained a player
   * object (degraded mode): either `YaGames.init()` failed / missed the
   * platform-init deadline, or init succeeded but the boot-time `getPlayer()`
   * failed or timed out. In both cases the auth dialog cannot complete, so
   * login UI must not be offered. Only meaningful after
   * `flashist_waitGameInitComplete()` resolves; before that, init may simply
   * not have settled yet.
   */
  public isYandexDegraded(): boolean {
    // yandexSdkPlayerObject is only ever assigned from
    // yandexGamesSDK.getPlayer() (every call site requires the SDK), so this
    // check also subsumes the SDK-init-failure case (!yandexGamesSDK).
    return this.yaGamesAvailable && !this.yandexSdkPlayerObject;
  }

  /**
   * Copies text to the clipboard (task 0380): the Yandex SDK clipboard first,
   * then the browser's own. Resolves true if either copied, false if both
   * failed; never throws.
   *
   * MUST be called from inside the user's click, with nothing awaited before
   * it: `ysdk.clipboard.writeText` fails with "Document is not focused" outside
   * a real click (owner's probe, 0199 worklog). The SDK call is made
   * synchronously, before this method's first await.
   */
  public async copyText(text: string): Promise<boolean> {
    const sdkWriteText = this.yandexGamesSDK?.clipboard?.writeText;
    if (typeof sdkWriteText === "function") {
      let sdkCopy: Promise<unknown>;
      try {
        // Wrapped: the SDK may return a promise or nothing.
        sdkCopy = Promise.resolve(
          sdkWriteText.call(this.yandexGamesSDK.clipboard, text),
        );
      } catch (error) {
        sdkCopy = Promise.reject(error);
      }
      try {
        await sdkCopy;
        console.log("FlashistFacade | copyText | copied via the Yandex SDK");
        return true;
      } catch (error) {
        console.warn(
          `FlashistFacade | copyText | Yandex SDK copy failed: ${error}`,
        );
      }
    }
    try {
      await navigator.clipboard.writeText(text);
      console.log("FlashistFacade | copyText | copied via navigator.clipboard");
      return true;
    } catch (error) {
      console.error(`FlashistFacade | copyText | copy failed: ${error}`);
      return false;
    }
  }

  // Task 0382 (ADR-119): this game's own Yandex Games link, from the SDK, for
  // the host's invite. Read synchronously inside the copy click, so it is
  // fetched beforehand (loadPortalGameUrl) — the click must not await it.
  public portalGameUrl: string | null = null;
  private portalGameUrlLoad?: Promise<string | null>;

  /**
   * Fetches this game's portal URL once per page via
   * `GamesAPI.getGameByID(Number(environment.app.id))` — nothing hardcoded, no
   * `getAllGames()`. Null when there is no SDK, `isAvailable` is not true, the
   * URL is not https, the call fails, or it takes over 5 s. A real answer is
   * kept; an error, timeout or missing SDK is not, so a later call retries.
   * Never throws.
   */
  public loadPortalGameUrl(): Promise<string | null> {
    if (this.portalGameUrlLoad) {
      return this.portalGameUrlLoad;
    }
    const load = this.fetchPortalGameUrl().then(({ url, isFinal }) => {
      if (isFinal) {
        this.portalGameUrl = url;
      } else {
        this.portalGameUrlLoad = undefined;
      }
      return url;
    });
    this.portalGameUrlLoad = load;
    return load;
  }

  private async fetchPortalGameUrl(): Promise<{
    url: string | null;
    isFinal: boolean;
  }> {
    const gamesApi = this.yandexGamesSDK?.features?.GamesAPI;
    const rawAppId = this.yandexGamesSDK?.environment?.app?.id;
    const appId =
      typeof rawAppId === "number" ||
      (typeof rawAppId === "string" && /^[0-9]+$/.test(rawAppId))
        ? Number(rawAppId)
        : NaN;
    if (
      typeof gamesApi?.getGameByID !== "function" ||
      !Number.isSafeInteger(appId) ||
      appId <= 0
    ) {
      return { url: null, isFinal: false };
    }
    let timeout: ReturnType<typeof setTimeout> | undefined;
    let answer: any;
    try {
      answer = await Promise.race([
        Promise.resolve(gamesApi.getGameByID(appId)),
        new Promise<never>((_resolve, reject) => {
          timeout = setTimeout(
            () => reject(new Error("timed out after 5 s")),
            5000,
          );
        }),
      ]);
    } catch (error) {
      console.warn(`FlashistFacade | loadPortalGameUrl | failed: ${error}`);
      return { url: null, isFinal: false };
    } finally {
      clearTimeout(timeout);
    }
    const url = answer?.isAvailable === true ? answer.game?.url : undefined;
    if (!this.isHttpsUrl(url)) {
      console.warn("FlashistFacade | loadPortalGameUrl | no usable game URL");
      return { url: null, isFinal: true };
    }
    return { url, isFinal: true };
  }

  private isHttpsUrl(url: unknown): url is string {
    try {
      return typeof url === "string" && new URL(url).protocol === "https:";
    } catch {
      return false;
    }
  }

  /** Task 0382: the invite payload the friend's link carried, read-only; null without an SDK. */
  public getInvitePayload(): string | null {
    const payload = this.yandexGamesSDK?.environment?.payload;
    return typeof payload === "string" ? payload : null;
  }

  // Task 0382: lazily created, like the recovery resolvers, because tests
  // build facades via Object.create.
  private yandexSdkAvailableResolvers?: Array<() => void>;

  /**
   * Resolves once `yandexGamesSDK` is set — at once if it already is, else when
   * initLoadedYandexSdk() assigns it (a normal boot, a late-recovered degraded
   * boot, or a background loader retry). Unlike whenPlatformRecoveredLate() it
   * does not wait for experiment flags. Never resolves without an SDK.
   */
  public whenYandexSdkAvailable(): Promise<void> {
    if (this.yandexGamesSDK) {
      return Promise.resolve();
    }
    return new Promise((resolve) => {
      (this.yandexSdkAvailableResolvers ??= []).push(resolve);
    });
  }

  private markYandexSdkAvailable(): void {
    const resolvers = this.yandexSdkAvailableResolvers ?? [];
    this.yandexSdkAvailableResolvers = [];
    resolvers.forEach((resolve) => resolve());
  }

  public logExperimentEvent(name: string, value: string): void {
    flashist_logEventAnalytics(`Experiment:${name}:${value}`);
  }

  public logUiTapEvent(elementId: string): void {
    flashist_logEventAnalytics(
      flashistConstants.analyticEvents.UI_TAP_FIRST_PART + elementId,
    );
  }

  public logLockedFeatureTapEvent(featureId: string): void {
    flashist_logEventAnalytics(
      flashistConstants.analyticEvents.LOCKED_FEATURE_TAP_FIRST_PART +
        featureId,
    );
  }

  public logCitizenshipExplainerOpenedEvent(sourceSuffix: string): void {
    flashist_logEventAnalytics(
      flashistConstants.analyticEvents.CITIZENSHIP_EXPLAINER_OPENED_FIRST_PART +
        sourceSuffix,
    );
  }

  // PLAYER
  protected readonly yandexSdkInitPlayerPromise: Promise<void>;
  private yandexSdkInitPlayerPromiseResolve!: () => void;
  protected yandexSdkPlayerObject: any;
  protected async initPlayer(): Promise<void> {
    await this.yandexInitPromise;

    if (!this.yandexGamesSDK) {
      return; // No SDK available — nothing to initialize
    }

    try {
      this.yandexSdkPlayerObject = await this.yandexGamesSDK.getPlayer();
    } catch (error) {
      flashist_logErrorToAnalytics(
        `ERROR! FlashistFacade | initPlayer __ error: ${error}`,
        flashist_logErrorTypes.DEBUG,
      );

      throw error;
    }

    // Task 0325 (S2): start the signed call now, for the profile login to take
    // later. NOT awaited, so it never extends the platform-init deadline.
    if (this.isYandexLoggedIn()) {
      this.startSignedPlayerPrefetch();
    }
  }

  // ── Signed player data for the profile login (task 0325, S2) ────────────────
  // ⛔ The signature is a credential: never logged, never stored beyond the one
  // take, never put in analytics, and NEVER assigned to yandexSdkPlayerObject (the
  // boot path's plain player stays untouched).
  //
  // Optional: tests build facades via Object.create (no field initializers).
  private signedPlayerPrefetch?: SignedPlayerPrefetch;

  private startSignedPlayerPrefetch(): void {
    const prefetch: SignedPlayerPrefetch = {
      promise: this.fetchSignedPlayer(),
    };
    void prefetch.promise.then((result) => {
      prefetch.settled = result;
    });
    this.signedPlayerPrefetch = prefetch;
  }

  /** One signed call. Never rejects; an unusable answer is `signature: null`. */
  private async fetchSignedPlayer(): Promise<SignedPlayerFetch> {
    let signature: string | null = null;
    try {
      const signedPlayer = await this.yandexGamesSDK.getPlayer({
        signed: true,
      });
      const value: unknown = signedPlayer?.signature;
      // Over-long ⇒ dropped: the server would answer 400, and a failed login
      // latches for the page load (ProfileSession D3). Absent beats refused.
      if (
        typeof value === "string" &&
        value.length > 0 &&
        value.length <= SIGNATURE_MAX
      ) {
        signature = value;
      }
    } catch {
      // Deliberately not logged: the error is counted by the Failed event, and
      // nothing about this call's payload may reach a log.
    }
    return { signature, fetchedAtMs: Date.now() };
  }

  /**
   * The signed player data for ONE profile login, or null (guest, no SDK, the
   * call failed, or it hung past SIGNED_PLAYER_HANG_MS). Never rejects.
   *
   * Take-once: the first call gets the boot pre-fetch and clears it; every later
   * call (a relogin, or a degraded boot that recovered late and never pre-fetched)
   * makes a fresh call. A pre-fetch abandoned by the hang net is never reused — its
   * late answer lands nowhere. Fires at most one of the four take events
   * (Ready / Waited / Timeout / Failed), plus — when it returns a signature — one
   * SignatureAge event, and on the page load's first take at most one
   * Signature:Refetch event (task 0372). Those diagnostics never change what is
   * returned or when.
   */
  public async takeYandexPlayerSignature(): Promise<string | null> {
    // Task 0372: set on every take, guests included, so any later take (a relogin)
    // is never the first.
    const isFirstTake = this.hasTakenLoginSignature !== true;
    this.hasTakenLoginSignature = true;
    try {
      const prefetch = this.signedPlayerPrefetch;
      this.signedPlayerPrefetch = undefined;
      if (!this.yandexGamesSDK || !this.isYandexLoggedIn()) {
        return null; // A guest has nothing to sign — and fires no event.
      }
      const askedAtMs = Date.now();
      const held = prefetch?.settled;
      if (held === undefined) {
        return await this.awaitSignedPlayer(
          prefetch?.promise ?? this.fetchSignedPlayer(),
          askedAtMs,
          isFirstTake,
        );
      }
      if (held.signature === null) {
        flashist_logEventAnalytics(
          flashistConstants.analyticEvents.PROFILE_LOGIN_SIGNATURE_FAILED,
        );
        return null;
      }
      if (askedAtMs - held.fetchedAtMs > SIGNED_PLAYER_HELD_MAX_AGE_MS) {
        // Held past B4's limit — fetch a new one (kept so login sends a recently
        // fetched signature; not needed for freshness since ADR-121, task 0391).
        return await this.awaitSignedPlayer(
          this.fetchSignedPlayer(),
          askedAtMs,
          isFirstTake,
        );
      }
      flashist_logEventAnalytics(
        flashistConstants.analyticEvents.PROFILE_LOGIN_SIGNATURE_READY,
        askedAtMs - held.fetchedAtMs,
      );
      // Guarded here too, so even a fault escaping the method cannot turn a valid
      // signature into null.
      try {
        this.recordSignatureDiagnostics(held.signature, isFirstTake);
      } catch {
        // Diagnostics only.
      }
      return held.signature;
    } catch {
      return null;
    }
  }

  private async awaitSignedPlayer(
    pending: Promise<SignedPlayerFetch>,
    askedAtMs: number,
    isFirstTake: boolean,
  ): Promise<string | null> {
    let hangTimer: ReturnType<typeof setTimeout> | undefined;
    const hang = new Promise<null>((resolve) => {
      hangTimer = setTimeout(() => resolve(null), SIGNED_PLAYER_HANG_MS);
    });
    const result = await Promise.race([pending, hang]);
    clearTimeout(hangTimer);
    const waitedMs = Date.now() - askedAtMs;
    if (result === null) {
      flashist_logEventAnalytics(
        flashistConstants.analyticEvents.PROFILE_LOGIN_SIGNATURE_TIMEOUT,
        waitedMs,
      );
      return null;
    }
    if (result.signature === null) {
      flashist_logEventAnalytics(
        flashistConstants.analyticEvents.PROFILE_LOGIN_SIGNATURE_FAILED,
      );
      return null;
    }
    flashist_logEventAnalytics(
      flashistConstants.analyticEvents.PROFILE_LOGIN_SIGNATURE_WAITED,
      waitedMs,
    );
    // Guarded here too, so even a fault escaping the method cannot turn a valid
    // signature into null.
    try {
      this.recordSignatureDiagnostics(result.signature, isFirstTake);
    } catch {
      // Diagnostics only.
    }
    return result.signature;
  }

  // ── Stale-signature diagnostics (task 0372) ─────────────────────────────────
  // ⛔ Analytics only. Login sends the ORIGINAL signature, at the same moment, no
  // matter what happens here (owner ruling). The second signature is used only
  // for the comparison: never returned, stored, logged, or assigned anywhere.
  // Events carry fixed labels only — never the raw issuedAt or any payload field.
  //
  // Optional: tests build facades via Object.create (no field initializers).
  private hasTakenLoginSignature?: boolean;

  /**
   * A1: fire the SignatureAge event; on the first take of a page load with a
   * past-stale signature, start A2 without awaiting it. Synchronous and fully
   * guarded — a fault here can never reach the take's return value.
   */
  private recordSignatureDiagnostics(
    signature: string,
    isFirstTake: boolean,
  ): void {
    try {
      const issuedAtSeconds = readSignatureIssuedAtSeconds(signature);
      const label = signatureAgeLabel(issuedAtSeconds, Date.now());
      // AfterMatch wins if both markers are present (normal flow cannot
      // produce both: each is written right before its own navigation).
      const bootKind = this.bootFollowsMatchExit
        ? "AfterMatch"
        : this.bootFollowsLongSessionRefresh
          ? "AfterRefreshPopup"
          : "FirstBoot";
      flashist_logEventAnalytics(SIGNATURE_AGE_EVENTS[bootKind][label]);
      if (isFirstTake && issuedAtSeconds !== null && isPastStale(label)) {
        void this.compareSignatureRefetch(issuedAtSeconds).catch(() => {});
      }
    } catch {
      // Diagnostics only — swallow everything.
    }
  }

  /**
   * A2: one more signed call, at most once per page load (first take only), never
   * retried. Fires exactly one Refetch event, unless the page goes away first.
   * Never rejects.
   */
  private async compareSignatureRefetch(
    firstIssuedAtSeconds: number,
  ): Promise<void> {
    let result: SignatureRefetchResult = "Failed";
    let hangTimer: ReturnType<typeof setTimeout> | undefined;
    try {
      const hang = new Promise<null>((resolve) => {
        hangTimer = setTimeout(() => resolve(null), SIGNED_PLAYER_HANG_MS);
      });
      const second = await Promise.race([this.fetchSignedPlayer(), hang]);
      const secondIssuedAtSeconds = readSignatureIssuedAtSeconds(
        second?.signature ?? null,
      );
      if (secondIssuedAtSeconds !== null) {
        result = compareIssuedAt(firstIssuedAtSeconds, secondIssuedAtSeconds);
      }
    } catch {
      result = "Failed";
    } finally {
      clearTimeout(hangTimer);
    }
    flashist_logEventAnalytics(SIGNATURE_REFETCH_EVENTS[result]);
  }

  private isYandexLoggedIn(): boolean {
    try {
      return !!this.yandexSdkPlayerObject?.isAuthorized();
    } catch {
      return false;
    }
  }

  public async isYandexAuthorized(): Promise<boolean> {
    await this.yandexSdkInitPlayerPromise.catch(() => {});
    return this.isYandexLoggedIn();
  }

  // Task 0494: one Yandex auth dialog at a time for every caller (the card,
  // the purchase flow, 0488's WinModal); a second call shares the open one.
  private authDialogInFlight: Promise<boolean> | null = null;

  public openYandexAuthDialog(): Promise<boolean> {
    if (!this.yandexGamesSDK) {
      return Promise.resolve(false);
    }
    this.authDialogInFlight ??= this.runAuthDialog().finally(() => {
      this.authDialogInFlight = null;
    });
    return this.authDialogInFlight;
  }

  private async runAuthDialog(): Promise<boolean> {
    if (!this.yandexGamesSDK) {
      return false;
    }
    // Task 0404: the forced "please refresh" popup waits while this is open.
    const endPlatformDialog = beginPlatformDialog();
    try {
      await this.yandexGamesSDK.auth.openAuthDialog();
      // Per Yandex SDK docs the player object must be re-fetched after the
      // auth dialog resolves to reflect the new authorization state.
      this.yandexSdkPlayerObject = await this.yandexGamesSDK.getPlayer();
    } catch {
      // Player closed the dialog or authorization failed — remains a guest.
      return false;
    } finally {
      endPlatformDialog();
    }
    return this.isYandexLoggedIn();
  }

  public async getCurPlayerName(): Promise<string> {
    await this.yandexSdkInitPlayerPromise.catch(() => {});

    let result: string = "";

    if (this.yandexSdkPlayerObject) {
      try {
        if (this.yandexSdkPlayerObject.isAuthorized()) {
          result = this.yandexSdkPlayerObject.getName();
        }
      } catch (error) {
        flashist_logErrorToAnalytics(
          `ERROR! FlashistFacade | getCurPlayerName __ error: ${error}`,
          flashist_logErrorTypes.DEBUG,
        );
      }
    }

    return result;
  }

  public currentYandexAccountId(): string | null {
    try {
      return this.isYandexLoggedIn()
        ? (this.yandexSdkPlayerObject?.getUniqueID() ?? null)
        : null;
    } catch {
      return null;
    }
  }

  public async getYandexUniqueId(): Promise<string | null> {
    await this.yandexSdkInitPlayerPromise.catch(() => {});

    if (!this.yandexSdkPlayerObject) {
      return null;
    }

    try {
      if (this.yandexSdkPlayerObject.isAuthorized()) {
        return this.yandexSdkPlayerObject.getUniqueID();
      }
    } catch (error) {
      flashist_logErrorToAnalytics(
        `ERROR! FlashistFacade | getYandexUniqueId __ error: ${error}`,
        flashist_logErrorTypes.DEBUG,
      );
    }

    return null;
  }

  // ADV

  /**
   * Task 0248: the one gate that turns interstitials off for a paid citizen.
   * The citizenship kill switch is read at ad time, so with citizenship surfaces
   * off ads show even if a paid answer were somehow published. Every unknown
   * reads as "not paid" upstream (see CitizenshipStatus), so the ad shows.
   */
  private isInterstitialSuppressedForPaidCitizen(): boolean {
    return (
      this.isCitizenshipSurfacesEnabledSync() &&
      isCurrentPlayerPaidCitizen(this.currentYandexAccountId())
    );
  }

  public async showInterstitial() {
    console.log("FlashistFacade | Main | showInterstitial");

    if (!this.yandexGamesSDK) {
      console.log(
        "FlashistFacade | Main | showInterstitial __ ERROR! No yandexGamesSDK: ",
        this.yandexGamesSDK,
      );
      return;
    }

    // After the no-SDK return on purpose: the suppression event counts only
    // requests that really would have reached Yandex. A throw in the check
    // fails OPEN — the ad is requested.
    let isSuppressed = false;
    try {
      isSuppressed = this.isInterstitialSuppressedForPaidCitizen();
    } catch (error) {
      console.log(
        "FlashistFacade | Main | showInterstitial __ paid-citizen check failed, showing the ad: ",
        error,
      );
    }
    if (isSuppressed) {
      // Analytics must never break the flow (the Ad:Interstitial pattern below).
      try {
        flashist_logEventAnalytics(
          flashistConstants.analyticEvents
            .AD_INTERSTITIAL_SUPPRESSED_PAID_CITIZEN,
        );
      } catch (error) {
        console.log(
          "FlashistFacade | Main | showInterstitial __ suppression logging failed: ",
          error,
        );
      }
      console.log(
        "FlashistFacade | Main | showInterstitial __ suppressed for a paid citizen",
      );
      // "No ad was shown" — callers ignore it and go on as after a declined ad.
      return false;
    }

    if (isInterstitialSuppressedAfterRewarded()) {
      logAdEventSafely(
        flashistConstants.analyticEvents
          .AD_INTERSTITIAL_SUPPRESSED_AFTER_REWARDED,
      );
      return false;
    }

    return new Promise<boolean>((resolve) => {
      // Guards Ad:Interstitial against the SDK calling onClose twice.
      let impressionLogged = false;
      try {
        console.log(
          "FlashistFacade | Main | showInterstitial __ showFullscreenAdv __ BEFORE",
        );
        this.yandexGamesSDK.adv.showFullscreenAdv({
          callbacks: {
            onClose: (wasShown) => {
              console.log(
                "FlashistFacade | Main | showInterstitial __ showFullscreenAdv __ onClose __ wasShown: ",
                wasShown,
              );
              // Count real impressions only: the SDK reports wasShown=false when
              // it declined (e.g. its own frequency cap). Strict check because
              // the SDK is untyped.
              if (wasShown === true && !impressionLogged) {
                impressionLogged = true;
                // Analytics must never stop resolve() below — a throw here
                // would leave every awaiting call site hanging.
                try {
                  flashist_logEventAnalytics(
                    flashistConstants.analyticEvents.AD_INTERSTITIAL,
                  );
                } catch (error) {
                  console.log(
                    "FlashistFacade | Main | showInterstitial __ Ad:Interstitial logging failed: ",
                    error,
                  );
                }
              }
              // some action after close
              resolve(wasShown);
            },
            onError: (error) => {
              console.log(
                "FlashistFacade | Main | showInterstitial __ showFullscreenAdv __ onError __ error: ",
                error,
              );
              // some action on error
              // reject(error);
              resolve(false);
            },
          },
        });
      } catch (error) {
        console.log(
          "FlashistFacade | Main | showInterstitial __ showFullscreenAdv __ catch __ error: ",
          error,
        );
        // reject(error);
        resolve(false);
      }
    });
  }

  /** Sync, so a render can hide the offer: false with no SDK (standalone page, degraded boot). */
  public isRewardedVideoAvailable(): boolean {
    return typeof this.yandexGamesSDK?.adv?.showRewardedVideo === "function";
  }

  /**
   * One Yandex rewarded video (task 0488). `onRewarded` runs at most once, and
   * only from the SDK's onRewarded — not at close, so an SDK that never closes
   * still pays out. Resolves once, at onClose / onError / a throw.
   * `setGameSoundMuted` is the caller's, so Howler stays out of the boot bundle.
   */
  public async showRewardedVideo(
    onRewarded: () => void,
    setGameSoundMuted: (muted: boolean) => void,
  ): Promise<RewardedVideoResult> {
    const events = flashistConstants.analyticEvents;
    if (!this.isRewardedVideoAvailable()) {
      logAdEventSafely(events.AD_REWARDED_UNAVAILABLE);
      return "unavailable";
    }

    const setMutedSafely = (muted: boolean) => {
      try {
        setGameSoundMuted(muted);
      } catch (error) {
        console.log(
          "FlashistFacade | showRewardedVideo __ mute failed: ",
          error,
        );
      }
    };
    // Task 0404: the forced "please refresh" popup waits while this is open.
    const endPlatformDialog = beginPlatformDialog();

    return new Promise<RewardedVideoResult>((resolve) => {
      let isSettled = false;
      let isRewarded = false;
      let isMuted = false;
      let wasOnScreen = false;

      const settle = (result: RewardedVideoResult) => {
        if (isSettled) {
          return;
        }
        isSettled = true;
        if (isMuted) {
          isMuted = false;
          setMutedSafely(false);
        }
        if (wasOnScreen) {
          lastRewardedVideoClosedAtMs = Date.now();
        }
        endPlatformDialog();
        resolve(result);
      };

      try {
        this.yandexGamesSDK.adv.showRewardedVideo({
          callbacks: {
            onOpen: () => {
              if (isSettled || wasOnScreen) {
                return;
              }
              wasOnScreen = true;
              isMuted = true;
              setMutedSafely(true);
              logAdEventSafely(events.AD_REWARDED_OPENED);
            },
            onRewarded: () => {
              if (isRewarded) {
                return;
              }
              isRewarded = true;
              wasOnScreen = true;
              logAdEventSafely(events.AD_REWARDED_WATCHED);
              try {
                onRewarded();
              } catch (error) {
                console.log(
                  "FlashistFacade | showRewardedVideo __ onRewarded handler failed: ",
                  error,
                );
              }
            },
            onClose: () => {
              if (!isSettled && !isRewarded) {
                logAdEventSafely(events.AD_REWARDED_CLOSED_EARLY);
              }
              wasOnScreen = true;
              settle(isRewarded ? "watched" : "closed_early");
            },
            onError: (error: unknown) => {
              console.log(
                "FlashistFacade | showRewardedVideo __ onError __ error: ",
                error,
              );
              if (!isSettled) {
                logAdEventSafely(events.AD_REWARDED_ERROR);
              }
              settle(isRewarded ? "watched" : "error");
            },
          },
        });
      } catch (error) {
        console.log(
          "FlashistFacade | showRewardedVideo __ catch __ error: ",
          error,
        );
        logAdEventSafely(events.AD_REWARDED_ERROR);
        settle(isRewarded ? "watched" : "error");
      }
    });
  }

  // Set during platform init (see runPlatformInit) so components can read the
  // resolved language synchronously at upgrade time, before their first render.
  public resolvedLanguageCode: string = "";

  public async getLanguageCode(): Promise<string> {
    // Waiting for the init to complete first
    await this.yandexInitPromise;

    let result: string = "";

    if (this.yandexGamesSDK) {
      console.log(
        "FlashistFacade | Main | getLanguageCode __ this.yandexGamesSDK?.environment?.i18n?.lang: ",
        this.yandexGamesSDK?.environment?.i18n?.lang,
      );
      let tempLocale = "";
      if (this.yandexGamesSDK?.environment?.i18n?.lang) {
        tempLocale = this.yandexGamesSDK.environment.i18n.lang;
      }

      const supportedLocales = {
        // English
        default: "en",

        // Russian
        ru: "ru",
        be: "ru",
        kk: "ru",
        uk: "ru",
        uz: "ru",
      };
      if (supportedLocales[tempLocale]) {
        result = supportedLocales[tempLocale];
      } else {
        result = supportedLocales.default;
      }
    } else {
      console.log(
        "FlashistFacade | Main | getLanguageCode __ ERROR! No yandexGamesSDK: ",
        this.yandexGamesSDK,
      );
    }

    return result;
  }

  // CHECK AVAILABLE METHODS
  protected sdkMethodsStatusCacheMap: {
    [method: string]: { isAvailable: boolean };
  } = {};
  protected async checkIfSdkMethodAvailable(
    sdkMethod: string,
  ): Promise<boolean> {
    let result: boolean = false;

    await this.yandexInitPromise;

    if (this.yandexGamesSDK) {
      if (this.sdkMethodsStatusCacheMap[sdkMethod]) {
        result = this.sdkMethodsStatusCacheMap[sdkMethod].isAvailable;
      } else {
        const isAvailable: boolean =
          await this.yandexGamesSDK.isAvailableMethod(sdkMethod);
        this.sdkMethodsStatusCacheMap[sdkMethod] = {
          isAvailable: isAvailable,
        };

        result = isAvailable;
      }
    }

    return result;
  }

  // LEADERBOARD
  protected defaultLeaderboardId: string = "default";
  protected async getCurPlayerLeaderboardScore(
    leaderboardId?: string,
  ): Promise<number> {
    leaderboardId ??= this.defaultLeaderboardId;

    await this.yandexInitPromise;

    let result: number = 0;

    if (this.yandexGamesSDK) {
      const isAvailable: boolean = await this.checkIfSdkMethodAvailable(
        "leaderboards.getPlayerEntry",
      );
      if (isAvailable) {
        try {
          const data =
            await this.yandexGamesSDK.leaderboards.getPlayerEntry(
              leaderboardId,
            );
          // console.log(res);
          if (data) {
            result = data.score;
          } else {
            flashist_logErrorToAnalytics(
              "ERROR! Flashist Facade | getCurPlayerLeaderboardScore __ then __ no data!",
              flashist_logErrorTypes.DEBUG,
            );
          }
        } catch (error) {
          flashist_logErrorToAnalytics(
            "ERROR! Flashist Facade | getCurPlayerLeaderboardScore __ error.code: " +
              error.code,
            flashist_logErrorTypes.DEBUG,
          );

          throw error;
          // if (err.code === 'LEADERBOARD_PLAYER_NOT_PRESENT') {
          //     // Срабатывает, если у игрока нет записи в лидерборде.
          // }
        }
      }
    }

    return result;
  }

  public async setCurPlayerLeaderboardScore(
    score: number,
    leaderboardId?: string,
  ): Promise<boolean> {
    let result: boolean = false;

    leaderboardId ??= this.defaultLeaderboardId;

    await this.yandexInitPromise;

    if (this.yandexGamesSDK) {
      const isAvailable: boolean = await this.checkIfSdkMethodAvailable(
        "leaderboards.setScore",
      );
      if (isAvailable) {
        result = await this.yandexGamesSDK.leaderboards.setScore(
          leaderboardId,
          score,
        );
      }
    }

    return result;
  }

  public async increaseCurPlayerLeaderboardScore(
    increase: number,
    leaderboardId?: string,
  ): Promise<boolean> {
    let result: boolean = false;

    leaderboardId ??= this.defaultLeaderboardId;

    let playerPrevMaxScore: number = 0;
    try {
      const isAvailable: boolean = await this.checkIfSdkMethodAvailable(
        "leaderboards.getPlayerEntry",
      );
      if (isAvailable) {
        const curPlayerLeaderboardScore: number =
          await this.getCurPlayerLeaderboardScore();
        playerPrevMaxScore = curPlayerLeaderboardScore;
      }
    } catch (error) {
      console.error(
        "YandexGamesPlatformAdapter | setLeaderboardScore __ error: ",
        error,
      );
    }

    const newScore: number = playerPrevMaxScore + increase;
    result = await this.setCurPlayerLeaderboardScore(newScore, leaderboardId);

    return result;
  }
}

export const flashist_getLangSelector = (): LangSelector => {
  const result: LangSelector = document.querySelector(
    "lang-selector",
  ) as LangSelector;

  return result;
};

// The single "game is fully initialized" gate: resolved by Bootstrap.ts after
// platform init has settled, the application chunk is loaded, and the Client
// is wired. The window global is consumed by the inline load handler in
// yandex-games_iframe.html (it reveals the UI and calls LoadingAPI.ready()).
let flashist_gameInitCompleteResolve!: () => void;
const flashist_gameInitCompletePromise = new Promise<void>((resolve) => {
  flashist_gameInitCompleteResolve = resolve;
});
export const flashist_markGameInitComplete = (): void => {
  flashist_gameInitCompleteResolve();
};
export const flashist_waitGameInitComplete = (): Promise<void> =>
  flashist_gameInitCompletePromise;
(window as any).flashist_waitGameInitComplete = flashist_waitGameInitComplete;

(window as any).FlashistFacade = FlashistFacade;
