import { test } from "node:test";
import assert from "node:assert/strict";
import { argumentTex, complexTex, modulusTex, numTex } from "../src/figures/complex_point";

test("numbers in TeX: whole numbers without decimals, no -0", () => {
  assert.equal(numTex(3), "3");
  assert.equal(numTex(-0), "0");
  assert.equal(numTex(1.5), "1.5");
});

test("a + b i in TeX", () => {
  assert.equal(complexTex(3, 4), "3 + 4 i");
  assert.equal(complexTex(3, -4), "3 - 4 i");
  assert.equal(complexTex(0, -2), "-2 i");
  assert.equal(complexTex(2, 1), "2 + i");
  assert.equal(complexTex(0, 0), "0");
  assert.equal(complexTex(-1, 0), "-1");
  // With colors: a in its color, and b's size (or i, for ±1) in its color.
  const A = "{\\color[RGB]{0,0,255}{", B = "{\\color[RGB]{255,0,0}{", c = { a: "#0000ff", b: "#ff0000" };
  assert.equal(complexTex(3, -4, c), `${A}3}} - ${B}4}} i`);
  assert.equal(complexTex(-2, 1, c), `${A}-2}} + ${B}i}}`);
  assert.equal(complexTex(0, -2, c), `${B}-2}} i`);
  assert.equal(complexTex(0, -1, c), `${B}-i}}`);
  assert.equal(complexTex(5, 0, c), `${A}5}}`);
});

test("the argument in degrees", () => {
  assert.equal(argumentTex(3, 4), "\\theta \\approx 53.1^{\\circ}");
  assert.equal(argumentTex(0, 2), "\\theta = 90^{\\circ}");
  assert.equal(argumentTex(-1, -1), "\\theta = -135^{\\circ}");
  assert.equal(argumentTex(0, 0), null);
});

test("the calculation of the modulus", () => {
  assert.equal(modulusTex(3, 4), "\\lvert z \\rvert = \\sqrt{a^2 + b^2} = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5");
  assert.equal(modulusTex(-2, 3), "\\lvert z \\rvert = \\sqrt{a^2 + b^2} = \\sqrt{(-2)^2 + 3^2} = \\sqrt{13} \\approx 3.61");
  // With room for parts up to 4: the sum of squares keeps room for 2 digits.
  assert.equal(modulusTex(1, 2, {}, { decimals: 0, max: 4 }), "\\lvert z \\rvert = \\sqrt{a^2 + b^2} = \\sqrt{{1}^2 + {2}^2} = \\sqrt{{\\phantom{32}\\llap{5}}} \\approx 2.24");
});

test("piMultipleTex: nice fractions before π, and otherwise a cut-off decimal", async () => {
  const { piMultipleTex } = await import("../src/figures/complex_point");
  assert.deepEqual(piMultipleTex((3 * Math.PI) / 4), { tex: "\\frac{3}{4} \\pi", exact: true });
  assert.deepEqual(piMultipleTex(-Math.PI / 2), { tex: "-\\frac{1}{2} \\pi", exact: true });
  assert.deepEqual(piMultipleTex(Math.PI), { tex: "\\pi", exact: true });
  assert.deepEqual(piMultipleTex(-Math.PI), { tex: "-\\pi", exact: true });
  assert.deepEqual(piMultipleTex(0), { tex: "0", exact: true });
  assert.deepEqual(piMultipleTex(Math.PI / 3), { tex: "\\frac{1}{3} \\pi", exact: true });
  // atan2(1, 2) = 0.1475… π: cut off, not rounded.
  assert.deepEqual(piMultipleTex(Math.atan2(1, 2)), { tex: "0.14 \\pi", exact: false });
  assert.deepEqual(piMultipleTex(Math.atan2(-1, -2)), { tex: "-0.85 \\pi", exact: false });
});

test("argumentPair: the counterclockwise and the clockwise arguments, a full turn apart", async () => {
  const { argumentPair } = await import("../src/figures/complex_point");
  const close = (got: [number, number] | null, want: [number, number]) => {
    assert.ok(got);
    assert.ok(Math.abs(got[0] - want[0]) < 1e-12 && Math.abs(got[1] - want[1]) < 1e-12, `${got} vs. ${want}`);
  };
  close(argumentPair(-2, 2), [(3 * Math.PI) / 4, (-5 * Math.PI) / 4]);
  close(argumentPair(0, -1), [(3 * Math.PI) / 2, -Math.PI / 2]);
  close(argumentPair(-1, 0), [Math.PI, -Math.PI]);
  // On the positive real axis: no turn, or a full turn clockwise.
  close(argumentPair(3, 0), [0, -2 * Math.PI]);
  assert.equal(argumentPair(0, 0), null);
});

test("thetaTex: θ as a multiple of π, or in degrees", async () => {
  const { thetaTex, argumentTex } = await import("../src/figures/complex_point");
  assert.equal(thetaTex((-5 * Math.PI) / 4, true), "\\theta = -\\frac{5}{4} \\pi");
  assert.equal(thetaTex((3 * Math.PI) / 2, false), "\\theta = 270^{\\circ}");
  assert.equal(thetaTex(Math.atan2(4, 3), false), "\\theta \\approx 53.1^{\\circ}");
  assert.equal(argumentTex(0, -1), "\\theta = -90^{\\circ}");
  assert.equal(argumentTex(0, 0), null);
});
