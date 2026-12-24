import { test } from "node:test";
import assert from "node:assert/strict";
import { assertClose } from "./helpers";
import { compileFormula, canonicalVariable, FRAME_VARIABLES, STYLE_VARIABLES, type Formula } from "../src/spyrotechnics/formula";

// ⋘──────── Formulas ────────⋙

/** Compiles `source` with every style variable allowed, failing the test on an error. */
function formula(source: string, allowed: readonly string[] = STYLE_VARIABLES): Formula {
  const f = compileFormula(source, allowed);
  if ("error" in f) assert.fail(`"${source}" didn't compile: ${f.error}`);
  return f;
}
const value = (source: string, vars: Record<string, number> = {}) => formula(source).evaluate(vars);
function errorOf(source: string, allowed: readonly string[] = STYLE_VARIABLES): string {
  const f = compileFormula(source, allowed);
  assert.ok("error" in f, `"${source}" compiled but shouldn't have`);
  return f.error;
}

test("formulas follow exp4j's precedence", () => {
  assert.equal(value("1 + 2 * 3 ^ 2"), 19);
  assert.equal(value("-2^2"), -4);
  assert.equal(value("2^-1"), 0.5);
  assert.equal(value("2^3^2"), 512);
  assert.equal(value("7 % 3"), 1);
  assert.equal(value("8 / 2 / 2"), 2);
  assert.equal(value("(1 + 2) * 3"), 9);
  assert.equal(value(".5 + 1e-1"), 0.6);
});

test("formulas have the app's extra functions", () => {
  assert.equal(value("ncos(0)"), 1);
  assertClose(value("ncos(0.5)"), 0);
  assertClose(value("nsin(0.25)"), 1);
  assert.equal(value("steps(0.6, 2)"), 0.5);
  assert.equal(value("square(0.25, 1)"), 0);
  assert.equal(value("square(0.75, 1)"), 1);
  assert.equal(value("square(0.25, -1)"), 1);
  assert.equal(value("round(2.5)"), 3);
  assert.equal(value("max(1, 4)"), 4);
  assert.equal(value("abs(-3) + sqrt(16) + floor(1.7)"), 8);
});

test("formulas have the constants pi, π, tau, and e", () => {
  assertClose(value("pi"), Math.PI);
  assertClose(value("π"), Math.PI);
  assertClose(value("tau"), 2 * Math.PI);
  assertClose(value("e"), Math.E);
});

test("formulas multiply a number by what follows it, as exp4j does", () => {
  assertClose(value("2pi"), 2 * Math.PI);
  assert.equal(value("2(1 + 2)"), 6);
  assert.equal(value("3speed", { speed: 0.5 }), 1.5);
});

test("formulas accept the app's variable names and aliases", () => {
  assert.equal(value("speed + s", { speed: 0.25 }), 0.5);
  assert.equal(value("tracerRadius * 2", { radius: 0.5 }), 1);
  assert.equal(value("f + t", { frame: 0.25, time: 0.5 }), 0.75);
  assert.equal(canonicalVariable("theta"), "polarAngle");
  assert.equal(canonicalVariable("accelerationAngle"), "accelerationDirection");
  assert.deepEqual([...formula("2*speed + d").names].sort(), ["direction", "speed"]);
});

test("formulas report errors", () => {
  assert.match(errorOf("sped"), /Unknown name "sped"/);
  assert.match(errorOf("speed", FRAME_VARIABLES), /can't use "speed" here/);
  assert.equal(formula("frame / 2", FRAME_VARIABLES).evaluate({ frame: 1 }), 0.5);
  assert.match(errorOf("(1 + 2"), /\)/);
  assert.match(errorOf("1 +"), /end/);
  assert.match(errorOf("sin()"), /sin takes 1/);
  assert.match(errorOf("max(1, 4, 2)"), /max takes 2/);
  assert.match(errorOf("2 $ 3"), /"\$"/);
  assert.match(errorOf(""), /empty/i);
});

test("formulas evaluate to NaN or Infinity without throwing", () => {
  assert.equal(value("1/0"), Infinity);
  assert.ok(Number.isNaN(value("log(-1)")));
});

