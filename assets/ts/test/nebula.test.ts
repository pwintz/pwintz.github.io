import { test } from "node:test";
import assert from "node:assert/strict";
import { assertClose } from "./helpers";
import { AmbientFlow, NebulaCloud, NebulaWake, blur, fractalNoise, vortexSpin, Vortex } from "../src/relativistic_flight/nebula";
import { seededRandom } from "../src/relativistic_flight/physics";

const bounds = { minX: -2000, minY: -2000, maxX: 2000, maxY: 2000 };

test("fractalNoise stays between 0 and 1 and repeats across its edges with wrap", () => {
  const n = fractalNoise(64, 64, [16, 8, 4], 0.6, seededRandom(1), true);
  assert.ok(n.every(v => v >= 0 && v <= 1));
  // With wrap, the last column runs smoothly into the first, as neighboring columns do.
  let across = 0;
  let within = 0;
  for (let j = 0; j < 64; j++) {
    across = Math.max(across, Math.abs(n[j * 64 + 63] - n[j * 64]));
    within = Math.max(within, Math.abs(n[j * 64 + 1] - n[j * 64]));
  }
  assert.ok(across < 2 * within + 0.01, `across the edge ${across}, between columns ${within}`);
  const m = fractalNoise(64, 64, [16, 8], 0.6, seededRandom(2));
  assert.ok(m.some(v => v > 0.6) && m.some(v => v < 0.4), "the values vary");
});

const emptySample = () => ({ warm: 0, cool: 0, warmTone: 0, coolTone: 0 });

test("NebulaCloud fades out toward its edges and is empty outside them", () => {
  const core = { minX: -500, minY: -500, maxX: 500, maxY: 500 };
  const cloud = new NebulaCloud(bounds, 20, core, 1500);
  const out = emptySample();
  cloud.sample(5000, 0, 20, out);
  assert.equal(out.warm + out.cool, 0, "outside the cloud");
  cloud.sample(1990, 1990, 20, out);
  assert.ok(out.warm + out.cool < 0.01, "near the corner, past the fade");
  // Somewhere in the core the gas glows.
  let most = 0;
  for (let x = -500; x <= 500; x += 50) {
    for (let y = -500; y <= 500; y += 50) {
      cloud.sample(x, y, 20, out);
      most = Math.max(most, out.warm + out.cool);
      for (const tone of [out.warmTone, out.coolTone]) assert.ok(tone >= 0 && tone <= 1, `tone ${tone}`);
    }
  }
  assert.ok(most > 0.2, `brightest ${most}`);
});

test("NebulaCloud has warm clouds and a cool glow, each in a range of colors", () => {
  const big = { minX: -6000, minY: -6000, maxX: 6000, maxY: 6000 };
  const cloud = new NebulaCloud(big, 40, { minX: -4000, minY: -4000, maxX: 4000, maxY: 4000 }, 1500);
  const out = emptySample();
  let warm = 0;
  let cool = 0;
  const warmTones: number[] = [];
  const coolTones: number[] = [];
  for (let x = -4000; x <= 4000; x += 100) {
    for (let y = -4000; y <= 4000; y += 100) {
      cloud.sample(x, y, 40, out);
      warm = Math.max(warm, out.warm);
      cool = Math.max(cool, out.cool);
      if (out.warm > 0.1) warmTones.push(out.warmTone);
      if (out.cool > 0.1) coolTones.push(out.coolTone);
    }
  }
  assert.ok(warm > 0.3 && cool > 0.2, `brightest warm ${warm}, cool ${cool}`);
  // Gold and orange clouds; cyan and green glow.
  assert.ok(Math.min(...warmTones) < 0.2 && Math.max(...warmTones) > 0.6, "warm tones vary");
  assert.ok(Math.min(...coolTones) < 0.2 && Math.max(...coolTones) > 0.6, "cool tones vary");
});

test("blur keeps flat grids flat and smooths a step", () => {
  const w = 40;
  const h = 30;
  const flat = new Float32Array(w * h).fill(0.7);
  blur(flat, w, h, 5).forEach(v => assertClose(v, 0.7, 1e-6));
  const step = new Float32Array(w * h);
  for (let j = 0; j < h; j++) for (let i = w / 2; i < w; i++) step[j * w + i] = 1;
  const soft = blur(step, w, h, 4);
  // Across the step, the values rise gradually, from 0 to 1, by no more than about 1/8 per cell.
  for (let i = 1; i < w; i++) {
    const rise = soft[10 * w + i] - soft[10 * w + i - 1];
    assert.ok(rise >= -1e-6 && rise < 0.15, `rise ${rise} at ${i}`);
  }
  assertClose(soft[10 * w], 0, 1e-6);
  assertClose(soft[10 * w + w - 1], 1, 1e-6);
  assert.deepEqual(blur(step, w, h, 0), step);
});

