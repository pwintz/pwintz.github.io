// The correlation-cloud figure: random points whose correlation is the value set by a slider.
import { test } from "node:test";
import assert from "node:assert/strict";
import { correlatedPoints, correlationSentence, sampleCorrelation } from "../src/figures/correlation_cloud";
import { gaussianNoise } from "../src/figures/matched_filter";

const noise = gaussianNoise(300, 11);
const u = noise.slice(0, 150), v = noise.slice(150);

test("the points have exactly the chosen correlation", () => {
  for (const r of [-1, -0.75, -0.3, 0, 0.01, 0.5, 0.99, 1]) {
    const points = correlatedPoints(u, v, r);
    assert.equal(points.length, 150);
    assert.ok(Math.abs(sampleCorrelation(points)! - r) < 1e-9, `r = ${r}`);
  }
});

test("the points are centered at the given center, and x does not depend on r", () => {
  const a = correlatedPoints(u, v, 0.2, 5, 1.4), b = correlatedPoints(u, v, -0.8, 5, 1.4);
  const mean = (w: number[]) => w.reduce((s, t) => s + t, 0) / w.length;
  assert.ok(Math.abs(mean(a.map(p => p[0])) - 5) < 1e-9);
  assert.ok(Math.abs(mean(a.map(p => p[1])) - 5) < 1e-9);
  assert.deepEqual(a.map(p => p[0]), b.map(p => p[0]));
});

test("at correlation ±1, the points lie on a line", () => {
  for (const r of [1, -1]) {
    for (const [x, y] of correlatedPoints(u, v, r, 5, 1.4)) assert.ok(Math.abs(y - 5 - r * (x - 5)) < 1e-9);
  }
});

test("the correlation of data is undefined when x or y does not vary", () => {
  assert.equal(sampleCorrelation([[1, 2], [1, 3], [1, 4]]), null);
  assert.equal(sampleCorrelation([[1, 2], [2, 3], [3, 4]]), 1);
});

test("the sentence says whether y tends to rise or fall as x rises", () => {
  assert.match(correlationSentence(0.6), /^Positive correlation/);
  assert.match(correlationSentence(-0.2), /^Negative correlation/);
  assert.match(correlationSentence(0.004), /^No correlation/);
  assert.match(correlationSentence(-0.004), /^No correlation/);
  assert.match(correlationSentence(1), /line that rises/);
  assert.match(correlationSentence(-1), /line that falls/);
});