// ⋘──────── The circles ────────⋙
import { Spiro, circlesError, equationsTeX, periodLikeApp, type Circles } from "../src/spyrotechnics/model";

const FIVE_THREE_ONE: Circles = { radii: [5, 3, 1], speeds: [0, 1, 2] };
type Motion = { x: number; y: number; vx: number; vy: number; ax: number; ay: number };
const motion = (): Motion => ({ x: 0, y: 0, vx: 0, vy: 0, ax: 0, ay: 0 });

/** A small deterministic random number generator, so failures can be reproduced. */
function seeded(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
}

/** Random valid circles: 2 to 5 circles, radii in ±9, speeds in ±5. */
function randomValidCircles(rand: () => number): Circles {
  const count = 2 + Math.floor(rand() * 4);
  const radii: number[] = [], speeds: number[] = [0];
  const nonzero = (max: number) => { let v = 0; while (v === 0) v = Math.floor(rand() * (2 * max + 1)) - max; return v; };
  for (let i = 0; i < count; i++) {
    let r = nonzero(9);
    while (i > 0 && r === radii[i - 1]) r = nonzero(9);
    radii.push(r);
    if (i > 0) speeds.push(nonzero(5));
  }
  return { radii, speeds };
}

test("Spiro's angular velocities follow the rolling rule", () => {
  const s = new Spiro(FIVE_THREE_ONE);
  assertClose(s.theta[1], 1);
  assertClose(s.phi[1], -2 / 3);
  assertClose(s.theta[2], 4 / 3);
  assertClose(s.phi[2], -14 / 3);
});

test("Spiro's tracer starts on the positive x-axis with no offsets", () => {
  const out = motion();
  new Spiro(FIVE_THREE_ONE).tracer(0, [0, 0, 0], 1, out);
  assertClose(out.x, 5);
  assertClose(out.y, 0);
});

test("Spiro's centers are the sums of the inner radii", () => {
  const out = new Float64Array(6);
  new Spiro(FIVE_THREE_ONE).centers(0, [0, 0, 0], out);
  assert.deepEqual([...out], [0, 0, 2, 0, 4, 0]);
});

test("Spiro's velocity and acceleration are the derivatives of its position", () => {
  const s = new Spiro(FIVE_THREE_ONE), offsets = [0, 0.1, 0.3], k = 0.8, t = 0.37, h = 1e-5;
  const at = (time: number) => { const m = motion(); s.tracer(time, offsets, k, m); return m; };
  const m = at(t), before = at(t - h), after = at(t + h);
  assertClose(m.vx, (after.x - before.x) / (2 * h), 1e-4);
  assertClose(m.vy, (after.y - before.y) / (2 * h), 1e-4);
  assertClose(m.ax, (after.vx - before.vx) / (2 * h), 1e-4);
  assertClose(m.ay, (after.vy - before.vy) / (2 * h), 1e-4);
});

test("Spiro's period closes the curve", () => {
  const s = new Spiro(FIVE_THREE_ONE);
  assertClose(s.period(1), 6 * Math.PI);
  const start = motion(), end = motion(), half = motion();
  s.tracer(0, [0, 0.2, 0.1], 1, start);
  s.tracer(s.period(1), [0, 0.2, 0.1], 1, end);
  s.tracer(s.period(1) / 2, [0, 0.2, 0.1], 1, half);
  assertClose(end.x, start.x, 1e-9);
  assertClose(end.y, start.y, 1e-9);
  assert.ok(Math.hypot(half.x - start.x, half.y - start.y) > 0.1, "half a period doesn't close it");
});

test("Spiro's period closes random curves and divides the app's period", () => {
  const rand = seeded(7);
  for (let i = 0; i < 50; i++) {
    const c = randomValidCircles(rand), s = new Spiro(c), T = s.period(1);
    const offsets = c.radii.map(() => rand());
    const start = motion(), end = motion();
    s.tracer(0, offsets, 0.7, start);
    s.tracer(T, offsets, 0.7, end);
    const tol = 1e-9 * s.maxRadius() * Math.max(1, T);
    assert.ok(Math.hypot(end.x - start.x, end.y - start.y) <= tol, `${JSON.stringify(c)}: p(T) ≠ p(0)`);
    const ratio = periodLikeApp(c) / T;
    assertClose(ratio, Math.round(ratio), 1e-6, `${JSON.stringify(c)}: the app's period / T = ${ratio}`);
  }
});

