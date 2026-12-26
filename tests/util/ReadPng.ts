import fs from "node:fs";
import path from "node:path";
import { inflateSync } from "node:zlib";
import { expect } from "vitest";

const RESOURCES = path.resolve(__dirname, "../../resources");

/** RGBA rows of an 8-bit, non-interlaced RGBA PNG. */
export function readPng(file: string): number[][][] {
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
