/**
 * @jest-environment jsdom
 */
// Joining is free. Creating a lobby requires confirmed citizenship.
// opens the citizenship explainer popup.
jest.mock("../../src/client/Utils", () => ({
  translateText: jest.fn((key: string) => key),
}));
jest.mock("../../src/client/flashist/FlashistFacade", () => ({
  flashistConstants: {
    lockedFeatureIds: { privateLobby: "PrivateLobby" },
  },
  FlashistFacade: {
    instance: {
      logLockedFeatureTapEvent: jest.fn(),
    },
  },
}));

import fs from "fs";
import path from "path";
import {
  publishCitizenshipStatus,
  resetCitizenshipStatusForTests,
} from "../../src/client/CitizenshipStatus";
import "../../src/client/components/baseComponents/Button";
import { OButton } from "../../src/client/components/baseComponents/Button";
import { FlashistFacade } from "../../src/client/flashist/FlashistFacade";
import {
  PRIVATE_LOBBY_ROW_ID,
  PrivateLobbyAccess,
} from "../../src/client/PrivateLobbyAccess";

const logLockedFeatureTap = FlashistFacade.instance
  .logLockedFeatureTapEvent as jest.Mock;

let popupShow: jest.Mock;
let enablePrivateTab: jest.Mock;

function mountPage(): void {
  // The row exactly as both templates ship it: hidden by default. Task 0412: a
  // stub <start-screen-tabs> stands in for the real tab strip.
  document.body.innerHTML = `
    <start-screen-tabs></start-screen-tabs>
    <div id="private-lobby-row" class="container__row" style="display: none;">
      <o-button id="host-lobby-button" translationKey="main.create_lobby"></o-button>
      <o-button id="join-private-lobby-button" translationKey="main.join_lobby"></o-button>
    </div>
    <citizenship-explainer-modal></citizenship-explainer-modal>
  `;
  popupShow = jest.fn();
  Object.assign(document.querySelector("citizenship-explainer-modal")!, {
    show: popupShow,
  });
  enablePrivateTab = jest.fn();
  Object.assign(document.querySelector("start-screen-tabs")!, {
    enablePrivateTab,
  });
}

const row = () => document.getElementById("private-lobby-row")!;
const hostButton = () =>
  document.getElementById("host-lobby-button") as OButton;
const joinButton = () =>
  document.getElementById("join-private-lobby-button") as OButton;

async function flushLit(): Promise<void> {
  await hostButton().updateComplete;
  await joinButton().updateComplete;
}

async function startAccess(): Promise<PrivateLobbyAccess> {
  const access = new PrivateLobbyAccess();
  await access.start();
  await flushLit();
  return access;
}

const originalGameEnv = process.env.GAME_ENV;

afterAll(() => {
  if (originalGameEnv === undefined) {
    delete process.env.GAME_ENV;
  } else {
    process.env.GAME_ENV = originalGameEnv;
  }
});

