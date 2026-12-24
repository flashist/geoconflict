// Unit tests for the profile server's OTEL metrics (task 0274, S5).
//
// They collect through a real MeterProvider + InMemoryMetricExporter, so what is
// asserted is what an exporter would actually send — names, attribute KEYS, the
// 750 ms bucket boundary alert A4 needs, and the gauges' skip rules.
//
// ⛔ The hard rule these tests exist for: NO id, token or raw platform value may
// ever become a metric attribute. Cardinality is the other half of the same rule —
// an unbounded label set would take Uptrace down as surely as a leak would breach
// ADR-113.

import type { Meter } from "@opentelemetry/api";
import {
  AggregationTemporality,
  InMemoryMetricExporter,
  MeterProvider,
  PeriodicExportingMetricReader,
} from "@opentelemetry/sdk-metrics";
import {
  createProfileMetrics,
  entryStatusLabel,
  metricPlatform,
  metricsExportUrl,
  noopProfileMetrics,
  payloadIssuedAtBracket,
  profileResourceAttributes,
  startProfileTelemetry,
  type LoginVerificationOutcome,
  type ProfileMetricsHandle,
  type ResolveVouchOutcome,
  type StaleSignatureAgeBracket,
} from "../../src/profile-server/Telemetry";

const CANARY_ID = "zz0274-canary-platform-user-id";
const CANARY_UUID = "0b6f8a52-3c1e-4d7a-9f10-2a4b6c8d0e1f";

/** Attribute keys each instrument may carry — nothing else is allowed through. */
const ALLOWED_ATTRIBUTE_KEYS: Record<string, readonly string[]> = {
  "geoconflict.profile.login.requests": ["platform", "outcome"],
  "geoconflict.profile.players.created": ["platform", "source"],
  "geoconflict.profile.http.duration": ["route", "method", "status_class"],
  "geoconflict.profile.session.rejected": ["reason"],
  "geoconflict.profile.login.verification": ["outcome"],
  "geoconflict.profile.login.verification.stale_age": ["bracket"],
  "geoconflict.profile.tenure.claims": ["outcome"],
  "geoconflict.profile.rewarded_match_xp.grants": ["outcome"],
  "geoconflict.profile.alert.relay": ["result", "keyed"],
  "geoconflict.profile.resolve.vouch": ["outcome"],
  "geoconflict.profile.payments.reconcile.entries": ["outcome"],
  "geoconflict.profile.payments.reconcile.caller": ["state"],
  "geoconflict.profile.payments.payload.issued_at": ["route", "bracket"],
  "geoconflict.profile.payments.entry.status": ["route", "status"],
  "geoconflict.profile.responses": [
    "route",
    "transport",
    "verification",
    "outcome",
  ],
  "geoconflict.profile.projections": [
    "route",
    "transport",
    "verification",
    "verdict",
    "entitlements",
    "paid_keys",
    "lookup",
    "lookup_origin",
    "eligibility",
  ],
  "geoconflict.profile.payments.complete.requests": ["transport", "outcome"],
  "geoconflict.profile.payments.grant_attempts": [
    "source",
    "flags_after",
    "transaction",
    "product_kind",
    "paid_before",
    "receipt",
  ],
  "geoconflict.profile.payments.item_grant_attempts": [
    "product_id",
    "source",
    "receipt",
    "transaction",
  ],
  "geoconflict.profile.db.pool.waiting": [],
  "geoconflict.profile.players.total": [],
  "geoconflict.profile.process.cpu.usage": [],
  "geoconflict.profile.process.memory.rss": [],
  "geoconflict.profile.process.memory.heap.used": [],
  "geoconflict.profile.login.create_enabled": [],
};

type Collected = {
  name: string;
  unit: string;
  dataPoints: Array<{ attributes: Record<string, unknown>; value: unknown }>;
};

class Harness {
  readonly meter: Meter;
  private readonly provider: MeterProvider;
  private readonly reader: PeriodicExportingMetricReader;
  private readonly exporter: InMemoryMetricExporter;

  constructor() {
    this.exporter = new InMemoryMetricExporter(AggregationTemporality.DELTA);
    this.reader = new PeriodicExportingMetricReader({
      exporter: this.exporter,
      // Long enough that only the explicit forceFlush() below ever exports.
      exportIntervalMillis: 600_000,
    });
    this.provider = new MeterProvider({ readers: [this.reader] });
    this.meter = this.provider.getMeter("profile-metrics-test");
  }

