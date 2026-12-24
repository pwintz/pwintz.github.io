// ╭───────────────────────────────────────────────────────────────╮
// │      Course schedule: the saved content and settings          │
// ╰───────────────────────────────────────────────────────────────╯
// The content is a list of modules, each a list of topics, each optionally split into sub-topics.
// Class time (hours), readings, and prerequisites belong to "units": topics without sub-topics, and
// sub-topics. A topic with sub-topics takes its hours from them. Skills can be listed on a topic or
// on a sub-topic; they never get hours. A topic marked as not a topic (`activity`: a review or a
// quiz) is scheduled like a topic but has no number or skills, and no exam covers it. A skipped
// topic or sub-topic keeps its place and its number but isn't scheduled, as when a class drops it
// to catch up.
//
// Readings are a list, one per line. Practice problems are a list too, each with the skills it
// practices and a hint, when the instructor gives them. A reading or a practice problem can start
// with a source's short name ("Shores Section 1.3"); the schedule links the name and lists the
// sources (see html.ts).
//
// Modules are lettered, so that topic numbers (B2, B2(a)) aren't mistaken for a book's sections.
// A review module (what students should know already, such as the prerequisite courses' topics)
// comes before Module A: it has no letter, and its topics are R1, R2, …. Numbers follow the
// teaching order, unless the instructor keeps them: then each item keeps the number it has (`n`),
// so that a topic that moves keeps the name students know.
//
// The term facts (dates, meeting days, holidays, exams) are not stored here: they are the Syllabus
// Designer's answers for the same course (see term.ts).

export interface Unit {
  id: string;
  title: string;
  hours: number | null;     // Class time; null when not yet estimated
  reading: string;          // One per line
  practice: Practice[];
  prereqs: string[];        // Ids of topics or sub-topics
  skills: string[];
  skip?: boolean;           // Not taught this term
  n?: number;               // The number it keeps (when numbers are kept): 2 for A2, 2 for A2(b)
}

// Practice problems: the problems, written as a reading is ("Lay Section 1.2: odd exercises 1
// through 13"), and, when given, the skills they practice and a hint, in words.
export interface Practice { text: string; skills?: string; hint?: string }

export interface Topic extends Unit {
  activity?: boolean;   // Not a topic: a review or a quiz
  subtopics: Unit[];
}

export interface Module {
  id: string;
  title: string;
  topics: Topic[];
  n?: number;         // The letter it keeps (when numbers are kept): 2 for B
  review?: boolean;   // The review module before Module A
}

// Class time lost from a meeting (the whole meeting when minutes is null).
export interface Lost { date: string; minutes: number | null; note: string }

// "By the end of class on date, we had finished `fraction` of unit." Fixes where the class really was.
export interface Checkpoint { date: string; unit: string; fraction: number }

// A book, website, or set of notes that readings refer to by its short name, which may have an
// emoji in it ("Ford 🛻"). The schedule shows the name in the source's color (one of SOURCE_COLORS),
// when it has one. Its link is a web address or a path on the course website (see links.ts).
// A source with `syllabus` (usually "Required" or "Optional") is also a row of the Syllabus
// Designer's book list, with its title, author, link, and note (see books.ts).
export interface Source { id: string; short: string; title: string; author: string; url: string; color?: string; syllabus?: string; note?: string }

// "Title, by Author", or the title alone.
export const fullName = (x: Source): string =>
  [x.title.trim(), x.author.trim()].filter(Boolean).join(x.title.trim() ? ", by " : "");

// Older versions saved the title and author together: "Title, by Author".
function titleAndAuthor(full: string): { title: string; author: string } {
  const m = /^(.+?),\s+by\s+(.+)$/.exec(full.trim());
  return m ? { title: m[1].trim(), author: m[2].trim() } : { title: full.trim(), author: "" };
}

// The colors a source's name can have, each dark enough to read as text on white and on the
// schedule's light backgrounds (a contrast of at least 4.5:1).
export const SOURCE_COLORS: readonly [string, string][] = [
  ["Red", "#c71f23"], ["Orange", "#b34000"], ["Brown", "#8b4513"], ["Green", "#007a52"],
  ["Blue", "#0e68b3"], ["Purple", "#6f42c1"], ["Black", "#000000"],
];

