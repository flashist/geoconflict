/**
 * @jest-environment jsdom
 */

jest.mock("jose", () => ({
  base64url: {
    decode: (value: string) => Buffer.from(value, "base64url"),
  },
}));

jest.mock("../../src/client/Utils", () => ({
  translateText: (key: string) => key,
}));

import { TerritoryLayer } from "../../src/client/graphics/layers/TerritoryLayer";
import type { TransformHandler } from "../../src/client/graphics/TransformHandler";
import { EventBus } from "../../src/core/EventBus";
import { UserSettings } from "../../src/core/game/UserSettings";
import { PastelTheme } from "../../src/core/configuration/PastelTheme";
import { ColoredTeams, PlayerType, Team } from "../../src/core/game/Game";
import type { PlayerUpdate } from "../../src/core/game/GameUpdates";
import { GameView, PlayerView } from "../../src/core/game/GameView";
import type { PlayerCosmetics } from "../../src/core/Schemas";

function player(
  viewer: string,
  cosmetics: PlayerCosmetics,
  team?: Team,
  playerId = "player-1",
): PlayerView {
  const theme = new PastelTheme();
  const game = {
    myClientID: () => viewer,
    config: () => ({ theme: () => theme }),
    x: (tile: number) => tile % 32,
    y: (tile: number) => Math.floor(tile / 32),
  } as unknown as GameView;
  const data = {
    clientID: "owner",
    id: playerId,
    name: "Player",
    playerType: PlayerType.Human,
    team,
  } as PlayerUpdate;
  return new PlayerView(game, data, { x: 0, y: 0, size: 1 }, cosmetics);
}

describe("territory pattern rendering", () => {
  test.each([
    ["stripes_v", "ABMIVVU"],
    ["stripes_h", "ABMIDw8"],
    ["checkerboard", "ABMIpaU"],
  ])(
    "%s uses the same existing colors on both views and leaves cosmetics intact",
    (name, patternData) => {
      for (const team of [undefined, ColoredTeams.Blue]) {
        const cosmetics = Object.freeze({
          pattern: Object.freeze({ name, patternData }),
        });
        const self = player("owner", cosmetics, team);
        const peer = player("other", cosmetics, team);
        const solid = player("other", {}, team);
        const fills = new Set<string>();
        for (let tile = 0; tile < 32 * 32; tile++) {
          const color = self.territoryColor(tile).toHex();
          fills.add(color);
          expect(peer.territoryColor(tile).toHex()).toBe(color);
        }
        expect(fills).toEqual(
          new Set([
            solid.territoryColor().toHex(),
            solid.borderColor().toHex(),
          ]),
        );
        expect(cosmetics.pattern).toEqual({ name, patternData });
      }
    },
  );

  test("default territory is a solid color at every coordinate", () => {
    const view = player("owner", {});
    expect(view.territoryColor(0)).toEqual(view.territoryColor(127));
    expect(view.territoryColor(0)).toEqual(view.territoryColor());
  });
});

test("territory repaint uses the new owner and the current pattern visibility setting", () => {
  const patterned = player("other", {
    pattern: { name: "stripes_v", patternData: "ABMIVVU" },
  });
  const solid = player("other", {}, undefined, "player-2");
  let owner = patterned;
  let border = false;
  let hasOwner = true;
  const game = {
    config: () => ({
      theme: () => new PastelTheme(),
      defensePostRange: () => 0,
    }),
    hasOwner: () => hasOwner,
    hasFallout: () => false,
    owner: () => owner,
    isBorder: () => border,
    myPlayer: () => null,
    focusedPlayer: () => null,
    hasUnitNearby: () => false,
  } as unknown as GameView;
  const settings = new UserSettings();
  const tile = Array.from({ length: 32 }, (_, x) => x).find(
    (x) =>
      patterned.territoryColor(x).toHex() !==
      patterned.territoryColor().toHex(),
  )!;
  try {
    const makeLayer = () => {
      const layer = new TerritoryLayer(
        game,
        new EventBus(),
        {} as TransformHandler,
        settings,
      );
      const state = layer as unknown as {
        imageData: { data: Uint8ClampedArray };
        alternativeImageData: { data: Uint8ClampedArray };
      };
      state.imageData = { data: new Uint8ClampedArray(32 * 4) };
      state.alternativeImageData = { data: new Uint8ClampedArray(32 * 4) };
      return { layer, pixels: state.imageData.data };
    };
    const pixel = (pixels: Uint8ClampedArray) => [
      ...pixels.slice(tile * 4, tile * 4 + 4),
    ];
    const rgba = (
      color: ReturnType<PlayerView["territoryColor"]>,
      alpha: number,
    ) => [color.rgba.r, color.rgba.g, color.rgba.b, alpha];

    const { layer, pixels } = makeLayer();
    layer.paintTerritory(tile);
    expect(pixel(pixels)).toEqual(rgba(patterned.territoryColor(tile), 150));
    border = true;
    layer.paintTerritory(tile);
    expect(pixel(pixels)).toEqual(rgba(patterned.borderColor(tile), 255));
    border = false;
    owner = solid;
    layer.paintTerritory(tile);
    expect(pixel(pixels)).toEqual(rgba(solid.territoryColor(tile), 150));
    hasOwner = false;
    layer.paintTerritory(tile);
    expect(pixel(pixels)[3]).toBe(0);

    hasOwner = true;
    owner = patterned;
    settings.set("settings.territoryPatterns", false);
    const hidden = makeLayer();
    hidden.layer.paintTerritory(tile);
    expect(pixel(hidden.pixels)).toEqual(rgba(patterned.territoryColor(), 150));
  } finally {
    localStorage.removeItem("settings.territoryPatterns");
  }
});
