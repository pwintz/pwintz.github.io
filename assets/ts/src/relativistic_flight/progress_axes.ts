// ╭───────────────────────────────────────────────────────────────╮
// │      Relativistic Flight: the axes of the progress graph      │
// ╰───────────────────────────────────────────────────────────────╯

import { median } from "./history";
import { formatTime } from "./physics";

const MINUTE = 60;
const HOUR = 3600;
const DAY_MS = 86400000;

const TIME_STEPS = [
  0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 15, 30, MINUTE, 2 * MINUTE, 5 * MINUTE, 10 * MINUTE,
  15 * MINUTE, 30 * MINUTE, HOUR, 2 * HOUR, 6 * HOUR, 12 * HOUR, 24 * HOUR, 48 * HOUR, 120 * HOUR, 240 * HOUR,
];

/** Runs slower than this are marked at the top of the graph instead of stretching its axis. */
export function slowCutoff(times: number[]): number {
  const v = [...times].sort((a, b) => a - b);
  const quantile = (p: number) => {
    const x = p * (v.length - 1);
    const i = Math.floor(x);
    return v[i] + (x - i) * ((v[i + 1] ?? v[i]) - v[i]);
  };
  return Math.max(quantile(0.75) + 3 * (quantile(0.75) - quantile(0.25)), 1.5 * median(v));
}

export interface Axis {
  lo: number;
  hi: number;
  ticks: { at: number; label: string }[];
}

/** The vertical axis for a list of times that isn't empty, with room above and below them. */
export function timeAxis(times: number[], maxTicks: number): Axis {
  const cutoff = slowCutoff(times);
  const shown = times.filter(t => t <= cutoff);
  const min = Math.min(...shown);
  const max = Math.max(...shown);
  const pad = Math.max(0.08 * (max - min), 0.01 * max, 0.02);
  const lo = Math.max(0, min - pad);
  const hi = max + pad;
  const step = TIME_STEPS.find(s => (hi - lo) / s <= maxTicks) ?? (hi - lo) / maxTicks;
  const ticks = [];
  for (let i = Math.ceil(lo / step - 1e-9); i * step <= hi + 1e-9; i++) {
    const label = formatTime(i * step);
    ticks.push({ at: i * step, label: step >= 1 ? label.replace(/\.00$/, "") : label });
  }
  return { lo, hi, ticks };
}

/** Whole run numbers to label on an axis from run `lo` to run `hi`. */
export function runTicks(lo: number, hi: number, maxTicks: number): number[] {
  let step = 1;
  // 1, 2, 5, 10, 20, 50, …
  while ((hi - lo) / step > maxTicks) step *= String(step).startsWith("2") ? 2.5 : 2;
  const ticks = [];
  for (let i = Math.ceil(lo / step) * step; i <= hi; i += step) if (i >= 1) ticks.push(i);
  return ticks;
}

/** The range of dates to show for runs from `first` to `last` (in ms): at least half a day, so that one
 *  sitting has dates to label. */
export function dateRange(first: number, last: number): [number, number] {
  const pad = Math.max(0.03 * (last - first), (DAY_MS / 2 - (last - first)) / 2);
  return [first - pad, last + pad];
}

const HOUR_STEPS = [1, 3, 6, 12];
const DAY_STEPS = [1, 2, 7, 14, 30, 91, 182, 365, 730, 1825];

/** Dates (in ms) to label between lo and hi, at whole hours or midnights in the visitor's time zone. */
export function dateTicks(lo: number, hi: number, maxTicks: number): { at: number; label: string }[] {
  const ticks: { at: number; label: string }[] = [];
  const hours = HOUR_STEPS.find(h => (hi - lo) / (h * DAY_MS / 24) <= maxTicks);
  const start = new Date(lo);
  start.setHours(0, 0, 0, 0);
  if (hours) {
    for (const d = start; d.getTime() <= hi; d.setHours(d.getHours() + hours)) {
      if (d.getTime() < lo) continue;
      const label = d.getHours() === 0 ? d.toLocaleDateString("en-US", { month: "short", day: "numeric" })
        : d.toLocaleTimeString("en-US", { hour: "numeric" });
      ticks.push({ at: d.getTime(), label });
    }
    return ticks;
  }
  const days = DAY_STEPS.find(s => (hi - lo) / (s * DAY_MS) <= maxTicks) ?? Math.ceil((hi - lo) / DAY_MS / maxTicks);
  const withYear = hi - lo > 300 * DAY_MS;
  for (const d = start; d.getTime() <= hi; d.setDate(d.getDate() + days)) {
    if (d.getTime() < lo) continue;
    const label = d.toLocaleDateString("en-US", withYear ? { month: "short", year: "numeric" } : { month: "short", day: "numeric" });
    ticks.push({ at: d.getTime(), label });
  }
  return ticks;
}