describe("PrivateLobbyAccess (task 0302)", () => {
  beforeEach(() => {
    // Not a dev build unless a test says so (the dev bypass, review R2).
    delete process.env.GAME_ENV;
    jest.clearAllMocks();
    resetCitizenshipStatusForTests();
    mountPage();
  });

  it("shows the row and enables the tab without waiting for SDK flags", async () => {
    const access = await startAccess();
    expect(row().style.display).toBe("");
    expect(access.isVisible()).toBe(true);
    expect(enablePrivateTab).toHaveBeenCalledTimes(1);
  });

  describe("the Private tab (task 0412)", () => {
    it("a page without <start-screen-tabs> still shows the row and does not throw", async () => {
      const warn = jest.spyOn(console, "warn").mockImplementation(() => {});
      document.querySelector("start-screen-tabs")!.remove();

      const access = await startAccess();

      expect(row().style.display).toBe("");
      expect(access.isVisible()).toBe(true);
      expect(warn).not.toHaveBeenCalled();
    });
  });

  it("renders both buttons with no title attribute anywhere (no browser tooltip, task 0412)", async () => {
    await startAccess();

    for (const button of [hostButton(), joinButton()]) {
      expect(button.hasAttribute("title")).toBe(false);
      expect(button.querySelector("[title]")).toBeNull();
      expect(button.querySelector("button")).not.toBeNull();
    }
  });

  describe("Create is a citizen perk", () => {
    it.each([
      ["unknown (profile still loading)", null],
      ["not_citizen (guest / non-citizen / unreadable)", "not_citizen"],
    ] as const)("is locked for %s", async (_label, status) => {
      if (status !== null) publishCitizenshipStatus(status);

      await startAccess();

      expect(hostButton().locked).toBe(true);
      expect(
        hostButton()
          .querySelector(".c-button")!
          .classList.contains("c-button--locked"),
      ).toBe(true);
      expect(hostButton().textContent).toContain(
        "locked_feature.citizens_only",
      );
    });

    it("a locked tap fires LockedFeature:Tap:PrivateLobby, then opens the explainer, never the host modal", async () => {
      publishCitizenshipStatus("not_citizen");
      const access = await startAccess();
      const openHostModal = jest.fn();

      access.onCreateTap(openHostModal);

      expect(logLockedFeatureTap).toHaveBeenCalledWith("PrivateLobby");
      expect(popupShow).toHaveBeenCalledTimes(1);
      // Task 0301: the explainer, with the locked perk as its source.
      expect(popupShow).toHaveBeenCalledWith({
        source: "LockedFeature",
        featureId: "PrivateLobby",
      });
      // The tap event fires first.
      expect(logLockedFeatureTap.mock.invocationCallOrder[0]).toBeLessThan(
        popupShow.mock.invocationCallOrder[0],
      );
      expect(openHostModal).not.toHaveBeenCalled();
    });

    it("is unlocked for a citizen, and a tap opens the host modal", async () => {
      publishCitizenshipStatus("citizen");
      const access = await startAccess();
      const openHostModal = jest.fn();

      expect(hostButton().locked).toBe(false);
      expect(hostButton().querySelector(".c-button--locked")).toBeNull();

      access.onCreateTap(openHostModal);

      expect(openHostModal).toHaveBeenCalledTimes(1);
      expect(logLockedFeatureTap).not.toHaveBeenCalled();
      expect(popupShow).not.toHaveBeenCalled();
    });

    it("unlocks live when the status turns citizen (e.g. a purchase), no reload", async () => {
      publishCitizenshipStatus("not_citizen");
      await startAccess();
      expect(hostButton().locked).toBe(true);

      publishCitizenshipStatus("citizen");
      await flushLit();

      expect(hostButton().locked).toBe(false);
      expect(hostButton().querySelector(".c-button--locked")).toBeNull();
    });

    it("Join is never locked, whatever the status", async () => {
      publishCitizenshipStatus("not_citizen");
      await startAccess();

      expect(joinButton().locked).toBe(false);
      expect(joinButton().querySelector(".c-button--locked")).toBeNull();
    });
  });

  it("checks citizenship again at the time of the tap", async () => {
    publishCitizenshipStatus("citizen");
    const access = await startAccess();
    publishCitizenshipStatus("not_citizen");
    const openHostModal = jest.fn();

    access.onCreateTap(openHostModal);

    expect(openHostModal).not.toHaveBeenCalled();
  });

  // Review R2 (owner ruling 2026-09-27, "Dev-only bypass").
  describe("dev-only bypass", () => {
    it("a dev build does not lock Create, and a tap opens the host modal", async () => {
      process.env.GAME_ENV = "dev";
      publishCitizenshipStatus("not_citizen");
      const access = await startAccess();
      const openHostModal = jest.fn();

      expect(hostButton().locked).toBe(false);
      access.onCreateTap(openHostModal);

      expect(openHostModal).toHaveBeenCalledTimes(1);
      expect(popupShow).not.toHaveBeenCalled();
    });

    it.each([["prod"], ["staging"], [undefined]])(
      "GAME_ENV=%s still locks Create for a non-citizen",
      async (gameEnv) => {
        if (gameEnv !== undefined) process.env.GAME_ENV = gameEnv;
        publishCitizenshipStatus("not_citizen");
        const access = await startAccess();

        expect(access.isCreateLocked()).toBe(true);
        expect(hostButton().locked).toBe(true);
      },
    );
  });
});

