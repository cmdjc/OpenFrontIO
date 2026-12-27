// @vitest-environment jsdom
/**
 * Land Artillery, the Coastal Battery and the artillery strike in the client:
 * menus, controls, settings, aiming, the reload bar and the scenario editor.
 */

import { GameType, UnitType } from "@openfront/engine-api/game/GameTypes";
import {
  Config,
  LAND_DEFENCE_MAX_LEVEL,
} from "@openfront/engine-lib/configuration/Config";
import { EventBus } from "@openfront/shared/EventBus";
import en from "../resources/lang/en.json";
import { DISABLEABLE_UNIT_OPTIONS } from "../src/client/components/GameConfigSettings";
import {
  BuildPreviewController,
  shouldPreserveGhostAfterBuild,
} from "../src/client/controllers/BuildPreviewController";
import { SoundEffectController } from "../src/client/controllers/SoundEffectController";
import { gameEffectApplies } from "../src/client/crowdcontrol/CrowdControlEffects";
import { flattenedBuildTable } from "../src/client/hud/layers/BuildMenu";
import "../src/client/hud/layers/UnitDisplay";
import type { UnitDisplay } from "../src/client/hud/layers/UnitDisplay";
import {
  highlightTypesForUnit,
  InputHandler,
} from "../src/client/InputHandler";
import { BarPass } from "../src/client/render/gl/passes/BarPass";
import { CrosshairPass } from "../src/client/render/gl/passes/CrosshairPass";
import { RangeCirclePass } from "../src/client/render/gl/passes/RangeCirclePass";
import { createRenderSettings } from "../src/client/render/gl/RenderSettings";
import type {
  GhostPreviewData,
  RendererConfig,
  UnitState,
} from "../src/client/render/types";
import { DocumentEditor } from "../src/client/scenario/DocumentEditor";
import { DISABLEABLE_UNITS } from "../src/client/scenario/editor/panels/SettingsPanel";
import { maxStructureLevel } from "../src/client/scenario/editor/panels/UnitsPanel";
import {
  newScenarioDocument,
  ScenarioDocumentSchema,
  serializeScenarioDocument,
  land,
} from "../src/client/scenario/ScenarioDocument";
import { unitClick } from "../src/client/scenario/UnitTool";
import { PlaySoundEffectEvent } from "../src/client/sound/Sounds";
import "../src/client/UserSettingModal";
import { KEYBINDS_KEY, UserSettings } from "../src/client/UserSettings";
import { DISABLED_UNIT_KEYS } from "../src/client/utilities/LobbySettingsSummary";

const ITEMS = [
  [UnitType.LandArtillery, "land_artillery", "buildLandArtillery"],
  [UnitType.CoastalBattery, "coastal_battery", "buildCoastalBattery"],
  [UnitType.ArtilleryStrike, "artillery_strike", "buildArtilleryStrike"],
] as const;
const BUILDINGS = ITEMS.slice(0, 2);

const rules = (disabledUnits: UnitType[] = []) =>
  new Config({ disabledUnits, gameType: GameType.Singleplayer } as any, false);

function bind(keybinds: Record<string, string>) {
  const settings = new UserSettings();
  settings.removeCached(KEYBINDS_KEY, false);
  settings.setKeybinds(
    Object.fromEntries(
      Object.entries(keybinds).map(([action, value]) => [
        action,
        { value, key: "" },
      ]),
    ),
  );
  return settings;
}

afterEach(() => {
  new UserSettings().removeCached(KEYBINDS_KEY, false);
  document.body.innerHTML = "";
  vi.unstubAllGlobals();
});

describe("build menu", () => {
  it.each(ITEMS)("has an entry for %s", (type, key) => {
    const item = flattenedBuildTable.find((i) => i.unitType === type);
    expect(item).toMatchObject({
      key: `unit_type.${key}`,
      description: `build_menu.desc.${key}`,
      countable: type !== UnitType.ArtilleryStrike,
    });
    expect(item!.icon).toMatch(/\.svg/);
    expect(en.build_menu.desc[key]).toBeTruthy();
    expect(en.unit_type[key]).toBeTruthy();
  });

  it("highlights the guns for a strike, and itself for a building", () => {
    expect(highlightTypesForUnit(UnitType.ArtilleryStrike)).toEqual([
      UnitType.LandArtillery,
    ]);
    expect(highlightTypesForUnit(UnitType.CoastalBattery)).toEqual([
      UnitType.CoastalBattery,
    ]);
  });
});

