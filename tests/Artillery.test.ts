import {
  GameMode,
  PlayerInfo,
  PlayerType,
  Structures,
  UnitType,
} from "@openfront/engine-api/game/GameTypes";
import { ArtilleryShellExecution } from "@openfront/engine/execution/ArtilleryShellExecution";
import { WarshipExecution } from "@openfront/engine/execution/WarshipExecution";
import { Game, Player, Unit } from "@openfront/engine/game/Game";
import { setup } from "./util/Setup";
import { expectSnapshotRoundTrip } from "./util/Snapshot";
import { executeTicks } from "./util/utils";

// Land is x < 8, water x >= 8, and the whole 16x16 map is well inside the
// Artillery's range.
const map = "half_land_half_ocean";
const messageKey = "events_display.artillery_destroyed";

let game: Game;
let player1: Player;
let player2: Player;

async function init(teams = false) {
  const info = (id: string, teamIndex?: number) =>
    new PlayerInfo(id, PlayerType.Human, id, id, false, null, [], teamIndex);
  game = await setup(
    map,
    {
      infiniteGold: true,
      instantBuild: true,
      ...(teams ? { gameMode: GameMode.Team, playerTeams: 2 } : {}),
    },
    teams ? [info("p1", 0), info("p2", 0)] : [info("p1"), info("p2")],
  );
  player1 = game.player("p1");
  player2 = game.player("p2");
  // Past the reload a ship starts the game with.
  executeTicks(game, 160);
}

function buildArtillery(): Unit {
  const tile = game.ref(8, 1);
  const ship = player1.buildUnit(UnitType.Artillery, tile, {
    patrolTile: tile,
  });
  game.addExecution(new WarshipExecution(ship));
  return ship;
}

function build(
  owner: Player,
  x: number,
  y: number,
  type: UnitType = UnitType.City,
): Unit {
  const tile = game.ref(x, y);
  owner.conquer(tile);
  return owner.buildUnit(type, tile, {});
}

function shells() {
  return game.units(UnitType.Shell);
}

/** Long enough for one shell to be fired and land, short of a second. */
function bombard() {
  executeTicks(game, 20);
  expect(shells()).toHaveLength(0);
}

/** Ticks until a shell is in the air. Only far targets leave one there. */
function fire() {
  for (let i = 0; i < 5 && shells().length === 0; i++) game.executeNextTick();
  expect(shells()).toHaveLength(1);
}

/** Ticks until no shell is in the air. */
function land() {
  for (let i = 0; i < 100 && shells().length > 0; i++) game.executeNextTick();
  expect(shells()).toHaveLength(0);
}

function artilleryMessages(spy: { mock: { calls: unknown[][] } }) {
  return spy.mock.calls.filter((call) => call[0] === messageKey);
}

