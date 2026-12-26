// @vitest-environment jsdom
/**
 * Artwork and map effects for the Destroyer, Battleship and Artillery: the
 * sprite files and atlas cells, and that each render pass treats them as ships.
 * The real passes run on a stub WebGL context.
 */

import { UnitType } from "@openfront/engine-api/game/GameTypes";
import type { Config } from "@openfront/engine-lib/configuration/Config";
import fs from "node:fs";
import path from "node:path";
import { inflateSync } from "node:zlib";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { OF_ICONS } from "../src/client/components/OfIcon";
import { shipClassIcons } from "../src/client/hud/layers/BuildMenu";
import { loadAllSprites } from "../src/client/hud/SpriteLoader";
import { BarPass } from "../src/client/render/gl/passes/BarPass";
import { CrosshairPass } from "../src/client/render/gl/passes/CrosshairPass";
import { FxSpritePass } from "../src/client/render/gl/passes/fx-pass/FxSpritePass";
import { PointLightPass } from "../src/client/render/gl/passes/PointLightPass";
import { UnitPass } from "../src/client/render/gl/passes/UnitPass";
import { createRenderSettings } from "../src/client/render/gl/RenderSettings";
import {
  ALL_UNIT_TYPES,
  type GhostPreviewData,
  type RendererConfig,
  type UnitState,
  UT_ARTILLERY,
  UT_BATTLESHIP,
  UT_DESTROYER,
  UT_WARSHIP,
} from "../src/client/render/types";

const RESOURCES = path.resolve(__dirname, "../resources");
const NEW_SHIPS = [
  ["destroyer", UT_DESTROYER, 600],
  ["battleship", UT_BATTLESHIP, 2500],
  ["artillery", UT_ARTILLERY, 600],
] as const;

/** RGBA rows of an 8-bit, non-interlaced RGBA PNG. */
function readPng(file: string): number[][][] {
  const data = fs.readFileSync(path.join(RESOURCES, file));
  const idat: Buffer[] = [];
  let width = 0;
  let height = 0;
  for (let i = 8; i < data.length;) {
    const length = data.readUInt32BE(i);
    const type = data.toString("latin1", i + 4, i + 8);
    const body = data.subarray(i + 8, i + 8 + length);
    if (type === "IHDR") {
      width = body.readUInt32BE(0);
      height = body.readUInt32BE(4);
      expect([body[8], body[9], body[12]]).toEqual([8, 6, 0]);
    }
    if (type === "IDAT") idat.push(body);
    i += 12 + length;
  }
  const raw = inflateSync(Buffer.concat(idat));
  const stride = width * 4;
  const pixels = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)];
    for (let x = 0; x < stride; x++) {
      const a = x >= 4 ? pixels[y * stride + x - 4] : 0;
      const b = y > 0 ? pixels[(y - 1) * stride + x] : 0;
      const c = x >= 4 && y > 0 ? pixels[(y - 1) * stride + x - 4] : 0;
      const p = a + b - c;
      const [pa, pb, pc] = [a, b, c].map((v) => Math.abs(p - v));
      const paeth = pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      const predicted = [0, a, b, (a + b) >> 1, paeth][filter];
      pixels[y * stride + x] = raw[y * (stride + 1) + 1 + x] + predicted;
    }
  }
  return Array.from({ length: height }, (_, y) =>
    Array.from({ length: width }, (_, x) => [
      ...pixels.subarray(y * stride + x * 4, y * stride + x * 4 + 4),
    ]),
  );
}

/** One character per pixel: its grey level, or "." when transparent. */
const greys = (rows: number[][][]) =>
  rows.map((row) => row.map(([r, , , a]) => (a === 0 ? "." : String(r))));

/** A stub context: records uploads and shader sources, ignores the rest. */
function stubGl() {
  const uploads: ArrayBufferView[] = [];
  const shaders: string[] = [];
  const gl = new Proxy({} as Record<string, unknown>, {
    get(_t, name) {
      if (name === "bufferSubData") {
        return (_target: number, _offset: number, data: Float32Array) =>
          uploads.push(data.slice());
      }
      if (name === "shaderSource") {
        return (_shader: unknown, source: string) => shaders.push(source);
      }
      return /^[A-Z0-9_]+$/.test(String(name)) ? 1 : () => ({});
    },
  }) as unknown as WebGL2RenderingContext;
  return { gl, uploads, shaders };
}

