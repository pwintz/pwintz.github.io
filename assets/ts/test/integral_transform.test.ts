// The integral-transform figure: its integrals, layers, sweep, and calculation.
import { test } from "node:test";
import assert from "node:assert/strict";
import { assertClose } from "./helpers";
import {
  FUNCTIONS, FnName, GName, State, TRANSFORMS, TransformName, calcLines, diverges, fAt, initialState, layerTable, minWidth, moveEdge,
  outputScale, partIntegral, sweepLimit,
} from "../src/figures/integral_transform_math";
import { OKABE_ITO, SUM_VIOLET } from "../src/common/scene3d";
import { texColor } from "../src/figures/widget";

const whole = (s: State, v: number, b?: number) => [0, 1, 2].reduce((sum, i) => sum + partIntegral(s, i, v, b), 0);

/** The error function, by the midpoint rule. */
function erf(z: number): number {
  const n = 20000;
  let sum = 0;
  for (let k = 0; k < n; k++) sum += Math.exp(-((((k + 0.5) * z) / n) ** 2));
  return (sum * z * 2) / n / Math.sqrt(Math.PI);
}

const SMOOTH: FnName[] = ["step", "decay", "bell", "wave"];
const EXACT: Record<TransformName, Partial<Record<FnName, (v: number) => number>>> = {
  weierstrass: {
    step: x => (1 + erf(x / 2)) / 2,
    decay: x => (Math.exp(1 - x) * (1 + erf((x - 2) / 2))) / 2,
    bell: x => Math.exp((-x * x) / 5) / Math.sqrt(5),
    wave: x => 0.5 - 0.5 * Math.exp(-4) * Math.cos(2 * x),
  },
  convolution: {
    step: t => (t > 0 ? 1 - Math.exp(-t) : 0),
    decay: t => (t > 0 ? t * Math.exp(-t) : 0),
    bell: t => Math.exp(0.25 - t) * (Math.sqrt(Math.PI) / 2) * (1 + erf(t - 0.5)),
    wave: t => 0.5 - (Math.cos(2 * t) + 2 * Math.sin(2 * t)) / 10,
  },
  laplace: {
    step: s => 1 / s,
    decay: s => 1 / (s + 1),
    bell: s => (Math.sqrt(Math.PI) / 2) * Math.exp((s * s) / 4) * (1 - erf(s / 2)),
    wave: s => 2 / (s * (s * s + 4)),
  },
};

test("the transform of each function matches its closed form", () => {
  for (const transform of Object.keys(EXACT) as TransformName[])
    for (const fn of SMOOTH)
      for (const v of [0.05, 0.6, 1.9, 3.7])
        assertClose(whole(initialState(transform, fn), v), EXACT[transform][fn]!(v), 1e-7, `${transform} of ${fn} at ${v}`);
  assertClose(whole(initialState("laplace", "decay"), -0.5), 2, 1e-7);
});

test("the transforms of the blocks match their closed forms", () => {
  const h = [1, 0.5, 1.2];
  const w = initialState("weierstrass", "blocks"), c = initialState("convolution", "blocks"), l = initialState("laplace", "blocks");
  for (const s of [w, c, l]) assert.deepEqual(s.heights, h);
  for (const x of [-5, -0.3, 0.5, 4]) {
    const part = (i: number) => (h[i] * (erf((w.edges[i + 1] - x) / 2) - erf((w.edges[i] - x) / 2))) / 2;
    assertClose(whole(w, x), part(0) + part(1) + part(2), 1e-7);
  }
  // t = 2 is inside the third block, [1, 3].
  assertClose(partIntegral(c, 2, 2), 1.2 * (1 - Math.exp(-1)));
  assertClose(partIntegral(c, 0, 2), Math.exp(-3) - Math.exp(-5));
  for (const s of [-0.5, 0.5, 3]) assertClose(partIntegral(l, 1, s), (0.5 * (Math.exp(-s) - Math.exp(-2 * s))) / s);
  assertClose(whole(l, 0), 2.7);
});

test("the integral up to b grows to the whole integral", () => {
  for (const transform of Object.keys(TRANSFORMS) as TransformName[])
    for (const fn of Object.keys(FUNCTIONS) as FnName[]) {
      const s = initialState(transform, fn);
      let last = 0;
      for (const b of [-6, -2, 0, 0.7, 2, 5, 40, 400, Infinity]) {
        const v = whole(s, 1, b);
        assert.ok(v >= last - 1e-9, `${transform} of ${fn}, b = ${b}`);
        last = v;
      }
      assertClose(last, whole(s, 1));
    }
});