export type Rounding = "none" | "half" | "whole";

// "table": one row per date. "days": a section per week and a heading per date, with each topic's
// readings, practice problems, and skills under it.
export type Layout = "table" | "days";
// How the schedule is written for students (see html.ts). An empty title is made from the course.
// The prefix ("LT" for learning target) goes before topic numbers: LTA2, LTA2(a).
export interface OutputSettings {
  title: string; layout: Layout; tentative: boolean; numbers: boolean; numberPrefix: string;
  firstWeek: number; skills: boolean; readings: boolean; practice: boolean; updated: boolean; intro: string;
  keepNumbers: boolean;  // Items keep their numbers when they move (see itemNumbers)
}

export interface ScheduleState {
  modules: Module[];
  sources: Source[];
  classMinutes: Record<string, number>;  // Weekday id ("monday") → minutes; missing → from the meeting times
  rounding: Rounding;
  lost: Lost[];
  checkpoints: Checkpoint[];
  noClass: Record<string, boolean>;      // Date spec → whether it is a no-class day (overrides the suggestion)
  // Days without class once added on the Course Schedule alone. The page moves them into the
  // syllabus's Important Dates, as holidays, where days added now go.
  extraNoClass: { date: string; note: string }[];
  examCutoffDays: number;
  examCutoffOverride: Record<string, number>;  // Exam date → days
  finalCumulative: boolean;
  includePartial: boolean;
  examOverrides: Record<string, Record<string, boolean>>;  // Exam date → item id → on the exam?
  // Exam date → the topic (or sub-topic) id it starts at, for an exam that isn't cumulative
  examFirst: Record<string, string>;
  // Links to pages on the course website (or anywhere): each exam's page, by the exam's name
  // ("Midterm 1"), and each major assignment's, by its name in the syllabus ("Project 1").
  examLinks: Record<string, string>;
  dueLinks: Record<string, string>;
  output: OutputSettings;
}

export function emptySchedule(): ScheduleState {
  return {
    modules: [], sources: [], classMinutes: {}, rounding: "none", lost: [], checkpoints: [], noClass: {}, extraNoClass: [],
    examCutoffDays: 3, examCutoffOverride: {}, finalCumulative: true, includePartial: false, examOverrides: {},
    examFirst: {}, examLinks: {}, dueLinks: {},
    output: {
      title: "", layout: "table", tentative: true, numbers: true, numberPrefix: "", firstWeek: 1,
      skills: true, readings: true, practice: true, updated: true, intro: "", keepNumbers: false,
    },
  };
}

const str = (x: unknown) => (typeof x === "string" ? x : "");
const strs = (x: unknown) => (Array.isArray(x) ? x.filter(s => typeof s === "string") : []);
const num = (x: unknown) => (typeof x === "number" && Number.isFinite(x) ? x : null);
const obj = <T>(x: unknown): Record<string, T> => (x && typeof x === "object" && !Array.isArray(x) ? x as Record<string, T> : {});
// Names → links, without the empty ones.
const texts = (x: unknown): Record<string, string> =>
  Object.fromEntries(Object.entries(obj<unknown>(x)).filter(([, v]) => typeof v === "string" && v.trim()).map(([k, v]) => [k, (v as string).trim()]));
const count = (x: unknown) => (typeof x === "number" && Number.isInteger(x) && x > 0 ? x : undefined);

// Practice problems without empty parts. Older versions saved them as text, one per line.
export const practiceOf = (text: string, skills = "", hint = ""): Practice => ({
  text: text.trim(), ...(skills.trim() ? { skills: skills.trim() } : {}), ...(hint.trim() ? { hint: hint.trim() } : {}),
});
function practiceList(x: unknown): Practice[] {
  if (typeof x === "string") return lines(x).map(text => practiceOf(text));
  if (!Array.isArray(x)) return [];
  return x.map(p => (typeof p === "string" ? practiceOf(p) : p && typeof p === "object" ? practiceOf(str(p.text), str(p.skills), str(p.hint)) : null))
    .filter((p): p is Practice => !!p && !!(p.text || p.skills || p.hint));
}

