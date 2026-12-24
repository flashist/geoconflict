import {
  getCitizenshipStatus,
  subscribeCitizenshipStatus,
} from "./CitizenshipStatus";
import { flashistConstants } from "./flashist/FlashistFacade";
import { onLockedFeatureTap } from "./LockedFeature";
import type { StartScreenTabs } from "./StartScreenTabs";

export const PRIVATE_LOBBY_ROW_ID = "private-lobby-row";
export const HOST_LOBBY_BUTTON_ID = "host-lobby-button";

// Joining is open to everyone. The server checks the connected creator again
// at match start because the creator may have disconnected.
export class PrivateLobbyAccess {
  private isRowVisible = false;

  public isCreateLocked(): boolean {
    // Dev build only (review R2, owner ruling 2026-09-27, "Dev-only bypass"): the
    // standalone dev page has no Yandex identity, so nobody could host locally.
    // The same build-time value `checkExperimentFlag` uses; the production build
    // (`--mode production`) sets it to "prod". The server skips its citizen
    // check in the dev config only (`isPrivateLobbyCitizenGateBypassed`).
    if (process.env.GAME_ENV === "dev") {
      return false;
    }
    return getCitizenshipStatus() !== "citizen";
  }

  public isVisible(): boolean {
    return this.isRowVisible;
  }

  /** Resolves once the row's visibility has been decided. Never rejects. */
  public async start(): Promise<void> {
    try {
      const row = document.getElementById(PRIVATE_LOBBY_ROW_ID);
      if (row === null) {
        return;
      }
      this.applyLock();
      subscribeCitizenshipStatus(() => this.applyLock());
      row.style.display = "";
      this.isRowVisible = true;
      // Reveal the tab together with its controls.
      const tabs = document.querySelector(
        "start-screen-tabs",
      ) as StartScreenTabs | null;
      tabs?.enablePrivateTab?.();
    } catch (error) {
      // Fail closed: the row stays hidden.
      console.warn("Private lobby row could not be shown:", error);
    }
  }

  /**
   * The Create Lobby click. Locked → the citizenship explainer, and the host modal
   * never opens. Unlocked → `openHostModal`, exactly as before this task.
   */
  public onCreateTap(openHostModal: () => void): void {
    if (this.isCreateLocked()) {
      onLockedFeatureTap(flashistConstants.lockedFeatureIds.privateLobby);
      return;
    }
    openHostModal();
  }

  private applyLock(): void {
    const button = document.getElementById(HOST_LOBBY_BUTTON_ID) as
      | (HTMLElement & { locked?: boolean; requestUpdate?: () => void })
      | null;
    if (button === null) {
      return;
    }
    button.locked = this.isCreateLocked();
    button.requestUpdate?.();
  }
}
