import { test } from "node:test";
import assert from "node:assert/strict";
import { emptySchedule, units, validSchedule, topicHours, itemNumbers, itemLabels, keepNumbers, forgetNumbers, moduleName, practiceOf, reviewFirst, splitSource, Practice, ScheduleState } from "../src/schedule/model";
import { canDropItem, canMoveItem, dropItem, duplicateItem, findItem, mergeSubtopics, moveExamDate, moveItem, renameSource, replaceInReadings, sourceUses } from "../src/schedule/edit";
import { examDateProblems, meetings, minutesFromTimes, readTerm, weekOf, noClassCandidates, datesOf, parseISO } from "../src/schedule/term";
import { pack } from "../src/schedule/pack";
import { problems, fixOrder, stableTopoSort } from "../src/schedule/prereqs";
import { examCoverage } from "../src/schedule/exams";
import { scheduleHtml, readingsHtml, readingsTitle, examPageHtml, examPageTitle, linked, practiceHtml, readingHtml, blocksHtml, sourceNameHtml, HtmlOptions } from "../src/schedule/html";
import { NO_SITE, hrefOf, linkProblems, urlProblem, wholeLink, withLink } from "../src/schedule/links";
import { searchItems } from "../src/schedule/search";
import { EXAMPLE_TERM_FIELDS, exampleSchedule } from "../src/schedule/examples";
import { setDateStyle } from "../src/syllabus/dates";
import { importantDateLine, parseImportantDate, parseImportantDates } from "../src/syllabus/important_dates";

const unit = (id: string, hours: number | null, prereqs: string[] = []) => ({ id, title: id, hours, reading: "", practice: [] as Practice[], prereqs, skills: [] as string[] });
const OPTIONS: HtmlOptions = { title: "Schedule", layout: "table", tentative: true, numbers: true, skills: true, readings: true, practice: true, firstWeek: 1, intro: "", updated: "2026-12-22" };
// The example course's schedule as HTML.
function exampleHtml(opt: Partial<HtmlOptions> = {}, change: (s: ScheduleState) => void = () => {}, fields: Record<string, string> = {}): string {
  const term = readTerm({ ...EXAMPLE_TERM_FIELDS, ...fields });
  const s = exampleSchedule();
  change(s);
  const list = units(s);
  const ms = meetings(term, s);
  const p = pack(list, ms, { rounding: "none", checkpoints: [] });
  return scheduleHtml(s, term, ms, p, examCoverage(s, term, list, p, ms), { ...OPTIONS, ...opt });
}
// The example course's readings page.
function readingsPage(opt: Partial<HtmlOptions> = {}, change: (s: ScheduleState) => void = () => {}): string {
  const s = exampleSchedule();
  change(s);
  const o = { ...OPTIONS, ...opt };
  return readingsHtml(s, { ...o, title: opt.title ?? readingsTitle("MATH 22", o) });
}
// An exam's page in the example course (k: 0 for Midterm 1, 1 for Midterm 2, 2 for the final exam).
function examPage(k: number, opt: Partial<HtmlOptions> = {}, change: (s: ScheduleState) => void = () => {}): string {
  const term = readTerm({ ...EXAMPLE_TERM_FIELDS });
  const s = exampleSchedule();
  change(s);
  const list = units(s);
  const ms = meetings(term, s);
  const p = pack(list, ms, { rounding: "none", checkpoints: [] });
  const exams = examCoverage(s, term, list, p, ms);
  return examPageHtml(s, term, ms, exams, k, { ...OPTIONS, title: examPageTitle("MATH 22", exams[k], opt.skills ?? true), ...opt });
}
function simple(hours: number[], prereqs: Record<string, string[]> = {}): ScheduleState {
  const s = emptySchedule();
  s.modules = [{ id: "m", title: "M", topics: hours.map((h, i) => ({ ...unit(`t${i}`, h, prereqs[`t${i}`] ?? []), subtopics: [] })) }];
  return s;
}
// Two weeks of Monday/Wednesday/Friday 50-minute classes.
const TERM = readTerm({ "course.start": "2026-09-28", "course.end": "2026-10-09", "course.days": "monday,wednesday,friday", "course.meetings": "9:00–9:50 am" });

test("minutesFromTimes reads common ways of writing class times", () => {
  assert.equal(minutesFromTimes("9:20–10:25 am"), 65);
  assert.equal(minutesFromTimes("11:00–12:15 pm"), 75);
  assert.equal(minutesFromTimes("11:00 am - 12:15 pm"), 75);
  assert.equal(minutesFromTimes("2-3:15pm"), 75);
  assert.equal(minutesFromTimes("12:30–1:45"), 75);
  assert.equal(minutesFromTimes("MWF 10:00-10:50"), 50);
  assert.equal(minutesFromTimes("TBA"), null);
});

test("meetings skip no-class days, and exam days have no free time", () => {
  const term = readTerm({ ...EXAMPLE_TERM_FIELDS });
  const s = emptySchedule();
  const ms = meetings(term, s);
  assert.ok(!ms.some(m => m.date === "2026-11-27"), "Thanksgiving break");
  assert.ok(!ms.some(m => m.date === "2026-11-11"), "Veterans Day");
  assert.ok(ms.some(m => m.date === "2026-10-09"), "a deadline isn't a day off");
  const exam = ms.find(m => m.date === "2026-10-21")!;
  assert.equal(exam.free, 0);
  assert.equal(exam.exam, "Midterm 1");
  // The instructor can say a suggested holiday has class.
  s.noClass["2026-11-11"] = false;
  assert.ok(meetings(term, s).some(m => m.date === "2026-11-11"));
});

test("noClassCandidates: an Important Date replaces the holiday on the same day", () => {
  const term = readTerm({ ...EXAMPLE_TERM_FIELDS });
  const c = noClassCandidates(term);
  assert.equal(c.filter(x => datesOf(x.spec).includes("2026-11-26")).length, 1);
  assert.equal(c.find(x => datesOf(x.spec).includes("2026-11-26"))!.text, "Thanksgiving break");
  assert.equal(c.filter(x => datesOf(x.spec).includes("2026-11-27")).length, 1);
});

test("a date being typed (year 0202) or a day that doesn't exist is no date", () => {
  assert.equal(parseISO("0002-08-27"), null);
  assert.equal(parseISO("0202-08-27"), null);
  assert.equal(parseISO("2026-02-30"), null);
  assert.equal(parseISO("2024-02-29")?.getDate(), 29);
  assert.equal(parseISO(" 2026-08-27 ")?.getFullYear(), 2026);
  // The term waits for the whole year instead of running 1800 years.
  const term = readTerm({ ...EXAMPLE_TERM_FIELDS, "course.start": "0202-08-27" });
  assert.equal(term.start, null);
  assert.equal(meetings(term, emptySchedule()).length, 0);
});

test("pack fills meetings in order and splits units across meetings", () => {
  const s = simple([1, 0.5]);
  const ms = meetings(TERM, s);
  const p = pack(units(s), ms, { rounding: "none", checkpoints: [] });
  // 60 minutes: all of Monday and 10 minutes of Wednesday.
  assert.equal(p.firstMeeting[0], 0);
  assert.equal(p.lastMeeting[0], 1);
  assert.equal(p.firstMeeting[1], 1);
  assert.equal(p.lastMeeting[1], 1);
  assert.equal(p.overflowMinutes, 0);
});

test("pack rounds topic starts to the next half or whole meeting", () => {
  const s = simple([1, 0.5]);
  const ms = meetings(TERM, s);
  const half = pack(units(s), ms, { rounding: "half", checkpoints: [] });
  assert.equal(half.segments.find(x => x.unit === 1)!.start, 25);
  const whole = pack(units(s), ms, { rounding: "whole", checkpoints: [] });
  assert.equal(whole.firstMeeting[1], 2);
});

test("pack reports content that doesn't fit", () => {
  const s = simple([3, 3]);  // 360 minutes in 300
  const p = pack(units(s), meetings(TERM, s), { rounding: "none", checkpoints: [] });
  assert.equal(Math.round(p.overflowMinutes), 60);
  assert.equal(p.lastMeeting[1], null);
});

test("lost class time moves later content", () => {
  const s = simple([1, 1]);
  s.lost.push({ date: "2026-09-30", minutes: null, note: "Fire drill" });
  const ms = meetings(TERM, s);
  const p = pack(units(s), ms, { rounding: "none", checkpoints: [] });
  // Monday 50, Wednesday lost, Friday 10 + 40, next Monday 20.
  assert.equal(ms[p.lastMeeting[0]!].date, "2026-10-02");
  assert.equal(ms[p.lastMeeting[1]!].date, "2026-10-05");
});

test("a checkpoint fixes progress and later content packs after it", () => {
  const s = simple([1, 1, 1]);
  // By the end of Wednesday, only half of the first topic was done.
  s.checkpoints.push({ date: "2026-09-30", unit: "t0", fraction: 0.5 });
  const ms = meetings(TERM, s);
  const p = pack(units(s), ms, { rounding: "none", checkpoints: s.checkpoints });
  assert.equal(p.firstMeeting[0], 0);
  assert.equal(p.checkpointMeeting, 1);
  // The rest of t0 (30 minutes) starts Friday.
  const fri = p.segments.filter(x => x.meeting === 2);
  assert.equal(fri[0].unit, 0);
  assert.equal(Math.round(fri[0].end - fri[0].start), 30);
  assert.equal(ms[p.lastMeeting[0]!].date, "2026-10-02");
  // Checkpoints that go backward are skipped with a warning.
  const back = pack(units(s), ms, { rounding: "none", checkpoints: [{ date: "2026-09-30", unit: "t1", fraction: 1 }, { date: "2026-10-02", unit: "t0", fraction: 1 }] });
  assert.equal(back.warnings.length, 1);
});

