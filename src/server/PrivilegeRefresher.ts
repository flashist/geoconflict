import { base64url } from "jose";
import { Logger } from "winston";
import { CosmeticsSchema } from "../core/CosmeticSchemas";
import {
  DefaultAppearancePrivilegeChecker,
  PrivilegeChecker,
  PrivilegeCheckerImpl,
} from "./Privilege";

const STARTUP_GRACE_MS = 15_000;
const STARTUP_RETRY_MS = 5_000;
const REQUEST_TIMEOUT_MS = 3_000;

export class PrivilegeRefresher {
  private privilegeChecker: PrivilegeChecker | null = null;
  private readonly defaultChecker = new DefaultAppearancePrivilegeChecker();
  private lastFailureKey: string | null = null;
  private reportedUnavailable = false;
  private inFlight: Promise<void> | null = null;
  private started = false;

  private log: Logger;

  constructor(
    private endpoint: string,
    parentLog: Logger,
    private refreshInterval: number = 1000 * 60 * 3,
  ) {
    this.log = parentLog.child({ comp: "privilege-refresher" });
  }

  public start(): void {
    if (this.started) return;
    this.started = true;
    this.log.info(
      `Starting privilege refresher with interval ${this.refreshInterval}`,
    );

    const deadline = performance.now() + STARTUP_GRACE_MS;
    let regularStarted = false;
    const startRegularRefresh = () => {
      if (regularStarted) return;
      regularStarted = true;
      startupTimers.forEach(clearTimeout);
      clearTimeout(graceTimer);
      this.warnIfUnavailable();
      setInterval(
        async () => {
          if (this.inFlight) return;
          await this.refreshNow();
          this.warnIfUnavailable();
        },
        this.refreshInterval + Math.random() * 1000,
      );
    };
    const tryStartup = async () => {
      if (performance.now() >= deadline || this.privilegeChecker) {
        startRegularRefresh();
        return;
      }
      await this.refreshNow();
      if (this.privilegeChecker) startRegularRefresh();
    };
    const jitter = Math.random() * 1000;
    const startupTimers = [0, STARTUP_RETRY_MS, 2 * STARTUP_RETRY_MS].map(
      (delay) => setTimeout(tryStartup, delay + jitter),
    );
    const graceTimer = setTimeout(startRegularRefresh, STARTUP_GRACE_MS);
  }

  public refreshNow(): Promise<void> {
    // Share the outstanding load so a slow response cannot overwrite newer data.
    this.inFlight ??= this.loadPrivilegeChecker().finally(() => {
      this.inFlight = null;
    });
    return this.inFlight;
  }

  public get(): PrivilegeChecker {
    return this.privilegeChecker ?? this.defaultChecker;
  }

  private warnIfUnavailable(): void {
    if (this.privilegeChecker) return;
    this.reportedUnavailable = true;
    this.log.warn("No valid cosmetics catalogue; using default appearance");
  }

  private recordFailure(reason: string): void {
    if (reason === this.lastFailureKey) return;
    this.lastFailureKey = reason;
    this.log.warn(`Failed to fetch cosmetics: ${reason}`);
  }

  private async loadPrivilegeChecker(): Promise<void> {
    this.log.info("Loading privilege checker");
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    let failure = "Request failed";
    try {
      const response = await fetch(this.endpoint, {
        signal: controller.signal,
      });
      if (!response.ok) {
        this.recordFailure(`HTTP error! status: ${response.status}`);
        return;
      }

      failure = "Invalid cosmetics JSON";
      const cosmeticsData = await response.json();
      controller.signal.throwIfAborted();
      failure = "Invalid cosmetics data";
      const result = CosmeticsSchema.safeParse(cosmeticsData);
      if (
        !result.success ||
        Object.entries(result.data.patterns).some(
          ([name, pattern]) => name !== pattern.name,
        )
      ) {
        this.recordFailure(failure);
        return;
      }

      this.privilegeChecker = new PrivilegeCheckerImpl(
        result.data,
        base64url.decode,
      );
      if (this.lastFailureKey !== null || this.reportedUnavailable) {
        this.log.info(
          "Privilege checker recovered after cosmetics fetch failure",
        );
        this.lastFailureKey = null;
        this.reportedUnavailable = false;
      }
      this.log.info("Privilege checker loaded successfully");
    } catch {
      this.recordFailure(
        controller.signal.aborted ? "Request timed out" : failure,
      );
    } finally {
      clearTimeout(timeout);
      controller.abort();
    }
  }
}
