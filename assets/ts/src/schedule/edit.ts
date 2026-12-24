// ╭───────────────────────────────────────────────────────────────╮
// │      Course schedule: changes to the content                  │
// ╰───────────────────────────────────────────────────────────────╯
// The editor's commands that change more than one field at once: duplicating a topic, merging
// sub-topics back into their topic, moving an item one place up or down, replacing text in every
// reading, renaming a source, and moving an exam's choices with its date. Each changes the
// schedule in place.

import { Module, ScheduleState, Source, Topic, Unit, allIds, lines, newId, practiceOf, splitSource, topicHours } from "./model";

// Where an item is: its module, and for a topic or sub-topic, its topic.
export interface Found { module: Module; topic?: Topic; sub?: Unit }

export function findItem(s: ScheduleState, id: string): Found | null {
  for (const module of s.modules) {
    if (module.id === id) return { module };
    for (const topic of module.topics) {
      if (topic.id === id) return { module, topic };
      const sub = topic.subtopics.find(u => u.id === id);
      if (sub) return { module, topic, sub };
    }
  }
  return null;
}

// Every topic and sub-topic.
function* everyUnit(s: ScheduleState): Generator<Unit> {
  for (const m of s.modules) for (const t of m.topics) { yield t; yield* t.subtopics; }
}

const copyTitle = (title: string) => (title.trim() ? `${title} (copy)` : title);

// Puts a copy of a topic (with its sub-topics) or of a sub-topic right after it, and returns the
// copy's id. The copy has the same prerequisites, except that a sub-topic that needs another
// sub-topic of the same topic needs that one's copy. The copy has no number of its own to keep.
export function duplicateItem(s: ScheduleState, id: string): string | null {
  const f = findItem(s, id);
  if (!f?.topic) return null;
  const ids = allIds(s);
  const copy = <T extends Unit>(u: T): T => {
    const c = { ...u, id: newId(ids), prereqs: [...u.prereqs], skills: [...u.skills], practice: u.practice.map(p => ({ ...p })) };
    delete c.n;
    return c;
  };
  if (f.sub) {
    const c = copy(f.sub);
    c.title = copyTitle(c.title);
    f.topic.subtopics.splice(f.topic.subtopics.indexOf(f.sub) + 1, 0, c);
    return c.id;
  }
  const t = f.topic;
  const ids2 = new Map<string, string>();
  const subtopics = t.subtopics.map(u => { const c = copy(u); ids2.set(u.id, c.id); return c; });
  for (const c of subtopics) c.prereqs = c.prereqs.map(p => ids2.get(p) ?? p);
  const c: Topic = { ...copy(t), subtopics };
  c.title = copyTitle(c.title);
  f.module.topics.splice(f.module.topics.indexOf(t) + 1, 0, c);
  return c.id;
}

// Makes a topic's sub-topics part of the topic again: their hours add up, and their readings,
// practice problems, skills, and prerequisites join the topic's. Whatever referred to a sub-topic
// (another item's prerequisite, a progress mark, an exam's choice) then refers to the topic.
export function mergeSubtopics(s: ScheduleState, topic: Topic): void {
  const subs = topic.subtopics;
  if (!subs.length) return;
  const own = new Set([topic.id, ...subs.map(u => u.id)]);
  const join = (texts: string[]) => [...new Set(texts.flatMap(lines))].join("\n");
  // A progress mark in a sub-topic becomes the share of the whole topic taught by then, to the
  // nearest quarter (the shares the editor offers).
  const taught = subs.filter(u => !u.skip);
  const hoursOf = (list: Unit[]) => list.reduce((a, u) => a + (u.hours ?? 0), 0);
  const total = hoursOf(taught);
  for (const cp of s.checkpoints) {
    if (!own.has(cp.unit)) continue;
    const i = taught.findIndex(u => u.id === cp.unit);
    if (i >= 0 && total > 0) {
      const share = (hoursOf(taught.slice(0, i)) + cp.fraction * (taught[i].hours ?? 0)) / total;
      cp.fraction = Math.min(1, Math.max(0.25, Math.round(share * 4) / 4));
    }
    cp.unit = topic.id;
  }
  topic.hours = topicHours(topic);
  topic.reading = join([topic.reading, ...subs.map(u => u.reading)]);
  const practice = [...topic.practice, ...subs.flatMap(u => u.practice)];
  topic.practice = practice.filter((p, i) => practice.findIndex(q => JSON.stringify(q) === JSON.stringify(p)) === i);
  topic.skills = [...new Set([...topic.skills, ...subs.flatMap(u => u.skills)])];
  topic.prereqs = [...new Set([...topic.prereqs, ...subs.flatMap(u => u.prereqs)])].filter(p => !own.has(p));
  if (subs.every(u => u.skip)) topic.skip = true;
  topic.subtopics = [];
  for (const u of everyUnit(s)) {
    if (u.prereqs.some(p => own.has(p))) u.prereqs = [...new Set(u.prereqs.map(p => (own.has(p) ? topic.id : p)))].filter(p => p !== u.id);
  }
  // An exam's choice for a sub-topic: the topic is added if any sub-topic was, and otherwise
  // taken off.
  for (const o of Object.values(s.examOverrides)) {
    const choices = subs.filter(u => u.id in o).map(u => o[u.id]);
    for (const u of subs) delete o[u.id];
    if (choices.length && !(topic.id in o)) o[topic.id] = choices.some(Boolean);
  }
  // An exam that starts at a sub-topic starts at the topic.
  for (const [date, id] of Object.entries(s.examFirst)) if (own.has(id)) s.examFirst[date] = topic.id;
}