describe("Artillery bombardment", () => {
  beforeEach(async () => {
    await init();
    vi.spyOn(WarshipExecution.prototype, "randomTile").mockReturnValue(
      undefined,
    );
  });
  afterEach(() => {
    vi.restoreAllMocks();
  });

  test("a shell removes a whole level 3 City and nothing else", () => {
    // No troop growth, so any change would come from the hit.
    vi.spyOn(game.config(), "troopIncreaseRate").mockReturnValue(0);
    const city = build(player2, 7, 14);
    city.increaseLevel();
    city.increaseLevel();
    const second = build(player2, 0, 15);
    buildArtillery();
    fire();
    expect(city.isActive()).toBe(true);
    const tiles = player2.numTilesOwned();
    const troops = player2.troops();

    land();

    expect(city.isActive()).toBe(false);
    expect(city.wasDestroyedByEnemy()).toBe(true);
    expect(city.destroyer()).toBe(player1);
    expect(player2.units(UnitType.City)).toEqual([second]);
    expect(player2.numTilesOwned()).toBe(tiles);
    expect(player2.troops()).toBe(troops);
    expect(game.owner(game.ref(7, 14))).toBe(player2);
    expect(game.hasFallout(game.ref(7, 14))).toBe(false);
    expect(game.isLand(game.ref(7, 14))).toBe(true);
  });

  test("the victim is told and turns against the attacker", () => {
    build(player2, 7, 1);
    const ship = buildArtillery();
    const messages = vi.spyOn(game, "displayMessage");
    const relation = vi.spyOn(player2, "updateRelation");
    bombard();

    expect(ship.isActive()).toBe(true);
    expect(artilleryMessages(messages)).toEqual([
      [
        messageKey,
        expect.anything(),
        player2.id(),
        undefined,
        { name: player1.displayName(), unit: "unit_type.city" },
        expect.any(Number),
        player1.id(),
      ],
    ]);
    expect(relation.mock.calls).toEqual([[player1, -100]]);
  });

  test.each([...Structures.types])("shells an enemy %s", (type) => {
    const building = build(player2, 7, 1, type);
    buildArtillery();
    bombard();

    expect(building.isActive()).toBe(false);
  });

  test("shells a building under construction", () => {
    const city = build(player2, 7, 1);
    city.setUnderConstruction(true);
    buildArtillery();
    bombard();

    expect(city.isActive()).toBe(false);
  });

  test("picks the nearest enemy building", () => {
    const far = build(player2, 0, 14);
    const near = build(player2, 7, 2);
    buildArtillery();
    bombard();

    expect(near.isActive()).toBe(false);
    expect(far.isActive()).toBe(true);
  });

  test("does not shell a building out of range", () => {
    const original = game.config().shipStats.bind(game.config());
    vi.spyOn(game.config(), "shipStats").mockImplementation((type) => ({
      ...original(type),
      range: 4,
    }));
    build(player2, 0, 14);
    buildArtillery();
    executeTicks(game, 5);

    expect(shells()).toHaveLength(0);
  });

  test("never targets its own or an ally's buildings", () => {
    build(player1, 7, 1);
    build(player2, 7, 2);
    player1.createAllianceRequest(player2)!.accept();
    buildArtillery();
    executeTicks(game, 5);

    expect(shells()).toHaveLength(0);
  });

  test("an alliance formed while the shell flies saves the building", () => {
    const city = build(player2, 0, 14);
    buildArtillery();
    const messages = vi.spyOn(game, "displayMessage");
    const relation = vi.spyOn(player2, "updateRelation");
    fire();
    player1.createAllianceRequest(player2)!.accept();
    relation.mockClear();
    land();

    expect(city.isActive()).toBe(true);
    expect(artilleryMessages(messages)).toEqual([]);
    expect(relation).not.toHaveBeenCalled();
  });

  test("a building captured by the attacker mid-flight survives", () => {
    const city = build(player2, 0, 14);
    buildArtillery();
    const messages = vi.spyOn(game, "displayMessage");
    fire();
    player1.captureUnit(city);
    land();

    expect(city.isActive()).toBe(true);
    expect(artilleryMessages(messages)).toEqual([]);
  });

  test("a target deleted mid-flight is ignored", () => {
    const city = build(player2, 0, 14);
    buildArtillery();
    const messages = vi.spyOn(game, "displayMessage");
    const relation = vi.spyOn(player2, "updateRelation");
    fire();
    city.delete();
    land();

    expect(artilleryMessages(messages)).toEqual([]);
    expect(relation).not.toHaveBeenCalled();
  });

  test("two Artillery on one building give one message and one penalty", () => {
    const city = build(player2, 0, 14);
    buildArtillery();
    buildArtillery();
    const messages = vi.spyOn(game, "displayMessage");
    const relation = vi.spyOn(player2, "updateRelation");
    const added = vi.spyOn(game, "addExecution");
    bombard();
    expect(
      added.mock.calls
        .flat()
        .filter((e) => e instanceof ArtilleryShellExecution),
    ).toHaveLength(2);

    expect(city.isActive()).toBe(false);
    expect(artilleryMessages(messages)).toHaveLength(1);
    expect(relation.mock.calls).toEqual([[player1, -100]]);
  });

  test("fires again only after its reload", () => {
    build(player2, 7, 1);
    build(player2, 7, 2);
    build(player2, 7, 3);
    buildArtillery();
    const added = vi.spyOn(game, "addExecution");
    const firedAt: number[] = [];
    for (let i = 0; i < 200; i++) {
      const before = added.mock.calls.length;
      game.executeNextTick();
      const fired = added.mock.calls
        .slice(before)
        .flat()
        .some((e) => e instanceof ArtilleryShellExecution);
      if (fired) firedAt.push(game.ticks());
    }

    expect(firedAt).toHaveLength(2);
    expect(firedAt[1] - firedAt[0]).toBe(151);
  });

  test.each(["retreating", "docked"] as const)(
    "does not fire while %s",
    (state) => {
      player1.conquer(game.ref(7, 14));
      player1.buildUnit(UnitType.Port, game.ref(7, 14), {});
      build(player2, 7, 1);
      const ship = buildArtillery();
      ship.modifyHealth(30 - ship.health());
      ship.updateWarshipState({ state, retreatPort: game.ref(7, 14) });
      executeTicks(game, 3);

      expect(ship.warshipState().state).not.toBe("patrolling");
      expect(shells()).toHaveLength(0);
    },
  );

  test("sinking the ship soon ends its shell", () => {
    vi.spyOn(game.config(), "shellLifetime").mockReturnValue(2);
    const city = build(player2, 0, 14);
    const ship = buildArtillery();
    fire();
    ship.delete();
    land();

    expect(city.isActive()).toBe(true);
  });

  test("a snapshot round trip with a shell in flight still hits", async () => {
    build(player2, 0, 14);
    buildArtillery();
    fire();

    const restored = await expectSnapshotRoundTrip(game, map, 20);

    expect(game.units(UnitType.City)).toHaveLength(0);
    expect(restored.units(UnitType.City)).toHaveLength(0);
  });

  describe("in a team game", () => {
    beforeEach(async () => {
      await init(true);
    });

    test("never targets a teammate's building", () => {
      expect(player1.isOnSameTeam(player2)).toBe(true);
      build(player2, 7, 1);
      buildArtillery();
      executeTicks(game, 5);

      expect(shells()).toHaveLength(0);
    });
  });
});