test("a convolution at t uses f only up to t", () => {
  const s = initialState("convolution", "blocks");
  assert.equal(partIntegral(s, 2, 0.5), 0);
  assert.equal(whole(s, -3.5), 0);
});

test("the Laplace transform of the step and the wave diverges for s ≤ 0", () => {
  for (const fn of ["step", "wave"] as FnName[]) {
    const s = initialState("laplace", fn);
    for (const v of [0, -0.3]) {
      assert.ok(diverges(s, v));
      assert.equal(whole(s, v), Infinity);
      assert.ok(Number.isFinite(whole(s, v, 10)));
    }
    assert.ok(!diverges(s, 0.05));
  }
  for (const fn of ["blocks", "decay", "bell"] as FnName[]) assert.ok(!diverges(initialState("laplace", fn), -0.5));
  assert.ok(!diverges(initialState("weierstrass", "step"), 0));
});

test("the layers add up to the output, and hold no NaN or infinity", () => {
  for (const transform of Object.keys(TRANSFORMS) as TransformName[])
    for (const fn of Object.keys(FUNCTIONS) as FnName[]) {
      const s = initialState(transform, fn), [a, b] = TRANSFORMS[transform].outRange, table = layerTable(s, 60);
      assert.equal(table.length, 61);
      table.forEach((row, k) => {
        assert.ok(row.every(Number.isFinite) && row[0] === 0 && row[1] <= row[2] && row[2] <= row[3]);
        const v = a + ((b - a) * k) / 60;
        if (!diverges(s, v)) assertClose(row[3], whole(s, v), 1e-9);
      });
    }
});

test("f has each block's height, and the other functions ignore the heights", () => {
  const s = initialState("weierstrass", "blocks");
  assert.deepEqual([fAt(s, -2, 0), fAt(s, 0, 1), fAt(s, 2, 2)], [1, 0.5, 1.2]);
  assertClose(fAt(initialState("weierstrass", "wave"), Math.PI / 2, 1), 1);
});

test("edges stay in order and in the plot", () => {
  const s = initialState("weierstrass", "blocks"), gap = minWidth(s);
  moveEdge(s, 1, 100);
  assertClose(s.edges[1], s.edges[2] - gap);
  moveEdge(s, 0, -100);
  assert.equal(s.edges[0], -6);
  moveEdge(s, 3, 100);
  assert.equal(s.edges[3], 6);
  moveEdge(s, 3, -100);
  assertClose(s.edges[3], s.edges[2] + gap);
  // The step's outer edges, 0 and ∞, don't move, and the inner ones stay in view.
  const step = initialState("laplace", "step");
  moveEdge(step, 0, 1);
  moveEdge(step, 3, 1);
  moveEdge(step, 2, 100);
  assert.deepEqual([step.edges[0], step.edges[3]], [0, Infinity]);
  assertClose(step.edges[2], 4 - minWidth(step));
});

test("initialState gives each figure its own copy", () => {
  const s = initialState("weierstrass", "blocks");
  s.heights[0] = 0; s.edges[0] = -5;
  assert.equal(initialState("weierstrass", "blocks").heights[0], 1);
  assert.equal(initialState("weierstrass", "blocks").edges[0], -3);
});

test("the sweep's limit crosses the axis and then goes to infinity", () => {
  const r: [number, number] = [-4, 8];
  assert.equal(sweepLimit(-4, r), -4);
  assert.equal(sweepLimit(3, r), 3);
  assert.equal(sweepLimit(8, r), 8);
  assert.ok(sweepLimit(8.7, r) > 8 && sweepLimit(8.7, r) < sweepLimit(9.2, r));
  assert.equal(sweepLimit(9.5, r), Infinity);
});

const A = texColor(OKABE_ITO.blue, "\\mathbf{A}"), violet = (t: string) => `\\rlap{${texColor(SUM_VIOLET, t)}}\\phantom{-8.88}`;

