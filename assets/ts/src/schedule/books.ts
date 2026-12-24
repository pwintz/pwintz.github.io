// ╭───────────────────────────────────────────────────────────────╮
// │   Course schedule: sources shared with the syllabus's books   │
// ╰───────────────────────────────────────────────────────────────╯
// The Syllabus Designer lists the course's books in its "book.list" field, one per line:
// "Required | Title | Author and year | Link | Note". A source with `syllabus` set is one of those
// rows, so the two pages show the same books: the Course Schedule writes its listed sources into the
// field (exportBooks) and reads the field's rows back into its sources (importBooks).
//
// The rows carry no ids, so a row and a source are paired by their title, then by their link, then
// by their author: a title changed on one page pairs with the same book on the other, since the two
// are in sync before each change. A book with neither a link nor an author pairs by its title
// alone, unless it is the one row left and the one listed source left (a title being typed in).

import { Source, newId } from "./model";

export type BookRow = string[];

// The rows of a "book.list" field: its lines' cells, trimmed, without empty lines.
export const parseBookRows = (text: string): BookRow[] =>
  text.split("\n").map(l => l.trim()).filter(Boolean).map(l => l.split("|").map(c => c.trim()));

// A cell can't hold a line break or the "|" that separates cells.
const cell = (x: string) => x.replace(/[\r\n|]+/g, " ").replace(/\s+/g, " ").trim();

// The row of a listed source, without empty cells at its end.
export function bookRow(x: Source): BookRow {
  const r = [x.syllabus ?? "", x.title, x.author, x.url, x.note ?? ""].map(cell);
  while (r.length > 2 && !r[r.length - 1]) r.pop();
  return r;
}

// The field's text: "Optional | Notes | | | Free".
export const bookRowsText = (rows: BookRow[]): string => rows.map(r => r.join(" | ").replace(/ {2,}/g, " ")).join("\n");

const norm = (x: string) => x.trim().toLowerCase().replace(/\s+/g, " ");

// Which source each row is: the same title, then the same link, then (among the listed sources) the
// same author, then the one listed source left over for the one row left over.
export function matchBooks(rows: BookRow[], sources: Source[]): Map<number, Source> {
  const out = new Map<number, Source>();
  const free = new Set(sources);
  const pass = (key: (r: BookRow) => string, of: (x: Source) => string, listedOnly = false) => rows.forEach((r, i) => {
    if (out.has(i) || !key(r)) return;
    const x = [...free].find(y => (!listedOnly || y.syllabus !== undefined) && of(y) === key(r));
    if (x) { out.set(i, x); free.delete(x); }
  });
  pass(r => norm(r[1] ?? ""), x => norm(x.title));
  pass(r => (r[3] ?? "").trim(), x => x.url.trim());
  pass(r => norm(r[2] ?? ""), x => norm(x.author), true);
  const rowsLeft = rows.map((_, i) => i).filter(i => !out.has(i));
  const listedLeft = [...free].filter(x => x.syllabus !== undefined);
  if (rowsLeft.length === 1 && listedLeft.length === 1) out.set(rowsLeft[0], listedLeft[0]);
  return out;
}

// A short name for a book added in the Syllabus Designer: its first author's last name ("Thomas S.
// Shores (2018)" is Shores), unless another source has it already.
export function shortName(author: string, taken: string[]): string {
  const first = author.replace(/\([^)]*\)/g, "").split(/,|;|\s+and\s+|&/)[0].trim();
  const name = first.split(/\s+/).at(-1) ?? "";
  return name && !taken.some(t => norm(t) === norm(name)) ? name : "";
}

// The sources with the field's rows read into them: a row's source takes the row's title, author,
// link, note, and whether it is required; a row without a source becomes a new source; and a listed
// source without a row (deleted in the Syllabus Designer) is no longer listed.
export function importBooks(sources: Source[], text: string): Source[] {
  const rows = parseBookRows(text);
  const match = matchBooks(rows, sources);
  const ids = new Set(sources.map(x => x.id));
  const updated = new Map<Source, Source>();
  const added: Source[] = [];
  rows.forEach((r, i) => {
    const [kind = "", title = "", author = "", url = "", ...note] = r;
    const parts = { title, author, url, syllabus: kind, ...(note.join(" | ") ? { note: note.join(" | ") } : {}) };
    const x = match.get(i);
    if (x) {
      const { note: _, ...rest } = x;
      updated.set(x, { ...rest, ...parts });
    } else {
      const id = newId(ids);
      ids.add(id);
      added.push({ id, short: shortName(author, [...sources, ...added].map(y => y.short)), ...parts });
    }
  });
  return [
    ...sources.map(x => {
      const y = updated.get(x);
      if (y) return y;
      if (x.syllabus === undefined) return x;
      const { syllabus: _, ...rest } = x;
      return rest;
    }),
    ...added,
  ];
}

// The field with the sources' changes written into it: `before` is the sources as they were when the
// field was last in sync with them. A row keeps its place; a source no longer listed (or removed)
// loses its row; a newly listed source gets a row at the end; rows of no source stay as they are.
// The field's text is returned unchanged if no row changed.
export function exportBooks(text: string, before: Source[], sources: Source[]): string {
  const rows = parseBookRows(text);
  const match = matchBooks(rows, before);
  const done = new Set<string>();
  const out: BookRow[] = [];
  rows.forEach((r, i) => {
    const was = match.get(i);
    if (!was) { out.push(r); return; }
    const x = sources.find(y => y.id === was.id);
    if (x && x.syllabus !== undefined && !done.has(x.id)) { out.push(bookRow(x)); done.add(x.id); }
  });
  for (const x of sources) if (x.syllabus !== undefined && !done.has(x.id)) out.push(bookRow(x));
  return JSON.stringify(out) === JSON.stringify(rows) ? text : bookRowsText(out);
}
