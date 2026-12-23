// ╭───────────────────────────────────────────────────────────────╮
// │      Course schedule: the term's class meetings               │
// ╰───────────────────────────────────────────────────────────────╯
// The term comes from the Syllabus Designer's answers for the same course: the first and last days
// of instruction, the meeting days and times, Important Dates, the midterm dates, and the final
// exam. From these and the schedule's own settings (class length, no-class days, lost class time),
// this file lists the class meetings and the minutes of each that are free for teaching.

import { holidaysBetween } from "../syllabus/holidays";
import { ImportantDate, parseImportantDates } from "../syllabus/important_dates";
import { ScheduleState } from "./model";

export const WEEKDAY_IDS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
export const DEFAULT_MINUTES = 50;

const ISO = /^\d{4}-\d{2}-\d{2}$/;

// A date that exists, in a year from 1000 on. A date box being typed in passes through dates such as
// 0202-08-27 (the year's digits so far), which would make a term of 1800 years; and new Date() reads
// years before 100 as 19xx and February 30 as March 2.
export function parseISO(iso: string): Date | null {
  if (!ISO.test(iso.trim())) return null;
  const [y, m, d] = iso.trim().split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return !Number.isNaN(date.getTime()) && toISO(date) === iso.trim() ? date : null;
}

export function toISO(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function addDays(iso: string, n: number): string {
  const d = parseISO(iso)!;
  return toISO(new Date(d.getFullYear(), d.getMonth(), d.getDate() + n));
}

// Days from a to b (both ISO dates), ignoring daylight saving time.
export function daysBetween(a: string, b: string): number {
  const [x, y] = [parseISO(a)!, parseISO(b)!];
  return Math.round((Date.UTC(y.getFullYear(), y.getMonth(), y.getDate()) - Date.UTC(x.getFullYear(), x.getMonth(), x.getDate())) / 86400000);
}

// The ISO dates of a date or a range ("2026-11-26..2026-11-27").
export function datesOf(spec: string): string[] {
  const [a, b] = spec.trim().split("..");
  if (!parseISO(a ?? "")) return [];
  if (!b || !parseISO(b) || b < a) return [a];
  const out: string[] = [];
  for (let d = a; d <= b; d = addDays(d, 1)) out.push(d);
  return out;
}

// Minutes from meeting times such as "9:20–10:25 am", "11:00 am - 12:15 pm", or "2-3:15pm".
export function minutesFromTimes(text: string): number | null {
  const m = /(\d{1,2})(?::(\d{2}))?\s*(am|pm|a\.m\.|p\.m\.)?\s*[–—-]\s*(\d{1,2})(?::(\d{2}))?\s*(am|pm|a\.m\.|p\.m\.)?/i.exec(text);
  if (!m) return null;
  const half = (s: string | undefined) => (s ? s[0].toLowerCase() : "");
  const toMin = (h: string, min: string | undefined, ap: string) => {
    const hour = ap === "a" ? Number(h) % 12 : ap === "p" ? (Number(h) % 12) + 12 : Number(h);
    return hour * 60 + Number(min ?? 0);
  };
  const endHalf = half(m[6]);
  const end = toMin(m[4], m[5], endHalf);
  let diff: number;
  if (m[3] || !endHalf) {
    diff = end - toMin(m[1], m[2], half(m[3]));
    // "12:30–1:45" with no am or pm: the end is in the afternoon.
    if (!m[3] && !endHalf && diff <= 0) diff += 12 * 60;
  } else {
    // Only the end has am or pm: the start has the same, unless that puts it after the end
    // ("11:00–12:15 pm" starts in the morning).
    diff = end - toMin(m[1], m[2], endHalf);
    if (diff <= 0) diff = end - toMin(m[1], m[2], endHalf === "p" ? "a" : "p");
  }
  return diff > 0 && diff <= 6 * 60 ? diff : null;
}

export interface Term {
  start: string | null;
  end: string | null;
  days: string[];             // Weekday ids
  defaultMinutes: number;     // From the meeting times, or DEFAULT_MINUTES
  midterms: string[];         // ISO dates
  final: string | null;
  finalTime: string;
  finalPlace: string;         // Where the final exam is: its own location, or else the lecture's
  importantDates: ImportantDate[];
  majorDue: { date: string; text: string }[];
}

type Fields = Record<string, string | undefined>;

export function readTerm(field: Fields): Term {
  const raw = (id: string) => (field[id] ?? "").trim();
  const rows = (id: string) => raw(id).split("\n").map(l => l.trim()).filter(Boolean).map(l => l.split("|").map(c => c.trim()));
  return {
    start: parseISO(raw("course.start")) ? raw("course.start") : null,
    end: parseISO(raw("course.end")) ? raw("course.end") : null,
    days: raw("course.days").split(",").map(d => d.trim()).filter(d => WEEKDAY_IDS.includes(d)),
    defaultMinutes: minutesFromTimes(raw("course.meetings")) ?? DEFAULT_MINUTES,
    midterms: raw("exam.dates").split(/[;\n]/).map(d => d.trim()).filter(d => parseISO(d)).sort(),
    final: parseISO(raw("course.finalDate")) ? raw("course.finalDate") : null,
    finalTime: raw("course.finalTime"),
    finalPlace: raw("course.finalLocation") || raw("course.location"),
    importantDates: parseImportantDates(raw("dates.list")).filter(d => datesOf(d.spec).length),
    majorDue: rows("schedule.major").map(r => {
      const [a = "", b = ""] = (r[0] ?? "").split("..");
      return { date: b || a, text: r.slice(1).join(" | ") };
    }).filter(d => parseISO(d.date)),
  };
}

// Days that may have no class: the US holidays in the term and the Important Dates. `suggested` is
// whether a day starts without class (the holidays observed everywhere, and the Important Dates
// marked as holidays), which the instructor can change for the course.
export interface NoClassCandidate { spec: string; text: string; suggested: boolean; source: "holiday" | "dates" }

export function noClassCandidates(term: Term): NoClassCandidate[] {
  const out: NoClassCandidate[] = [];
  if (term.start && term.end) {
    for (const h of holidaysBetween(parseISO(term.start)!, parseISO(term.end)!)) {
      const spec = toISO(h.date);
      out.push({ spec, text: h.note ? `${h.name} (${h.note})` : h.name, suggested: !h.note, source: "holiday" });
    }
  }
  for (const d of term.importantDates) {
    // An entered date or range replaces the holidays it covers (a "Thanksgiving break" range
    // replaces Thanksgiving and the day after).
    const days = datesOf(d.spec);
    for (let i = out.length - 1; i >= 0; i--) if (out[i].source === "holiday" && days.includes(out[i].spec)) out.splice(i, 1);
    out.push({ spec: d.spec, text: d.text, suggested: d.holiday, source: "dates" });
  }
  return out.sort((a, b) => a.spec.localeCompare(b.spec));
}

export const isNoClass = (c: NoClassCandidate, s: ScheduleState) => s.noClass[c.spec] ?? c.suggested;

export interface Meeting {
  date: string;
  weekday: string;
  minutes: number;        // Length of the class
  free: number;           // Minutes free for teaching (0 on an exam day or a lost class)
  exam: string | null;    // "Midterm 1" on a midterm day
  lostNote: string;       // Why class time was lost (empty when no reason was given)
}

export function minutesFor(weekday: string, term: Term, s: ScheduleState): number {
  return s.classMinutes[weekday] ?? term.defaultMinutes;
}

export function midtermName(term: Term, date: string): string {
  return term.midterms.length > 1 ? `Midterm ${term.midterms.indexOf(date) + 1}` : "Midterm";
}

// Problems with the exam dates, in words: a midterm outside the days of instruction, two midterms on
// one day, a final exam before the term starts, before or on a midterm's day, before the last day
// of instruction, or more than three weeks after it (a typo in the year, most likely). `fmt` writes
// a date ("Mon, Nov 16").
export function examDateProblems(term: Term, fmt: (iso: string) => string): string[] {
  const out: string[] = [];
  const { start, end, midterms, final } = term;
  const name = (i: number) => (midterms.length > 1 ? `Midterm ${i + 1}` : "The midterm");
  midterms.forEach((d, i) => {
    if (start && d < start) out.push(`${name(i)} (${fmt(d)}) is before the first day of instruction (${fmt(start)}).`);
    else if (end && d > end) out.push(`${name(i)} (${fmt(d)}) is after the last day of instruction (${fmt(end)}).`);
    if (i > 0 && d === midterms[i - 1]) out.push(`${name(i - 1)} and ${name(i)} are on the same day (${fmt(d)}).`);
  });
  if (final) {
    if (start && final < start) out.push(`The final exam (${fmt(final)}) is before the first day of instruction (${fmt(start)}).`);
    const last = midterms.length - 1;
    if (last >= 0 && final < midterms[last]) out.push(`The final exam (${fmt(final)}) is before ${midterms.length > 1 ? `Midterm ${last + 1}` : "the midterm"} (${fmt(midterms[last])}).`);
    else if (last >= 0 && final === midterms[last]) out.push(`The final exam is on the same day as ${midterms.length > 1 ? `Midterm ${last + 1}` : "the midterm"} (${fmt(final)}).`);
    if (end && final < end && !(start && final < start)) out.push(`The final exam (${fmt(final)}) is before the last day of instruction (${fmt(end)}); the classes after it aren't used.`);
    if (end && final > addDays(end, 21)) out.push(`The final exam (${fmt(final)}) is more than three weeks after the last day of instruction (${fmt(end)}).`);
  }
  return out;
}

// The class meetings of the term, in order.
export function meetings(term: Term, s: ScheduleState): Meeting[] {
  if (!term.start || !term.end || !term.days.length || term.end < term.start) return [];
  const off = new Set(noClassCandidates(term).filter(c => isNoClass(c, s)).flatMap(c => datesOf(c.spec)));
  const out: Meeting[] = [];
  // At most two years, in case of a mistyped year.
  const last = term.end < addDays(term.start, 731) ? term.end : addDays(term.start, 731);
  for (let d = term.start; d <= last; d = addDays(d, 1)) {
    const weekday = WEEKDAY_IDS[parseISO(d)!.getDay()];
    if (!term.days.includes(weekday) || off.has(d)) continue;
    const minutes = minutesFor(weekday, term, s);
    // No teaching after the final exam (a final before the last day is reported by the page).
    if (term.final && d > term.final) break;
    const exam = term.midterms.includes(d) ? midtermName(term, d) : d === term.final ? "Final exam" : null;
    let free = exam ? 0 : minutes;
    const notes: string[] = [];
    for (const l of s.lost.filter(x => x.date === d)) {
      free = Math.max(0, free - (l.minutes ?? minutes));
      if (l.note.trim()) notes.push(l.note.trim());
    }
    // Lost class time without a reason says nothing in the schedule: the topics after it just move.
    out.push({ date: d, weekday, minutes, free, exam, lostNote: notes.join("; ") });
  }
  return out;
}

// Week numbers count from the week (Monday to Sunday) of the first day of instruction.
export function weekOf(date: string, start: string): number {
  const monday = (iso: string) => addDays(iso, -((parseISO(iso)!.getDay() + 6) % 7));
  return Math.floor(daysBetween(monday(start), monday(date)) / 7) + 1;
}