async function makeBar(
  disabled: UnitType[] = [],
  settings = new UserSettings(),
  guns = 0,
) {
  const bar = document.createElement("unit-display") as UnitDisplay;
  const config = rules(disabled);
  bar.game = {
    myPlayer: () => ({
      gold: () => 10_000_000n,
      isAlive: () => true,
      units: (t: UnitType) =>
        t === UnitType.LandArtillery ? Array(guns).fill({}) : [],
    }),
    inSpawnPhase: () => false,
    config: () => ({
      isUnitDisabled: (t: UnitType) => config.isUnitDisabled(t),
      gameConfig: () => ({}),
      userSettings: () => settings,
    }),
  } as any;
  bar.eventBus = new EventBus();
  bar.uiState = { ghostStructure: null, upgradeMultiplier: 1 } as any;
  document.body.appendChild(bar);
  bar.init();
  await bar.updateComplete;
  return bar;
}
const tile = (bar: UnitDisplay, name: string) =>
  bar.querySelector(`[data-unit="${name}"]`);

describe("build bar", () => {
  it("locks a strike until there is a Land Artillery", async () => {
    const locked = await makeBar();
    expect(
      tile(locked, "artillery_strike")!.querySelector("[data-unit-lock]"),
    ).not.toBeNull();
    document.body.innerHTML = "";
    const open = await makeBar([], new UserSettings(), 1);
    expect(
      tile(open, "artillery_strike")!.querySelector("[data-unit-lock]"),
    ).toBeNull();
  });

  it("hides the strike with the Land Artillery", async () => {
    const bar = await makeBar([UnitType.LandArtillery]);
    expect(tile(bar, "land_artillery")).toBeNull();
    expect(tile(bar, "artillery_strike")).toBeNull();
    expect(tile(bar, "coastal_battery")).not.toBeNull();
  });

  it.each(ITEMS)("shows the hotkey of %s once bound", async (...item) => {
    const [, key, action] = item;
    const bar = await makeBar([], bind({ [action]: "KeyV" }), 1);
    expect(tile(bar, key)!.textContent).toContain("V");
  });
});

describe("hotkeys", () => {
  function press(code: string, settings: UserSettings) {
    const uiState = {
      attackRatio: 20,
      ghostStructure: null as UnitType | null,
      rocketDirectionUp: true,
      upgradeMultiplier: 1,
    };
    const game = {
      inSpawnPhase: () => false,
      myPlayer: () => ({ isAlive: () => true }),
      config: () => ({
        gameConfig: () => ({}),
        userSettings: () => settings,
        isUnitDisabled: () => false,
      }),
    };
    const input = new InputHandler(
      game as any,
      uiState as any,
      document.createElement("canvas"),
      new EventBus(),
    );
    input.initialize();
    window.dispatchEvent(new KeyboardEvent("keydown", { code }));
    window.dispatchEvent(new KeyboardEvent("keyup", { code }));
    input.destroy();
    return uiState.ghostStructure;
  }

  it.each(ITEMS)("a bound key picks %s", (type, _key, action) => {
    expect(press("KeyV", bind({ [action]: "KeyV" }))).toBe(type);
  });

  it.each(ITEMS)("%s is unbound by default", (_type, _key, action) => {
    expect(new UserSettings().keybinds(false)[action]).toBeUndefined();
  });

  it.each(ITEMS)("%s can be rebound in settings", async (_t, key, action) => {
    const modal = document.createElement("user-setting") as any;
    document.body.appendChild(modal);
    await modal.updateComplete;
    modal.open({ tab: "keybinds" });
    await modal.updateComplete;
    const row = modal.querySelector(`setting-keybind[action="${action}"]`);
    expect(row).not.toBeNull();
    expect(en.user_setting).toHaveProperty(`build_${key}`);
  });
});

