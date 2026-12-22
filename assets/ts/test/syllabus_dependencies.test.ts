import { test } from "node:test";
import assert from "node:assert/strict";
import { questionDependents, questionsRead } from "../src/syllabus/dependencies";
import { QUESTIONS } from "../src/syllabus/questions";

const deps = questionDependents();
const affected = (from: string) => (deps.get(from) ?? []).map(d => d.id);

test("questionsRead finds answers read behind && and ?:", () => {
  const read = questionsRead(s => s.choice.passGate === "kOfN" && (s.multi.teamRoles ?? []).length ? s.field["drop.hw"] : null);
  assert.deepEqual([...read].sort(), ["dropLowest", "passGate", "teamRoles"]);
});

test("dependents come from relevance tests, roles, context notes, and filled-in fields", () => {
  assert.ok(affected("homework").includes("late"));                // A question shown only for some answers
  assert.ok(affected("teamRoles").includes("teamTasks"));          // Roles from another question
  assert.ok(affected("examEnd").includes("examIds"));              // A context note
  assert.ok(affected("examSchedule").includes("passGate"));        // "Of the exams" is filled in
  assert.ok(!affected("passGate").includes("passGate"));           // No question depends on itself
});

test("each dependent question comes after the questions it depends on", () => {
  // Exam versions and the exam room setup each note the other; the note on exam versions waits
  // until the room setup is answered.
  const allowed = new Set(["proctoring→examVersions"]);
  const order = new Map(QUESTIONS.map((q, i) => [q.id, i]));
  const backward = [...deps].flatMap(([from, list]) => list.filter(d => order.get(d.id)! < order.get(from)!).map(d => `${from}→${d.id}`));
  assert.deepEqual(backward.filter(e => !allowed.has(e)), []);
});
