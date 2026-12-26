import { TileRef } from "@openfront/engine-api/game/GameMap";
import {
  MessageType,
  Structures,
  UnitType,
} from "@openfront/engine-api/game/GameTypes";
import {
  zInt,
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

const STRUCTURE_NAME_KEYS: Record<(typeof Structures.types)[number], string> = {
  [UnitType.City]: "unit_type.city",
  [UnitType.DefensePost]: "unit_type.defense_post",
  [UnitType.SAMLauncher]: "unit_type.sam_launcher",
  [UnitType.MissileSilo]: "unit_type.missile_silo",
  [UnitType.Port]: "unit_type.port",
  [UnitType.Factory]: "unit_type.factory",
  [UnitType.LandArtillery]: "unit_type.land_artillery",
  [UnitType.CoastalBattery]: "unit_type.coastal_battery",
};

/** An Artillery ship's shell, which destroys the building it was fired at. */
export class ArtilleryShellExecution implements Execution {
  private active = true;
  private pathFinder: SteppingPathFinder<TileRef>;
  private shell: Unit | undefined;
  private mg: Game;
  private destroyAtTick: number = -1;

  constructor(
    private spawn: TileRef,
    private _owner: Player,
    private ship: Unit,
    private target: Unit,
  ) {}

  init(mg: Game, ticks: number): void {
    this.pathFinder = PathFinding.Air(mg);
    this.mg = mg;
  }

  tick(ticks: number): void {
    this.shell ??= this._owner.buildUnit(UnitType.Shell, this.spawn, {});
    if (!this.shell.isActive()) {
      this.active = false;
      return;
    }
    if (
      !this.target.isActive() ||
      (this.destroyAtTick !== -1 && this.mg.ticks() >= this.destroyAtTick)
    ) {
      this.shell.delete(false);
      this.active = false;
      return;
    }

    // As with other shells, sinking the ship soon ends its shells.
    if (this.destroyAtTick === -1 && !this.ship.isActive()) {
      this.destroyAtTick = this.mg.ticks() + this.mg.config().shellLifetime();
    }

    for (let i = 0; i < 3; i++) {
      const result = this.pathFinder.next(
        this.shell.tile(),
        this.target.tile(),
      );
      if (result.status === PathStatus.COMPLETE) {
        this.active = false;
        this.hit();
        this.shell.setReachedTarget();
        this.shell.delete(false);
        return;
      } else if (result.status === PathStatus.NEXT) {
        this.shell.move(result.node);
      }
    }
  }

  // The building may have changed hands, or its owner made peace, since the
  // shell was fired.
  private hit(): void {
    const victim = this.target.owner();
    if (victim === this._owner || !this._owner.canAttackPlayer(victim, true)) {
      return;
    }
    const type = this.target.type() as keyof typeof STRUCTURE_NAME_KEYS;
    this.target.delete(true, this._owner);
    victim.updateRelation(this._owner, -100);
    this.mg.displayMessage(
      "events_display.artillery_destroyed",
      MessageType.UNIT_DESTROYED,
      victim.id(),
      undefined,
      { name: this._owner.displayName(), unit: STRUCTURE_NAME_KEYS[type] },
      this.target.id(),
      this._owner.id(),
    );
  }

  isActive(): boolean {
    return this.active;
  }
  activeDuringSpawnPhase(): boolean {
    return false;
  }

  snapshot(w: SnapshotWriter): ExecRecord {
    return ArtilleryShellExecutionSnapshot.write({
      active: this.active,
      // mg and the pathfinder are both set by init.
      pathFinder:
        this.mg === undefined ? null : airPathFinderState(this.pathFinder),
      shell: this.shell === undefined ? null : w.unit(this.shell),
      destroyAtTick: this.destroyAtTick,
      spawn: this.spawn,
      owner: w.player(this._owner),
      ship: w.unit(this.ship),
      target: w.unit(this.target),
    });
  }

  restoreSnapshot(s: ArtilleryShellState, r: SnapshotReader): void {
    this.active = s.active;
    if (s.pathFinder !== null) {
      this.mg = r.game;
      this.pathFinder = restoreAirPathFinder(r.game, s.pathFinder);
    }
    if (s.shell !== null) this.shell = r.unit(s.shell);
    this.destroyAtTick = s.destroyAtTick;
    this.spawn = s.spawn;
    this._owner = r.player(s.owner);
    this.ship = r.unit(s.ship);
    this.target = r.unit(s.target);
  }
}

const ArtilleryShellStateSchema = z.object({
  active: z.boolean(),
  pathFinder: AirPathFinderSchema.nullable(),
  shell: zRef().nullable(),
  destroyAtTick: zInt(),
  spawn: zTile(),
  owner: zPlayerRef(),
  ship: zRef(),
  target: zRef(),
});
type ArtilleryShellState = z.infer<typeof ArtilleryShellStateSchema>;

export const ArtilleryShellExecutionSnapshot = execSnapshotType({
  name: "ArtilleryShell",
  version: 1,
  schema: ArtilleryShellStateSchema,
  cls: () => ArtilleryShellExecution,
});
