import { afterEach, test } from "node:test";
import assert from "node:assert/strict";
import {
  RunRecord, isWorthSaving, recordGate, recoverGateTimes, runDate, stretchPoints, stretchTime, summarize,
} from "../src/relativistic_flight/history";
import { finishRun, historyKey, loadHistory, saveHistory, saveRunInProgress } from "../src/relativistic_flight/history_store";
import { dateRange, dateTicks, runTicks, slowCutoff, timeAxis } from "../src/relativistic_flight/progress_axes";
import type { GhostSample } from "../src/relativistic_flight/runs";

const run = (id: string, at: number, s: (number | null)[], n = 4): RunRecord => ({ id, at, n, s });
/** Finished two-checkpoint runs with these times. */
const runsWithTimes = (times: number[]) => times.map((t, i) => run(`r${i}`, i, [0, t], 2));

// ─── Recording ─────────────────────────────────────────────────────────────────────────────────────

test("recordGate: times in order, rounded to ms", () => {
  const r = run("a", 0, []);
  recordGate(r, 1, 0.12345);
  recordGate(r, 2, 3.5);
  assert.deepEqual(r.s, [0.123, 3.5]);
});

test("recordGate: passing a gate again after a crash replaces its time and drops later ones", () => {
  const r = run("a", 0, [1, 2, 3, 4], 10);
  recordGate(r, 3, 9);
  assert.deepEqual(r.s, [1, 2, 9]);
  recordGate(r, 4, 11);
  assert.deepEqual(r.s, [1, 2, 9, 11]);
});

test("a run is worth saving from the first gate after the start line", () => {
  assert.equal(isWorthSaving(run("a", 0, [])), false);
  assert.equal(isWorthSaving(run("a", 0, [0.1])), false);
  assert.equal(isWorthSaving(run("a", 0, [0.1, 5])), true);
});

// ─── Statistics ────────────────────────────────────────────────────────────────────────────────────

test("stretchTime: from the start, between gates, and uncovered stretches", () => {
  const r = run("a", 0, [1, 3, 7]);
  assert.equal(stretchTime(r, 0, 3), 7);
  assert.equal(stretchTime(r, 1, 2), 2);
  assert.equal(stretchTime(r, 0, 4), null);
  assert.equal(stretchTime(run("b", 0, [null, null, null, 9]), 0, 4), 9);
  assert.equal(stretchTime(run("b", 0, [null, null, null, 9]), 1, 4), null);
});

test("stretchPoints: only runs that covered the stretch, numbered among all runs", () => {
  const points = stretchPoints([run("a", 0, [1, 5]), run("b", 1, [1]), run("c", 2, [1, 9], 7), run("d", 3, [1, 4]), run("e", 4, [1, 6])], 4, 0, 2);
  assert.deepEqual(points.map(p => [p.run.id, p.number, p.time, p.best]), [["a", 1, 5, 5], ["d", 4, 4, 4], ["e", 5, 6, 4]]);
});

test("typical time: the median of the latest 10 runs, from the fifth run on", () => {
  const points = stretchPoints(runsWithTimes([50, 10, 40, 20, 30, 60, 1, 1, 1, 1, 1, 1]), 2, 0, 2);
  assert.deepEqual(points.slice(0, 4).map(p => p.typical), [null, null, null, null]);
  assert.equal(points[4].typical, 30);
  assert.equal(points[5].typical, 35);
  // The first two runs are no longer among the latest 10: 40, 20, 30, 60, 1, 1, 1, 1, 1, 1.
  assert.equal(points[11].typical, 1);
});

test("summarize: the change over 10 runs needs 15 runs", () => {
  const times = Array.from({ length: 15 }, (_, i) => 100 - i);
  assert.equal(summarize([]), null);
  assert.equal(summarize(stretchPoints(runsWithTimes(times.slice(0, 14)), 2, 0, 2))!.change, null);
  const s = summarize(stretchPoints(runsWithTimes(times), 2, 0, 2))!;
  // Medians: of 95, …, 86 now, and of 100, …, 96 ten runs earlier.
  assert.deepEqual(s, { first: 100, best: 86, typical: 90.5, change: -7.5 });
});

