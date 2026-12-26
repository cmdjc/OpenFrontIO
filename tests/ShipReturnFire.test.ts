import {
  PlayerInfo,
  PlayerType,
  UnitType,
  WarshipType,
} from "@openfront/engine-api/game/GameTypes";
import { MoveWarshipExecution } from "@openfront/engine/execution/MoveWarshipExecution";
import { ShellExecution } from "@openfront/engine/execution/ShellExecution";
import { WarshipExecution } from "@openfront/engine/execution/WarshipExecution";
import { Game, Player, Unit } from "@openfront/engine/game/Game";
import { setup } from "./util/Setup";
import { expectSnapshotRoundTrip } from "./util/Snapshot";
import { executeTicks } from "./util/utils";

// The water of half_land_half_ocean starts at x = 8 and is 16 tiles tall, so
// ranges and the patrol area are shrunk to fit.
const map = "half_land_half_ocean";
const shipRange = 4;
const attackerRange = 15;

let game: Game;
let player1: Player;
let player2: Player;
let patrolRange: number;

async function init() {
  game = await setup(map, { infiniteGold: true, instantBuild: true }, [
    new PlayerInfo("boat dude", PlayerType.Human, "client_1", "player_1_id"),
    new PlayerInfo("boat dude", PlayerType.Human, "client_2", "player_2_id"),
  ]);
  player1 = game.player("player_1_id");
  player2 = game.player("player_2_id");
  // Advance past the manualMoveRetreatDisabledDuration window.
  executeTicks(game, 50);
}

function shrinkRanges() {
  const config = game.config();
  const original = config.shipStats.bind(config);
  vi.spyOn(config, "shipStats").mockImplementation((type) => ({
    ...original(type),
    range: type === UnitType.Battleship ? attackerRange : shipRange,
  }));
  vi.spyOn(config, "warshipPatrolRange").mockImplementation(() => patrolRange);
}

/** Patrolling ships head for `tile` and nowhere else, or stay put. */
function patrolTo(tile?: number) {
  vi.spyOn(WarshipExecution.prototype, "randomTile").mockReturnValue(tile);
}

function placeShip(type: WarshipType, owner: Player, x: number, y: number) {
  const tile = game.ref(x, y);
  return owner.buildUnit(type, tile, { patrolTile: tile });
}

function buildShip(type: WarshipType, x: number = 8, y: number = 1): Unit {
  const ship = placeShip(type, player1, x, y);
  game.addExecution(new WarshipExecution(ship));
  return ship;
}

/** An enemy ship far south of the ship under test. It does nothing itself. */
function enemy(type: WarshipType = UnitType.Battleship): Unit {
  return placeShip(type, player2, 8, 15);
}

function distSquared(a: Unit, b: Unit) {
  return game.euclideanDistSquared(a.tile(), b.tile());
}

