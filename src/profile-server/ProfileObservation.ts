import type { Response } from "express";
import type { ProfileMetrics } from "./Telemetry";

export type CompleteOutcome =
  | "granted"
  | "replay"
  | "already_processed_race"
  | "bad_request"
  | "invalid_signature"
  | "invalid_entry_count"
  | "unmapped_payload"
  | "unknown_intent"
  | "product_mismatch"
  | "intent_used"
  | "unavailable"
  | "rate_limited"
  | "parser_rejected"
  | "error"
  | "aborted"
  | "unknown";
export type Transport = "finish" | "abort";
type Verification = "verified" | "unverified" | "unknown";
export type Lookup =
  | "empty"
  | "nonempty"
  | "failed"
  | "unwired"
  | "invalid"
  | "unknown";
type Shape = "absent" | "empty" | "nonempty" | "invalid" | "unknown";
type Context = {
  verification: Verification;
  lookup: Lookup;
  lookup_origin: "queried" | "created_empty" | "not_attempted";
  eligibility: "paid" | "ownership" | "both" | "none" | "unknown";
};
export type ResponseObservation = {
  route: "get" | "login";
  verification: Verification;
  transport: Transport;
  outcome: "profile" | "other" | "unknown";
};
type Projection = {
  paid_keys: "present" | "absent" | "unknown";
  entitlements: Shape;
  verdict: "violating" | "compliant" | "unknown";
};
export type ProjectionObservation = Omit<ResponseObservation, "outcome"> &
  Context &
  Projection;
const unknownProjection: Projection = {
  paid_keys: "unknown",
  entitlements: "unknown",
  verdict: "unknown",
};
const contexts = new WeakMap<Response, Context>();
const verifications = new WeakMap<Response, Verification>();
export function profileVerification(res: Response, verified: boolean): void {
  verifications.set(res, verified ? "verified" : "unverified");
}
const reasons = new WeakMap<Response, CompleteOutcome>();
export function completeReason(res: Response, reason: CompleteOutcome): void {
  reasons.set(res, reason);
}
export function arrayShape(value: unknown): "invalid" | "empty" | "nonempty" {
  return !Array.isArray(value) || !value.every((v) => typeof v === "string")
    ? "invalid"
    : value.length
      ? "nonempty"
      : "empty";
}
export function profileContext(
  res: Response,
  verified: boolean,
  profile: {
    is_paid_citizen: boolean;
    citizenship_purchased_at: string | null;
  },
  lookup: Lookup,
  origin: Context["lookup_origin"],
): void {
  const paid =
    profile.is_paid_citizen === true ||
    typeof profile.citizenship_purchased_at === "string";
  const owns = lookup === "nonempty";
  contexts.set(res, {
    verification: verified ? "verified" : "unverified",
    lookup,
    lookup_origin: origin,
    eligibility: paid
      ? owns
        ? "both"
        : "paid"
      : owns
        ? "ownership"
        : lookup === "empty" &&
            profile.is_paid_citizen === false &&
            profile.citizenship_purchased_at === null
          ? "none"
          : "unknown",
  });
}
function classify(
  raw: unknown,
  route: "get" | "login",
  ctx: Context,
): Projection {
  if (typeof raw !== "string") return unknownProjection;
  const body = JSON.parse(raw);
  const p = route === "login" ? body?.profile : body;
  if (!p || typeof p !== "object" || Array.isArray(p)) return unknownProjection;
  const has = (k: string): boolean =>
    Object.prototype.hasOwnProperty.call(p, k);
  const paid = has("is_paid_citizen") || has("citizenship_purchased_at");
  const entitlements = has("entitlements")
    ? arrayShape(p.entitlements)
    : "absent";
  const known = ctx.lookup === "empty" || ctx.lookup === "nonempty";
  const ownerValid =
    typeof p.is_paid_citizen === "boolean" &&
    (p.citizenship_purchased_at === null ||
      typeof p.citizenship_purchased_at === "string") &&
    entitlements === ctx.lookup;
  return {
    paid_keys: paid ? "present" : "absent",
    entitlements,
    verdict:
      ctx.verification === "unverified" && (paid || entitlements !== "absent")
        ? "violating"
        : known && (ctx.verification === "unverified" || ownerValid)
          ? "compliant"
          : "unknown",
  };
}
export function observeResponse(
  method: string,
  path: string,
  res: Response,
  metrics: ProfileMetrics,
): void {
  const match = (canonical: string) =>
    path === canonical || path === canonical + "/";
  const route =
    method === "POST" && match("/v1/payments/yandex/complete")
      ? "complete"
      : method === "POST" && match("/v1/login")
        ? "login"
        : method === "GET" && match("/v1/profile")
          ? "get"
          : null;
  if (!route) return;
  let candidate: Projection | undefined;
  let done = false;
  if (route !== "complete") {
    const original = res.send;
    res.send = function (...args: Parameters<typeof original>) {
      const ctx = contexts.get(res);
      candidate = undefined;
      if (ctx && res.statusCode === 200) {
        try {
          candidate = classify(args[0], route, ctx);
        } catch {
          candidate = unknownProjection;
        }
      }
      return original.apply(this, args);
    };
  }
  const terminal = (transport: Transport) => {
    if (done) return;
    done = true;
    if (route === "complete") {
      const reason = reasons.get(res);
      metrics.completeRequest?.(
        transport,
        reason ??
          (transport === "abort"
            ? "aborted"
            : res.statusCode === 429
              ? "rate_limited"
              : res.statusCode >= 500
                ? "error"
                : "unknown"),
      );
      return;
    }
    const ctx = contexts.get(res);
    const verification =
      ctx?.verification ?? verifications.get(res) ?? "unknown";
    const profile = candidate && res.statusCode === 200;
    metrics.profileResponse?.({
      route,
      verification,
      transport,
      outcome: profile
        ? "profile"
        : transport === "abort" && !candidate
          ? "unknown"
          : "other",
    });
    if (profile && candidate && ctx)
      metrics.profileProjection?.({ route, transport, ...ctx, ...candidate });
  };
  res.once("finish", () => terminal("finish"));
  res.once("close", () => terminal("abort"));
}