test("prerequisites: problems and the stable fix", () => {
  const s = simple([1, 1, 1], { t0: ["t2"], t1: ["gone"] });
  const ps = problems(s);
  assert.deepEqual(ps.map(p => p.kind).sort(), ["missing", "order"]);
  const fixed = fixOrder(s);
  assert.deepEqual(fixed.modules[0].topics.map(t => t.id), ["t1", "t2", "t0"]);
  assert.equal(fixed.cycles.length, 0);
  const cyc = fixOrder(simple([1, 1], { t0: ["t1"], t1: ["t0"] }));
  assert.equal(cyc.cycles.length, 1);
  assert.deepEqual(stableTopoSort(3, [new Set(), new Set(), new Set()]).order, [0, 1, 2]);
});

test("prerequisites on sub-topics reorder within their topic, and modules move as a whole", () => {
  const s = emptySchedule();
  s.modules = [
    { id: "A", title: "", topics: [{ ...unit("a", null, ["b1"]), subtopics: [] }] },
    { id: "B", title: "", topics: [{ ...unit("b", null), subtopics: [unit("b1", 1, ["b2"]), unit("b2", 1)] }] },
  ];
  const f = fixOrder(s);
  assert.deepEqual(f.modules.map(m => m.id), ["B", "A"]);
  assert.deepEqual(f.modules[0].topics[0].subtopics.map(u => u.id), ["b2", "b1"]);
  assert.equal(problems({ ...s, modules: f.modules }).length, 0);
});

test("exam coverage follows the cutoff and moves late units to the next exam", () => {
  const term = readTerm({ ...EXAMPLE_TERM_FIELDS });
  const s = exampleSchedule();
  const list = units(s);
  const ms = meetings(term, s);
  const p = pack(list, ms, { rounding: "none", checkpoints: [] });
  const ex = examCoverage(s, term, list, p, ms);
  assert.deepEqual(ex.map(e => e.name), ["Midterm 1", "Midterm 2", "Final exam"]);
  for (const i of ex[0].units) assert.ok(ms[p.lastMeeting[i]!].date <= ex[0].cutoff);
  // No unit is on both midterms, and activities are on none.
  assert.ok(!ex[0].units.some(i => ex[1].units.includes(i)));
  assert.ok(!ex.some(e => e.units.some(i => list[i].topic.activity)));
  // A cumulative final covers every unit that is scheduled before its cutoff.
  assert.ok(ex[2].units.length >= ex[0].units.length + ex[1].units.length);
  s.finalCumulative = false;
  const ex2 = examCoverage(s, term, list, p, ms);
  assert.ok(!ex2[2].units.some(i => ex2[0].units.includes(i)));
  // An override takes a unit off Midterm 1, and it falls to Midterm 2.
  const first = ex[0].units[0];
  s.examOverrides["2026-10-21"] = { [list[first].unit.id]: false };
  const ex3 = examCoverage(s, term, list, p, ms);
  assert.ok(!ex3[0].units.includes(first));
  assert.ok(ex3[1].units.includes(first));
});

// The example course's exams, with a change, and the numbers of a list of unit indices.
function exampleExams(change: (s: ScheduleState) => void = () => {}) {
  const term = readTerm({ ...EXAMPLE_TERM_FIELDS });
  const s = exampleSchedule();
  change(s);
  const list = units(s), ms = meetings(term, s);
  const p = pack(list, ms, { rounding: "none", checkpoints: [] });
  const nums = itemNumbers(s);
  return { ex: examCoverage(s, term, list, p, ms), n: (idx: (number | null)[]) => idx.map(i => (i === null ? null : nums.get(list[i].unit.id))) };
}

test("an exam that isn't cumulative can start at a topic the instructor chooses", () => {
  // By default, Midterm 2 starts at the first topic that Midterm 1 doesn't cover.
  const d = exampleExams();
  assert.deepEqual(d.n([d.ex[0].autoFirst, d.ex[1].autoFirst]), ["A1", "B2(b)"]);
  assert.equal(d.ex[1].first, null);
  // Starting at an earlier topic repeats topics from Midterm 1.
  const back = exampleExams(s => { s.examFirst["2026-11-16"] = "t21"; });
  assert.deepEqual(back.n(back.ex[1].units), ["B1", "B2(a)", "B2(b)", "C1", "C2", "C3", "C4", "D1"]);
  assert.deepEqual(back.ex[1].skipped, []);
  assert.deepEqual(back.n([back.ex[1].autoFirst]), ["B2(b)"], "the default is still the first topic no earlier exam covers");
  // Starting at a later topic leaves out topics that no earlier exam covers: they fall to the final
  // exam, unless it starts later too.
  const later = exampleExams(s => { s.finalCumulative = false; s.examFirst["2026-11-16"] = "t32"; });
  assert.deepEqual(later.n(later.ex[1].units), ["C2", "C3", "C4", "D1"]);
  assert.deepEqual(later.n(later.ex[1].skipped), ["B2(b)", "C1"]);
  assert.deepEqual(later.n(later.ex[2].units).slice(0, 2), ["B2(b)", "C1"]);
  const both = exampleExams(s => { s.finalCumulative = false; s.examFirst["2026-11-16"] = "t32"; s.examFirst["2026-12-09"] = "t41"; });
  assert.deepEqual(both.n(both.ex[2].units), ["D1", "D2(a)", "D2(b)", "D3"], "D1 is on Midterm 2 too");
  assert.deepEqual(both.n(both.ex[2].skipped), ["B2(b)", "C1"]);
  // A topic with sub-topics starts at its first; a skipped topic, at the next topic taught.
  const sub = exampleExams(s => { s.examFirst["2026-11-16"] = "t22"; });
  assert.deepEqual(sub.n([sub.ex[1].first]), ["B2(a)"]);
  const skipped = exampleExams(s => { s.examFirst["2026-11-16"] = "t31"; findItem(s, "t31")!.topic!.skip = true; });
  assert.deepEqual(skipped.n([skipped.ex[1].first]), ["C2"]);
  // A topic that is gone means the default, and a cumulative final exam covers the whole course.
  const gone = exampleExams(s => { s.examFirst["2026-11-16"] = "gone"; s.examFirst["2026-12-09"] = "t41"; });
  assert.equal(gone.ex[1].first, null);
  assert.deepEqual(gone.ex[1].units, d.ex[1].units);
  assert.equal(gone.ex[2].first, null);
  assert.deepEqual(gone.ex[2].units, d.ex[2].units);
});

test("exam coverage tells what the rule gives apart from the exceptions", () => {
  const { ex, n } = exampleExams(s => { s.examOverrides["2026-10-21"] = { t13: false, t31: true }; });
  assert.deepEqual(n(ex[0].byRule), ["A1", "A2(a)", "A2(b)", "A3", "A4", "A5", "B1", "B2(a)"]);
  assert.deepEqual(n(ex[0].excluded), ["A3"]);
  assert.ok(n(ex[0].units).includes("C1") && !n(ex[0].units).includes("A3"));
  assert.ok(n(ex[1].byRule).includes("A3"), "an excluded topic falls to the next exam");
});

test("an exam's page lists the topics its first topic leaves out", () => {
  const page = examPage(1, {}, s => { s.finalCumulative = false; s.examFirst["2026-11-16"] = "t32"; });
  const off = page.slice(page.indexOf("<h3>Not on this exam</h3>"));
  assert.ok(page.includes("<h3>Not on this exam</h3>"));
  assert.ok(off.includes("C1 Matrix operations (on Final exam instead)"), off);
  assert.ok(off.includes("One-to-one and onto (on Final exam instead)"), off);
  assert.ok(!off.includes("B1"), "not a topic on Midterm 1");
});

test("canMoveItem says whether Move up or Move down can move an item", () => {
  const s = exampleSchedule();
  assert.equal(canMoveItem(s, "t11", -1), false, "the first topic");
  assert.equal(canMoveItem(s, "t11", 1), true);
  assert.equal(canMoveItem(s, "t15", 1), true, "the last topic of a module moves into the next");
  assert.equal(canMoveItem(s, "t21", -1), true);
  const last = s.modules[s.modules.length - 1];
  assert.equal(canMoveItem(s, last.topics[last.topics.length - 1].id, 1), false, "the last topic");
  assert.equal(canMoveItem(s, "t12a", -1), false, "a topic's first sub-topic");
  assert.equal(canMoveItem(s, "t12b", -1), true);
  assert.equal(canMoveItem(s, "t12b", 1), false, "a topic's last sub-topic");
  assert.equal(canMoveItem(s, s.modules[0].id, -1), false, "the first module");
  assert.equal(canMoveItem(s, last.id, 1), false, "the last module");
  assert.equal(canMoveItem(s, "nothing", 1), false);
  // It agrees with moveItem.
  for (const id of ["t11", "t15", "t12a", "t12b", last.id]) {
    for (const dir of [-1, 1] as const) assert.equal(moveItem(structuredClone(s), id, dir), canMoveItem(s, id, dir), `${id} ${dir}`);
  }
});