function validUnit(x: unknown, ids: Set<string>): Unit | null {
  if (!x || typeof x !== "object") return null;
  const u = x as Partial<Unit>;
  let id = str(u.id) || newId(ids);
  if (ids.has(id)) id = newId(ids);
  ids.add(id);
  const out: Unit = { id, title: str(u.title), hours: num(u.hours), reading: str(u.reading), practice: practiceList(u.practice), prereqs: strs(u.prereqs), skills: strs(u.skills) };
  if (u.skip) out.skip = true;
  if (count(u.n)) out.n = u.n;
  return out;
}

// Saved schedules from older versions, or from files, may lack parts or have the wrong shapes.
export function validSchedule(x: unknown): ScheduleState {
  const s = obj<unknown>(x) as Partial<ScheduleState>;
  const e = emptySchedule();
  const ids = new Set<string>();
  const modules: Module[] = (Array.isArray(s.modules) ? s.modules : []).filter(m => m && typeof m === "object").map(m => {
    let id = str(m.id) || newId(ids);
    if (ids.has(id)) id = newId(ids);
    ids.add(id);
    const topics = (Array.isArray(m.topics) ? m.topics : []).map(t => {
      const unit = validUnit(t, ids);
      if (!unit) return null;
      const subtopics = (Array.isArray(t.subtopics) ? t.subtopics : []).map(u => validUnit(u, ids)).filter((u): u is Unit => !!u);
      return { ...unit, activity: !!t.activity, subtopics } as Topic;
    }).filter((t): t is Topic => !!t);
    const out: Module = { id, title: str(m.title), topics };
    if (m.review) out.review = true;
    else if (count(m.n)) out.n = m.n;
    return out;
  });
  reviewFirst(modules);
  return {
    modules,
    sources: (Array.isArray(s.sources) ? s.sources : []).filter(x => x && typeof x === "object").map(x => {
      let id = str(x.id) || newId(ids);
      if (ids.has(id)) id = newId(ids);
      ids.add(id);
      const color = SOURCE_COLORS.find(([, c]) => c === str(x.color).toLowerCase())?.[1];
      const old = x as Partial<Source> & { full?: unknown };
      const { title, author } = "title" in old || "author" in old ? { title: str(old.title), author: str(old.author) } : titleAndAuthor(str(old.full));
      return {
        id, short: str(x.short), title, author, url: str(x.url), ...(color ? { color } : {}),
        ...(typeof old.syllabus === "string" ? { syllabus: old.syllabus } : {}), ...(str(old.note) ? { note: str(old.note) } : {}),
      };
    }),
    classMinutes: Object.fromEntries(Object.entries(obj<unknown>(s.classMinutes)).filter(([, v]) => num(v) !== null && (v as number) > 0)) as Record<string, number>,
    rounding: s.rounding === "half" || s.rounding === "whole" ? s.rounding : "none",
    lost: (Array.isArray(s.lost) ? s.lost : []).filter(l => l && typeof l.date === "string").map(l => ({ date: l.date, minutes: num(l.minutes), note: str(l.note) })),
    checkpoints: (Array.isArray(s.checkpoints) ? s.checkpoints : []).filter(c => c && typeof c.date === "string" && typeof c.unit === "string")
      .map(c => ({ date: c.date, unit: c.unit, fraction: Math.min(1, Math.max(0, num(c.fraction) ?? 1)) })),
    noClass: obj<boolean>(s.noClass),
    extraNoClass: (Array.isArray(s.extraNoClass) ? s.extraNoClass : []).filter(d => d && typeof d.date === "string").map(d => ({ date: d.date, note: str(d.note) })),
    examCutoffDays: num(s.examCutoffDays) ?? e.examCutoffDays,
    examCutoffOverride: obj<number>(s.examCutoffOverride),
    finalCumulative: typeof s.finalCumulative === "boolean" ? s.finalCumulative : e.finalCumulative,
    includePartial: !!s.includePartial,
    examOverrides: obj<Record<string, boolean>>(s.examOverrides),
    examFirst: texts(s.examFirst),
    examLinks: texts(s.examLinks),
    dueLinks: texts(s.dueLinks),
    output: (() => {
      const o = obj<unknown>(s.output);
      const b = (k: keyof OutputSettings) => (typeof o[k] === "boolean" ? o[k] as boolean : e.output[k] as boolean);
      return {
        title: str(o.title), layout: o.layout === "days" ? "days" : "table", tentative: b("tentative"), numbers: b("numbers"),
        numberPrefix: str(o.numberPrefix),
        firstWeek: o.firstWeek === 0 ? 0 : 1, skills: b("skills"), readings: b("readings"), practice: b("practice"), updated: b("updated"),
        intro: str(o.intro), keepNumbers: b("keepNumbers"),
      } as OutputSettings;
    })(),
  };
}