// ─── Runs from before the history ──────────────────────────────────────────────────────────────────

test("runDate reads the date in a run's id", () => {
  const at = Date.UTC(2026, 10, 20, 12);
  assert.equal(runDate(`${at.toString(36)}4fz1`, Date.UTC(2026, 11, 28)), at);
  assert.equal(runDate(`${at.toString(36)}4fz1`, at - 1), null);
  assert.equal(runDate(undefined, at), null);
  assert.equal(runDate("imported", at), null);
});

/** A straight course along x with checkpoints at x = 0, 100, 200, …. */
const crossing = (k: number, x0: number, _y0: number, x1: number) =>
  x0 <= 100 * k && x1 > 100 * k ? (100 * k - x0) / (x1 - x0) : null;
const sample = (t: number, x: number, vx: number): GhostSample => ({ t, x, y: 0, h: 0, vx, vy: 0, tau: t });

test("recoverGateTimes: a clean run, including two gates in one segment", () => {
  const samples = [-30, 20, 70, 120, 370, 420].map((x, i, xs) =>
    sample([0, 1, 2, 3, 8, 9][i], x, 50));
  assert.deepEqual(recoverGateTimes(samples, 9, 5, crossing), [0.6, 2.6, 4.6, 6.6, 9]);
});

test("recoverGateTimes: after a crash, or with a gate missing, only the finish time", () => {
  const crash = [sample(0, -30, 50), sample(1, 20, 50), sample(2, 70, 50), sample(3, 120, 50), sample(3.1, 119, 0),
    sample(3.2, 60, 10), sample(3.3, 20, 50), sample(4.3, 70, 50), sample(5.3, 120, 50), sample(7.3, 220, 50)];
  assert.deepEqual(recoverGateTimes(crash, 7.3, 3, crossing), [null, null, 7.3]);
  assert.deepEqual(recoverGateTimes([sample(0, -30, 50), sample(1, 20, 50)], 1, 3, crossing), [null, null, 1]);
  assert.deepEqual(recoverGateTimes([], 8, 3, crossing), [null, null, 8]);
});

// ─── Storage ───────────────────────────────────────────────────────────────────────────────────────

class MemoryStorage {
  data = new Map<string, string>();
  full = false;
  get length() { return this.data.size; }
  key(i: number) { return [...this.data.keys()][i] ?? null; }
  getItem(key: string) { return this.data.get(key) ?? null; }
  setItem(key: string, value: string) {
    if (this.full) throw new Error("QuotaExceededError");
    this.data.set(key, value);
  }
  removeItem(key: string) { this.data.delete(key); }
}

function install(): MemoryStorage {
  const storage = new MemoryStorage();
  Object.defineProperty(globalThis, "localStorage", { value: storage, configurable: true, writable: true });
  return storage;
}

afterEach(() => { delete (globalThis as { localStorage?: unknown }).localStorage; });

const KEY = historyKey("slalom");

test("the history isn't shared as a list of best runs", () => {
  assert.ok(!KEY.startsWith("relativistic-flight-v2-"));
});

test("a history that was never opened differs from an empty one", () => {
  install();
  assert.equal(loadHistory(KEY), null);
  assert.equal(saveHistory(KEY, []), true);
  assert.deepEqual(loadHistory(KEY), []);
});

test("a run in progress when the page closed is in the list on the next visit", () => {
  const storage = install();
  saveHistory(KEY, [run("a", 1, [1, 2])]);
  saveRunInProgress(KEY, run("b", 2, [1, 2]));
  saveRunInProgress(KEY, run("b", 2, [1, 2, 3]));
  const expected = [run("a", 1, [1, 2]), run("b", 2, [1, 2, 3])];
  assert.deepEqual(loadHistory(KEY), expected);
  assert.deepEqual(loadHistory(KEY), expected);
  assert.equal(storage.length, 1);
});

