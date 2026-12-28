// The symbols in the keys of figures.
import { test } from "node:test";
import assert from "node:assert/strict";
import { LineStyle, keySymbolHTML } from "../src/figures/widget";

test("each style of line in a key is drawn differently", () => {
  const styles: LineStyle[] = ["solid", "dashed", "dotted", "dash-dotted"];
  const drawn = styles.map(line => keySymbolHTML({ line }));
  for (const html of drawn) assert.match(html, /^<svg class="dict-figure__key-line"/);
  assert.equal(new Set(drawn).size, styles.length);
  assert.doesNotMatch(drawn[0], /dasharray/);
});

test("other symbols in a key stay as they are", () => {
  for (const symbol of ["●", "■", "✗", "<b>∗</b>"]) assert.equal(keySymbolHTML({ symbol }), symbol);
});
