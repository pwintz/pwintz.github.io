// ╭───────────────────────────────────────────────────────────────╮
// │      Course schedule: the HTML for students                   │
// ╰───────────────────────────────────────────────────────────────╯
// The schedule as students read it:
//   1. The title, an introduction, the exams with their dates (and the final exam's time and
//      place) and the topics they cover ("Topics A1 (Systems of linear equations) through B1
//      (Linear independence)"), the due dates of the major assignments, and the sources that
//      readings refer to by short name.
//   2. The schedule, in one of two layouts:
//      - "table": one row per date (class meetings, days without class, exams, and deadlines),
//        grouped by week, with a heading row where each module starts. A class's readings and
//        practice problems have their own column, labeled by topic when the class starts several.
//      - "days": a heading per week (with the week's exams and deadlines) and per date, with each
//        topic's skills, readings, and practice problems under it, for a course website's page.
//      A practice problem's skills and hint, when it has them, follow it on lines of their own.
//      New topics are bold. A topic continued from an earlier class starts with "Continued:". The
//      table doesn't repeat its readings (they're a few rows up); the "days" layout does, with a
//      link to the class that first listed them, so that each day is complete.
//   3. Exam coverage: one table with a row per topic and sub-topic, a column per exam that says
//      "Yes", "Part", or "No" (next to the topic, so a student can read down an exam's column and
//      across to the topic), and the topic's skills.
// Each exam also has a page of its own (examPageHtml): when it is and every topic it covers, by
// module, with their skills, for students to study from.
// Styles are inline, so the HTML keeps its look when pasted into a course website's page editor
// (Canvas removes <style> elements). Nothing depends on color alone (exam, deadline, and no-class
// entries also say what they are), so it prints in grayscale. For readers with dyslexia or ADHD,
// and for screen readers: emphasis is bold rather than italic, lists are real lists, every table
// row says its week, ranges are written out ("through" rather than a dash), and headings mark
// the weeks, dates, and topics.

import { formatDateValue } from "../syllabus/dates";
import { ExamCoverage } from "./exams";
import { LINK, hrefOf } from "./links";
import { Layout, Module, Placed, Practice, ScheduleState, Source, Topic, Unit, fullName, itemNumbers, lines, moduleName, skipped, splitSource, units as unitList } from "./model";
import { Packing, meetingContents } from "./pack";
import { Meeting, Term, WEEKDAY_IDS, datesOf, isNoClass, noClassCandidates, parseISO, weekOf } from "./term";

export interface HtmlOptions {
  title: string;
  layout: Layout;
  tentative: boolean;      // Say that topics may move
  numbers: boolean;        // Number topics (B1, B1(b))
  skills: boolean;         // Skills in the exam coverage (and under each topic in the "days" layout)
  readings: boolean;       // Readings
  practice: boolean;       // Practice problems
  firstWeek: number;       // The number of the first week (0 or 1)
  intro: string;           // Paragraphs before the schedule
  updated: string | null;  // ISO date of the last update, shown under the title
  site?: string;           // The course website's address, which paths are added to (see links.ts)
  examLinks?: Record<string, string>;  // Exam name → its page
  dueLinks?: Record<string, string>;   // Assignment name → its page
}

