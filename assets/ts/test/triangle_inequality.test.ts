// The triangle inequality figure's box line.
import { test } from "node:test";
import assert from "node:assert/strict";
import { triangleLine } from "../src/figures/triangle_inequality";

test("the box compares one side with the other two together", () => {
  const line = triangleLine(5, 3, 4, ["C", "A", "B"], 1);
  assert.match(line, /^C = .*5\.0.* \\le A \+ B = .*3\.0.* \+ .*4\.0.* = .*7\.0/);
});
