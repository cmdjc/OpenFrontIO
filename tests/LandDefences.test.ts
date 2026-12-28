import {
  BuildableAttacks,
  PlayerInfo,
  PlayerType,
  Structures,
  UnitType,
} from "@openfront/engine-api/game/GameTypes";
import {
  intToUnitType,
  unitTypeToInt,
} from "@openfront/engine-lib/game/PackedUnitUpdates";
import { applyEditorCommand } from "@openfront/engine/editor/EditorCommands";
import { ConstructionExecution } from "@openfront/engine/execution/ConstructionExecution";
import { PlayerExecution } from "@openfront/engine/execution/PlayerExecution";
import { UpgradeStructureExecution } from "@openfront/engine/execution/UpgradeStructureExecution";
import { Game, Player, Unit } from "@openfront/engine/game/Game";
import { setup } from "./util/Setup";
import { roundTrip } from "./util/Snapshot";
import { executeTicks } from "./util/utils";

const buildings = [UnitType.LandArtillery, UnitType.CoastalBattery] as const;
const newTypes = [...buildings, UnitType.ArtilleryStrike] as const;
const prices = {
  [UnitType.LandArtillery]: 1_500_000n,
  [UnitType.CoastalBattery]: 300_000n,
};
const buildTicks = {
  [UnitType.LandArtillery]: 100,
  [UnitType.CoastalBattery]: 50,
};
const statKeys = {
  [UnitType.LandArtillery]: "lart",
  [UnitType.CoastalBattery]: "cbat",
} as const;

let game: Game;
let player1: Player;
let player2: Player;

async function init(
  map = "half_land_half_ocean",
  config: Parameters<typeof setup>[1] = {},
) {
  game = await setup(
    map,
    { infiniteGold: true, instantBuild: true, ...config },
    [
      new PlayerInfo("one", PlayerType.Human, "client_1", "p1"),
      new PlayerInfo("two", PlayerType.Human, "client_2", "p2"),
    ],
  );
  player1 = game.player("p1");
  player2 = game.player("p2");
}

// Land is x < 8 on the half map, so (7, 10) is on the coast.
function build(type: UnitType, x = 7, y = 10): Unit {
  const tile = game.ref(x, y);
  player1.conquer(tile);
  return player1.buildUnit(type, tile, {});
}

describe("Land defences", () => {
  beforeEach(async () => {
    await init();
  });

  test("the buildings are structures and the strike is an attack", () => {
    for (const type of buildings) {
      expect(Structures.has(type)).toBe(true);
    }
    expect(BuildableAttacks.has(UnitType.ArtilleryStrike)).toBe(true);
    expect(Structures.has(UnitType.ArtilleryStrike)).toBe(false);
  });

  test.each(newTypes)("%s survives packing", (type) => {
    expect(intToUnitType(unitTypeToInt(type))).toBe(type);
  });

  test.each(buildings)("%s has its own stats", (type) => {
    build(type).delete(true, player2);

    const units = (p: Player) => game.stats().getPlayerStats(p)?.units;
    expect(units(player1)?.[statKeys[type]]).toEqual([1n, 0n, 0n, 1n]);
    expect(units(player2)?.[statKeys[type]]).toEqual([0n, 1n]);
  });

  test.each(buildings)("%s is upgraded to level 5 and no further", (type) => {
    const building = build(type);
    player1.addGold(100_000_000n);

    for (let level = 2; level <= 5; level++) {
      expect(player1.canUpgradeUnit(building)).toBe(true);
      player1.upgradeUnit(building);
    }

    expect(building.level()).toBe(5);
    expect(player1.canUpgradeUnit(building)).toBe(false);
    const [buildable] = player1.buildableUnits(building.tile(), [type]);
    expect(buildable.canUpgrade).toBe(false);
    expect(buildable.canBuild).toBe(false);
  });

  test.each(buildings)("%s can be disabled", async (type) => {
    await init("half_land_half_ocean", { disabledUnits: [type] });
    const tile = game.ref(7, 10);
    player1.conquer(tile);

    expect(player1.canBuild(type, tile)).toBe(false);
    expect(player1.canBuild(UnitType.City, tile)).toBe(tile);
  });

  test.each(buildings)("%s is captured with its land", (type) => {
    const building = build(type);
    building.increaseLevel();
    // Keeps player1 alive once the building's tile is gone.
    player1.conquer(game.ref(0, 0));
    player2.conquer(building.tile());
    game.addExecution(new PlayerExecution(player1));

    executeTicks(game, 3);

    expect(building.isActive()).toBe(true);
    expect(building.owner()).toBe(player2);
    expect(building.level()).toBe(2);
  });

  test("an Artillery Strike needs a Land Artillery", () => {
    build(UnitType.CoastalBattery);
    expect(player1.canBuild(UnitType.ArtilleryStrike, game.ref(2, 2))).toBe(
      false,
    );
  });
});

