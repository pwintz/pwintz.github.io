// ╭───────────────────────────────────────────────────────────────╮
// │      Course schedule: what each exam covers                   │
// ╰───────────────────────────────────────────────────────────────╯
// Each exam covers the units finished on or before its cutoff, a set number of days before the
// exam, that no earlier exam covers. The final exam covers everything (cumulative) or only what the
// midterms don't. With "include partly taught" on, a unit counts once it has started. An exam that
// isn't cumulative may start at a topic of the instructor's choosing: it then covers the units from
// that one on, finished by the cutoff, even those on an earlier exam, and the units before it that
// no earlier exam covers (`skipped`) fall to the next exam. Exceptions put a unit on an exam or
// take it off (`excluded`); a unit taken off falls to the next exam. The exam's page lists the
// units excluded and skipped. Units that aren't topics (a review, a quiz) are never on an exam. A
// topic's own skills are on the first exam by which all of the topic is covered.

import { Placed, ScheduleState } from "./model";
import { Packing } from "./pack";
import { Meeting, Term, addDays, midtermName } from "./term";

export interface ExamCoverage {
  name: string;
  date: string;
  cutoff: string;
  units: number[];        // Unit indices on this exam, in teaching order
  byRule: number[];       // Unit indices the rule puts on this exam, before the exceptions
  excluded: number[];     // Unit indices the rule puts on this exam but the instructor took off
  skipped: number[];      // Unit indices before the exam's own first topic that no earlier exam covers
  first: number | null;   // The unit index of the exam's own first topic, if it has one
  autoFirst: number | null;  // The first unit the rule would put on the exam without its own first topic
  topicSkills: string[];  // Topics whose own skills are on this exam
  final: boolean;
}

export function cutoffDays(s: ScheduleState, date: string): number {
  return s.examCutoffOverride[date] ?? s.examCutoffDays;
}

// The unit index at which an exam starts, given the id of the topic or sub-topic chosen as its first:
// the first unit of that topic, or, if it is skipped, the next topic taught; -1 if there is none.
export function firstIndex(s: ScheduleState, list: Placed[], id: string | undefined): number {
  if (!id) return -1;
  const order: string[] = [];
  for (const m of s.modules) for (const t of m.topics) order.push(t.id, ...t.subtopics.map(u => u.id));
  const at = order.indexOf(id);
  if (at < 0) return -1;
  const pos = new Map(order.map((x, i) => [x, i]));
  return list.findIndex(pl => !pl.topic.activity && (pos.get(pl.unit.id) ?? -1) >= at);
}

export function examCoverage(s: ScheduleState, term: Term, list: Placed[], p: Packing, meetings: Meeting[]): ExamCoverage[] {
  const exams = term.midterms.map(d => ({ name: midtermName(term, d), date: d, final: false }));
  if (term.final) exams.push({ name: "Final exam", date: term.final, final: true });
  const covered = new Set<number>();
  const topicDone = new Set<string>();
  return exams.map(e => {
    const cutoff = addDays(e.date, -cutoffDays(s, e.date));
    const over = s.examOverrides[e.date] ?? {};
    const cumulative = e.final && s.finalCumulative;
    const start = cumulative ? -1 : firstIndex(s, list, s.examFirst[e.date]);
    const units: number[] = [], byRule: number[] = [], excluded: number[] = [], skipped: number[] = [];
    let autoFirst: number | null = null;
    list.forEach((pl, i) => {
      if (pl.topic.activity) return;
      const m = s.includePartial ? p.firstMeeting[i] : p.lastMeeting[i];
      const ready = m !== null && meetings[m].date <= cutoff;
      const fresh = ready && !covered.has(i);
      if (autoFirst === null && (cumulative ? ready : fresh)) autoFirst = i;
      const rule = ready && (cumulative || (start >= 0 ? i >= start : !covered.has(i)));
      if (rule) byRule.push(i);
      const forced = over[pl.unit.id];
      if (forced ?? rule) units.push(i);
      else if (rule) excluded.push(i);
      else if (fresh && start >= 0 && i < start) skipped.push(i);
    });
    for (const i of units) covered.add(i);
    // Topics now covered in full.
    const topicSkills: string[] = [];
    const byTopic = new Map<string, number[]>();
    list.forEach((pl, i) => { if (!pl.topic.activity) byTopic.set(pl.topic.id, [...(byTopic.get(pl.topic.id) ?? []), i]); });
    for (const [topic, idx] of byTopic) {
      const all = idx.every(i => covered.has(i));
      if (all && (!topicDone.has(topic) || (e.final && s.finalCumulative))) topicSkills.push(topic);
      if (all) topicDone.add(topic);
    }
    return { name: e.name, date: e.date, cutoff, units, byRule, excluded, skipped, first: start >= 0 ? start : null, autoFirst, topicSkills, final: e.final };
  });
}
