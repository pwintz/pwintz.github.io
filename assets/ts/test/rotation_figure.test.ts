import { test } from "node:test";
import assert from "node:assert/strict";
import { assertArrayClose, assertClose } from "./helpers";
import { cameraFromParams, rotationFromParams, turned } from "../src/figures/rotation";

const DEG = Math.PI / 180;

test("rotationFromParams: normalizes the axis and converts degrees to radians", () => {
  const { axis, angle } = rotationFromParams({ axis: [0, 2, 0], angle: 90 });
  assertArrayClose(axis, [0, 1, 0]);
  assertClose(angle, Math.PI / 2);
});

test("rotationFromParams: defaults to the z-axis and the angle 0", () => {
  const { axis, angle } = rotationFromParams({});
  assert.deepEqual(axis, [0, 0, 1]);
  assert.equal(angle, 0);
});

test("rotationFromParams: a zero or malformed axis falls back to the z-axis", () => {
  assert.deepEqual(rotationFromParams({ axis: [0, 0, 0], angle: 30 }).axis, [0, 0, 1]);
  assert.deepEqual(rotationFromParams({ axis: [1, "a", 0] }).axis, [0, 0, 1]);
  assert.deepEqual(rotationFromParams({ axis: [1, 0] }).axis, [0, 0, 1]);
  assert.equal(rotationFromParams({ angle: "90" }).angle, 0);
});

test("cameraFromParams: degrees to radians, with the default view and the elevation kept off the poles", () => {
  const given = cameraFromParams({ view: [10, 20] });
  assertClose(given.az, 10 * DEG);
  assertClose(given.el, 20 * DEG);
  const fallback = cameraFromParams({});
  assertClose(fallback.az, 35 * DEG);
  assertClose(fallback.el, 22 * DEG);
  assertClose(cameraFromParams({ view: [0, 90] }).el, 89 * DEG);
});

test("turned: waits at 0, turns smoothly, and waits at 1", () => {
  assert.equal(turned(0), 0);
  assert.equal(turned(0.5), 0);
  assertClose(turned(0.8 + 2.5 / 2), 0.5);
  assert.equal(turned(0.8 + 2.5), 1);
  assert.equal(turned(4.5), 1);
});

test("rotationFromParams: Euler angles give the rotation whose yaw, pitch, and roll they are", async () => {
  const { eulerToMat, matToEuler, qFromAxisAngle, qToMat } = await import("../src/rotation/rotation_math");
  const { axis, angle } = rotationFromParams({ euler: [40, 25, 30] });
  const r = qToMat(qFromAxisAngle(axis, angle));
  const back = matToEuler(r, [2, 1, 0], false).map(v => (v * 180) / Math.PI);
  [40, 25, 30].forEach((v, i) => assert.ok(Math.abs(back[i] - v) < 1e-9, `angle ${i}: ${back[i]}`));
  const expected = eulerToMat([2, 1, 0], [40, 25, 30].map(v => (v * Math.PI) / 180) as [number, number, number], false);
  r.forEach((row, i) => row.forEach((v, j) => assert.ok(Math.abs(v - expected[i][j]) < 1e-9)));
});

test("bodyAxisLabel: the R fades in by tenths and is plain at full opacity", async () => {
  const { bodyAxisLabel } = await import("../src/rotation/airplane_view");
  assert.deepEqual(bodyAxisLabel(0, 1), { text: "Re₁", tex: "R \\vect{e}_1" });
  assert.equal(bodyAxisLabel(1, 0).tex, "\\style{opacity: 0}{R} \\vect{e}_2");
  assert.equal(bodyAxisLabel(1, 0).text, "e₂");
  assert.equal(bodyAxisLabel(2, 0.34).tex, "\\style{opacity: 0.3}{R} \\vect{e}_3");
  assert.equal(bodyAxisLabel(2, 1.5).tex, "R \\vect{e}_3");
});

test("eulerTurned: the yaw, the pitch, and the roll turn one after another", async () => {
  const { eulerTurned } = await import("../src/figures/rotation");
  assert.deepEqual(eulerTurned(0), [0, 0, 0]);
  // Halfway through the yaw: the pitch and the roll wait.
  const yawHalf = eulerTurned(0.8 + 0.8);
  assertClose(yawHalf[0], 0.5);
  assert.deepEqual(yawHalf.slice(1), [0, 0]);
  // Halfway through the pitch: the yaw is done and the roll waits.
  const pitchHalf = eulerTurned(0.8 + 2.0 + 0.8);
  assert.equal(pitchHalf[0], 1);
  assertClose(pitchHalf[1], 0.5);
  assert.equal(pitchHalf[2], 0);
  // Halfway through the roll, and done at the end of the roll.
  assertClose(eulerTurned(0.8 + 4.0 + 0.8)[2], 0.5);
  assert.deepEqual(eulerTurned(0.8 + 4.0 + 1.6), [1, 1, 1]);
});