export function escapeHtml(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

// Text with Markdown links ([Chapter 1](https://…)) as links, with paths (/assignments/12345) on
// the course website `site` (see links.ts).
export function linked(text: string, site = ""): string {
  let out = "", last = 0;
  for (const m of text.matchAll(LINK)) {
    out += escapeHtml(text.slice(last, m.index)) + `<a href="${escapeHtml(hrefOf(m[2], site))}">${escapeHtml(m[1])}</a>`;
    last = m.index! + m[0].length;
  }
  return out + escapeHtml(text.slice(last));
}

// A source's short name ("Ford 🛻"), in its color, linked to the source when it has a link.
export function sourceNameHtml(source: Source, site = ""): string {
  const name = escapeHtml(source.short.trim());
  const href = hrefOf(source.url, site);
  const color = source.color ? ` style="color:${source.color}"` : "";
  const full = fullName(source);
  if (href) return `<a href="${escapeHtml(href)}"${full ? ` title="${escapeHtml(full)}"` : ""}${color}>${name}</a>`;
  return color ? `<span${color}>${name}</span>` : name;
}

// A reading that starts with a source's short name ("Shores Section 1.3") gets the name styled and
// linked (see sourceNameHtml and splitSource).
export function readingHtml(line: string, sources: Source[], site = ""): string {
  const { source, rest } = splitSource(line, sources);
  if (!source) return linked(rest, site);
  return sourceNameHtml(source, site) + linked(rest, site);
}

// Practice problems, with the skills they practice and a hint as a list under them, so that each
// stands apart even in a narrow column.
export function practiceHtml(p: Practice, sources: Source[], site = ""): string {
  const more = [
    p.skills ? `Skills practiced: ${linked(p.skills, site)}` : "",
    p.hint ? `Hint: ${linked(p.hint, site)}` : "",
  ].filter(Boolean);
  const main = p.text ? readingHtml(p.text, sources, site) : "";
  return more.length ? `${main}${ul(more, STYLE.subList)}` : main;
}

// An item with a list in it, which goes in a list rather than after a label in a paragraph.
const hasList = (x: string) => x.includes("<ul");

// Paragraphs separated by blank lines; lines starting with "- " are a bulleted list.
export function blocksHtml(text: string, site = ""): string {
  const out: string[] = [];
  for (const block of text.split(/\n\s*\n/)) {
    const ls = block.split("\n").map(x => x.trim()).filter(Boolean);
    if (!ls.length) continue;
    let para: string[] = [], items: string[] = [];
    const flush = () => {
      if (para.length) out.push(`<p>${para.map(x => linked(x, site)).join(" ")}</p>`);
      if (items.length) out.push(`<ul>${items.map(x => `<li>${linked(x, site)}</li>`).join("")}</ul>`);
      para = []; items = [];
    };
    for (const l of ls) {
      if (/^[-*•]\s+/.test(l)) { if (para.length) flush(); items.push(l.replace(/^[-*•]\s+/, "")); }
      else { if (items.length) flush(); para.push(l); }
    }
    flush();
  }
  return out.join("\n");
}

// Colors from the site palette (Okabe–Ito blue #0072B2, orange #E69F00, and bluish green #009E73),
// with text contrast of at least 4.5:1.
const GRID = "1px solid #c8c8c8";
const CELL = `padding:6px 8px;border:${GRID};vertical-align:top;text-align:left;line-height:1.5`;
const WEEK_EDGE = "border-top:2px solid #707070";
const STYLE = {
  table: "border-collapse:collapse;width:100%;font-size:1em",
  head: `${CELL};background:#eeeeee`,
  module: `${CELL};background:#d3e1f0;border-top:2px solid #0072B2;font-weight:bold`,
  banner: "margin:1em 0 0.4em;padding:6px 10px;background:#d3e1f0;border-left:4px solid #0072B2;font-weight:bold;line-height:1.5",
  quiet: "color:#555555",
  exam: "background:#fff4dc;border-left:4px solid #E69F00;font-weight:bold",
  examBox: "margin:0.4em 0 0.6em;padding:6px 10px;background:#fff4dc;border-left:4px solid #E69F00;line-height:1.5",
  due: "background:#e1f3ec;border-left:4px solid #009E73",
  dueBox: "margin:0.4em 0 0.6em;padding:6px 10px;background:#e1f3ec;border-left:4px solid #009E73;line-height:1.5",
  sub: "padding-left:1.6em",
  stripe: "background:#f4f4f4",
  week: "margin:1.8em 0 0.4em;padding-top:0.4em;border-top:3px solid #707070;font-size:1.4em;line-height:1.3",
  date: "margin:1.2em 0 0.5em;padding:5px 10px;background:#eeeeee;border-left:5px solid #707070;font-size:1.15em;line-height:1.4",
  topic: "margin:0.9em 0 0.3em;font-size:1.05em;line-height:1.4",
  para: "margin:0.3em 0;line-height:1.5",
  list: "margin:0.2em 0 0.5em;padding-left:1.5em;line-height:1.5",
  item: "margin:0.3em 0",
  cellList: "margin:0;padding-left:1.2em",
  subList: "margin:0.1em 0 0.2em;padding-left:1.2em",
};

const fmtDay = (iso: string) => escapeHtml(formatDateValue(parseISO(iso)!));
const anchor = (date: string) => `exam-${date}`;
const dayAnchor = (date: string) => `day-${date}`;
const weekday = (iso: string) => { const w = WEEKDAY_IDS[parseISO(iso)!.getDay()]; return w[0].toUpperCase() + w.slice(1); };
// A date in a narrow table column: the weekday on one line and the rest ("October 9") on the next,
// never broken.
const cellDate = (iso: string) => {
  const t = fmtDay(iso), i = t.indexOf(", ");
  return i < 0 ? t : `${t.slice(0, i + 1)}<br><span style="white-space:nowrap">${t.slice(i + 2)}</span>`;
};
const ul = (items: string[], style: string) => `<ul style="${style}">${items.map(x => `<li>${x}</li>`).join("")}</ul>`;

// An item's number and title: "B2 Linear maps" (the title alone without numbers).
const numberer = (nums: Map<string, string>, opt: HtmlOptions) => (id: string, title: string) =>
  `${opt.numbers && nums.has(id) ? `${escapeHtml(nums.get(id)!)} ` : ""}${escapeHtml(title || "(untitled)")}`;
// A module's heading: "Module B: Linear maps", "Review: Precalculus".
const moduleHeading = (m: Module, nums: Map<string, string>, opt: HtmlOptions) =>
  `${escapeHtml(moduleName(m, nums, opt.numbers))}${m.title ? `: ${escapeHtml(m.title)}` : ""}`;
// The final exam's time and place: ", 12:00–3:00 pm, Science Hall 101".
const examTime = (term: Term, e: ExamCoverage, site = "") =>
  (e.final ? `${term.finalTime ? `, ${escapeHtml(term.finalTime)}` : ""}${term.finalPlace ? `, ${linked(term.finalPlace, site)}` : ""}` : "");
const updatedLine = (opt: HtmlOptions) =>
  (opt.updated && parseISO(opt.updated) ? `<p style="color:#555555">Updated ${escapeHtml(formatDateValue(parseISO(opt.updated)!, true))}.</p>` : "");

// What happens on one date.
interface Day {
  date: string;
  lastDate?: string;        // The last date of a break that spans several class days
  meeting: number | null;   // Index of the class meeting on this date
  items: { unit: number; begins: boolean }[];
  notes: string[];          // HTML: lost class time, an open class
  noClass: string[];        // HTML
  exam: ExamCoverage | null;
  due: string[];            // HTML: what is due ("Project 1")
}

// What is due. The schedule says "Due:" itself, so a deadline written as "Project 1 due" doesn't
// say it twice.
export const dueText = (text: string) => text.trim().replace(/\s+due\.?$/i, "");
// What is due, linked to its page when it has one (by its name; see ScheduleState.dueLinks).
function dueHtml(text: string, opt: HtmlOptions): string {
  const name = dueText(text), href = hrefOf(opt.dueLinks?.[name] ?? "", opt.site ?? "");
  return href ? `<a href="${escapeHtml(href)}">${escapeHtml(name)}</a>` : linked(name, opt.site);
}
// An exam's page, when it has one (by its name; see ScheduleState.examLinks).
const examHref = (e: ExamCoverage, opt: HtmlOptions) => hrefOf(opt.examLinks?.[e.name] ?? "", opt.site ?? "");

// The units of one class that belong to one topic. `begins`: the topic starts in this class.
interface Group { topic: Topic; sub: boolean; begins: boolean; items: { pl: Placed; begins: boolean }[] }

// Compares numbers like "A2(a)", "A10", and "LTA2(b)" by their parts, with digits as numbers.
function naturalCompare(a: string, b: string): number {
  const x = a.split(/(\d+)/), y = b.split(/(\d+)/);
  for (let i = 0; i < Math.min(x.length, y.length); i++) {
    if (x[i] === y[i]) continue;
    return i % 2 ? Number(x[i]) - Number(y[i]) : x[i] < y[i] ? -1 : 1;
  }
  return x.length - y.length;
}

// The topics an exam covers, in words: "Topics A1 (Systems of linear equations) through B1
// (Linear independence)" for a run of topics in teaching order. Written out, rather than "A1–B1",
// so that it says what the topics are and reads well aloud.
export function coverageSummary(s: ScheduleState, exam: ExamCoverage, nums: Map<string, string>, numbers = true): string {
  const all = unitList(s);
  const list = all.filter(p => !p.topic.activity);
  const on = new Set(exam.units.map(i => all[i].unit.id));
  const idx = list.map((p, i) => (on.has(p.unit.id) ? i : -1)).filter(i => i >= 0);
  if (!idx.length) return "Coverage to be announced";
  const contiguous = idx[idx.length - 1] - idx[0] + 1 === idx.length;
  if (!contiguous) return `${idx.length} topics (see Exam coverage)`;
  // With kept numbers, topics taught out of numeric order (F3 before F2) would make a range
  // like "F1 through F2" look as if it left F3 out. (The review topics, R1, R2, …, come before
  // Module A's.)
  const run = idx.map(i => ({ n: nums.get(list[i].unit.id) ?? "", review: !!list[i].module.review }));
  if (numbers && run.some((x, i) => i > 0 && run[i - 1].review === x.review && naturalCompare(run[i - 1].n, x.n) > 0)) return `${idx.length} topics (see Exam coverage)`;
  const a = list[idx[0]], b = list[idx[idx.length - 1]];
  // A whole topic is named by its own number and title, not by its first or last sub-topic's.
  const name = (u: Unit) => (numbers && nums.has(u.id) ? `${nums.get(u.id)} (${u.title || "untitled"})` : `“${u.title || "untitled"}”`);
  const first = name(a.firstOfTopic ? a.topic : a.unit);
  const last = name(b.lastOfTopic ? b.topic : b.unit);
  if (first === last) return `${numbers ? "Topic" : "The topic"} ${first}`;
  return `Topics ${numbers ? "" : "from "}${first} through ${last}`;
}

// Every date with something on it, in order, and the dates where each module starts.
function collectDays(s: ScheduleState, term: Term, meetings: Meeting[], p: Packing, exams: ExamCoverage[], opt: HtmlOptions): { days: Day[]; moduleStarts: Map<string, string[]> } {
  const list = unitList(s);
  const contents = meetingContents(p, meetings.length);
  const days = new Map<string, Day>();
  const dayFor = (date: string): Day => {
    let d = days.get(date);
    if (!d) days.set(date, d = { date, meeting: null, items: [], notes: [], noClass: [], exam: null, due: [] });
    return d;
  };
  const moduleStarts = new Map<string, string[]>();
  const seenModules = new Set<string>();
  const lastTaught = p.segments.reduce((m, x) => Math.max(m, x.meeting), -1);
  meetings.forEach((m, i) => {
    const d = dayFor(m.date);
    d.meeting = i;
    for (const sg of contents[i].filter(x => x.end - x.start > 1e-6 || x.begins)) {
      const pl = list[sg.unit];
      if (!seenModules.has(pl.module.id)) {
        seenModules.add(pl.module.id);
        moduleStarts.set(m.date, [...(moduleStarts.get(m.date) ?? []), pl.module.id]);
      }
      d.items.push({ unit: sg.unit, begins: sg.begins });
    }
    if (m.lostNote && !m.exam) d.notes.push(escapeHtml(m.lostNote));
    // Class meetings after all of the content.
    if (!m.exam && i > lastTaught && p.overflowMinutes < 1e-6 && !contents[i].length) d.notes.push("Open: catch-up or review");
  });
  if (term.start && term.end) {
    for (const c of noClassCandidates(term).filter(c => isNoClass(c, s))) {
      // Only the days the class would have met.
      const ds = datesOf(c.spec).filter(d => d >= term.start! && d <= term.end! && term.days.includes(WEEKDAY_IDS[parseISO(d)!.getDay()]));
      if (!ds.length) continue;
      const d = dayFor(ds[0]);
      if (ds.length > 1) d.lastDate = ds[ds.length - 1];
      d.noClass.push(linked(c.text, opt.site));
    }
  }
  for (const e of exams) dayFor(e.date).exam = e;
  for (const x of term.majorDue) dayFor(x.date).due.push(dueHtml(x.text, opt));
  return { days: [...days.values()].sort((a, b) => a.date.localeCompare(b.date)), moduleStarts };
}

export function scheduleHtml(s: ScheduleState, term: Term, meetings: Meeting[], p: Packing, exams: ExamCoverage[], opt: HtmlOptions): string {
  const list = unitList(s);
  const nums = itemNumbers(s);
  const numbered = numberer(nums, opt);
  const moduleTitle = (id: string) => moduleHeading(s.modules.find(x => x.id === id)!, nums, opt);
  const start = term.start ?? meetings[0]?.date ?? "";
  const weekNumber = (date: string) => weekOf(date, start) + opt.firstWeek - 1;
  const site = opt.site ?? "";
  const { days, moduleStarts } = collectDays(s, term, meetings, p, exams, opt);
  const timeOf = (e: ExamCoverage) => examTime(term, e, site);
  // Link text that makes sense on its own: "Topics and skills on Midterm 1". It goes to the exam's
  // page, when it has one, or else to the exam's column of the exam coverage.
  const coverageText = (e: ExamCoverage) => `topics${opt.skills ? " and skills" : ""} on ${escapeHtml(e.name)}`;
  const coverageHref = (e: ExamCoverage) => escapeHtml(examHref(e, opt) || `#${anchor(e.date)}`);
  const coverageLink = (e: ExamCoverage) => `<a href="${coverageHref(e)}">T${coverageText(e).slice(1)}</a>`;
  const dateRange = (d: Day) => (d.lastDate ? `${fmtDay(d.date)} through ${fmtDay(d.lastDate)}` : fmtDay(d.date));
  const readings = (u: Unit) => (opt.readings ? lines(u.reading).map(x => readingHtml(x, s.sources, site)) : []);
  const practices = (u: Unit) => (opt.practice ? u.practice.map(x => practiceHtml(x, s.sources, site)) : []);
  // A new topic is bold; a continued one says so first.
  const nameHtml = (begins: boolean, u: Unit) => (begins ? `<strong>${numbered(u.id, u.title)}</strong>` : `Continued: ${numbered(u.id, u.title)}`);
  const groupsOf = (d: Day): Group[] => {
    const groups: Group[] = [];
    for (const it of d.items) {
      const pl = list[it.unit];
      const g = groups[groups.length - 1];
      if (g && g.topic === pl.topic) g.items.push({ pl, begins: it.begins });
      else groups.push({ topic: pl.topic, sub: pl.isSub, begins: it.begins && pl.firstOfTopic, items: [{ pl, begins: it.begins }] });
    }
    return groups;
  };

  const out: string[] = [];
  out.push(`<h2>${escapeHtml(opt.title)}</h2>`);
  if (opt.updated && parseISO(opt.updated)) out.push(updatedLine(opt));
  if (opt.tentative) out.push("<p>Topics may move earlier or later as the term goes on; changes will be announced. Exam dates won't change.</p>");
  if (opt.intro.trim()) out.push(blocksHtml(opt.intro, site));

  // Exams
  if (exams.length) {
    out.push("<h3>Exams</h3>", "<ul>");
    for (const e of exams) {
      const link = e.units.length ? ` See <a href="${coverageHref(e)}">the ${coverageText(e)}</a>.` : "";
      out.push(`<li style="${STYLE.item}"><strong>${escapeHtml(e.name)}:</strong> ${fmtDay(e.date)}${timeOf(e)}. ${escapeHtml(coverageSummary(s, e, nums, opt.numbers))}${e.final && s.finalCumulative && e.units.length ? ", cumulative" : ""}.${link}</li>`);
    }
    out.push("</ul>");
  }

  // Major assignments, so that no deadline hides in a column of the schedule.
  const due = [...term.majorDue].filter(x => parseISO(x.date)).sort((a, b) => a.date.localeCompare(b.date));
  if (due.length) {
    out.push("<h3>Due dates</h3>", "<ul>");
    for (const x of due) out.push(`<li style="${STYLE.item}"><strong>${dueHtml(x.text, opt)}:</strong> ${fmtDay(x.date)}.</li>`);
    out.push("</ul>");
  }

  // The sources that readings name
  const names = (ls: string[]) => ls.map(l => splitSource(l, s.sources).source);
  const used = s.sources.filter(x => list.some(pl => [pl.unit, pl.topic].some(u => (opt.readings && names(lines(u.reading)).includes(x)) || (opt.practice && names(u.practice.map(p => p.text)).includes(x)))));
  if (used.length) {
    out.push("<h3>Reading sources</h3>", "<ul>");
    // The name as the readings show it, then the title, both linked to the source.
    for (const x of used) {
      const href = hrefOf(x.url, site);
      const name = fullName(x);
      const full = name ? (href ? escapeHtml(name) : linked(name, site)) : "";
      const body = href ? `<a href="${escapeHtml(href)}">${full || escapeHtml(href)}</a>` : full;
      out.push(`<li><strong>${sourceNameHtml(x, site)}</strong>${body ? `: ${body}` : ""}</li>`);
    }
    out.push("</ul>");
  }

  if (start) out.push(opt.layout === "days" ? daysLayout() : tableLayout());

  const unscheduled = list.filter((_, i) => p.lastMeeting[i] === null && p.firstMeeting[i] === null);
  if (p.overflowMinutes > 1e-6 && unscheduled.length) {
    out.push(`<p><strong>Not yet scheduled:</strong> ${unscheduled.map(pl => numbered(pl.unit.id, pl.unit.title)).join("; ")}.</p>`);
  }
  const skip = skipped(s).filter(x => !x.topic.activity);
  if (skip.length) out.push(`<p><strong>Skipped this term:</strong> ${skip.map(x => numbered(x.item.id, x.item.title)).join("; ")}.</p>`);

  // Exam coverage
  const tested = exams.filter(e => e.units.length);
  if (tested.length) out.push(coverageTable(s, tested, opt, numbered));
  return out.join("\n");

  function tableLayout(): string {
    const withReadings = opt.readings || opt.practice;
    const both = opt.readings && opt.practice;
    const cols = withReadings ? 5 : 4;
    const readingHead = both ? "Reading and practice" : opt.readings ? "Reading" : "Practice";
    // A topic, with its sub-topics in this class as a list under it.
    const topicEntry = (g: Group) => (g.sub ? `${nameHtml(g.begins, g.topic)}${ul(g.items.map(x => nameHtml(x.begins, x.pl.unit)), STYLE.cellList)}` : nameHtml(g.items[0].begins, g.topic));
    // The readings and practice problems of the topics and sub-topics that start in this class.
    // When several have some, each label says which one they are for ("Reading for A2:").
    const readingCell = (groups: Group[]) => {
      const packs: { u: Unit; reading: string[]; practice: string[] }[] = [];
      for (const g of groups) {
        if (g.sub && g.begins) packs.push({ u: g.topic, reading: readings(g.topic), practice: practices(g.topic) });
        for (const x of g.items) if (x.begins) packs.push({ u: x.pl.unit, reading: readings(x.pl.unit), practice: practices(x.pl.unit) });
      }
      const full = packs.filter(x => x.reading.length || x.practice.length);
      const many = full.length > 1;
      const part = (kind: string, u: Unit, items: string[]) => {
        if (!items.length) return "";
        const which = opt.numbers && nums.has(u.id) ? escapeHtml(nums.get(u.id)!) : escapeHtml(u.title || "(untitled)");
        const label = both ? `${kind}${many ? ` for ${which}` : ""}:` : many ? `For ${which}:` : "";
        const head = label ? `<strong>${label}</strong>` : "";
        return items.length === 1 && !hasList(items[0]) ? `<div>${head}${head ? " " : ""}${items[0]}</div>` : `${head ? `<div>${head}</div>` : ""}${ul(items, STYLE.cellList)}`;
      };
      return full.map(x => part("Reading", x.u, x.reading) + part("Practice", x.u, x.practice)).join("");
    };
    const rows: string[] = [];
    rows.push("<h3>Schedule</h3>");
    rows.push(`<table style="${STYLE.table}">`);
    rows.push(`<thead><tr><th scope="col" style="${STYLE.head};width:4em">Week</th><th scope="col" style="${STYLE.head};width:8em">Date</th><th scope="col" style="${STYLE.head}">Topics</th>${withReadings ? `<th scope="col" style="${STYLE.head};width:32%">${readingHead}</th>` : ""}<th scope="col" style="${STYLE.head};width:9em">Exams and due dates</th></tr></thead>`);
    rows.push("<tbody>");
    let lastWeek = -Infinity;
    for (const d of days) {
      for (const id of moduleStarts.get(d.date) ?? []) rows.push(`<tr><th scope="colgroup" colspan="${cols}" style="${STYLE.module}">${moduleTitle(id)}</th></tr>`);
      const week = weekNumber(d.date);
      const newWeek = week !== lastWeek;
      lastWeek = week;
      const edge = newWeek ? `;${WEEK_EDGE}` : "";
      const cells: string[] = [];
      // Every row says its week, so that a reader never has to look up for it. A week's first row
      // is bold, and the others are gray.
      cells.push(`<td style="${CELL};text-align:center;${newWeek ? "font-weight:bold" : STYLE.quiet}${edge}">${week}</td>`);
      cells.push(`<th scope="row" style="${CELL};font-weight:normal${edge}">${d.lastDate ? `${cellDate(d.date)}<br>through<br>${cellDate(d.lastDate)}` : cellDate(d.date)}</th>`);
      const span = cols - 3;
      if (d.exam) {
        const link = d.exam.units.length ? `<br><span style="font-weight:normal">${coverageLink(d.exam)}</span>` : "";
        const what = [`${escapeHtml(d.exam.name)}${timeOf(d.exam)}${link}`, ...d.noClass.map(t => `<span style="${STYLE.quiet};font-weight:normal">${t}</span>`)];
        cells.push(`<td colspan="${span}" style="${CELL};${STYLE.exam}${edge}">${what.join("<br>")}</td>`);
      } else if (d.meeting === null) {
        const text = d.noClass.length ? `No class: ${d.noClass.join("; ")}` : "";
        cells.push(`<td colspan="${span}" style="${CELL};${STYLE.quiet}${edge}">${text}</td>`);
      } else {
        const groups = groupsOf(d);
        const entries = groups.map(topicEntry);
        const notes = d.notes.map(n => `<div style="${STYLE.quiet}">${n}</div>`).join("");
        cells.push(`<td style="${CELL}${edge}">${entries.length > 1 ? ul(entries, STYLE.cellList) : entries.join("")}${notes}</td>`);
        if (withReadings) cells.push(`<td style="${CELL}${edge}">${readingCell(groups)}</td>`);
      }
      cells.push(d.due.length ? `<td style="${CELL};${STYLE.due}${edge}"><strong>Due:</strong> ${d.due.join("; ")}</td>` : `<td style="${CELL}${edge}"></td>`);
      rows.push(`<tr>${cells.join("")}</tr>`);
    }
    rows.push("</tbody></table>");
    return rows.join("\n");
  }

  function daysLayout(): string {
    // One item follows its label; several are a list under it. A note goes after the label:
    // "Reading (first listed Friday, September 25):".
    const block = (label: string, items: string[], note = "") => {
      if (!items.length) return "";
      const head = note ? `<strong>${label}</strong> ${note}:` : `<strong>${label}:</strong>`;
      return items.length === 1 && !hasList(items[0]) ? `<p style="${STYLE.para}">${head} ${items[0]}</p>` : `<p style="${STYLE.para}">${head}</p>${ul(items, STYLE.list)}`;
    };
    const blocks = (u: Unit, activity: boolean) => block("Skills", opt.skills && !activity ? u.skills.map(x => linked(x, site)) : []) + block("Reading", readings(u)) + block("Practice problems", practices(u));
    // The date each unit starts, where its readings and practice problems are listed.
    const startDate = new Map<string, string>();
    for (const d of days) for (const it of d.items) if (it.begins && !startDate.has(list[it.unit].unit.id)) startDate.set(list[it.unit].unit.id, d.date);
    // A continued topic's readings and practice problems again, so that each day is complete, with
    // the day that first listed them (so that they don't look new).
    const again = (u: Unit, date: string | undefined) => {
      if (!date) return "";
      const note = `(first listed <a href="#${dayAnchor(date)}">${fmtDay(date)}</a>)`;
      return block("Reading", readings(u), note) + block("Practice problems", practices(u), note);
    };
    // The exams and deadlines of each week, said under the week's heading.
    const weekly = new Map<number, string[]>();
    for (const d of days) {
      const w = weekNumber(d.date), day = weekday(d.date);
      const x = weekly.get(w) ?? [];
      if (d.exam) x.push(`${escapeHtml(d.exam.name)} on ${day}`);
      for (const t of d.due) x.push(`${t} due ${day}`);
      weekly.set(w, x);
    }
    const rows: string[] = [];
    let lastWeek = -Infinity;
    for (const d of days) {
      const week = weekNumber(d.date);
      if (week !== lastWeek) {
        rows.push(`<h3 style="${STYLE.week}">Week ${week}</h3>`);
        const w = weekly.get(week) ?? [];
        if (w.length) rows.push(`<p style="${STYLE.para}"><strong>This week:</strong> ${w.join("; ")}.</p>`);
      }
      lastWeek = week;
      rows.push(`<h4 id="${dayAnchor(d.date)}" style="${STYLE.date}"><a name="${dayAnchor(d.date)}"></a>${dateRange(d)}</h4>`);
      if (d.exam) rows.push(`<p style="${STYLE.examBox}"><strong>${escapeHtml(d.exam.name)}${timeOf(d.exam)}</strong>${d.exam.units.length ? `<br>${coverageLink(d.exam)}` : ""}</p>`);
      if (d.due.length) rows.push(`<p style="${STYLE.dueBox}"><strong>Due:</strong> ${d.due.join("; ")}</p>`);
      if (d.noClass.length) rows.push(`<p style="${STYLE.para};${STYLE.quiet}">No class: ${d.noClass.join("; ")}</p>`);
      const starts = new Set(moduleStarts.get(d.date) ?? []);
      for (const g of groupsOf(d)) {
        const t = g.topic;
        const module = g.items[0].pl.module.id;
        if (starts.has(module)) { rows.push(`<p style="${STYLE.banner}">${moduleTitle(module)}</p>`); starts.delete(module); }
        const begins = g.sub ? g.begins : g.items[0].begins;
        rows.push(`<h5 style="${STYLE.topic}${begins ? "" : ";font-weight:normal"}">${begins ? "" : "Continued: "}${numbered(t.id, t.title)}</h5>`);
        // A topic's own skills, readings, and practice problems; then its sub-topics', each in its
        // own list item.
        const first = g.sub ? list.find(pl => pl.topic === t)!.unit.id : t.id;
        rows.push(begins ? blocks(t, !!t.activity) : again(t, startDate.get(first)));
        if (g.sub) {
          rows.push(`<ul style="${STYLE.list}">${g.items.map(x => `<li style="${STYLE.item}">${x.begins
            ? `<strong>${numbered(x.pl.unit.id, x.pl.unit.title)}</strong>${blocks(x.pl.unit, !!t.activity)}`
            : `Continued: ${numbered(x.pl.unit.id, x.pl.unit.title)}${again(x.pl.unit, startDate.get(x.pl.unit.id))}`}</li>`).join("")}</ul>`);
        }
      }
      for (const n of d.notes) rows.push(`<p style="${STYLE.para};${STYLE.quiet}">${n}</p>`);
    }
    return rows.filter(Boolean).join("\n");
  }
}

// The units of a topic that are taught: the topic itself, or its sub-topics that aren't skipped.
const unitIdsOf = (t: Topic) => (t.subtopics.length ? t.subtopics.filter(u => !u.skip).map(u => u.id) : [t.id]);

function coverageTable(s: ScheduleState, exams: ExamCoverage[], opt: HtmlOptions, numbered: (id: string, title: string) => string): string {
  const list = unitList(s);
  const nums = itemNumbers(s);
  const onExam = exams.map(e => new Set(e.units.map(i => list[i].unit.id)));
  // Units on an earlier exam, for marking what is new on a cumulative final.
  const earlier = exams.map((_, k) => new Set(onExam.slice(0, k).flatMap(x => [...x])));
  const cumulative = exams.map((e, k) => e.final && s.finalCumulative && k > 0);
  const skillList = (sk: string[]) => (sk.length ? `<ul style="margin:0;padding-left:1.2em">${sk.map(x => `<li>${linked(x, opt.site)}</li>`).join("")}</ul>` : "");
  // Words rather than check marks and blank cells, which a screen reader skips.
  const mark = (k: number, ids: string[]) => {
    const on = ids.filter(id => onExam[k].has(id));
    if (!on.length) return `<span style="${STYLE.quiet}">No</span>`;
    const text = on.length < ids.length ? "Part" : "Yes";
    return `<strong>${cumulative[k] && on.every(id => !earlier[k].has(id)) ? `${text} (new)` : text}</strong>`;
  };
  const cols = 1 + (opt.skills ? 1 : 0) + exams.length;
  const tested = new Set(onExam.flatMap(x => [...x]));
  const parts = s.modules.some(m => m.topics.some(t => t.subtopics.length && t.subtopics.some(u => tested.has(u.id))));
  const out: string[] = [];
  out.push(`<h3 id="exam-coverage">Exam coverage</h3>`);
  out.push(`<p>Read down an exam's column: “Yes” means that the topic is on the exam${parts ? ", and “Part” means that some of its sub-topics are" : ""}.${cumulative.some(Boolean) ? " On the cumulative final, “new” marks the topics that weren't on an earlier exam." : ""}</p>`);
  out.push(`<table style="${STYLE.table}">`);
  const examHeads = exams.map(e => `<th scope="col" id="${anchor(e.date)}" style="${STYLE.head};text-align:center;width:7em"><a name="${anchor(e.date)}"></a>${escapeHtml(e.name)}<br><span style="font-weight:normal">${fmtDay(e.date)}</span></th>`);
  out.push(`<thead><tr><th scope="col" style="${STYLE.head}">Topic</th>${examHeads.join("")}${opt.skills ? `<th scope="col" style="${STYLE.head}">Skills</th>` : ""}</tr></thead>`);
  out.push("<tbody>");
  for (const m of s.modules) {
    const topics = m.topics.filter(t => !t.activity && unitIdsOf(t).some(id => tested.has(id)));
    if (!topics.length) continue;
    out.push(`<tr><th scope="colgroup" colspan="${cols}" style="${STYLE.module}">${moduleHeading(m, nums, opt)}</th></tr>`);
    // Striped rows, to help the eye along a row.
    let k = 0;
    const row = (name: string, skills: string[], ids: string[], sub: boolean) =>
      `<tr${k++ % 2 ? ` style="${STYLE.stripe}"` : ""}><th scope="row" style="${CELL};font-weight:${sub ? `normal;${STYLE.sub}` : "bold"}">${name}</th>${exams.map((_, j) => `<td style="${CELL};text-align:center">${mark(j, ids)}</td>`).join("")}${opt.skills ? `<td style="${CELL}">${skillList(skills)}</td>` : ""}</tr>`;
    for (const t of topics) {
      out.push(row(numbered(t.id, t.title), t.skills, unitIdsOf(t), false));
      for (const u of t.subtopics) if (tested.has(u.id)) out.push(row(numbered(u.id, u.title), u.skills, [u.id], true));
    }
  }
  out.push("</tbody></table>");
  return out.join("\n");
}

// An exam page's title: "MATH 22 Midterm 1: Topics and skills".
export function examPageTitle(course: string, e: ExamCoverage, skills: boolean): string {
  return `${course.trim() ? `${course.trim()} ` : ""}${e.name}: Topics${skills ? " and skills" : ""}`;
}

// An exam's own page, for students: when (and, for the final exam, where) it is, and every topic
// and sub-topic it covers, by module, with their skills. A topic split across exams lists only its
// parts on this exam. On a cumulative final exam, "new" marks what no earlier exam covered. `k` is
// the exam's place in `exams`.
export function examPageHtml(s: ScheduleState, term: Term, meetings: Meeting[], exams: ExamCoverage[], k: number, opt: HtmlOptions): string {
  const e = exams[k];
  const list = unitList(s);
  const nums = itemNumbers(s);
  const numbered = numberer(nums, opt);
  const on = new Set(e.units.map(i => list[i].unit.id));
  const cumulative = e.final && s.finalCumulative && k > 0;
  const earlier = new Set(exams.slice(0, k).flatMap(x => x.units.map(i => list[i].unit.id)));
  const isNew = (id: string) => cumulative && !earlier.has(id);
  const items = (xs: string[]) => `<ul style="${STYLE.list}">${xs.map(x => `<li style="${STYLE.item}">${x}</li>`).join("")}</ul>`;
  // Skills under their topic, labeled but not bold, so that the topics stand out.
  const skillsOf = (u: Unit) => {
    if (!opt.skills || !u.skills.length) return "";
    return u.skills.length === 1 ? `<div style="${STYLE.para}">Skill: ${linked(u.skills[0], opt.site)}</div>` : `<div style="${STYLE.para}">Skills:</div>${ul(u.skills.map(x => linked(x, opt.site)), STYLE.list)}`;
  };

  const out: string[] = [];
  out.push(`<h2>${escapeHtml(opt.title)}</h2>`);
  out.push(updatedLine(opt));
  // Midterms are in class (unless one is on a day without class, which the editor warns about).
  const when = e.final ? (term.finalTime ? `, ${escapeHtml(term.finalTime)}` : "") : meetings.some(m => m.date === e.date) ? ", in class" : "";
  out.push(`<p style="${STYLE.para}"><strong>When:</strong> ${fmtDay(e.date)}${when}.</p>`);
  if (e.final && term.finalPlace) out.push(`<p style="${STYLE.para}"><strong>Where:</strong> ${linked(term.finalPlace, opt.site)}</p>`);
  if (!e.units.length) {
    out.push("<p>The topics will be announced.</p>");
    return out.filter(Boolean).join("\n");
  }
  if (opt.tentative) out.push("<p>This list may change if the class falls behind; changes will be announced.</p>");
  if (cumulative) out.push("<p>The final exam is cumulative. “New” marks the topics that no midterm covered.</p>");

  for (const m of s.modules) {
    const topics = m.topics.filter(t => !t.activity && unitIdsOf(t).some(id => on.has(id)));
    if (!topics.length) continue;
    out.push(`<h3>${moduleHeading(m, nums, opt)}</h3>`);
    out.push(items(topics.map(t => {
      const subs = t.subtopics.filter(u => on.has(u.id));
      const allNew = unitIdsOf(t).filter(id => on.has(id)).every(isNew);
      const part = subs.length > 0 && subs.length < unitIdsOf(t).length;
      // A topic's own skills are on the exam that covers the last of it.
      const own = e.topicSkills.includes(t.id) ? skillsOf(t) : "";
      const parts = subs.map(u => `<strong>${numbered(u.id, u.title)}</strong>${!allNew && isNew(u.id) ? " (new)" : ""}${skillsOf(u)}`);
      return `<strong>${numbered(t.id, t.title)}</strong>${allNew ? " (new)" : ""}${part ? ", only these parts:" : ""}${own}${parts.length ? items(parts) : ""}`;
    })));
  }
  // The topics that the schedule puts before the exam and that no earlier exam covers, but that the
  // instructor left off it (excluded, or before its first topic), and the exam that covers them
  // instead.
  const off = [...e.excluded, ...e.skipped].sort((a, b) => a - b);
  if (off.length) {
    const later = (id: string) => exams.slice(k + 1).find(x => x.units.some(i => list[i].unit.id === id));
    out.push("<h3>Not on this exam</h3>");
    out.push(`<p style="${STYLE.para}">These topics are scheduled before the exam, but they aren't on it:</p>`);
    out.push(items(off.map(i => {
      const u = list[i].unit, x = later(u.id);
      return `${numbered(u.id, u.title)}${x ? ` (on ${escapeHtml(x.name)} instead)` : ""}`;
    })));
  }
  return out.filter(Boolean).join("\n");
}

export function fmtHours(h: number): string {
  const r = Math.round(h * 10) / 10;
  return `${r} ${r === 1 ? "hour" : "hours"}`;
}
