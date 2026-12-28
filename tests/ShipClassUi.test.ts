// @vitest-environment jsdom
/**
 * The Destroyer, Battleship and Artillery in the client: menus, controls,
 * settings and the scenario document.
 */

import { UnitType, Warships } from "@openfront/engine-api/game/GameTypes";
import { EventBus } from "@openfront/shared/EventBus";
import { render } from "lit";
import en from "../resources/lang/en.json";
import { DISABLEABLE_UNIT_OPTIONS } from "../src/client/components/GameConfigSettings";
import { HoverHighlightController } from "../src/client/controllers/HoverHighlightController";
import { SoundEffectController } from "../src/client/controllers/SoundEffectController";
import { WarshipSelectionController } from "../src/client/controllers/WarshipSelectionController";
import { flattenedBuildTable } from "../src/client/hud/layers/BuildMenu";
import { COLUMN_DEFS } from "../src/client/hud/layers/lib/StatsColumns";
import { PlayerInfoOverlay } from "../src/client/hud/layers/PlayerInfoOverlay";
import "../src/client/hud/layers/UnitDisplay";
import type { UnitDisplay } from "../src/client/hud/layers/UnitDisplay";
import {
  highlightTypesForUnit,
  InputHandler,
  UnitSelectionEvent,
  WarshipSelectionBoxCompleteEvent,
} from "../src/client/InputHandler";
import { DocumentEditor } from "../src/client/scenario/DocumentEditor";
import { DISABLEABLE_UNITS } from "../src/client/scenario/editor/panels/SettingsPanel";
import {
  UNIT_NAMES,
  unitTypes,
} from "../src/client/scenario/editor/panels/UnitsPanel";
import {
  newScenarioDocument,
  ScenarioDocumentSchema,
  serializeScenarioDocument,
} from "../src/client/scenario/ScenarioDocument";
import { replayDocument } from "../src/client/scenario/ScenarioReplay";
import { unitClick } from "../src/client/scenario/UnitTool";
import { PlaySoundEffectEvent } from "../src/client/sound/Sounds";
import "../src/client/UserSettingModal";
import { KEYBINDS_KEY, UserSettings } from "../src/client/UserSettings";
import { DISABLED_UNIT_KEYS } from "../src/client/utilities/LobbySettingsSummary";

const CLASSES = [
  [UnitType.Destroyer, "destroyer", "buildDestroyer"],
  [UnitType.Battleship, "battleship", "buildBattleship"],
  [UnitType.Artillery, "artillery", "buildArtillery"],
] as const;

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
});

describe("build menu", () => {
  it.each(CLASSES)("has an entry for %s", (type, key) => {
    const item = flattenedBuildTable.find((i) => i.unitType === type);
    expect(item).toMatchObject({
      key: `unit_type.${key}`,
      description: `build_menu.desc.${key}`,
      countable: true,
    });
  });

  it.each(CLASSES)("highlights ports for %s", (type) => {
    expect(highlightTypesForUnit(type)).toEqual([UnitType.Port]);
  });
});

function makeBar(disabled: UnitType[], settings: UserSettings) {
  const bar = document.createElement("unit-display") as UnitDisplay;
  bar.game = {
    myPlayer: () => ({
      gold: () => 0n,
      isAlive: () => true,
      units: () => [],
    }),
    inSpawnPhase: () => false,
    config: () => ({
      isUnitDisabled: (t: UnitType) => disabled.includes(t),
      gameConfig: () => ({}),
      userSettings: () => settings,
    }),
  } as any;
  bar.eventBus = new EventBus();
  bar.uiState = { ghostStructure: null, upgradeMultiplier: 1 } as any;
  document.body.appendChild(bar);
  bar.init();
  return bar;
}