  async collect(): Promise<Collected[]> {
    await this.reader.forceFlush();
    const out: Collected[] = [];
    for (const resourceMetrics of this.exporter.getMetrics()) {
      for (const scope of resourceMetrics.scopeMetrics) {
        for (const metric of scope.metrics) {
          out.push({
            name: metric.descriptor.name,
            unit: metric.descriptor.unit,
            dataPoints: metric.dataPoints.map((point) => ({
              attributes: point.attributes as Record<string, unknown>,
              value: point.value,
            })),
          });
        }
      }
    }
    return out;
  }

  async shutdown(): Promise<void> {
    await this.provider.shutdown();
  }
}

function find(collected: Collected[], name: string): Collected {
  const metric = collected.find((entry) => entry.name === name);
  if (metric === undefined) {
    throw new Error(
      `metric ${name} was not collected (got: ${collected.map((c) => c.name).join(", ")})`,
    );
  }
  return metric;
}

function makeHandle(
  harness: Harness,
  overrides: {
    waitingCount?: number;
    estimate?: () => Promise<number>;
    loginCreateEnabled?: boolean;
  } = {},
): ProfileMetricsHandle {
  return createProfileMetrics(harness.meter, {
    pool: { waitingCount: overrides.waitingCount ?? 0 },
    countPlayersEstimate: overrides.estimate ?? (() => Promise.resolve(1234)),
    loginCreateEnabled: overrides.loginCreateEnabled ?? true,
  });
}

