/**
 * @jest-environment jsdom
 */
jest.mock("../../src/client/Utils", () => ({
  isInIframe: jest.fn(),
}));

import { GutterAds } from "../../src/client/GutterAds";
import { isInIframe } from "../../src/client/Utils";

describe("GutterAds", () => {
  let ads: GutterAds;
  const registerZone = jest.fn();
  const destroyZone = jest.fn();

  beforeEach(() => {
    jest.mocked(isInIframe).mockReturnValue(false);
    window.innerWidth = 1600;
    window.enableAds = false;
    window.fusetag = {
      registerZone,
      destroyZone,
      pageInit: jest.fn(),
      destroySticky: jest.fn(),
      que: [],
    };
    ads = new GutterAds();
    document.body.append(ads);
  });

  afterEach(() => {
    ads.remove();
    jest.clearAllMocks();
  });

  async function respond(detail: false | { player: { flares: string[] } }) {
    document.dispatchEvent(new CustomEvent("userMeResponse", { detail }));
    await ads.updateComplete;
    window.fusetag.que.forEach((callback) => callback());
  }

  it.each([
    ["guest", false],
    ["no flares", { player: { flares: [] } }],
    ["legacy pattern flare", { player: { flares: ["pattern:diagonal"] } }],
    ["free pattern flare", { player: { flares: ["pattern:stripes_v"] } }],
  ] as const)("shows gutter ads for %s on desktop", async (_name, detail) => {
    await respond(
      detail === false
        ? false
        : { player: { flares: [...detail.player.flares] } },
    );
    expect(window.enableAds).toBe(true);
    expect(registerZone.mock.calls).toEqual([
      ["gutter-ad-container-left"],
      ["gutter-ad-container-right"],
    ]);
  });

  it.each(["iframe", "small screen"])(
    "skips gutter ads on %s",
    async (surface) => {
      jest.mocked(isInIframe).mockReturnValue(surface === "iframe");
      if (surface === "small screen") window.innerWidth = 360;
      await respond({ player: { flares: ["pattern:stripes_v"] } });
      expect(ads.querySelector("[data-fuse]")).toBeNull();
      expect(registerZone).not.toHaveBeenCalled();
    },
  );
});
