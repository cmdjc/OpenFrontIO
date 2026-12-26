// @vitest-environment jsdom
/**
 * Artwork and map effects for Land Artillery, the Coastal Battery and the
 * artillery strike's shell. The real passes run on a stub WebGL context.
 */

import { Structures, UnitType } from "@openfront/engine-api/game/GameTypes";
import type { Config } from "@openfront/engine-lib/configuration/Config";
import fs from "node:fs";
import path from "node:path";
import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import { OF_ICONS } from "../src/client/components/OfIcon";
import { BarPass } from "../src/client/render/gl/passes/BarPass";
import { FxSpritePass } from "../src/client/render/gl/passes/fx-pass/FxSpritePass";
import { preloadAtlasData } from "../src/client/render/gl/passes/name-pass/AtlasData";
import { PointLightPass } from "../src/client/render/gl/passes/PointLightPass";
import { StructureLevelPass } from "../src/client/render/gl/passes/StructureLevelPass";
import { StructurePass } from "../src/client/render/gl/passes/StructurePass";
import { UnitPass } from "../src/client/render/gl/passes/UnitPass";
import { createRenderSettings } from "../src/client/render/gl/RenderSettings";
import {
  ALL_UNIT_TYPES,
  type RendererConfig,
  STRUCTURE_TYPES,
  type UnitState,
  UT_ARTILLERY_STRIKE,
  UT_COASTAL_BATTERY,
  UT_DEFENSE_POST,
  UT_LAND_ARTILLERY,
  UT_SHELL,
} from "../src/client/render/types";
import { UNIT_ICONS } from "../src/client/scenario/editor/panels/UnitsPanel";
import { readPng } from "./util/ReadPng";

const RESOURCES = path.resolve(__dirname, "../resources");
const BUILDINGS = [
  [UT_LAND_ARTILLERY, 6],
  [UT_COASTAL_BATTERY, 7],
] as const;

/** A stub context: records instance uploads, ignores the rest. */
function stubGl() {
  const uploads: Float32Array[] = [];
  const gl = new Proxy({} as Record<string, unknown>, {
    get(_t, name) {
      if (name === "bufferSubData") {
        return (_target: number, _offset: number, data: Float32Array) =>
          uploads.push(data.slice());
      }
      return /^[A-Z0-9_]+$/.test(String(name)) ? 1 : () => ({});
    },
  }) as unknown as WebGL2RenderingContext;
  return { gl, uploads };
}

const header = {
  mapWidth: 100,
  mapHeight: 100,
  unitTypes: [...ALL_UNIT_TYPES],
} as unknown as RendererConfig;

const config = {
  msPerTick: () => 100,
  unitInfo: () => ({ constructionDuration: 100 }),
  deletionMarkDuration: () => 300,
  warshipVeterancyHealthBonus: () => 20,
} as unknown as Config;

function unit(unitType: string, extra: Partial<UnitState> = {}): UnitState {
  return {
    id: 1,
    unitType,
    ownerID: 1,
    pos: 5050,
    lastPos: 5050,
    isActive: true,
    reachedTarget: false,
    targetable: true,
    targetUnitId: null,
    retreating: false,
    markedForDeletion: false,
    underConstruction: false,
    constructionStartTick: null,
    missileTimerQueue: [],
    health: null,
    level: 1,
    veterancy: 0,
    waitTicks: 0,
    trainType: null,
    ...extra,
  } as unknown as UnitState;
}

const units = (u: UnitState) => new Map([[u.id, u]]);

// The level pass lays out digits with the glyph data the game fetches.
beforeAll(async () => {
  const json = fs.readFileSync(
    path.join(RESOURCES, "atlases/msdf-atlas.json"),
    "utf8",
  );
  vi.stubGlobal("fetch", async () => new Response(json));
  await preloadAtlasData();
});
beforeEach(() => {
  vi.stubGlobal(
    "Image",
    class {
      decode() {
        return Promise.resolve();
      }
    },
  );
});
afterEach(() => vi.unstubAllGlobals());

describe("land defence artwork", () => {
  it("has an icon for each building and for the strike", () => {
    const names = [
      "land-artillery",
      "coastal-battery",
      "artillery-strike",
    ] as const;
    const files = names.map((name) => OF_ICONS[name].file);
    const all = Object.values(OF_ICONS).map((icon) => icon.file);
    for (const file of files) {
      expect(all.filter((f) => f === file)).toHaveLength(1);
      const svg = fs.readFileSync(path.join(RESOURCES, "images", file), "utf8");
      expect(svg).toContain("<svg");
    }
    expect(UNIT_ICONS[UnitType.LandArtillery]).toBe("land-artillery");
    expect(UNIT_ICONS[UnitType.CoastalBattery]).toBe("coastal-battery");
  });

  it("draws a map icon for each building unlike every other", () => {
    const atlas = readPng("atlases/icon-atlas.png");
    expect(atlas).toHaveLength(64);
    expect(atlas[0]).toHaveLength(64 * 8);
    const masks = Array.from({ length: 8 }, (_, col) =>
      atlas.flatMap((row) =>
        row.slice(col * 64, (col + 1) * 64).map(([, , , a]) => a > 127),
      ),
    );
    for (const [, col] of BUILDINGS) {
      // White glyph on transparent, inside a clear margin.
      expect(masks[col].filter(Boolean).length).toBeGreaterThan(400);
      atlas.forEach((row, y) => {
        row.slice(col * 64, (col + 1) * 64).forEach(([r, g, b, a], x) => {
          if (a === 0) return;
          expect([r, g, b]).toEqual([255, 255, 255]);
          expect(x > 0 && x < 63 && y > 0 && y < 63).toBe(true);
        });
      });
      masks.forEach((other, i) => {
        if (i === col) return;
        const differing = other.filter((v, k) => v !== masks[col][k]);
        expect(differing.length).toBeGreaterThan(400);
      });
    }
  });
});

