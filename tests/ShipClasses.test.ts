import {
  Difficulty,
  MessageType,
  PlayerInfo,
  PlayerType,
  UnitType,
  Warships,
  WarshipType,
} from "@openfront/engine-api/game/GameTypes";
import {
  intToUnitType,
  unitTypeToInt,
} from "@openfront/engine-lib/game/PackedUnitUpdates";
import { PseudoRandom } from "@openfront/engine-lib/PseudoRandom";
import { ConstructionExecution } from "@openfront/engine/execution/ConstructionExecution";
import { MoveWarshipExecution } from "@openfront/engine/execution/MoveWarshipExecution";
import { NationWarshipBehavior } from "@openfront/engine/execution/nation/NationWarshipBehavior";
import { WarshipExecution } from "@openfront/engine/execution/WarshipExecution";
import { Game, Player, Unit } from "@openfront/engine/game/Game";
import { setup } from "./util/Setup";
import { roundTrip } from "./util/Snapshot";
import { executeTicks } from "./util/utils";

const coastX = 7;
const newTypes = [
  UnitType.Destroyer,
  UnitType.Battleship,
  UnitType.Artillery,
] as const;
const allTypes = [UnitType.Warship, ...newTypes] as const;
const maxHealths = {
  [UnitType.Warship]: 1000,
  [UnitType.Destroyer]: 600,
  [UnitType.Battleship]: 2500,
  [UnitType.Artillery]: 600,
};
const statKeys = {
  [UnitType.Destroyer]: "dstr",
  [UnitType.Battleship]: "bshp",
  [UnitType.Artillery]: "arty",
} as const;
const nameKeys = {
  [UnitType.Destroyer]: "unit_type.destroyer",
  [UnitType.Battleship]: "unit_type.battleship",
  [UnitType.Artillery]: "unit_type.artillery",
};

let game: Game;
let player1: Player;
let player2: Player;

async function init(config: Parameters<typeof setup>[1] = {}) {
  game = await setup(
    "half_land_half_ocean",
    { infiniteGold: true, instantBuild: true, ...config },
    [
      new PlayerInfo("boat dude", PlayerType.Human, "client_1", "player_1_id"),
      new PlayerInfo("boat dude", PlayerType.Human, "client_2", "player_2_id"),
    ],
  );
  player1 = game.player("player_1_id");
  player2 = game.player("player_2_id");
  // Advance past the manualMoveRetreatDisabledDuration window.
  executeTicks(game, 50);
}

function buildShip(
  type: WarshipType,
  owner: Player = player1,
  x: number = coastX + 1,
  y: number = 10,
): Unit {
  const tile = game.ref(x, y);
  const ship = owner.buildUnit(type, tile, { patrolTile: tile });
  game.addExecution(new WarshipExecution(ship));
  return ship;
}

function buildPort(owner: Player = player1): Unit {
  const tile = game.ref(coastX, 10);
  owner.conquer(tile);
  return owner.buildUnit(UnitType.Port, tile, {});
}

