// ╭───────────────────────────────────────────────────────────────╮
// │      Course schedule: finding a topic by number or title      │
// ╰───────────────────────────────────────────────────────────────╯
// The searchable menus (a prerequisite to add, a topic to include on an exam or exclude) match what
// is typed against each item's label ("A2(b) Row reduction"): every word typed must appear in the
// label, in any case. Items whose number has the first word come first, so that "a2" finds A2,
// A2(a), and A2(b) before a title that happens to contain "a2"; then items with a word that starts
// with it; then the rest, each group in teaching order.

// An item's note ("on Midterm 1") is shown after its label, but not searched.
export interface Searchable { id: string; label: string; note?: string }

export function searchItems<T extends Searchable>(items: T[], query: string): T[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return items;
  const first = words[0];
  const rank = (label: string) => {
    if (label.split(" ")[0].includes(first)) return 0;
    return label.split(/[^\p{L}\p{N}]+/u).some(w => w.startsWith(first)) ? 1 : 2;
  };
  return items
    .map((x, i) => ({ x, i, label: x.label.toLowerCase() }))
    .filter(o => words.every(w => o.label.includes(w)))
    .map(o => ({ ...o, rank: rank(o.label) }))
    .sort((a, b) => a.rank - b.rank || a.i - b.i)
    .map(o => o.x);
}