// Moves a module, topic, or sub-topic one place up (-1) or down (1), and says whether it moved. A
// topic at the end of its module moves into the next module (to the end of the module before it,
// or to the start of the module after it), where it takes the next number free. A sub-topic
// stays in its topic.
// Whether moveItem would move the item: false for the first module or the first topic of the first
// module (up), or the last (down), and for a topic's first or last sub-topic.
export function canMoveItem(s: ScheduleState, id: string, dir: -1 | 1): boolean {
  const f = findItem(s, id);
  if (!f) return false;
  const fits = (list: unknown[], item: unknown) => { const j = list.indexOf(item) + dir; return j >= 0 && j < list.length; };
  if (!f.topic) return fits(s.modules, f.module);
  if (f.sub) return fits(f.topic.subtopics, f.sub);
  return fits(f.module.topics, f.topic) || !!s.modules[s.modules.indexOf(f.module) + dir];
}

export function moveItem(s: ScheduleState, id: string, dir: -1 | 1): boolean {
  const f = findItem(s, id);
  if (!f) return false;
  const swap = <T>(list: T[], i: number) => {
    const j = i + dir;
    if (j < 0 || j >= list.length) return false;
    [list[i], list[j]] = [list[j], list[i]];
    return true;
  };
  if (!f.topic) return swap(s.modules, s.modules.indexOf(f.module));
  if (f.sub) return swap(f.topic.subtopics, f.topic.subtopics.indexOf(f.sub));
  const topics = f.module.topics, i = topics.indexOf(f.topic);
  if (swap(topics, i)) return true;
  const next = s.modules[s.modules.indexOf(f.module) + dir];
  if (!next) return false;
  topics.splice(i, 1);
  delete f.topic.n;
  if (dir < 0) next.topics.push(f.topic); else next.topics.unshift(f.topic);
  return true;
}

// Where a dragged topic or sub-topic goes: a place among a module's topics, or among a topic's
// sub-topics, counted without the item itself.
export type DropTarget = { module: string; index: number } | { topic: string; index: number };

// Whether a topic or sub-topic can go to the target: a topic with sub-topics, or one that isn't a
// topic (a review or a quiz), can't become a sub-topic, and a topic can't go into its own
// sub-topics.
export function canDropItem(s: ScheduleState, id: string, target: DropTarget): boolean {
  const f = findItem(s, id);
  if (!f?.topic) return false;
  if ("module" in target) return s.modules.some(m => m.id === target.module);
  const into = findItem(s, target.topic);
  if (!into?.topic || into.sub || !into.topic.subtopics.length) return false;
  if (f.sub) return true;
  return f.topic !== into.topic && !f.topic.subtopics.length && !f.topic.activity;
}

