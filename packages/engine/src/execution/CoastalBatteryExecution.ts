import { UnitType, Warships } from "@openfront/engine-api/game/GameTypes";
import {
  zInt,
  zPlayerRef,
  zRef,
} from "@openfront/engine-lib/snapshot/SnapshotType";
import { z } from "zod";
import { Execution, Game, Player, Unit } from "../game/Game";
import { execSnapshotType } from "../snapshot/ExecutionSnapshot";
import type {
  ExecRecord,
  SnapshotReader,
  SnapshotWriter,
} from "../snapshot/SnapshotContext";
import { ShellExecution } from "./ShellExecution";

const targetTypes = [UnitType.TransportShip, ...Warships.types] as const;

/** Runs a Coastal Battery: shells hostile ships, transports first. */
export class CoastalBatteryExecution implements Execution {
  private mg: Game;
  private active = true;

  // The owner the reload belongs to; a captor has to load its own shot.
  private owner: Player;
  private readyAtTick = 0;

  // Ships a shell that will sink them is already flying at.
  private alreadySentShell = new Set<Unit>();

  constructor(private battery: Unit) {
    this.owner = battery.owner();
  }

  init(mg: Game, ticks: number): void {
    this.mg = mg;
  }

  tick(ticks: number): void {
    if (!this.battery.isActive()) {
      this.active = false;
      return;
    }
    if (this.battery.isUnderConstruction()) {
      return;
    }
    if (this.owner !== this.battery.owner()) {
      this.owner = this.battery.owner();
      this.readyAtTick = this.mg.ticks() + this.reloadTicks();
    }
    if (this.mg.ticks() < this.readyAtTick) {
      return;
    }

    const target = this.findTarget();
    if (target === undefined) return;

    this.readyAtTick = this.mg.ticks() + this.reloadTicks();
    this.mg.addExecution(
      new ShellExecution(this.battery.tile(), this.owner, this.battery, target),
    );
    if (!target.hasHealth()) {
      this.alreadySentShell.add(target);
    }
  }

  private reloadTicks(): number {
    return this.mg.config().coastalBatteryReloadTicks(this.battery.level());
  }

  /** The nearest hostile transport in range, or else the nearest warship. */
  private findTarget(): Unit | undefined {
    const ships = this.mg
      .nearbyUnits(
        this.battery.tile(),
        this.mg.config().coastalBatteryRange(),
        targetTypes,
      )
      .filter(
        ({ unit }) =>
          unit.owner() !== this.owner &&
          this.owner.canAttackPlayer(unit.owner(), true) &&
          !this.alreadySentShell.has(unit),
      );
    ships.sort(
      (a, b) =>
        Number(a.unit.type() !== UnitType.TransportShip) -
          Number(b.unit.type() !== UnitType.TransportShip) ||
        a.distSquared - b.distSquared,
    );
    return ships[0]?.unit;
  }

  isActive(): boolean {
    return this.active;
  }

  activeDuringSpawnPhase(): boolean {
    return false;
  }

  snapshot(w: SnapshotWriter): ExecRecord {
    return CoastalBatteryExecutionSnapshot.write({
      active: this.active,
      initialized: this.mg !== undefined,
      battery: w.unit(this.battery),
      owner: w.player(this.owner),
      readyAtTick: this.readyAtTick,
      alreadySentShell: [...this.alreadySentShell].map((u) => w.unit(u)),
    });
  }

  restoreSnapshot(s: CoastalBatteryState, r: SnapshotReader): void {
    this.active = s.active;
    if (s.initialized) this.mg = r.game;
    this.battery = r.unit(s.battery);
    this.owner = r.player(s.owner);
    this.readyAtTick = s.readyAtTick;
    this.alreadySentShell = new Set(s.alreadySentShell.map((i) => r.unit(i)));
  }
}

const CoastalBatteryStateSchema = z.object({
  active: z.boolean(),
  initialized: z.boolean(),
  battery: zRef(),
  owner: zPlayerRef(),
  readyAtTick: zInt(),
  alreadySentShell: z.array(zRef()),
});
type CoastalBatteryState = z.infer<typeof CoastalBatteryStateSchema>;

export const CoastalBatteryExecutionSnapshot = execSnapshotType({
  name: "CoastalBattery",
  version: 1,
  schema: CoastalBatteryStateSchema,
  cls: () => CoastalBatteryExecution,
});
