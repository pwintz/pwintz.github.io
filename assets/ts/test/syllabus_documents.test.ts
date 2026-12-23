import { test } from "node:test";
import assert from "node:assert/strict";
import { setDateStyle } from "../src/syllabus/dates";
import { State, generate } from "../src/syllabus/generate";
import { Block, toHtml } from "../src/syllabus/markup";
import { migrate } from "../src/syllabus/migrate";
import { generatePlan } from "../src/syllabus/plan";
import { PRESETS } from "../src/syllabus/presets";
import { QUESTION_BY_ID, hiddenQuestion, optionHeadings } from "../src/syllabus/questions";
import { generateTeam } from "../src/syllabus/team";

const empty = (): State => ({ choice: {}, multi: {}, field: {}, weights: [], scale: [] });
const answers = (part: Partial<State>): State => ({ ...empty(), ...part });

// All of the text in a document, for searching.
function text(blocks: Block[]): string {
  return blocks.map(b => {
    switch (b.t) {
      case "ul": case "ol": return b.items.map(i => (typeof i === "string" ? i : i.text)).join("\n");
      case "kv": return b.rows.map(([k, v]) => `${k} ${text(v)}`).join("\n");
      case "table": return [b.head.join(" | "), ...b.rows.map(r => r.join(" | "))].join("\n");
      default: return b.text;
    }
  }).join("\n");
}

test("migrate splits the old proctoring options into their own questions", () => {
  const s = migrate(answers({ multi: { proctoring: ["allowed", "bags", "ids", "questions", "time", "incidents", "accommodations"] } }));
  // "What is allowed" and accommodated students now follow from other answers.
  assert.deepEqual(s.multi.proctoring, ["bags"]);
  assert.deepEqual(s.multi.suspectedCheating, ["note"]);
  assert.equal(s.choice.examIds, "during");
  assert.equal(s.choice.examHelp, "clarify");
  assert.equal(s.choice.examEnd, "seated");
  // Answers to the new questions are kept.
  const kept = migrate(answers({ choice: { examEnd: "rows" }, multi: { proctoring: ["time"] } }));
  assert.equal(kept.choice.examEnd, "rows");
  assert.equal(kept.multi.proctoring, undefined);
});

test("migrate turns lecture attendance into what each role does to keep up with lectures", () => {
  const s = migrate(answers({ choice: { "teamLecture.ta": "encouraged", "teamLecture.tutor": "required", "teamLecture.reader": "required" }, multi: { teamRoles: ["ta", "tutor"] } }));
  assert.equal(s.choice["teamContent.ta"], "review");
  assert.equal(s.choice["teamContent.tutor"], "attend");
  assert.equal(s.choice["teamContent.reader"], undefined);
  assert.equal(Object.keys(s.choice).some(k => k.startsWith("teamLecture")), false);
  assert.equal(s.multi.teamLecture, undefined);
  // One answer for every role, from before the choice was per role.
  assert.equal(migrate(answers({ choice: { teamLecture: "notRequired" }, multi: { teamRoles: ["ta"] } })).choice["teamContent.ta"], "review");
  const both = migrate(answers({ multi: { teamRoles: ["ta", "reader"], teamLecture: ["ta", "reader"] } }));
  assert.deepEqual([both.choice["teamContent.ta"], both.choice["teamContent.reader"]], ["attend", "attend"]);
});

test("the examples use only current questions and options", () => {
  for (const [id, preset] of Object.entries(PRESETS)) {
    for (const [key, value] of Object.entries(preset.state.choice)) {
      const [q, role] = key.split(".");
      const question = QUESTION_BY_ID.get(q);
      assert.ok(question, `${id}: unknown question ${q}`);
      if (role) assert.ok(question.roles?.some(r => r.id === role), `${id}: unknown row ${key}`);
      else assert.notEqual(question.kind, "multi", `${id}: ${q} is a multi question`);
      assert.ok(question.options?.some(o => o.id === value), `${id}: unknown option ${key} = ${value}`);
    }
    for (const [q, values] of Object.entries(preset.state.multi)) {
      const question = QUESTION_BY_ID.get(q);
      assert.equal(question?.kind, "multi", `${id}: ${q} isn't a multi question`);
      for (const v of values) assert.ok(question.options?.some(o => o.id === v), `${id}: unknown option ${q} = ${v}`);
    }
  }
});