describe("settings", () => {
  it.each(BUILDINGS)("can disable %s", (type, key) => {
    const label = `unit_type.${key}`;
    expect(DISABLEABLE_UNIT_OPTIONS).toContainEqual({
      type,
      translationKey: label,
    });
    expect(DISABLEABLE_UNITS).toContainEqual([type, label]);
  });

  it.each(ITEMS)("names a disabled %s in the lobby summary", (type, key) => {
    expect(DISABLED_UNIT_KEYS[type]).toBe(`unit_type.${key}`);
  });

  it("disabling Land Artillery disables its strike", () => {
    const config = rules([UnitType.LandArtillery]);
    expect(config.isUnitDisabled(UnitType.ArtilleryStrike)).toBe(true);
    expect(rules().isUnitDisabled(UnitType.ArtilleryStrike)).toBe(false);
  });

  it.each(BUILDINGS)("crowd control counts a %s as a building", (type) => {
    const building = {
      type: () => type,
      isUnderConstruction: () => false,
      markedForDeletion: () => false,
    };
    const me = {
      units: (...types: UnitType[]) => (types.includes(type) ? [building] : []),
    };
    expect(gameEffectApplies("earthquake", me as any, {} as any, null)).toBe(
      true,
    );
  });
});

describe("sounds", () => {
  function play(type: UnitType, over: object = {}) {
    const bus = new EventBus();
    const played: string[] = [];
    bus.on(PlaySoundEffectEvent, (e) => played.push(e.effect));
    const me = {};
    const unit = {
      id: () => 1,
      type: () => type,
      owner: () => me,
      isActive: () => true,
      createdAt: () => 0,
      reachedTarget: () => false,
      hasTrainStation: () => false,
      ...over,
    };
    const controller = new SoundEffectController(
      {
        ticks: () => 0,
        unit: () => unit,
        myPlayer: () => me,
        updatesSinceLastTick: () => ({ 1: [{ id: 1 }] }),
      } as any,
      bus,
    );
    controller["handleUnit"](unit as any);
    return played;
  }

  it("cues each building, the launch and the impact", () => {
    expect(play(UnitType.LandArtillery)).toEqual(["silo-built"]);
    expect(play(UnitType.CoastalBattery)).toEqual(["build-defense-post"]);
    expect(play(UnitType.ArtilleryStrike)).toEqual(["atom-launch"]);
    expect(
      play(UnitType.ArtilleryStrike, {
        isActive: () => false,
        reachedTarget: () => true,
      }),
    ).toEqual(["atom-hit"]);
  });
});

// --- Aiming --------------------------------------------------------------

const W = 1000;
function gun(x: number, level = 1, over: object = {}) {
  return {
    isActive: () => true,
    isUnderConstruction: () => false,
    missileTimerQueue: () => [] as number[],
    level: () => level,
    tile: () => x,
    ...over,
  };
}

function aim(
  type: UnitType,
  {
    guns = [gun(10)],
    canUpgrade = false as number | false,
    allies = [] as object[],
    safety = 0,
  } = {},
) {
  const config = rules();
  const flashes: number[][] = [];
  const game = {
    ticks: () => 10,
    x: (t: number) => t % W,
    y: (t: number) => Math.floor(t / W),
    unit: () => guns[0],
    ownerID: () => 0,
    player: () => allies[0],
    config: () => config,
    myPlayer: () => ({
      smallID: () => 1,
      isAlive: () => true,
      gold: () => 10_000_000n,
      allies: () => allies,
      alliances: () =>
        allies.length ? [{ id: 1, other: "a", createdAt: 9 }] : [],
      units: (t: UnitType) => (t === UnitType.LandArtillery ? guns : []),
    }),
    anyUnitNearby: (
      _t: number,
      _r: number,
      _types: unknown,
      hit: (u: unknown) => boolean,
    ) => allies.some((owner) => hit({ owner: () => owner })),
    nearbyUnits: () =>
      allies.map((owner) => ({ unit: { owner: () => owner } })),
    forEachTileInCircle: () => {},
  };
  const emitted: any[] = [];
  const eventBus = new EventBus();
  vi.spyOn(eventBus, "emit").mockImplementation((e) => {
    emitted.push(e);
  });
  const controller = new BuildPreviewController(
    game as any,
    eventBus,
    { ghostStructure: type, upgradeMultiplier: 1 } as any,
    {} as any,
    {
      updateGhostPreview: () => {},
      updateNukeTrajectory: () => {},
      triggerBlockedFlash: (x: number, y: number) => flashes.push([x, y]),
    } as any,
    {
      cursorCostLabel: () => false,
      snapBuildPreview: () => false,
      nukeAllianceSafetyDuration: () => safety,
    } as any,
  ) as any;
  controller.ghostUnit = {
    buildableUnit: {
      type,
      canBuild: canUpgrade === false ? 500 : false,
      canUpgrade,
      cost: 1n,
      overlappingRailroads: [],
      ghostRailPaths: [],
    },
  };
  const preview = () =>
    controller.buildGhostPreviewData(500, "none") as GhostPreviewData;
  return { controller, preview, emitted, flashes };
}

