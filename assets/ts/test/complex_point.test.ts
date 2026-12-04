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
});
