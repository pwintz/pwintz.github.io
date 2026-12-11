// The regulation figure: the plant ẏ = −y + u + d under open-loop, P, and PI control, with a step disturbance.
import { test } from "node:test";
import assert from "node:assert/strict";
import { assertClose } from "./helpers";
import { CONTROLLER_IDS, disturbance, regulationLines, settled, simulate } from "../src/figures/regulation";

const o = { r: 1, d: -0.6, k: 2, td: 6 };

test("the disturbance is a step at t_d", () => {
  assert.equal(disturbance(5.99, o), 0);
  assert.equal(disturbance(6, o), -0.6);
});

test("the open-loop output matches the exact solution", () => {
  // u = r: y = r(1 − e^(−t)) before t_d, and then it moves toward r + D.
  const { t, y } = simulate("open-loop", o, 14);
  for (let i = 0; i < t.length; i += 100) {
    const before = 1 - Math.exp(-Math.min(t[i], 6));
    const exact = t[i] <= 6 ? before : 0.4 + (before - 0.4) * Math.exp(-(t[i] - 6));
    assertClose(y[i], exact, 1e-8, `t = ${t[i]}`);
  }
});

test("each output settles at its predicted value", () => {
  for (const d of [-1, -0.3, 0.8]) {
    for (const k of [0.5, 2, 5]) {
      const s = { ...o, d, k };
      for (const id of CONTROLLER_IDS) {
        const { y } = simulate(id, s, 60);
        assertClose(y[y.length - 1], settled(id, s), 1e-6, `${id}, D = ${d}, k = ${k}`);
      }
    }
  }
  // Before the disturbance, P control with the feedforward and PI control both reach r.
  const { t, y } = simulate("p", o, 14);
  assertClose(y[t.findIndex(v => v >= 5.999)], 1, 1e-4);
});

test("the box's lines", () => {
  const lines = regulationLines(CONTROLLER_IDS, o);
  assert.equal(lines.length, 4);
  assert.match(lines[1], /y \\to r \+ D = .*0\.40/);
  assert.match(lines[2], /r \+ D\/\(1 \+ k\) = .*0\.80/);
  assert.match(lines[3], /\\int_0\^t/);
});
