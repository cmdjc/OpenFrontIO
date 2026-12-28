import { TileRef } from "@openfront/engine-api/game/GameMap";
import {
  GameMode,
  MessageType,
  PlayerInfo,
  PlayerType,
  Relation,
  UnitType,
} from "@openfront/engine-api/game/GameTypes";
import { GameUpdateType } from "@openfront/engine-api/game/GameUpdates";
import {
  ConstructionExecution,
  structureExecution,
} from "@openfront/engine/execution/ConstructionExecution";
import { SAMLauncherExecution } from "@openfront/engine/execution/SAMLauncherExecution";
import { Game, Player, Unit } from "@openfront/engine/game/Game";
import en from "../resources/lang/en.json";
import { setup } from "./util/Setup";
import { expectSnapshotRoundTrip } from "./util/Snapshot";
import { executeTicks } from "./util/utils";

const STRIKE = UnitType.ArtilleryStrike;
const PRICE = 300_000n;
const GOLD = 10_000_000n;

let game: Game;
let player1: Player;
let player2: Player;

async function init(
  map = "big_plains",
  config: Parameters<typeof setup>[1] = {},
) {
  game = await setup(map, config, [
    new PlayerInfo("one", PlayerType.Human, "client_1", "p1"),
    new PlayerInfo("two", PlayerType.Human, "client_2", "p2"),
  ]);
  player1 = game.player("p1");
  player2 = game.player("p2");
  player1.addGold(GOLD);
}

function at(x: number, y: number): TileRef {
  return game.ref(x, y);
}

/** Gives the player every free or taken land tile in a square. */
function own(player: Player, x: number, y: number, half: number): void {
  for (let dy = -half; dy <= half; dy++) {
    for (let dx = -half; dx <= half; dx++) {
      if (!game.isValidCoord(x + dx, y + dy)) continue;
      const tile = at(x + dx, y + dy);
      if (game.isLand(tile)) player.conquer(tile);
    }
  }
}

function place(player: Player, type: UnitType, x: number, y: number): Unit {
  player.conquer(at(x, y));
  return player.buildUnit(type, at(x, y), {});
}

/** A finished Land Artillery with the execution that reloads it. */
function gun(x = 10, y = 100, player = player1): Unit {
  const unit = place(player, UnitType.LandArtillery, x, y);
  game.addExecution(structureExecution(unit));
  return unit;
}

/** What the client's build_unit intent runs. */
function click(
  x: number,
  y: number,
  player = player1,
  allowBetrayal?: boolean,
): void {
  game.addExecution(
    new ConstructionExecution(
      player,
      STRIKE,
      at(x, y),
      undefined,
      undefined,
      allowBetrayal,
    ),
  );
}

const inFlight = () => game.units(STRIKE);
const ready = (unit: Unit) => unit.missileTimerQueue().length === 0;

/** Runs until every strike is down, returning the display messages. */
function land() {
  const messages: {
    message: string;
    playerID: number | null;
    messageType: MessageType;
    params?: Record<string, string | number>;
  }[] = [];
  let ticks = 0;
  do {
    const updates = game.executeNextTick();
    messages.push(...updates[GameUpdateType.DisplayEvent]);
    if (++ticks > 200) throw new Error("the shell never landed");
  } while (ticks < 3 || inFlight().length > 0);
  return messages;
}

function strike(x: number, y: number) {
  click(x, y);
  return land();
}

function ally(a: Player, b: Player) {
  a.createAllianceRequest(b)!.accept();
}

