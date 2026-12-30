// ╭───────────────────────────────────────────────────────────────╮
// │        Relativistic Flight: the history of every run          │
// ╰───────────────────────────────────────────────────────────────╯
// The gate times of every run, finished or not, and how they change from run to run, for the
// "Progress" panel of ../relativistic_flight.ts. No storage or page access, so it can be tested.

import type { GhostSample } from "./runs";

/** The number of latest runs whose median is the typical time. */
export const TYPICAL_RUNS = 10;
/** The typical time is shown from this many runs on. */
export const TYPICAL_MIN_RUNS = 5;

export interface RunRecord {
  id: string;
  /** When the run started, in ms since 1970. */
  at: number;
  /** The number of checkpoints passed when the race is over. Runs of a course that has since changed
   *  have a different number, and can't be compared with new ones. */
  n: number;
  /** The race clock at each checkpoint: s[k − 1] is for the kth one passed, counting the start line as
   *  the first. Null where the time isn't known (see recoverGateTimes). */
  s: (number | null)[];
}

const toMs = (t: number) => Math.round(t * 1000) / 1000;

/** Records the time t at the checkpoint that makes `passed` in all. When a crash sent the ship back and
 *  it passes a checkpoint again, the new time replaces the old one and all later ones. */
export function recordGate(run: RunRecord, passed: number, t: number): void {
  run.s.length = Math.min(run.s.length, passed - 1);
  while (run.s.length < passed - 1) run.s.push(null);
  run.s.push(toMs(t));
}

/** Whether a run got past the start line to another checkpoint, so that it has a time to compare. */
export function isWorthSaving(run: RunRecord): boolean {
  return run.s.length >= 2;
}

export function isFinished(run: RunRecord): boolean {
  return run.s.length >= run.n;
}

/** The time from checkpoint `from` to checkpoint `to`, or null if the run doesn't have both. Checkpoint
 *  0 is the start of the race clock. */
export function stretchTime(run: RunRecord, from: number, to: number): number | null {
  const a = from === 0 ? 0 : run.s[from - 1] ?? null;
  const b = run.s[to - 1] ?? null;
  return a === null || b === null ? null : b - a;
}

/** The median of a list that isn't empty. */
export function median(values: number[]): number {
  const v = [...values].sort((a, b) => a - b);
  const mid = v.length >> 1;
  return v.length % 2 === 1 ? v[mid] : (v[mid - 1] + v[mid]) / 2;
}

/** A run that covered a stretch. */
export interface StretchPoint {
  run: RunRecord;
  /** The run's place among all recorded runs, from 1, whether or not they covered the stretch. */
  number: number;
  time: number;
  /** The best time over the stretch up to this run. */
  best: number;
  /** The median of the latest TYPICAL_RUNS times over the stretch, or null for the first few runs. */
  typical: number | null;
}

/** The runs (oldest first) that covered a stretch of the course with n checkpoints. */
export function stretchPoints(runs: RunRecord[], n: number, from: number, to: number): StretchPoint[] {
  const points: StretchPoint[] = [];
  const times: number[] = [];
  let best = Infinity;
  runs.forEach((run, i) => {
    const time = run.n === n ? stretchTime(run, from, to) : null;
    if (time === null) return;
    times.push(time);
    best = Math.min(best, time);
    const typical = times.length >= TYPICAL_MIN_RUNS ? median(times.slice(-TYPICAL_RUNS)) : null;
    points.push({ run, number: i + 1, time, best, typical });
  });
  return points;
}

export interface Summary {
  first: number;
  best: number;
  typical: number | null;
  /** The typical time now minus the typical time TYPICAL_RUNS runs earlier (negative when faster), or
   *  null until both are known. */
  change: number | null;
}

export function summarize(points: StretchPoint[]): Summary | null {
  if (points.length === 0) return null;
  const last = points[points.length - 1];
  const earlier = points[points.length - 1 - TYPICAL_RUNS]?.typical ?? null;
  return {
    first: points[0].time, best: last.best, typical: last.typical,
    change: last.typical === null || earlier === null ? null : last.typical - earlier,
  };
}

// ─── Runs from before the history was kept ─────────────────────────────────────────────────────────

/** When a best run was saved, from its id, which begins with the time in ms in base 36 (see newRunId
 *  in ../relativistic_flight.ts). Null if the id isn't one of those. */
export function runDate(id: string | undefined, now: number): number | null {
  if (!id || !/^[0-9a-z]{9,}$/.test(id)) return null;
  const at = parseInt(id.slice(0, 8), 36);
  return at >= Date.UTC(2024, 0, 1) && at <= now ? at : null;
}

/** Whether the ship was moved between two samples by something other than its velocity: it was
 *  returning after a crash. */
function movedByCrash(a: GhostSample, b: GhostSample): boolean {
  const dt = b.t - a.t;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const ex = ((a.vx + b.vx) / 2) * dt;
  const ey = ((a.vy + b.vy) / 2) * dt;
  return Math.hypot(dx - ex, dy - ey) > 0.5 * Math.max(Math.hypot(dx, dy), Math.hypot(ex, ey)) + 1;
}

/** The time at each of a finished run's n checkpoints, found by following its ghost recording.
 *  `crossing` gives the fraction of a segment at which it passes the checkpoint numbered k (from 0), or
 *  null if it doesn't. If the ship crashed, so that it may have passed checkpoints twice, or if some
 *  can't be found, only the finish time is known. */
export function recoverGateTimes(
  samples: GhostSample[], finish: number, n: number,
  crossing: (k: number, x0: number, y0: number, x1: number, y1: number) => number | null,
): (number | null)[] {
  const unknown = [...new Array<null>(n - 1).fill(null), toMs(finish)];
  const times: number[] = [];
  for (let i = 1; i < samples.length; i++) {
    const a = samples[i - 1];
    const b = samples[i];
    if (movedByCrash(a, b)) return unknown;
    // One segment can pass several checkpoints, in order.
    let after = 0;
    while (times.length < n - 1) {
      const f = crossing(times.length, a.x, a.y, b.x, b.y);
      if (f === null || f < after) break;
      times.push(toMs(a.t + f * (b.t - a.t)));
      after = f;
    }
  }
  return times.length === n - 1 ? [...times, toMs(finish)] : unknown;
}
