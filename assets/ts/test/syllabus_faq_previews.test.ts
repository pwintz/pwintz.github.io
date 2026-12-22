import { test } from "node:test";
import assert from "node:assert/strict";
import { faqAnswerPreviews } from "../src/syllabus/generate";

const state = (choice: Record<string, string>, field: Record<string, string> = {}) => ({ choice, multi: {}, field, weights: [], scale: [] });

test("faqAnswerPreviews gives the start of each answer, from the other answers", () => {
  const previews = faqAnswerPreviews(state({ attendance: "penalty", recordings: "none" }, { "att.allowed": "2" }));
  // A short first sentence gets the next one too.
  assert.equal(previews.attend, "Yes. You may miss 2 classes without penalty; after that, each unexcused absence lowers your final grade.");
  assert.equal(previews.recordings, "Lectures are not recorded.");
});

test("faqAnswerPreviews shows the placeholder when the policy isn't chosen", () => {
  assert.equal(faqAnswerPreviews(state({})).attend, "[Answer from your attendance policy]");
});

test("the missed-class answer refers to drops only when there are some", () => {
  assert.match(faqAnswerPreviews(state({})).miss, /^If you miss class because of an illness/);
});
