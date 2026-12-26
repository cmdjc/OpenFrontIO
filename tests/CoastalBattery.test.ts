import {
  PlayerInfo,
  PlayerType,
  UnitType,
  WarshipType,
} from "@openfront/engine-api/game/GameTypes";
import { CoastalBatteryExecution } from "@openfront/engine/execution/CoastalBatteryExecution";
import {
  ConstructionExecution,
  structureExecution,
} from "@openfront/engine/execution/ConstructionExecution";
import { ShellExecution } from "@openfront/engine/execution/ShellExecution";
import { Game, Player, Unit } from "@openfront/engine/game/Game";
import { snapshotGame } from "@openfront/engine/snapshot/GameSnapshot";
import { setup } from "./util/Setup";
import { diffSnapshots, roundTrip } from "./util/Snapshot";
import { executeTicks } from "./util/utils";

const shipTypes = [
  UnitType.TransportShip,
  UnitType.Warship,
  UnitType.Destroyer,
  UnitType.Battleship,
  UnitType.Artillery,
] as const;

const batteryX = 10;
const y = 100;

let game: Game;
let player1: Player;
let player2: Player;

async function init(
  map = "big_plains",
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
  executeTicks(game, 50);
}

function buildBattery(owner: Player = player1, level = 1): Unit {
  const tile = game.ref(batteryX, y);
  owner.conquer(tile);
  const battery = owner.buildUnit(UnitType.CoastalBattery, tile, {});
  for (let i = 1; i < level; i++) battery.increaseLevel();
  game.addExecution(structureExecution(battery));
  return battery;
}

/** A ship that sits still, `distance` tiles from the battery. */
function ship(
  type: WarshipType | UnitType.TransportShip,
  distance: number,
  owner: Player = player2,
  dy = 0,
): Unit {
  const tile = game.ref(batteryX + distance, y + dy);
  if (type === UnitType.TransportShip) {
    return owner.buildUnit(type, tile, { troops: 0 });
  }
  return owner.buildUnit(type, tile, { patrolTile: tile });
}

/** The shells `battery` fires over the next `ticks` ticks. */
function shots(battery: Unit, ticks: number) {
  const spy = vi.spyOn(game, "addExecution");
  const fired: { tick: number; target: Unit }[] = [];
  for (let i = 0; i < ticks; i++) {
    spy.mockClear();
    game.executeNextTick();
    for (const exec of spy.mock.calls.flat()) {
      if (exec instanceof ShellExecution && exec["ownerUnit"] === battery) {
        fired.push({ tick: game.ticks(), target: exec["target"] });
      }
    }
  }
  spy.mockRestore();
  return fired;
}

const gaps = (fired: { tick: number }[]) =>
  fired.slice(1).map((shot, i) => shot.tick - fired[i].tick);