test("saved first topics are kept only as text", () => {
  const s = validSchedule({ ...emptySchedule(), examFirst: { "2026-11-16": "t21", "2026-12-09": 3, "2026-10-21": " " } });
  assert.deepEqual(s.examFirst, { "2026-11-16": "t21" });
  assert.deepEqual(validSchedule({}).examFirst, {});
});

test("topic hours are the total of their sub-topics", () => {
  const s = exampleSchedule();
  assert.equal(topicHours(s.modules[0].topics[1]), 1.8);
  assert.equal(topicHours(s.modules[0].topics[0]), 0.8);
});

test("validSchedule repairs saved data", () => {
  const s = validSchedule({ modules: [{ title: "x", topics: [{ title: "t", hours: "2", subtopics: [{ id: "u" }, { id: "u" }] }] }], rounding: "bad" });
  assert.equal(s.rounding, "none");
  assert.equal(s.modules[0].topics[0].hours, null);
  const [a, b] = s.modules[0].topics[0].subtopics;
  assert.notEqual(a.id, b.id);
  assert.deepEqual(validSchedule(null), emptySchedule());
});

test("weekOf counts Monday-to-Sunday weeks from the first day", () => {
  assert.equal(weekOf("2026-09-24", "2026-09-24"), 1);  // Thursday
  assert.equal(weekOf("2026-09-27", "2026-09-24"), 1);  // Sunday
  assert.equal(weekOf("2026-09-28", "2026-09-24"), 2);
});

test("scheduleHtml has a row per meeting, module headings, exams, and escapes text", () => {
  setDateStyle("long");
  const term = readTerm({ ...EXAMPLE_TERM_FIELDS });
  const s = exampleSchedule();
  s.modules[0].title = "Systems <b>";
  const list = units(s);
  const ms = meetings(term, s);
  const p = pack(list, ms, { rounding: "none", checkpoints: [] });
  const ex = examCoverage(s, term, list, p, ms);
  const html = scheduleHtml(s, term, ms, p, ex, OPTIONS);
  assert.ok(html.includes("Systems &lt;b&gt;"));
  assert.ok(html.includes("No class: Thanksgiving break"));
  assert.ok(html.includes("Midterm 1"));
  assert.ok(html.includes("<strong>Due:</strong> Project 1<"));
  assert.ok(html.includes('id="exam-2026-10-21"'));
  assert.equal((html.match(/Module [A-D]:/g) ?? []).length >= 4, true, "modules are lettered");
  // One row per date: Thanksgiving break once, and review days unnumbered.
  assert.equal((html.match(/Thanksgiving/g) ?? []).length, 1);
  assert.ok(html.includes("<strong>Review for Midterm 1</strong>"));
  assert.ok(!html.includes("<em>"), "no italics");
  assert.ok(html.includes("Exam coverage"));
});

test("a final exam on a class day takes the meeting, and no class is taught after it", () => {
  const term = readTerm({ ...EXAMPLE_TERM_FIELDS, "course.finalDate": "2026-12-02" });
  const ms = meetings(term, emptySchedule());
  assert.equal(ms[ms.length - 1].date, "2026-12-02");
  assert.equal(ms[ms.length - 1].exam, "Final exam");
  assert.equal(ms[ms.length - 1].free, 0);
});

test("an exam on a holiday shares one row with the holiday", () => {
  setDateStyle("iso");
  const term = readTerm({ ...EXAMPLE_TERM_FIELDS, "exam.dates": "2026-11-11" });
  const s = exampleSchedule();
  const list = units(s);
  const ms = meetings(term, s);
  const p = pack(list, ms, { rounding: "none", checkpoints: [] });
  const html = scheduleHtml(s, term, ms, p, examCoverage(s, term, list, p, ms), { ...OPTIONS, tentative: false, skills: false, readings: false, practice: false, updated: null });
  assert.equal((html.match(/scope="row"[^>]*>2026-11-11</g) ?? []).length, 1);
  setDateStyle("long");
});

test("linked turns Markdown links into links and escapes the rest", () => {
  assert.equal(linked("See [§1.1](https://x.edu/a) & more"), 'See <a href="https://x.edu/a">§1.1</a> &amp; more');
  assert.equal(linked("[bad](javascript:alert(1))"), "[bad](javascript:alert(1))");
  assert.equal(linked("[w](https://en.wikipedia.org/wiki/Foo_(bar))"), '<a href="https://en.wikipedia.org/wiki/Foo_(bar)">w</a>');
});

test("readings that start with a source's short name link to the source", () => {
  const sources = [
    { id: "a", short: "Lay", title: "Linear Algebra", author: "", url: "https://x.edu/lay" },
    { id: "b", short: "Lay notes", title: "", author: "", url: "/notes" },
    { id: "c", short: "Bad", title: "", author: "", url: "javascript:alert(1)" },
  ];
  assert.equal(readingHtml("Lay §1.2", sources), '<a href="https://x.edu/lay" title="Linear Algebra">Lay</a> §1.2');
  assert.equal(readingHtml("Lay notes, part 2", sources), '<a href="/notes">Lay notes</a>, part 2');
  assert.equal(readingHtml("Layout of a proof", sources), "Layout of a proof", "a whole word only");
  assert.equal(readingHtml("Bad §1", sources), "Bad §1");
  assert.equal(readingHtml("[Notes](https://x.edu/n) & <b>", sources), '<a href="https://x.edu/n">Notes</a> &amp; &lt;b&gt;');
});

test("blocksHtml makes paragraphs and bulleted lists", () => {
  assert.equal(blocksHtml("One\ntwo.\n\n- a\n- [b](/b)\nAfter"), '<p>One two.</p>\n<ul><li>a</li><li><a href="/b">b</a></li></ul>\n<p>After</p>');
  assert.equal(blocksHtml("  \n "), "");
});

test("a skipped topic keeps its number, isn't scheduled, and is listed", () => {
  const s = exampleSchedule();
  const before = itemNumbers(s);
  s.modules[2].topics[2].skip = true;              // C3 Subspaces
  s.modules[0].topics[1].subtopics[1].skip = true;  // A2(b) Echelon forms
  const list = units(s);
  assert.ok(!list.some(pl => pl.unit.id === "t33" || pl.unit.id === "t12b"));
  assert.ok(list.find(pl => pl.unit.id === "t12a")!.lastOfTopic, "the last sub-topic that is taught");
  assert.deepEqual([...itemNumbers(s)], [...before]);
  assert.ok(problems(s).some(p => p.kind === "skipped" && p.edge.from === "t33" && p.edge.to === "t34"));
  const html = exampleHtml({}, x => { x.modules[2].topics[2].skip = true; });
  assert.ok(html.includes("<strong>Skipped this term:</strong> C3 Subspaces, column space, and null space."));
  assert.equal(validSchedule(JSON.parse(JSON.stringify(s))).modules[2].topics[2].skip, true);
});

test("modules are lettered, so topic numbers don't look like a book's sections, and can have a prefix", () => {
  const s = exampleSchedule();
  const plain = itemNumbers(s);
  assert.equal(plain.get("m1"), "A");
  assert.equal(plain.get("t12"), "A2");
  assert.equal(plain.get("t12b"), "A2(b)");
  s.output.numberPrefix = "LT";
  const nums = itemNumbers(s);
  assert.equal(nums.get("m2"), "B");
  assert.equal(nums.get("t21"), "LTB1");
  assert.equal(nums.get("t22b"), "LTB2(b)");
  const html = exampleHtml({}, x => { x.output.numberPrefix = "LT"; });
  assert.ok(html.includes("Module B: Linear independence"));
  assert.ok(html.includes("Topics LTA1 (Systems of linear equations) through LTB2(a) (Matrix of a linear transformation)"), "exam summary");
  // A schedule saved with numbers like 1.2 gets letters.
  assert.equal(itemNumbers(validSchedule({ ...JSON.parse(JSON.stringify(exampleSchedule())), output: { numberStyle: "decimal" } })).get("t12"), "A2");
});

test("the days layout has a heading per week and date, with the topics", () => {
  setDateStyle("long");
  const html = exampleHtml({ layout: "days", firstWeek: 0 });
  assert.ok(html.includes(">Week 0</h3>"));
  assert.ok(html.includes(">Week 11</h3>"), "the final exam week");
  assert.ok(!html.includes(">Week 12</h3>"));
  assert.ok(html.includes("<h4"));
  assert.ok(html.includes("<li>Continued: A2 Row reduction<ul"));
  assert.ok(!html.includes("(continued)"));
  assert.equal((html.match(/No class: Thanksgiving break/g) ?? []).length, 1);
  assert.ok(!html.includes("<em>"), "no italics");
});

