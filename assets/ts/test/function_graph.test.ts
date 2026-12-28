// The figure of a function's graph with a point that the reader drags along it.
import { test } from "node:test";
import assert from "node:assert/strict";
import { GRAPHS, graphLines, nearestStop, sharedView } from "../src/figures/function_graph";

test("the shared view shows every function's part of the plane", () => {
  const fns = Object.values(GRAPHS), view = sharedView(fns);
  for (const g of fns) {
    assert.ok(view.x[0] <= g.x[0] && view.x[1] >= g.x[1]);
    assert.ok(view.y[0] <= g.y[0] && view.y[1] >= g.y[1]);
  }
});

test("x moves in steps of 0.1 and keeps the point in view", () => {
  const { square, line } = GRAPHS;
  assert.equal(nearestStop(line.f, 1.234, [-4, 4], [-2, 5]), 1.2);
  const far = nearestStop(square.f, -4, [-4, 4], [-1, 5]);
  assert.ok(far < -2 && far * far < 5);
  assert.ok(Object.is(nearestStop(line.f, -0.01, [-4, 4], [-2, 5]), 0));
});

test("x can go where f(x) is undefined", () => {
  assert.equal(nearestStop(GRAPHS.sqrt.f, -1, [-4, 4], [-1, 5]), -1);
});

test("the box works out f(x) and the point, exactly or rounded", () => {
  const [value, point] = graphLines(GRAPHS.square, -1.5);
  assert.match(value, /\)\^2 = 2\.25$/);
  assert.match(point, / = \(.*2\.25\)$/);
  assert.match(graphLines(GRAPHS.sqrt, 2)[0], /\\approx 1\.41$/);
  assert.match(graphLines(GRAPHS.square, 1.5, true)[0], /}y = /);
});

test("the box says that f(x) is undefined, with as many lines", () => {
  const lines = graphLines(GRAPHS.sqrt, -1);
  assert.match(lines[0], /undefined/);
  assert.equal(lines.length, 2);
  assert.match(lines[1], /no point at/);
});

test("a number put in for x is in parentheses where it is multiplied or raised to a power", () => {
  assert.equal(GRAPHS.square.tex("x"), "x^2");
  assert.equal(GRAPHS.square.tex("-1.5"), "(-1.5)^2");
  assert.equal(GRAPHS.line.tex("-1.5"), "0.5 (-1.5) + 1");
});