// Puts the review module (or modules) first, keeping the order otherwise. Returns whether any
// module moved.
export function reviewFirst(modules: Module[]): boolean {
  const sorted = [...modules.filter(m => m.review), ...modules.filter(m => !m.review)];
  if (sorted.every((m, i) => m === modules[i])) return false;
  modules.splice(0, modules.length, ...sorted);
  return true;
}

export function newId(ids: Set<string>): string {
  let id: string;
  do id = Math.random().toString(36).slice(2, 8); while (ids.has(id));
  ids.add(id);
  return id;
}

export function allIds(s: ScheduleState): Set<string> {
  const ids = new Set<string>();
  for (const m of s.modules) {
    ids.add(m.id);
    for (const t of m.topics) { ids.add(t.id); for (const u of t.subtopics) ids.add(u.id); }
  }
  return ids;
}

// The units in teaching order: each topic without sub-topics, or each of its sub-topics. Skipped
// topics and sub-topics are left out.
export interface Placed { unit: Unit; topic: Topic; module: Module; isSub: boolean; firstOfTopic: boolean; lastOfTopic: boolean }

export function units(s: ScheduleState): Placed[] {
  const out: Placed[] = [];
  for (const module of s.modules) {
    for (const topic of module.topics) {
      if (topic.skip) continue;
      if (!topic.subtopics.length) { out.push({ unit: topic, topic, module, isSub: false, firstOfTopic: true, lastOfTopic: true }); continue; }
      const subs = topic.subtopics.filter(u => !u.skip);
      subs.forEach((u, i) => out.push({ unit: u, topic, module, isSub: true, firstOfTopic: i === 0, lastOfTopic: i === subs.length - 1 }));
    }
  }
  return out;
}

// The topics and sub-topics that are skipped (a topic stands for all of its sub-topics).
export function skipped(s: ScheduleState): { item: Unit; topic: Topic; module: Module }[] {
  const out: { item: Unit; topic: Topic; module: Module }[] = [];
  for (const module of s.modules) for (const topic of module.topics) {
    if (topic.skip) out.push({ item: topic, topic, module });
    else for (const u of topic.subtopics) if (u.skip) out.push({ item: u, topic, module });
  }
  return out;
}

// Readings and practice problems: one per line.
export const lines = (text: string): string[] => text.split("\n").map(x => x.trim()).filter(Boolean);

// The source that a reading or practice problem starts with, and the rest of the line: "Lay
// Section 1.2" is Lay and " Section 1.2". The longest matching short name wins, so "Lay notes" isn't
// read as Lay, and a name must end where a word ends, so "Layout" isn't Lay either.
export function splitSource(line: string, sources: Source[]): { source: Source | null; rest: string } {
  const t = line.trim();
  const named = sources.filter(x => x.short.trim()).sort((a, b) => b.short.trim().length - a.short.trim().length);
  for (const source of named) {
    const name = source.short.trim();
    if (t.startsWith(name) && !(t.length > name.length && /[\p{L}\p{N}]/u.test(t[name.length]))) return { source, rest: t.slice(name.length) };
  }
  return { source: null, rest: t };
}

// A topic's hours: its own, or the total of its sub-topics (null if none is estimated).
export function topicHours(t: Topic): number | null {
  if (!t.subtopics.length) return t.hours;
  const known = t.subtopics.map(u => u.hours).filter((h): h is number => h !== null);
  return known.length ? known.reduce((a, b) => a + b, 0) : null;
}

// The numbers of a list of siblings: 1, 2, 3, … in order; or, when numbers are kept, each item's
// own number, with the items that have none (or share one with an earlier item) taking the
// smallest numbers not in use.
function nth(items: { n?: number }[], keep: boolean): number[] {
  if (!keep) return items.map((_, i) => i + 1);
  const used = new Set<number>();
  const own = items.map(x => (x.n && !used.has(x.n) ? (used.add(x.n), x.n) : 0));
  let next = 1;
  return own.map(n => {
    if (n) return n;
    while (used.has(next)) next++;
    used.add(next);
    return next;
  });
}

