import { test } from "node:test";
import assert from "node:assert/strict";
import { dec, kernelDirection, num, productTex, steadyColumnTex, texWidth } from "../src/figures/kernel_map";

test("the kernel's direction of a singular 2 × 2 matrix", () => {
  assert.deepEqual(kernelDirection([[1, -1], [-1, 1]]), [-1, -1]);
  assert.deepEqual(kernelDirection([[0, 0], [2, 4]]), [4, -2]);
  assert.equal(kernelDirection([[1, 0], [0, 1]]), null);
  assert.equal(kernelDirection([[0, 0], [0, 0]]), null);
});

test("numbers: whole matrix entries, and 2 decimals in the vectors with no -0.00", () => {
  assert.equal(num(-0), "0");
  assert.equal(num(1.5), "1.5");
  assert.equal(dec(1.5), "1.50");
  assert.equal(dec(-0.001), "0.00");
  assert.equal(dec(-1.234), "-1.23");
});

test("a steady column: entries padded equally on both sides to the width of -0.00", () => {
  assert.equal(steadyColumnTex([-1.234, 0]),
    "\\begin{bmatrix} -1.23 \\\\ \\kern0.389em 0.00 \\kern0.389em \\end{bmatrix}");
  assert.ok(Math.abs(texWidth("-0.00") - 2.556) < 1e-9);
});

test("the product Ax, uncolored", () => {
  assert.equal(productTex([[1, -1], [-1, 1]], [1.5, 0]),
    "A \\vect{x} = \\begin{bmatrix} 1 & -1 \\\\ -1 & 1 \\end{bmatrix} "
    + "\\begin{bmatrix} \\kern0.389em 1.50 \\kern0.389em \\\\ \\kern0.389em 0.00 \\kern0.389em \\end{bmatrix} = "
    + "\\begin{bmatrix} \\kern0.389em 1.50 \\kern0.389em \\\\ -1.50 \\end{bmatrix}");
});
