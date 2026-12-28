import {
  Difficulty,
  PlayerInfo,
  PlayerType,
  UnitType,
  WarshipType,
} from "@openfront/engine-api/game/GameTypes";
import { PseudoRandom } from "@openfront/engine-lib/PseudoRandom";
import { ConstructionExecution } from "@openfront/engine/execution/ConstructionExecution";
import { MoveWarshipExecution } from "@openfront/engine/execution/MoveWarshipExecution";
import { NationAllianceBehavior } from "@openfront/engine/execution/nation/NationAllianceBehavior";
import { NationAttackBehavior } from "@openfront/engine/execution/nation/NationAttackBehavior";
import { NationEmojiBehavior } from "@openfront/engine/execution/nation/NationEmojiBehavior";
import { NationWarshipBehavior } from "@openfront/engine/execution/nation/NationWarshipBehavior";
import { ShellExecution } from "@openfront/engine/execution/ShellExecution";
import { TransportShipExecution } from "@openfront/engine/execution/TransportShipExecution";
import { WarshipExecution } from "@openfront/engine/execution/WarshipExecution";
import { Game, Player, Unit } from "@openfront/engine/game/Game";
import { setup } from "./util/Setup";
import { executeTicks } from "./util/utils";

const coastX = 7;

let game: Game;
let player1: Player;
let player2: Player;

