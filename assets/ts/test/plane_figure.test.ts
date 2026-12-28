import { test } from "node:test";
import assert from "node:assert/strict";
import { assertClose } from "./helpers";
import { parseFormulaIn } from "../src/figures/expression";
import { integersIn } from "../src/figures/function_plot";
import { Affine, IDENTITY, SPIN_TIMES, ShapeSpec, applyAffine, applyMap, clipHalfPlane, labelSpotAlong, polarRegion, composeAffine, constantValue, distanceToLine, dragInstruction, dragTo, firstStretchIn, fitExtent, integrate, keySymbol, keyedShapes, lerpAffine, reflectionAcross, regionOf, rotationAbout, spinAngle, translucent } from "../src/figures/plane_figure";
import { POINT_LABEL_GAP, pointAnchors, sideAnchors, sideDirection } from "../src/figures/widget";
import { labelCenter } from "../src/common/scene3d";

test("parseFormulaIn reads formulas of several variables", () => {
  const f = parseFormulaIn("x^2 - 3 y", ["x", "y"]);
  assert.equal(f([2, 1]), 1);
  const g = parseFormulaIn("(1 - q^2) p - q", ["q", "p"]);
  assert.equal(g([2, 1]), -5);
  assert.throws(() => parseFormulaIn("x + z", ["x", "y"]), /Unknown name "z"/);
});

test("integersIn lists the integers in an interval", () => {
  assert.deepEqual(integersIn(0.5, 4), [1, 2, 3, 4]);
  assert.deepEqual(integersIn(-1, 1), [-1, 0, 1]);
  assert.deepEqual(integersIn(2.2, 2.8), []);
});

test("applyMap applies a matrix, or nothing without one", () => {
  assert.deepEqual(applyMap([[0, -1], [1, 0]], [1, 0]), [0, 1]);
  assert.deepEqual(applyMap([[2, 0], [0, 3]], [1, 1]), [2, 3]);
  assert.deepEqual(applyMap(undefined, [4, 5]), [4, 5]);
});

test("constantValue reads numbers and formulas without variables", () => {
  assert.equal(constantValue(2), 2);
  assertClose(constantValue("2 pi"), 2 * Math.PI);
});

test("clipHalfPlane keeps the part of a polygon on one side of a line", () => {
  const square: [number, number][] = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  // The left half: points p with p · (1, 0) ≤ 0.
  const left = clipHalfPlane(square, [0, 0], [1, 0]);
  assert.deepEqual(left.map(([x, y]) => [x, y]).sort(), [[-1, -1], [-1, 1], [0, -1], [0, 1]].sort());
  assert.equal(clipHalfPlane(square, [-2, 0], [1, 0]).length, 0);
  assert.equal(clipHalfPlane(square, [2, 0], [1, 0]).length, 4);
});

test("fitExtent fits both ranges on the canvas", () => {
  // A wide canvas: the x-range decides.
  assertClose(fitExtent([0, 8], [-1, 1], 400, 100), 1);
  // A square canvas: the larger half-range.
  assertClose(fitExtent([-1, 1], [-3, 3], 300, 300), 3);
});

test("translucent turns a hex color into rgba", () => {
  assert.equal(translucent("#0072B2", 0.2), "rgba(0, 114, 178, 0.2)");
});

test("integrate follows the harmonic oscillator around the circle", () => {
  const pts = integrate(([x, y]) => [y, -x], [1, 0], 2 * Math.PI);
  const [x, y] = pts[pts.length - 1];
  assertClose(x, 1, 1e-6);
  assertClose(y, 0, 1e-6);
  for (const [a, b] of pts) assertClose(Math.hypot(a, b), 1, 1e-6);
  // Backward in time, it turns the other way.
  const back = integrate(([x, y]) => [y, -x], [1, 0], -Math.PI / 2);
  assertClose(back[back.length - 1][1], 1, 1e-6);
});

test("integrate stops when the solution blows up", () => {
  // ẋ = x² from 1 reaches infinity at time 1.
  const pts = integrate(([x]) => [x * x, 0], [1, 0], 2, 0.001, 1e3);
  assert.ok(pts.length < 1100, `${pts.length} points`);
});