describe("build bar", () => {
  it("leaves out a disabled class", async () => {
    const bar = makeBar([UnitType.Battleship], new UserSettings());
    await bar.updateComplete;
    expect(bar.querySelector('[data-unit="destroyer"]')).not.toBeNull();
    expect(bar.querySelector('[data-unit="battleship"]')).toBeNull();
  });

  it("shows a class's hotkey once bound", async () => {
    const bar = makeBar([], bind({ buildDestroyer: "KeyV" }));
    (bar as any).keybinds = new UserSettings().parsedUserKeybinds();
    bar.requestUpdate();
    await bar.updateComplete;
    expect(bar.querySelector('[data-unit="destroyer"]')!.textContent).toContain(
      "V",
    );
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

  it.each(CLASSES)("a bound key picks %s", (type, _key, action) => {
    expect(press("KeyV", bind({ [action]: "KeyV" }))).toBe(type);
  });

  it.each(CLASSES)("%s is unbound by default", (_type, _key, action) => {
    expect(new UserSettings().keybinds(false)[action]).toBeUndefined();
    expect(press("", new UserSettings())).toBeNull();
  });

  it.each(CLASSES)("%s can be rebound in settings", async (_t, key, action) => {
    const modal = document.createElement("user-setting") as any;
    document.body.appendChild(modal);
    await modal.updateComplete;
    modal.open({ tab: "keybinds" });
    await modal.updateComplete;
    const row = modal.querySelector(`setting-keybind[action="${action}"]`);
    expect(row).not.toBeNull();
    await row!.updateComplete;
    expect(row.querySelector('[role="button"]').textContent.trim()).toBe(
      "common.none",
    );
    expect(en.user_setting).toHaveProperty(`build_${key}`);
  });
});

function unit(id: number, type: UnitType, x: number, owner: object) {
  return {
    id: () => id,
    type: () => type,
    tile: () => x,
    owner: () => owner,
    isActive: () => true,
  };
}

describe("a mixed fleet", () => {
  const me = {};
  const fleet = [UnitType.Warship, ...CLASSES.map(([t]) => t)].map((t, i) =>
    unit(i + 1, t, i, me),
  );
  const all = [
    ...fleet,
    unit(8, UnitType.TradeShip, 1, me),
    unit(9, UnitType.Destroyer, 1, {}),
  ];
  const game = {
    myPlayer: () => me,
    units: (...types: UnitType[]) =>
      all.filter((u) => types.includes(u.type())),
    x: (t: number) => t,
    y: () => 0,
    manhattanDist: (a: number, b: number) => Math.abs(a - b),
    isWater: () => true,
  };

  function select(run: (bus: EventBus) => void) {
    const bus = new EventBus();
    const events: UnitSelectionEvent[] = [];
    bus.on(UnitSelectionEvent, (e) => events.push(e));
    const controller = new WarshipSelectionController(
      game as any,
      bus,
      { worldToScreenCoordinates: (c: any) => ({ x: c.x, y: c.y }) } as any,
      { setSelectedUnits: () => {} } as any,
    );
    run(bus);
    return { controller, events };
  }

  it("is box-selected whole", () => {
    const { events } = select((bus) => {
      const c = new WarshipSelectionController(
        game as any,
        bus,
        { worldToScreenCoordinates: (w: any) => ({ x: w.x, y: w.y }) } as any,
        { setSelectedUnits: () => {} } as any,
      );
      c["onSelectionBoxComplete"](
        new WarshipSelectionBoxCompleteEvent(-1, -1, 10, 10),
      );
    });
    expect(events[events.length - 1].units.map((u) => u.id())).toEqual([
      1, 2, 3, 4,
    ]);
  });

  it("is selected whole by select-all", () => {
    const { controller, events } = select(() => {});
    controller["onSelectAllWarships"]();
    expect(events[events.length - 1].units.map((u) => u.id())).toEqual([
      1, 2, 3, 4,
    ]);
  });

  it.each(CLASSES)("lets a click pick a lone %s", (type) => {
    const { controller } = select(() => {});
    expect(
      controller["findWarshipsNearCell"](
        fleet.findIndex((u) => u.type() === type),
      ).length,
    ).toBeGreaterThan(0);
    expect(
      controller["findWarshipsNearCell"](
        fleet.findIndex((u) => u.type() === type),
      )[0].type(),
    ).toBe(type);
  });
});

describe("feedback", () => {
  it.each(CLASSES)("plays the ship sound when %s is built", (type) => {
    const bus = new EventBus();
    const played: string[] = [];
    bus.on(PlaySoundEffectEvent, (e) => played.push(e.effect));
    const me = {};
    const built = { ...unit(1, type, 0, me), createdAt: () => 0 };
    const controller = new SoundEffectController(
      {
        ticks: () => 0,
        unit: () => built,
        myPlayer: () => me,
        updatesSinceLastTick: () => ({ 1: [{ id: 1 }] }),
      } as any,
      bus,
    );
    controller["onCreated"](built as any);
    expect(played).toEqual(["build-warship"]);
  });

  it.each(CLASSES)("highlights the owner of a hovered %s", (type) => {
    const ship = unit(1, type, 0, { smallID: () => 7 });
    const setHighlightOwner = vi.fn();
    const controller = new HoverHighlightController(
      {
        isValidCoord: () => true,
        ref: () => 0,
        isLand: () => false,
        units: (...types: UnitType[]) => (types.includes(type) ? [ship] : []),
        euclideanDistSquared: () => 0,
      } as any,
      new EventBus(),
      {
        screenToWorldCoordinatesFloat: () => ({ x: 0, y: 0 }),
        screenToWorldCoordinates: () => ({ x: 0, y: 0 }),
      } as any,
      { setMouseWorldPos: vi.fn(), setHighlightOwner } as any,
    );
    controller["navalHighlightEnabled"] = () => true;
    controller["onMouseMove"]({ x: 0, y: 0 } as any);
    expect(setHighlightOwner).toHaveBeenCalledWith(7);
  });

  it("counts every class in the leaderboard's warship column", () => {
    const column = COLUMN_DEFS.find((c) => c.id === "warships")!;
    const player = {
      totalUnitLevels: (t: UnitType) => (Warships.has(t) ? 1 : 0),
    };
    expect(column.value!(player as any, {} as any)).toBe(4);
  });

  it.each(CLASSES)("shows a hovered %s on the water", (type) => {
    const overlay = new PlayerInfoOverlay();
    const ship = unit(1, type, 0, {});
    overlay.game = {
      isValidCoord: () => true,
      ref: () => 1,
      owner: () => ({ isPlayer: () => false }),
      isLand: () => false,
      units: (...types: UnitType[]) => (types.includes(type) ? [ship] : []),
      x: () => 0,
      y: () => 0,
    } as any;
    overlay.transform = {
      screenToWorldCoordinates: () => ({ x: 0, y: 0 }),
    } as any;
    overlay.maybeShow(0, 0);
    expect((overlay as any).unit).toBe(ship);
  });

  it.each(CLASSES)("counts an owned %s in the player overlay", (type) => {
    const overlay = new PlayerInfoOverlay();
    overlay.game = { config: () => ({ isUnitDisabled: () => false }) } as any;
    const host = document.createElement("div");
    const player = {
      totalUnitLevels: (t: UnitType) => (t === type ? 3 : 0),
    };
    render(overlay["renderShipClassCounts"](player as any), host);
    expect(host.textContent!.trim()).toBe("3");
    expect(host.querySelectorAll("img")).toHaveLength(1);
  });
});

describe("settings", () => {
  it.each(CLASSES)("can disable %s", (type, key) => {
    const label = `unit_type.${key}`;
    expect(DISABLEABLE_UNIT_OPTIONS).toContainEqual({
      type,
      translationKey: label,
    });
    expect(DISABLEABLE_UNITS).toContainEqual([type, label]);
    expect(DISABLED_UNIT_KEYS[type]).toBe(label);
  });
});

describe("scenario editor", () => {
  const W = 100;
  const water = 5;
  function setup() {
    const doc = newScenarioDocument("Test", W, W);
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
    return { doc, editor, sent };
  }
  const place = (doc: any, type: any, tile = water) =>
    unitClick(doc, tile, type, 1, "WESTNAT1", () => 0);

  it.each(CLASSES)("places a %s and keeps its class", (type, key) => {
    const { doc, editor, sent } = setup();
    expect(UNIT_NAMES[type]).toBe(`unit_type.${key}`);
    expect(unitTypes({} as any, doc)).toContain(type);
    const edit = place(doc, type);
    expect(edit).toEqual({
      type: "place_warship",
      warship: { nation: "WESTNAT1", tile: water, shipType: type },
    });
    editor.apply(edit as any);
    const command = {
      type: "place_warship",
      nation: "WESTNAT1",
      tile: water,
      shipType: type,
    };
    expect(sent[sent.length - 1]).toEqual(command);

    const stored = ScenarioDocumentSchema.parse(
      JSON.parse(JSON.stringify(serializeScenarioDocument(doc))),
    );
    expect(stored.warships).toEqual(doc.warships);
    const replayed: any[] = [];
    replayDocument(doc, (c) => replayed.push(c));
    expect(replayed).toContainEqual(command);
    expect(place(doc, type)).toMatchObject({ type: "remove_warship" });
  });

  it.each(CLASSES)("drops and restores %s when disabled", (type) => {
    const { doc, editor } = setup();
    editor.apply(place(doc, type) as any);
    editor.apply(place(doc, UnitType.Warship, water + 1) as any);
    editor.commit();
    const config = doc.config;
    editor.apply({
      type: "set_config",
      config: { ...config, disabledUnits: [type] },
    });
    editor.commit();
    expect(doc.warships.map((w) => w.tile)).toEqual([water + 1]);
    expect(unitTypes({} as any, doc)).not.toContain(type);
    expect(place(doc, type, water + 2)).toBe("disabled");
    expect(() =>
      editor.apply({
        type: "place_warship",
        warship: { nation: "WESTNAT1", tile: water, shipType: type },
      }),
    ).toThrow(`${type} is disabled`);
    editor.undo();
    expect(doc.warships).toHaveLength(2);
  });
});
