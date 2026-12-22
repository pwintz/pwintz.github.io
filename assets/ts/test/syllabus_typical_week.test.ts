import { test } from "node:test";
import assert from "node:assert/strict";
import { meetingDayNames, typicalWeek } from "../src/syllabus/typical_week";
import { FIELD_BY_ID } from "../src/syllabus/questions";

const answers = (choice: Record<string, string> = {}, field: Record<string, string> = {}) => ({ choice, multi: {}, field });

test("meetingDayNames lists the class days in week order", () => {
  assert.deepEqual(meetingDayNames(answers({}, { "course.days": "friday,monday,wednesday" })), ["Monday", "Wednesday", "Friday"]);
  assert.deepEqual(meetingDayNames(answers()), []);
});

test("typicalWeek uses the class days", () => {
  const mwf = { "course.days": "monday,wednesday,friday" };
  assert.equal(typicalWeek("lecture", answers({}, mwf)), "Monday, Wednesday, and Friday | New material in lecture");
  assert.equal(typicalWeek("practiceDay", answers({}, mwf)), "Monday and Wednesday | New material in lecture\nFriday | Practice problems in groups");
  assert.equal(typicalWeek("flipped", answers({}, { "course.days": "tuesday,thursday" })),
    "Before Tuesday and Thursday | Watch the videos or do the reading\nTuesday and Thursday | Practice problems in class, with help from the teaching team");
});

test("typicalWeek without class days and with one class day", () => {
  assert.equal(typicalWeek("lecture", answers()), "Class days | New material in lecture");
  assert.equal(typicalWeek("practiceDay", answers({}, { "course.days": "monday" })), "Monday | New material in lecture, then practice problems in groups");
  assert.equal(typicalWeek("unknown", answers()), "");
});

test("typicalWeek adds sections, quizzes, and the homework deadline", () => {
  const text = typicalWeek("lecture", answers({ discussion: "required", quizzes: "section", hwDay: "thursday", dueTime: "evening" }, { "course.days": "tuesday,thursday", "due.time": "5:00 pm" }));
  assert.equal(text, "Tuesday and Thursday | New material in lecture\nDiscussion section | Practice problems with a TA, and a quiz\nThursday, 5:00 pm | Homework due");
  assert.match(typicalWeek("lecture", answers({ quizzes: "lecture" }, { "course.days": "monday,wednesday" })), /^Monday \| Short quiz in lecture/m);
  assert.match(typicalWeek("lecture", answers({ homework: "quizzes", hwDay: "friday" })), /^Friday \| Homework quiz$/m);
});

test("the typical-week buttons ignore the homework day when it is hidden", () => {
  const fill = FIELD_BY_ID.get("cadence.list")?.fills?.[0];
  assert.ok(fill);
  // Homework quizzes and no other take-home work: the homework day question is hidden.
  assert.doesNotMatch(fill.text(answers({ homework: "quizzes", hwDay: "friday" })), /Friday/);
  assert.match(fill.text(answers({ homework: "quizzes", quizzes: "online", hwDay: "friday" })), /^Friday \| Homework quiz$/m);
});