test("runs in two tabs at once are both kept, once each", () => {
  install();
  saveHistory(KEY, []);
  saveRunInProgress(KEY, run("tab1", 1, [1, 2]));
  saveRunInProgress(KEY, run("tab2", 2, [1, 2]));
  finishRun(KEY, run("tab1", 1, [1, 2, 3, 4]));
  const runs = finishRun(KEY, run("tab2", 2, [1, 2, 3]));
  assert.deepEqual(runs, [run("tab1", 1, [1, 2, 3, 4]), run("tab2", 2, [1, 2, 3])]);
});

test("standard and custom settings have separate runs in progress", () => {
  install();
  saveHistory(KEY, []);
  saveRunInProgress(historyKey("slalom-custom-c200-e1"), run("a", 1, [1, 2]));
  assert.deepEqual(loadHistory(KEY), []);
});

test("full storage is reported, and what was saved stays", () => {
  const storage = install();
  saveHistory(KEY, [run("a", 1, [1, 2])]);
  storage.full = true;
  assert.equal(saveRunInProgress(KEY, run("b", 2, [1, 2])), false);
  assert.equal(saveHistory(KEY, []), false);
  assert.deepEqual(loadHistory(KEY), [run("a", 1, [1, 2])]);
});

test("without storage, nothing throws", () => {
  assert.equal(loadHistory(KEY), null);
  assert.equal(saveRunInProgress(KEY, run("b", 2, [1, 2])), false);
  assert.deepEqual(finishRun(KEY, run("b", 2, [1, 2])), []);
});

test("damaged entries are skipped", () => {
  install();
  localStorage.setItem(KEY, JSON.stringify([null, { id: "x" }, { ...run("y", 1, []), s: ["1"] }, run("a", 1, [1, 2])]));
  assert.deepEqual(loadHistory(KEY), [run("a", 1, [1, 2])]);
});

// ─── Axes ──────────────────────────────────────────────────────────────────────────────────────────

test("slowCutoff keeps early slow runs and leaves out a disaster", () => {
  const improving = [100, 92, 85, 80, 76, 73, 71, 70, 69, 68];
  assert.ok(slowCutoff(improving) > 100);
  assert.ok(slowCutoff([...improving, 400]) < 400);
});

test("timeAxis: covers the runs, with a few labeled ticks", () => {
  for (const times of [[65], [65, 65, 65], [0.2, 0.21], [61, 75, 90], [9000, 12000]]) {
    const { lo, hi, ticks } = timeAxis(times, 6);
    assert.ok(lo < Math.min(...times) && hi > Math.max(...times), `${times}`);
    assert.ok(ticks.length >= 1 && ticks.length <= 7, `${times}: ${ticks.length} ticks`);
    assert.ok(ticks.every(t => t.at >= lo - 1e-6 && t.at <= hi + 1e-6));
    assert.equal(new Set(ticks.map(t => t.label)).size, ticks.length);
  }
});

test("runTicks: whole numbers, 1-2-5 steps", () => {
  assert.deepEqual(runTicks(0.5, 3.5, 8), [1, 2, 3]);
  assert.deepEqual(runTicks(0.5, 40.5, 8), [5, 10, 15, 20, 25, 30, 35, 40]);
  assert.deepEqual(runTicks(0.5, 150.5, 8), [20, 40, 60, 80, 100, 120, 140]);
});

test("dateTicks: one sitting, some weeks, and some years", () => {
  const at = new Date(2026, 11, 28, 15, 20).getTime();
  const day = 86400000;
  for (const span of [0, 0.02, 1, 10, 45, 400, 2000]) {
    const [lo, hi] = dateRange(at, at + span * day);
    const ticks = dateTicks(lo, hi, 6);
    assert.ok(ticks.length >= 2 && ticks.length <= 7, `${span} days: ${ticks.length} ticks`);
    assert.ok(ticks.every(t => t.at >= lo && t.at <= hi));
  }
  assert.ok(dateTicks(...dateRange(at, at + 10 * day), 6).some(t => t.label === "Dec 30"));
});
