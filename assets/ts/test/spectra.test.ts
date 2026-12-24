import { test } from "node:test";
import assert from "node:assert/strict";
import { assertClose } from "./helpers";
import { SpectrumTable, bandPoints, cieXYZ, drawnBrightness, observedXYZ, planckFraction, softLimit, xyzToRGB } from "../src/relativistic_flight/spectra";

test("cieXYZ: the eye is most sensitive to green light, and blind to ultraviolet and infrared", () => {
  assertClose(cieXYZ(555)[1], 1, 0.02);
  assert.ok(cieXYZ(450)[2] > cieXYZ(600)[2]);
  assert.ok(cieXYZ(600)[0] > cieXYZ(450)[0]);
  for (const l of [250, 1000]) assert.ok(Math.max(...cieXYZ(l)) < 1e-3);
});

test("planckFraction integrates to 1 and peaks at Wien's wavelength", () => {
  for (const T of [35, 5000, 1e6]) {
    // Integrate over a grid evenly spaced in log λ: ∫ f dλ = ∫ f λ d(ln λ).
    let sum = 0;
    const peak = 2.898e6 / T;
    const steps = 4000;
    for (let k = 0; k < steps; k++) {
      const l = peak * Math.exp(-5 + (12 * (k + 0.5)) / steps);
      sum += planckFraction(l, T) * l * (12 / steps);
    }
    assertClose(sum, 1, 1e-3);
    assert.ok(planckFraction(peak, T) > planckFraction(peak * 0.9, T));
    assert.ok(planckFraction(peak, T) > planckFraction(peak * 1.1, T));
  }
});

test("observedXYZ shifts a line by D and brightens it by D⁴", () => {
  const line = { lines: [{ lambda: 1000, strength: 2 }], continua: [] };
  // At rest, the 1000 nm line is infrared and can't be seen.
  assert.deepEqual(observedXYZ(line, 1), [0, 0, 0]);
  // Seen with D = 2, it is at 500 nm, 16 times as bright.
  const seen = observedXYZ(line, 2);
  cieXYZ(500).forEach((v, c) => assertClose(seen[c], 2 * 16 * v, 1e-9));
});

test("bandPoints: fractions sum to 1, peak at the band's center, and fall to half at ±width/2", () => {
  const points = bandPoints(334, 7600);
  assertClose(points.reduce((sum, [, f]) => sum + f, 0), 1, 1e-12);
  const at = (x: number) => points.reduce((best, p) => Math.abs(p[0] - x) < Math.abs(best[0] - x) ? p : best)[1];
  const peak = at(0);
  assert.ok(points.every(([, f]) => f <= peak * 1.01));
  // Half the width, as a fraction of λ₀, either side of the center (in ln λ, about ±γ/2).
  const half = 334 / 7600 / 2;
  assertClose(at(half) / peak, 0.5, 0.03);
  assertClose(at(-half) / peak, 0.5, 0.03);
});

test("observedXYZ: a band keeps its shape in log λ, so seen with D it matches the band at λ₀/D, D⁴ times as bright", () => {
  const band = (lambda: number, width: number) => ({ lines: [{ lambda, strength: 1, width }], continua: [] });
  const a = observedXYZ(band(1100, 110), 2);
  const b = observedXYZ(band(550, 55), 1);
  a.forEach((v, c) => assertClose(v / b[c], 16, 1e-6));
  // A very narrow band looks like a line.
  const narrow = observedXYZ(band(550, 0.5), 1);
  cieXYZ(550).forEach((v, c) => assertClose(narrow[c], v, 0.01));
  // A band far from the visible range can't be seen.
  assert.deepEqual(observedXYZ(band(7600, 334), 1), [0, 0, 0]);
});

test("observedXYZ turns a blackbody at T into one at D·T, D⁴ times as bright", () => {
  const glow = (T: number) => ({ lines: [], continua: [{ T, strength: 1 }] });
  const a = observedXYZ(glow(3000), 2);
  const b = observedXYZ(glow(6000), 1);
  a.forEach((v, c) => assertClose(v / b[c], 16, 1e-6));
});

test("xyzToRGB: white is white, and colors have their brightest channel at 255", () => {
  xyzToRGB([0.9505, 1, 1.089]).forEach(v => assertClose(v, 255, 1));
  const green = xyzToRGB(cieXYZ(530));
  assertClose(Math.max(...green), 255, 1e-9);
  assert.ok(green[1] > green[0] && green[1] > green[2]);
  assert.ok(green.every(v => v >= 0));
  assert.deepEqual(xyzToRGB([0, 0, 0]), [0, 0, 0]);
});