const header = {
  mapWidth: 100,
  mapHeight: 100,
  unitTypes: [...ALL_UNIT_TYPES],
} as unknown as RendererConfig;

const config = {
  msPerTick: () => 100,
  unitInfo: (type: UnitType) => ({
    maxHealth: {
      [UnitType.Warship]: 1000,
      [UnitType.Destroyer]: 600,
      [UnitType.Battleship]: 2500,
      [UnitType.Artillery]: 600,
    }[type as "Warship"],
  }),
  warshipVeterancyHealthBonus: () => 20,
} as unknown as Config;

function ship(unitType: string, extra: Partial<UnitState> = {}): UnitState {
  return {
    id: 1,
    unitType,
    ownerID: 1,
    pos: 5050,
    lastPos: 5050,
    isActive: true,
    reachedTarget: false,
    targetUnitId: null,
    retreating: false,
    health: null,
    veterancy: 0,
    waitTicks: 0,
    trainType: null,
    ...extra,
  } as unknown as UnitState;
}

class StubImage {
  static requested: string[] = [];
  crossOrigin = "";
  onload: (() => void) | null = null;
  set src(url: string) {
    StubImage.requested.push(url);
    queueMicrotask(() => this.onload?.());
  }
  decode() {
    return Promise.resolve();
  }
}

beforeEach(() => {
  StubImage.requested = [];
  vi.stubGlobal("Image", StubImage);
  vi.stubGlobal("createImageBitmap", async () => ({}));
});
afterEach(() => vi.unstubAllGlobals());

describe("ship class artwork", () => {
  const atlasColumns = 15;

  it.each(["unit-atlas", "unit-atlas-newyear"])(
    "%s has a cell for each new ship, matching its sprite",
    (name) => {
      const atlas = readPng(`atlases/${name}.png`);
      expect(atlas).toHaveLength(13);
      expect(atlas[0]).toHaveLength(13 * atlasColumns);
      NEW_SHIPS.forEach(([file], i) => {
        const left = (12 + i) * 13;
        const cell = greys(atlas.map((row) => row.slice(left, left + 13)));
        const sprite = greys(readPng(`sprites/${file}.png`));
        // The sprite sits in the middle of the cell. Its center accent is
        // grey 100 in the atlas, the band that blinks on retreat.
        for (let y = 0; y < 13; y++) {
          for (let x = 0; x < 13; x++) {
            const expected = sprite[y - 1]?.[x - 1] ?? ".";
            const actual = cell[y][x];
            if (actual === "100") expect(expected).toBe("180");
            else expect(actual).toBe(expected);
          }
        }
        expect(cell.flat()).toContain("100");
      });
    },
  );

  it("draws each sprite 11x11 in the three band greys", () => {
    for (const [file] of NEW_SHIPS) {
      const sprite = greys(readPng(`sprites/${file}.png`));
      expect(sprite).toHaveLength(11);
      for (const row of sprite) expect(row).toHaveLength(11);
      for (const grey of sprite.flat()) {
        expect([".", "180", "130", "70"]).toContain(grey);
      }
    }
  });

  it("gives each class a silhouette unlike the others and the warship", () => {
    const masks = ["warship", ...NEW_SHIPS.map(([file]) => file)].map((file) =>
      greys(readPng(`sprites/${file}.png`))
        .flat()
        .map((grey) => grey !== "."),
    );
    for (let i = 0; i < masks.length; i++) {
      for (let j = i + 1; j < masks.length; j++) {
        const differing = masks[i].filter((v, k) => v !== masks[j][k]);
        expect(differing.length).toBeGreaterThanOrEqual(25);
      }
    }
  });

  it("loads a HUD sprite for each class", async () => {
    await loadAllSprites();
    for (const [file] of NEW_SHIPS) {
      expect(StubImage.requested).toContainEqual(
        expect.stringContaining(`sprites/${file}.png`),
      );
    }
  });

  it("has a distinct icon for each class", () => {
    const urls = NEW_SHIPS.map(([, type]) => shipClassIcons[type]);
    const names = NEW_SHIPS.map(([file]) => OF_ICONS[file].file);
    expect(new Set(names).size).toBe(3);
    names.forEach((name, i) => {
      expect(name).not.toBe(OF_ICONS.warship.file);
      expect(urls[i]).toContain(`images/${name}`);
      const svg = fs.readFileSync(path.join(RESOURCES, "images", name), "utf8");
      expect(svg).toContain("<svg");
    });
  });
});

