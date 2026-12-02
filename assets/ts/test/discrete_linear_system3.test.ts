import { test } from "node:test";
import assert from "node:assert/strict";
import {
  Mat3, Vec3, add3, apply3, cubicRoots, eigenInfo3, fate3, isDiagonal, niceVector3, nullBasis, partsOf, scale3,
  stepBetween3, trajectory3, turnBetween3,
} from "../src/discrete_system/system_math3";
import { assertArrayClose, assertClose } from "./helpers";

const isEigen = (A: Mat3, v: Vec3, lambda: number) => assertArrayClose(apply3(A, v), scale3(lambda, v));

test("trajectory3 applies A repeatedly", () => {
  const xs = trajectory3([[2, 0, 0], [0, 1, 0], [0, 0, 0.5]], [1, 1, 4], 2);
  assert.deepEqual(xs, [[1, 1, 4], [2, 1, 2], [4, 1, 1]]);
});

test("niceVector3 makes the smallest nonzero component ±1 and the first one positive", () => {
  assert.deepEqual(niceVector3([2, 4, 0]), [1, 2, 0]);
  assert.deepEqual(niceVector3([0, -3, 6]), [0, 1, -2]);
  assert.deepEqual(niceVector3([0, 0, 0]), [0, 0, 0]);
});

test("cubicRoots: distinct, repeated, and complex roots", () => {
  // (λ − 1)(λ − 2)(λ − 3) = λ³ − 6λ² + 11λ − 6
  const r = cubicRoots(-6, 11, -6).map(x => x.re).sort();
  assertArrayClose(r, [1, 2, 3]);
  // (λ − 0.8)³: one root, three times, exactly repeated.
  const t = cubicRoots(-2.4, 1.92, -0.512);
  assert.ok(t.every(x => x.im === 0 && x.re === t[0].re));
  assertClose(t[0].re, 0.8);
  // (λ − 2)²(λ + 1) = λ³ − 3λ² + 4
  const d = cubicRoots(-3, 0, 4).map(x => x.re).sort();
  assertArrayClose(d, [-1, 2, 2]);
  assert.equal(d[1], d[2]);
  // (λ − 1)(λ² + 1): 1 and ±i, with the positive imaginary part first.
  const c = cubicRoots(-1, 1, -1);
  assertClose(c[0].re, 1);
  assertArrayClose([c[1].re, c[1].im, c[2].re, c[2].im], [0, 1, 0, -1]);
});

test("nullBasis finds lines and planes", () => {
  assert.deepEqual(nullBasis([[1, 0, 0], [0, 1, 0], [0, 0, 0]], 1e-9), [[0, 0, 1]]);
  const plane = nullBasis([[1, 1, 1], [2, 2, 2], [0, 0, 0]], 1e-9);
  assert.equal(plane.length, 2);
  for (const v of plane) assertClose(v[0] + v[1] + v[2], 0);
  assert.equal(nullBasis([[0, 0, 0], [0, 0, 0], [0, 0, 0]], 1e-9).length, 3);
});

test("eigenInfo3: three distinct real eigenvalues, the largest in size first", () => {
  const A: Mat3 = [[1.2, 0.1, 0], [0.1, 0.9, 0.2], [0, 0.2, 0.5]];
  const info = eigenInfo3(A);
  assert.equal(info.blocks.length, 3);
  const sizes = info.blocks.map(b => (b.kind === "real" ? Math.abs(b.value) : NaN));
  assert.ok(sizes[0] >= sizes[1] && sizes[1] >= sizes[2]);
  for (const b of info.blocks) {
    assert.equal(b.kind, "real");
    if (b.kind === "real") isEigen(A, b.eigvecs[0], b.value);
  }
});

test("eigenInfo3: a complex pair gives a plane where A turns and scales", () => {
  // A rotation by 90° about the x₃-axis, scaled by 0.9, and stretching x₃ by 1.1.
  const A: Mat3 = [[0, -0.9, 0], [0.9, 0, 0], [0, 0, 1.1]];
  const info = eigenInfo3(A);
  assert.equal(info.blocks.length, 2);
  const [line, plane] = info.blocks;
  assert.equal(line.kind, "real");
  if (line.kind === "real") { assertClose(line.value, 1.1); assert.deepEqual(line.eigvecs, [[0, 0, 1]]); }
  assert.equal(plane.kind, "complex");
  if (plane.kind !== "complex") return;
  assertClose(plane.modulus, 0.9);
  assertClose(plane.angle, Math.PI / 2);
  const [u, w] = plane.basis;
  const { re: a, im: b } = plane;
  assertArrayClose(apply3(A, u), add3(scale3(a, u), scale3(-b, w)));
  assertArrayClose(apply3(A, w), add3(scale3(b, u), scale3(a, w)));
});

