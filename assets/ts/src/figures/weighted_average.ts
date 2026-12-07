// ╭───────────────────────────────────────────────────────────────╮
// │   A weighted average, or an expected value, worked out          │
// ╰───────────────────────────────────────────────────────────────╯
// No drawing (worked.ts): the reader types a list of values and a list of their weights (or their probabilities), and
// the figure works out, exactly, the weighted average (Σ w_i x_i) / (Σ w_i), or the expected value Σ x P(X = x). Each
// value and its weight are in the same column of a small table above the calculation, so the pairs are easy to match.
//
// Params:
//   values:   the values at the start (default [4, 2]).
//   weights:  their weights, or their probabilities (default [3, 1]).
//   mode:     average (default), for a weighted average, or expected, for the expected value of a random variable X
//             that takes each value with the probability under it (the probabilities must add up to 1).
//   max:      the most values (default 8).

import { numberListChars } from "../common/number_input";
import { mathHTML } from "../common/mathjax";
import { Fraction, add, div, equals, fraction, mul } from "../matrix/fraction";
import { exactTex, isShort, parseList, productTex, roundedTex, sumTex, toNumber, valueTex } from "./exact";
import { Widget } from "./widget";
import { Block, blocksHTML, fillTex, headLabel, setHTML, textField, workedBox } from "./worked";

export const total = (xs: Fraction[]) => xs.reduce(add, fraction(0));

/** The block that works out the weighted average of xs with the weights ws, or why it is undefined. */
export function weightedAverageBlock(xs: Fraction[], ws: Fraction[]): { block: Block; problem?: string } {
  const n = xs.length;
  const general = n <= 3
    ? `\\frac{${xs.map((_, i) => `w_{${i + 1}} x_{${i + 1}}`).join(" + ")}}{${xs.map((_, i) => `w_{${i + 1}}`).join(" + ")}}`
    : `\\frac{w_1 x_1 + w_2 x_2 + \\cdots + w_{${n}} x_{${n}}}{w_1 + w_2 + \\cdots + w_{${n}}}`;
  const numbers = `= \\frac{${xs.map((x, i) => productTex([ws[i], x])).join(" + ")}}{${sumTex(ws)}}`;
  const top = total(xs.map((x, i) => mul(ws[i], x))), bottom = total(ws);
  if (bottom.num === 0n) return { block: { left: general, lines: [numbers, "= \\text{undefined}"] }, problem: "The weights add up to 0, so the weighted average is undefined." };
  const value = div(top, bottom);
  const quotient = `\\frac{${exactTex(top)}}{${exactTex(bottom)}}`;
  const last = isShort(value) ? `= ${quotient} = ${exactTex(value)}` : quotient === exactTex(value) ? `= ${quotient} \\approx ${roundedTex(toNumber(value))}` : `= ${quotient} = ${valueTex(value)}`;
  return { block: { left: general, lines: [numbers, last] } };
}

/** The block that works out the expected value of X, which takes each value xs[i] with the probability ps[i]. */
export function expectedValueBlock(xs: Fraction[], ps: Fraction[]): { block: Block; problem?: string } {
  const n = xs.length;
  const general = n <= 3
    ? xs.map((_, i) => `x_{${i + 1}} P(X = x_{${i + 1}})`).join(" + ")
    : `x_1 P(X = x_1) + \\cdots + x_{${n}} P(X = x_{${n}})`;
  // Fractions as a/b, which keep a long sum on one line.
  const numbers = xs.map((x, i) => productTex([x, ps[i]], false)).join(" + ");
  const value = total(xs.map((x, i) => mul(x, ps[i])));
  const block = { left: "\\mathbb{E}[X]", lines: [`= ${general}`, `= ${numbers}`, `= ${valueTex(value)}`] };
  const sum = total(ps);
  if (!equals(sum, fraction(1))) return { block, problem: `The probabilities add up to ${exactTex(sum, false)}, not 1, so they aren't the probabilities of all of the values of a random variable.` };
  return { block };
}

// ⋘──────── The figure ────────⋙

export const weightedAverage: Widget = env => {
  const params = env.params;
  const expected = params.mode === "expected";
  const max = Number(params.max ?? 8);
  const list = (v: unknown, fallback: string) => (Array.isArray(v) ? v.join(", ") : String(v ?? fallback));
  const { box, head, body, note } = workedBox(env);
  box.classList.add("dict-figure__worked--table");
  // An example about these values and weights (fixed: true) shows them but doesn't let the reader change them.
  const readOnly = params.fixed === true;
  const xField = textField("The values", list(params.values, "4, 2"), render, { width: "min(13em, 50vw)", chars: numberListChars, readOnly });
  const wField = textField(expected ? "Their probabilities" : "Their weights", list(params.weights, "3, 1"), render, { width: "min(13em, 50vw)", chars: numberListChars, readOnly });
  const rows = document.createElement("span");
  rows.className = "dict-figure__field-rows";
  rows.append(headLabel("Values:"), xField, headLabel(expected ? "Probabilities:" : "Weights:"), wField);
  head.append(rows);

  function render() {
    fillTex(head, render);
    const px = parseList(xField.value), pw = parseList(wField.value);
    const bad = "bad" in px ? px.bad : "bad" in pw ? pw.bad : null;
    if (bad !== null) { setHTML(body, ""); setHTML(note, `“${bad}” isn't a number.`); return; }
    const xs = (px as { values: Fraction[] }).values, ws = (pw as { values: Fraction[] }).values;
    if (xs.length === 0 || xs.length > max) { setHTML(body, ""); setHTML(note, `Type 1 to ${max} values, separated by commas.`); return; }
    if (ws.length !== xs.length) {
      setHTML(body, "");
      setHTML(note, `Type one ${expected ? "probability" : "weight"} for each value: there ${xs.length === 1 ? "is 1 value" : `are ${xs.length} values`} and ${ws.length} ${expected ? (ws.length === 1 ? "probability" : "probabilities") : (ws.length === 1 ? "weight" : "weights")}.`);
      return;
    }
    if (ws.some(w => w.num < 0n)) { setHTML(body, ""); setHTML(note, `The ${expected ? "probabilities" : "weights"} can't be negative.`); return; }
    const tex = (t: string) => mathHTML(t, render);
    // Each value over its weight, in a column.
    const top = xs.map(x => `<td>${tex(exactTex(x, false))}</td>`).join("");
    const bottom = ws.map(w => `<td>${tex(exactTex(w, false))}</td>`).join("");
    const table = `<div class="dict-figure__table-scroll"><table class="dict-figure__pairs-table"><tbody><tr><th scope="row">${tex(expected ? "x" : "x_i")}</th>${top}</tr><tr><th scope="row">${tex(expected ? "P(X = x)" : "w_i")}</th>${bottom}</tr></tbody></table></div>`;
    const result = expected ? expectedValueBlock(xs, ws) : weightedAverageBlock(xs, ws);
    setHTML(body, table + blocksHTML([result.block], render));
    setHTML(note, result.problem ?? "");
  }
  render();
  return () => {};
};