describe("ship classes on the map", () => {
  function drawShip(unit: UnitState) {
    const { gl, uploads, shaders } = stubGl();
    const pass = new UnitPass(
      gl,
      header,
      {} as WebGLTexture,
      {} as WebGLTexture,
      createRenderSettings(),
      config,
    );
    pass.updateUnits(new Map([[unit.id, unit]]), 1);
    const bytes = new Uint8Array((uploads[0] as Float32Array).buffer);
    return { column: bytes[12], flags: bytes[13], shaders };
  }

  it.each(NEW_SHIPS)("%s has its own atlas column", (_name, type) => {
    const column = 12 + NEW_SHIPS.findIndex(([, t]) => t === type);
    expect(drawShip(ship(type)).column).toBe(column);
  });

  it.each(NEW_SHIPS)("%s is tinted like a warship", (_name, type) => {
    for (const state of [{ retreating: true }, { targetUnitId: 7 }]) {
      const flags = drawShip(ship(type, state)).flags;
      expect(flags).toBe(drawShip(ship(UT_WARSHIP, state)).flags);
      expect(flags).not.toBe(0);
    }
  });

  it("keeps the train and warship cosmetics off the new ships", () => {
    const { shaders } = drawShip(ship(UT_WARSHIP));
    const frag = shaders.find((s) => s.includes("WARSHIP_COL"))!;
    expect(frag).toContain("#define WARSHIP_COL 2\n");
    expect(frag).toContain("#define TRAIN_LAST_COL 11\n");
    expect(frag).toContain("vAtlasCol < float(TRAIN_LAST_COL) + 0.1");
  });

  it.each(NEW_SHIPS)(
    "%s health bar is measured against its own max health",
    (_name, type, maxHealth) => {
      const { gl, uploads } = stubGl();
      const pass = new BarPass(gl, header, createRenderSettings(), config);
      const draw = (health: number, veterancy = 0) => {
        uploads.length = 0;
        const unit = ship(type, { health, veterancy });
        pass.updateBars(new Map([[1, unit]]), new Map(), 1);
        pass.draw(new Float32Array(9));
        return uploads as Float32Array[];
      };
      expect(draw(maxHealth / 2)[0][2]).toBeCloseTo(0.5);
      expect(draw(maxHealth)).toHaveLength(0);
      // A veteran's bonus is a share of its class's health.
      expect(draw(maxHealth * 0.6, 1)[0][2]).toBeCloseTo(0.5);
    },
  );

  it.each(NEW_SHIPS)("%s lights up like a warship", (_name, type) => {
    const light = (unitType: string) => {
      const { gl, uploads } = stubGl();
      const settings = createRenderSettings();
      const pass = new PointLightPass(
        gl,
        header,
        new Float32Array(64),
        settings,
        config,
      );
      pass.updateLights(new Map([[1, ship(unitType)]]));
      expect(uploads).toHaveLength(1);
      return settings.lightConfigs[unitType];
    };
    expect(light(type)).toEqual(light(UT_WARSHIP));
  });

  it.each(NEW_SHIPS)("%s placement shows the crosshair", (_name, type) => {
    const { gl } = stubGl();
    const drawArrays = vi.fn();
    const counting = new Proxy(gl, {
      get: (target, name) =>
        name === "drawArrays" ? drawArrays : Reflect.get(target, name),
    });
    const pass = new CrosshairPass(counting, createRenderSettings());
    pass.updateGhostPreview({
      ghostType: type,
      tileX: 1,
      tileY: 1,
      canBuild: true,
      canUpgrade: false,
    } as unknown as GhostPreviewData);
    pass.draw(new Float32Array(9));
    expect(drawArrays).toHaveBeenCalledTimes(1);
  });

  it.each(NEW_SHIPS)("%s sinks like a warship", (_name, type) => {
    const sink = (unitType: string) => {
      const pass = new FxSpritePass(
        stubGl().gl,
        header,
        createRenderSettings(),
        config,
      );
      const pushFx = vi.spyOn(pass, "pushFx");
      pass.spawnFxForUnit(
        { unitType, pos: 5050, reachedTarget: false } as never,
        0,
      );
      return pushFx.mock.calls;
    };
    expect(sink(type)).toEqual(sink(UT_WARSHIP));
    expect(sink(type)).toHaveLength(2);
  });
});
