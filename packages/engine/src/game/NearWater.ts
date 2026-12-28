import { GameMap, TileRef } from "@openfront/engine-api/game/GameMap";

/**
 * Whether a land tile has water within `range`, for tiles within `spread` of
 * `center`. The water closest to a land tile is always on a shore, so only
 * those water tiles are kept.
 */
export function nearWaterTest(
  map: GameMap,
  center: TileRef,
  spread: number,
  range: number,
): (tile: TileRef) => boolean {
  const reach = spread + range;
  const cx = map.x(center);
  const cy = map.y(center);
  const shore: TileRef[] = [];
  let atShore = false;
  const checkLand = (n: TileRef) => {
    if (!map.isWater(n)) atShore = true;
  };
  for (let y = cy - reach; y <= cy + reach; y++) {
    for (let x = cx - reach; x <= cx + reach; x++) {
      if (!map.isValidCoord(x, y)) continue;
      const t = map.ref(x, y);
      if (!map.isWater(t)) continue;
      atShore = false;
      map.forEachNeighbor(t, checkLand);
      if (atShore) shore.push(t);
    }
  }
  const rangeSquared = range * range;
  return (tile) =>
    shore.some((w) => map.euclideanDistSquared(tile, w) <= rangeSquared);
}
