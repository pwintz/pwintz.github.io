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