test("period of coprime radii is finite", () => {
  const T = new Spiro({ radii: [97, 89, 83, 79], speeds: [0, 1, 1, 1] }).period(1);
  assert.ok(Number.isFinite(T) && T > 0 && T < 1e7, `T = ${T}`);
});

test("tracer offset 0 drops φ_N from the period", () => {
  // Radii 3 and 2: θ₁ = 1 and φ₁ = 1 · (1 − 3/2) = −1/2, so the tracer's term doubles the period.
  const s = new Spiro({ radii: [3, 2], speeds: [0, 1] });
  assertClose(s.period(1), 4 * Math.PI);
  assertClose(s.period(0), 2 * Math.PI);
});

test("Spiro's maxRadius is the app's: the inner radii plus the last radius", () => {
  assert.equal(new Spiro(FIVE_THREE_ONE).maxRadius(), 5);
  assert.equal(new Spiro({ radii: [3, -2], speeds: [0, 1] }).maxRadius(), 7);
});

test("Spiro's maxRadius reaches a pen beyond the last circle's edge", () => {
  const s = new Spiro({ radii: [3, -2], speeds: [0, 1] });
  assert.equal(s.maxRadius(0.5), 7);
  assert.equal(s.maxRadius(2.5), 10);
  assert.equal(s.maxRadius(-2.5), 10);
});

test("Spiro's extrema bound the sampled speeds", () => {
  const s = new Spiro(FIVE_THREE_ONE), offsets = [0, 0, 0];
  const { maxSpeed, maxAcceleration } = s.extrema(offsets, 1);
  // A much finer sampling finds maxima within 1% of the estimates.
  let speed = 0, acceleration = 0;
  const m = motion(), T = s.period(1);
  for (let i = 0; i < 200000; i++) {
    s.tracer((i / 200000) * T, offsets, 1, m);
    speed = Math.max(speed, Math.hypot(m.vx, m.vy));
    acceleration = Math.max(acceleration, Math.hypot(m.ax, m.ay));
  }
  assert.ok(maxSpeed <= speed * (1 + 1e-12) && maxSpeed > 0.99 * speed, `${maxSpeed} vs ${speed}`);
  assert.ok(maxAcceleration <= acceleration * (1 + 1e-12) && maxAcceleration > 0.99 * acceleration);
});

test("circlesError explains invalid circles", () => {
  assert.equal(circlesError({ radii: [3, -2], speeds: [0, 1] }), null);
  assert.match(circlesError({ radii: [3, 3], speeds: [0, 1] })!, /differ|same/);
  assert.match(circlesError({ radii: [3, 0], speeds: [0, 1] })!, /zero/);
  assert.match(circlesError({ radii: [3, 1], speeds: [0, 0] })!, /zero/);
  assert.match(circlesError({ radii: [3], speeds: [0] })!, /2/);
  assert.match(circlesError({ radii: [9, 8, 7, 6, 5, 4, 3, 2, 1], speeds: [0, 1, 1, 1, 1, 1, 1, 1, 1] })!, /8/);
  assert.match(circlesError({ radii: [3, 1.5], speeds: [0, 1] })!, /whole/);
  assert.match(circlesError({ radii: [3, 1], speeds: [0] })!, /speed/);
});

test("equationsTeX writes one cosine per term", () => {
  const { x, y, period } = equationsTeX(FIVE_THREE_ONE, 1, [false, false, false]);
  assert.equal((x.match(/\\cos/g) ?? []).length, 3);
  assert.equal((y.match(/\\sin/g) ?? []).length, 3);
  assert.match(x, /\\frac\{14\}\{3\}/);
  assert.equal(period, "6\\pi");
  assert.match(equationsTeX(FIVE_THREE_ONE, null, [false, true, false]).x, /\\alpha_1/);
});

// ⋘──────── Colors and strokes ────────⋙
import { colorFromChannels } from "../src/spyrotechnics/color";
import { ANIMATE_STEP_CAP, fillInstantValues, ribbonQuad, stepsPerCurve } from "../src/spyrotechnics/render";

