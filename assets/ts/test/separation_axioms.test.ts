import { test } from "node:test";
import assert from "node:assert/strict";
import { Pt, distanceToBoundary, pointInPolygon, translate } from "../src/figures/geometry";
import {
  MAX_V, OpenBox, Placed, disjointSide, firstInside, halfOpenSquare, intervalOfV, missingSide, roundDown, boxTex, boxesMeet, hasOrigin, isOpenBox, notOpenText, SHAPE_1, SHAPE_2, around, excludingRadius, gapBetween, isOpenInSierpinski, separatingRadius, without,
} from "../src/figures/separation_axioms";

const point = (x: number, y: number): Placed => ({ at: [x, y], shape: null });
const set1 = (x: number, y: number): Placed => ({ at: [x, y], shape: SHAPE_1 });
const set2 = (x: number, y: number): Placed => ({ at: [x, y], shape: SHAPE_2 });
// The smallest gap in the tests.
const MIN_GAP = 0.04;
const disjoint = (P: Pt[], Q: Pt[]) => !P.some(p => pointInPolygon(p, Q)) && !Q.some(q => pointInPolygon(q, P));

test("the shapes are convex, so that moving their boundaries outward gives the points near them", () => {
  for (const S of [SHAPE_1, SHAPE_2]) {
    S.forEach((b, i) => {
      const a = S[(i + S.length - 1) % S.length], c = S[(i + 1) % S.length];
      assert.ok((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]) > 0);
    });
  }
});

test("the gap is the distance between two objects, and 0 when they intersect", () => {
  assert.equal(gapBetween(point(0, 0), point(3, 4)), 5);
  assert.equal(gapBetween(point(0.1, 0), set1(0, 0)), 0);
  assert.equal(gapBetween(set1(0, 0), set2(0.3, 0)), 0);
  const g = gapBetween(set1(-1, 0), set2(1, 0));
  assert.ok(g > 0.7 && g < 1.2, String(g));
  assert.ok(Math.abs(gapBetween(point(2, 0), set1(0, 0)) - gapBetween(set1(0, 0), point(2, 0))) < 1e-12);
});

test("the open set around an object reaches the radius from it", () => {
  const o = set1(0.4, -0.2), S = translate(SHAPE_1, 0.4, -0.2);
  for (const p of around(o, 0.25)) assert.ok(Math.abs(distanceToBoundary(p, S) - 0.25) < 2e-3);
});

test("U and V contain their objects and are disjoint, for points and for sets, at every gap", () => {
  for (const make of [[point, point], [point, set2], [set1, set2]] as const) {
    for (let k = 0; k < 24; k++) {
      const t = (2 * Math.PI * k) / 24, other = make[1](0, 0);
      for (const d of [0.05, 0.6, 1.4, 2.5]) {
        const moved = make[0](0, 0);
        moved.at = [d * Math.cos(t), d * Math.sin(t)];
        const gap = gapBetween(moved, other);
        if (gap < MIN_GAP) continue;
        const r = separatingRadius(gap);
        const U = around(moved, r), V = around(other, r);
        assert.ok(disjoint(U, V));
        assert.ok(pointInPolygon(moved.at, U) && pointInPolygon(other.at, V));
      }
    }
  }
});

test("for T₁, V leaves out x", () => {
  for (const gap of [MIN_GAP, 0.7, 3]) assert.ok(excludingRadius(gap) < gap);
});

test("in the Sierpiński space, {0} is closed and {1} is not", () => {
  assert.deepEqual(without(0), [1]);
  assert.equal(isOpenInSierpinski(without(0)), true);
  assert.deepEqual(without(1), [0]);
  assert.equal(isOpenInSierpinski(without(1)), false);
});

const box = (mid: number, lo = -1, hi = 1): OpenBox => ({ lo, hi, mid });

test("on the line with two origins, a set with an origin is open only if it has the line on both sides of the origin", () => {
  assert.deepEqual([hasOrigin(box(0.24), 0), hasOrigin(box(0.24), 1), isOpenBox(box(0.24))], [true, false, true]);
  assert.deepEqual([hasOrigin(box(0), 0), hasOrigin(box(0), 1), isOpenBox(box(0))], [true, true, true]);
  // Above the line: only the origin.
  assert.deepEqual([hasOrigin(box(0.5), 0), isOpenBox(box(0.5))], [true, false]);
  // Above both: empty, so open.
  assert.deepEqual([hasOrigin(box(1), 0), isOpenBox(box(1))], [false, true]);
  // Beside the origins: an interval of the line.
  assert.deepEqual([hasOrigin(box(0.24, 0.1, 1), 0), isOpenBox(box(0.24, 0.1, 1))], [false, true]);
});

