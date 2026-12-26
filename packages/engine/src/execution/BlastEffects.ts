import { TileRef } from "@openfront/engine-api/game/GameMap";
import { Structures, UnitType } from "@openfront/engine-api/game/GameTypes";
import { GameUpdateType } from "@openfront/engine-api/game/GameUpdates";
import { NukeType } from "@openfront/engine-api/StatsSchemas";
import { NukeMagnitude } from "@openfront/engine-lib/configuration/Config";
import { listNukeBreakAlliance } from "@openfront/engine-lib/execution/NukeAlliance";
import { Game, Player, Unit } from "../game/Game";

// What an exploding bomb and an artillery strike have in common.

export const SPRITE_RADIUS = 16;

/**
 * Kills a player's troops, at home, attacking and at sea, for the tiles a
 * blast took from them. Call after the tiles are relinquished.
 */
export function applyBlastDeaths(
  mg: Game,
  nukeType: NukeType,
  player: Player,
  numImpactedTiles: number,
): void {
  const config = mg.config();
  const tilesBefore = player.numTilesOwned() + numImpactedTiles;
  const transportShips = player.units(UnitType.TransportShip);
  const transportShipTroops = new Map<Unit, number>();
  for (const unit of transportShips) {
    transportShipTroops.set(unit, unit.troops());
  }
  const outgoingAttacks = player.outgoingAttacks();
  const maxTroops = config.maxTroops(player);
  // nukeDeathFactor could compute the complete fallout in a single call instead
  for (let i = 0; i < numImpactedTiles; i++) {
    // Diminishing effect as each affected tile has been nuked
    const numTilesLeft = tilesBefore - i;
    player.removeTroops(
      config.nukeDeathFactor(
        nukeType,
        player.troops(),
        numTilesLeft,
        maxTroops,
      ),
    );
    for (const attack of outgoingAttacks) {
      const attackTroops = attack.troops();
      const deaths = config.nukeDeathFactor(
        nukeType,
        attackTroops,
        numTilesLeft,
        maxTroops,
      );
      attack.setTroops(attackTroops - deaths);
    }
    for (const unit of transportShips) {
      const unitTroops = transportShipTroops.get(unit) ?? unit.troops();
      const deaths = config.nukeDeathFactor(
        nukeType,
        unitTroops,
        numTilesLeft,
        maxTroops,
      );
      transportShipTroops.set(unit, Math.max(0, unitTroops - deaths));
    }
  }
  for (const [unit, troops] of transportShipTroops) {
    unit.setTroops(troops);
  }
}

/** Ends alliances and sours relations with everyone a blast is aimed at. */
export function breakAlliancesOverBlast(
  mg: Game,
  attacker: Player,
  playerIds: ReadonlySet<number>,
): void {
  // Automatically reject incoming alliance requests.
  for (const incoming of attacker.incomingAllianceRequests()) {
    if (playerIds.has(incoming.requestor().smallID())) {
      incoming.reject();
    }
  }

  for (const playerSmallId of playerIds) {
    const attackedPlayer = mg.playerBySmallID(playerSmallId);
    if (!attackedPlayer.isPlayer()) {
      continue;
    }

    // Resolves exploit of alliance breaking in which a pending alliance request
    // was accepted in the middle of a missile attack.
    const outgoingAllianceRequest = attackedPlayer
      .incomingAllianceRequests()
      .find((ar) => ar.requestor() === attacker);
    if (outgoingAllianceRequest) {
      outgoingAllianceRequest.reject();
      continue;
    }

    const alliance = attacker.allianceWith(attackedPlayer);
    if (alliance !== null) {
      attacker.breakAlliance(alliance);
    }
    if (attackedPlayer !== attacker) {
      attackedPlayer.updateRelation(attacker, -100);
    }
  }
}

/**
 * For a launch that may not betray anyone: the players it would break with, or
 * false, telling the client it was blocked, if a loyal ally is among them.
 * Null when there is no loyal ally to check.
 */
export function loyalBetrayalBreakSet(
  mg: Game,
  attacker: Player,
  target: TileRef,
  blast: { magnitude: NukeMagnitude; threshold: number },
): Set<number> | null | false {
  const loyalAllyIds = new Set(
    attacker
      .allies()
      .filter((a) => !a.isTraitor() && !a.isDisconnected())
      .map((a) => a.smallID()),
  );
  if (loyalAllyIds.size === 0) return null;
  const breakSet = listNukeBreakAlliance({
    game: mg,
    targetTile: target,
    ...blast,
  });
  for (const id of loyalAllyIds) {
    if (breakSet.has(id)) {
      mg.addUpdate({
        type: GameUpdateType.NukeLaunchBlocked,
        playerID: attacker.smallID(),
        tile: target,
      });
      return false;
    }
  }
  return breakSet;
}

/** Makes the client redraw the structures around a blast. */
export function redrawBuildings(
  mg: Game,
  center: TileRef,
  range: number,
): void {
  const rangeSquared = range * range;
  for (const unit of mg.units()) {
    if (
      Structures.has(unit.type()) &&
      mg.euclideanDistSquared(center, unit.tile()) < rangeSquared
    ) {
      unit.touch();
    }
  }
}