test("colorFromChannels converts HSB like Java's Color.HSBtoRGB", () => {
  assert.equal(colorFromChannels("hsb", 0, 1, 1, 1), "rgba(255,0,0,1)");
  assert.equal(colorFromChannels("hsb", 1, 1, 1, 1), "rgba(255,0,0,1)");
  assert.equal(colorFromChannels("hsb", 1 / 3, 1, 1, 1), "rgba(0,255,0,1)");
  assert.equal(colorFromChannels("hsb", -1 / 3, 1, 1, 1), "rgba(0,0,255,1)");
  assert.equal(colorFromChannels("hsb", 0.2, 0, 0.5, 1), "rgba(128,128,128,1)");
});

test("colorFromChannels converts RGB like the app's ColorUtils.rgba", () => {
  assert.equal(colorFromChannels("rgb", 2, -1, 0.5, 0.5), "rgba(255,0,127,0.498)");
});

test("colorFromChannels clamps NaN", () => {
  assert.equal(colorFromChannels("hsb", 0.5, NaN, 0.5, 1), "rgba(128,128,128,1)");
  assert.equal(colorFromChannels("hsb", NaN, 1, 1, 1), "rgba(255,0,0,1)");
  assert.equal(colorFromChannels("rgb", 1, 1, 1, NaN), "rgba(255,255,255,0)");
  assert.equal(colorFromChannels("rgb", Infinity, -Infinity, 1, 1), "rgba(255,0,255,1)");
});

const at = (x: number, y: number, vx: number, vy: number) => ({ x, y, vx, vy, ax: 0, ay: 0 });

test("ribbonQuad offsets both ends along the normals of their velocities", () => {
  const out = new Float64Array(8);
  assert.ok(ribbonQuad(at(0, 0, 1, 0), at(1, 0, 1, 0), 0.5, 0.5, out));
  assert.deepEqual([...out], [0, 0.5, 0, -0.5, 1, -0.5, 1, 0.5]);
  assert.ok(ribbonQuad(at(0, 0, 0, 2), at(0, 1, 0, 2), 1, 0.5, out));
  assert.deepEqual([...out].map(v => v + 0), [-1, 0, 1, 0, 0.5, 1, -0.5, 1]);
});

test("ribbonQuad uses the segment's direction where the velocity is zero", () => {
  const out = new Float64Array(8);
  assert.ok(ribbonQuad(at(0, 0, 0, 0), at(1, 0, 1, 0), 0.5, 0.5, out));
  assert.deepEqual([...out], [0, 0.5, 0, -0.5, 1, -0.5, 1, 0.5]);
  assert.equal(ribbonQuad(at(0, 0, 0, 0), at(0, 0, 0, 0), 0.5, 0.5, out), false);
});

test("ribbonQuad moves the start back along the segment by the overlap", () => {
  const out = new Float64Array(8);
  assert.ok(ribbonQuad(at(0, 0, 1, 0), at(2, 0, 1, 0), 0.5, 0.5, out, 0.25));
  assert.deepEqual([...out], [-0.25, 0.5, -0.25, -0.5, 2, -0.5, 2, 0.5]);
  // No direction to move along where the two points coincide.
  assert.ok(ribbonQuad(at(1, 1, 0, 1), at(1, 1, 0, 1), 0.5, 0.5, out, 0.25));
  assert.deepEqual([...out], [0.5, 1, 1.5, 1, 1.5, 1, 0.5, 1]);
});

test("stepsPerCurve spaces ribbon steps 3 pixels apart and caps at 20000", () => {
  assert.equal(stepsPerCurve(10, 2 * Math.PI, 100, ANIMATE_STEP_CAP), Math.ceil((10 * 2 * Math.PI * 100) / 3));
  assert.equal(stepsPerCurve(1e6, 1e6, 100, ANIMATE_STEP_CAP), 20000);
  assert.equal(stepsPerCurve(0.001, 1, 1, ANIMATE_STEP_CAP), 200);
  assert.equal(stepsPerCurve(NaN, 1, 1, ANIMATE_STEP_CAP), 200);
});