test("the calculation has the whole integral, then the sum of the blocks' integrals up to b, then the values", () => {
  const s = initialState("convolution", "blocks"), lines = calcLines(s, 2, 0.3);
  assert.equal(lines.length, 3);
  assert.ok(lines[0].includes(`\\int_{-\\infty}^{${violet("0.30")}}`) && lines[0].includes("f(\\tau) \\, g(2.00 - \\tau)"));
  assert.ok(lines[1].includes(`= {} \\int_{-3.00}^{-1.00} ${A}`) && lines[1].includes("e^{-(2.00 - \\tau)}"));
  assert.ok(lines[1].includes(`+ {} \\int_{-1.00}^{${violet("0.30")}}`));
  // C, which b hasn't reached, is 0, and holds the room of its integral.
  assert.match(lines[1], /\+ \{\} \\rlap\{[^ ]*\{0\}\}\}\\phantom\{\\int_\{1\.00\}/);
  assert.ok(["0.04", "0.07", "0.00", "\\approx 0.11"].every(n => lines[2].includes(n)));
  assert.ok(lines[2].endsWith("\\phantom{ \\approx (f \\ast g)(2.00)}"));
});

test("for a narrow box, each block's integral is on its own line", () => {
  const lines = calcLines(initialState("convolution", "blocks"), 2, 0.3, true);
  assert.equal(lines.length, 5);
  assert.ok(lines[1].includes("= {} \\int_{-3.00}") && lines[2].includes("+ {} \\int_{-1.00}") && lines[3].includes("\\phantom{\\int_{1.00}"));
});

test("past τ = t, the last block's integral stops at t, and the total is the convolution", () => {
  const lines = calcLines(initialState("convolution", "blocks"), 2, 2.4);
  assert.ok(lines[0].includes(violet("2.40")) && lines[1].includes("\\int_{1.00}^{2.00}"));
  assert.ok(lines[2].endsWith("\\approx (f \\ast g)(2.00)"));
});

test("a convolution at a t before every block is 0", () => {
  const lines = calcLines(initialState("convolution", "blocks"), -3.5, Infinity);
  assert.ok(lines[0].includes(violet("\\infty")) && lines[1].split("\\rlap{").length > 3);
  assert.ok(lines[2].endsWith("\\approx 0.00 \\approx (f \\ast g)(-3.50)"));
});

test("the Weierstrass transform's constant goes in front of each integral", () => {
  const c = "\\frac{1}{\\sqrt{4 \\pi}} \\int";
  for (const fn of ["blocks", "wave"] as FnName[]) {
    const lines = calcLines(initialState("weierstrass", fn), 0.5, 6);
    assert.ok(lines[0].includes(c));
    assert.equal(lines[1].split(c).length - 1, 3);
  }
  assert.ok(calcLines(initialState("weierstrass", "blocks"), -2.5, 6)[0].includes("e^{-(-2.50 - y)^2/4}"));
});

test("the other functions are written out, in the whole integral and in each part", () => {
  const wave = calcLines(initialState("weierstrass", "wave"), 0.5, 2);
  assert.ok(wave[0].includes("\\int_{-\\infty}") && wave[0].includes("\\sin^2(y)"));
  assert.ok(wave[1].includes("= {} \\frac{1}{\\sqrt{4 \\pi}} \\int_{-\\infty}^{0.00}") && wave[1].split("\\sin^2(y)").length === 4);
  assert.ok(["0.16", "0.27", "0.44"].every(n => wave[2].includes(n)));
  const step = calcLines(initialState("laplace", "step"), 0.5, Infinity), toInfinity = `^{${violet("\\infty")}}`;
  assert.ok(step[0].includes(`\\int_{0}${toInfinity}`) && step[1].includes(`\\int_{2.00}${toInfinity}`));
  // Before the step, f is 0.
  assert.ok(calcLines(initialState("convolution", "step"), 2, -1)[0].includes(" 0 \\,"));
  assert.ok(calcLines(initialState("laplace", "decay"), 1, Infinity)[2].endsWith("\\approx F(1.00)"));
});

test("a divergent integral is a warning, and its partial integrals stay short", () => {
  const s = initialState("laplace", "step");
  assert.match(calcLines(s, 0, Infinity)[2], /⚠.*diverges.*F\(0\.00\).*undefined/);
  assert.match(calcLines(s, 0, 3)[2], /^[^⚠]*\\phantom\{ \\approx F\(0\.00\)\}$/);
  assert.match(calcLines(s, -0.5, 300)[2], /\\times 10\^\{\d+\}/);
  for (const b of [0, 3, 300, Infinity]) assert.ok(calcLines(s, -0.5, b).every(l => !/NaN|Infinity/.test(l)));
});