describe("createProfileMetrics", () => {
  let harness: Harness;
  let handle: ProfileMetricsHandle | undefined;

  beforeEach(() => {
    harness = new Harness();
  });

  afterEach(async () => {
    handle?.stop();
    handle = undefined;
    await harness.shutdown();
  });

  test("records every counter under its geoconflict.profile.* name, with the attributes the dashboard groups by", async () => {
    handle = makeHandle(harness);
    handle.metrics.loginRequest("yandex_games", "created");
    handle.metrics.loginRequest("yandex_games", "existing");
    handle.metrics.loginRequest("yandex_games", "creation_paused");
    handle.metrics.playerCreated("yandex_games", "login");
    handle.metrics.playerCreated("yandex_games", "game_server");
    handle.metrics.sessionRejected("expired");
    handle.metrics.sessionRejected("invalid");
    handle.metrics.sessionRejected("absent");
    handle.metrics.tenureClaim("granted");
    handle.metrics.rewardedMatchXpGrant("granted");
    handle.metrics.rewardedMatchXpGrant("not_credited");
    handle.metrics.alertRelay("sent", "keyed");
    handle.metrics.alertRelay("deduped", "keyed");
    handle.metrics.alertRelay("rejected", "unkeyed");
    handle.metrics.httpRequest("/v1/login", "POST", "2xx", 12);

    const collected = await harness.collect();
    const logins = find(collected, "geoconflict.profile.login.requests");
    expect(
      logins.dataPoints.map((point) => point.attributes.outcome).sort(),
    ).toEqual(["created", "creation_paused", "existing"]);
    const created = find(collected, "geoconflict.profile.players.created");
    expect(
      created.dataPoints.map((point) => point.attributes.source).sort(),
    ).toEqual(["game_server", "login"]);
    const rejected = find(collected, "geoconflict.profile.session.rejected");
    // Three bounded reasons (owner ruling, review R9) — and 'legacy' is not one.
    expect(
      rejected.dataPoints.map((point) => point.attributes.reason).sort(),
    ).toEqual(["absent", "expired", "invalid"]);
    expect(JSON.stringify(rejected)).not.toContain("legacy");
    find(collected, "geoconflict.profile.tenure.claims");
    const rewarded = find(
      collected,
      "geoconflict.profile.rewarded_match_xp.grants",
    );
    expect(
      rewarded.dataPoints.map((point) => point.attributes.outcome).sort(),
    ).toEqual(["granted", "not_credited"]);
    // Task 0277. The label set is bounded by the AlertRelayResult/AlertRelayKeyed
    // types, never by anything in the request body — the body is written by whoever
    // can reach the route, so a free-text label would let a caller mint time series.
    const relay = find(collected, "geoconflict.profile.alert.relay");
    expect(
      relay.dataPoints.map((point) => point.attributes.result).sort(),
    ).toEqual(["deduped", "rejected", "sent"]);
    expect(
      [
        ...new Set(relay.dataPoints.map((point) => point.attributes.keyed)),
      ].sort(),
    ).toEqual(["keyed", "unkeyed"]);
    find(collected, "geoconflict.profile.http.duration");
  });

  // Task 0325, S2. Seven bounded values, one label — the sessionRejected discipline.
  test("login verification: one counter, label `outcome`, exactly the seven bounded values", async () => {
    handle = makeHandle(harness);
    const outcomes: LoginVerificationOutcome[] = [
      "absent",
      "no_secret",
      "bad_signature",
      "bad_payload",
      "stale",
      "id_mismatch",
      "ok",
    ];
    for (const outcome of outcomes) {
      handle.metrics.loginVerification(outcome);
    }
    handle.metrics.loginVerification("ok");

    const collected = await harness.collect();
    const verification = find(
      collected,
      "geoconflict.profile.login.verification",
    );
    expect(verification.dataPoints).toHaveLength(7);
    expect(
      verification.dataPoints.map((point) => point.attributes.outcome).sort(),
    ).toEqual([...outcomes].sort());
    for (const point of verification.dataPoints) {
      expect(Object.keys(point.attributes)).toEqual(["outcome"]);
    }
    const ok = verification.dataPoints.find(
      (point) => point.attributes.outcome === "ok",
    );
    expect(ok?.value).toBe(2);
  });

  // Task 0366. A separate counter, so the `outcome` counter above stays unchanged.
  // Task 0391 / ADR-121: the past side is re-cut to three brackets past 24 h.
  test("stale signature age: one counter, label `bracket`, exactly the five bounded values", async () => {
    handle = makeHandle(harness);
    const brackets: StaleSignatureAgeBracket[] = [
      "future_5m_15m",
      "future_over_15m",
      "past_24h_48h",
      "past_48h_7d",
      "past_over_7d",
    ];
    for (const bracket of brackets) {
      handle.metrics.loginStaleSignatureAge(bracket);
    }
    handle.metrics.loginStaleSignatureAge("past_48h_7d");

    const collected = await harness.collect();
    const staleAge = find(
      collected,
      "geoconflict.profile.login.verification.stale_age",
    );
    expect(staleAge.dataPoints).toHaveLength(5);
    expect(
      staleAge.dataPoints.map((point) => point.attributes.bracket).sort(),
    ).toEqual([...brackets].sort());
    for (const point of staleAge.dataPoints) {
      expect(Object.keys(point.attributes)).toEqual(["bracket"]);
    }
    const pastDays = staleAge.dataPoints.find(
      (point) => point.attributes.bracket === "past_48h_7d",
    );
    expect(pastDays?.value).toBe(2);
  });

  // Task 0332 (ADR-124). One counter, label `outcome`, exactly ADR-124's eight values.
  test("resolve vouch: one counter, label `outcome`, exactly the eight bounded values", async () => {
    handle = makeHandle(harness);
    const outcomes: ResolveVouchOutcome[] = [
      "verified",
      "absent",
      "invalid",
      "expired",
      "unverified_session",
      "other_player",
      "other_platform",
      "no_secret",
    ];
    for (const outcome of outcomes) {
      handle.metrics.resolveVouch(outcome);
    }
    handle.metrics.resolveVouch("absent");

    const collected = await harness.collect();
    const vouch = find(collected, "geoconflict.profile.resolve.vouch");
    expect(vouch.dataPoints).toHaveLength(8);
    expect(
      vouch.dataPoints.map((point) => point.attributes.outcome).sort(),
    ).toEqual([...outcomes].sort());
    for (const point of vouch.dataPoints) {
      expect(Object.keys(point.attributes)).toEqual(["outcome"]);
    }
    const absent = vouch.dataPoints.find(
      (point) => point.attributes.outcome === "absent",
    );
    expect(absent?.value).toBe(2);
  });

  test("no instrument carries an attribute key outside its allowlist", async () => {
    handle = makeHandle(harness);
    handle.metrics.loginRequest("unknown", "bad_request");
    handle.metrics.playerCreated("unknown", "login");
    handle.metrics.sessionRejected("invalid");
    handle.metrics.loginVerification("bad_signature");
    handle.metrics.loginStaleSignatureAge("past_over_7d");
    handle.metrics.tenureClaim("below_minimum");
    handle.metrics.rewardedMatchXpGrant("duplicate");
    handle.metrics.alertRelay("malformed", "unkeyed");
    handle.metrics.resolveVouch("other_player");
    handle.metrics.httpRequest("/v1/profile", "GET", "4xx", 3);
    await handle.refreshPlayersTotal();

    handle.metrics.profileResponse?.({
      route: "get",
      transport: "finish",
      verification: "unverified",
      outcome: "profile",
    });
    handle.metrics.profileProjection?.({
      route: "get",
      transport: "finish",
      verification: "unverified",
      eligibility: "both",
      paid_keys: "absent",
      entitlements: "absent",
      lookup: "nonempty",
      lookup_origin: "queried",
      verdict: "compliant",
    });
    handle.metrics.completeRequest?.("abort", "aborted");
    handle.metrics.grantAttempt?.({
      source: "reconcile",
      transaction: "committed",
      receipt: "fresh",
      product_kind: "citizenship",
      paid_before: "unpaid",
      flags_after: "paid_citizen",
    });
    handle.metrics.itemGrantAttempt?.({
      product_id: "territory_pattern_diagonal",
      source: "reconcile",
      receipt: "fresh",
      transaction: "committed",
    });
    const collected = await harness.collect();
    for (const suffix of [
      "responses",
      "projections",
      "payments.complete.requests",
      "payments.grant_attempts",
      "payments.item_grant_attempts",
    ]) {
      const metric = find(collected, `geoconflict.profile.${suffix}`);
      expect(metric.unit).toBe("1");
      expect(metric.dataPoints.map((p) => p.value)).toEqual([1]);
    }
    for (const metric of collected) {
      const allowed = ALLOWED_ATTRIBUTE_KEYS[metric.name];
      expect(allowed).toBeDefined();
      for (const point of metric.dataPoints) {
        expect(Object.keys(point.attributes).sort()).toEqual(
          [...allowed].sort(),
        );
      }
    }
  });

  test("the login-duration histogram has a 750 ms boundary — alert A4 measures p95 against it", async () => {
    handle = makeHandle(harness);
    handle.metrics.httpRequest("/v1/login", "POST", "2xx", 10);
    const histogram = find(
      await harness.collect(),
      "geoconflict.profile.http.duration",
    );
    expect(histogram.unit).toBe("ms");
    const point = histogram.dataPoints[0].value as {
      buckets: { boundaries: number[] };
    };
    expect(point.buckets.boundaries).toContain(750);
  });

  test("the pool gauge reports pg's waiting count", async () => {
    handle = makeHandle(harness, { waitingCount: 4 });
    const gauge = find(
      await harness.collect(),
      "geoconflict.profile.db.pool.waiting",
    );
    expect(gauge.dataPoints[0].value).toBe(4);
  });

  test("players.total reports the cached estimate", async () => {
    handle = makeHandle(harness, { estimate: () => Promise.resolve(4321) });
    await handle.refreshPlayersTotal();
    const gauge = find(
      await harness.collect(),
      "geoconflict.profile.players.total",
    );
    expect(gauge.dataPoints[0].value).toBe(4321);
  });

  test("a reltuples of -1 (never analyzed) is NOT reported — an invented -1 on the dashboard is worse than a gap", async () => {
    handle = makeHandle(harness, { estimate: () => Promise.resolve(-1) });
    await handle.refreshPlayersTotal();
    const collected = await harness.collect();
    expect(
      collected.find(
        (metric) => metric.name === "geoconflict.profile.players.total",
      ),
    ).toBeUndefined();
  });

  test("the estimate query is SKIPPED while the pool has waiters — monitoring must never deepen a pool exhaustion", async () => {
    const estimate = jest.fn().mockResolvedValue(99);
    handle = makeHandle(harness, { waitingCount: 2, estimate });
    await handle.refreshPlayersTotal();
    expect(estimate).not.toHaveBeenCalled();
  });

  test("a failing estimate query is swallowed, and the last good value stays reported", async () => {
    const estimate = jest
      .fn()
      .mockResolvedValueOnce(7)
      .mockRejectedValueOnce(new Error("db down"));
    handle = makeHandle(harness, { estimate });
    await handle.refreshPlayersTotal();
    await expect(handle.refreshPlayersTotal()).resolves.toBeUndefined();
    const gauge = find(
      await harness.collect(),
      "geoconflict.profile.players.total",
    );
    expect(gauge.dataPoints[0].value).toBe(7);
  });

  test("create_enabled is 1 when login creation is on and 0 when it is paused", async () => {
    handle = makeHandle(harness, { loginCreateEnabled: true });
    expect(
      find(await harness.collect(), "geoconflict.profile.login.create_enabled")
        .dataPoints[0].value,
    ).toBe(1);
    handle.stop();

    const paused = new Harness();
    const pausedHandle = createProfileMetrics(paused.meter, {
      pool: { waitingCount: 0 },
      countPlayersEstimate: () => Promise.resolve(0),
      loginCreateEnabled: false,
    });
    expect(
      find(await paused.collect(), "geoconflict.profile.login.create_enabled")
        .dataPoints[0].value,
    ).toBe(0);
    pausedHandle.stop();
    await paused.shutdown();
  });

  test("process gauges mirror the game server's shape (cpu is a 0–1 ratio, memory is bytes)", async () => {
    handle = makeHandle(harness);
    const collected = await harness.collect();
    const cpu = find(collected, "geoconflict.profile.process.cpu.usage");
    expect(cpu.unit).toBe("1");
    expect(cpu.dataPoints[0].value as number).toBeGreaterThanOrEqual(0);
    expect(cpu.dataPoints[0].value as number).toBeLessThanOrEqual(1);
    expect(find(collected, "geoconflict.profile.process.memory.rss").unit).toBe(
      "bytes",
    );
    expect(
      find(collected, "geoconflict.profile.process.memory.heap.used").unit,
    ).toBe("bytes");
  });

  // Task 0506 (spec §4.7): the payments shadow counters, labels only.
  test("payments counters record their bounded labels", async () => {
    handle = makeHandle(harness);
    handle.metrics.paymentsReconcileEntry("held_elsewhere_verified");
    handle.metrics.paymentsReconcileEntry("granted");
    handle.metrics.paymentsReconcileCaller("verified");
    handle.metrics.paymentsReconcileCaller("none");
    handle.metrics.paymentsPayloadIssuedAt("reconcile", "under_1m");
    handle.metrics.paymentsEntryStatus("complete", "waiting");
    const collected = await harness.collect();
    expect(
      find(collected, "geoconflict.profile.payments.reconcile.entries")
        .dataPoints.map((point) => point.attributes.outcome)
        .sort(),
    ).toEqual(["granted", "held_elsewhere_verified"]);
    expect(
      find(collected, "geoconflict.profile.payments.reconcile.caller")
        .dataPoints.map((point) => point.attributes.state)
        .sort(),
    ).toEqual(["none", "verified"]);
    expect(
      find(collected, "geoconflict.profile.payments.payload.issued_at")
        .dataPoints[0].attributes,
    ).toEqual({ route: "reconcile", bracket: "under_1m" });
    expect(
      find(collected, "geoconflict.profile.payments.entry.status").dataPoints[0]
        .attributes,
    ).toEqual({ route: "complete", status: "waiting" });
  });

  test("no canary id reaches any collected metric (ADR-113)", async () => {
    handle = makeHandle(harness);
    handle.metrics.loginRequest(metricPlatform(CANARY_ID), "created");
    handle.metrics.playerCreated(metricPlatform("yandex_games"), "login");
    handle.metrics.httpRequest("/v1/profile", "GET", "2xx", 5);
    handle.metrics.sessionRejected("invalid");
    await handle.refreshPlayersTotal();
    const serialized = JSON.stringify(await harness.collect());
    expect(serialized).not.toContain(CANARY_ID);
    expect(serialized).not.toContain(CANARY_UUID);
  });
});