test("stepsPerCurve spaces steps farther apart when asked", () => {
  assert.equal(stepsPerCurve(10, 2 * Math.PI, 100, ANIMATE_STEP_CAP, 12), Math.ceil((10 * 2 * Math.PI * 100) / 12));
  assert.equal(stepsPerCurve(1, 1, 100, ANIMATE_STEP_CAP, 12), 200);
});

test("fillInstantValues normalizes the tracer's motion like the app", () => {
  const values: Record<string, number> = {};
  const m = { x: 0, y: 2, vx: -3, vy: 0, ax: 0, ay: -4 };
  fillInstantValues(m, { maxSpeed: 6, maxAcceleration: 8, maxRadius: 4, period: 10 }, 2.5, 0.25, values);
  assertClose(values.speed, 0.5);
  assertClose(values.direction, 0.5);
  assertClose(values.acceleration, 0.5);
  assertClose(values.accelerationDirection, -0.25);
  assertClose(values.radius, 0.5);
  assertClose(values.polarAngle, 0.25);
  assertClose(values.curvature, 1);
  assertClose(values.time, 0.25);
  assert.equal(values.frame, 0.25);
  assert.ok(values.random >= 0 && values.random < 1);
});

// ⋘──────── Settings ────────⋙
import { DEFAULT_SETTINGS, EXAMPLES, addCircle, decodeSettings, encodeQuery, queryToRaw, randomCircles, removeCircle, withExample, type SpiroSettings } from "../src/spyrotechnics/settings";

test("decodeSettings keeps valid settings", () => {
  assert.deepEqual(decodeSettings(DEFAULT_SETTINGS), DEFAULT_SETTINGS);
  assert.deepEqual(decodeSettings(null), DEFAULT_SETTINGS);
  assert.deepEqual(decodeSettings("junk"), DEFAULT_SETTINGS);
});

test("decodeSettings rejects invalid circles", () => {
  for (const circles of [{ radii: [3, 3], speeds: [0, 1] }, { radii: [3, 1], speeds: [0] }, { radii: ["x", 1], speeds: [0, 1] }]) {
    const s = decodeSettings({ ...DEFAULT_SETTINGS, ...circles, width: "2" });
    assert.deepEqual(s.radii, DEFAULT_SETTINGS.radii);
    assert.deepEqual(s.speeds, DEFAULT_SETTINGS.speeds);
    assert.equal(s.width, "2", "other fields are kept");
  }
});

test("decodeSettings repairs fields one at a time", () => {
  const s = decodeSettings({ ...DEFAULT_SETTINGS, radii: [6, 2, 1], speeds: [0, 1, -3], offsets: ["frame"], size: "7x7", zoom: 9, mode: "sideways", fps: "fast", channels: ["1", 2, "3"] });
  assert.deepEqual(s.radii, [6, 2, 1]);
  assert.deepEqual(s.offsets, ["frame", "0", "0"], "offsets padded to the circle count");
  assert.equal(s.size, DEFAULT_SETTINGS.size);
  assert.equal(s.zoom, 2, "zoom clamped");
  assert.equal(s.mode, DEFAULT_SETTINGS.mode);
  assert.equal(s.fps, DEFAULT_SETTINGS.fps);
  assert.deepEqual(s.channels, DEFAULT_SETTINGS.channels);
  assert.deepEqual(decodeSettings({ ...DEFAULT_SETTINGS, radii: [6, 2], speeds: [0, 1], offsets: ["0", "f", "1"] }).offsets, ["0", "f"]);
});

test("the address holds the picture and round-trips", () => {
  const s: SpiroSettings = {
    ...DEFAULT_SETTINGS,
    radii: [7, -3, 2], speeds: [0, 2, -1], offsets: ["0", "steps(frame, 4)", "frame/2"],
    tracer: "0.5 + 0.5*ncos(f)", mode: "animate", stroke: "dots", width: "1+2*speed",
    colorMode: "rgb", channels: ["speed", "1 - speed", "0.5"], alpha: "0.6", frames: 90,
    keepFrames: true, size: "1920x1080", zoom: 1.25, centerX: 0.4, centerY: 0.6, rotation: "frame", background: "#102030",
  };
  const query = "?" + encodeQuery(s).join("&");
  assert.deepEqual(decodeSettings({ ...DEFAULT_SETTINGS, ...queryToRaw(query) }), s);
  assert.deepEqual(encodeQuery(DEFAULT_SETTINGS), [], "defaults leave the address empty");
  assert.ok(!encodeQuery({ ...DEFAULT_SETTINGS, fps: 12, drawSpeed: 7 }).length, "viewing settings stay out of the address");
});

