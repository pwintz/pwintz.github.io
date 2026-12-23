// ╭───────────────────────────────────────────────────────────────╮
// │      Course schedule: fitting the content into class time     │
// ╰───────────────────────────────────────────────────────────────╯
// The units (topics without sub-topics, and sub-topics) fill the free minutes of the class meetings
// in teaching order. A unit that doesn't fit in what is left of a meeting continues in the next.
//
// Checkpoints record where the class really was at the end of a meeting ("we finished half of B1(b)
// by October 14"). The content before a checkpoint is spread over the meetings up to it, in
// proportion to the estimates, so a slow start doesn't leave the plan pretending otherwise. The
// content after the last checkpoint is packed as planned from the next meeting.
//
// Rounding applies only to planned content: a topic's first unit starts at the next half or whole
// meeting, and the skipped minutes stay unused (slack).

import { Checkpoint, Placed, Rounding } from "./model";
import { Meeting } from "./term";

const EPS = 1e-6;

export interface Segment {
  meeting: number;   // Index into the meetings
  unit: number;      // Index into the units
  start: number;     // Minutes from the start of the meeting's free time
  end: number;
  begins: boolean;   // The unit starts in this segment
  ends: boolean;     // The unit finishes in this segment
}

export interface Packing {
  segments: Segment[];
  firstMeeting: (number | null)[];   // For each unit, its first meeting (null if not scheduled)
  lastMeeting: (number | null)[];    // For each unit, the meeting where it finishes (null if it doesn't)
  overflowMinutes: number;           // Content that didn't fit before the last day
  slackMinutes: number;              // Planned free minutes left unused (after the last checkpoint)
  checkpointMeeting: number;         // The last meeting fixed by a checkpoint (-1 if none)
  warnings: string[];
}

export interface PackOptions { rounding: Rounding; checkpoints: Checkpoint[] }

const minutesOf = (p: Placed) => Math.max(0, (p.unit.hours ?? 0) * 60);

export function pack(units: Placed[], meetings: Meeting[], opts: PackOptions): Packing {
  const out: Packing = {
    segments: [], firstMeeting: units.map(() => null), lastMeeting: units.map(() => null),
    overflowMinutes: 0, slackMinutes: 0, checkpointMeeting: -1, warnings: [],
  };
  const index = new Map(units.map((p, i) => [p.unit.id, i]));

  // Valid checkpoints, as content positions (unit index + fraction) and meeting indices, in order.
  const fixed: { pos: number; meeting: number }[] = [];
  for (const c of [...opts.checkpoints].sort((a, b) => a.date.localeCompare(b.date))) {
    const u = index.get(c.unit);
    // The last meeting on or before the checkpoint's date.
    let m = -1;
    for (let i = 0; i < meetings.length && meetings[i].date <= c.date; i++) m = i;
    if (u === undefined || m < 0) { out.warnings.push(`A progress mark on ${c.date} was skipped: ${u === undefined ? "its topic was deleted" : "no class meets by that date"}.`); continue; }
    const pos = u + c.fraction;
    const prev = fixed[fixed.length - 1];
    if (prev && (pos < prev.pos - EPS || m < prev.meeting)) { out.warnings.push(`A progress mark on ${c.date} was skipped: it is behind an earlier mark.`); continue; }
    if (prev && m === prev.meeting) fixed[fixed.length - 1] = { pos, meeting: m };
    else fixed.push({ pos, meeting: m });
  }

  // Walks the content from position `from` to `to`, placing it into the meetings from `cursor`.
  let cursor = { m: 0, t: 0 };
  const free = (m: number) => meetings[m]?.free ?? 0;
  const advancePastFull = () => { while (cursor.m < meetings.length && cursor.t >= free(cursor.m) - EPS) cursor = { m: cursor.m + 1, t: 0 }; };

  function place(from: number, to: number, scale: number, lastMeeting: number | null, rounding: Rounding): void {
    for (let u = Math.floor(from); u < units.length && u < to - EPS; u++) {
      const a = Math.max(from, u), b = Math.min(to, u + 1);
      if (b - a < EPS && !(a === u && minutesOf(units[u]) === 0)) continue;
      const begins = Math.abs(a - u) < EPS, ends = Math.abs(b - (u + 1)) < EPS;
      if (begins && units[u].firstOfTopic && rounding !== "none" && cursor.t > EPS && cursor.m < meetings.length) {
        const half = free(cursor.m) / 2;
        const target = rounding === "half" && cursor.t <= half + EPS ? half : free(cursor.m);
        out.slackMinutes += target - cursor.t;
        cursor.t = target;
      }
      let left = minutesOf(units[u]) * (b - a) * scale;
      let first = true;
      do {
        if (lastMeeting === null) advancePastFull();
        else if (cursor.t >= free(cursor.m) - EPS && cursor.m < lastMeeting) cursor = { m: cursor.m + 1, t: 0 };
        if (cursor.m >= meetings.length) { out.overflowMinutes += left; break; }
        const room = lastMeeting !== null && cursor.m === lastMeeting ? Infinity : free(cursor.m) - cursor.t;
        const take = Math.min(left, room);
        // A full meeting (or one with no free time, such as an exam day): move on.
        if (take < EPS && left > EPS) { cursor.t = Math.max(cursor.t, free(cursor.m)); if (lastMeeting === null) continue; if (cursor.m < lastMeeting) continue; }
        left -= take;
        const done = left < EPS;
        out.segments.push({ meeting: cursor.m, unit: u, start: cursor.t, end: cursor.t + take, begins: begins && first, ends: ends && done });
        if (begins && first) out.firstMeeting[u] = cursor.m;
        if (ends && done) out.lastMeeting[u] = cursor.m;
        cursor.t += take;
        first = false;
      } while (left > EPS);
    }
  }

  let pos = 0;
  for (const f of fixed) {
    let room = 0;
    for (let m = cursor.m; m <= f.meeting; m++) room += free(m) - (m === cursor.m ? cursor.t : 0);
    let content = 0;
    for (let u = Math.floor(pos); u < units.length && u < f.pos; u++) content += minutesOf(units[u]) * (Math.min(f.pos, u + 1) - Math.max(pos, u));
    place(pos, f.pos, content > EPS ? Math.max(room, 0) / content : 0, f.meeting, "none");
    pos = f.pos;
    cursor = { m: f.meeting + 1, t: 0 };
    out.checkpointMeeting = f.meeting;
  }
  place(pos, units.length, 1, null, opts.rounding);
  for (let m = cursor.m; m < meetings.length; m++) out.slackMinutes += free(m) - (m === cursor.m ? cursor.t : 0);
  return out;
}

// The units taught in each meeting, with the share of the meeting's free time.
export function meetingContents(p: Packing, meetingCount: number): Segment[][] {
  const by: Segment[][] = Array.from({ length: meetingCount }, () => []);
  for (const s of p.segments) by[s.meeting]?.push(s);
  return by;
}
