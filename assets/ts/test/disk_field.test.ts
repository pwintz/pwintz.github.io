import { test } from "node:test";
import assert from "node:assert/strict";
import { assertClose } from "./helpers";
import { DiskField, toneMap } from "../src/relativistic_flight/disk_field";

const out = { heat: 0, dens: 0 };
const zeros = (n: number) => new Float64Array(n);

test("DiskField starts uniform", () => {
  const f = new DiskField(3, 8, 50, 360);
  f.sample(5, 1, zeros(50), out);
  assert.equal(out.heat, 0);
  assert.equal(out.dens, 0);
});

test("DiskField.splat heats the point and conserves gas", () => {
  const f = new DiskField(3, 8, 100, 720);
  f.splat(5, 1, zeros(100), 0.3, 1, 0.5);
  f.sample(5, 1, zeros(100), out);
  assert.ok(out.heat > 0.8, `heat at the point ${out.heat}`);
  assert.ok(out.dens < -0.3, "gas pushed out of the middle");
  f.sample(5, 1 + 0.3 / 5 * 1.5, zeros(100), out);
  assert.ok(out.dens > 0, "gas piled up at the side");
  f.sample(5, 1 + Math.PI, zeros(100), out);
  assert.equal(out.heat, 0, "far side untouched");
  // The total change in gas, weighted by area (r dr dφ), is about zero.
  let total = 0;
  let scale = 0;
  for (let i = 0; i < f.nr; i++) {
    for (let j = 0; j < f.nphi; j++) {
      const v = f.dens[i * f.nphi + j] * f.rowRadius(i);
      total += v;
      scale += Math.abs(v);
    }
  }
  assert.ok(Math.abs(total) < 0.02 * scale, `net gas ${total} of ${scale}`);
});

test("DiskField wraps around the angle", () => {
  const f = new DiskField(3, 8, 100, 720);
  f.splat(5, 0, zeros(100), 0.3, 1, 0);
  f.sample(5, -0.01, zeros(100), out);
  const a = out.heat;
  f.sample(5, 2 * Math.PI - 0.01, zeros(100), out);
  assertClose(out.heat, a, 1e-6);
  assert.ok(a > 0.8);
});

test("DiskField moves with the gas: offsets carry the disturbance", () => {
  const f = new DiskField(3, 8, 100, 720);
  const offsets = new Float64Array(100);
  f.splat(5, 1, offsets, 0.3, 1, 0);
  // Later, every row's material angle has advanced by 0.5: the gas (and its heat) is now at 0.5.
  offsets.fill(0.5);
  f.sample(5, 0.5, offsets, out);
  assert.ok(out.heat > 0.8);
  f.sample(5, 1, offsets, out);
  assert.ok(out.heat < 0.01);
});

test("DiskField.decay scales each row", () => {
  const f = new DiskField(3, 8, 10, 36);
  f.heat.fill(1);
  f.dens.fill(1);
  const h = Float64Array.from({ length: 10 }, (_, i) => i / 10);
  f.decay(h, new Float64Array(10).fill(0.5));
  assertClose(f.heat[3 * 36 + 5], 0.3, 1e-6);
  assertClose(f.dens[7 * 36], 0.5, 1e-6);
});

test("roughen adds ripples that conserve gas on every ring", () => {
  const f = new DiskField(3, 8, 20, 360);
  let seed = 1;
  const random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  f.roughen(0.1, 12, random);
  let sumSq = 0;
  for (let i = 0; i < f.nr; i++) {
    let row = 0;
    for (let j = 0; j < f.nphi; j++) {
      row += f.dens[i * f.nphi + j];
      sumSq += f.dens[i * f.nphi + j] ** 2;
    }
    assert.ok(Math.abs(row / f.nphi) < 1e-6, `row ${i} mean ${row / f.nphi}`);
  }
  const std = Math.sqrt(sumSq / (f.nr * f.nphi));
  assert.ok(std > 0.05 && std < 0.2, `std ${std}`);
  assert.ok(f.heat.every(h => h === 0));
});

test("toneMap leaves dim light alone and compresses bright light below 1", () => {
  assert.equal(toneMap(0.3), 0.3);
  assert.equal(toneMap(0.6), 0.6);
  let prev = 0.6;
  for (const x of [0.7, 1, 2, 5, 8]) {
    const y = toneMap(x);
    assert.ok(y > prev && y < 1, `toneMap(${x}) = ${y}`);
    prev = y;
  }
  // No kink at the knee: the slope just above it is 1.
  assertClose((toneMap(0.6 + 1e-6) - 0.6) / 1e-6, 1, 1e-4);
});

test("swirl moves heat around without changing its total", () => {
  const f = new DiskField(3, 8, 100, 720);
  const off = new Float64Array(f.nr);
  f.splat(5.3, 0.1, off, 0.2, 1, 0.3);
  const total = (arr: Float32Array) => {
    let sum = 0;
    for (let i = 0; i < f.nr; i++) for (let j = 0; j < f.nphi; j++) sum += f.rowRadius(i) * arr[i * f.nphi + j];
    return sum;
  };
  const heatBefore = total(f.heat);
  const densBefore = total(f.dens);
  const before = Float32Array.from(f.heat);
  f.swirl(5, 0, off, 0.5, 1);
  assertClose(total(f.heat), heatBefore, 1e-3 * heatBefore);
  assert.ok(Math.abs(total(f.dens) - densBefore) < 1e-3 * heatBefore);
  let moved = 0;
  for (let n = 0; n < before.length; n++) moved += Math.abs(f.heat[n] - before[n]);
  assert.ok(moved > 0.1 * heatBefore / 5, `moved ${moved}`);
  assert.ok(f.heat.every(h => h >= 0));
});

test("swirl by no angle changes nothing", () => {
  const f = new DiskField(3, 8, 20, 90);
  const off = new Float64Array(f.nr);
  f.splat(5, 0, off, 0.5, 1, 0.3);
  const heat = Float32Array.from(f.heat);
  f.swirl(5, 0, off, 0.5, 0);
  assert.deepEqual(f.heat, heat);
});
