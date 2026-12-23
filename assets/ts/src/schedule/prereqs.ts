// ╭───────────────────────────────────────────────────────────────╮
// │      Course schedule: prerequisites and teaching order        │
// ╰───────────────────────────────────────────────────────────────╯
// A topic or sub-topic can list prerequisites: other topics or sub-topics that must be finished
// before it starts. A prerequisite that is a topic with sub-topics means all of them.
//
// fixOrder reorders the content so that every prerequisite comes first, where reordering can do
// it without moving items between modules or topics: modules among modules, topics within their
// module, and sub-topics within their topic. At each level it is a topological sort that takes the
// earliest item in the current order whenever there is a choice, so the order changes only where a
// prerequisite forces it.

import { Module, ScheduleState, Topic, Unit, units } from "./model";

export interface Edge { from: string; to: string }

// Each item's first and last unit (by index in teaching order).
function spans(s: ScheduleState): Map<string, [number, number]> {
  const span = new Map<string, [number, number]>();
  units(s).forEach((p, i) => {
    for (const id of [p.unit.id, p.topic.id, p.module.id]) {
      const old = span.get(id);
      span.set(id, old ? [old[0], i] : [i, i]);
    }
  });
  return span;
}

export function edges(s: ScheduleState): Edge[] {
  const out: Edge[] = [];
  for (const m of s.modules) for (const t of m.topics) for (const item of [t as Unit, ...t.subtopics]) {
    for (const p of item.prereqs) out.push({ from: p, to: item.id });
  }
  return out;
}

export interface Problem { edge: Edge; kind: "order" | "missing" | "skipped" | "self" }

// Prerequisites that come too late, that were deleted or skipped, or that are part of the item
// itself.
export function problems(s: ScheduleState): Problem[] {
  const span = spans(s);
  const parent = new Map<string, string>();
  const exists = new Set<string>();
  for (const m of s.modules) for (const t of m.topics) {
    exists.add(t.id);
    for (const u of t.subtopics) { parent.set(u.id, t.id); exists.add(u.id); }
  }
  const out: Problem[] = [];
  for (const e of edges(s)) {
    const a = span.get(e.from), b = span.get(e.to);
    if (!a) out.push({ edge: e, kind: exists.has(e.from) ? "skipped" : "missing" });
    else if (e.from === e.to || parent.get(e.from) === e.to || parent.get(e.to) === e.from) out.push({ edge: e, kind: "self" });
    else if (b && a[1] >= b[0]) out.push({ edge: e, kind: "order" });
  }
  return out;
}

// Stable topological sort: `before[i]` lists the indices that must come before i.
export function stableTopoSort(n: number, before: Set<number>[]): { order: number[]; cyclic: number[] } {
  const indegree = before.map(b => b.size);
  const users: number[][] = Array.from({ length: n }, () => []);
  before.forEach((b, i) => b.forEach(j => users[j].push(i)));
  const done = new Array(n).fill(false);
  const order: number[] = [];
  for (;;) {
    const next = indegree.findIndex((d, i) => d === 0 && !done[i]);
    if (next < 0) break;
    done[next] = true;
    order.push(next);
    for (const u of users[next]) indegree[u]--;
  }
  const cyclic = [...Array(n).keys()].filter(i => !done[i]);
  return { order: [...order, ...cyclic], cyclic };
}

export interface FixResult { modules: Module[]; moved: number; cycles: string[][] }

// The content reordered so that prerequisites come first (see above). The state isn't changed.
export function fixOrder(s: ScheduleState): FixResult {
  const ownerModule = new Map<string, string>(), ownerTopic = new Map<string, string>();
  for (const m of s.modules) for (const t of m.topics) {
    ownerModule.set(t.id, m.id); ownerTopic.set(t.id, t.id);
    for (const u of t.subtopics) { ownerModule.set(u.id, m.id); ownerTopic.set(u.id, t.id); }
  }
  const es = edges(s).filter(e => ownerModule.has(e.from) && ownerModule.has(e.to));
  const cycles: string[][] = [];
  let moved = 0;

  // Sorts a list by the edges between its members, where `key` maps an item id to a member id.
  function sortLevel<T extends { id: string }>(list: T[], key: (id: string) => string | undefined): T[] {
    const pos = new Map(list.map((x, i) => [x.id, i]));
    const before = list.map(() => new Set<number>());
    for (const e of es) {
      const a = key(e.from), b = key(e.to);
      if (a === undefined || b === undefined || a === b) continue;
      const i = pos.get(a), j = pos.get(b);
      if (i !== undefined && j !== undefined) before[j].add(i);
    }
    const { order, cyclic } = stableTopoSort(list.length, before);
    if (cyclic.length) cycles.push(cyclic.map(i => list[i].id));
    order.forEach((o, i) => { if (o !== i) moved++; });
    return order.map(i => list[i]);
  }

  const modules = sortLevel(s.modules, id => ownerModule.get(id)).map(m => ({
    ...m,
    topics: sortLevel(m.topics, id => (ownerModule.get(id) === m.id ? ownerTopic.get(id) : undefined)).map((t: Topic) => ({
      ...t,
      subtopics: sortLevel(t.subtopics, id => (ownerTopic.get(id) === t.id && id !== t.id ? id : undefined)),
    })),
  }));
  return { modules, moved, cycles };
}
