import { test } from "node:test";
import assert from "node:assert/strict";
import { assertClose } from "./helpers";
import { rungeKutta } from "../src/figures/animation";
import { Pt } from "../src/figures/geometry";
import { findHoles, pieces } from "../src/figures/connected";
import { SYSTEMS, clipPolygon, levelSegments, pickState, sampleGrid } from "../src/figures/lyapunov";
import { Scene, Vec3 } from "../src/common/scene3d";
import { INPUTS, simulateStorage } from "../src/figures/storage_function";

test("rungeKutta solves ẋ = −x and a time-dependent equation accurately", () => {
  const decay = rungeKutta((_, [x]) => [-x], [1], 0.1, 10);
  assert.equal(decay.length, 11);
  assertClose(decay[10][0], Math.exp(-1), 1e-6);
  // ẋ = cos t, so x(t) = sin t.
  const wave = rungeKutta(t => [Math.cos(t)], [0], 0.01, 200);
  assertClose(wave[200][0], Math.sin(2), 1e-8);
});

test("levelSegments traces the unit circle as a level curve of x² + y²", () => {
  const grid = sampleGrid(([x, y]) => x * x + y * y, [-2, 2], [-2, 2], 40, 40);
  const segments = levelSegments(grid, 1);
  assert.ok(segments.length > 40);
  for (const [a, b] of segments) {
    assertClose(Math.hypot(...a), 1, 0.01);
    assertClose(Math.hypot(...b), 1, 0.01);
  }
  assert.deepEqual(levelSegments(grid, 100), []);
});

test("levelSegments splits a saddle cell into two segments", () => {
  // f = x y on one cell centered at 0: the level f = 0 is the two axes.
  const grid = sampleGrid(([x, y]) => x * y + 0.01, [-1, 1], [-1, 1], 1, 1);
  assert.equal(levelSegments(grid, 0).length, 2);
});

test("clipPolygon keeps the part of a square where x + y ≤ c, or where it is more than c", () => {
  const square: Pt[] = [[0, 0], [1, 0], [1, 1], [0, 1]];
  const vals = square.map(([x, y]) => x + y);
  const below = clipPolygon(square, vals, 1);
  assert.deepEqual(below.points, [[0, 0], [1, 0], [0, 1]]);
  assert.deepEqual(below.vals, [0, 1, 1]);
  const above = clipPolygon(square, vals, 1, true);
  assert.deepEqual(above.points, [[1, 0], [1, 1], [0, 1]]);
  assert.equal(clipPolygon(square, vals, -1).points.length, 0);
  assert.equal(clipPolygon(square, vals, 5).points.length, 4);
});

test("pickState finds the point of the graph (or the floor) under a canvas point", () => {
  const s = new Scene();
  Object.assign(s, { dim: 3, yaw: -0.55, pitch: 0.72, perspective: false, center: [0, 0, 0.5] as Vec3, extent: 3, cx: 200, cy: 150, pxPerUnit: 60 });
  const box: [[number, number], [number, number]] = [[-2, 2], [-2, 2]];
  const bowl = ([x, y]: Pt) => { const z = 0.25 * (x * x + y * y); return z <= 1 ? z : null; };
  for (const p of [[0.6, -0.4], [-1, 0.9], [0, 0]] as Pt[]) {
    const [sx, sy] = s.project([p[0], p[1], bowl(p)!]);
    const got = pickState(s, sx, sy, bowl, box, 4)!;
    assertClose(got[0], p[0], 1e-3);
    assertClose(got[1], p[1], 1e-3);
  }
  // Where the graph isn't drawn (above its top), the floor.
  const corner: Pt = [1.9, 1.9];
  const [sx, sy] = s.project([corner[0], corner[1], 0]);
  const got = pickState(s, sx, sy, bowl, box, 4)!;
  assertClose(got[0], corner[0], 1e-3);
  assertClose(got[1], corner[1], 1e-3);
  assert.equal(pickState(s, -500, -500, bowl, box, 4), null);
});