describe("Land defence prices and building", () => {
  beforeEach(async () => {
    await init("half_land_half_ocean", {
      infiniteGold: false,
      instantBuild: false,
    });
    player1.addGold(10_000_000n);
  });

  test.each(buildings)("%s costs the same every time", (type) => {
    const building = build(type);
    expect(game.unitInfo(type).cost(game, player1)).toBe(prices[type]);
    const gold = player1.gold();

    player1.upgradeUnit(building);

    expect(player1.gold()).toBe(gold - prices[type]);
  });

  test("an Artillery Strike costs 300k", () => {
    expect(game.unitInfo(UnitType.ArtilleryStrike).cost(game, player1)).toBe(
      300_000n,
    );
  });

  test.each(buildings)("%s takes its build time", async (type) => {
    const tile = game.ref(7, 10);
    player1.conquer(tile);
    game.addExecution(new ConstructionExecution(player1, type, tile));
    executeTicks(game, 3);
    const [building] = player1.units(type);
    expect(building.isUnderConstruction()).toBe(true);
    expect(game.unitInfo(type).constructionDuration).toBe(buildTicks[type]);

    const { restored } = await roundTrip(game, "half_land_half_ocean");
    executeTicks(restored, buildTicks[type] + 2);
    executeTicks(game, buildTicks[type] + 2);

    expect(building.isUnderConstruction()).toBe(false);
    expect(restored.units(type)[0].isUnderConstruction()).toBe(false);
  });

  test("an upgrade of many levels stops at 5", () => {
    player1.addGold(100_000_000n);
    const building = build(UnitType.CoastalBattery);

    game.addExecution(
      new UpgradeStructureExecution(player1, building.id(), 10, true),
    );
    executeTicks(game, 2);

    expect(building.level()).toBe(5);
  });
});

describe("Land defence bulk upgrades", () => {
  beforeEach(async () => {
    await init("half_land_half_ocean", { infiniteGold: false });
    player1.addGold(100_000_000n);
  });

  test.each(buildings)("%s is priced no further than level 5", (type) => {
    const building = build(type);
    const offered = () =>
      player1.buildableUnits(building.tile(), [type])[0].upgradeCosts;

    expect(offered()).toHaveLength(4);
    building.increaseLevel();
    building.increaseLevel();
    expect(offered()).toEqual([prices[type], prices[type] * 2n]);
  });
});

describe("Land defences in the scenario editor", () => {
  beforeEach(async () => {
    await init();
  });

  test("a battery goes with the water painted over", () => {
    const battery = build(UnitType.CoastalBattery);
    const city = build(UnitType.City, 6, 3);
    // Every water tile becomes land.
    const water: number[] = [];
    game.map().forEachTile((t) => {
      if (game.isWater(t)) water.push(t);
    });

    applyEditorCommand(game, {
      type: "set_terrain",
      tiles: water,
      terrain: water.map(() => 0x85),
    });

    expect(battery.isActive()).toBe(false);
    expect(city.isActive()).toBe(true);
  });
});

