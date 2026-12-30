// ╭───────────────────────────────────────────────────────────────╮
// │     Relativistic Flight: saving the history of every run      │
// ╰───────────────────────────────────────────────────────────────╯
// Each map and combination of settings has a list of runs under its own key. The run in progress is
// saved at each gate under a separate, small key, so that passing a gate doesn't rewrite the whole
// list, and merged into the list when the run ends. If the page closes first, the run is merged the
// next time the list is loaded. Everything stays in this browser.

import { loadJSON, removeSaved } from "../common/storage";
import { RunRecord } from "./history";

/** Not the start of the best times' keys, which are all shared as lists of best runs. */
export const HISTORY_PREFIX = "relativistic-flight-history-v1-";
const IN_PROGRESS = "~run~";

export function historyKey(name: string): string {
  return `${HISTORY_PREFIX}${name}`;
}

/** Saves a value, and returns whether it was saved. (The function in common/storage.ts doesn't say.) */
function trySave(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function isRun(r: unknown): r is RunRecord {
  const run = r as Partial<RunRecord> | null;
  return typeof run?.id === "string" && typeof run.at === "number" && typeof run.n === "number"
    && Array.isArray(run.s) && run.s.every(t => t === null || typeof t === "number");
}

function inProgressKeys(key: string): string[] {
  const keys: string[] = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k?.startsWith(`${key}${IN_PROGRESS}`)) keys.push(k);
    }
  } catch { /* Storage is unavailable */ }
  return keys;
}

/** The runs saved under `key`, oldest first, or null if no list was ever saved there. Runs left in
 *  progress are merged into the list. (One may still be under way in another tab, which then saves it
 *  again under the same id.) */
export function loadHistory(key: string): RunRecord[] | null {
  const saved = loadJSON<unknown>(key);
  const byId = new Map((Array.isArray(saved) ? saved : []).filter(isRun).map(r => [r.id, r]));
  const pending = inProgressKeys(key);
  for (const k of pending) {
    const run = loadJSON<unknown>(k);
    if (isRun(run)) byId.set(run.id, run);
  }
  if (!Array.isArray(saved) && byId.size === 0) return null;
  const runs = [...byId.values()].sort((a, b) => a.at - b.at);
  if (pending.length > 0 && trySave(key, runs)) pending.forEach(removeSaved);
  return runs;
}

/** Replaces the list under `key`, and returns whether it was saved. */
export function saveHistory(key: string, runs: RunRecord[]): boolean {
  inProgressKeys(key).forEach(removeSaved);
  return trySave(key, runs);
}

export function saveRunInProgress(key: string, run: RunRecord): boolean {
  return trySave(`${key}${IN_PROGRESS}${run.id}`, run);
}

/** Merges a run that is over into the list, and returns the list. */
export function finishRun(key: string, run: RunRecord): RunRecord[] {
  saveRunInProgress(key, run);
  return loadHistory(key) ?? [];
}
