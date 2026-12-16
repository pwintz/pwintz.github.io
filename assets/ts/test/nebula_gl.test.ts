import { test } from "node:test";
import assert from "node:assert/strict";
import { mipChain, takeDirtyRuns } from "../src/relativistic_flight/nebula_gl";
import { NebulaCloud, NebulaWake, WAKE_TILE } from "../src/relativistic_flight/nebula";

test("mipChain halves each level, rounding down, to 1 × 1, averaging 2 × 2 blocks", () => {
  // A 5 × 3 texture with two channels: the first is i + 10 j, the second is 1 everywhere.
  const data = new Float32Array(5 * 3 * 2);
  for (let j = 0; j < 3; j++) {
    for (let i = 0; i < 5; i++) {
      data[(j * 5 + i) * 2] = i + 10 * j;
      data[(j * 5 + i) * 2 + 1] = 1;
    }
  }
  const levels = mipChain(data, 5, 3, 2);
  assert.deepEqual(levels.map(l => [l.w, l.h]), [[5, 3], [2, 1], [1, 1]]);
  assert.equal(levels[0].data, data);
  // The texels of level 1 average columns 0–1 and 2–3 of rows 0–1.
  assert.deepEqual(Array.from(levels[1].data), [5.5, 1, 7.5, 1]);
  // Level 2 averages them (repeating the last row, since level 1 has only one).
  assert.deepEqual(Array.from(levels[2].data), [6.5, 1]);
});

test("takeDirtyRuns finds each row's runs of marked tiles and clears the marks", () => {
  const dirty = new Uint8Array([
    1, 1, 0, 1,
    0, 0, 0, 0,
    0, 1, 1, 1,
  ]);
  assert.deepEqual(takeDirtyRuns(dirty, 4, 3), [
    { tj: 0, ti0: 0, ti1: 1 }, { tj: 0, ti0: 3, ti1: 3 }, { tj: 2, ti0: 1, ti1: 3 },
  ]);
  assert.ok(dirty.every(d => d === 0));
  assert.deepEqual(takeDirtyRuns(dirty, 4, 3), []);
});

test("NebulaWake marks the tiles its glow and eddies change", () => {
  const bounds = { minX: 0, minY: 0, maxX: 2000, maxY: 1000 };
  const wake = new NebulaWake(bounds, 10, 2);
  assert.equal(wake.tilesW, Math.ceil(200 / WAKE_TILE));
  assert.equal(wake.tilesH, Math.ceil(100 / WAKE_TILE));
  // A new wake is all marked, so that a copy starts out complete.
  assert.ok(wake.dirty.every(d => d === 1));
  wake.dirty.fill(0);
  // A short streak of glow near (1000, 500) changes only the tiles around it.
  wake.light(1000, 500, 1010, 500, 5, 1);
  const marked = (x: number, y: number) => wake.dirty[Math.floor(y / 10 / WAKE_TILE) * wake.tilesW + Math.floor(x / 10 / WAKE_TILE)];
  assert.equal(marked(1000, 500), 1);
  assert.equal(marked(100, 100), 0);
  wake.dirty.fill(0);
  // So does an eddy turning the gas.
  wake.rotate(200, 200, 20, 1);
  assert.equal(marked(200, 200), 1);
  assert.equal(marked(1000, 500), 0);
  // Clearing the wake changes every tile.
  wake.dirty.fill(0);
  wake.clear();
  assert.ok(wake.dirty.every(d => d === 1));
});

test("NebulaCloud's detail tile is square and has the levels it is smoothed over", () => {
  const cloud = new NebulaCloud({ minX: 0, minY: 0, maxX: 800, maxY: 800 }, 16, { minX: 200, minY: 200, maxX: 600, maxY: 600 }, 200);
  const tile = cloud.detailTile;
  assert.equal(tile.value.length, tile.w * tile.w);
  assert.ok(tile.levels > 1);
  assert.equal(tile.w >> (tile.levels - 1), 4);
});

test("NebulaWake keeps its stored glow small, changing only the tiles with glow in them", () => {
  const bounds = { minX: 0, minY: 0, maxX: 2000, maxY: 1000 };
  const wake = new NebulaWake(bounds, 10, 1);
  wake.light(1000, 500, 1010, 500, 5, 1);
  const before = wake.glowAt(1005, 500);
  wake.dirty.fill(0);
  // Over 8 glow lifetimes, the stored glow is scaled back down at least once (e⁸ > 1000).
  for (let k = 0; k < 80; k++) wake.advance(0.1);
  assert.ok(wake.glow.every(g => g < 2));
  const after = wake.glowAt(1005, 500);
  assert.ok(Math.abs(after / before - Math.exp(-8)) < 1e-3 * Math.exp(-8));
  const marked = (x: number, y: number) => wake.dirty[Math.floor(y / 10 / WAKE_TILE) * wake.tilesW + Math.floor(x / 10 / WAKE_TILE)];
  assert.equal(marked(1000, 500), 1);
  assert.equal(marked(100, 100), 0);
});