const ally = {
  smallID: () => 2,
  isPlayer: () => true,
  isTraitor: () => false,
  isDisconnected: () => false,
};

describe("aiming preview", () => {
  it("draws a strike's blast and every loaded gun's reach", () => {
    const { preview } = aim(UnitType.ArtilleryStrike, {
      guns: [
        gun(10),
        gun(2030, 3),
        gun(40, 1, { missileTimerQueue: () => [5] }),
        // Level 2 with one reload: not full, yet not loaded either.
        gun(50, 2, { missileTimerQueue: () => [5] }),
        gun(60, 1, { isUnderConstruction: () => true }),
        gun(70, 1, { isActive: () => false }),
      ],
    });
    const data = preview();
    expect(data.rangeRadius).toBe(18);
    expect(data.launcherRanges).toEqual([
      { x: 10, y: 0, r: 150 },
      { x: 30, y: 2, r: 200 },
    ]);
  });

  it("draws a battery's range", () => {
    expect(aim(UnitType.CoastalBattery).preview().rangeRadius).toBe(130);
    expect(
      aim(UnitType.CoastalBattery).preview().launcherRanges,
    ).toBeUndefined();
  });

  it("draws a gun's reach, at the level an upgrade would give", () => {
    expect(aim(UnitType.LandArtillery).preview().rangeRadius).toBe(150);
    expect(
      aim(UnitType.LandArtillery, {
        guns: [gun(10, 2)],
        canUpgrade: 7,
      }).preview().rangeRadius,
    ).toBe(200);
  });

  it("draws the guns' reaches in the range circle pass", () => {
    const calls: number[][] = [];
    const gl = new Proxy({} as Record<string, unknown>, {
      get(_t, name) {
        if (name === "uniform1f") {
          return (_loc: unknown, v: number) => calls.push([v]);
        }
        return /^[A-Z0-9_]+$/.test(String(name)) ? 1 : () => ({});
      },
    }) as unknown as WebGL2RenderingContext;
    const pass = new RangeCirclePass(gl, createRenderSettings());
    pass.updateGhostPreview({
      radiusTileX: 1,
      radiusTileY: 1,
      rangeRadius: 18,
      rangeWarning: "none",
      launcherRanges: [{ x: 5, y: 5, r: 150 }],
    } as unknown as GhostPreviewData);
    pass.draw(new Float32Array(9));
    expect(calls.map(([r]) => r)).toEqual([150, 18]);
    calls.length = 0;
    pass.updateGhostPreview(null);
    pass.draw(new Float32Array(9));
    expect(calls).toEqual([]);
  });

  it("arcs a strike from the gun that would fire, ignoring SAMs", () => {
    const { controller } = aim(UnitType.ArtilleryStrike);
    const shown: any[] = [];
    controller.view.updateNukeTrajectory = (d: unknown) => shown.push(d);
    controller.game.width = () => W;
    controller.game.height = () => W;
    controller.game.isValidCoord = () => true;
    controller.game.isImpassable = () => false;
    controller.game.ref = (x: number, y: number) => y * W + x;

    controller.ghostUnit.buildableUnit.canBuild = 100 * W + 10;
    controller.updateNukeTrajectoryPreview(100 * W + 100, "none");
    controller.updateTrajectoryFrame(
      controller.nukeTrajectoryStatic,
      { x: 100.5, y: 100.5 },
      true,
    );
    expect(shown[shown.length - 1]).toMatchObject({
      p0x: 10,
      p0y: 100,
      p3x: 100,
      p3y: 100,
      p1y: 50,
      tSamIntercept: 1,
    });

    // No gun in reach: no arc.
    controller.ghostUnit.buildableUnit.canBuild = false;
    controller.updateNukeTrajectoryPreview(100 * W + 900, "none");
    expect(shown[shown.length - 1]).toBeNull();
  });

  it("keeps the strike ghost for the next shot", () => {
    expect(shouldPreserveGhostAfterBuild(UnitType.ArtilleryStrike)).toBe(true);
  });

  it("drops a strike ghost picked as the last gun falls", () => {
    const guns = [gun(10)];
    const { controller } = aim(UnitType.City, { guns });
    controller.wasAlive = true;
    controller.syncGhostState();
    guns.length = 0;
    controller.uiState.ghostStructure = UnitType.ArtilleryStrike;
    controller.syncGhostState();
    expect(controller.ghostUnit).toBeNull();
  });

  it("drops a strike ghost when the last gun goes", () => {
    const guns = [gun(10)];
    const { controller } = aim(UnitType.ArtilleryStrike, { guns });
    controller.wasAlive = true;
    controller.syncGhostState();
    expect(controller.ghostUnit).not.toBeNull();
    guns.length = 0;
    controller.syncGhostState();
    expect(controller.ghostUnit).toBeNull();
  });
});

