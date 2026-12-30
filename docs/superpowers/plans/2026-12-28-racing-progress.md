# Racing Progress History Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Record every run's gate times in the racing game and graph the times over a chosen stretch.

**Architecture:** `history.ts` holds the recording rules, statistics, and ghost recovery, with no page or storage access. `history_store.ts` saves histories: the run in progress goes under its own small key at each gate, and is merged into the map's list when the run ends or the list is next opened, so passing a gate never rewrites the whole list. `progress_panel.ts` draws the panel, using axis math in `progress_axes.ts`. `relativistic_flight.ts` connects them.

**Tech Stack:** TypeScript, canvas 2D, localStorage, node:test through esbuild (`npm test`).

**Spec:** `docs/superpowers/specs/2026-12-28-racing-progress-design.md`

## Global Constraints

- The history prefix is `relativistic-flight-history-v1-`; it must not begin with `relativistic-flight-v2-`.
- No commits: the user commits when they ask. Leave the user's other uncommitted files alone.
- Colors: runs blue, best so far `OKABE_ITO.vermillion`, typical time black. No caption.
- Times are race-clock (rest-frame) seconds, shown with `formatTime`.

## Review Focus

1. Quitting after a crash but before passing a gate again: the earlier gate times stand (Task 1).
2. Two tabs racing at once: neither loses the other's runs (Task 2).
3. Storage full: the game continues and the panel says runs aren't being saved (Task 2).
4. One run, or all runs at the same time or date: the axes still have a range and ticks (Task 3).
5. Best times loaded from a file before the history was ever opened: they aren't added to it (Task 4).

---

### Task 1: Recording rules, statistics, and ghost recovery

**Files:** Create `assets/ts/src/relativistic_flight/history.ts`; test `assets/ts/test/racing_history.test.ts`.

**Produces:**
- `interface RunRecord { id: string; at: number; n: number; s: (number | null)[] }`: `at` in ms, `n` checkpoints to finish, `s[k - 1]` the time at the kth checkpoint.
- `recordGate(run, passed, t): void` sets `s[passed - 1]` (rounded to ms) and drops later entries.
- `isWorthSaving(run): boolean`: at least 2 checkpoints.
- `stretchTime(run, from, to): number | null`, where 0 is the start (time 0).
- `stretchPoints(runs, n, from, to): StretchPoint[]`, `StretchPoint { run; number; time; best; typical: number | null }`.
- `summarize(points): { first; best; typical; change } | null`; `change` is typical now minus typical 10 runs earlier, null below 15 points.
- `runDate(id, now): number | null`.
- `recoverGateTimes(samples, finish, n, crossing): (number | null)[]`, `crossing(k, x0, y0, x1, y1): number | null` giving the fraction of the segment at which checkpoint k is passed.

- [x] Write failing tests: gates 1–4, back to 2, pass 3 later → `s` has 3 increasing entries; a crash with no later gate leaves `s` alone; stretches with nulls and past the last gate are null; typical is null for points 1–4 and the median of the latest 10 after that; `change` null at 14 points and correct at 15; other values of `n` left out but still numbered; ghost times recovered on a straight course; a crash in the ghost gives only the finish time.
- [x] Run `npm test`; expect the new file to fail. Implement. Run again; expect a pass.

A crash is found in a ghost where the displacement between samples disagrees with the recorded velocity (by more than half of the larger, plus 1 unit).

### Task 2: Storage

**Files:** Create `assets/ts/src/relativistic_flight/history_store.ts`; same test file.

**Produces:** `historyKey(name)`, `loadHistory(key): RunRecord[] | null` (merges runs in progress), `saveHistory(key, runs): boolean`, `saveRunInProgress(key, run): boolean`, `finishRun(key, run): RunRecord[]` (the merged list).

- [x] Write failing tests with a fake `localStorage`: a run in progress appears after a reload; merging by id doesn't duplicate; two interleaved runs both survive; `[]` is distinct from never opened; a throwing `setItem` returns false; damaged entries are skipped; a standard list ignores a custom list's runs in progress.
- [x] Implement; `npm test` passes.

### Task 3: Panel

**Files:** Create `progress_axes.ts` and `progress_panel.ts` in `assets/ts/src/relativistic_flight/`; modify `collections/_pages/relativistic_flight.html`; same test file.

**Produces:**
- `timeAxis(times, maxTicks): { lo; hi; ticks }`, `slowCutoff(times): number` (the larger of Q3 + 3 IQR and 1.5 medians), `dateTicks(lo, hi, maxTicks): { at; label }[]`, `runTicks(lo, hi, maxTicks): number[]`, `dateRange(first, last): [number, number]`.
- `setupProgressPanel({ onClear }): { setCourse({ id, labels }), setRuns(runs), setSaveFailed(failed) }`; `labels[0]` is the start and the last label is the finish.

- [x] Write failing tests for the axes, including one value, equal values, and one date. Implement; pass.
- [x] Add the panel's markup, styles, and help text, and the page's description of the history.

### Task 4: Connect the game

**Files:** Modify `assets/ts/src/relativistic_flight.ts`.

- [x] Add `record` and `recordChanged` to `State`; start the record at the first thrust, call `recordGate` in `step` unless `rulesChanged`, save after the frame's steps, and finish the record on finish and restart.
- [x] `openHistory(listKey)` fills a history that was never opened from the best times. Call it when the map or settings change, and in `importLists` before merging.
- [x] Run `npm test`, `npm run typecheck:test`, and `npm run build:ts`.
- [x] In headless Chrome: seed best times and a history, check both axes, a one-gate stretch, clearing, and a real run that is restarted after a few gates; look at screenshots at desktop and phone widths.