describe("Coastal Battery placement", () => {
  // Needs a map with land further than 20 tiles from water.
  beforeAll(async () => {
    await init("world");
  });

  /** Squared distance to the nearest water, or Infinity past 40 tiles. */
  function waterDistSquared(tile: number): number {
    let best = Infinity;
    for (let dy = -40; dy <= 40; dy++) {
      for (let dx = -40; dx <= 40; dx++) {
        const x = game.x(tile) + dx;
        const y = game.y(tile) + dy;
        if (game.isValidCoord(x, y) && game.isWater(game.ref(x, y))) {
          best = Math.min(best, dx * dx + dy * dy);
        }
      }
    }
    return best;
  }

  /** A land tile whose nearest water is at a squared distance in (min, max]. */
  function landTile(min: number, max: number): number {
    for (let y = 100; y < 600; y += 3) {
      for (let x = 100; x < 1900; x += 3) {
        const tile = game.ref(x, y);
        if (!game.isLand(tile) || game.isImpassable(tile)) continue;
        // Cheap rejection before the exact distance.
        if (min >= 100 && game.isWater(game.ref(x + 8, y))) continue;
        const d = waterDistSquared(tile);
        if (d > min && d <= max) return tile;
      }
    }
    throw new Error("no such tile");
  }

  function disc(center: number, radius: number, owner: Player) {
    for (let dy = -radius; dy <= radius; dy++) {
      for (let dx = -radius; dx <= radius; dx++) {
        if (dx * dx + dy * dy > radius * radius) continue;
        const tile = game.ref(game.x(center) + dx, game.y(center) + dy);
        if (game.isLand(tile) && !game.isImpassable(tile)) owner.conquer(tile);
      }
    }
  }

  // Each case owns a single tile, so it is the only candidate.
  test("accepted with water 20 tiles away", () => {
    const tile = landTile(19 * 19, 20 * 20);
    player1.conquer(tile);
    expect(player1.canBuild(UnitType.CoastalBattery, tile)).toBe(tile);
    player1.relinquish(tile);
  });

  test("refused with water just over 20 tiles away", () => {
    const tile = landTile(20 * 20, 21 * 21);
    player1.conquer(tile);
    expect(player1.canBuild(UnitType.CoastalBattery, tile)).toBe(false);
    expect(player1.canBuild(UnitType.LandArtillery, tile)).toBe(tile);
    player1.relinquish(tile);
  });

  test("refused inland", () => {
    // Over 15 (placement radius) + 20 tiles, so no owned tile qualifies.
    const tile = landTile(36 * 36, Infinity);
    disc(tile, 15, player1);
    expect(player1.canBuild(UnitType.CoastalBattery, tile)).toBe(false);
  });

  test("placed on the nearest owned tile that is close enough", () => {
    const tile = landTile(24 * 24, 25 * 25);
    disc(tile, 15, player2);

    const spawn = player2.canBuild(UnitType.CoastalBattery, tile);

    expect(spawn).not.toBe(false);
    expect(game.owner(spawn as number)).toBe(player2);
    expect(waterDistSquared(spawn as number)).toBeLessThanOrEqual(20 * 20);
  });

  test("refused on land that is not the player's", () => {
    const tile = landTile(0, 100);
    expect(player1.canBuild(UnitType.CoastalBattery, tile)).toBe(false);
  });
});

describe("Land defences in the scenario editor", () => {
  function place(
    type: (typeof Structures.types)[number],
    x: number,
    y: number,
    level = 1,
  ) {
    const tile = game.ref(x, y);
    applyEditorCommand(game, {
      type: "add_nation",
      id: "FRANCE01",
      name: "France",
      flag: null,
    });
    applyEditorCommand(game, {
      type: "set_owner",
      tiles: [tile],
      owner: "FRANCE01",
    });
    return () =>
      applyEditorCommand(game, {
        type: "place_structure",
        unit: type,
        tile,
        nation: "FRANCE01",
        level,
      });
  }

  test("a Coastal Battery inland is refused", async () => {
    await init("plains");

    expect(place(UnitType.CoastalBattery, 50, 50)).toThrow(/water/);
    expect(game.units(UnitType.CoastalBattery)).toHaveLength(0);
  });

  test.each(buildings)("%s is not placed above level 5", async (type) => {
    await init();

    expect(place(type, 7, 10, 6)).toThrow(/level/);
    expect(game.units(type)).toHaveLength(0);
  });
});