describe("betrayal confirmation", () => {
  it("warns over an ally as a bomb does", () => {
    const { controller } = aim(UnitType.ArtilleryStrike, { allies: [ally] });
    expect(controller.syncRangeWarning(500)).toBe("traitor");
  });

  it("betrays only once the warning has been seen", () => {
    const { controller, emitted } = aim(UnitType.ArtilleryStrike, {
      allies: [ally],
    });
    controller.createStructure(500);
    expect(emitted[0]).toMatchObject({
      unit: UnitType.ArtilleryStrike,
      allowBetrayal: false,
    });

    controller.lastGhostData = {};
    controller.renderedWarning = "traitor";
    controller.renderedWarningUnitType = UnitType.ArtilleryStrike;
    controller.renderedWarningTileRef = 500;
    controller.ghostUnit = {
      buildableUnit: {
        type: UnitType.ArtilleryStrike,
        canBuild: 500,
        canUpgrade: false,
      },
    };
    emitted.length = 0;
    controller.createStructure(500);
    expect(emitted[0]).toMatchObject({ allowBetrayal: true });
  });

  it("blocks a first shot at a fresh ally", () => {
    const { controller, emitted, flashes } = aim(UnitType.ArtilleryStrike, {
      allies: [ally],
      safety: 100,
    });
    controller.createStructure(500);
    expect(emitted).toEqual([]);
    expect(flashes).toEqual([[500, 0]]);
  });

  it("shows the betrayal badge for a strike", () => {
    vi.stubGlobal("Image", class {});
    const gl = new Proxy({} as Record<string, unknown>, {
      get: (_t, name) => (/^[A-Z0-9_]+$/.test(String(name)) ? 1 : () => ({})),
    }) as unknown as WebGL2RenderingContext;
    const pass = new CrosshairPass(gl, createRenderSettings()) as any;
    pass.updateGhostPreview({
      ghostType: UnitType.ArtilleryStrike,
      rangeWarning: "traitor",
    });
    expect(pass.showBetrayalBadge).toBe(true);
  });
});