describe("Ship return fire", () => {
  beforeEach(async () => {
    await init();
    patrolRange = 100;
  });
  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("with short ranges", () => {
    beforeEach(() => {
      shrinkRanges();
      patrolTo(undefined);
    });

    test("a shell from a ship is recorded on the ship it hits", () => {
      const ship = placeShip(UnitType.Destroyer, player1, 8, 1);
      const attacker = enemy();
      game.addExecution(
        new ShellExecution(attacker.tile(), player2, attacker, ship),
      );

      executeTicks(game, 10);

      expect(ship.health()).toBeLessThan(ship.maxHealth());
      expect(ship.lastAttack()?.attacker).toBe(attacker);
      expect(ship.lastAttack()!.tick).toBeGreaterThan(50);
    });

    test("a shell from a defense post is not recorded", () => {
      const ship = placeShip(UnitType.Destroyer, player1, 8, 1);
      player2.conquer(game.ref(7, 1));
      const post = player2.buildUnit(UnitType.DefensePost, game.ref(7, 1), {});
      game.addExecution(new ShellExecution(post.tile(), player2, post, ship));

      executeTicks(game, 10);

      expect(ship.health()).toBeLessThan(ship.maxHealth());
      expect(ship.lastAttack()).toBeUndefined();
    });

    test("a sunk ship forgets its attacker", () => {
      const ship = placeShip(UnitType.Destroyer, player1, 8, 1);
      ship.recordAttacker(enemy());

      ship.delete();

      expect(ship.lastAttack()).toBeUndefined();
    });

    test("a Destroyer closes on the Battleship shelling it, then fires", () => {
      const ship = buildShip(UnitType.Destroyer);
      const attacker = enemy();
      game.addExecution(new WarshipExecution(attacker));
      vi.spyOn(attacker, "move").mockImplementation(() => {});
      for (let i = 0; i < 20 && ship.lastAttack() === undefined; i++) {
        game.executeNextTick();
      }
      expect(ship.lastAttack()?.attacker).toBe(attacker);

      let distance = distSquared(ship, attacker);
      while (distance > shipRange ** 2) {
        game.executeNextTick();
        expect(distSquared(ship, attacker)).toBeLessThan(distance);
        distance = distSquared(ship, attacker);
      }
      const addExecution = vi.spyOn(game, "addExecution");
      executeTicks(game, 2);

      expect(
        addExecution.mock.calls
          .flat()
          .some((e) => e instanceof ShellExecution && e["ownerUnit"] === ship),
      ).toBe(true);
    });

    test.each([UnitType.Warship, UnitType.Destroyer] as const)(
      "a %s closes on an attacker that outranges it",
      (type) => {
        const ship = buildShip(type);
        const attacker = enemy();
        executeTicks(game, 1);
        const before = distSquared(ship, attacker);

        ship.recordAttacker(attacker);
        executeTicks(game, 4);

        expect(distSquared(ship, attacker)).toBeLessThan(before);
      },
    );

    test("it never leaves its patrol area to reach an attacker", () => {
      patrolRange = 4;
      const ship = buildShip(UnitType.Destroyer);
      const home = ship.tile();
      const attacker = enemy();
      executeTicks(game, 1);

      for (let i = 0; i < 20; i++) {
        ship.recordAttacker(attacker);
        game.executeNextTick();
        expect(
          game.euclideanDistSquared(home, ship.tile()),
        ).toBeLessThanOrEqual(patrolRange ** 2);
      }

      // It went as far as it may, and holds there.
      expect(
        game.euclideanDistSquared(home, ship.tile()),
      ).toBeGreaterThanOrEqual((patrolRange - 1) ** 2);
      const held = ship.tile();
      ship.recordAttacker(attacker);
      executeTicks(game, 3);
      expect(ship.tile()).toBe(held);
    });

    test("a ship outside its patrol area keeps sailing back to it", () => {
      patrolRange = 4;
      const home = game.ref(8, 1);
      patrolTo(home);
      const ship = buildShip(UnitType.Destroyer, 8, 10);
      ship.updateWarshipState({ patrolTile: home });
      const attacker = enemy();
      executeTicks(game, 1);
      const before = game.euclideanDistSquared(home, ship.tile());

      ship.recordAttacker(attacker);
      executeTicks(game, 1);

      expect(game.euclideanDistSquared(home, ship.tile())).toBeLessThan(before);
    });

    test("a fresh move order wins over return fire for 50 ticks", () => {
      const newHome = game.ref(8, 1);
      patrolTo(newHome);
      const ship = buildShip(UnitType.Destroyer, 8, 8);
      const attacker = enemy();
      executeTicks(game, 1);
      ship.recordAttacker(attacker);
      game.addExecution(
        new MoveWarshipExecution(player1, [ship.id()], newHome),
      );
      // The ship ticks once more before the order is applied.
      executeTicks(game, 1);

      let distance = game.euclideanDistSquared(newHome, ship.tile());
      for (let i = 0; i < 50; i++) {
        ship.recordAttacker(attacker);
        game.executeNextTick();
        const next = game.euclideanDistSquared(newHome, ship.tile());
        expect(next).toBeLessThanOrEqual(distance);
        distance = next;
      }
      expect(ship.tile()).toBe(newHome);

      for (let i = 0; i < 5; i++) {
        ship.recordAttacker(attacker);
        game.executeNextTick();
      }
      expect(ship.tile()).not.toBe(newHome);
    });

    test("retreating Destroyers do not close in", () => {
      player1.conquer(game.ref(7, 0));
      player1.buildUnit(UnitType.Port, game.ref(7, 0), {});
      const ship = buildShip(UnitType.Destroyer, 8, 8);
      const attacker = enemy();
      executeTicks(game, 1);
      ship.modifyHealth(30 - ship.health());
      const before = distSquared(ship, attacker);

      ship.recordAttacker(attacker);
      executeTicks(game, 2);

      expect(ship.warshipState().state).not.toBe("patrolling");
      expect(distSquared(ship, attacker)).toBeGreaterThan(before);
    });

    test("docked ships do not close in", () => {
      player1.conquer(game.ref(7, 1));
      player1.buildUnit(UnitType.Port, game.ref(7, 1), {});
      const ship = buildShip(UnitType.Destroyer);
      const attacker = enemy();
      executeTicks(game, 1);
      ship.modifyHealth(30 - ship.health());
      executeTicks(game, 2);
      expect(ship.warshipState().state).toBe("docked");
      const docked = ship.tile();

      ship.recordAttacker(attacker);
      executeTicks(game, 3);

      expect(ship.tile()).toBe(docked);
    });

    test("Artillery does not close in", () => {
      const ship = buildShip(UnitType.Artillery);
      const attacker = enemy();
      executeTicks(game, 1);
      const start = ship.tile();

      ship.recordAttacker(attacker);
      executeTicks(game, 6);

      expect(ship.tile()).toBe(start);
    });

    test("patrol resumes 50 ticks after the last hit", () => {
      patrolRange = 4;
      const home = game.ref(8, 1);
      patrolTo(home);
      const ship = buildShip(UnitType.Destroyer);
      const attacker = enemy();
      executeTicks(game, 1);

      ship.recordAttacker(attacker);
      executeTicks(game, 50);
      expect(ship.tile()).not.toBe(home);

      executeTicks(game, 10);
      expect(ship.tile()).toBe(home);
    });

    test.each([
      ["sunk", (attacker: Unit) => attacker.delete()],
      [
        "docked",
        (attacker: Unit) => attacker.updateWarshipState({ state: "docked" }),
      ],
      ["allied", () => player1.createAllianceRequest(player2)!.accept()],
    ])("patrol resumes once the attacker is %s", (_, remove) => {
      patrolRange = 4;
      const home = game.ref(8, 1);
      patrolTo(home);
      const ship = buildShip(UnitType.Destroyer);
      const attacker = enemy();
      executeTicks(game, 1);
      ship.recordAttacker(attacker);
      executeTicks(game, 5);
      expect(ship.tile()).not.toBe(home);

      remove(attacker);
      executeTicks(game, 10);

      expect(ship.tile()).toBe(home);
    });
  });

  test("a snapshot round trip keeps the last attack", async () => {
    const ship = buildShip(UnitType.Destroyer);
    const attacker = enemy();
    executeTicks(game, 1);
    ship.recordAttacker(attacker);
    const { tick } = ship.lastAttack()!;

    const restored = await expectSnapshotRoundTrip(game, map, 0);

    const [restoredShip] = restored.units(UnitType.Destroyer);
    expect(restoredShip.lastAttack()?.tick).toBe(tick);
    expect(restoredShip.lastAttack()?.attacker).toBe(
      restored.units(UnitType.Battleship)[0],
    );
  });
});
