import { TileRef } from "@openfront/engine-api/game/GameMap";
import {
  MessageType,
  Structures,
  UnitType,
} from "@openfront/engine-api/game/GameTypes";
import { listNukeBreakAlliance } from "@openfront/engine-lib/execution/NukeAlliance";
import {
  zPlayerRef,
  zRef,
  zTile,
} from "@openfront/engine-lib/snapshot/SnapshotType";
import { z } from "zod";
import { Execution, Game, Player, Unit } from "../game/Game";
import { PathFinding } from "../pathfinding/PathFinder";
import { PathStatus, SteppingPathFinder } from "../pathfinding/types";
import { execSnapshotType } from "../snapshot/ExecutionSnapshot";
import {
  AirPathFinderSchema,
  airPathFinderState,
  restoreAirPathFinder,
} from "../snapshot/PathfinderSnapshots";
import type {
  ExecRecord,
  SnapshotReader,
  SnapshotWriter,
} from "../snapshot/SnapshotContext";
import {
  applyBlastDeaths,
  breakAlliancesOverBlast,
  loyalBetrayalBreakSet,
  redrawBuildings,
  SPRITE_RADIUS,
} from "./BlastEffects";

/**
 * A shot bought for a Land Artillery: a shell, which nothing intercepts, flies
 * from the gun and flattens what it lands on, whoever owns it. Diplomacy and
 * troop losses follow the atom bomb.
 */
export class ArtilleryStrikeExecution implements Execution {
  private active = true;
  private mg: Game;
  private pathFinder: SteppingPathFinder<TileRef>;
  private shell: Unit | null = null;

  constructor(
    private player: Player,
    private dst: TileRef,
    private allowBetrayal: boolean = true,
  ) {}

  init(mg: Game, ticks: number): void {
    this.mg = mg;
    this.pathFinder = PathFinding.Air(mg);
  }

  tick(ticks: number): void {
    if (this.shell === null) {
      this.fire();
      return;
    }
    if (!this.shell.isActive()) {
      this.active = false;
      return;
    }
    for (let i = 0; i < 3; i++) {
      const result = this.pathFinder.next(this.shell.tile(), this.dst);
      if (result.status === PathStatus.COMPLETE) {
        this.detonate();
        this.shell.setReachedTarget();
        this.shell.delete(false);
        this.active = false;
        return;
      } else if (result.status === PathStatus.NEXT) {
        this.shell.move(result.node);
      }
    }
  }

  // The gun is only needed to launch: the shell flies on without it.
  private fire(): void {
    const spawn = this.player.canBuild(UnitType.ArtilleryStrike, this.dst);
    const gun = this.player
      .units(UnitType.LandArtillery)
      .find((u) => u.tile() === spawn);
    if (spawn === false || gun === undefined) {
      console.warn(`cannot fire an artillery strike`);
      this.active = false;
      return;
    }

    const radius = this.mg.config().artilleryStrikeRadius();
    const blast = {
      magnitude: { inner: radius, outer: radius },
      threshold: this.mg.config().nukeAllianceBreakThreshold(UnitType.AtomBomb),
    };
    const loyal = this.allowBetrayal
      ? null
      : loyalBetrayalBreakSet(this.mg, this.player, this.dst, blast);
    if (loyal === false) {
      this.active = false;
      return;
    }

    this.player.removeGold(
      this.mg.unitInfo(UnitType.ArtilleryStrike).cost(this.mg, this.player),
    );
    gun.launch();
    this.shell = this.player.buildUnit(UnitType.Shell, spawn, {});
    breakAlliancesOverBlast(
      this.mg,
      this.player,
      loyal ??
        listNukeBreakAlliance({
          game: this.mg,
          targetTile: this.dst,
          ...blast,
        }),
    );
  }

  private detonate(): void {
    const mg = this.mg;
    const radius = mg.config().artilleryStrikeRadius();

    const tilesPerPlayer = new Map<Player, number>();
    mg.forEachTileInCircle(this.dst, radius, (tile) => {
      const owner = mg.owner(tile);
      if (!owner.isPlayer()) return;
      owner.relinquish(tile);
      tilesPerPlayer.set(owner, (tilesPerPlayer.get(owner) ?? 0) + 1);
    });
    for (const [player, tiles] of tilesPerPlayer) {
      applyBlastDeaths(mg, UnitType.AtomBomb, player, tiles);
    }

    for (const unit of mg.units()) {
      if (
        Structures.has(unit.type()) &&
        mg.euclideanDistSquared(this.dst, unit.tile()) < radius * radius
      ) {
        // As with a nuke, a friend's building is not a kill.
        const friendly = this.player.isFriendly(unit.owner(), true);
        unit.delete(true, friendly ? undefined : this.player);
      }
    }
    redrawBuildings(mg, this.dst, radius + SPRITE_RADIUS);

    for (const player of tilesPerPlayer.keys()) {
      mg.displayMessage(
        "events_display.artillery_strike",
        MessageType.UNIT_DESTROYED,
        player.id(),
        undefined,
        { name: this.player.displayName() },
        undefined,
        this.player.id(),
      );
    }
  }

  isActive(): boolean {
    return this.active;
  }

  activeDuringSpawnPhase(): boolean {
    return false;
  }

  snapshot(w: SnapshotWriter): ExecRecord {
    return ArtilleryStrikeExecutionSnapshot.write({
      active: this.active,
      // mg and the pathfinder are both set by init.
      pathFinder:
        this.mg === undefined ? null : airPathFinderState(this.pathFinder),
      shell: w.unitOrNull(this.shell),
      player: w.player(this.player),
      dst: this.dst,
      allowBetrayal: this.allowBetrayal,
    });
  }

  restoreSnapshot(s: ArtilleryStrikeState, r: SnapshotReader): void {
    this.active = s.active;
    if (s.pathFinder !== null) {
      this.mg = r.game;
      this.pathFinder = restoreAirPathFinder(r.game, s.pathFinder);
    }
    this.shell = r.unitOrNull(s.shell);
    this.player = r.player(s.player);
    this.dst = s.dst;
    this.allowBetrayal = s.allowBetrayal;
  }
}

const ArtilleryStrikeStateSchema = z.object({
  active: z.boolean(),
  pathFinder: AirPathFinderSchema.nullable(),
  shell: zRef().nullable(),
  player: zPlayerRef(),
  dst: zTile(),
  allowBetrayal: z.boolean(),
});
type ArtilleryStrikeState = z.infer<typeof ArtilleryStrikeStateSchema>;

export const ArtilleryStrikeExecutionSnapshot = execSnapshotType({
  name: "ArtilleryStrike",
  version: 1,
  schema: ArtilleryStrikeStateSchema,
  cls: () => ArtilleryStrikeExecution,
});