describe("Artillery Strike range", () => {
  beforeEach(async () => {
    await init();
  });

  const canStrike = (x: number, y: number) =>
    player1.canBuild(STRIKE, at(x, y));

  test("needs a Land Artillery", () => {
    own(player1, 10, 100, 2);
    expect(canStrike(50, 100)).toBe(false);
  });

  // 3-4-5 triangles from the corner put a tile exactly on the edge.
  test.each([1, 2, 3, 4])("level %i reaches its radius exactly", (level) => {
    const artillery = gun(0, 0);
    for (let i = 1; i < level; i++) artillery.increaseLevel();
    const k = 30 + 5 * (level - 1); // range 150 + 25 per level

    expect(canStrike(3 * k, 4 * k)).toBe(artillery.tile());
    expect(canStrike(3 * k + 1, 4 * k)).toBe(false);
  });

  test("level 5 reaches 250 tiles", () => {
    const artillery = gun(0, 0);
    for (let i = 1; i < 5; i++) artillery.increaseLevel();
    // (176, 176) is 248.9 away, (177, 177) is 250.3.
    expect(canStrike(176, 176)).toBe(artillery.tile());
    expect(canStrike(177, 177)).toBe(false);
  });

  test("the nearest loaded artillery fires", () => {
    const far = gun(10, 100);
    const near = gun(60, 100);

    expect(canStrike(100, 100)).toBe(near.tile());
    strike(100, 100);

    expect(ready(near)).toBe(false);
    expect(ready(far)).toBe(true);
    expect(canStrike(100, 100)).toBe(far.tile());
  });

  test("not while under construction", () => {
    gun().setUnderConstruction(true);
    expect(canStrike(50, 100)).toBe(false);
  });

  test("the build menu offers the gun that would fire", () => {
    const artillery = gun();
    const [buildable] = player1.buildableUnits(at(100, 100), [STRIKE]);
    expect(buildable.canBuild).toBe(artillery.tile());
    expect(buildable.canUpgrade).toBe(false);
    expect(buildable.cost).toBe(PRICE);

    const [outside] = player1.buildableUnits(at(190, 100), [STRIKE]);
    expect(outside.canBuild).toBe(false);
  });

  test("not without the gold", () => {
    gun();
    player1.removeGold(player1.gold() - PRICE + 1n);
    expect(canStrike(50, 100)).toBe(false);
  });

  test("can be disabled", async () => {
    await init("big_plains", { disabledUnits: [STRIKE] });
    gun();
    expect(canStrike(50, 100)).toBe(false);
  });

  test("not during spawn immunity", async () => {
    await init();
    (
      game.config() as unknown as { setSpawnImmunityDuration(t: number): void }
    ).setSpawnImmunityDuration(100);
    gun();
    expect(canStrike(50, 100)).toBe(false);
  });
});

describe("Artillery Strike firing", () => {
  let artillery: Unit;

  beforeEach(async () => {
    await init();
    artillery = gun();
  });

  test("a click costs 300k and sends a shell from the gun", () => {
    const gold = player1.gold();
    click(100, 100);
    executeTicks(game, 3);

    expect(player1.gold()).toBe(gold - PRICE);
    expect(inFlight()).toHaveLength(1);
    expect(inFlight()[0].tile()).toBe(artillery.tile());
  });

  // The client draws the burst for a strike deleted after reaching its target.
  test("flies as a strike, which reaches its target, for 300k in all", () => {
    const gold = player1.gold();
    click(100, 100);
    executeTicks(game, 3);
    const [flying] = inFlight();
    expect(flying.type()).toBe(STRIKE);
    expect(game.units(UnitType.Shell)).toHaveLength(0);
    expect(flying.reachedTarget()).toBe(false);

    land();

    expect(flying.isActive()).toBe(false);
    expect(flying.reachedTarget()).toBe(true);
    expect(flying.tile()).toBe(at(100, 100));
    expect(player1.gold()).toBe(gold - PRICE);
  });

  test("flies in an arc, as a nuke does", () => {
    click(100, 100);
    executeTicks(game, 3);
    const [flying] = inFlight();
    const path = [];
    while (flying.isActive()) {
      path.push({ x: game.x(flying.tile()), y: game.y(flying.tile()) });
      game.executeNextTick();
    }

    // Gun and target are both on row 100.
    const top = path.reduce((a, b) => (b.y < a.y ? b : a));
    expect(top.y).toBeLessThan(75);
    expect(top.x).toBeGreaterThan(35);
    expect(top.x).toBeLessThan(75);
    expect(flying.tile()).toBe(at(100, 100));
  });

  test("a click outside every radius fires nothing and charges nothing", () => {
    const gold = player1.gold();
    click(190, 100);
    executeTicks(game, 3);

    expect(inFlight()).toHaveLength(0);
    expect(player1.gold()).toBe(gold);
    expect(ready(artillery)).toBe(true);
  });

  test("two clicks before reload are one shot and one charge", () => {
    const gold = player1.gold();
    click(100, 100);
    click(100, 100);
    executeTicks(game, 3);

    expect(inFlight()).toHaveLength(1);
    expect(player1.gold()).toBe(gold - PRICE);
  });

  test("the gun reloads in 200 ticks", () => {
    click(100, 100);
    executeTicks(game, 3);
    const fired = artillery.missileTimerQueue()[0];

    executeTicks(game, fired + 200 - game.ticks());
    expect(ready(artillery)).toBe(false);
    executeTicks(game, 1);
    expect(ready(artillery)).toBe(true);
  });

  test("an upgraded gun still has one shot", () => {
    artillery.increaseLevel();
    click(100, 100);
    click(100, 100);
    executeTicks(game, 3);

    expect(inFlight()).toHaveLength(1);
  });

  test("a captured gun has to reload for its new owner", () => {
    own(player2, 100, 100, 2);
    player2.addGold(GOLD);

    player2.captureUnit(artillery);

    expect(player2.canBuild(STRIKE, at(50, 100))).toBe(false);
    executeTicks(game, 202);
    expect(player2.canBuild(STRIKE, at(50, 100))).toBe(artillery.tile());
    expect(player1.canBuild(STRIKE, at(50, 100))).toBe(false);
  });

  test.each(["destroyed", "captured"])(
    "the shell still lands when the gun is %s",
    (fate) => {
      own(player2, 100, 100, 5);
      click(100, 100);
      executeTicks(game, 3);

      if (fate === "destroyed") artillery.delete(true, player2);
      else player2.captureUnit(artillery);
      land();

      expect(game.owner(at(100, 100)).isPlayer()).toBe(false);
    },
  );

  test("SAMs ignore it", () => {
    own(player2, 100, 100, 5);
    const sam = place(player2, UnitType.SAMLauncher, 104, 100);
    game.addExecution(new SAMLauncherExecution(player2, null, sam));
    click(100, 100);
    for (let i = 0; i < 100; i++) {
      game.executeNextTick();
      expect(game.units(UnitType.SAMMissile)).toHaveLength(0);
    }

    expect(sam.isActive()).toBe(false);
  });

  test("survives a snapshot in flight and while reloading", async () => {
    own(player2, 100, 100, 5);
    click(100, 100);
    executeTicks(game, 5);
    expect(inFlight()).toHaveLength(1);

    const restored = await expectSnapshotRoundTrip(game, "big_plains", 210);

    expect(restored.owner(restored.ref(100, 100)).isPlayer()).toBe(false);
    expect(
      restored.units(UnitType.LandArtillery)[0].missileTimerQueue(),
    ).toHaveLength(0);
  });
});