// Review R2: the client bypass keys on the build-time GAME_ENV. Prove the
// production build can only ever carry "prod" — the chain Dockerfile →
// `npm run build-prod` → `webpack --mode production` → GAME_ENV "prod".
describe("the production build never carries GAME_ENV=dev (review R2)", () => {
  const repoFile = (name: string) =>
    fs.readFileSync(path.join(__dirname, "../..", name), "utf-8");

  it("webpack defines GAME_ENV as prod in production mode", () => {
    const webpackConfig = repoFile("webpack.config.js");
    expect(webpackConfig).toContain(
      'const isProduction = argv.mode === "production";',
    );
    expect(webpackConfig).toContain(
      '"process.env.GAME_ENV": JSON.stringify(isProduction ? "prod" : "dev")',
    );
  });

  it("the image builds with build-prod, which is production mode", () => {
    const packageJson = JSON.parse(repoFile("package.json"));
    expect(packageJson.scripts["build-prod"]).toContain("--mode production");
    expect(repoFile("Dockerfile")).toContain("RUN npm run build-prod");
  });
});

// Review R5: the fixture above is hand-written. Check the REAL templates, so the
// "switch off → exactly today's state" promise does not rest on the eye.
describe.each(["index.html", "yandex-games_iframe.html"])(
  "the real %s template (review R5)",
  (template) => {
    const page = new DOMParser().parseFromString(
      fs.readFileSync(
        path.join(__dirname, "../../src/client", template),
        "utf-8",
      ),
      "text/html",
    );

    it("ships the private-lobby row hidden by default, holding Create and Join", () => {
      const row = page.getElementById(PRIVATE_LOBBY_ROW_ID);
      expect(row).not.toBeNull();
      expect((row as HTMLElement).style.display).toBe("none");
      expect(row!.querySelector("#host-lobby-button")).not.toBeNull();
      expect(row!.querySelector("#join-private-lobby-button")).not.toBeNull();
    });

    // Task 0412: the row moved into the third tab, restyled as menu rows.
    it("puts the row inside #private-tab-content, not the Multiplayer tab", () => {
      const row = page.getElementById(PRIVATE_LOBBY_ROW_ID)!;
      expect(row.closest("#private-tab-content")).not.toBeNull();
      expect(row.closest("#multiplayer-tab-content")).toBeNull();
    });

    it("ships #private-tab-content hidden by default", () => {
      const content = page.getElementById("private-tab-content");
      expect(content).not.toBeNull();
      expect(content!.classList.contains("hidden")).toBe(true);
    });

    it.each(["host-lobby-button", "join-private-lobby-button"])(
      "#%s is a menu row (menurow, chevron, icon, subtitle) with no title tooltip",
      (id) => {
        const button = page.getElementById(id)!;
        expect(button.hasAttribute("menurow")).toBe(true);
        expect(button.hasAttribute("chevron")).toBe(true);
        expect(button.getAttribute("icon") ?? "").not.toBe("");
        expect(button.getAttribute("subtitleTranslationKey") ?? "").not.toBe(
          "",
        );
        expect(button.hasAttribute("secondary")).toBe(false);
        expect(button.getAttribute("title") ?? "").toBe("");
      },
    );

    it("has exactly one Create button, and it is inside the row", () => {
      const buttons = page.querySelectorAll("#host-lobby-button");
      expect(buttons).toHaveLength(1);
      expect(buttons[0].closest(`#${PRIVATE_LOBBY_ROW_ID}`)).not.toBeNull();
    });

    // Task 0301: the explainer replaced 0302's interim notice.
    it("mounts <citizenship-explainer-modal>, and no interim notice", () => {
      expect(page.querySelectorAll("citizenship-explainer-modal")).toHaveLength(
        1,
      );
      expect(page.querySelectorAll("citizens-only-modal")).toHaveLength(0);
    });
  },
);
