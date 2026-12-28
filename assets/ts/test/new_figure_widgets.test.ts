// Tests for the widgets of the hyperbolic equilibrium, hyperplane, matrix function, and Legendre transform figures.
import { test } from "node:test";
import assert from "node:assert/strict";
import { assertClose, assertMatClose } from "./helpers";
import { FLOWS, MAPS, eigenLines, eigenvalues2, isHyperbolic, orbit, shortTex } from "../src/figures/hyperbolic_equilibrium";
import { lineInBox, onHyperplane, placeNormal, placeOnHyperplane, projectOntoHyperplane, vectorTex } from "../src/figures/hyperplane";
import { entryGroups, entryName, realEigenvalues } from "../src/figures/matrix_function";
import { FUNCTIONS, legendre, slopeAt, tangentPoint } from "../src/figures/legendre";

test("each example system's Jacobian matrix at 0 matches its right side, and 0 is an equilibrium or fixed point", () => {
  const h = 1e-6;
  for (const [systems, time] of [[FLOWS, "continuous"], [MAPS, "discrete"]] as const) {
    for (const sys of systems) {
      const f0 = sys.f([0, 0]);
      assertClose(f0[0], 0, 1e-12, `${sys.id}: f(0)`);
      assertClose(f0[1], 0, 1e-12, `${sys.id}: f(0)`);
      const col = (k: number) => {
        const e: [number, number] = k === 0 ? [h, 0] : [0, h];
        const a = sys.f(e), b = sys.f([-e[0], -e[1]]);
        return [(a[0] - b[0]) / (2 * h), (a[1] - b[1]) / (2 * h)];
      };
      const [c0, c1] = [col(0), col(1)];
      assertMatClose([[c0[0], c1[0]], [c0[1], c1[1]]], sys.J, 1e-6);
      assert.equal(isHyperbolic(sys.J, time), sys.hyperbolic, `${time} ${sys.id}`);
    }
  }
  // Both kinds for each time, so that each button has examples.
  for (const systems of [FLOWS, MAPS]) {
    assert.ok(systems.some(s => s.hyperbolic) && systems.some(s => !s.hyperbolic));
    assert.equal(new Set(systems.map(s => s.id)).size, systems.length);
  }
});

test("eigenvalues2 gives two real eigenvalues, the larger first, or a complex pair", () => {
  assert.deepEqual(eigenvalues2([[1, 0], [0, -1]]), { real: true, values: [1, -1] });
  assert.deepEqual(eigenvalues2([[0, 0], [0, -1]]), { real: true, values: [0, -1] });
  const c = eigenvalues2([[0, 1], [-1, -0.5]]);
  assert.equal(c.real, false);
  if (!c.real) { assertClose(c.re, -0.25); assertClose(c.im, Math.sqrt(15) / 4); }
  // A repeated eigenvalue.
  assert.deepEqual(eigenvalues2([[1, 1], [0, 1]]), { real: true, values: [1, 1] });
});

test("isHyperbolic tests real parts against 0 for flows and absolute values against 1 for maps", () => {
  assert.equal(isHyperbolic([[0, -1], [1, 0]], "continuous"), false);
  assert.equal(isHyperbolic([[0, -1], [1, 0]], "discrete"), false);
  assert.equal(isHyperbolic([[2, 0], [0, 0.5]], "discrete"), true);
  assert.equal(isHyperbolic([[2, 0], [0, 0.5]], "continuous"), true);
  assert.equal(isHyperbolic([[1, 0], [0, 0.5]], "discrete"), false);
  assert.equal(isHyperbolic([[0, 0], [0, -1]], "continuous"), false);
  // For a map, the eigenvalue −1 is on the unit circle, but 0 is not.
  assert.equal(isHyperbolic([[0, 0], [0, -1]], "discrete"), false);
  assert.equal(isHyperbolic([[0, 0], [0, -0.5]], "discrete"), true);
});

test("eigenLines write the eigenvalues and compare each with 0 or 1", () => {
  assert.deepEqual(eigenLines([[1, 0], [0, -1]], "continuous"), [
    "{\\color[RGB]{0,0,0}{\\lambda_1}} = 1, \\quad {\\color[RGB]{0,0,0}{\\lambda_2}} = -1",
    "\\operatorname{Re} {\\color[RGB]{0,0,0}{\\lambda_1}} = 1 \\neq 0, \\quad \\operatorname{Re} {\\color[RGB]{0,0,0}{\\lambda_2}} = -1 \\neq 0",
  ]);
  assert.deepEqual(eigenLines([[0, -1], [1, 0]], "continuous"), ["\\lambda = \\pm i", "\\operatorname{Re} \\lambda = 0"]);
  assert.deepEqual(eigenLines([[0, 1], [-1, -0.5]], "continuous"), ["\\lambda = -0.25 \\pm 0.97 i", "\\operatorname{Re} \\lambda = -0.25 \\neq 0"]);
  const rotation = eigenLines([[Math.cos(0.5), -Math.sin(0.5)], [Math.sin(0.5), Math.cos(0.5)]], "discrete");
  assert.equal(rotation[1], "\\abs{\\lambda} = 1");
  const shear = eigenLines([[1, 1], [0, 1]], "discrete");
  assert.match(shear[0], /= 1$/);
  assert.equal(shear[1], "\\abs{\\lambda_1} = 1");
  assert.equal(shortTex(0.5), "0.5");
  assert.equal(shortTex(-2), "-2");
});

