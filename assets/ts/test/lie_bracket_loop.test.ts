// The figure of the Lie derivative of g along f: its value, the loop of flows, and the box's lines.
import { test } from "node:test";
import assert from "node:assert/strict";
import { assertClose } from "./helpers";
import { bracketF, bracketG, bracketLines, bracketLoop, freeSide, lieDerivativeOfField } from "../src/figures/lie_bracket_loop";

test("L_f g(x) = (∂g/∂x) f(x) − (∂f/∂x) g(x) = (−x₁, x₂)", () => {
  for (const x of [[1, 1], [-2, 0.5], [0, 0], [2.5, -1.5]] as [number, number][]) {
    const l = lieDerivativeOfField(x);
    assertClose(l[0], -x[0]);
    assertClose(l[1], x[1]);
  }
  // Against a direct difference quotient of the Jacobians.
  const x: [number, number] = [0.7, -1.2], h = 1e-6;
  const dg = (v: [number, number]): [number, number] => {
    const a = bracketG([x[0] + h * v[0], x[1] + h * v[1]]), b = bracketG([x[0] - h * v[0], x[1] - h * v[1]]);
    return [(a[0] - b[0]) / (2 * h), (a[1] - b[1]) / (2 * h)];
  };
  const df = (v: [number, number]): [number, number] => {
    const a = bracketF([x[0] + h * v[0], x[1] + h * v[1]]), b = bracketF([x[0] - h * v[0], x[1] - h * v[1]]);
    return [(a[0] - b[0]) / (2 * h), (a[1] - b[1]) / (2 * h)];
  };
  const a = dg(bracketF(x)), b = df(bracketG(x)), l = lieDerivativeOfField(x);
  assertClose(l[0], a[0] - b[0], 1e-6);
  assertClose(l[1], a[1] - b[1], 1e-6);
});

test("the loop's gap is about t² L_f g(x) for small t", () => {
  const x: [number, number] = [1, 1];
  const l = lieDerivativeOfField(x);
  for (const t of [0.2, 0.1, 0.05]) {
    const { gap, legs } = bracketLoop(x, t);
    assert.equal(legs.length, 4);
    assertClose(gap[0] / (t * t), l[0], 3 * t);
    assertClose(gap[1] / (t * t), l[1], 3 * t);
  }
  // With t = 0 the loop doesn't move.
  assert.deepEqual(bracketLoop(x, 0).gap, [0, 0]);
});

test("the box's lines", () => {
  const lines = bracketLines([1, 2], 0.5);
  assert.equal(lines.length, 3);
  assert.match(lines[1], /\\begin\{bmatrix\} -1\.0 \\\\ 2\.0 \\end\{bmatrix\}$/);
  assert.match(lines[2], /^\\frac\{1\}\{t\^2\} \\vect\{d\}\(t\)/);
  assert.equal(bracketLines([1, 2], 0).length, 2);
});

test("the label of x goes on the side farthest from the arrows", () => {
  assert.equal(freeSide([]), "ne");
  assert.equal(freeSide([[1, 0]]), "w");
  assert.equal(freeSide([[1, 0], [0, 1], [-1, 0]]), "s");
  assert.equal(freeSide([[1, 1], [0, 0]]), "sw");
});