test("findHoles counts the background pieces that don't reach the edge of the mask", () => {
  // A 7 × 7 mask: a ring around the middle pixel, and a separate square with a hole of two pixels.
  const rows = [
    ".......",
    ".###...",
    ".#.#...",
    ".###...",
    "...####",
    "...#..#",
    "...####",
  ];
  const mask = Uint8Array.from(rows.join(""), c => (c === "#" ? 1 : 0));
  const { count, hole } = findHoles(mask, 7, 7);
  assert.equal(count, 2);
  assert.equal(hole[2 * 7 + 2], 1);
  assert.equal(hole[5 * 7 + 4], 2);
  assert.equal(hole[5 * 7 + 5], 2);
  assert.equal(hole[0], 0);
  // A ring open to the edge has no hole.
  const open = Uint8Array.from(["###", "#..", "###"].join(""), c => (c === "#" ? 1 : 0));
  assert.equal(findHoles(open, 3, 3).count, 0);
});

test("each Lyapunov system's V̇ is the derivative of V along solutions, and is never positive", () => {
  for (const [name, sys] of Object.entries(SYSTEMS)) {
    for (const x of [[0.3, -1.2], [-2, 0.5], [1.7, 1.1], [0, 0.8]] as Pt[]) {
      const h = 1e-6;
      const grad: Pt = [(sys.V([x[0] + h, x[1]]) - sys.V([x[0] - h, x[1]])) / (2 * h), (sys.V([x[0], x[1] + h]) - sys.V([x[0], x[1] - h])) / (2 * h)];
      const f = sys.f(x);
      assertClose(sys.Vdot(x), grad[0] * f[0] + grad[1] * f[1], 1e-6, `${name} at ${x}`);
      assert.ok(sys.Vdot(x) <= 0, `${name} at ${x}`);
    }
    assert.equal(sys.V([0, 0]), 0, name);
  }
});

test("the block's energies balance: stored + dissipated = initial + supplied, and the stored energy grows no faster than the supply", () => {
  for (const [name, input] of Object.entries(INPUTS)) {
    for (const c of [0.1, 0.4, 1]) {
      const run = simulateStorage(input, c, 0.02, 1500);
      const V0 = run.stored[0];
      run.t.forEach((_, i) => assertClose(run.stored[i] + run.dissipated[i], V0 + run.supplied[i], 1e-4, `${name}, c = ${c}, step ${i}`));
      for (let i = 1; i < run.t.length; i++) {
        assert.ok(run.dissipated[i] >= run.dissipated[i - 1] - 1e-12, `${name}: the dissipated energy never decreases`);
        assert.ok(run.stored[i] - V0 <= run.supplied[i] + 1e-4, `${name}: stored energy gained ≤ energy supplied`);
      }
    }
  }
});

test("with no input, the block's stored energy only decreases", () => {
  const run = simulateStorage(INPUTS.none, 0.4, 0.02, 1500);
  assert.equal(run.stored[0], 0.5 * 1.5 * 1.5);
  for (let i = 1; i < run.t.length; i++) assert.ok(run.stored[i] <= run.stored[i - 1] + 1e-12);
  assert.ok(run.stored[run.t.length - 1] < 0.01);
});

test("pieces groups the disks that a chain of near disks joins", () => {
  // Two disks close together, one far away, and one that joins the far one.
  assert.deepEqual(pieces([[0, 0], [1, 0], [5, 0], [5.9, 0]], 1.5), [0, 0, 1, 1]);
  // A chain joins disks that are far apart through the disks between them.
  assert.deepEqual(pieces([[0, 0], [1, 0], [2, 0], [3, 0]], 1.5), [0, 0, 0, 0]);
  assert.deepEqual(pieces([[0, 0], [10, 0], [20, 0]], 1.5), [0, 1, 2]);
  assert.deepEqual(pieces([], 1), []);
});