test("every example is valid and its formulas compile", () => {
  for (const example of EXAMPLES) {
    const s = withExample(DEFAULT_SETTINGS, example);
    assert.deepEqual(decodeSettings(s), s, example.name);
    for (const source of [...s.offsets, s.tracer, s.rotation]) assert.ok(!("error" in compileFormula(source, FRAME_VARIABLES)), `${example.name}: ${source}`);
    for (const source of [s.width, ...s.channels, s.alpha]) assert.ok(!("error" in compileFormula(source, STYLE_VARIABLES)), `${example.name}: ${source}`);
  }
});

test("withExample resets the picture but keeps the viewing settings", () => {
  const current = { ...DEFAULT_SETTINGS, width: "9", size: "1080x1920", fps: 12, showCircles: !DEFAULT_SETTINGS.showCircles };
  const s = withExample(current, { group: "", name: "", settings: { radii: [4, -1], speeds: [0, 1] } });
  assert.deepEqual(s.radii, [4, -1]);
  assert.equal(s.width, DEFAULT_SETTINGS.width);
  assert.equal(s.size, "1080x1920");
  assert.equal(s.fps, 12);
  assert.equal(s.showCircles, current.showCircles);
});

test("randomCircles makes valid circles", () => {
  const rand = seeded(11);
  for (let i = 0; i < 200; i++) {
    const c = randomCircles(2 + (i % 7), rand);
    assert.equal(circlesError(c), null, JSON.stringify(c));
    assert.equal(c.radii.length, 2 + (i % 7));
    assert.ok(c.radii.every(r => Math.abs(r) <= 5) && c.speeds.slice(1).every(v => Math.abs(v) <= 5));
  }
});

test("addCircle and removeCircle follow the app's rules", () => {
  const s = { ...DEFAULT_SETTINGS, radii: [5, -3], speeds: [0, -2], offsets: ["0", "frame"] };
  const more = addCircle(s);
  assert.deepEqual(more.radii, [5, -3, 4]);
  assert.deepEqual(more.speeds, [0, -2, 2]);
  assert.deepEqual(more.offsets, ["0", "frame", "0"]);
  assert.deepEqual(removeCircle(more).radii, [5, -3]);
  assert.deepEqual(removeCircle(s), s, "at least two circles");
  let full = s;
  for (let i = 0; i < 10; i++) full = addCircle(full);
  assert.equal(full.radii.length, 8);
});

import { QUERY_KEYS, settingsFromAddress } from "../src/spyrotechnics/settings";

test("settingsFromAddress starts the picture from the defaults, not the saved picture", () => {
  const saved = { ...DEFAULT_SETTINGS, width: "9", fps: 12, size: "540x540" };
  const s = settingsFromAddress(saved, "?r=4,-1&v=1&o=0,frame");
  assert.deepEqual(s.radii, [4, -1]);
  assert.deepEqual(s.offsets, ["0", "frame"]);
  assert.equal(s.width, DEFAULT_SETTINGS.width, "the saved width isn't in the address, so it's the default");
  assert.equal(s.size, DEFAULT_SETTINGS.size, "the size is part of the picture");
  assert.equal(s.fps, 12, "viewing settings are kept");
  assert.deepEqual(settingsFromAddress(saved, ""), saved, "no address: the saved settings");
  assert.deepEqual(settingsFromAddress(saved, "?unrelated=1"), saved);
  assert.ok(QUERY_KEYS.includes("r") && QUERY_KEYS.includes("bg"));
});

import { changesOverFrames } from "../src/spyrotechnics/render";

test("changesOverFrames tells whether a picture keeps changing after one period", () => {
  assert.equal(changesOverFrames([formula("1"), formula("speed"), formula("0", FRAME_VARIABLES)]), false);
  assert.equal(changesOverFrames([formula("1"), formula("f / 2", FRAME_VARIABLES)]), true);
  assert.equal(changesOverFrames([formula("rand")]), true);
});