test("reflectionAcross reflects across a line, and twice is the identity", () => {
  // Across y = x: (2, 1) goes to (1, 2).
  const r = reflectionAcross([0, 0], [1, 1]);
  const p = applyAffine(r, [2, 1]);
  assertClose(p[0], 1, 1e-12);
  assertClose(p[1], 2, 1e-12);
  // Across the vertical line x = 1: (3, 5) goes to (−1, 5).
  const v = applyAffine(reflectionAcross([1, 0], [0, 2]), [3, 5]);
  assertClose(v[0], -1, 1e-12);
  assertClose(v[1], 5, 1e-12);
  // Reflecting twice gives back every point.
  const twice = composeAffine(r, r);
  const q = applyAffine(twice, [0.3, -4]);
  assertClose(q[0], 0.3, 1e-12);
  assertClose(q[1], -4, 1e-12);
});

test("composeAffine applies the inner map first", () => {
  const shift: Affine = { m: [[1, 0], [0, 1]], b: [1, 0] };
  const double: Affine = { m: [[2, 0], [0, 2]], b: [0, 0] };
  assert.deepEqual(applyAffine(composeAffine(double, shift), [1, 1]), [4, 2]);
  assert.deepEqual(applyAffine(composeAffine(shift, double), [1, 1]), [3, 2]);
});

test("lerpAffine goes from one map to the other, flattening a reflection halfway", () => {
  const r = reflectionAcross([0, 0], [1, 0]);
  assert.deepEqual(lerpAffine(IDENTITY, r, 0), IDENTITY);
  assert.deepEqual(lerpAffine(IDENTITY, r, 1), r);
  // Halfway through a reflection across the x-axis, every point is on the axis.
  assertClose(applyAffine(lerpAffine(IDENTITY, r, 0.5), [2, 3])[1], 0, 1e-12);
});

test("distanceToLine measures across the line", () => {
  assertClose(distanceToLine([0, 1], [0, 0], [1, 1]), Math.SQRT1_2, 1e-12);
  assertClose(distanceToLine([5, 0], [0, 0], [3, 0]), 0, 1e-12);
});

test("rotationAbout turns about the given point", () => {
  // A quarter turn about (1, 1) takes (2, 1) to (1, 2), and leaves (1, 1) in place.
  const r = rotationAbout([1, 1], Math.PI / 2);
  const p = applyAffine(r, [2, 1]);
  assertClose(p[0], 1, 1e-12);
  assertClose(p[1], 2, 1e-12);
  const c = applyAffine(r, [1, 1]);
  assertClose(c[0], 1, 1e-12);
  assertClose(c[1], 1, 1e-12);
});

test("spinAngle rests at the start, eases through the turn, rests at the end, and repeats", () => {
  const { start, turn, end } = SPIN_TIMES;
  const cycle = start + turn + end;
  assert.equal(spinAngle(0, 90), 0);
  assert.equal(spinAngle(start / 2, 90), 0);
  assertClose(spinAngle(start + turn / 2, 90), 45);
  assert.ok(spinAngle(start + turn / 4, 90) < 22.5);
  assert.equal(spinAngle(start + turn + end / 2, 90), 90);
  assert.equal(spinAngle(cycle + start / 2, 90), 0);
  assertClose(spinAngle(2 * cycle + start + turn / 2, -45), -22.5);
});

test("sideDirection gives the direction of a label's side, with y down", () => {
  assert.deepEqual(sideDirection("center"), [0, 0]);
  assert.deepEqual(sideDirection("n"), [0, -1]);
  assert.deepEqual(sideDirection("s"), [0, 1]);
  assert.deepEqual(sideDirection("e"), [1, 0]);
  assert.deepEqual(sideDirection("w"), [-1, 0]);
  const [x, y] = sideDirection("sw")!;
  assertClose(x, -Math.SQRT1_2);
  assertClose(y, Math.SQRT1_2);
  assert.equal(sideDirection("up"), null);
  assert.equal(sideDirection("ns"), null);
});

test("pointAnchors put a point's label centered on a side first, above, then right, below, and left", () => {
  const a = pointAnchors(10, 20);
  assert.deepEqual(a.slice(0, 4).map(([, , ux, uy]) => [ux, uy]), [[0, -1], [1, 0], [0, 1], [-1, 0]]);
  assert.equal(a.length, 8);
  assert.ok(a.every(([x, y]) => x === 10 && y === 20));
  assert.deepEqual(sideAnchors(1, 2, "e"), [[1, 2, 1, 0]]);
  assert.deepEqual(sideAnchors(1, 2), pointAnchors(1, 2));
  assert.deepEqual(sideAnchors(1, 2, "middle"), pointAnchors(1, 2));
  assert.ok(POINT_LABEL_GAP > 0);
});