test("the schedule lists only topics, and the readings page has the readings and practice problems", () => {
  for (const layout of ["table", "days"] as const) {
    const html = exampleHtml({ layout, intro: exampleSchedule().output.intro });
    for (const x of ["Lay", "Reading", "Practice", "Practice problems aren't collected"]) assert.ok(!html.includes(x), `${layout}: ${x}`);
  }
  const html = readingsPage({ intro: exampleSchedule().output.intro });
  assert.ok(html.startsWith("<h2>MATH 22: Readings and practice problems</h2>"));
  assert.ok(html.includes("Practice problems aren't collected"), "the introduction");
  assert.ok(html.includes("<h3>Reading sources</h3>"));
  assert.ok(html.includes('<a href="https://www.3blue1brown.com/topics/linear-algebra" title="Essence of Linear Algebra (videos)" style="color:#0e68b3">3Blue1Brown</a>: <a href="https://www.3blue1brown.com/lessons/vectors">Vectors</a>'));
  assert.ok(html.replace(/<em>(Linear Algebra and Its Applications, 6th edition|Essence of Linear Algebra \(videos\))<\/em>/g, "").indexOf("<em>") < 0, "only the titles of sources are italic");
  // Every topic and sub-topic once, in teaching order, but not the reviews, which have nothing to read.
  const s = exampleSchedule(), nums = itemNumbers(s);
  const names = s.modules.flatMap(m => [`Module ${nums.get(m.id)}: ${m.title}`, ...m.topics.filter(t => !t.activity).flatMap(t => [t, ...t.subtopics].map(u => `${nums.get(u.id)} ${u.title}`))]);
  const at = names.map(n => html.indexOf(`>${n}<`));
  assert.ok(at.every((x, i) => x > (at[i - 1] ?? -1)), names[at.findIndex((x, i) => x <= (at[i - 1] ?? -1))]);
  for (const n of names) assert.equal(html.split(`>${n}<`).length, 2, n);
  assert.ok(!html.includes("Review for Midterm 1"));
  // A topic's own, then its sub-topics'.
  assert.ok(html.includes('A2 Row reduction</h4><div style="margin:0 0 0 1.5em"><p style="margin:0.3em 0;line-height:1.5"><strong>Reading:</strong> <span style="color:#c71f23">Lay</span> Section 1.2</p></div><h5'));
  assert.ok(/>A2\(b\) Echelon forms<\/h5><div[^>]*><p[^>]*><strong>Practice problems:<\/strong>/.test(html));
});

