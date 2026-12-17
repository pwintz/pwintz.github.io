// The Lie derivative figure: V, ∇V, f, L_f V, the box's line, the verdict, the layout, and where the arrows' labels go.
import { test } from "node:test";
import assert from "node:assert/strict";
import { assertClose } from "./helpers";
import { clipToBox, liftedArrow, lieLayout, lieDerivative, lieField, lieGrad, lieLines, lieSign, lieV, lieVerdict, verdictWordsHTML } from "../src/figures/lie_derivative";

test("V has four local minima, at (±1.5, ±1), and its gradient", () => {
  for (const x of [[1.5, 1], [-1.5, 1], [1.5, -1], [-1.5, -1]] as [number, number][]) {
    assert.equal(lieV(x), 0);
    assert.deepEqual(lieGrad(x).map(Math.abs), [0, 0]);
  }
  // A local maximum at 0, and saddles between the minima.
  assertClose(lieV([0, 0]), (2.25 ** 2 + 2) / 32);
  assert.deepEqual(lieGrad([0, 0]).map(Math.abs), [0, 0]);
  assertClose(lieV([0, 1]), 2.25 ** 2 / 32);
  assertClose(lieV([1.5, 0]), 2 / 32);
  // The gradient matches the slopes of V.
  const x: [number, number] = [0.7, -1.3], h = 1e-6;
  assertClose(lieGrad(x)[0], (lieV([x[0] + h, x[1]]) - lieV([x[0] - h, x[1]])) / (2 * h), 1e-6);
  assertClose(lieGrad(x)[1], (lieV([x[0], x[1] + h]) - lieV([x[0], x[1] - h])) / (2 * h), 1e-6);
});

test("the field", () => {
  const f = lieField([Math.PI / 2, 0]);
  assertClose(f[0], 1.5);
  assertClose(f[1], 0);
  // The middles of the swirls, and the corners between them, are equilibria.
  for (const x of [[0, 0], [Math.PI / 2, Math.PI / 2], [Math.PI, 0]] as [number, number][]) {
    assertClose(Math.hypot(...lieField(x)), 0);
  }
});

test("the Lie derivative is ⟨∇V(x), f(x)⟩", () => {
  for (const x of [[2, 0.5], [-2, 1], [0.3, -2.7], [0, 0]] as [number, number][]) {
    const g = lieGrad(x), f = lieField(x);
    assertClose(lieDerivative(x), g[0] * f[0] + g[1] * f[1]);
  }
});

test("the sign counts round-off as 0", () => {
  assert.equal(lieSign([2, 0.5]), 1);
  assert.equal(lieSign([0.5, 2]), -1);
  assert.equal(lieSign([1.5, 1]), 0);
});

test("the verdict", () => {
  assert.match(lieVerdict([2, 0.5]).tex, /> 0$/);
  assert.match(lieVerdict([2, 0.5]).words, /increases/);
  assert.match(lieVerdict([0.5, 2]).words, /decreases/);
  assert.equal(lieVerdict([1.5, 1]).tex, "\\nabla V(\\vect{x}) = 0");
  assert.equal(lieVerdict([0, 0]).tex, "\\vect{f}(\\vect{x}) = 0");
});

test("the verdict's words typeset f(x), V, and x without touching the typeset HTML", () => {
  // Typeset HTML contains the letter x in its attributes and speech text, as MathJax's does.
  const tex = (t: string) => `<m aria-label="x right parenthesis">${t}</m>`;
  assert.equal(
    verdictWordsHTML("so V decreases in the direction of f(x).", tex),
    `so ${tex("V")} decreases in the direction of ${tex("\\vect{f}(\\vect{x})")}.`,
  );
  assert.equal(
    verdictWordsHTML("so x is a critical point of V, and V is level in every direction.", tex),
    `so ${tex("\\vect{x}")} is a critical point of ${tex("V")}, and ${tex("V")} is level in every direction.`,
  );
});

test("the box gives only L_f V(x) = ⟨∇V(x), f(x)⟩ and its value", () => {
  const lines = lieLines([2, 0.5]);
  assert.equal(lines.length, 1);
  assert.equal(lines[0], `L_{\\vect{f}} V(\\vect{x}) = \\ip{\\nabla V(\\vect{x})}{\\vect{f}(\\vect{x})} = ${lieDerivative([2, 0.5]).toFixed(2)}`);
  assert.match(lieLines([0.5, 2])[0], /= -\d\.\d\d$/);
  assert.match(lieLines([1.5, 1])[0], /= 0\.00$/);
});

test("the arrow along the graph climbs by L_f V(x)", () => {
  const x: [number, number] = [2, 0.5];
  const { from, to } = liftedArrow(x);
  assert.deepEqual(from, [2, 0.5, lieV(x)]);
  const f = lieField(x);
  assertClose(to[0], 2 + f[0]);
  assertClose(to[1], 0.5 + f[1]);
  assertClose(to[2] - from[2], lieDerivative(x));
});

test("the plane and the 3D view: side by side on a wide canvas, stacked on a narrow one", () => {
  const wide = lieLayout(700, 300, 40);
  assert.equal(wide.plane.x, 4);
  assert.ok(wide.view.x > wide.plane.x + wide.plane.w);
  assert.equal(wide.plane.w, wide.view.w);
  // The box of calculations is over the plane only, so the view starts at the top.
  assert.equal(wide.view.y, 4);
  assert.ok(wide.plane.y >= 40);
  // A box that reaches over the view pushes it down too.
  assert.ok(lieLayout(700, 400, 40).view.y >= 40);
  const narrow = lieLayout(400, 300, 40);
  assert.equal(narrow.view.x, narrow.plane.x);
  assert.ok(narrow.view.y >= narrow.plane.y + narrow.plane.h);
  assert.ok(narrow.height >= narrow.view.y + narrow.view.h);
});

test("an arrow's label stays on the plot", () => {
  // Inside: the tip itself.
  assert.deepEqual(clipToBox([0, 0], [1, 1], [-3, 3], [-3, 3]), [1, 1]);
  // Off the top: cut where y = 3 − 0.5.
  assert.deepEqual(clipToBox([0, 2], [0, 4], [-3, 3], [-3, 3], 0.5), [0, 2.5]);
  // Off the left and the bottom: the nearer edge wins.
  assert.deepEqual(clipToBox([0, 0], [-6, -4], [-3, 3], [-3, 3]), [-3, -2]);
});