test("a set in the line with two origins is written as intervals and origins", () => {
  assert.equal(boxTex(box(0.24, -1.3, 1)), "(-1.30, 0) \\cup \\setdef{0_1} \\cup (0, 1.00)");
  assert.equal(boxTex(box(0)), "(-1.00, 0) \\cup \\setdef{0_1, 0_2} \\cup (0, 1.00)");
  assert.equal(boxTex(box(0.5)), "\\setdef{0_1}");
  assert.equal(boxTex(box(1)), "\\emptyset");
  assert.equal(boxTex(box(0.24, 0, 1)), "(0, 1.00)");
});

test("open sets that contain the two origins always meet", () => {
  let checked = 0;
  for (let mu = -1; mu <= 1; mu += 0.05) for (let mv = -1; mv <= 1; mv += 0.05) for (const a of [0.02, 0.1, 1]) for (const b of [0.2, 1]) {
    const u = box(mu, -a, b), v = box(mv, -b, a);
    if (!isOpenBox(u) || !isOpenBox(v) || !hasOrigin(u, 0) || !hasOrigin(v, 1)) continue;
    checked++;
    assert.ok(boxesMeet(u, v));
  }
  assert.ok(checked > 100);
  assert.equal(boxesMeet(box(0.24, -1, 0.2), box(-0.24, 0.3, 1)), false);
  // Apart from each other, above and below the line.
  assert.equal(boxesMeet(box(0.5), box(-0.5)), false);
});

test("a set that is not open is one origin without the line, and the warning names that origin", () => {
  let checked = 0;
  for (let mid = -1.2; mid <= 1.2; mid += 0.01) for (const lo of [-1, -0.01, 0, 0.3]) {
    const b = box(mid, lo, 1);
    if (isOpenBox(b)) continue;
    checked++;
    const i = hasOrigin(b, 0) ? 1 : 2;
    assert.equal(boxTex(b), `\\setdef{0_${i}}`);
    assert.equal(notOpenText("U", b), `$U$ is not open because it contains $0_${i}$ but not the points of the line near $0_${i}$`);
  }
  assert.ok(checked > 10);
});

test("numbers are rounded down to the decimals that are shown", () => {
  assert.equal(roundDown(0.459).toFixed(2), "0.45");
  assert.equal(roundDown(0.3).toFixed(2), "0.30");
  assert.ok(Math.abs(roundDown(0.0037) - 0.003) < 1e-12);
});

test("the half-open squares at two distinct points of the Sorgenfrey plane are disjoint", () => {
  for (const [p, q] of [[[0, 0], [0.5, 0.1]], [[0, 0], [-0.1, 0.09]], [[0.2, 1], [0.2, -1]], [[0, 0], [2, 2]]] as [Pt, Pt][]) {
    const side = disjointSide(p, q);
    assert.ok(side > 0 && (Math.abs(p[0] - q[0]) >= side || Math.abs(p[1] - q[1]) >= side));
  }
});

test("the square at a point outside a closed set misses the closed set", () => {
  for (let t = 0; t < 2 * Math.PI; t += 0.1) for (const d of [0.62, 0.8, 1.2]) {
    const p: Pt = [d * Math.cos(t), d * Math.sin(t)], side = missingSide(p, SHAPE_2);
    assert.ok(side > 0);
    const square = halfOpenSquare(p, side, 50);
    assert.ok(disjoint(square, SHAPE_2), String([t, d, side]));
  }
});

test("the intervals of V around the points of K are disjoint", () => {
  for (let n = 1; n < 500; n++) assert.ok(intervalOfV(n + 1, MAX_V)[1] <= intervalOfV(n, MAX_V)[0] + 1e-12);
});

test("the point 1/n where U and V meet is the first one in (-a, a)", () => {
  assert.equal(firstInside(0), null);
  assert.equal(firstInside(0.4), 3);
  // 1/2 is not in (-0.5, 0.5).
  assert.equal(firstInside(0.5), 3);
  for (let k = 4; k <= 55; k++) {
    const a = k / 100, n = firstInside(a)!;
    assert.ok(1 / n < a && 1 / (n - 1) >= a - 1e-12);
  }
});