test("the exam questions write exam-day rules for students and proctors", () => {
  const s = answers({
    choice: { examSchedule: "twoMidterms", examIds: "turnIn", examHelp: "check", examEnd: "front" },
    multi: { proctoring: ["allowed"], teamRoles: ["ta"] },
    field: { "exam.mayLeave": "1", "exam.stayLast": "1" },
  });
  const student = text(generate(s));
  assert.match(student, /Show it to the proctor when you turn in your exam/);
  assert.match(student, /ask a proctor whether an answer is correct/);
  // Bringing the exam to the front goes without saying; leaving early still needs saying.
  assert.doesNotMatch(student, /When time is called|to the front/);
  assert.match(student, /\*\*Finishing early:\*\* You may turn in your exam and leave quietly, except in the last 10 minutes\./);
  const team = text(generateTeam(s));
  assert.match(team, /\*\*IDs\.\*\* Check each student's ID/);
  assert.match(team, /\*\*Checking answers\.\*\*/);
  assert.match(team, /Announce the time remaining at the halfway point and at 15 and 5 minutes\./);
});

test("the syllabus can leave out final grade rounding", () => {
  const rounded = text(generate(answers({ choice: { approach: "fixed", rounding: "nearest" } })));
  assert.match(rounded, /rounded to the nearest whole percent/);
  const unstated = text(generate(answers({ choice: { approach: "fixed", rounding: "unstated" } })));
  assert.doesNotMatch(unstated, /rounded|undefined/);
});

test("the exam weekday sentence is left out when the midterm dates are listed", () => {
  const undated = text(generate(answers({ choice: { examSchedule: "twoMidterms", examDay: "friday" } })));
  assert.match(undated, /Midterm exams are held in class on Fridays\./);
  const dated = text(generate(answers({ choice: { examSchedule: "twoMidterms", examDay: "friday" }, field: { "exam.dates": "2027-01-15; 2027-02-12" } })));
  assert.match(dated, /The midterm exams are on/);
  assert.doesNotMatch(dated, /held in class on Fridays/);
  // Sections and evenings say more than the day, so they stay.
  const section = text(generate(answers({ choice: { examSchedule: "twoMidterms", examDay: "section" }, field: { "exam.dates": "2027-01-15" } })));
  assert.match(section, /held in discussion sections/);
});

test("one midterm makes the exam text singular", () => {
  const one = text(generate(answers({ choice: { examSchedule: "oneMidterm", examDay: "friday", secondChance: "replace" } })));
  assert.match(one, /The midterm exam is held in class on a Friday\./);
  assert.match(one, /higher than your midterm percentage/);
  const dated = text(generate(answers({ choice: { examSchedule: "oneMidterm", examDay: "evening", secondChance: "retake" }, field: { "exam.dates": "2027-02-12" } })));
  assert.match(dated, /The midterm exam is on /);
  assert.match(dated, /The midterm exam is held in the evening/);
  assert.match(dated, /After the midterm, you may take a second version/);
  for (const t of [one, dated]) assert.doesNotMatch(t, /midterm exams are|each midterm|lowest midterm/i);
  const two = text(generate(answers({ choice: { examSchedule: "twoMidterms", examDay: "friday", secondChance: "retake" } })));
  assert.match(two, /Midterm exams are held in class on Fridays\./);
  assert.match(two, /After each midterm/);
});

test("each kind of extra credit is a row of the grade breakdown", () => {
  const weights = [{ kind: "homework", label: "Homework", weight: 100, desc: "" }] as State["weights"];
  const blocks = generate(answers({ choice: { approach: "fixed" }, multi: { extraCredit: ["small", "bonus"] }, field: { "extra.cap": "2%" }, weights }));
  const table = blocks.find(b => b.t === "kv" && b.src === "weights");
  assert.ok(table && table.t === "kv");
  assert.deepEqual(table.rows.map(r => r[0]), ["100% Homework", "Extra credit: optional activities", "Extra credit: exam bonus questions"]);
  assert.match(text(blocks), /at most 2% in total/);
  assert.ok(!blocks.some(b => b.t === "h3" && /Extra Credit/.test(b.text)));
  const none = text(generate(answers({ choice: { approach: "fixed" }, multi: { extraCredit: ["none"] }, weights })));
  assert.match(none, /There is no extra credit in this course\./);
});

test("migrate turns the old extra credit choice into a list", () => {
  const s = migrate(answers({ choice: { extraCredit: "bonus" } }));
  assert.deepEqual(s.multi.extraCredit, ["bonus"]);
  assert.equal(s.choice.extraCredit, undefined);
});

test("the FAQ headings in the syllabus are the headings of the FAQ question's options", () => {
  const options = QUESTION_BY_ID.get("faqs")!.options!;
  const headings = optionHeadings(QUESTION_BY_ID.get("faqs")!);
  const chosen = options.filter(o => o.id !== "none" && !o.relevant).map(o => o.id);
  const blocks = generate(answers({ multi: { faqs: chosen } }));
  const faq = blocks.slice(blocks.findIndex(b => b.t === "h2" && /FAQ/.test(b.text)));
  const shown = faq.filter(b => b.t === "h3").map(b => (b.t === "h3" ? b.text : ""));
  assert.deepEqual(shown, [...new Set(chosen.map(id => headings.get(id)))]);
  // Every question has a heading, except "None".
  for (const o of options) if (o.id !== "none") assert.ok(headings.get(o.id), o.id);
});

test("whether the final exam is cumulative reaches the exams section and the grade breakdown", () => {
  const weights = [{ kind: "final", label: "Final exam", weight: 100, desc: "" }] as State["weights"];
  const recent = text(generate(answers({ choice: { approach: "fixed", examSchedule: "twoMidterms", finalCumulative: "recent" }, weights })));
  assert.match(recent, /Two midterm exams and a final exam\. The final exam is not cumulative: it covers only the material since the last midterm\./);
  assert.match(recent, /Not cumulative: covers the material since the last midterm\./);
  assert.doesNotMatch(recent, /a cumulative final/);
  const cumulative = text(generate(answers({ choice: { approach: "fixed", examSchedule: "oneMidterm", finalCumulative: "cumulative" }, weights })));
  assert.match(cumulative, /The final exam is cumulative: it covers the material from the whole term\./);
  // A final project has no final exam, so the answer is ignored.
  const project = text(generate(answers({ choice: { examSchedule: "project", finalCumulative: "recent" } })));
  assert.doesNotMatch(project, /cumulative/i);
});

test("migrate keeps the cumulative final of the old exam schedules", () => {
  assert.equal(migrate(answers({ choice: { examSchedule: "twoMidterms" } })).choice.finalCumulative, "cumulative");
  assert.equal(migrate(answers({ choice: { examSchedule: "twoMidterms", finalCumulative: "recent" } })).choice.finalCumulative, "recent");
  assert.equal(migrate(answers({ choice: { examSchedule: "frequent" } })).choice.finalCumulative, undefined);
});

test("due dates and extensions are separate questions, and no extensions hides where they are kept", () => {
  const gs = { submitPlatform: "gradescope", gsDueDates: "both", gsExtensions: "platform" };
  assert.equal(hiddenQuestion(answers({ choice: gs }), "gsExtensions"), false);
  assert.equal(hiddenQuestion(answers({ choice: { ...gs, extensions: "no" } }), "gsExtensions"), true);
  assert.equal(hiddenQuestion(answers({ choice: { ...gs, gsDueDates: "platform" } }), "gsExtensions"), true);
  assert.match(text(generate(answers({ choice: gs }))), /\*\*Extensions\*\* are recorded on Gradescope/);
  const none = answers({ choice: { ...gs, extensions: "no", late: "none", exceptions: "subject", teamExceptions: "taShort" } });
  const student = text(generate(none));
  assert.doesNotMatch(student, /\*\*Extensions\*\*|request an extension|\(extensions, /);
  assert.match(student, /Late work is not accepted, and there are no extensions/);
  assert.doesNotMatch(text(generateTeam(none)), /You may grant extensions/);
  const platformOnly = text(generate(answers({ choice: { ...gs, gsDueDates: "platform" } })));
  assert.match(platformOnly, /\*\*Due dates and extensions\*\* for work submitted on Gradescope are listed on Gradescope\./);
});

test("migrate splits where due dates and extensions are kept", () => {
  const m = (old: string) => migrate(answers({ choice: { gsExtensions: old } })).choice;
  assert.deepEqual([m("noDates").gsDueDates, m("noDates").gsExtensions], ["platform", undefined]);
  assert.deepEqual([m("flags").gsDueDates, m("flags").gsExtensions], ["both", "platform"]);
  assert.deepEqual([m("both").gsDueDates, m("both").gsExtensions], ["both", "both"]);
});

test("FAQ answers point to the syllabus section for policies written in the instructor's own words", () => {
  const own = ["contact", "attendance", "switchSection", "submitPlatform", "collaboration", "regrades", "textbook"];
  const s = answers({
    choice: { ...Object.fromEntries(own.map(q => [q, "custom"])), discussion: "required" },
    multi: { faqs: ["contact", "attend", "switchSection", "submit", "collab", "regrade", "textbook"] },
  });
  const faq = text(generate(s));
  assert.doesNotMatch(faq, /Answer from your/);
  assert.match(faq, /See Academic Integrity, above\. On exams, all work must be your own\./);
});

test("the student syllabus says who answers regrade requests", () => {
  const s = answers({ choice: { regrades: "platform", regradeHandler: "headTA" }, field: { "team.regradeTA": "Ada Lovelace", "team.regradeDue": "three days" } });
  const student = text(generate(s));
  assert.match(student, /One TA answers every regrade request, usually within three days\./);
  assert.doesNotMatch(student, /Ada Lovelace/);
  assert.match(student, /A regrade request should include:/);
  assert.match(student, /submit a separate request for each problem/);
  // The platform attaches each request to its assignment and problem.
  assert.doesNotMatch(student, /Which work/);
  const written = text(generate(answers({ choice: { regrades: "written" } })));
  assert.match(written, /Which work:\*\* the assignment or exam, and the problem and part\./);
});

test("the teaching team syllabus lists lecture attendance, duties, and course tasks", () => {
  const s = answers({
    choice: { format: "lecture", recordings: "posted", "teamTasks.videos": "headTA", "teamTasks.pages": "tas", "teamTasks.rubrics": "instructor", "teamContent.ta": "review", "teamContent.reader": "attend" },
    multi: { teamRoles: ["ta", "reader"], teamConduct: ["reporting"] },
    field: { "team.headTA": "Grace Hopper", "team.taHours": "20" },
  });
  const team = text(generateTeam(s));
  assert.match(team, /\*\*Review each lecture before section\*\*: read the lecture notes or slides on .*, or watch the recording, .* This time counts toward your hours/);
  assert.match(team, /\*\*Attend lectures\*\*, so that you grade with the same methods.* Lecture time counts toward your hours\./);
  assert.match(team, /Role \| Main duties \| Hours per week/);
  assert.match(team, /Head TA \(Grace Hopper\) \| The TA duties and upload lecture videos\./);
  assert.match(team, /TAs take turns to create assignment pages/);
  assert.match(team, /Write rubrics \| Instructor \|/);
  // Tasks that don't apply (no tutors) aren't listed.
  assert.doesNotMatch(team, /Coordinate tutors/);
  assert.match(team, /team members are required to report/);
  assert.match(team, /what you learn in other ways/);
});

test("the instructor checklist assigns tasks and records the planning decisions", () => {
  const s = answers({
    choice: { homework: "problemSets", recordings: "posted", "teamTasks.videos": "tas", lateAdds: "extend", prereqs: "strict", examSchedule: "oneMidterm", missedExam: "makeup" },
    multi: { teamRoles: ["ta"], struggling: ["gradebook"] },
    field: { "course.prereqs": "MATH 20", "lateAdd.window": "two weeks after enrolling" },
  });
  const plan = text(generatePlan(s));
  assert.match(plan, /☐ Upload the week's lecture recordings \(TAs, in turns\)\./);
  assert.match(plan, /☐ \*\*5 days after:\*\* Hold makeup exams/);
  assert.match(plan, /get until two weeks after enrolling/);
  assert.match(plan, /The prerequisites \(MATH 20\) are enforced, without waivers\./);
  assert.match(plan, /After the first quiz, in week 4, and after each midterm: check the gradebook/);
  // Unanswered planning decisions are placeholders.
  assert.match(text(generatePlan(empty())), /\{\{Decide how to handle late adds\}\}/);
});

test("every example writes every document without errors", () => {
  for (const preset of Object.values(PRESETS)) {
    const s = migrate(structuredClone(preset.state));
    for (const doc of [generate, generateTeam, generatePlan]) assert.ok(doc(s).length > 0);
  }
});

test("exam versions and accommodation timing reach every document", () => {
  const s = answers({
    choice: { examSchedule: "twoMidterms", examVersions: "three", accommodationTiming: "window" },
    field: { "accom.window": "1 hour before to 3 hours after the main exam starts" },
    multi: { proctoring: ["accommodations"], teamRoles: ["ta"] },
  });
  assert.match(text(generate(s)), /starting any time from 1 hour before to 3 hours after the main exam starts/);
  assert.match(text(generate(s)), /Don't discuss an exam with anyone until everyone has taken it/);
  const team = text(generateTeam(s));
  assert.match(team, /Give version C to students who arrive late/);
  assert.match(team, /version C of the exam, starting any time from 1 hour before/);
  assert.match(text(generatePlan(s)), /Make versions B and C/);
});

test("the instructor checklist dates each exam's tasks from its lead times", () => {
  const s = answers({
    choice: { examSchedule: "oneMidterm", missedExam: "makeup" },
    field: { "exam.dates": "2026-10-21", "course.finalDate": "2026-12-08", "lead.write": "10" },
  });
  setDateStyle("iso");
  const plan = text(generatePlan(s));
  assert.match(plan, /☐ \*\*10 days before:\*\* Write the exam/);
  assert.match(plan, /\*\*Midterm: 2026-10-21\*\*/);
  assert.match(plan, /☐ 2026-10-11: Write the exam/);
  assert.match(plan, /☐ 2026-10-26: Hold makeup exams/);
  assert.match(plan, /\*\*Final exam: 2026-12-08\*\*/);
  assert.match(plan, /☐ 2026-11-28: Write the exam/);
  setDateStyle(undefined);
});

test("migrate turns early or late accommodated exams into a range of start times", () => {
  const s = migrate(answers({ choice: { accommodationTiming: "late" } }));
  assert.equal(s.choice.accommodationTiming, "window");
  assert.equal(s.field["accom.window"], "the start of the main exam until later the same day");
});

test("the course website's uses include the instructor's own", () => {
  const s = answers({ multi: { lmsUses: ["grades", "custom"] }, field: { "lmsUses.custom": "Practice exams\nOffice hours queue" } });
  assert.match(JSON.stringify(generate(s)), /"Your scores","Practice exams","Office hours queue"/);
});

test("course links: every link is listed once in Course basics, and uses of the course website link to their pages", () => {
  const links = QUESTION_BY_ID.get("links");
  assert.ok(links?.fields?.length);
  assert.equal(new Set(links.fields.map(f => f.id)).size, links.fields.length);
  const s = answers({ multi: { lmsUses: ["notes", "readings"] }, field: { "lms.link.notes": "https://example.edu/notes" } });
  assert.match(JSON.stringify(generate(s)), /\[Class notes\]\(https:\/\/example.edu\/notes\)","Readings"/);
  assert.deepEqual(migrate(answers({ multi: { lmsUses: ["materials", "grades"] } })).multi.lmsUses, ["notes", "readings", "grades"]);
});

test("section quiz stakes are their own question, and completion grading migrates to it", () => {
  const s = migrate(answers({ choice: { quizzes: "section", sectionQuizGrading: "completion" } }));
  assert.equal(s.choice.sectionQuizStakes, "completion");
  assert.equal(s.choice.sectionQuizGrading, undefined);
  const team = text(generateTeam(answers({ choice: { quizzes: "section", discussion: "required", sectionQuizGrading: "ownTA", sectionQuizStakes: "high" }, multi: { teamRoles: ["ta"] } })));
  assert.match(team, /Grade your own section's quizzes .* The quizzes are high stakes, so follow the rubric exactly/);
});

test("migrate turns the old restroom rule into every restroom answer", () => {
  const s = migrate(answers({ multi: { proctoring: ["bags", "restroom"] } }));
  assert.deepEqual(s.multi.proctoring, ["bags"]);
  assert.deepEqual(s.multi.restroom, ["oneAtATime", "phone", "exam", "id", "log"]);
});

test("restroom break rules appear in the student syllabus and the proctor instructions", () => {
  const s = answers({ choice: { examSchedule: "twoMidterms" }, multi: { restroom: ["oneAtATime", "phone", "exam"] } });
  const student = text(generate(s));
  assert.match(student, /\*\*Restroom breaks:\*\* One student at a time\. Before you leave, give the proctor your phone and your exam, and pick them up when you return\./);
  assert.doesNotMatch(student, /student ID/);
  const team = text(generateTeam(s));
  assert.match(team, /\*\*Restroom breaks\.\*\* One student at a time\. Before leaving, the student hands you their phone and exam\. Return the items when they come back\./);
  // Only the ID: the roster check and a reminder to bring the ID.
  const idOnly = answers({ choice: { examSchedule: "twoMidterms" }, multi: { restroom: ["id", "log"] } });
  assert.match(text(generate(idOnly)), /give the proctor your student ID, and pick it up when you return\. The proctor records when you leave and return\. Bring your student ID to every exam\./);
  assert.match(text(generateTeam(idOnly)), /check the ID against the roster.*Note the time out and back\. Return the student ID when they come back\./);
});

test("exam wearables change what the syllabus allows and bans", () => {
  const base = { choice: { examSchedule: "twoMidterms", examAids: "closed" }, multi: { proctoring: ["bags"] } };
  const banned = text(generate(answers(base)));
  assert.match(banned, /Nothing else is allowed, including phones, smartwatches, and earbuds\./);
  assert.match(banned, /Smartwatches and earbuds are not allowed\./);
  const s = answers({ ...base, multi: { ...base.multi, examWearables: ["earplugs", "smartwatches"] } });
  const student = text(generate(s));
  assert.match(student, /foam earplugs, and smartwatches\. Nothing else is allowed, including phones and earbuds\./);
  assert.match(student, /Earbuds are not allowed\./);
  assert.match(text(generateTeam(s)), /no phones, earbuds, or other electronic devices/);
});

test("suspected-cheating steps make one proctor instruction", () => {
  const s = answers({ choice: { examSchedule: "twoMidterms" }, multi: { suspectedCheating: ["note", "warn", "nameId", "nameChart"] } });
  const moved = text(generateTeam(answers({ multi: { suspectedCheating: ["move", "alert"] } })));
  assert.match(moved, /Don't confront the student\. Ask the student to move to another seat, without accusing them.*Alert me right away, by message or in person\./);
  assert.doesNotMatch(moved, /Tell me after the exam/);
  const team = text(generateTeam(s));
  assert.match(team, /\*\*Suspected cheating\.\*\* Quietly warn the student.*Don't take their exam\. Get the student's name from their student ID\. Write down the student, seat, time, and what you saw\. Tell me after the exam\./);
  // The seating chart counts only with assigned seating.
  assert.doesNotMatch(team, /seating chart/);
  const assigned = answers({ ...s, multi: { ...s.multi, proctoring: ["assigned"] } });
  assert.match(text(generateTeam(assigned)), /Find the student's name on the seating chart\./);
});

test("leaving early and staying seated at the end are separate choices", () => {
  const end = (field: Record<string, string>) => text(generate(answers({ choice: { examSchedule: "twoMidterms", examEnd: "front" }, field })));
  assert.match(end({ "exam.mayLeave": "1", "exam.stayLast": "1" }), /You may turn in your exam and leave quietly, except in the last 10 minutes\./);
  assert.match(end({ "exam.mayLeave": "1" }), /You may turn in your exam and leave quietly\./);
  assert.match(end({ "exam.stayLast": "1", "exam.stayMinutes": "15" }), /Stay seated in the last 15 minutes, so that you don't disturb students who are finishing\./);
  const migrated = migrate(answers({ field: { "exam.leaveEarly": "1" } }));
  assert.equal(migrated.field["exam.mayLeave"], "1");
  assert.equal(migrated.field["exam.stayLast"], "1");
  assert.equal(migrated.field["exam.leaveEarly"], undefined);
});

test("a linked extensions spreadsheet becomes a link in the team guide and the checklist", () => {
  const s = answers({ choice: { extensionLog: "spreadsheet" }, field: { "team.extensionSheet": "[the Extensions sheet](https://example.com/sheet)" } });
  const html = (blocks: Block[]) => toHtml(blocks, "lms");
  assert.match(html(generateTeam(s)), /<a href="https:\/\/example\.com\/sheet"[^>]*>the Extensions sheet<\/a>/);
  assert.match(html(generatePlan(s)), /Create <a href="https:\/\/example\.com\/sheet"[^>]*>the Extensions sheet<\/a>/);
});

test("the teaching team syllabus says when lecture time is unpaid, and what counts toward paid hours", () => {
  const s = answers({
    choice: { "teamContent.reader": "unpaid" },
    multi: { teamRoles: ["reader"], teamTimesheet: ["meetings", "solve", "prep", "extra"] },
    field: { "team.readerHours": "10" },
  });
  const team = text(generateTeam(s));
  assert.match(team, /\*\*Lectures aren't part of your duties\.\*\* Grade from the rubric and solutions\. You may attend or review lectures on your own time, but that time doesn't count toward your hours\./);
  assert.match(team, /about 10 hours per week \(see Hours and Timesheets, below\)\./);
  assert.match(team, /Count the duties above toward your hours, and also:/);
  assert.match(team, /Team meetings and training\./);
  assert.match(team, /Working the problems, and reading the solutions and rubric, before grading\./);
  // Preparing for section doesn't apply to readers.
  assert.doesNotMatch(team, /Preparing for section/);
  assert.match(team, /Extra review sessions or office hours count only when we agree on them first\./);
});

test("answering None leaves a section out", () => {
  const s = answers({
    choice: { examSchedule: "twoMidterms" },
    multi: { teamRoles: ["ta"], faqs: ["none"], restroom: ["none"], suspectedCheating: ["none"], teamSupport: ["none"], teamTimesheet: ["none"], struggling: ["none"] },
    field: { "team.taHours": "20" },
  });
  const student = text(generate(s));
  assert.doesNotMatch(student, /Frequently Asked Questions/);
  assert.doesNotMatch(student, /Restroom breaks/);
  const team = text(generateTeam(s));
  assert.doesNotMatch(team, /Support for the Team/);
  assert.doesNotMatch(team, /Suspected cheating/);
  assert.doesNotMatch(team, /Hours and Timesheets/);
  assert.match(team, /including preparation and meetings/);
  assert.doesNotMatch(text(generatePlan(s)), /Noticing Students Who Are Struggling|Choose how you will notice/);
  // Each "none" option is the only choice it allows.
  for (const q of ["behavior", "statements", "faqs", "proctoring", "restroom", "suspectedCheating", "teamTimesheet", "teamConduct", "teamSupport", "struggling"]) {
    assert.equal(QUESTION_BY_ID.get(q)?.options?.find(o => o.id === "none")?.exclusive, true, q);
  }
});

test("with no teaching team, the team's questions are hidden and the checklist has no team tasks", () => {
  const s = answers({
    choice: { examSchedule: "twoMidterms", teamMeeting: "weekly", "teamTasks.rubrics": "tas" },
    multi: { teamRoles: ["none"], teamSupport: ["training", "observe"], suspectedCheating: ["note"] },
  });
  for (const q of ["teamTasks", "teamMeeting", "teamSupport", "teamContent", "suspectedCheating"]) assert.equal(hiddenQuestion(s, q), true, q);
  // Questions that also write the student syllabus stay.
  for (const q of ["teamRoles", "proctoring", "examEnd", "struggling"]) assert.equal(hiddenQuestion(s, q), false, q);
  const plan = text(generatePlan(s));
  assert.doesNotMatch(plan, /teaching team syllabus|Team meeting|signed up for|Visit one section/);
  assert.match(plan, /have a colleague take it/);
  // Before the roles are chosen, the team's questions are dimmed, not hidden.
  assert.equal(hiddenQuestion(answers({}), "teamTasks"), false);
  assert.equal(QUESTION_BY_ID.get("teamTasks")?.relevant?.(answers({})), false);
});

test("Important Dates list the events without their holiday marks, and the final exam says where it is", () => {
  setDateStyle("long");
  const s = answers({
    choice: { examSchedule: "twoMidterms" },
    field: {
      "dates.list": "2026-11-26..2026-11-27 | Thanksgiving break | holiday\n2026-10-09 | Last day to drop | not a holiday\n2026-11-11 | Veterans Day",
      "course.location": "Science Hall 101", "course.finalDate": "2026-12-08", "course.finalTime": "8:00–11:00 am",
    },
  });
  const all = text(generate(s));
  assert.match(all, /\| Thanksgiving break\n/);
  assert.match(all, /\| Last day to drop\n/);
  assert.doesNotMatch(all, /not a holiday|\| holiday/);
  // The final exam is in the lecture room unless it has its own place.
  assert.match(all, /Final exam, in Science Hall 101/);
  assert.match(all, /The final exam is on Tuesday, December 8, 8:00–11:00 am, in Science Hall 101\./);
  s.field["course.finalLocation"] = "Gym";
  assert.match(text(generate(s)), /The final exam is on Tuesday, December 8, 8:00–11:00 am, in Gym\./);
  setDateStyle(undefined);
});