describe("Artillery Strike impact", () => {
  beforeEach(async () => {
    await init();
    gun();
  });

  test("destroys every building within 18 tiles, own and allied too", () => {
    own(player2, 100, 100, 30);
    const enemy = place(player2, UnitType.City, 100, 100);
    const mine = place(player1, UnitType.City, 117, 100);
    const outside = place(player2, UnitType.City, 100, 119);

    strike(100, 100);

    expect(enemy.isActive()).toBe(false);
    expect(mine.isActive()).toBe(false);
    expect(outside.isActive()).toBe(true);
  });

  test("destroys an ally's building", () => {
    ally(player1, player2);
    const city = place(player2, UnitType.City, 100, 100);

    strike(100, 100);

    expect(city.isActive()).toBe(false);
  });

  test("strips the land of everyone, without fallout or water", () => {
    own(player2, 100, 100, 30);
    own(player1, 100, 90, 2);

    strike(100, 100);

    for (const [x, y] of [
      [100, 100],
      [100, 90],
      [118, 100],
      [100, 82],
    ]) {
      expect(game.owner(at(x, y)).isPlayer()).toBe(false);
      expect(game.hasFallout(at(x, y))).toBe(false);
      expect(game.isLand(at(x, y))).toBe(true);
    }
    expect(game.owner(at(119, 100))).toBe(player2);
    expect(game.owner(at(113, 113))).toBe(player2);
  });

  test("kills troops as an atom bomb does", () => {
    own(player2, 100, 100, 30);
    player2.addTroops(100_000);
    const attack = player2.createAttack(
      game.terraNullius(),
      5_000,
      null,
      new Set(),
    );
    const boat = player2.buildUnit(UnitType.TransportShip, at(120, 120), {
      troops: 3_000,
    });
    const tiles = player2.numTilesOwned();
    let troops = player2.troops();
    let attackTroops = attack.troops();
    let boatTroops = boat.troops();
    let hit = 0;
    game.forEachTileInCircle(at(100, 100), 18, () => {
      hit++;
    });

    strike(100, 100);

    const config = game.config();
    const deaths = (n: number, left: number) =>
      config.nukeDeathFactor(UnitType.AtomBomb, n, left, 0);
    for (let i = 0; i < hit; i++) {
      troops -= Math.floor(deaths(troops, tiles - i));
      attackTroops -= deaths(attackTroops, tiles - i);
      boatTroops = Math.max(0, boatTroops - deaths(boatTroops, tiles - i));
    }
    expect(player2.troops()).toBe(troops);
    expect(attack.troops()).toBeCloseTo(attackTroops, -1);
    expect(boat.troops()).toBeCloseTo(boatTroops, -1);
    expect(boat.isActive()).toBe(true);
  });

  test("tells everyone who lost land", () => {
    own(player2, 100, 100, 30);

    const messages = strike(100, 100).filter(
      (m) => m.message === "events_display.artillery_strike",
    );

    expect(messages).toEqual([
      expect.objectContaining({
        playerID: player2.smallID(),
        messageType: MessageType.UNIT_DESTROYED,
        params: { name: "one" },
      }),
    ]);
    expect(en.events_display).toHaveProperty(
      "artillery_strike",
      expect.stringContaining("{name}"),
    );
  });
});

