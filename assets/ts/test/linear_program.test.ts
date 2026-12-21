import { test } from "node:test";
import assert from "node:assert/strict";
import { pointInPolygon } from "../src/figures/geometry";
import { PROBLEMS, atCorner, short, verdictText } from "../src/figures/linear_program";

test("each problem's best point is the best among the points of its feasible set", () => {
  for (const pr of PROBLEMS) {
    const best = pr.f(pr.best);
    for (let i = 0; i <= 120; i++) {
      for (let j = 0; j <= 120; j++) {
        const q: [number, number] = [-0.5 + (5.5 * i) / 120, -0.5 + (5.5 * j) / 120];
        if (!pointInPolygon(q, pr.region)) continue;
        const v = pr.f(q);
        assert.ok(pr.goal === "max" ? v <= best + 1e-9 : v >= best - 1e-9, `${pr.id}: ${q} gives ${v}, better than ${best}`);
      }
    }
  }
});

test("the linear programs have their best value at a corner, and the others don't", () => {
  for (const pr of PROBLEMS) assert.equal(atCorner(pr), pr.yes, pr.id);
});

test("each level set passes through points with that value", () => {
  for (const pr of PROBLEMS) {
    const v = pr.f(pr.start);
    for (const line of pr.level(v)) {
      // The points of a polyline that is a long straight line are its far ends; check a point between them.
      const [a, b] = [line[0], line[line.length - 1]];
      const mid: [number, number] = line.length === 2 ? [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] : line[Math.floor(line.length / 2)];
      assert.ok(Math.abs(pr.f(mid) - v) < 1e-6, `${pr.id}: ${pr.f(mid)} vs ${v}`);
    }
  }
});

test("verdictText says whether the problem is a linear program, and where its best value is", () => {
  const triangle = PROBLEMS.find(p => p.id === "triangle")!, disk = PROBLEMS.find(p => p.id === "quarter-disk")!;
  assert.equal(verdictText(triangle), "The expression and each constraint are linear, so this is a linear program. The largest value, 12, is at the corner (4, 0).");
  assert.match(verdictText(disk), /isn't a linear program\. The largest value, 14\.42, is at \(3\.33, 2\.22\), which isn't a corner\./);
  assert.equal(short(-0.004), "0");
  assert.equal(short(2.5), "2.5");
});