test("SpectrumTable: brightness 1 at rest, capped, and blended between rows", () => {
  const rows = [
    { lines: [{ lambda: 500, strength: 1 }, { lambda: 1000, strength: 1 }], continua: [] },
    { lines: [{ lambda: 600, strength: 1 }], continua: [] },
  ];
  const table = new SpectrumTable(rows, -1, 1, 201, 1.5, 1.5);
  const out = [0, 0, 0, 0];
  table.light(0, 1, out);
  assertClose(out[3], 1, 1e-9);
  xyzToRGB(cieXYZ(500)).forEach((v, c) => assertClose(out[c], v, 1e-3));
  // With D = 2, the 1000 nm line shifts to 500 nm, 16 times as bright: the brightness is capped.
  table.light(0, 2, out);
  assertClose(out[3], 1.5, 1e-9);
  // Halfway between the rows, the color is halfway between theirs.
  const a = [0, 0, 0, 0];
  const b = [0, 0, 0, 0];
  table.light(0, 1, a);
  table.light(1, 1, b);
  table.light(0.5, 1, out);
  out.forEach((v, c) => assertClose(v, (a[c] + b[c]) / 2, 1e-3));
});

test("softLimit: unchanged up to 1, then rising toward the limit", () => {
  assert.equal(softLimit(0.3, 1.5), 0.3);
  assert.equal(softLimit(1, 1.5), 1);
  assert.ok(softLimit(2, 1.5) > softLimit(1.5, 1.5));
  assert.ok(softLimit(2, 1.5) < 1.5);
  assertClose(softLimit(1e6, 1.5), 1.5, 1e-9);
  // Its slope at 1 is 1, so it bends away from x smoothly.
  assertClose((softLimit(1.001, 1.5) - 1) / 0.001, 1, 0.01);
});

test("drawnBrightness: the glow is limited, and lines keep their brightness compared with it", () => {
  // Dimmer than at rest: drawn as it is.
  assertClose(drawnBrightness(0.4, 0.1, 1.5, 2.5), 0.4, 1e-12);
  // Glow alone, far brighter than at rest: near the glow's limit.
  assertClose(drawnBrightness(1e4, 1e4, 1.5, 2.5), 1.5, 1e-9);
  // A line making the light 1.4 times as bright as the glow alone: 1.4 times as bright drawn.
  assertClose(drawnBrightness(1.4e4, 1e4, 1.5, 2.5), 2.1, 1e-9);
  // But no brighter than the most.
  assertClose(drawnBrightness(1e5, 1e4, 1.5, 2.5), 2.5, 1e-12);
});

test("SpectrumTable: a line on a bright glow is drawn brighter than the glow alone", () => {
  const glow = { T: 300, strength: 1 };
  const rows = [
    { lines: [{ lambda: 550, strength: 1 }], continua: [glow] },
    { lines: [{ lambda: 550, strength: 1 }, { lambda: 5500, strength: 1 }], continua: [glow] },
  ];
  const table = new SpectrumTable(rows, -1, 1.5, 251, 1.5, 2.5);
  const without = [0, 0, 0, 0];
  const withLine = [0, 0, 0, 0];
  // With D = 10, the 5500 nm line is at 550 nm.
  table.light(0, 10, without);
  table.light(1, 10, withLine);
  assert.ok(without[3] > 1 && without[3] <= 1.5);
  assert.ok(withLine[3] > without[3] * 1.2);
});

test("SpectrumTable: a row drawn on top of a reference is compared with the reference's brightness", () => {
  const glow = { T: 300, strength: 1 };
  const reference = { lines: [{ lambda: 550, strength: 1 }], continua: [glow] };
  const lines = { lines: [{ lambda: 5500, strength: 2e-5 }], continua: [] };
  const table = new SpectrumTable([reference, lines], -1, 1.5, 251, 1.5, 2.5, [undefined, reference]);
  const out = [0, 0, 0, 0];
  // At rest the 5500 nm line is infrared, so it adds nothing.
  table.light(1, 1, out);
  assertClose(out[3], 0, 1e-6);
  // With D = 10 it is at 550 nm. Drawn alone, it is as bright as the reference's line would be,
  // times its strength, compared with the reference at rest, and limited along with the glow under
  // it, as the same line would be within the reference's spectrum.
  const both = new SpectrumTable([{ lines: [...reference.lines, ...lines.lines], continua: [glow] }, reference],
    -1, 1.5, 251, 1.5, 2.5);
  const whole = [0, 0, 0, 0];
  const alone = [0, 0, 0, 0];
  both.light(0, 10, whole);
  both.light(1, 10, alone);
  table.light(1, 10, out);
  assertClose(out[3], whole[3] - alone[3], 1e-6);
});
