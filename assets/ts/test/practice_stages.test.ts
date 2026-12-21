// Sublevels of a practice path: their labels ("4.2") and their values in the URL (&st=4.2).
import { test } from "node:test";
import assert from "node:assert/strict";
import { levelCount, stageFromParam, stageLabels, Stage } from "../src/common/practice";

const stage = (id: string, sublevel?: number): Stage => ({ id, title: id, note: "", sublevel });
const stages = [stage("a"), stage("b"), stage("c1", 1), stage("c2", 2), stage("c3", 3), stage("d"), stage("e1", 1), stage("e2", 2)];

test("stage labels count levels, not sublevels", () => {
  assert.deepEqual(stageLabels(stages), ["1", "2", "3.1", "3.2", "3.3", "4", "5.1", "5.2"]);
  assert.equal(levelCount(stages), 5);
  assert.deepEqual(stageLabels([stage("a"), stage("b")]), ["1", "2"]);
});

test("a stage from the URL: its label, or a level's number for its first sublevel", () => {
  assert.equal(stageFromParam(stages, "3.2"), 3);
  assert.equal(stageFromParam(stages, "4"), 5);
  assert.equal(stageFromParam(stages, "3"), 2);   // A link from before level 3 had sublevels
  assert.equal(stageFromParam(stages, "5.2"), 7);
  assert.equal(stageFromParam(stages, "3.4"), null);
  assert.equal(stageFromParam(stages, "9"), null);
  assert.equal(stageFromParam(stages, ""), null);
  assert.equal(stageFromParam(stages, null), null);
});
