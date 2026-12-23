// ╭───────────────────────────────────────────────────────────────╮
// │      Course schedule: from saved data to a computed schedule  │
// ╰───────────────────────────────────────────────────────────────╯
// The steps shared by the Course Schedule page and the Syllabus Designer (which shows a weekly
// summary of the schedule in the syllabus): read the term from the syllabus answers, list the
// class meetings, fit the content into them, and find what each exam covers.

import { formatDateValue } from "../syllabus/dates";
import { ExamCoverage, examCoverage } from "./exams";
import { Placed, ScheduleState, itemNumbers, units } from "./model";
import { Packing, pack } from "./pack";
import { Meeting, Term, meetings as termMeetings, parseISO, readTerm, weekOf } from "./term";

export interface Computed { term: Term; meetings: Meeting[]; list: Placed[]; packing: Packing; exams: ExamCoverage[] }

export function compute(s: ScheduleState, field: Record<string, string>): Computed {
  const term = readTerm(field);
  const meetings = termMeetings(term, s);
  const list = units(s);
  const packing = pack(list, meetings, { rounding: s.rounding, checkpoints: s.checkpoints });
  return { term, meetings, list, packing, exams: examCoverage(s, term, list, packing, meetings) };
}

// One row per week for the syllabus: [week, topics that start that week, exams and deadlines].
export function weeklySummary(s: ScheduleState, c: Computed): string[][] {
  if (!c.term.start || !c.meetings.length) return [];
  const nums = itemNumbers(s);
  const weeks = new Map<number, { topics: string[]; due: string[] }>();
  const week = (d: string) => {
    const w = weekOf(d, c.term.start!) + s.output.firstWeek - 1;
    if (!weeks.has(w)) weeks.set(w, { topics: [], due: [] });
    return weeks.get(w)!;
  };
  const seen = new Set<string>();
  for (const sg of c.packing.segments) {
    const pl = c.list[sg.unit];
    // Topics, not sub-topics, so the syllabus stays short.
    if (seen.has(pl.topic.id) || !sg.begins) continue;
    seen.add(pl.topic.id);
    week(c.meetings[sg.meeting].date).topics.push(`${nums.has(pl.topic.id) ? `${nums.get(pl.topic.id)} ` : ""}${pl.topic.title || "(untitled)"}`);
  }
  const day = (d: string) => formatDateValue(parseISO(d)!, false, "medium");
  for (const e of c.exams) week(e.date).due.push(`${e.name} (${day(e.date)})`);
  for (const d of c.term.majorDue) week(d.date).due.push(`${d.text} (${day(d.date)})`);
  return [...weeks.entries()].sort((a, b) => a[0] - b[0]).map(([w, x]) => [String(w), x.topics.join("; "), x.due.join("; ")]);
}