describe("land defences on the map", () => {
  it("lists every engine structure as a structure", () => {
    expect([...STRUCTURE_TYPES].sort()).toEqual([...Structures.types].sort());
    expect(UT_ARTILLERY_STRIKE).toBe(UnitType.ArtilleryStrike);
    for (const type of [...Structures.types, UnitType.ArtilleryStrike]) {
      expect(ALL_UNIT_TYPES).toContain(type);
    }
  });

  it.each(BUILDINGS)("%s is drawn from its own atlas column", (type, col) => {
    const settings = createRenderSettings();
    const { gl, uploads } = stubGl();
    const pass = new StructurePass(
      gl,
      header,
      {} as WebGLTexture,
      {} as WebGLTexture,
      settings,
    );
    pass.updateStructures(units(unit(type)));
    expect(uploads).toHaveLength(1);
    expect(uploads[0][4]).toBe(col);
    expect(settings.structure.shapes[type]).toBeDefined();
  });

  it.each(BUILDINGS)("%s shows its level", (type, col) => {
    const { gl, uploads } = stubGl();
    const pass = new StructureLevelPass(gl, header, createRenderSettings());
    pass.updateStructures(units(unit(type, { level: 3 })));
    expect(uploads).toHaveLength(1);
    // One digit: cursor, char code "3", atlas column.
    expect(uploads[0][3]).toBe("3".charCodeAt(0));
    expect(uploads[0][4]).toBe(col);
  });

  it.each(BUILDINGS)("%s shows construction progress", (type) => {
    const { gl, uploads } = stubGl();
    const pass = new BarPass(gl, header, createRenderSettings(), config);
    const building = unit(type, {
      underConstruction: true,
      constructionStartTick: 0,
    });
    pass.updateBars(new Map(), units(building), 25);
    pass.draw(new Float32Array(9));
    expect(uploads).toHaveLength(1);
    expect(uploads[0][2]).toBeCloseTo(0.25);
  });

  it.each(BUILDINGS)("%s is lit like other buildings", (type) => {
    const settings = createRenderSettings();
    const { gl, uploads } = stubGl();
    const pass = new PointLightPass(
      gl,
      header,
      new Float32Array(64),
      settings,
      config,
    );
    pass.updateLights(units(unit(type)));
    expect(uploads).toHaveLength(1);
    expect(settings.lightConfigs[type]).toEqual(
      settings.lightConfigs[UT_DEFENSE_POST],
    );
  });

  function effects(u: UnitState) {
    const pass = new FxSpritePass(
      stubGl().gl,
      header,
      createRenderSettings(),
      config,
    );
    const pushFx = vi.spyOn(pass, "pushFx");
    pass.spawnFxForUnit(u as never, 0);
    return pushFx.mock.calls;
  }

  it.each(BUILDINGS)("%s is destroyed like other buildings", (type) => {
    expect(effects(unit(type))).toEqual(effects(unit(UT_DEFENSE_POST)));
    expect(effects(unit(type))).toHaveLength(1);
  });

  it("flies a strike as a shell, drawn above structures", () => {
    const draw = (unitType: string) => {
      const { gl, uploads } = stubGl();
      const pass = new UnitPass(
        gl,
        header,
        {} as WebGLTexture,
        {} as WebGLTexture,
        createRenderSettings(),
        config,
      );
      pass.updateUnits(units(unit(unitType, { lastPos: 5048 })), 1);
      return uploads;
    };
    const strike = draw(UT_ARTILLERY_STRIKE);
    expect(strike).toEqual(draw(UT_SHELL));
    // Head at pos, tail at lastPos.
    expect([strike[0][0], strike[0][4]]).toEqual([50, 48]);
  });

  it("bursts a landed strike across its blast radius only", () => {
    const calls = effects(unit(UT_ARTILLERY_STRIKE, { reachedTarget: true }));
    expect(calls.length).toBeGreaterThan(4);
    const distances = calls.map(([x, y]) => Math.hypot(x - 50, y - 50));
    expect(Math.max(...distances)).toBeLessThanOrEqual(18);
    expect(Math.max(...distances)).toBeGreaterThan(9);
    expect(effects(unit(UT_ARTILLERY_STRIKE))).toHaveLength(0);
  });
});
