import { UnitType } from "@openfront/engine-api/game/GameTypes";
import { assetUrl } from "@openfront/shared/AssetUrls";

/** Icons of the ship classes beyond the Warship. */
export const shipClassIcons = {
  [UnitType.Destroyer]: assetUrl("images/ShipDestroyerIconWhite.svg"),
  [UnitType.Battleship]: assetUrl("images/ShipBattleshipIconWhite.svg"),
  [UnitType.Artillery]: assetUrl("images/ShipArtilleryIconWhite.svg"),
};