// Moves a topic or sub-topic to the target, and says whether it moved. A sub-topic dragged among
// the topics becomes a topic, and a topic dragged among a topic's sub-topics becomes one of them.
// An item that changes its topic or module takes the next number free. A topic doesn't need its
// own sub-topics: a prerequisite between a topic and its new sub-topic is dropped.
export function dropItem(s: ScheduleState, id: string, target: DropTarget): boolean {
  if (!canDropItem(s, id, target)) return false;
  const f = findItem(s, id)!;
  const unit: Unit = f.sub ?? f.topic!;
  const from = f.sub ? f.topic!.subtopics : f.module.topics as Unit[];
  const i = from.indexOf(unit);
  if ("module" in target) {
    const m = s.modules.find(x => x.id === target.module)!;
    const index = Math.max(0, Math.min(target.index, m.topics.length - (f.sub ? 0 : m === f.module ? 1 : 0)));
    if (!f.sub && m === f.module && index === i) return false;
    from.splice(i, 1);
    const topic: Topic = f.sub ? { ...unit, activity: false, subtopics: [] } : f.topic!;
    if (f.sub || m !== f.module) delete topic.n;
    m.topics.splice(index, 0, topic);
    return true;
  }
  const into = findItem(s, target.topic)!.topic!;
  const index = Math.max(0, Math.min(target.index, into.subtopics.length - (f.sub && f.topic === into ? 1 : 0)));
  if (f.sub && f.topic === into && index === i) return false;
  from.splice(i, 1);
  const { activity: _a, subtopics: _s, ...rest } = unit as Topic;
  const sub: Unit = { ...rest };
  if (!(f.sub && f.topic === into)) delete sub.n;
  sub.prereqs = sub.prereqs.filter(p => p !== into.id);
  into.prereqs = into.prereqs.filter(p => p !== sub.id);
  into.subtopics.splice(index, 0, sub);
  return true;
}

// Replaces text in every reading and practice problem (its skills and hint too), and returns how
// many lines changed.
export function replaceInReadings(s: ScheduleState, find: string, replacement: string): number {
  if (!find) return 0;
  let changed = 0;
  const fix = (text: string) => text.split("\n").map(l => {
    if (!l.includes(find)) return l;
    changed++;
    return l.split(find).join(replacement);
  }).join("\n");
  for (const u of everyUnit(s)) {
    u.reading = fix(u.reading);
    u.practice = u.practice.map(p => practiceOf(fix(p.text), fix(p.skills ?? ""), fix(p.hint ?? "")));
  }
  return changed;
}

// Whether a line starts with a name as a whole word ("Lay Section 1.2" starts with "Lay"; "Layout"
// doesn't).
const startsWithName = (line: string, name: string) => line.startsWith(name) && !(line.length > name.length && /[\p{L}\p{N}]/u.test(line[name.length]));

// After a source's short name changes from `from` to `to`, the readings and practice problems that
// start with the old name start with the new one, so that they still link to the source. A line
// that starts with another source's longer name ("Lay notes" when "Lay" is renamed) is left as it
// is. Returns how many lines changed.
export function renameSource(s: ScheduleState, from: string, to: string): number {
  const a = from.trim(), b = to.trim();
  if (!a || !b || a === b) return 0;
  const longer = s.sources.map(x => x.short.trim()).filter(x => x.length > a.length && startsWithName(x, a));
  let changed = 0;
  const fix = (text: string) => text.split("\n").map(l => {
    const lead = l.length - l.trimStart().length, rest = l.slice(lead);
    if (!startsWithName(rest, a) || longer.some(x => startsWithName(rest, x))) return l;
    changed++;
    return l.slice(0, lead) + b + rest.slice(a.length);
  }).join("\n");
  for (const u of everyUnit(s)) {
    u.reading = fix(u.reading);
    u.practice = u.practice.map(p => ({ ...p, text: fix(p.text) }));
  }
  return changed;
}

// How many readings and practice problems name a source (start with its short name), for the
// warning before it is removed.
export function sourceUses(s: ScheduleState, source: Source): { readings: number; practice: number } {
  const of = (line: string) => splitSource(line, s.sources).source === source;
  let readings = 0, practice = 0;
  for (const u of everyUnit(s)) {
    readings += lines(u.reading).filter(of).length;
    practice += u.practice.filter(p => of(p.text)).length;
  }
  return { readings, practice };
}

// An exam's choices (the topics added or taken off, its own cutoff, and its first topic) are saved by its date, so
// they follow the exam to a new date, unless another exam already has choices there.
export function moveExamDate(s: ScheduleState, from: string, to: string): void {
  if (!from || !to || from === to) return;
  if (s.examOverrides[from] && !s.examOverrides[to]) { s.examOverrides[to] = s.examOverrides[from]; delete s.examOverrides[from]; }
  if (from in s.examCutoffOverride && !(to in s.examCutoffOverride)) { s.examCutoffOverride[to] = s.examCutoffOverride[from]; delete s.examCutoffOverride[from]; }
  if (from in s.examFirst && !(to in s.examFirst)) { s.examFirst[to] = s.examFirst[from]; delete s.examFirst[from]; }
}
