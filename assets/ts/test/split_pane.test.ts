import { test } from "node:test";
import assert from "node:assert/strict";
import { clampShare, validShare } from "../src/common/split_pane";

const limits = { minLeft: 400, minRight: 300 };

test("a share that leaves both panes enough room is kept", () => {
  assert.equal(clampShare(0.5, 1000, limits), 0.5);
});

test("each pane keeps its smallest width", () => {
  assert.equal(clampShare(0, 1000, limits), 0.4);
  assert.equal(clampShare(1, 1000, limits), 0.7);
});

test("without room for both smallest widths, the panes share it in proportion to them", () => {
  for (const share of [0, 0.5, 1]) assert.equal(clampShare(share, 350, limits), 4 / 7);
  assert.equal(clampShare(0.9, 0, limits), 4 / 7);
  // The same share where the two cases meet.
  assert.ok(Math.abs(clampShare(0, 700.001, limits) - 4 / 7) < 1e-5);
});

test("a saved share must be a number between 0 and 1", () => {
  assert.equal(validShare(0.6), 0.6);
  for (const bad of [null, "0.6", 0, 1, -2, NaN, {}]) assert.equal(validShare(bad), null);
});