async function init() {
  game = await setup(
    "half_land_half_ocean",
    { infiniteGold: true, instantBuild: true },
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

function placeShip(type: WarshipType, owner: Player, x: number, y: number) {
  const tile = game.ref(x, y);
  return owner.buildUnit(type, tile, { patrolTile: tile });
}

function buildShip(
  type: WarshipType,
  owner: Player = player1,
  x: number = coastX + 1,
  y: number = 10,
): Unit {
  const ship = placeShip(type, owner, x, y);
  game.addExecution(new WarshipExecution(ship));
  return ship;
}

function buildPort(owner: Player = player1, y: number = 10): Unit {
  const tile = game.ref(coastX, y);
  owner.conquer(tile);
  return owner.buildUnit(UnitType.Port, tile, {});
}

/** Ticks at which `ship` fired a shell, over the next `ticks` ticks. */
function shotTicks(ship: Unit, ticks: number): number[] {
  const spy = vi.spyOn(game, "addExecution");
  const shots: number[] = [];
  for (let i = 0; i < ticks; i++) {
    spy.mockClear();
    game.executeNextTick();
    for (const exec of spy.mock.calls.flat()) {
      if (exec instanceof ShellExecution && exec["ownerUnit"] === ship) {
        shots.push(game.ticks());
      }
    }
  }
  spy.mockRestore();
  return shots;
}

/** Makes `type` report a different targeting range. */
function overrideRange(type: WarshipType, range: number) {
  const config = game.config();
  const original = config.shipStats.bind(config);
  vi.spyOn(config, "shipStats").mockImplementation((t) =>
    t === type ? { ...original(t), range } : original(t),
  );
}

describe("Ship class combat", () => {
  beforeEach(async () => {
    await init();
  });
  afterEach(() => {
    vi.restoreAllMocks();
  });

  test.each([
    [UnitType.Warship, 130, 20, 100, 2, true, true],
    [UnitType.Destroyer, 100, 15, 60, 4, true, true],
    [UnitType.Battleship, 150, 20, 160, 2, true, false],
    [UnitType.Artillery, 260, 150, 0, 1, false, false],
  ] as const)(
    "%s has its stats",
    (
      type,
      range,
      reloadTicks,
      damagePercent,
      stepsPer2Ticks,
      attacksShips,
      capturesTrade,
    ) => {
      expect(game.config().shipStats(type)).toEqual({
        range,
        reloadTicks,
        damagePercent,
        stepsPer2Ticks,
        attacksShips,
        capturesTrade,
      });
    },
  );

  test.each([
    [UnitType.Warship, UnitType.Warship, 200, 300],
    [UnitType.Warship, UnitType.Battleship, 200, 300],
    [UnitType.Destroyer, UnitType.Warship, 120, 180],
    [UnitType.Destroyer, UnitType.Destroyer, 120, 180],
    [UnitType.Destroyer, UnitType.Battleship, 240, 360],
    [UnitType.Destroyer, UnitType.Artillery, 240, 360],
    [UnitType.Battleship, UnitType.Warship, 320, 480],
    [UnitType.Battleship, UnitType.Artillery, 320, 480],
  ] as const)("a %s shell on a %s does %i to %i", (from, to, min, max) => {
    expect(damageRange(from, to)).toEqual([min, max]);
  });

  test("veterancy adds to a Destroyer's damage", () => {
    expect(damageRange(UnitType.Destroyer, UnitType.Battleship, 1)).toEqual([
      288, 432,
    ]);
  });

  test("a Destroyer's shot takes the doubled damage off a Battleship", () => {
    buildShip(UnitType.Destroyer, player1, coastX + 1);
    const target = placeShip(UnitType.Battleship, player2, coastX + 3, 10);

    executeTicks(game, 6);

    expect(2500 - target.health()).toBeGreaterThanOrEqual(240);
    expect(2500 - target.health()).toBeLessThanOrEqual(360);
  });

  test.each([
    [UnitType.Warship, 21],
    [UnitType.Destroyer, 16],
    [UnitType.Battleship, 21],
  ] as const)("a %s fires every %i ticks", (type, interval) => {
    const ship = buildShip(type, player1, coastX + 1);
    placeShip(UnitType.Battleship, player2, coastX + 6, 10);

    const shots = shotTicks(ship, 2 * interval + 5);

    expect(shots.length).toBeGreaterThanOrEqual(2);
    expect(shots[1] - shots[0]).toBe(interval);
  });

  test("a ship only fires within its own range", () => {
    overrideRange(UnitType.Destroyer, 1);
    const destroyer = buildShip(UnitType.Destroyer, player1, coastX + 1);
    placeShip(UnitType.Warship, player2, coastX + 8, 10);
    vi.spyOn(destroyer, "move").mockImplementation(() => {});

    expect(shotTicks(destroyer, 10)).toEqual([]);
  });

  test.each([
    [UnitType.Warship, 10],
    [UnitType.Destroyer, 20],
    [UnitType.Battleship, 10],
    [UnitType.Artillery, 5],
  ] as const)("a patrolling %s makes %i moves in 10 ticks", (type, moves) => {
    const ship = buildShip(type);
    executeTicks(game, 1);
    const move = vi.spyOn(ship, "move");

    executeTicks(game, 10);

    expect(move).toHaveBeenCalledTimes(moves);
  });

  test.each([
    [UnitType.Warship, 2],
    [UnitType.Destroyer, 4],
    [UnitType.Artillery, 1],
  ] as const)("a retreating %s makes %i moves in 2 ticks", (type, moves) => {
    buildPort(player1, 1);
    const ship = buildShip(type, player1, coastX + 8, 15);
    executeTicks(game, 1);
    ship.modifyHealth(Math.floor(ship.maxHealth() * 0.05) - ship.health());
    const move = vi.spyOn(ship, "move");

    executeTicks(game, 2);

    expect(ship.warshipState().state).toBe("retreating");
    expect(move).toHaveBeenCalledTimes(moves);
  });

  test("a retreating Destroyer stops and docks on reaching the port", () => {
    const port = buildPort();
    const ship = buildShip(UnitType.Destroyer, player1, coastX + 7);
    executeTicks(game, 1);
    ship.modifyHealth(Math.floor(ship.maxHealth() * 0.05) - ship.health());

    executeTicks(game, 10);

    expect(ship.warshipState().state).toBe("docked");
    expect(
      game.euclideanDistSquared(ship.tile(), port.tile()),
    ).toBeLessThanOrEqual(game.config().warshipDockingRange() ** 2);
  });

  function tradeShipNear(x: number, y: number) {
    buildPort(player1);
    const port = buildPort(player2, 5);
    return player2.buildUnit(UnitType.TradeShip, game.ref(x, y), {
      targetUnit: port,
    });
  }

  test.each([
    [UnitType.Warship, 2],
    [UnitType.Destroyer, 4],
  ] as const)("a %s hunting trade makes %i moves a tick", (type, moves) => {
    const ship = buildShip(type, player1, coastX + 8, 0);
    executeTicks(game, 1);
    tradeShipNear(coastX + 1, 15);
    const move = vi.spyOn(ship, "move");

    executeTicks(game, 1);

    expect(move).toHaveBeenCalledTimes(moves);
  });

  test.each([UnitType.Warship, UnitType.Destroyer] as const)(
    "a %s captures a trade ship",
    (type) => {
      buildShip(type, player1, coastX + 4);
      const trade = tradeShipNear(coastX + 6, 10);

      executeTicks(game, 10);

      expect(trade.owner()).toBe(player1);
    },
  );

  test.each([UnitType.Battleship, UnitType.Artillery] as const)(
    "a %s leaves a trade ship alone",
    (type) => {
      const ship = buildShip(type, player1, coastX + 4);
      const trade = tradeShipNear(coastX + 6, 10);

      executeTicks(game, 10);

      expect(trade.owner()).toBe(player2);
      expect(ship.targetUnit()).toBeUndefined();
    },
  );

  function enemyFleet() {
    const transport = player2.buildUnit(
      UnitType.TransportShip,
      game.ref(coastX + 3, 10),
      { targetTile: game.ref(coastX + 3, 10) },
    );
    return [transport, placeShip(UnitType.Warship, player2, coastX + 5, 10)];
  }

  test("Artillery never fires at ships or transports", () => {
    const artillery = buildShip(UnitType.Artillery, player1, coastX + 1);
    const enemies = enemyFleet();

    expect(shotTicks(artillery, 30)).toEqual([]);
    expect(artillery.targetUnit()).toBeUndefined();
    expect(enemies.map((e) => e.isActive())).toEqual([true, true]);
  });

  test("retreating Artillery does not fire back", () => {
    buildPort(player1, 1);
    const artillery = buildShip(UnitType.Artillery, player1, coastX + 8, 15);
    executeTicks(game, 1);
    artillery.modifyHealth(1 - artillery.health() + 100);
    enemyFleet();

    expect(shotTicks(artillery, 5)).toEqual([]);
    expect(artillery.warshipState().state).toBe("retreating");
  });

  test("a Battleship kill of a Destroyer gives veterancy", () => {
    const battleship = buildShip(UnitType.Battleship, player1, coastX + 1);
    const target = placeShip(UnitType.Destroyer, player2, coastX + 6, 10);
    target.modifyHealth(1 - target.health());

    executeTicks(game, 10);

    expect(target.isActive()).toBe(false);
    expect(battleship.veterancy()).toBe(1);
  });

  test("Artillery never records veterancy", () => {
    const artillery = placeShip(UnitType.Artillery, player1, coastX + 1, 10);

    artillery.recordKill(UnitType.Warship);
    for (let i = 0; i < 100; i++) {
      artillery.recordKill(UnitType.TransportShip);
      artillery.recordTradeCapture();
    }

    expect(artillery.veterancy()).toBe(0);
  });
});

function damageRange(
  from: WarshipType,
  to: WarshipType,
  veterancy: number = 0,
): [number, number] {
  const ship = placeShip(from, player1, coastX + 1, 10);
  for (let i = 0; i < veterancy; i++) ship.recordKill(UnitType.Warship);
  const target = placeShip(to, player2, coastX + 6, 10);
  const shell = new ShellExecution(ship.tile(), player1, ship, target);
  shell.init(game, game.ticks());
  const rolls = Array.from({ length: 200 }, () =>
    shell.getEffectOnTargetForTesting(),
  );
  return [Math.min(...rolls), Math.max(...rolls)];
}

// ocean_and_land: land at x <= 7, open water, and a small island at x >= 14.
describe("Nations and ship class ranges", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  async function setupBoats(difficulty: Difficulty) {
    game = await setup("ocean_and_land", { difficulty, infiniteGold: true }, [
      new PlayerInfo("nation", PlayerType.Nation, null, "nation_id"),
      new PlayerInfo("island", PlayerType.Nation, null, "island_id"),
      new PlayerInfo("navy", PlayerType.Human, null, "navy_id"),
    ]);
    const nation = game.player("nation_id");
    const island = game.player("island_id");
    const navy = game.player("navy_id");
    game.map().forEachTile((tile) => {
      if (!game.map().isLand(tile)) return;
      (game.x(tile) <= 7 ? nation : island).conquer(tile);
    });
    nation.setTroops(100_000);
    island.setTroops(10_000);

    const random = new PseudoRandom(42);
    const emoji = new NationEmojiBehavior(random, game, nation);
    const alliance = new NationAllianceBehavior(random, game, nation, emoji);
    const warships = new NationWarshipBehavior(random, game, nation, emoji);
    const behavior = new NationAttackBehavior(
      random,
      game,
      nation,
      0, // triggerRatio
      0, // reserveRatio
      0, // expandRatio
      alliance,
      emoji,
      warships,
    );
    return { nation, island, navy, behavior, warships };
  }

  async function boatsSentPast(type: WarshipType, range?: number) {
    const { island, navy, behavior } = await setupBoats(Difficulty.Medium);
    if (range !== undefined) overrideRange(type, range);
    placeShip(type, navy, 11, 12);
    const spy = vi.spyOn(game, "addExecution");
    behavior.sendAttack(island);
    return spy.mock.calls
      .flat()
      .filter((e) => e instanceof TransportShipExecution).length;
  }

  test.each([
    UnitType.Warship,
    UnitType.Destroyer,
    UnitType.Battleship,
    UnitType.Artillery,
  ] as const)("%s blocks a boat only if it attacks", async (t) => {
    expect(await boatsSentPast(t)).toBe(t === UnitType.Artillery ? 1 : 0);
  });

  test("a blocker's danger range follows its own range", async () => {
    // Danger range is the ship's range plus 20.
    expect(await boatsSentPast(UnitType.Destroyer, -20)).toBe(1);
  });

  test("ships beyond their own range are not part of the fleet", async () => {
    const { nation, navy, warships } = await setupBoats(Difficulty.Hard);
    nation.addGold(100_000_000n);
    buildPort(nation, 10);
    overrideRange(UnitType.Destroyer, 1);
    const blocker = placeShip(UnitType.Warship, navy, 9, 10);
    placeShip(UnitType.Destroyer, navy, 12, 10);
    const spy = vi.spyOn(game, "addExecution");

    warships.clearSeaLane(blocker);

    expect(
      spy.mock.calls.flat().filter((e) => e instanceof ConstructionExecution),
    ).toHaveLength(1);
  });
});

describe("Manual moves", () => {
  beforeEach(async () => {
    await init();
  });

  test("Artillery follows a move order at half speed", () => {
    const artillery = buildShip(UnitType.Artillery, player1, coastX + 1);
    executeTicks(game, 1);
    game.addExecution(
      new MoveWarshipExecution(
        player1,
        [artillery.id()],
        game.ref(coastX + 8, 10),
      ),
    );
    const move = vi.spyOn(artillery, "move");

    executeTicks(game, 8);

    expect(move).toHaveBeenCalledTimes(4);
  });
});