test("eigenInfo3: repeated eigenvalues, with and without enough eigenvectors", () => {
  const scalar = eigenInfo3([[0.8, 0, 0], [0, 0.8, 0], [0, 0, 0.8]]);
  assert.equal(scalar.blocks.length, 1);
  assert.ok(isDiagonal(scalar.blocks[0]));
  // An eigenplane for 0.5 and a line for 2.
  const P: Mat3 = [[0.5, 0, 0], [0, 0.5, 0], [0, 0, 2]];
  const plane = eigenInfo3(P);
  assert.equal(plane.blocks.length, 2);
  const half = plane.blocks[1];
  assert.ok(half.kind === "real" && half.mult === 2 && isDiagonal(half));
  // A defective block: λ = 0.9 twice, with only one eigenvector.
  const D: Mat3 = [[0.9, 1, 0], [0, 0.9, 0], [0, 0, 0.5]];
  const def = eigenInfo3(D);
  assert.equal(def.blocks.length, 2);
  const b = def.blocks[0];
  assert.ok(b.kind === "real" && b.mult === 2 && b.eigvecs.length === 1 && !isDiagonal(b));
  if (b.kind === "real") { isEigen(D, b.eigvecs[0], 0.9); assert.equal(b.basis.length, 2); }
  // Three times, with one eigenvector line.
  const J = eigenInfo3([[0.9, 0.5, 0], [0, 0.9, 0.3], [0, 0, 0.9]]);
  assert.equal(J.blocks.length, 1);
  const j = J.blocks[0];
  assert.ok(j.kind === "real" && j.mult === 3 && j.eigvecs.length === 1);
});

test("partsOf splits x into parts that add up to x and stay in their blocks", () => {
  const A: Mat3 = [[0.8, -0.5, 0.2], [0.5, 0.8, 0], [0.1, 0, 1.05]];
  const info = eigenInfo3(A);
  const x: Vec3 = [1, -2, 0.5];
  const parts = partsOf(info, x);
  assertArrayClose(parts.reduce(add3), x);
  // Each part's step is the step of that part alone.
  const next = partsOf(info, apply3(A, x));
  parts.forEach((p, i) => assertArrayClose(next[i], apply3(A, p)));
});

test("fate3 reads the long-run behavior from the eigenvalues", () => {
  assert.equal(fate3(eigenInfo3([[0.5, 0, 0], [0, 0.6, 0], [0, 0, 0.7]])), "decays");
  assert.equal(fate3(eigenInfo3([[1.5, 0, 0], [0, 0.6, 0], [0, 0, 0.7]])), "saddle");
  assert.equal(fate3(eigenInfo3([[1.5, 0, 0], [0, 1.2, 0], [0, 0, 1]])), "grows");
  assert.equal(fate3(eigenInfo3([[0, -1, 0], [1, 0, 0], [0, 0, 0.5]])), "bounded");
  assert.equal(fate3(eigenInfo3([[1, 1, 0], [0, 1, 0], [0, 0, 0.5]])), "grows");
});

test("stepBetween3 starts at p, ends at Ap, and moves each part on its own", () => {
  const A: Mat3 = [[0, -0.9, 0], [0.9, 0, 0], [0, 0, 1.1]];
  const info = eigenInfo3(A);
  const p: Vec3 = [2, 0, 1];
  assertArrayClose(stepBetween3(A, info, p, 0), p);
  assertArrayClose(stepBetween3(A, info, p, 1), apply3(A, p));
  // Halfway: turned 45° in the plane, scaled by √0.9, and the x₃ part scaled by √1.1.
  const mid = stepBetween3(A, info, p, 0.5);
  const r = 2 * Math.sqrt(0.9);
  assertArrayClose(mid, [r * Math.SQRT1_2, r * Math.SQRT1_2, Math.sqrt(1.1)]);
  // Defective blocks end at Ap too.
  const D: Mat3 = [[0.9, 1, 0], [0, 0.9, 0], [0, 0, 0.5]];
  assertArrayClose(stepBetween3(D, eigenInfo3(D), [1, 1, 1], 1 - 1e-12), apply3(D, [1, 1, 1]), 1e-9);
});

test("turnBetween3 turns in the plane of p and q", () => {
  const mid = turnBetween3([1, 0, 0], [0, 0, 4], 0.5);
  assertArrayClose(mid, [2 * Math.SQRT1_2, 0, 2 * Math.SQRT1_2]);
});