describe("Artillery Strike diplomacy", () => {
  beforeEach(async () => {
    await init();
    gun();
  });

  test("shelling a player's land turns them hostile", () => {
    own(player2, 100, 100, 30);

    click(100, 100);
    executeTicks(game, 3);

    expect(player2.relation(player1)).toBe(Relation.Hostile);
  });

  test("breaks the alliance over more than 150 tiles", () => {
    own(player2, 100, 100, 7); // 225 tiles
    ally(player1, player2);

    click(100, 100);
    executeTicks(game, 3);

    expect(player1.isAlliedWith(player2)).toBe(false);
    expect(player1.isTraitor()).toBe(true);
  });

  test("breaks the alliance over a single building", () => {
    place(player2, UnitType.City, 100, 100);
    ally(player1, player2);

    click(100, 100);
    executeTicks(game, 3);

    expect(player1.isAlliedWith(player2)).toBe(false);
  });

  test("keeps the alliance when it only clips them", () => {
    own(player2, 100, 100, 5); // 121 tiles
    ally(player1, player2);

    strike(100, 100);

    expect(player1.isAlliedWith(player2)).toBe(true);
    expect(player2.relation(player1)).not.toBe(Relation.Hostile);
  });

  test("rejects the victim's pending alliance request", () => {
    own(player2, 100, 100, 30);
    const request = player2.createAllianceRequest(player1)!;

    click(100, 100);
    executeTicks(game, 3);

    expect(request.status()).toBe("rejected");
  });

  test("does not betray a loyal ally unless the click allowed it", () => {
    own(player2, 100, 100, 30);
    ally(player1, player2);
    const gold = player1.gold();

    click(100, 100, player1, false);
    executeTicks(game, 3);

    expect(inFlight()).toHaveLength(0);
    expect(player1.gold()).toBe(gold);
    expect(player1.isAlliedWith(player2)).toBe(true);
  });
});

describe("Artillery Strike on the coast", () => {
  test("leaves ships on the water alone", async () => {
    await init("half_land_half_ocean");
    gun(2, 2);
    const ship = player2.buildUnit(UnitType.Warship, at(10, 8), {
      patrolTile: at(10, 8),
    });

    strike(7, 8);

    expect(ship.isActive()).toBe(true);
    expect(game.isWater(at(8, 8))).toBe(true);
  });
});

describe("Artillery Strike in team games", () => {
  beforeEach(async () => {
    const info = (id: string) =>
      new PlayerInfo(id, PlayerType.Human, id, id, false, null, [], 0);
    game = await setup(
      "big_plains",
      { gameMode: GameMode.Team, playerTeams: 2, infiniteGold: true },
      [info("p1"), info("p2")],
    );
    player1 = game.player("p1");
    player2 = game.player("p2");
    gun();
  });

  test("cannot be aimed at a teammate's land", () => {
    own(player2, 100, 100, 3);
    expect(player1.canBuild(STRIKE, at(100, 100))).toBe(false);
  });

  test("cannot be aimed to hit a teammate's building", () => {
    place(player2, UnitType.City, 100, 100);
    expect(player1.canBuild(STRIKE, at(115, 100))).toBe(false);
    expect(player1.canBuild(STRIKE, at(125, 100))).not.toBe(false);
  });
});