describe("reload bar", () => {
  const header = { mapWidth: 100 } as unknown as RendererConfig;
  function bars(queue: number[], level = 1) {
    const uploads: Float32Array[] = [];
    const gl = new Proxy({} as Record<string, unknown>, {
      get(_t, name) {
        if (name === "bufferSubData") {
          return (_a: number, _b: number, data: Float32Array) =>
            uploads.push(data.slice());
        }
        return /^[A-Z0-9_]+$/.test(String(name)) ? 1 : () => ({});
      },
    }) as unknown as WebGL2RenderingContext;
    const pass = new BarPass(gl, header, createRenderSettings(), rules());
    const unit = {
      id: 1,
      unitType: UnitType.LandArtillery,
      pos: 5050,
      isActive: true,
      markedForDeletion: false,
      underConstruction: false,
      missileTimerQueue: queue,
      level,
    } as unknown as UnitState;
    pass.updateBars(new Map(), new Map([[1, unit]]), 100);
    pass.draw(new Float32Array(9));
    return uploads;
  }

  it("fills while a Land Artillery reloads, at any level", () => {
    expect(bars([50])[0][2]).toBeCloseTo(0.25);
    expect(bars([50], 3)[0][2]).toBeCloseTo(0.25);
  });

  it("shows nothing once it is loaded", () => {
    expect(bars([])).toEqual([]);
  });
});

// --- Scenario editor -----------------------------------------------------

describe("scenario editor", () => {
  const SIZE = 100;
  // Water in column 0 only, so land at x > 20 is inland.
  const at = (x: number, y = 5) => y * SIZE + x;

  function setup() {
    const doc = newScenarioDocument("Test", SIZE, SIZE);
    const sent: any[] = [];
    const editor = new DocumentEditor(doc, (c) => sent.push(c));
    editor.apply({
      type: "add_nation",
      nation: {
        id: "WESTNAT1",
        name: "West",
        flag: null,
        troops: 1000,
        gold: 0,
        playable: false,
        team: null,
      },
    });
    const inland = Array.from({ length: SIZE * SIZE }, (_, t) => t).filter(
      (t) => t % SIZE > 0,
    );
    editor.apply({
      type: "set_terrain",
      tiles: inland,
      terrain: inland.map(() => land(5)),
    });
    editor.apply({
      type: "set_owner",
      tiles: [at(10), at(20), at(21), at(50)],
      owner: "WESTNAT1",
    });
    editor.commit();
    return { doc, editor, sent };
  }
  const battery = (tileRef: number, level = 1) => ({
    type: "place_structure" as const,
    structure: {
      type: UnitType.CoastalBattery as const,
      tile: tileRef,
      nation: "WESTNAT1",
      level,
    },
  });
  const click = (doc: any, tileRef: number, type: any, level = 1) =>
    unitClick(doc, tileRef, type, level, "WESTNAT1", () => 0);

  it("places a battery only within 20 tiles of water", () => {
    const { doc, editor } = setup();
    expect(click(doc, at(21), UnitType.CoastalBattery)).toBe("no_water");
    expect(en.scenario_editor.structure_no_water).toBeTruthy();
    expect(() => editor.apply(battery(at(21)))).toThrow("needs water");
    editor.apply(click(doc, at(20), UnitType.CoastalBattery) as any);
    expect(doc.structures).toHaveLength(1);
    const stored = JSON.parse(JSON.stringify(serializeScenarioDocument(doc)));
    stored.structures[0].tile = at(21);
    expect(() => ScenarioDocumentSchema.parse(stored)).toThrow("needs water");
  });

  it("removes a battery whose water is painted over, and undoes it", () => {
    const { doc, editor } = setup();
    editor.apply(battery(at(10)));
    editor.commit();
    const column = Array.from({ length: SIZE }, (_, y) => at(0, y));
    editor.apply({
      type: "set_terrain",
      tiles: column,
      terrain: column.map(() => land(5)),
    });
    editor.commit();
    expect(doc.structures).toEqual([]);
    editor.undo();
    expect(doc.structures.map((s) => s.tile)).toEqual([at(10)]);
  });

  it.each(BUILDINGS)("stops %s at level 5", (type) => {
    const { doc, editor } = setup();
    expect(LAND_DEFENCE_MAX_LEVEL).toBe(5);
    expect(maxStructureLevel(type as any)).toBe(5);
    expect(maxStructureLevel(UnitType.City)).toBe(100);
    expect(click(doc, at(10), type, 100)).toMatchObject({
      structure: { level: 5 },
    });
    const six = battery(at(10), 6);
    expect(() =>
      editor.apply({
        ...six,
        structure: { ...six.structure, type: type as any },
      }),
    ).toThrow("stops at level 5");
  });
});
