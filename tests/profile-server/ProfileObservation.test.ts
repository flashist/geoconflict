import { EventEmitter } from "events";
import type { Response } from "express";
import {
  observeResponse,
  profileContext,
  type Lookup,
} from "../../src/profile-server/ProfileObservation";
import { noopProfileMetrics } from "../../src/profile-server/Telemetry";

function harness(method = "GET", path = "/v1/profile") {
  const send = jest.fn(function (this: Response) {
    return this;
  });
  const res = Object.assign(new EventEmitter(), {
    send,
    statusCode: 200,
  }) as unknown as Response;
  const profileResponse = jest.fn(),
    profileProjection = jest.fn(),
    completeRequest = jest.fn();
  observeResponse(method, path, res, {
    ...noopProfileMetrics,
    profileResponse,
    profileProjection,
    completeRequest,
  });
  function context(verified = false, lookup: Lookup = "empty") {
    profileContext(
      res,
      verified,
      { is_paid_citizen: true, citizenship_purchased_at: null },
      lookup,
      lookup === "unwired" ? "not_attempted" : "queried",
    );
  }
  return {
    res,
    send,
    context,
    profileResponse,
    profileProjection,
    completeRequest,
  };
}
test.each([
  [false, "empty", {}, "absent", "compliant"],
  [false, "failed", {}, "absent", "unknown"],
  [false, "unwired", { is_paid_citizen: false }, "absent", "violating"],
  [false, "nonempty", { entitlements: null }, "invalid", "violating"],
  [
    true,
    "nonempty",
    {
      is_paid_citizen: true,
      citizenship_purchased_at: null,
      entitlements: ["private"],
    },
    "nonempty",
    "compliant",
  ],
  [true, "empty", {}, "absent", "unknown"],
] as const)(
  "final projection %p %p %p",
  (verified, lookup, body, entitlements, verdict) => {
    const h = harness();
    h.context(verified, lookup);
    const bytes = JSON.stringify(body);
    expect(h.res.send(bytes)).toBe(h.res);
    expect(h.send).toHaveBeenCalledWith(bytes);
    h.res.emit("finish");
    h.res.emit("close");
    expect(h.profileResponse).toHaveBeenCalledTimes(1);
    expect(h.profileProjection.mock.calls).toEqual([
      [expect.objectContaining({ transport: "finish", entitlements, verdict })],
    ]);
    expect(JSON.stringify(h.profileProjection.mock.calls)).not.toContain(
      "private",
    );
  },
);
test.each([true, false])("close before finish, candidate %p", (body) => {
  const h = harness("POST", "/v1/login/");
  if (body) {
    h.context();
    h.res.send('{"profile":{},"session":"private"}');
  }
  h.res.emit("close");
  h.res.emit("finish");
  expect(h.profileResponse.mock.calls).toEqual([
    [
      expect.objectContaining({
        transport: "abort",
        outcome: body ? "profile" : "unknown",
      }),
    ],
  ]);
  expect(h.profileProjection).toHaveBeenCalledTimes(body ? 1 : 0);
});
test("an error send replaces a previous candidate", () => {
  const h = harness();
  h.context();
  h.res.send("{}");
  h.res.statusCode = 500;
  h.res.send("error");
  h.res.emit("finish");
  expect(h.profileProjection).not.toHaveBeenCalled();
});

test("a premature close counts one aborted complete request, not a finished grant", () => {
  const h = harness("POST", "/v1/payments/yandex/complete");
  h.res.emit("close");
  h.res.emit("finish");
  expect(h.completeRequest.mock.calls).toEqual([["abort", "aborted"]]);
});
test.each([
  ["GET", "/v1/profile//"],
  ["GET", "/v1/Profile"],
  ["GET", "/v1/profile/sub"],
  ["HEAD", "/v1/profile"],
  ["OPTIONS", "/v1/payments/yandex/complete"],
  ["GET", "/v1/login"],
])("excludes %s %s", (method, path) => {
  const h = harness(method, path);
  h.res.emit("finish");
  expect(h.profileResponse).not.toHaveBeenCalled();
  expect(h.completeRequest).not.toHaveBeenCalled();
});
