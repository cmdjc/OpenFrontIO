import { UnitType } from "@openfront/engine-api/game/GameTypes";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MapPlaylist } from "../../src/server/MapPlaylist";

vi.mock("../../src/server/MapLandTiles", () => ({
  getMapLandTiles: async () => 1_000_000,
}));

afterEach(() => vi.restoreAllMocks());

describe("MapPlaylist nukes disabled", () => {
  it("takes Land Artillery and its strike with the nukes", async () => {
    // Modifiers are rolled, so roll specials until one has no nukes.
    const playlist = new MapPlaylist();
    for (let i = 0; i < 2000; i++) {
      const config = await playlist.gameConfig("special");
      if (!config.publicGameModifiers?.isNukesDisabled) continue;
      expect(config.disabledUnits).toEqual(
        expect.arrayContaining([
          UnitType.AtomBomb,
          UnitType.LandArtillery,
          UnitType.ArtilleryStrike,
        ]),
      );
      expect(config.disabledUnits).not.toContain(UnitType.CoastalBattery);
      return;
    }
    throw new Error("never rolled nukes disabled");
  });
});