test("orbit iterates a map and stops once it leaves the bound", () => {
  const pts = orbit(([x, y]) => [2 * x, 0.5 * y], [0.1, 1], 10, 1);
  assert.deepEqual(pts.slice(0, 3), [[0.1, 1], [0.2, 0.5], [0.4, 0.25]]);
  // 0.1 · 2⁴ = 1.6 is the first point past the bound, and the last one.
  assert.equal(pts.length, 5);
  assert.equal(orbit(p => p, [0.5, 0.5], 7, 10).length, 8);
});

test("a vector is written as a column or as a row, with one decimal unless told otherwise", () => {
  assert.equal(vectorTex([1, -2.5], "column"), "\\begin{bmatrix} 1.0 \\\\ -2.5 \\end{bmatrix}");
  assert.equal(vectorTex([1, -2.5], "row"), "\\begin{bmatrix} 1.0 & -2.5 \\end{bmatrix}");
  assert.equal(vectorTex([1.5, 2], "column", 2), "\\begin{bmatrix} 1.50 \\\\ 2.00 \\end{bmatrix}");
});

test("a point dragged near the hyperplane lands on it, and one far from it stays put", () => {
  const a: [number, number] = [1, 2];
  const q = projectOntoHyperplane([3, 3], a, 2);
  assertClose(q[0] + 2 * q[1], 2);
  // The projection moves along a.
  assertClose((3 - q[0]) * 2 - (3 - q[1]) * 1, 0);
  assert.deepEqual(placeOnHyperplane([3, 3], a, 2, 0.1), [3, 3]);
  const near = placeOnHyperplane([2.05, 0], a, 2, 0.1);
  assert.ok(onHyperplane(near, a, 2));
  // ⟨a, x⟩ within rounding of b (2.003 would show as 2.00) puts x on H, even with no pixels of tolerance.
  assert.ok(onHyperplane(placeOnHyperplane([2.003, 0], a, 2, 0), a, 2));
  assert.equal(onHyperplane([2.02, 0], a, 2), false);
});

test("the normal vector can be dragged to 0, and then x stays where it is", () => {
  assert.deepEqual(placeNormal([0.12, -0.08]), [0, 0]);
  const a = placeNormal([0.98, 2.03]);
  assertClose(a[0], 1);
  assertClose(a[1], 2);
  for (const b of [0, 0.001, 2]) assert.deepEqual(placeOnHyperplane([1.5, 2], [0, 0], b, 0.1), [1.5, 2]);
  // With a = 0, every x is in H if b = 0, and none is otherwise.
  assert.equal(onHyperplane([1.5, 2], [0, 0], 0), true);
  assert.equal(onHyperplane([1.5, 2], [0, 0], 2), false);
});

test("lineInBox clips a line to the box, or finds that it misses", () => {
  const seen = lineInBox([0, 1], [1, 0], [-3, 3], [-2, 2]);
  assert.deepEqual(seen, [[-3, 1], [3, 1]]);
  const diag = lineInBox([0, 0], [1, 1], [-1, 1], [-2, 2])!;
  assert.deepEqual(diag, [[-1, -1], [1, 1]]);
  assert.equal(lineInBox([0, 5], [1, 0], [-3, 3], [-2, 2]), null);
  assert.equal(lineInBox([5, 5], [1, -0.1], [-1, 1], [-1, 1]), null);
});

test("entryGroups gathers the entries with the same formula, and entryName names them", () => {
  const m = [["1 + (sin(t))^2", "-sin(t) cos(t)"], ["-sin(t)  cos(t)", "1 + (cos(t))^2"]];
  const groups = entryGroups(m);
  assert.equal(groups.length, 3);
  assert.deepEqual(groups[1].places, [[0, 1], [1, 0]]);
  assert.deepEqual(entryGroups([["0", "t"], ["0", "0"]], [[0, 1]]), [{ formula: "t", places: [[0, 1]] }]);
  assert.equal(entryName("A", [0, 1]), "a_{12}(t)");
});

test("realEigenvalues of a symmetric matrix, and none for a rotation", () => {
  const t = 0.7, s = Math.sin(t), c = Math.cos(t);
  const e = realEigenvalues([[1 + s * s, -s * c], [-s * c, 1 + c * c]])!;
  assertClose(e[0], 2);
  assertClose(e[1], 1);
  assert.equal(realEigenvalues([[0, -1], [1, 0]]), null);
});

test("legendre finds the point where f′ = p and the transform p x − f(x)", () => {
  const sq = FUNCTIONS.square.f, ex = FUNCTIONS.exp.f, qu = FUNCTIONS.quartic.f;
  assertClose(slopeAt(sq, 1.5), 3, 1e-6);
  assertClose(tangentPoint(sq, 3), 1.5, 1e-6);
  for (const p of [-3, -0.5, 0, 1.2, 4]) assertClose(legendre(sq, p).value, (p * p) / 4, 1e-6);
  for (const p of [0.2, 1, 2.5, 4]) assertClose(legendre(ex, p).value, p * Math.log(p) - p, 1e-6);
  for (const p of [-3, -1, 0.4, 2]) assertClose(legendre(qu, p).value, 0.75 * Math.abs(p) ** (4 / 3), 1e-6);
  // The slider's slopes are values of f′ inside the plot of f.
  for (const c of Object.values(FUNCTIONS)) {
    for (const p of c.p) {
      const x = tangentPoint(c.f, p);
      assert.ok(x > c.x[0] && x < c.x[1], `${c.text}: x = ${x} for p = ${p}`);
      // The tangent line's intercept −f*(p) and the point of tangency are in view.
      const v = legendre(c.f, p).value;
      assert.ok(-v > c.y[0] && c.f(x) < c.y[1], `${c.text}: p = ${p}`);
      assert.ok(v > c.fy[0] && v < c.fy[1], `${c.text}: f*(${p}) = ${v}`);
    }
  }
});
