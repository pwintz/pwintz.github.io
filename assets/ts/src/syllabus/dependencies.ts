// ╭───────────────────────────────────────────────────────────────╮
// │   Syllabus designer: which questions depend on which answers  │
// ╰───────────────────────────────────────────────────────────────╯
// A question depends on another when its `relevant` test, an option's or a role's `relevant`
// test, or one of its context notes reads that question's answer (or one of its fields). The
// dependencies are found by running those functions on recorded answers: each read is recorded,
// and each newly read answer is set to each of its values and the function is run again, so that
// reads behind `&&` and `?:` are found too. Nothing has to be declared by hand, so the list can't
// fall out of step with the tests themselves.

import { CONTEXT_NOTES, CUSTOM, QUESTIONS, QUESTION_BY_ID } from "./questions";

type Answers = { choice: Record<string, string>; multi: Record<string, string[]>; field: Record<string, string> };
type Test = (s: Answers) => unknown;

/** How a question depends on another: it (or some of its options) is shown only for some answers, or its notes mention the answer. */
export type DependencyKind = "shown" | "notes" | "filled";

export interface Dependent { id: string; kinds: DependencyKind[] }

// The question that owns each field: its own fields, its options' fields, and its "Write my own" text.
const FIELD_OWNER = new Map<string, string>();
for (const q of QUESTIONS) {
  for (const f of q.fields ?? []) FIELD_OWNER.set(f.id, q.id);
  for (const o of q.options ?? []) for (const f of o.fields ?? []) if (!FIELD_OWNER.has(f.id)) FIELD_OWNER.set(f.id, q.id);
  if (q.custom) FIELD_OWNER.set(`${q.id}.custom`, q.id);
}

// The question whose answer a recorded read is, such as "choice:teamTasks.graders" → teamTasks.
function ownerOf(read: string): string | undefined {
  const [kind, id] = [read.slice(0, read.indexOf(":")), read.slice(read.indexOf(":") + 1)];
  if (kind === "field") return FIELD_OWNER.get(id);
  if (QUESTION_BY_ID.has(id)) return id;
  const prefix = id.slice(0, id.indexOf("."));
  return QUESTION_BY_ID.get(prefix)?.kind === "perRole" ? prefix : undefined;
}

// The values to try for an answer that a test reads.
function valuesOf(read: string): (string | string[])[] {
  const [kind, id] = [read.slice(0, read.indexOf(":")), read.slice(read.indexOf(":") + 1)];
  if (kind === "field") return ["1", "0", "section"];
  const q = QUESTION_BY_ID.get(id) ?? QUESTION_BY_ID.get(id.slice(0, id.indexOf(".")));
  const ids = [...(q?.options ?? []).map(o => o.id), CUSTOM];
  return kind === "multi" ? ids.map(o => [o]) : ids;
}

function withValue(s: Answers, read: string, value: string | string[]): Answers {
  const [kind, id] = [read.slice(0, read.indexOf(":")), read.slice(read.indexOf(":") + 1)] as [keyof Answers, string];
  return { ...s, [kind]: { ...s[kind], [id]: value } };
}

// The answers that a test reads, run on the given answers.
function readsOf(test: Test, s: Answers): Set<string> {
  const reads = new Set<string>();
  const watch = <T>(kind: keyof Answers, values: Record<string, T>) => new Proxy(values, {
    get: (target, key) => {
      if (typeof key === "string") reads.add(`${kind}:${key}`);
      return target[key as string];
    },
  });
  try {
    test({ choice: watch("choice", s.choice), multi: watch("multi", s.multi), field: watch("field", s.field) });
  } catch {
    // A test that fails on made-up answers still read what it read before failing.
  }
  return reads;
}

/** The questions whose answers `test` can read, for some answers. */
export function questionsRead(test: Test): Set<string> {
  const found = new Set<string>();
  const queue: Answers[] = [{ choice: {}, multi: {}, field: {} }];
  for (let runs = 0; queue.length && runs < 5000; runs++) {
    const s = queue.shift()!;
    for (const read of readsOf(test, s)) {
      if (found.has(read)) continue;
      found.add(read);
      for (const value of valuesOf(read)) queue.push(withValue(s, read, value));
    }
  }
  return new Set([...found].map(ownerOf).filter((id): id is string => !!id));
}

// Answers that fill in another question's field, which the designer computes outside the tests:
// "of the exams" in the pass requirement counts the midterms and the final exam.
const FILLED: [string[], string][] = [[["examSchedule", "exam.dates", "course.finalDate"], "gate.n"]];

/** The dependents of each question, in page order, with how each one depends on it. */
export function questionDependents(): Map<string, Dependent[]> {
  const edges: [string, string, DependencyKind][] = [];
  const add = (test: Test | undefined, to: string, kind: DependencyKind) => {
    if (test) for (const from of questionsRead(test)) edges.push([from, to, kind]);
  };
  for (const q of QUESTIONS) {
    add(q.relevant, q.id, "shown");
    for (const o of q.options ?? []) add(o.relevant, q.id, "shown");
    for (const r of q.roles ?? []) add(r.relevant, q.id, "shown");
    for (const from of [q.rolesFrom, q.optionsFrom]) if (from) edges.push([from, q.id, "shown"]);
  }
  for (const [key, note] of Object.entries(CONTEXT_NOTES)) add(note, key.split(".")[0], "notes");
  for (const [from, field] of FILLED) {
    const to = FIELD_OWNER.get(field);
    for (const f of from) {
      const owner = QUESTION_BY_ID.has(f) ? f : FIELD_OWNER.get(f);
      if (owner && to) edges.push([owner, to, "filled"]);
    }
  }

  const order = new Map(QUESTIONS.map((q, i) => [q.id, i]));
  const out = new Map<string, Dependent[]>();
  for (const [from, to, kind] of edges) {
    if (from === to || !order.has(to)) continue;
    const list = out.get(from) ?? [];
    const entry = list.find(d => d.id === to);
    if (!entry) list.push({ id: to, kinds: [kind] });
    else if (!entry.kinds.includes(kind)) entry.kinds.push(kind);
    out.set(from, list);
  }
  for (const list of out.values()) list.sort((a, b) => order.get(a.id)! - order.get(b.id)!);
  return out;
}
