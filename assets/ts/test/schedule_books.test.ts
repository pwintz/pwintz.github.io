import { test } from "node:test";
import assert from "node:assert/strict";
import { Source, fullName, validSchedule } from "../src/schedule/model";
import { bookRow, exportBooks, importBooks, matchBooks, parseBookRows, shortName } from "../src/schedule/books";
import { EXAMPLE_TERM_FIELDS, exampleSchedule } from "../src/schedule/examples";

const src = (id: string, short: string, title: string, more: Partial<Source> = {}): Source => ({ id, short, title, author: "", url: "", ...more });

test("older sources split their title and author", () => {
  const v = validSchedule({ sources: [
    { id: "a", short: "Lay", full: "Linear Algebra, 6th edition, by David C. Lay", url: "" },
    { id: "b", short: "3B1B", full: "Essence of Linear Algebra (videos)", url: "" },
    { id: "c", short: "F", title: "Numerical", author: "Ford", url: "", syllabus: "Optional", note: "More advanced." },
  ] });
  assert.deepEqual(v.sources.map(x => [x.title, x.author]), [["Linear Algebra, 6th edition", "David C. Lay"], ["Essence of Linear Algebra (videos)", ""], ["Numerical", "Ford"]]);
  assert.equal(v.sources[2].syllabus, "Optional");
  assert.equal(v.sources[2].note, "More advanced.");
  assert.equal(v.sources[0].syllabus, undefined, "older sources aren't listed");
  assert.equal(fullName(v.sources[0]), "Linear Algebra, 6th edition, by David C. Lay");
  assert.equal(fullName(src("x", "X", "", { author: "Ford" })), "Ford");
});

test("a listed source's row has no empty cells at its end, and no separators in its cells", () => {
  assert.deepEqual(bookRow(src("a", "A", "Title | Two", { syllabus: "Required" })), ["Required", "Title Two"]);
  assert.deepEqual(bookRow(src("a", "A", "T", { syllabus: "Optional", note: "N" })), ["Optional", "T", "", "", "N"]);
});

test("rows pair with sources by title, then link, then author, then the one left over", () => {
  const rows = parseBookRows("Required | linear  algebra\nOptional | Renamed | | https://x.edu\nRequired | New title | Ford\nRequired | Being typ");
  const a = src("a", "Lay", "Linear Algebra", { syllabus: "Required" });
  const b = src("b", "X", "Old", { url: "https://x.edu", syllabus: "Optional" });
  const c = src("c", "C", "Old title", { author: "Ford", syllabus: "Required" });
  const d = src("d", "D", "Not listed", { author: "Ford" });
  const e = src("e", "E", "Being ty", { syllabus: "Required" });
  const m = matchBooks(rows, [d, e, c, b, a]);
  assert.deepEqual([0, 1, 2, 3].map(i => m.get(i)?.id), ["a", "b", "c", "e"]);
  // Two rows and two listed sources left over: no guessing.
  const two = matchBooks(parseBookRows("Required | P\nRequired | Q"), [src("x", "X", "R", { syllabus: "Required" }), src("y", "Y", "S", { syllabus: "Required" })]);
  assert.equal(two.size, 0);
});

test("short names come from the first author's last name", () => {
  assert.equal(shortName("Thomas S. Shores (2018)", []), "Shores");
  assert.equal(shortName("Lay, Lay, and McDonald", []), "Lay");
  assert.equal(shortName("Gilbert Strang and Kaare Borre", []), "Strang");
  assert.equal(shortName("David Lay", ["lay"]), "", "not a name another source has");
  assert.equal(shortName("", []), "");
});

test("importing the book list updates, adds, and unlists sources", () => {
  const sources = [
    src("a", "Lay", "Linear Algebra", { syllabus: "Required", note: "Old note" }),
    src("b", "Gone", "Deleted in the syllabus", { syllabus: "Optional", color: "#c71f23" }),
    src("g", "Gone too", "Also deleted", { syllabus: "Optional" }),
    src("c", "Notes", "Lecture notes"),
  ];
  const out = importBooks(sources, "Optional | Linear Algebra | David Lay | https://lay.edu\nRequired | Applied Linear Algebra | Thomas S. Shores (2018) | | Main text");
  assert.deepEqual(out[0], { id: "a", short: "Lay", title: "Linear Algebra", author: "David Lay", url: "https://lay.edu", syllabus: "Optional" });
  assert.deepEqual(out[1], { id: "b", short: "Gone", title: "Deleted in the syllabus", author: "", url: "", color: "#c71f23" });
  assert.deepEqual(out[2], { id: "g", short: "Gone too", title: "Also deleted", author: "", url: "" });
  assert.deepEqual(out[3], sources[3]);
  assert.equal(out.length, 5);
  assert.deepEqual({ ...out[4], id: "" }, { id: "", short: "Shores", title: "Applied Linear Algebra", author: "Thomas S. Shores (2018)", url: "", syllabus: "Required", note: "Main text" });
  assert.ok(!["a", "b", "c", "g"].includes(out[4].id));
  // Reading the same list again changes nothing.
  assert.deepEqual(importBooks(out, "Optional | Linear Algebra | David Lay | https://lay.edu\nRequired | Applied Linear Algebra | Thomas S. Shores (2018) | | Main text"), out);
});

test("exporting writes the sources' changes into the book list, keeping its order and other rows", () => {
  const text = "Required | Linear Algebra | Lay\nOptional | A book of no source\nRequired | Ford";
  const before = [src("a", "Lay", "Linear Algebra", { author: "Lay", syllabus: "Required" }), src("f", "Ford", "Ford", { syllabus: "Required" }), src("n", "N", "Notes")];
  // No change: the same text.
  assert.equal(exportBooks(text, before, before), text);
  // A new title, a source no longer listed, and a newly listed source.
  const now = [src("a", "Lay", "Linear Algebra, 6th edition", { author: "Lay", syllabus: "Optional" }), src("f", "Ford", "Ford"), src("n", "N", "Notes", { syllabus: "Optional", note: "Free" })];
  assert.equal(exportBooks(text, before, now), "Optional | Linear Algebra, 6th edition | Lay\nOptional | A book of no source\nOptional | Notes | | | Free");
  // A removed source loses its row.
  assert.equal(exportBooks(text, before, [before[1], before[2]]), "Optional | A book of no source\nRequired | Ford");
});

test("the example course's syllabus lists its listed sources", () => {
  const s = exampleSchedule();
  assert.deepEqual(importBooks(s.sources, EXAMPLE_TERM_FIELDS["book.list"]), s.sources);
  assert.equal(exportBooks(EXAMPLE_TERM_FIELDS["book.list"], s.sources, s.sources), EXAMPLE_TERM_FIELDS["book.list"]);
});