test("NebulaCloud shades smoothly between warm clouds and cool glow", () => {
  const cloud = new NebulaCloud({ minX: -3500, minY: -3500, maxX: 3500, maxY: 3500 }, 16,
    { minX: -2000, minY: -2000, maxX: 2000, maxY: 2000 }, 1500);
  const a = emptySample();
  const b = emptySample();
  let worst = 0;
  for (let x = -2000; x < 2000; x += 80) {
    for (let y = -2000; y < 2000; y += 80) {
      cloud.sample(x, y, 16, a);
      cloud.sample(x + 32, y, 16, b);
      if (a.warm + a.cool < 0.1 || b.warm + b.cool < 0.1) continue;
      worst = Math.max(worst, Math.abs(a.cool / (a.warm + a.cool) - b.cool / (b.warm + b.cool)));
    }
  }
  // 32 units apart, the share of cool glow changes by little.
  assert.ok(worst < 0.1, `largest change ${worst}`);
});

test("NebulaCloud blends smoothly between levels of detail", () => {
  const cloud = new NebulaCloud(bounds, 20, { minX: -500, minY: -500, maxX: 500, maxY: 500 }, 1500);
  const a = emptySample();
  const b = emptySample();
  for (const f of [30, 60, 120, 250]) {
    cloud.sample(130, -70, f, a);
    cloud.sample(130, -70, f * 1.01, b);
    const sa = a.warm + a.cool;
    const sb = b.warm + b.cool;
    assert.ok(Math.abs(sa - sb) < 0.02 * Math.max(0.05, sa), `footprint ${f}: ${sa} vs ${sb}`);
  }
});

test("AmbientFlow drifts the gas around a loop and back", () => {
  const flow = new AmbientFlow(bounds, 100, 90, 40);
  const p = { x: 0, y: 0 };
  const q = { x: 0, y: 0 };
  flow.drift(300, -200, 3, p);
  flow.drift(300, -200, 43, q);
  assertClose(p.x, q.x, 1e-9);
  assertClose(p.y, q.y, 1e-9);
  assert.ok(Math.hypot(p.x, p.y) < 1000, "a drift of about the amplitude");
});

test("NebulaWake.rotate turns the glow around the center", () => {
  const wake = new NebulaWake(bounds, 10, 1000);
  wake.light(100, 0, 100, 0, 15, 1);
  assert.ok(wake.glowAt(100, 0) > 0.5);
  // A quarter turn at the center falls off with distance, so use a wide eddy to turn (100, 0) by
  // about a quarter turn: exp(-100²/σ²) with σ = 1000 is 0.99.
  wake.rotate(0, 0, 1000, Math.PI / 2 / Math.exp(-0.01));
  assert.ok(wake.glowAt(0, 100) > 0.4, `glow moved to (0, 100): ${wake.glowAt(0, 100)}`);
  assert.ok(wake.glowAt(100, 0) < 0.05, "and left (100, 0)");
  // The gas now at (0, 100) came from (100, 0): D = (0, 100) − (100, 0).
  const s = { dx: 0, dy: 0, glow: 0 };
  wake.sample(0, 100, s);
  assertClose(s.dx, -100, 2);
  assertClose(s.dy, 100, 2);
});

test("NebulaWake glow fades and eddies die", () => {
  const wake = new NebulaWake(bounds, 10, 2);
  wake.light(-50, 0, 50, 0, 15, 1);
  const before = wake.glowAt(0, 0);
  wake.advance(2);
  assertClose(wake.glowAt(0, 0), before / Math.E, 1e-4);
  wake.shed(0, 0, 1, 0, 1, 20, 40, 3, 1);
  wake.shed(0, 0, 1, 0, -1, 20, 40, 3, 1);
  assert.equal(wake.vortices.length, 2);
  // Eddies on the left (+y) and the right spin opposite ways, and each drags the gas on the path
  // forward, along +x.
  assert.ok(wake.vortices[0].y > 0 && wake.vortices[1].y < 0);
  assert.equal(Math.sign(wake.vortices[0].turn), -Math.sign(wake.vortices[1].turn));
  const v = { x: 0, y: 0 };
  wake.velocity(0, 0, v);
  assert.ok(v.x > 0, `gas on the path is dragged along: ${v.x}`);
  wake.vortices.pop();
  wake.velocity(0, 0, v);
  assert.ok(v.x > 0, `by each eddy: ${v.x}`);
  for (let i = 0; i < 40; i++) wake.advance(0.05);
  assert.equal(wake.vortices.length, 0);
  wake.clear();
  assert.equal(wake.glowAt(0, 0), 0);
});

test("vortexSpin is strongest at birth and stops at the end of the eddy's life", () => {
  const v: Vortex = { x: 0, y: 0, sigma0: 10, turn: 2, age: 0, life: 4, wait: 0 };
  assertClose(vortexSpin(v), (3 * 2) / 4, 1e-12);
  v.age = 4;
  assert.equal(vortexSpin(v), 0);
});