test("labelCenter keeps every label the same gap from its point, centered on the side it is on", () => {
  const hw = 30, hh = 8, gap = 6;
  // Above and to the right: centered, with the nearest edge `gap` away.
  assert.deepEqual(labelCenter(100, 100, 0, -1, hw, hh, gap), [100, 100 - hh - gap]);
  assert.deepEqual(labelCenter(100, 100, 1, 0, hw, hh, gap), [100 + hw + gap, 100]);
  // On a diagonal, the nearest corner is `gap` away, for a wide label as for a narrow one.
  for (const w of [5, 30, 80]) {
    const [cx, cy] = labelCenter(0, 0, Math.SQRT1_2, -Math.SQRT1_2, w, hh, gap);
    assertClose(Math.hypot(cx - w, cy + hh), gap);
  }
  // A direction that isn't a unit vector gives the same spot as its unit vector.
  const [x1, y1] = labelCenter(0, 0, 2, 0, hw, hh, gap);
  assert.deepEqual([x1, y1], [hw + gap, 0]);
  assert.deepEqual(labelCenter(5, 7, 0, 0, hw, hh, gap), [5, 7]);
});

test("a dragged point stays in the view and away from the point it must not reach", () => {
  assert.deepEqual(dragTo([1, 1], [-1, 5], [-1, 3], null), [1, 1]);
  const kept = dragTo([9, -9], [-1, 5], [-1, 3], null);
  assert.ok(kept[0] < 5 && kept[0] > 4.8 && kept[1] > -1 && kept[1] < -0.8, String(kept));
  // Onto A at (0, 0.5): pushed 0.3 away from A, along the way it came.
  const near = dragTo([0.1, 0.5], [-1, 5], [-1, 3], [0, 0.5]);
  assert.ok(Math.abs(near[0] - 0.3) < 1e-12 && Math.abs(near[1] - 0.5) < 1e-12, String(near));
});

test("a dragged point stays in its region, and off a point without leaving the region", () => {
  const disk = (q: [number, number]): [number, number] => {
    const d = Math.hypot(q[0], q[1]);
    return d <= 1 ? q : [q[0] / d, q[1] / d];
  };
  const kept = dragTo([3, 0], [-5, 5], [-5, 5], null, disk);
  assert.deepEqual(kept, [1, 0]);
  // A cone between the rays at 0° and 90°: pushed off its apex at the origin, along the cone.
  const quadrant = (q: [number, number]): [number, number] => [Math.max(0, q[0]), Math.max(0, q[1])];
  const off = dragTo([-0.1, -0.1], [-5, 5], [-5, 5], [0, 0], quadrant);
  assert.ok(off[0] >= 0 && off[1] >= 0 && Math.hypot(off[0], off[1]) > 0.25, String(off));
});

test("regionOf finds the disk, annulus, or polygon that a dragged point stays in", () => {
  const shapes: ShapeSpec[] = [
    { disk: [0, 0, 2], hole: 0.5, name: "D" },
    { polygon: [[0, 0], [1, 0], [1, 1], [0, 1]], name: "Q" },
    { point: [5, 5], name: "P" },
  ];
  const inD = regionOf("D", shapes)!;
  assert.deepEqual(inD([4, 0]), [2, 0]);
  assert.deepEqual(inD([0.1, 0]), [0.5, 0]);
  assert.deepEqual(regionOf("Q", shapes)!([2, 0.5]), [1, 0.5]);
  assert.deepEqual(regionOf([[0, 0], [1, 0], [0, 1]], shapes)!([0.2, 0.2]), [0.2, 0.2]);
  assert.equal(regionOf("P", shapes), null);
  assert.equal(regionOf("missing", shapes), null);
  assert.equal(regionOf(undefined, shapes), null);
});

test("the instruction to drag names the points' labels, or says the point or the points", () => {
  const tex = (s: string) => `<m>${s}</m>`;
  assert.equal(dragInstruction(["B"], undefined, tex), "Drag <m>B</m>");
  assert.equal(dragInstruction(["x", "y"], undefined, tex), "Drag <m>x</m> or <m>y</m>");
  assert.equal(dragInstruction([undefined], undefined, tex), "Drag the point");
  assert.equal(dragInstruction([undefined, "x"], undefined, tex), "Drag the points");
  assert.equal(dragInstruction([undefined], "Drag the start of a solution <now>", tex), "Drag the start of a solution &lt;now&gt;");
});

