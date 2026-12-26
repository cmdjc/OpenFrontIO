import { zRef } from "@openfront/engine-lib/snapshot/SnapshotType";
import { z } from "zod";
import { Execution, Game, Unit } from "../game/Game";
import { execSnapshotType } from "../snapshot/ExecutionSnapshot";
import type {
  ExecRecord,
  SnapshotReader,
  SnapshotWriter,
} from "../snapshot/SnapshotContext";

/**
 * Reloads a Land Artillery. A shot, or a capture, leaves the time in the gun's
 * missile timer queue; an ArtilleryStrikeExecution does the firing.
 */
export class LandArtilleryExecution implements Execution {
  private active = true;
  private mg: Game;

  constructor(private gun: Unit) {}

  init(mg: Game, ticks: number): void {
    this.mg = mg;
  }

  tick(ticks: number): void {
    if (!this.gun.isActive()) {
      this.active = false;
      return;
    }
    const firedAt = this.gun.missileTimerQueue()[0];
    if (
      firedAt !== undefined &&
      this.mg.ticks() - firedAt >= this.mg.config().landArtilleryReload()
    ) {
      this.gun.reloadMissile();
    }
  }

  isActive(): boolean {
    return this.active;
  }

  activeDuringSpawnPhase(): boolean {
    return false;
  }

  snapshot(w: SnapshotWriter): ExecRecord {
    return LandArtilleryExecutionSnapshot.write({
      active: this.active,
      initialized: this.mg !== undefined,
      gun: w.unit(this.gun),
    });
  }

  restoreSnapshot(s: LandArtilleryState, r: SnapshotReader): void {
    this.active = s.active;
    if (s.initialized) this.mg = r.game;
    this.gun = r.unit(s.gun);
  }
}

const LandArtilleryStateSchema = z.object({
  active: z.boolean(),
  initialized: z.boolean(),
  gun: zRef(),
});
type LandArtilleryState = z.infer<typeof LandArtilleryStateSchema>;

export const LandArtilleryExecutionSnapshot = execSnapshotType({
  name: "LandArtillery",
  version: 1,
  schema: LandArtilleryStateSchema,
  cls: () => LandArtilleryExecution,
});