test("sub-topics on the readings page are headings, not bullets like the readings above them", () => {
  const html = readingsPage({}, s => { s.modules[0].topics[1].reading = "Lay Section 1.1\nLay Section 1.2"; });
  assert.ok(/Section 1\.2<\/li><\/ul><\/div><h5[^>]*>A2\(a\) Elementary row operations<\/h5>/.test(html), "after the topic's list of readings ends");
  assert.ok(!/<li[^>]*><strong>A2\(/.test(html));
});

test("the readings page leaves out what is unchecked or skipped, and keeps an activity with a reading", () => {
  const only = readingsPage({ practice: false });
  assert.ok(only.startsWith("<h2>MATH 22: Readings</h2>") && !only.includes("Practice problems:"));
  const practice = readingsPage({ readings: false });
  assert.ok(practice.startsWith("<h2>MATH 22: Practice problems</h2>") && !practice.includes("Reading:") && !practice.includes("3Blue1Brown"));
  const html = readingsPage({}, s => {
    s.modules[2].topics[2].skip = true;               // C3 Subspaces
    s.modules[0].topics[1].subtopics[1].skip = true;  // A2(b) Echelon forms
    s.modules.flatMap(m => m.topics).find(t => t.activity)!.reading = "Bring the handout";
  });
  assert.ok(!html.includes("C3 Subspaces") && !html.includes("Echelon forms") && html.includes("A2(a) Elementary row operations"));
  assert.ok(html.includes("Bring the handout"));
});

test("old saved schedules get the new settings", () => {
  const s = validSchedule({ modules: [{ id: "m", title: "M", topics: [{ id: "t", title: "T", hours: 1, reading: "§1", prereqs: [], skills: [], subtopics: [] }] }], output: { numbers: false } });
  assert.deepEqual(s.modules[0].topics[0].practice, []);
  assert.deepEqual(s.sources, []);
  assert.equal(s.output.layout, "table");
  assert.equal(s.output.numbers, false);
  assert.equal(s.output.firstWeek, 1);
});

test("exam summaries name their topics, and the coverage table says Yes, Part, or No", () => {
  setDateStyle("long");
  const html = exampleHtml();
  assert.ok(html.includes("Topics A1 (Systems of linear equations) through B2(a) (Matrix of a linear transformation)."));
  assert.ok(html.includes('See <a href="#exam-2026-10-21">the topics and skills on Midterm 1</a>.'));
  assert.ok(html.includes("<strong>Yes</strong>") && html.includes("<strong>Part</strong>") && html.includes(">No</span>"));
  assert.ok(html.includes("<strong>Yes (new)</strong>"), "topics new on the cumulative final");
  assert.ok(!html.includes("✓"));
  assert.ok(html.includes('<tr style="background:#f4f4f4">'), "striped rows");
  const words = exampleHtml({ numbers: false, skills: false });
  assert.ok(words.includes("Topics from “Systems of linear equations” through “Matrix of a linear transformation”."));
  assert.ok(words.includes(">the topics on Midterm 1</a>"));
});

test("the table says each row's week and lists topics", () => {
  setDateStyle("long");
  const html = exampleHtml();
  // Week 2's first class (Monday) is bold; its second (Wednesday) is gray, not blank.
  assert.ok(/font-weight:bold;border-top:2px solid #707070">2<\/td><th scope="row"[^>]*>Monday,<br><span style="white-space:nowrap">September 28</.test(html), "the date doesn't break inside \"September 28\"");
  assert.ok(/color:#555555">2<\/td><th scope="row"[^>]*>Wednesday,<br><span style="white-space:nowrap">September 30</.test(html));
  // The first class starts A1 and A2 (with A2(a)): a list.
  assert.ok(html.includes("<li><strong>A1 Systems of linear equations</strong></li><li><strong>A2 Row reduction</strong><ul"));
  assert.ok(html.includes("Continued: A2(a) Elementary row operations"));
  assert.ok(!html.includes("(continued)"));
});

test("the days layout lists each week's exams and deadlines", () => {
  setDateStyle("long");
  const html = exampleHtml({ layout: "days" });
  assert.ok(html.includes("<strong>This week:</strong> Midterm 1 on Wednesday."));
  assert.ok(html.includes("<strong>This week:</strong> Project 1 due Friday."));
  assert.ok(html.includes("<strong>Due:</strong> Project 1</p>"));
  assert.ok(html.includes("<strong>A2(b) Echelon forms</strong>"));
  // A deadline written as "Project 1 due" isn't due twice.
  const twice = exampleHtml({ layout: "days" }, () => {}, { "schedule.major": "2026-11-06 | Project 1 due" });
  assert.ok(twice.includes("<strong>Due:</strong> Project 1</p>") && !twice.includes("due due"));
  assert.ok(twice.includes('<h3>Due dates</h3>\n<ul>\n<li style="margin:0.3em 0"><strong>Project 1:</strong> Friday, November 6.</li>'), "deadlines listed at the top");
});

test("kept numbers stay with their topics when they move", () => {
  const s = exampleSchedule();
  s.output.keepNumbers = true;
  keepNumbers(s);
  // Teach A3 before A2.
  assert.ok(moveItem(s, "t13", -1));
  keepNumbers(s);
  assert.deepEqual(s.modules[0].topics.map(t => t.id), ["t11", "t13", "t12", "t14", "t15"]);
  assert.equal(itemNumbers(s).get("t13"), "A3");
  assert.equal(itemNumbers(s).get("t12b"), "A2(b)");
  // A new topic takes the next number free in its module, wherever it is.
  s.modules[0].topics.unshift({ ...unit("new", 1), subtopics: [] });
  keepNumbers(s);
  assert.equal(itemNumbers(s).get("new"), "A6");
  // A topic moved into another module takes the next number free there.
  assert.ok(moveItem(s, "t21", -1));
  keepNumbers(s);
  assert.equal(s.modules[0].topics.at(-1)!.id, "t21");
  assert.equal(itemNumbers(s).get("t21"), "A7");
  assert.equal(itemNumbers(s).get("t22"), "B2", "the numbers left behind stay");
  assert.equal(validSchedule(JSON.parse(JSON.stringify(s))).modules[0].topics[2].n, 3, "t13 keeps 3 through saving");
  forgetNumbers(s);
  s.output.keepNumbers = false;
  assert.equal(itemNumbers(s).get("new"), "A1");
});

test("an exam summary doesn't give a range of kept numbers taught out of order", () => {
  setDateStyle("long");
  const html = exampleHtml({}, s => { s.output.keepNumbers = true; keepNumbers(s); moveItem(s, "t13", -1); });
  assert.ok(/<strong>Midterm 1:<\/strong> Wednesday, October 21\. \d+ topics \(see Exam coverage\)\./.test(html));
  assert.ok(html.includes("<li><strong>A3 Vector equations</strong></li>"), "the schedule keeps the number");
});

test("moveItem moves within lists and topics across modules", () => {
  const s = exampleSchedule();
  assert.equal(moveItem(s, "t12b", 1), false, "a sub-topic stays in its topic");
  assert.ok(moveItem(s, "t12b", -1));
  assert.deepEqual(s.modules[0].topics[1].subtopics.map(u => u.id), ["t12b", "t12a"]);
  assert.ok(moveItem(s, "t15", 1));
  assert.equal(s.modules[1].topics[0].id, "t15");
  assert.equal(moveItem(s, "t11", -1), false);
  assert.ok(moveItem(s, "m2", -1));
  assert.deepEqual(s.modules.map(m => m.id), ["m2", "m1", "m3", "m4"]);
});

test("dropItem moves topics and sub-topics, into and out of sub-topics", () => {
  const s = exampleSchedule();
  const ids = () => s.modules[0].topics.map(t => t.id);
  const subs = (i: number) => s.modules[0].topics[i].subtopics.map(u => u.id);
  // Its own place: no change.
  assert.equal(dropItem(s, "t13", { module: "m1", index: 2 }), false);
  assert.equal(dropItem(s, "t12a", { topic: "t12", index: 0 }), false);
  // Among the topics of the same module.
  assert.ok(dropItem(s, "t13", { module: "m1", index: 0 }));
  assert.deepEqual(ids(), ["t13", "t11", "t12", "t14", "t15"]);
  // A topic into another topic's sub-topics: it becomes a sub-topic, with no number to keep, and
  // without a prerequisite on its new topic.
  s.modules[0].topics[0].n = 3;
  s.modules[0].topics[0].prereqs = ["t12", "t11"];
  s.modules[0].topics[2].prereqs.push("t13");
  assert.ok(dropItem(s, "t13", { topic: "t12", index: 1 }));
  assert.deepEqual(ids(), ["t11", "t12", "t14", "t15"]);
  assert.deepEqual(subs(1), ["t12a", "t13", "t12b"]);
  const sub = s.modules[0].topics[1].subtopics[1];
  assert.equal(sub.n, undefined);
  assert.deepEqual(sub.prereqs, ["t11"]);
  assert.ok(!s.modules[0].topics[1].prereqs.includes("t13"));
  assert.ok(!("subtopics" in sub) && !("activity" in sub));
  // A sub-topic out among the topics, in another module: it becomes a topic.
  assert.ok(dropItem(s, "t12a", { module: "m2", index: 0 }));
  assert.deepEqual(subs(1), ["t13", "t12b"]);
  assert.equal(s.modules[1].topics[0].id, "t12a");
  assert.deepEqual(s.modules[1].topics[0].subtopics, []);
  // Within its topic.
  assert.ok(dropItem(s, "t12b", { topic: "t12", index: 0 }));
  assert.deepEqual(subs(1), ["t12b", "t13"]);
  // A sub-topic into another topic's sub-topics.
  assert.ok(dropItem(s, "t12b", { topic: "t22", index: 2 }));
  assert.deepEqual(s.modules[1].topics.find(t => t.id === "t22")!.subtopics.map(u => u.id), ["t22a", "t22b", "t12b"]);
});

test("canDropItem keeps sub-topics one level deep", () => {
  const s = exampleSchedule();
  assert.equal(canDropItem(s, "t22", { topic: "t12", index: 0 }), false, "a topic with sub-topics");
  assert.equal(canDropItem(s, "t12a", { topic: "t11", index: 0 }), false, "a topic without sub-topics");
  assert.equal(canDropItem(s, "m1", { module: "m2", index: 0 }), false, "a module");
  assert.ok(canDropItem(s, "t11", { topic: "t12", index: 0 }));
  s.modules[0].topics[0].activity = true;
  assert.equal(canDropItem(s, "t11", { topic: "t12", index: 0 }), false, "not a topic");
  assert.equal(canDropItem(s, "t12", { topic: "t12", index: 0 }), false, "into itself");
});

test("duplicateItem copies a topic with its sub-topics after it", () => {
  const s = exampleSchedule();
  const id = duplicateItem(s, "t12")!;
  const topics = s.modules[0].topics;
  assert.equal(topics[2].id, id);
  assert.equal(topics[2].title, "Row reduction (copy)");
  const [a, b] = topics[2].subtopics;
  assert.ok(a.id !== "t12a" && b.id !== "t12b");
  assert.deepEqual(b.prereqs, [a.id], "a copied sub-topic needs the copy of its sibling");
  assert.deepEqual(topics[2].prereqs, ["t11"]);
  b.skills.push("changed");
  assert.equal(topics[1].subtopics[1].skills.length, 2, "the copy doesn't share lists");
  const sub = duplicateItem(s, "t22a")!;
  assert.deepEqual(s.modules[1].topics[1].subtopics.map(u => u.id), ["t22a", sub, "t22b"]);
});

test("mergeSubtopics puts the sub-topics back into their topic", () => {
  const s = exampleSchedule();
  s.checkpoints.push({ date: "2026-10-02", unit: "t12b", fraction: 0.5 });
  s.examOverrides["2026-10-21"] = { t12a: false };
  s.examFirst["2026-11-16"] = "t12b";
  s.modules[0].topics[2].prereqs = ["t12b"];
  const t = s.modules[0].topics[1];
  mergeSubtopics(s, t);
  assert.equal(t.subtopics.length, 0);
  assert.equal(t.hours, 1.8);
  assert.equal(t.reading, "Lay Section 1.2");
  assert.ok(t.practice.some(p => p.text.includes("odd exercises 1 through 13")));
  assert.equal(t.practice.find(p => p.text.includes("odd exercises 1 through 13"))!.skills, "Finding the reduced echelon form and the pivot positions", "skills stay with their problems");
  assert.deepEqual(t.skills, ["Apply row operations", "Find the reduced echelon form", "Identify pivot positions"]);
  assert.deepEqual(t.prereqs, ["t11"], "no prerequisite on its own parts");
  assert.deepEqual(s.modules[0].topics[2].prereqs, ["t12"]);
  assert.deepEqual(s.checkpoints[0], { date: "2026-10-02", unit: "t12", fraction: 0.75 }, "(0.8 + 0.5) of 1.8 hours");
  assert.deepEqual(s.examOverrides["2026-10-21"], { t12: false });
  assert.deepEqual(s.examFirst, { "2026-11-16": "t12" }, "an exam that started at a sub-topic starts at the topic");
});

test("replacing text in readings, and renaming a source, change the lines that use it", () => {
  const s = exampleSchedule();
  assert.equal(replaceInReadings(s, "Section 1.2", "Section 1.3"), 2);
  assert.equal(s.modules[0].topics[1].reading, "Lay Section 1.3");
  assert.equal(replaceInReadings(s, "nowhere", "x"), 0);
  s.sources.push({ id: "n", short: "Lay notes", title: "", author: "", url: "" });
  s.modules[0].topics[0].reading += "\nLay notes, part 1\nLayout of a proof";
  assert.equal(renameSource(s, "Lay", "Lay 6e"), 21);
  assert.equal(s.modules[0].topics[0].reading.split("\n")[0], "Lay 6e Section 1.1");
  assert.ok(s.modules[0].topics[0].reading.includes("\nLay notes, part 1\nLayout of a proof"));
  assert.equal(findItem(s, "t12b")!.sub!.practice[0].text, "Lay 6e Section 1.3: odd exercises 1 through 13");
});

test("a practice problem can say what skills it practices and give a hint", () => {
  // Older versions saved practice problems as text, one per line.
  const old = validSchedule({ modules: [{ id: "m", title: "M", topics: [{ id: "t", title: "T", hours: 1, reading: "", practice: "Lay 1.1: 1–5\n\n  Lay 1.1: 7 ", prereqs: [], skills: [], subtopics: [] }] }] });
  assert.deepEqual(old.modules[0].topics[0].practice, [{ text: "Lay 1.1: 1–5" }, { text: "Lay 1.1: 7" }]);
  // Empty parts are left out, and so is a problem with nothing in it.
  const now = validSchedule({ modules: [{ id: "m", title: "M", topics: [{ id: "t", title: "T", hours: 1, reading: "", practice: [{ text: " A ", skills: " ", hint: "B" }, { text: "", skills: "" }, 3], prereqs: [], skills: [], subtopics: [] }] }] });
  assert.deepEqual(now.modules[0].topics[0].practice, [{ text: "A", hint: "B" }]);
  assert.deepEqual(practiceOf("x", "", ""), { text: "x" });

  const sources = [{ id: "lay", short: "Lay", title: "", author: "", url: "" }];
  const list = (...items: string[]) => `<ul style="margin:0.1em 0 0.2em;padding-left:1.2em">${items.map(x => `<li>${x}</li>`).join("")}</ul>`;
  assert.equal(practiceHtml(practiceOf("Lay Section 1.1: 1–17", "Row <reduction>", "See [the video](https://example.com/v)."), sources),
    `Lay Section 1.1: 1–17${list("Skills practiced: Row &lt;reduction&gt;", 'Hint: See <a href="https://example.com/v">the video</a>.')}`);
  assert.equal(practiceHtml(practiceOf("", "", "Only a hint"), sources), list("Hint: Only a hint"));
  assert.equal(practiceHtml(practiceOf("Lay 1.1: 1–5"), sources), "Lay 1.1: 1–5");

  // On the readings page, as a list under the problems, so that each stands apart in a narrow column.
  const html = readingsPage();
  assert.ok(html.includes(`odd exercises 1 through 17${list("Skills practiced: Writing a system as an augmented matrix, and solving it by elimination")}`));
  assert.ok(html.includes(`exercise 33 (harder)${list("Hint: Row reduce the augmented matrix first, then look at its last row.")}`));
  assert.ok(!readingsPage({ practice: false }).includes("Skills practiced"), "not without the practice problems");
  // A problem with a list under it is never in a paragraph (where a list can't go).
  const one = readingsPage({}, s => { s.modules[0].topics[0].practice = [practiceOf("Lay 1.1: 1–5", "Elimination")]; });
  assert.ok(!/<p[^>]*>[^<]*<strong>Practice problems:<\/strong> [^\n]*?1–5<ul/.test(one));
  assert.ok(one.includes(`1–5${list("Skills practiced: Elimination")}`));
});

test("replacing text reaches practice problems' skills and hints, and renaming a source changes only the problems", () => {
  const s = exampleSchedule();
  const t = s.modules[0].topics[0];
  t.practice[1] = practiceOf("Lay Section 1.1: exercise 33", "Lay's notation", "Lay Section 1.1 has an example.");
  assert.equal(replaceInReadings(s, "Section 1.1", "Section 1.9"), 4, "the reading, two problems, and the hint");
  assert.equal(t.practice[1].hint, "Lay Section 1.9 has an example.");
  renameSource(s, "Lay", "Lay 6e");
  assert.equal(t.practice[1].text, "Lay 6e Section 1.9: exercise 33");
  assert.equal(t.practice[1].skills, "Lay's notation", "not a reading, so its source isn't renamed");
  // A copy's practice problems are its own.
  const copy = findItem(s, duplicateItem(s, t.id)!)!.topic!;
  copy.practice[0].skills = "changed";
  assert.notEqual(t.practice[0].skills, "changed");
});

test("an exam's choices follow it to a new date", () => {
  const s = emptySchedule();
  s.examOverrides["2026-10-21"] = { a: true };
  s.examCutoffOverride["2026-10-21"] = 5;
  s.examFirst["2026-10-21"] = "b";
  moveExamDate(s, "2026-10-21", "2026-10-23");
  assert.deepEqual(s.examOverrides, { "2026-10-23": { a: true } });
  assert.deepEqual(s.examCutoffOverride, { "2026-10-23": 5 });
  assert.deepEqual(s.examFirst, { "2026-10-23": "b" });
});

test("Important Dates are marked as holidays or not; unmarked old lines are holidays when they sound like one", () => {
  assert.deepEqual(parseImportantDate("2026-11-26..2026-11-27 | Thanksgiving break | holiday"), { spec: "2026-11-26..2026-11-27", text: "Thanksgiving break", holiday: true });
  assert.deepEqual(parseImportantDate("2026-11-25 | Last day before the break | not a holiday"), { spec: "2026-11-25", text: "Last day before the break", holiday: false }, "the mark wins over the words");
  assert.equal(parseImportantDate("2026-10-12 | Conference travel | holiday").holiday, true);
  // Lines saved before the marks: guessed from the words.
  assert.equal(parseImportantDate("2027-03-22..2027-03-26 | Spring break").holiday, true);
  assert.equal(parseImportantDate("2027-01-18 | Martin Luther King Jr. Day").holiday, true);
  assert.equal(parseImportantDate("2026-10-09 | Last day to drop").holiday, false);
  assert.equal(parseImportantDate("2026-10-09 | Faculty breakfast").holiday, false, "whole words only");
  // An event with "|" in it keeps it.
  assert.equal(parseImportantDate("2026-10-09 | Drop | add deadline | not a holiday").text, "Drop | add deadline");
  assert.equal(parseImportantDate("2026-10-09 | Drop | add deadline").text, "Drop | add deadline");
  const d = { spec: "2026-10-12", text: "Conference travel", holiday: true };
  assert.deepEqual(parseImportantDate(importantDateLine(d)), d);
  assert.equal(parseImportantDates("\n2026-10-09 | A | not a holiday\n\n2026-10-12 | B | holiday\n").length, 2);
});

test("days without class start from the Important Dates' holiday marks", () => {
  const fields = (list: string) => readTerm({ ...EXAMPLE_TERM_FIELDS, "dates.list": list });
  const off = (list: string, date: string) => !meetings(fields(list), emptySchedule()).some(m => m.date === date);
  assert.ok(off("2026-10-12 | Conference travel | holiday", "2026-10-12"), "a marked day off, whatever its name");
  assert.ok(!off("2026-11-27 | Thanksgiving break | not a holiday", "2026-11-27"), "a day the instructor marked as not a holiday");
  assert.ok(off("2026-11-27 | Thanksgiving break", "2026-11-27"), "an unmarked line that sounds like a holiday");
  assert.ok(!off("2026-10-09 | Last day to drop", "2026-10-09"));
  // The instructor can still change a day for this course.
  const s = emptySchedule();
  s.noClass["2026-10-12"] = false;
  assert.ok(meetings(fields("2026-10-12 | Conference travel | holiday"), s).some(m => m.date === "2026-10-12"));
});

test("the final exam is in the lecture room unless it has its own place", () => {
  setDateStyle("long");
  assert.equal(readTerm(EXAMPLE_TERM_FIELDS).finalPlace, "Science Hall 101");
  assert.equal(readTerm({ ...EXAMPLE_TERM_FIELDS, "course.finalLocation": "Gym" }).finalPlace, "Gym");
  assert.equal(readTerm({}).finalPlace, "");
  const html = exampleHtml();
  assert.ok(html.includes("<strong>Final exam:</strong> Wednesday, December 9, 8:00–11:00 am, Science Hall 101."), "the exams list");
  const gym = exampleHtml({ layout: "days" }, () => {}, { "course.finalLocation": "[Gym](https://x.edu/gym)" });
  assert.ok(gym.includes('<strong>Final exam, 8:00–11:00 am, <a href="https://x.edu/gym">Gym</a></strong>'), "the exam's day, with the place as a link");
});

test("splitSource finds the source a line starts with", () => {
  const sources = [
    { id: "a", short: "Lay", title: "", author: "", url: "" },
    { id: "b", short: "Lay notes", title: "", author: "", url: "" },
    { id: "c", short: " ", title: "", author: "", url: "" },
  ];
  assert.deepEqual(splitSource("Lay Section 1.2", sources), { source: sources[0], rest: " Section 1.2" });
  assert.deepEqual(splitSource("Lay notes, part 2", sources), { source: sources[1], rest: ", part 2" }, "the longest name");
  assert.deepEqual(splitSource("  Layout of a proof ", sources), { source: null, rest: "Layout of a proof" }, "whole words only");
  assert.deepEqual(splitSource("Lay", sources), { source: sources[0], rest: "" });
});

test("lost class time without a reason says nothing in the schedule", () => {
  const s = simple([1, 1]);
  s.lost.push({ date: "2026-09-30", minutes: null, note: "  " }, { date: "2026-10-02", minutes: 20, note: "Fire drill" });
  const ms = meetings(TERM, s);
  assert.equal(ms.find(m => m.date === "2026-09-30")!.lostNote, "");
  assert.equal(ms.find(m => m.date === "2026-10-02")!.lostNote, "Fire drill");
  const html = exampleHtml({}, x => { x.lost.push({ date: "2026-10-05", minutes: null, note: "" }); });
  assert.ok(!html.includes("Class time lost"));
});

test("a topic whose sub-topics are on an exam, but for a skipped one, is all on it", () => {
  const row = /A2 Row reduction<\/th><td[^>]*>(.*?)<\/td>/;
  assert.equal(row.exec(exampleHtml({}, s => { s.modules[0].topics[1].subtopics[1].skip = true; }))![1], "<strong>Yes</strong>");
});

test("a review module comes before Module A, without a letter, and its topics are R1, R2, …", () => {
  setDateStyle("long");
  const withReview = (s: ScheduleState) => {
    s.modules.unshift({ id: "rev", title: "Precalculus", review: true, topics: [
      { ...unit("r1", 0.5), title: "Functions", subtopics: [] },
      { ...unit("r2", null), title: "Trigonometry", subtopics: [unit("r2a", 0.5), unit("r2b", 0.5)] },
    ] });
  };
  const s = exampleSchedule();
  withReview(s);
  const nums = itemNumbers(s);
  assert.equal(nums.get("r1"), "R1");
  assert.equal(nums.get("r2b"), "R2(b)");
  assert.ok(!nums.has("rev"), "no letter");
  assert.equal(nums.get("m1"), "A", "Module A is the first module after it");
  assert.equal(nums.get("t11"), "A1");
  assert.equal(moduleName(s.modules[0], nums), "Review");
  assert.equal(moduleName(s.modules[1], nums), "Module A");
  assert.equal(itemLabels(s).get("rev"), "Review: Precalculus");
  assert.equal(itemLabels(s).get("r1"), "R1 Functions");
  s.output.numberPrefix = "LT";
  assert.equal(itemNumbers(s).get("r2a"), "LTR2(a)");

  // In the schedule and its exam coverage
  const html = exampleHtml({}, withReview);
  assert.ok(html.includes("Review: Precalculus</th>"), "the module's heading row");
  assert.ok(html.includes("<strong>R1 Functions</strong>"));
  assert.ok(html.includes("Topics R1 (Functions) through"), "on the first exam");
  assert.ok(exampleHtml({ numbers: false }, withReview).includes(">Review: Precalculus</th>"));

  // It stays first, and keeps no number of its own.
  const moved = validSchedule({ ...s, modules: [s.modules[1], s.modules[0], ...s.modules.slice(2)] });
  assert.deepEqual(moved.modules.slice(0, 2).map(m => m.id), ["rev", "m1"]);
  assert.equal(moved.modules[0].review, true);
  const list = [s.modules[1], s.modules[0], s.modules[2]];
  assert.equal(reviewFirst(list), true);
  assert.deepEqual(list.map(m => m.id), ["rev", "m1", "m2"]);
  assert.equal(reviewFirst(list), false, "nothing to move");
  s.output.keepNumbers = true;
  keepNumbers(s);
  assert.equal(s.modules[0].n, undefined);
  assert.equal(s.modules[1].n, 1);
  assert.equal(s.modules[0].topics[1].n, 2);
});

test("searchItems finds topics by number or by words of the title, numbers first", () => {
  const items = [
    { id: "1", label: "A1 Systems" },
    { id: "2", label: "A2 Row reduction" },
    { id: "3", label: "A2(a) Row operations" },
    { id: "4", label: "B1 Notes on a2 forms" },
    { id: "5", label: "B2 Reduction formulas" },
  ];
  const ids = (q: string) => searchItems(items, q).map(x => x.id);
  assert.deepEqual(ids("a2"), ["2", "3", "4"], "numbers first, then words that start with it");
  assert.deepEqual(ids("A2("), ["3"]);
  assert.deepEqual(ids("row red"), ["2"], "every word");
  assert.deepEqual(ids("RED"), ["2", "5"], "in any case, in teaching order");
  assert.deepEqual(ids("ion"), ["2", "3", "5"], "inside words last");
  assert.deepEqual(ids("  "), ["1", "2", "3", "4", "5"], "everything for an empty box");
  assert.deepEqual(ids("zebra"), []);
});

test("a search menu's notes are shown but not searched", () => {
  const items = [{ id: "1", label: "A1 Vectors", note: "on Midterm 1" }, { id: "2", label: "B1 Midterm review" }];
  assert.deepEqual(searchItems(items, "midterm").map(x => x.id), ["2"]);
});

test("an exam's page lists the topics scheduled before it that the instructor excluded", () => {
  const exclude = (s: ScheduleState) => { s.examOverrides["2026-10-21"] = { t13: false, t41: false, t31: true }; };
  const page = examPage(0, {}, exclude);
  assert.ok(page.includes("<h3>Not on this exam</h3>"));
  assert.ok(page.includes(">A3 Vector equations (on Midterm 2 instead)</li>"), "with the exam that covers it instead");
  assert.ok(!page.includes("D1 Determinants"), "not a topic the rule leaves off anyway");
  assert.ok(!page.slice(page.indexOf("Not on this exam")).includes("C1"), "not a topic included");
  assert.ok(!examPage(0).includes("Not on this exam"), "nothing when no topic is excluded");
  // A topic excluded from every exam says no more.
  const never = examPage(1, {}, s => { s.examOverrides["2026-11-16"] = { t32: false }; s.examOverrides["2026-12-09"] = { t32: false }; });
  assert.ok(never.includes(">C2 The inverse of a matrix</li>"), never.slice(never.indexOf("Not on this exam")));
});

test("each exam has a page that lists its topics by module, with their skills", () => {
  setDateStyle("long");
  const m1 = examPage(0);
  assert.ok(m1.startsWith("<h2>MATH 22 Midterm 1: Topics and skills</h2>"));
  assert.ok(m1.includes("<strong>When:</strong> Wednesday, October 21, in class."));
  assert.ok(m1.includes("This list may change if the class falls behind"));
  assert.ok(m1.includes("<h3>Module A: Systems of linear equations</h3>"));
  assert.ok(m1.includes("<strong>A1 Systems of linear equations</strong><div"), "a topic, then its skill");
  assert.ok(m1.includes("Skill: Write a system of equations as an augmented matrix"));
  assert.ok(m1.includes("<strong>A2 Row reduction</strong><ul"), "a whole topic's sub-topics, without a note");
  assert.ok(m1.includes("Skills:</div>"), "a list of skills");
  assert.ok(m1.includes("<strong>B2 Linear transformations</strong>, only these parts:"));
  assert.ok(m1.includes("<strong>B2(a) Matrix of a linear transformation</strong>"));
  assert.ok(!m1.includes("B2(b)"));
  assert.ok(!m1.includes("Recognize a linear transformation"), "B2's own skill waits for the exam that covers the rest of B2");
  assert.ok(!m1.includes("Review for Midterm 1"), "class activities are on no exam");
  assert.ok(!m1.includes("(new)") && !m1.includes("Where:"));

  const m2 = examPage(1);
  assert.ok(m2.includes("<strong>B2 Linear transformations</strong>, only these parts:"));
  assert.ok(m2.includes("<strong>B2(b) One-to-one and onto</strong>"));
  assert.ok(m2.includes("Recognize a linear transformation"));
  assert.ok(!m2.includes("A1 Systems of linear equations"), "an earlier exam's topics");

  const final = examPage(2);
  assert.ok(final.startsWith("<h2>MATH 22 Final exam: Topics and skills</h2>"));
  assert.ok(final.includes("<strong>When:</strong> Wednesday, December 9, 8:00–11:00 am."));
  assert.ok(final.includes("<strong>Where:</strong> Science Hall 101"));
  assert.ok(final.includes("The final exam is cumulative."));
  assert.ok(final.includes("<strong>A1 Systems of linear equations</strong><div"), "the midterms' topics, not new");
  assert.ok(final.includes(" (new)"), "the topics no midterm covered");

  const plain = examPage(0, { skills: false, numbers: false, tentative: false });
  assert.ok(plain.startsWith("<h2>MATH 22 Midterm 1: Topics</h2>"));
  assert.ok(!plain.includes("Skill") && !plain.includes("This list may change"));
  assert.ok(plain.includes("<h3>Module: Systems of linear equations</h3>") && plain.includes("<strong>Systems of linear equations</strong>"));
  assert.ok(examPage(0, {}, s => { s.examCutoffDays = 60; }).includes("<p>The topics will be announced.</p>"));
});

test("links: web addresses, paths on the course website, and the fixes for links that won't work", () => {
  const site = "https://canvas.example.edu/courses/12345";
  // A path is added to the end of the course website's address; a web address stays as it is.
  assert.equal(hrefOf("/assignments/7", site), `${site}/assignments/7`);
  assert.equal(hrefOf("/assignments/7", `${site}/`), `${site}/assignments/7`);
  assert.equal(hrefOf("https://example.com/a", site), "https://example.com/a");
  assert.equal(hrefOf("/assignments/7", ""), "/assignments/7");
  assert.equal(hrefOf("example.com", site), "");
  assert.equal(linked("Read [Section 1.1](/files/5) first", site), `Read <a href="${site}/files/5">Section 1.1</a> first`);

  // What to fix.
  assert.deepEqual(linkProblems("[Notes](https://a.edu/n) and [Quiz](/quizzes/3)"), []);
  assert.deepEqual(linkProblems("[Quiz](/quizzes/3)", false), [NO_SITE]);
  assert.deepEqual(linkProblems("[Notes] (https://a.edu/n)"), ["take out the space between ] and ("]);
  assert.deepEqual(linkProblems("[1–5] (odd)"), [], "not a link");
  assert.deepEqual(linkProblems("[Notes](https://a.edu/n"), ["end the address with )"]);
  assert.deepEqual(linkProblems("[Notes](a.edu/n)"), ["start the address with https:// (or with / for a page on the course website)"]);
  assert.deepEqual(linkProblems("[Notes](https://a.edu/my notes)"), ["take the spaces out of the address"]);
  assert.deepEqual(linkProblems("[](https://a.edu/n)"), ["put the link's text between [ and ]"]);
  assert.deepEqual(linkProblems("See https://a.edu/n"), ["write the address as a link: [text](https://…)"]);
  assert.equal(urlProblem(""), "");
  assert.equal(urlProblem("https://a.edu"), "");
  assert.equal(urlProblem("/assignments/7"), "");
  assert.equal(urlProblem("/assignments/7", false), NO_SITE);
  assert.equal(urlProblem("a.edu"), "start the address with https:// (or with / for a page on the course website)");
  assert.equal(urlProblem("https://a.edu/my notes"), "take the spaces out of the address");

  // A reading that is one link is edited as its text and its address.
  assert.deepEqual(wholeLink("[Section 1.1](https://a.edu/1.1)"), { text: "Section 1.1", url: "https://a.edu/1.1" });
  assert.deepEqual(wholeLink("[Section 1.1](/files/my file)"), { text: "Section 1.1", url: "/files/my file" }, "a mistyped address, to fix in its box");
  assert.equal(wholeLink("Section 1.1"), null);
  assert.equal(wholeLink("[a](x) and [b](y)"), null);
  assert.equal(withLink("Section 1.1", "/files/5"), "[Section 1.1](/files/5)");
  assert.equal(withLink("Section 1.1", " "), "Section 1.1");
  assert.equal(withLink("", "/files/5"), "[/files/5](/files/5)");
});

test("a source's name has its color, and the readings page links it wherever it appears", () => {
  const ford = { id: "f", short: "Ford 🛻", title: "Numerical Linear Algebra", author: "", url: "/assignments/897309", color: "#c71f23" };
  const site = "https://canvas.example.edu/courses/1";
  assert.equal(sourceNameHtml(ford, site), `<a href="${site}/assignments/897309" title="Numerical Linear Algebra" style="color:#c71f23">Ford 🛻</a>`);
  assert.equal(sourceNameHtml({ ...ford, url: "" }), '<span style="color:#c71f23">Ford 🛻</span>');
  assert.equal(sourceNameHtml({ id: "s", short: "Shores", title: "", author: "", url: "" }), "Shores");
  assert.equal(readingHtml("Ford 🛻, Section 1.1", [ford], site), `${sourceNameHtml(ford, site)}, Section 1.1`);
  // A section of its own, by a path on the course website.
  assert.equal(readingHtml("Ford 🛻 [Section 1.1](/pages/ford-1-1)", [ford], site), `${sourceNameHtml(ford, site)} <a href="${site}/pages/ford-1-1">Section 1.1</a>`);

  // Saved colors must be in the palette.
  const v = validSchedule({ sources: [{ id: "a", short: "A", title: "", author: "", url: "", color: "#C71F23" }, { id: "b", short: "B", title: "", author: "", url: "", color: "red" }] });
  assert.deepEqual(v.sources, [{ id: "a", short: "A", title: "", author: "", url: "", color: "#c71f23" }, { id: "b", short: "B", title: "", author: "", url: "" }]);

  // In the list of sources, the name (as the readings show it) and the title both link to the source.
  const html = readingsPage({ site }, s => { s.sources[0].url = "/files/lay"; });
  assert.ok(html.includes(`<li><strong><a href="${site}/files/lay" title="Linear Algebra and Its Applications, 6th edition, by David C. Lay, Steven R. Lay, and Judi J. McDonald" style="color:#c71f23">Lay</a></strong>: <a href="${site}/files/lay"><em>Linear Algebra and Its Applications, 6th edition</em>, by David C. Lay, Steven R. Lay, and Judi J. McDonald</a></li>`));
  assert.ok(html.includes(`<strong>Reading:</strong> <a href="${site}/files/lay"`), "in the readings");
});

test("the titles of sources are italic, and their authors aren't", () => {
  const listed = (title: string, author: string) => /<h3>Reading sources<\/h3>\n<ul>\n(.*)\n/.exec(readingsPage({}, s => { Object.assign(s.sources[0], { title, author, color: "" }); }))![1];
  assert.equal(listed("Algebra & Its Uses", "Lay"), "<li><strong>Lay</strong>: <em>Algebra &amp; Its Uses</em>, by Lay</li>");
  assert.equal(listed("Algebra", ""), "<li><strong>Lay</strong>: <em>Algebra</em></li>");
  assert.equal(listed("", "David C. Lay"), "<li><strong>Lay</strong>: David C. Lay</li>");
  assert.equal(listed("", ""), "<li><strong>Lay</strong></li>");
});

test("the table has no column for deadlines: each is in its date's row", () => {
  // The schedule's rows, by a piece of their date, and how many columns each fills.
  const table = (fields: Record<string, string>) => /<table[^]*?<\/table>/.exec(exampleHtml({}, () => {}, fields))![0].split("<tr>").slice(1);
  const row = (rows: string[], date: string) => rows.find(r => r.includes(`>${date}</span>`))!;
  const width = (r: string) => [...r.matchAll(/<t[dh]([^>]*)>/g)].reduce((n, m) => n + Number(/colspan="(\d+)"/.exec(m[1])?.[1] ?? 1), 0);
  // A class (Monday), an exam, a break, and a day with only a deadline (Saturday).
  const due = { "schedule.major": "2026-11-09 | Project 1\n2026-10-21 | Report\n2026-11-27 | Essay\n2026-11-14 | Poster" };
  const rows = table(due);
  for (const r of rows) assert.equal(width(r), 3, r);
  for (const [date, what, rest] of [["November 9", "Project 1", ""], ["October 21", "Report", "Midterm 1"], ["November 27", "Essay", "No class: Thanksgiving break"], ["November 14", "Poster", ""]]) {
    const r = row(rows, date);
    assert.ok(r.includes(`<strong>Due:</strong> ${what}<`) && r.includes(rest), r);
  }
});

test("exams and major assignments link to their pages, by name, with paths on the course website", () => {
  const site = "https://canvas.example.edu/courses/1";
  const links = (s: ScheduleState) => { s.examLinks = { "Midterm 1": "/pages/midterm-1" }; s.dueLinks = { "Project 1": "/assignments/9" }; };
  for (const layout of ["table", "days"] as const) {
    const html = exampleHtml({ layout, site, examLinks: { "Midterm 1": "/pages/midterm-1" }, dueLinks: { "Project 1": "/assignments/9" } });
    assert.ok(html.includes(`See <a href="${site}/pages/midterm-1">the topics and skills on Midterm 1</a>.`), layout);
    assert.ok(html.includes(`<a href="${site}/pages/midterm-1">Topics and skills on Midterm 1</a>`), `${layout}: on the exam's day`);
    // An exam without a page links to its column of the exam coverage.
    assert.ok(html.includes('See <a href="#exam-2026-11-16">the topics and skills on Midterm 2</a>.'), layout);
    assert.ok(html.includes(`<li style="margin:0.3em 0"><strong><a href="${site}/assignments/9">Project 1</a>:</strong> Friday, November 6.</li>`), `${layout}: due dates`);
    assert.ok(html.includes(`<strong>Due:</strong> <a href="${site}/assignments/9">Project 1</a>`), `${layout}: on its day`);
  }
  // Saved links: strings only, trimmed, and none empty.
  const v = validSchedule({ examLinks: { "Midterm 1": " /pages/m1 ", "Midterm 2": "", "Final exam": 3 }, dueLinks: "x" });
  assert.deepEqual(v.examLinks, { "Midterm 1": "/pages/m1" });
  assert.deepEqual(v.dueLinks, {});
  const s = emptySchedule();
  links(s);
  assert.deepEqual(validSchedule(JSON.parse(JSON.stringify(s))).examLinks, s.examLinks);
});

test("sourceUses counts the readings and practice problems that name a source, for the warning before removing it", () => {
  const s = exampleSchedule();
  const [lay, b3] = s.sources;
  const uses = sourceUses(s, lay);
  assert.ok(uses.readings > 5 && uses.practice > 2, JSON.stringify(uses));
  assert.deepEqual(sourceUses(s, b3), { readings: 3, practice: 0 });
  // A longer name that starts with this one ("Lay notes") is another source's.
  s.sources.push({ id: "ln", short: "Lay notes", title: "", author: "", url: "" });
  s.modules[0].topics[0].reading = "Lay notes 1\nLay Section 1.1";
  assert.equal(sourceUses(s, lay).readings, uses.readings);
  assert.deepEqual(sourceUses(emptySchedule(), lay), { readings: 0, practice: 0 });
});

test("exam dates are checked for order and for the term", () => {
  const term = (fields: Record<string, string>) => readTerm({ "course.start": "2026-09-24", "course.end": "2026-12-04", ...fields });
  const fmt = (d: string) => d;
  assert.deepEqual(examDateProblems(term({ "exam.dates": "2026-10-21\n2026-11-16", "course.finalDate": "2026-12-09" }), fmt), [], "the example's dates");
  assert.deepEqual(examDateProblems(term({ "exam.dates": "2025-10-21\n2026-11-16" }), fmt), ["Midterm 1 (2025-10-21) is before the first day of instruction (2026-09-24)."]);
  assert.deepEqual(examDateProblems(term({ "exam.dates": "2026-12-10" }), fmt), ["The midterm (2026-12-10) is after the last day of instruction (2026-12-04)."]);
  assert.deepEqual(examDateProblems(term({ "exam.dates": "2026-10-21; 2026-10-21" }), fmt), ["Midterm 1 and Midterm 2 are on the same day (2026-10-21)."]);
  assert.deepEqual(examDateProblems(term({ "exam.dates": "2026-10-21\n2026-11-16", "course.finalDate": "2026-11-02" }), fmt), [
    "The final exam (2026-11-02) is before Midterm 2 (2026-11-16).",
    "The final exam (2026-11-02) is before the last day of instruction (2026-12-04); the classes after it aren't used.",
  ]);
  assert.deepEqual(examDateProblems(term({ "exam.dates": "2026-12-04", "course.finalDate": "2026-12-04" }), fmt), ["The final exam is on the same day as the midterm (2026-12-04)."]);
  assert.deepEqual(examDateProblems(term({ "course.finalDate": "2026-09-01" }), fmt), ["The final exam (2026-09-01) is before the first day of instruction (2026-09-24)."], "one problem, not also before the last day");
  assert.deepEqual(examDateProblems(term({ "course.finalDate": "2027-12-09" }), fmt), ["The final exam (2027-12-09) is more than three weeks after the last day of instruction (2026-12-04)."]);
});