test("the key's symbol for a shape", () => {
  assert.deepEqual(keySymbol({ point: [0, 0] }), { symbol: "●" });
  assert.deepEqual(keySymbol({ point: "A", open: true }), { symbol: "○" });
  assert.deepEqual(keySymbol({ hull: ["A", "B"], kind: "conic" }), { symbol: "■" });
  assert.deepEqual(keySymbol({ polygon: [[0, 0], [1, 0], [0, 1]] }), { symbol: "■" });
  assert.deepEqual(keySymbol({ polygon: [[0, 0], [1, 0], [0, 1]], fill: false }), { line: "solid" });
  assert.deepEqual(keySymbol({ line: [[0, 0], [1, 0]], dash: true }), { line: "dashed" });
});

test("the first stretch of a path in view, for its arrowhead", () => {
  const path: [number, number][] = [[-3, 0], [-1, 0], [0, 0], [1, 0], [3, 0], [0.5, 0]];
  assert.deepEqual(firstStretchIn(path, [-2, -2], [2, 2]), [1, 4]);
  assert.deepEqual(firstStretchIn(path, [5, 5], [6, 6]), [6, 6]);
  assert.deepEqual(firstStretchIn([[0, 0], [1, 1]], [-2, -2], [2, 2]), [0, 2]);
});

test("polarRegion cuts the polar set out of a large square: the diamond for the square's corners", () => {
  const area = (poly: [number, number][]) => Math.abs(poly.reduce((a, p, i) => {
    const q = poly[(i + 1) % poly.length];
    return a + p[0] * q[1] - q[0] * p[1];
  }, 0)) / 2;
  const diamond = polarRegion([[1, 1], [-1, 1], [-1, -1], [1, -1]], 10);
  assertClose(area(diamond), 2);
  for (const [x, y] of diamond) assertClose(Math.abs(x) + Math.abs(y), 1);
  // One point: the half-plane x ≤ 1/2 of the square.
  const half = polarRegion([[2, 0]], 10);
  assertClose(area(half), 20 * 10.5);
  assert.ok(half.every(([x]) => x <= 0.5 + 1e-12));
  // A point at the origin cuts nothing off.
  assertClose(area(polarRegion([[0, 0]], 10)), 400);
});

test("labelSpotAlong puts a label partway along a direction, inside the view", () => {
  const lo: [number, number] = [-1, -1], hi: [number, number] = [1, 1];
  // Far from the edge: 0.3 of the view's smaller side; nearer it: a little over halfway to the edge.
  const far = labelSpotAlong([0, -4], [0, 2], [-5, -5], [5, 5])!;
  assertClose(far[0], 0);
  assertClose(far[1], -1);
  const near = labelSpotAlong([0, 0], [1, 0], lo, hi)!;
  assertClose(near[0], 0.55);
  assertClose(near[1], 0);
  // Diagonally, the nearer edge counts.
  const diagonal = labelSpotAlong([0, 0.5], [1, 1], lo, hi)!;
  assertClose(diagonal[0], diagonal[1] - 0.5);
  assert.ok(diagonal[1] < 1);
  // Too near the edge, outside the view, or with no direction: no spot.
  assert.equal(labelSpotAlong([0.9, 0], [1, 0], lo, hi), null);
  assert.equal(labelSpotAlong([2, 0], [1, 0], lo, hi), null);
  assert.equal(labelSpotAlong([0, 0], null, lo, hi), null);
  assert.equal(labelSpotAlong([0, 0], [0, 0], lo, hi), null);
});

test("keyedShapes lists keyed shapes by key_order, then in listed order", () => {
  const shapes: ShapeSpec[] = [
    { hull: ["a", "b"], key: "hull", key_order: 1 },
    { point: [0, 0], name: "a", key: "S" },
    { point: [1, 0], name: "b" },
    { point: [2, 0], key: "T" },
  ];
  assert.deepEqual(keyedShapes(shapes).map(sh => sh.key), ["S", "T", "hull"]);
  assert.deepEqual(keyedShapes(shapes.slice(1)).map(sh => sh.key), ["S", "T"]);
});