describe("Ship classes", () => {
  beforeEach(async () => {
    await init();
  });
  afterEach(() => {
    vi.restoreAllMocks();
  });

  test("the Warships group holds the four classes", () => {
    expect(Warships.types).toEqual(allTypes);
  });

  test.each(newTypes)("%s is built from a port", (type) => {
    buildPort();
    game.addExecution(
      new ConstructionExecution(player1, type, game.ref(coastX + 1, 10)),
    );
    executeTicks(game, 3);

    expect(player1.units(type)).toHaveLength(1);
    expect(player1.units(UnitType.Warship)).toHaveLength(0);
    expect(player1.units(type)[0].maxHealth()).toBe(maxHealths[type]);
    expect(player1.units(type)[0].warshipState().state).toBe("patrolling");
  });

  test.each(newTypes)("%s survives packing", (type) => {
    expect(intToUnitType(unitTypeToInt(type))).toBe(type);
  });

  test.each(newTypes)("%s keeps its class through a snapshot", async (type) => {
    buildPort();
    // Not yet initialised: the snapshot holds only the build parameters.
    game.addExecution(
      new WarshipExecution({
        owner: player1,
        patrolTile: game.ref(coastX + 1, 10),
        shipType: type,
      }),
    );

    const { restored } = await roundTrip(game, "half_land_half_ocean");
    executeTicks(restored, 2);

    expect(restored.units(type)).toHaveLength(1);
    expect(restored.units(UnitType.Warship)).toHaveLength(0);
  });

  test.each(newTypes)("%s can be disabled", async (type) => {
    await init({ disabledUnits: [type] });
    buildPort();
    expect(player1.canBuild(type, game.ref(coastX + 1, 10))).toBe(false);
    expect(
      player1.canBuild(UnitType.Warship, game.ref(coastX + 1, 10)),
    ).not.toBe(false);
  });

  test("a mixed selection moves every class", () => {
    const ships = allTypes.map((type, i) =>
      buildShip(type, player1, coastX + 1 + i),
    );
    const target = game.ref(coastX + 5, 5);

    game.addExecution(
      new MoveWarshipExecution(
        player1,
        ships.map((s) => s.id()),
        target,
      ),
    );
    executeTicks(game, 1);

    expect(ships.map((s) => s.warshipState().patrolTile)).toEqual(
      ships.map(() => target),
    );
  });

  test.each(allTypes)("a damaged %s retreats and docks", (type) => {
    buildPort();
    const ship = buildShip(type, player1, coastX + 4);
    executeTicks(game, 1);
    ship.modifyHealth(Math.floor(ship.maxHealth() * 0.05) - ship.health());

    executeTicks(game, 15);

    expect(ship.warshipState().state).toBe("docked");
  });

  test("a level-1 port docks only one of two mixed ships", () => {
    buildPort();
    const ships = [
      buildShip(UnitType.Destroyer),
      buildShip(UnitType.Battleship),
    ];
    executeTicks(game, 1);
    for (const ship of ships) {
      ship.modifyHealth(Math.floor(ship.maxHealth() * 0.05) - ship.health());
    }

    executeTicks(game, 5);

    expect(
      ships.filter((s) => s.warshipState().state === "docked"),
    ).toHaveLength(1);
  });

  test.each(newTypes)("a Warship's shells damage a %s", (type) => {
    buildShip(UnitType.Warship, player1, coastX + 1);
    const target = buildShip(type, player2, coastX + 6);

    executeTicks(game, 10);

    expect(target.health()).toBeLessThan(maxHealths[type]);
  });

  test.each(newTypes)("sinking a %s gives a Warship veterancy", (type) => {
    const warship = buildShip(UnitType.Warship, player1, coastX + 1);
    const target = buildShip(type, player2, coastX + 6);
    target.modifyHealth(1 - target.health());

    executeTicks(game, 10);

    expect(target.isActive()).toBe(false);
    expect(warship.veterancy()).toBe(1);
  });

  test.each(newTypes)("losing a %s names its class", (type) => {
    const ship = buildShip(type);
    const message = vi.spyOn(game, "displayMessage");

    ship.delete(true, player2);

    expect(message).toHaveBeenCalledWith(
      "events_display.unit_destroyed",
      MessageType.UNIT_DESTROYED,
      player1.id(),
      undefined,
      { unit: nameKeys[type] },
      ship.id(),
    );
  });

  test.each(newTypes)("%s has its own stats", (type) => {
    buildShip(type).delete(true, player2);

    const units = (p: Player) => game.stats().getPlayerStats(p)?.units;
    expect(units(player1)?.[statKeys[type]]).toEqual([1n, 0n, 0n, 1n]);
    expect(units(player2)?.[statKeys[type]]).toEqual([0n, 1n]);
  });

  test("conquering a disconnected teammate takes every class", () => {
    const ships = newTypes.map((type, i) =>
      buildShip(type, player2, coastX + 1 + i),
    );
    player2.markDisconnected(true);
    vi.spyOn(player1, "isOnSameTeam").mockReturnValue(true);

    game.conquerPlayer(player1, player2);

    expect(ships.map((s) => s.owner())).toEqual(ships.map(() => player1));
  });
});

describe("Ship class prices", () => {
  beforeEach(async () => {
    await init({ infiniteGold: false });
  });

  test.each([
    [UnitType.Destroyer, [150_000n, 300_000n, 450_000n, 600_000n, 600_000n]],
    [
      UnitType.Battleship,
      [500_000n, 1_000_000n, 1_500_000n, 2_000_000n, 2_000_000n],
    ],
    [
      UnitType.Artillery,
      [500_000n, 1_000_000n, 1_500_000n, 2_000_000n, 2_000_000n],
    ],
  ] as const)("%s is priced per ship of its class", (type, prices) => {
    buildShip(UnitType.Warship);
    for (const price of prices) {
      expect(game.unitInfo(type).cost(game, player1)).toBe(price);
      buildShip(type);
    }
  });
});

describe("Nations facing other ship classes", () => {
  let nation: Player;

  beforeEach(async () => {
    await init({ difficulty: Difficulty.Impossible });
    game.addPlayer(
      new PlayerInfo("nation", PlayerType.Nation, null, "nation_id"),
    );
    nation = game.player("nation_id");
    nation.addGold(100_000_000n);
    buildPort(nation);
  });

  function behavior() {
    return new NationWarshipBehavior(new PseudoRandom(1), game, nation, {
      maybeSendEmoji: vi.fn(),
      sendEmoji: vi.fn(),
    } as any);
  }

  test.each([UnitType.Destroyer, UnitType.Battleship] as const)(
    "a %s counts when clearing a sea lane",
    (type) => {
      const blocker = buildShip(type, player2, coastX + 6);

      behavior().clearSeaLane(blocker);
      executeTicks(game, 3);

      // One more than the hostile fleet.
      expect(nation.units(UnitType.Warship)).toHaveLength(2);
    },
  );

  test("a nearby hostile Artillery does not increase the squad", () => {
    const blocker = buildShip(UnitType.Destroyer, player2, coastX + 6);
    buildShip(UnitType.Artillery, player2, coastX + 5);

    behavior().clearSeaLane(blocker);
    executeTicks(game, 3);

    // One more than the Destroyer alone.
    expect(nation.units(UnitType.Warship)).toHaveLength(2);
  });

  test("a fleet of mixed classes is countered with a Warship", () => {
    // Only players with land count as enemies.
    player2.conquer(game.ref(coastX, 3));
    for (let i = 0; i < 11; i++) {
      buildShip(newTypes[i % 3], player2, coastX + 1 + (i % 8), 3 + i);
    }

    behavior().counterWarshipInfestation();
    executeTicks(game, 3);

    expect(nation.units(UnitType.Warship)).toHaveLength(1);
  });
});