describe("metricPlatform", () => {
  test("the only spelling that survives is the one the schema allows", () => {
    expect(metricPlatform("yandex_games")).toBe("yandex_games");
  });

  test.each([CANARY_ID, "", "web", "YANDEX_GAMES", 42, null, undefined])(
    "%p collapses to 'unknown' — the raw body value is never a label",
    (raw) => {
      expect(metricPlatform(raw)).toBe("unknown");
    },
  );
});

describe("payloadIssuedAtBracket (task 0506)", () => {
  const NOW_MS = 1_800_000_000_000;
  const nowSeconds = NOW_MS / 1000;

  test.each([
    [null, false, "absent"],
    [null, true, "not_numeric"],
    [nowSeconds + 301, true, "future_over_5m"],
    [NOW_MS, true, "future_over_5m"], // milliseconds by mistake
    [nowSeconds + 300, true, "under_1m"],
    [nowSeconds, true, "under_1m"],
    [nowSeconds - 59, true, "under_1m"],
    [nowSeconds - 60, true, "1m_10m"],
    [nowSeconds - 599, true, "1m_10m"],
    [nowSeconds - 600, true, "10m_1h"],
    [nowSeconds - 3600, true, "1h_24h"],
    [nowSeconds - 86_399, true, "1h_24h"],
    [nowSeconds - 86_400, true, "over_24h"],
    [0, true, "over_24h"],
  ] as const)("issuedAt %p (present=%p) → %s", (issuedAt, present, bracket) => {
    expect(payloadIssuedAtBracket(issuedAt, present, NOW_MS)).toBe(bracket);
  });
});