describe("Coastal Battery", () => {
  beforeEach(async () => {
    await init();
  });
  afterEach(() => {
    vi.restoreAllMocks();
  });

  test("sinks a transport with one shell", () => {
    const battery = buildBattery();
    const boat = ship(UnitType.TransportShip, 60);

    expect(shots(battery, 100)).toHaveLength(1);
    expect(boat.isActive()).toBe(false);
  });

  test.each(shipTypes.slice(1))("damages a %s by 200 to 300", (type) => {
    buildBattery();
    const target = ship(type, 60);
    const health = target.health();

    executeTicks(game, 30);

    expect(health - target.health()).toBeGreaterThanOrEqual(200);
    expect(health - target.health()).toBeLessThanOrEqual(300);
  });

  test("is not remembered by the ship it shells", () => {
    buildBattery();
    const target = ship(UnitType.Warship, 60);
    const health = target.health();

    executeTicks(game, 30);

    expect(target.health()).toBeLessThan(health);
    expect(target.lastAttack()).toBeUndefined();
  });

  test("shoots a transport before a nearer warship", () => {
    const battery = buildBattery();
    const warship = ship(UnitType.Warship, 20);
    const boat = ship(UnitType.TransportShip, 100);

    const [first, second] = shots(battery, 42);

    expect(first.target).toBe(boat);
    expect(second.target).toBe(warship);
  });

  test("shoots the nearest warship of any class", () => {
    const battery = buildBattery();
    ship(UnitType.Warship, 90);
    const artillery = ship(UnitType.Artillery, 40);
    ship(UnitType.Destroyer, 70, player2, 5);

    expect(shots(battery, 2)[0].target).toBe(artillery);
  });

  test("reaches 130 tiles and no further", () => {
    const battery = buildBattery();
    const outside = ship(UnitType.Warship, 131);

    expect(shots(battery, 50)).toHaveLength(0);

    outside.move(game.ref(batteryX + 130, y));
    expect(shots(battery, 2)).toHaveLength(1);
  });

  test.each([
    [1, 40],
    [2, 20],
    [3, 13],
    [5, 8],
  ])("at level %i fires every %i ticks", (level, reload) => {
    const battery = buildBattery(player1, level);
    ship(UnitType.Battleship, 60);

    expect(gaps(shots(battery, reload * 3 + 2))).toEqual([
      reload,
      reload,
      reload,
    ]);
  });

  test("ignores trade ships and its owner's ships", () => {
    const battery = buildBattery();
    const port = player2.buildUnit(UnitType.Port, game.ref(150, y), {});
    player2.buildUnit(UnitType.TradeShip, game.ref(60, y), {
      targetUnit: port,
    });
    ship(UnitType.Warship, 40, player1);

    expect(shots(battery, 50)).toHaveLength(0);
  });

  test("holds fire once its owner allies with the ship's owner", () => {
    const battery = buildBattery();
    ship(UnitType.Battleship, 60);
    player2.conquer(game.ref(190, 190));
    expect(shots(battery, 2)).toHaveLength(1);

    player1.createAllianceRequest(player2)!.accept();

    expect(shots(battery, 100)).toHaveLength(0);
  });

  test("once captured fires for its new owner after a full reload", () => {
    const battery = buildBattery();
    const old = ship(UnitType.Battleship, 60, player1);
    // Long idle, so a shot is ready when the battery changes hands.
    expect(shots(battery, 100)).toHaveLength(0);

    player2.captureUnit(battery);
    const captured = game.ticks();
    // Nearer, but now on the battery's side.
    const own = ship(UnitType.Battleship, 50, player2);
    const fired = shots(battery, 42);

    expect(fired.map((shot) => shot.target)).toEqual([old]);
    expect(fired[0].tick - captured).toBeGreaterThanOrEqual(40);
    expect(own.health()).toBe(own.maxHealth());
  });

  test("stops once destroyed", () => {
    const battery = buildBattery();
    ship(UnitType.Battleship, 60);
    expect(shots(battery, 2)).toHaveLength(1);

    battery.delete(true, player2);

    expect(shots(battery, 100)).toHaveLength(0);
  });

  test("carries its reload through a snapshot", async () => {
    const battery = buildBattery(player1, 2);
    ship(UnitType.Battleship, 60);
    executeTicks(game, 10);

    const { restored, bytes, again } = await roundTrip(game, "big_plains");
    expect(diffSnapshots(bytes, again)).toEqual([]);
    expect(battery.isActive()).toBe(true);
    executeTicks(game, 100);
    executeTicks(restored, 100);

    expect(diffSnapshots(snapshotGame(game), snapshotGame(restored))).toEqual(
      [],
    );
  });
});

describe("Coastal Battery under construction", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  test("holds fire until it is finished", async () => {
    await init("half_land_half_ocean", { instantBuild: false });
    const tile = game.ref(7, 10);
    player1.conquer(tile);
    player2.buildUnit(UnitType.Warship, game.ref(12, 10), {
      patrolTile: game.ref(12, 10),
    });

    game.addExecution(
      new ConstructionExecution(player1, UnitType.CoastalBattery, tile),
    );
    executeTicks(game, 3);
    const [battery] = player1.units(UnitType.CoastalBattery);
    expect(battery.isUnderConstruction()).toBe(true);
    // Also run the battery's own execution on the unfinished building.
    game.addExecution(new CoastalBatteryExecution(battery));

    expect(shots(battery, 40)).toHaveLength(0);
    expect(shots(battery, 20).length).toBeGreaterThan(0);
    expect(battery.isUnderConstruction()).toBe(false);
  });
});
