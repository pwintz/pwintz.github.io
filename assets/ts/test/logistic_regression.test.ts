import { test } from "node:test";
import assert from "node:assert/strict";
import { logLikelihood, logisticFit, logisticLines, probabilityTex, relax, separation, sigmoid } from "../src/figures/logistic_regression";
import { fixed } from "../src/figures/widget";

type Pt = [number, number];
const overlapping: Pt[] = [[0.5, 0], [1.25, 0], [2, 0], [2.5, 1], [3, 0], [3.75, 1], [4.5, 1], [5.25, 1]];

test("sigmoid is 1/2 at 0 and stays finite far out", () => {
  assert.equal(sigmoid(0), 0.5);
  assert.ok(Math.abs(sigmoid(2) + sigmoid(-2) - 1) < 1e-12);
  assert.equal(sigmoid(-1000), 0);
  assert.equal(sigmoid(1000), 1);
});

test("logisticFit maximizes the likelihood: the gradient is 0 at the fit", () => {
  const fit = logisticFit(overlapping)!;
  assert.ok(fit);
  let g0 = 0, g1 = 0;
  for (const [x, y] of overlapping) {
    const p = sigmoid(fit.a + fit.b * x);
    g0 += y - p; g1 += (y - p) * x;
  }
  assert.ok(Math.abs(g0) < 1e-8 && Math.abs(g1) < 1e-8);
  assert.ok(fit.b > 0);
  const best = logLikelihood(overlapping, fit.a, fit.b);
  for (const [da, db] of [[0.1, 0], [0, 0.1], [-0.1, 0.05]]) assert.ok(logLikelihood(overlapping, fit.a + da, fit.b + db) < best);
});

test("separation: separated outcomes and outcomes that are all the same have no fit", () => {
  assert.equal(separation(overlapping), null);
  assert.deepEqual(separation([[1, 0], [2, 0], [3, 1], [4, 1]]), { kind: "split", at: 2.5, onesRight: true });
  assert.deepEqual(separation([[1, 1], [2, 0]]), { kind: "split", at: 1.5, onesRight: false });
  // A tie at the boundary still has no maximum.
  assert.deepEqual(separation([[1, 0], [2, 0], [2, 1], [3, 1]]), { kind: "split", at: 2, onesRight: true });
  assert.deepEqual(separation([[1, 1], [2, 1]]), { kind: "one", y: 1 });
  assert.equal(logisticFit([[1, 0], [2, 0], [3, 1], [4, 1]]), null);
});

test("logisticLines: the fit and the probability of the outcomes, or why there is no fit", () => {
  const [fit, prob] = logisticLines(overlapping, "ab");
  assert.match(fit, /^a = .*b = /);
  assert.match(prob, /^\\text\{probability\} = .*\(\\text\{best\}\)$/);
  assert.doesNotMatch(prob, /prod|ln|ell/);
  const beta = logisticLines(overlapping, "beta");
  assert.match(beta[0], /^\\beta_0 = .*\\beta_1 = /);
  assert.match(beta[1], /^\\text\{likelihood\} = /);
  assert.match(logisticLines([[1, 0], [3, 1]], "ab")[0], /Separated: no best } a, b/);
  assert.match(logisticLines([[1, 1], [3, 1]], "beta")[0], /All outcomes 1: no best } \\beta_0, \\beta_1/);
  assert.match(logisticLines([[1, 1], [3, 1]], "beta")[1], /closer to 1/);
  assert.match(logisticLines([[1, 0], [3, 1]], "beta")[1], /steeper/);
});

test("logisticLines with a shift: the moved numbers, a lower probability, and the best one beside it", () => {
  const best = logisticFit(overlapping)!;
  const [nums, prob] = logisticLines(overlapping, "ab", { a: 1, b: 0 });
  assert.ok(nums.includes(fixed(best.a + 1).replace("−", "-")));
  const shown = Number(/= ([\d.]+) /.exec(prob)![1]), bestShown = Number(/best: \} ([\d.]+)/.exec(prob)![1]);
  assert.ok(shown < bestShown);
});

test("relax pulls an offset back toward 0 and ends at exactly 0", () => {
  assert.ok(Math.abs(relax(1, 0.1, 8) - Math.exp(-1)) < 1e-12);
  assert.equal(relax(-2, 0, 8), -2);
  let v = 3;
  for (let i = 0; i < 200 && v !== 0; i++) v = relax(v, 0.016, 8);
  assert.equal(v, 0);
});

test("probabilityTex writes two significant digits, and scientific notation below 0.001", () => {
  assert.equal(probabilityTex(0.01234), "0.012");
  assert.equal(probabilityTex(0.5), "0.5");
  assert.equal(probabilityTex(0.0000234), "2.3 \\times 10^{-5}");
});

test("outcomes all at one x have a fit: the flat curve at the fraction of 1s", () => {
  const pts: Pt[] = [[2, 0], [2, 1], [2, 1], [2, 1]];
  assert.equal(separation(pts), null);
  const fit = logisticFit(pts)!;
  assert.equal(fit.b, 0);
  assert.ok(Math.abs(sigmoid(fit.a) - 0.75) < 1e-12);
});
