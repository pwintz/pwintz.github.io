import { test } from "node:test";
import assert from "node:assert/strict";
import { assertClose } from "./helpers";
import { SpectrumTable, cieXYZ, observedXYZ, planckFraction, xyzToRGB } from "../src/relativistic_flight/spectra";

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
  const table = new SpectrumTable(rows, -1, 1, 201, 1.5);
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
