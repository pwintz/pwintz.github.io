// The interpolation figure and the tracking-vs-rendezvous figure: the math behind what they draw.
import { test } from "node:test";
import assert from "node:assert/strict";
import { assertClose } from "./helpers";
import { DATA_X, brokenLine, kindAt, lagrange, trueValue } from "../src/figures/interpolation";
import {
  START, T_END, cubicMeet, cubicReach, interceptAt, rendezvousAt, target, targetAcceleration, targetVelocity, trackingPath,
} from "../src/figures/tracking_rendezvous";

test("the fitted functions pass through the data points", () => {
  const ys = DATA_X.map(trueValue);
  DATA_X.forEach((x, i) => {
    assertClose(lagrange(DATA_X, ys, x), ys[i], 1e-12);
    assertClose(brokenLine(DATA_X, ys, x), ys[i], 1e-12);
  });
  // The polynomial through points on a line is the line, and the broken line continues its end pieces.
  assertClose(lagrange([0, 1, 2], [1, 3, 5], 7), 15, 1e-12);
  assertClose(brokenLine([0, 1, 3], [0, 2, 3], 5), 4, 1e-12);
  assertClose(brokenLine([0, 1, 3], [0, 2, 3], -1), -2, 1e-12);
});

test("interpolation is close to the true values, and extrapolation is far off", () => {
  const ys = DATA_X.map(trueValue);
  assert.equal(kindAt(DATA_X, 2.5), "interpolation");
  assert.equal(kindAt(DATA_X, 5), "interpolation");
  assert.equal(kindAt(DATA_X, 6.5), "extrapolation");
  assert.equal(kindAt(DATA_X, 0.5), "extrapolation");
  for (const x of [1.5, 2.5, 3.5, 4.5]) assert.ok(Math.abs(lagrange(DATA_X, ys, x) - trueValue(x)) < 0.1, `x = ${x}`);
  for (const x of [7, 8, -1]) assert.ok(Math.abs(lagrange(DATA_X, ys, x) - trueValue(x)) > 1, `x = ${x}`);
});

test("the target's velocity and acceleration are the derivatives of its position", () => {
  const h = 1e-5;
  for (const t of [0, 1.3, 4]) {
    const [a, b] = [target(t - h), target(t + h)];
    assertClose((b[0] - a[0]) / (2 * h), targetVelocity(t)[0], 1e-6);
    assertClose((b[1] - a[1]) / (2 * h), targetVelocity(t)[1], 1e-6);
    const [c, d] = [targetVelocity(t - h), targetVelocity(t + h)];
    assertClose((d[1] - c[1]) / (2 * h), targetAcceleration(t)[1], 1e-6);
  }
});

test("rendezvous meets the target with its velocity at t_f, and starts at rest", () => {
  const tf = 7;
  const [p0, v0] = rendezvousAt(0, tf);
  assert.deepEqual(p0, START);
  assert.deepEqual(v0, [0, 0]);
  const [pf, vf] = cubicMeet(START, [0, 0], target(tf), targetVelocity(tf), tf, tf);
  assertClose(pf[0], target(tf)[0], 1e-12);
  assertClose(pf[1], target(tf)[1], 1e-12);
  assertClose(vf[0], targetVelocity(tf)[0], 1e-12);
  assertClose(vf[1], targetVelocity(tf)[1], 1e-12);
  // Before t_f, the vehicle is away from the target.
  const [pm] = rendezvousAt(3, tf);
  assert.ok(Math.hypot(pm[0] - target(3)[0], pm[1] - target(3)[1]) > 1);
});

test("the tracking vehicle closes in on the target and stays with it", () => {
  const h = 0.01, path = trackingPath(h);
  assert.equal(path.length, Math.round(T_END / h) + 1);
  const dist = (t: number) => {
    const q = path[Math.round(t / h)], g = target(t);
    return Math.hypot(q[0] - g[0], q[1] - g[1]);
  };
  assert.ok(dist(0) > 3);
  for (const t of [6, 8, 10]) assert.ok(dist(t) < 0.1, `distance ${dist(t)} at t = ${t}`);
});

test("interception reaches the target's position at t_f, with its own velocity, and coasts on", () => {
  const tf = 7;
  const [p0, v0] = interceptAt(0, tf);
  assert.deepEqual(p0, START);
  assert.deepEqual(v0, [0, 0]);
  const [pf, vf] = interceptAt(tf, tf);
  assertClose(pf[0], target(tf)[0], 1e-12);
  assertClose(pf[1], target(tf)[1], 1e-12);
  // The least-effort path ends without acceleration, and not with the target's velocity.
  const h = 1e-5, [, va] = cubicReach(START, [0, 0], target(tf), tf, tf - h);
  assertClose((vf[0] - va[0]) / h, 0, 1e-4);
  assertClose((vf[1] - va[1]) / h, 0, 1e-4);
  assert.ok(Math.hypot(vf[0] - targetVelocity(tf)[0], vf[1] - targetVelocity(tf)[1]) > 0.1);
  // After t_f, it moves on at that velocity, away from the target.
  const [p9] = interceptAt(tf + 2, tf);
  assertClose(p9[0], pf[0] + 2 * vf[0], 1e-12);
  assert.ok(Math.hypot(p9[0] - target(tf + 2)[0], p9[1] - target(tf + 2)[1]) > 0.2);
});