test("the output's axis fits its peak, up to the transform's largest axis", () => {
  // The highest curve in the plot takes up at least half of its height, with room above it.
  for (let peak = 0.06; peak < 6; peak += 0.01) {
    const { top } = outputScale(peak, 6.3);
    assert.ok(top >= peak * 1.05 && top <= peak * 2.1, `${top} for the peak ${peak}`);
  }
  // A higher peak never has a shorter axis, and each axis has from 1 to 3 ticks above 0.
  let last = 0;
  for (let peak = 0; peak < 8; peak += 0.01) {
    const { top, step } = outputScale(peak, 6.3), ticks = Math.floor(top / step);
    assert.ok(top >= last && ticks >= 1 && ticks <= 3, `${top} by ${step}`);
    last = top;
  }
  assert.equal(outputScale(0.24, 1.6).top, 0.32);
  assert.deepEqual(outputScale(1.5, 1.6), { top: 1.6, step: 0.5 });
  assert.deepEqual(outputScale(1e4, 1.6), { top: 1.6, step: 0.5 });
  assert.deepEqual(outputScale(Infinity, 6.3), { top: 6.3, step: 2 });
  assert.ok(outputScale(0, 1.6).top > 0);
});

test("convolutions with the other functions g match their exact formulas", () => {
  const box: Partial<Record<FnName, (t: number) => number>> = {
    step: t => Math.max(0, Math.min(1, t)),
    decay: t => (t <= 0 ? 0 : t <= 1 ? 1 - Math.exp(-t) : Math.exp(1 - t) - Math.exp(-t)),
    wave: t => 0.5 - (Math.sin(2 * t) - Math.sin(2 * t - 2)) / 4,
  };
  const bell: Partial<Record<FnName, (t: number) => number>> = {
    step: t => (Math.sqrt(Math.PI) / 2) * (1 + erf(t)),
    bell: t => Math.sqrt(Math.PI / 2) * Math.exp((-t * t) / 2),
    wave: t => (Math.sqrt(Math.PI) / 2) * (1 - Math.exp(-1) * Math.cos(2 * t)),
  };
  for (const [g, exact] of [["box", box], ["bell", bell]] as const)
    for (const [fn, y] of Object.entries(exact))
      for (const t of [-1.3, 0.4, 1, 2.7, 6]) assertClose(whole(initialState("convolution", fn as FnName, g), t), y(t), 1e-6, `${fn} ∗ ${g} at ${t}`);
});

test("a convolution doesn't change when f and g change places", () => {
  for (const t of [-1, 0.3, 2, 5]) {
    assertClose(whole(initialState("convolution", "decay", "bell"), t), whole(initialState("convolution", "bell", "decay"), t), 1e-6);
    assertClose(whole(initialState("convolution", "bell", "bell"), t), whole(initialState("convolution", "bell", "bell"), -t), 1e-6);
  }
});

test("with g = 1 on [0, 1], each integral covers only the part of [t − 1, t] in its block", () => {
  const lines = calcLines(initialState("convolution", "blocks", "box"), 1.4, Infinity);
  assert.match(lines[1], /\\int_\{0\.40\}\^\{1\.00\}.*\\mathbf\{B\}.*\\int_\{1\.00\}\^\{1\.40\}.*\\mathbf\{C\}/);
  // A isn't in [0.4, 1.4], and g isn't written, since it is 1.
  assert.match(lines[1], /= \{\} \\rlap/);
  assert.ok(!lines[1].includes("e^{"));
  assertClose(whole(initialState("convolution", "blocks", "box"), 1.4), 0.6 * 0.5 + 0.4 * 1.2, 1e-9);
  assert.ok(lines[2].endsWith("\\approx 0.78 \\approx (f \\ast g)(1.40)"));
});

test("the plot has room for every convolution", () => {
  for (const g of ["decay", "box", "bell"] as GName[])
    for (const fn of ["blocks", "step", "decay", "bell", "wave"] as FnName[]) {
      const s = initialState("convolution", fn, g);
      s.heights = [1.5, 1.5, 1.5];
      for (const row of layerTable(s, 60)) assert.ok(row[3] <= TRANSFORMS.convolution.outMax, `${fn} ∗ ${g}: ${row[3]}`);
    }
});