describe("entryStatusLabel (task 0506)", () => {
  test.each([
    [null, "absent"],
    ["waiting", "waiting"],
    ["some_status", "some_status"],
    ["Waiting", "other"],
    ["", "other"],
    ["a".repeat(21), "other"],
    [CANARY_ID, "other"],
    ["waiting\n", "other"],
  ] as const)("%p → %s", (status, label) => {
    expect(entryStatusLabel(status)).toBe(label);
  });
});

describe("metricsExportUrl", () => {
  test.each([
    ["https://otel.example.invalid", "https://otel.example.invalid/v1/metrics"],
    [
      "https://otel.example.invalid/",
      "https://otel.example.invalid/v1/metrics",
    ],
    [
      "https://otel.example.invalid///",
      "https://otel.example.invalid/v1/metrics",
    ],
    [
      "https://otel.example.invalid/base",
      "https://otel.example.invalid/base/v1/metrics",
    ],
  ])("%s → %s", (endpoint, expected) => {
    expect(metricsExportUrl(endpoint)).toBe(expected);
  });
});

describe("startProfileTelemetry", () => {
  const ENDPOINT_VAR = "OTEL_EXPORTER_OTLP_ENDPOINT";
  let saved: string | undefined;

  beforeEach(() => {
    saved = process.env[ENDPOINT_VAR];
    delete process.env[ENDPOINT_VAR];
  });

  afterEach(() => {
    if (saved === undefined) {
      delete process.env[ENDPOINT_VAR];
    } else {
      process.env[ENDPOINT_VAR] = saved;
    }
  });

  test("an unset endpoint yields the no-op metrics and ONE warning naming only the variable", () => {
    const warnings: string[] = [];
    const metrics = startProfileTelemetry(
      { warn: (message: string) => warnings.push(message) },
      {
        pool: { waitingCount: 0 },
        countPlayersEstimate: () => Promise.resolve(0),
        loginCreateEnabled: true,
      },
    );
    expect(metrics).toBe(noopProfileMetrics);
    expect(warnings).toHaveLength(1);
    expect(warnings[0]).toContain(ENDPOINT_VAR);
  });

  test("the no-op metrics accept every call without throwing", () => {
    expect(() => {
      noopProfileMetrics.loginRequest("yandex_games", "error");
      noopProfileMetrics.playerCreated("unknown", "game_server");
      noopProfileMetrics.httpRequest("/x", "GET", "5xx", 1);
      noopProfileMetrics.sessionRejected("expired");
      noopProfileMetrics.loginVerification("ok");
      noopProfileMetrics.loginStaleSignatureAge("future_5m_15m");
      noopProfileMetrics.tenureClaim("granted");
      noopProfileMetrics.rewardedMatchXpGrant("granted");
      noopProfileMetrics.resolveVouch("verified");
      noopProfileMetrics.alertRelay("failed", "unkeyed");
    }).not.toThrow();
  });
});

// Task 0355: service.version used to be a hardcoded "1.0.0" on every deploy.
describe("profileResourceAttributes", () => {
  test("carries the deploy's version name as service.version", () => {
    const attributes = profileResourceAttributes("0.0.155-profile.3");
    expect(attributes["service.version"]).toBe("0.0.155-profile.3");
    expect(attributes["service.name"]).toBe("geoconflict-profile");
    expect(typeof attributes["service.instance.id"]).toBe("string");
  });

  test("never falls back to the old fake 1.0.0", () => {
    expect(profileResourceAttributes("unknown")["service.version"]).toBe(
      "unknown",
    );
  });
});