// The letter before the review module's topic numbers: R1, R2(a).
export const REVIEW_LETTER = "R";

// The numbered topics of the review module, in order (of all review modules, if there are several).
const reviewTopics = (s: ScheduleState) => s.modules.filter(m => m.review).flatMap(m => m.topics.filter(t => !t.activity));

// The number of each item: modules A, B, …; topics B1, B2, …; sub-topics B1(a), B1(b), …, with
// the prefix before the topic numbers (LTB1). The review module has no letter; its topics are R1,
// R2, …, and Module A is the first module after it. (A course with 18 modules would have a Module R
// too, whose topics would share the review topics' numbers.) Class activities (review days) aren't
// numbered, so the topic numbers skip them. Skipped items keep their numbers, so the numbers don't
// change when a class drops a topic. When numbers are kept, items keep them when they move, so F3
// can come before F2.
export function itemNumbers(s: ScheduleState): Map<string, string> {
  const nums = new Map<string, string>();
  const prefix = s.output.numberPrefix.trim();
  const keep = s.output.keepNumbers;
  const numberTopics = (topics: Topic[], letter: string) => {
    const tns = nth(topics, keep);
    topics.forEach((t, ti) => {
      const n = `${prefix}${letter}${tns[ti]}`;
      nums.set(t.id, n);
      const sns = nth(t.subtopics, keep);
      t.subtopics.forEach((u, ui) => nums.set(u.id, `${n}(${subLetter(sns[ui] - 1)})`));
    });
  };
  numberTopics(reviewTopics(s), REVIEW_LETTER);
  const lettered = s.modules.filter(m => !m.review);
  const mns = nth(lettered, keep);
  lettered.forEach((m, mi) => {
    const mn = subLetter(mns[mi] - 1).toUpperCase();
    nums.set(m.id, mn);
    numberTopics(m.topics.filter(t => !t.activity), mn);
  });
  return nums;
}

// A module's name, before its title: "Module B", or "Review" for the review module.
export function moduleName(m: Module, nums: Map<string, string>, numbers = true): string {
  return m.review ? "Review" : numbers && nums.has(m.id) ? `Module ${nums.get(m.id)}` : "Module";
}

// Gives each module, topic, and sub-topic the number it has now to keep (new items get the
// smallest number free among their siblings). Class activities and the review module have none.
export function keepNumbers(s: ScheduleState): void {
  const fix = (items: { n?: number }[]) => nth(items, true).forEach((n, i) => { items[i].n = n; });
  fix(s.modules.filter(m => !m.review));
  fix(reviewTopics(s));
  for (const m of s.modules) {
    if (m.review) delete m.n;
    else fix(m.topics.filter(t => !t.activity));
    for (const t of m.topics) {
      if (t.activity) { delete t.n; for (const u of t.subtopics) delete u.n; } else fix(t.subtopics);
    }
  }
}

// Numbers follow the teaching order again.
export function forgetNumbers(s: ScheduleState): void {
  for (const m of s.modules) {
    delete m.n;
    for (const t of m.topics) { delete t.n; for (const u of t.subtopics) delete u.n; }
  }
}

// a, b, …, z, aa, ab, …
export function subLetter(i: number): string {
  return i < 26 ? String.fromCharCode(97 + i) : subLetter(Math.floor(i / 26) - 1) + subLetter(i % 26);
}

// Names for items, for menus and messages: "Module B: Linear maps", "B1 Matrix of a linear map",
// "B1(b) Composition".
export function itemLabels(s: ScheduleState): Map<string, string> {
  const nums = itemNumbers(s);
  const labels = new Map<string, string>();
  for (const m of s.modules) {
    labels.set(m.id, `${moduleName(m, nums)}${m.title ? `: ${m.title}` : ""}`);
    for (const t of m.topics) {
      labels.set(t.id, `${nums.has(t.id) ? `${nums.get(t.id)} ` : ""}${t.title || "(untitled)"}`);
      for (const u of t.subtopics) labels.set(u.id, `${nums.get(u.id) ?? ""} ${u.title || "(untitled)"}`.trim());
    }
  }
  return labels;
}
