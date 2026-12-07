// ╭───────────────────────────────────────────────────────────────╮
// │        The convolution of two lists of numbers, worked out      │
// ╰───────────────────────────────────────────────────────────────╯
// No drawing (worked.ts): the reader types two lists a = (a₀, …, a_m) and b = (b₀, …, b_n), and the figure works out
// each entry c_k = Σ_j a_j b_{k−j} of their convolution, from the indices to the numbers. A menu chooses one k, whose
// line is tinted, and a table above the lines shows how it is made: b is flipped and slid along a, so that b_{k−j} is
// under a_j, and each column's product is one term of c_k. Optionally, a line multiplies the polynomials whose
// coefficients are a and b, whose product has the coefficients c.
//
// Params:
//   a, b:         the lists at the start (default [1, 2] and [1, 3]).
//   k:            the entry shown in the table at the start (default 1).
//   polynomials:  true to add the product of the polynomials (default false).
//   max:          the most numbers in each list (default 6).

import { numberListChars } from "../common/number_input";
import { OKABE_ITO } from "../common/scene3d";
import { mathHTML } from "../common/mathjax";
import { Fraction, add, fraction, mul } from "../matrix/fraction";
import { exactTex, parseList, productTex } from "./exact";
import { Widget, texColor } from "./widget";
import { fillTex, rowsHTML, setHTML, texSpan, textField, workedBox } from "./worked";

/** The convolution of two lists, exactly. */
export function convolve(a: Fraction[], b: Fraction[]): Fraction[] {
  const c = Array.from({ length: a.length + b.length - 1 }, () => fraction(0));
  a.forEach((x, i) => b.forEach((y, j) => { c[i + j] = add(c[i + j], mul(x, y)); }));
  return c;
}

/** The indices j of the terms a_j b_{k−j} of c_k: those with both a_j and b_{k−j} in their lists. */
export const termIndices = (k: number, m: number, n: number) =>
  Array.from({ length: m + 1 }, (_, j) => j).filter(j => k - j >= 0 && k - j <= n);

/** The line of TeX that works out c_k: "= a_0 b_1 + a_1 b_0 = 1(3) + 2(1) = 5". */
export function entryLine(a: Fraction[], b: Fraction[], k: number): string {
  const js = termIndices(k, a.length - 1, b.length - 1);
  const symbols = js.map(j => `a_{${j}} b_{${k - j}}`).join(" + ");
  const numbers = js.map(j => productTex([a[j], b[k - j]])).join(" + ");
  const value = exactTex(js.reduce((s, j) => add(s, mul(a[j], b[k - j])), fraction(0)));
  return js.length === 1 && numbers === value ? `= ${symbols} = ${value}` : `= ${symbols} = ${numbers} = ${value}`;
}

/** A polynomial with these coefficients, in TeX: "1 + 2x", or "1 + 5x + 6x^2", without the terms that are 0. */
export function polynomialTex(c: Fraction[], x = "x"): string {
  const terms = c.map((v, i) => {
    if (v.num === 0n) return null;
    const power = i === 0 ? "" : i === 1 ? x : `${x}^{${i}}`;
    const coef = exactTex(v);
    if (i > 0 && (coef === "1" || coef === "-1")) return { value: v, tex: `${coef === "-1" ? "-" : ""}${power}` };
    return { value: v, tex: `${coef.includes("\\frac") && i > 0 ? `${coef}\\,` : coef}${power}` };
  }).filter((t): t is { value: Fraction; tex: string } => t !== null);
  if (terms.length === 0) return "0";
  return terms.map((t, i) => (i === 0 ? t.tex : t.tex.startsWith("-") ? ` - ${t.tex.slice(1)}` : ` + ${t.tex}`)).join("");
}

// ⋘──────── The figure ────────⋙

const K_COLOR = OKABE_ITO.orange;

export const listConvolution: Widget = env => {
  const params = env.params;
  const max = Number(params.max ?? 6);
  const list = (v: unknown, fallback: string) => (Array.isArray(v) ? v.join(", ") : String(v ?? fallback));
  let k = Number(params.k ?? 1);
  const { box, head, body, note } = workedBox(env);
  box.classList.add("dict-figure__worked--table");
  box.style.setProperty("--mark-color", K_COLOR);
  // An example about these lists (fixed: true) shows them but doesn't let the reader change them.
  const readOnly = params.fixed === true;
  const aField = textField("The list a", list(params.a, "1, 2"), render, { width: "8em", color: OKABE_ITO.skyBlue, chars: numberListChars, readOnly });
  const bField = textField("The list b", list(params.b, "1, 3"), render, { width: "8em", color: OKABE_ITO.bluishGreen, chars: numberListChars, readOnly });
  const kMenu = document.createElement("select");
  kMenu.className = "dict-figure__field";
  kMenu.style.setProperty("--number-color", K_COLOR);
  kMenu.setAttribute("aria-label", "The entry k shown in the table");
  kMenu.addEventListener("change", () => { k = Number(kMenu.value); render(); });
  // "a = [1, 2]", with the name in math, kept on one line.
  const group = (labelTex: string, el: HTMLElement) => {
    const span = document.createElement("span");
    span.className = "dict-figure__nowrap";
    span.append(texSpan(labelTex), " ", el);
    return span;
  };
  head.append(group("a =", aField), group("b =", bField), group("k =", kMenu));

  function render() {
    fillTex(head, render);
    const pa = parseList(aField.value), pb = parseList(bField.value);
    const bad = "bad" in pa ? pa.bad : "bad" in pb ? pb.bad : null;
    if (bad !== null || !("values" in pa) || !("values" in pb) || pa.values.length === 0 || pb.values.length === 0 || pa.values.length > max || pb.values.length > max) {
      setHTML(body, "");
      setHTML(note, bad !== null ? `“${bad}” isn't a number.` : `Type lists of 1 to ${max} numbers, separated by commas.`);
      return;
    }
    const a = pa.values, b = pb.values;
    const m = a.length - 1, n = b.length - 1;
    // The menu offers k = 0, …, m + n.
    if (kMenu.options.length !== m + n + 1) {
      kMenu.innerHTML = "";
      for (let i = 0; i <= m + n; i++) kMenu.add(new Option(String(i), String(i)));
    }
    k = Math.min(m + n, Math.max(0, k));
    kMenu.value = String(k);
    const tex = (t: string) => mathHTML(t, render);
    const mark = (t: string) => texColor(K_COLOR, t);
    // The table: a along the top, and b flipped and slid so that b_{k−j} is under a_j.
    const inTerm = (j: number) => k - j >= 0 && k - j <= n;
    const cell = (j: number, t: string) => `<td${inTerm(j) ? ' class="is-marked"' : ""}>${t}</td>`;
    const lowest = Math.min(0, k - n), highest = Math.max(m, k);
    // Columns from the lowest j that b reaches to the highest, so the whole flipped b shows.
    const cols = Array.from({ length: highest - lowest + 1 }, (_, i) => lowest + i);
    const rowA = cols.map(j => (j >= 0 && j <= m ? cell(j, tex(`a_{${j}} = ${exactTex(a[j])}`)) : "<td></td>")).join("");
    const rowB = cols.map(j => (k - j >= 0 && k - j <= n ? cell(j, tex(`b_{${k - j}} = ${exactTex(b[k - j])}`)) : "<td></td>")).join("");
    const rowP = cols.map(j => (j >= 0 && j <= m && inTerm(j) ? cell(j, tex(mark(productTex([a[j], b[k - j]])))) : "<td></td>")).join("");
    const table = `<div class="dict-figure__table-scroll"><table class="dict-figure__slide-table"><tbody><tr>${rowA}</tr><tr>${rowB}</tr><tr class="is-products">${rowP}</tr></tbody></table></div>`;
    const c = convolve(a, b);
    const rows = c.map((_, i) => ({ left: `c_{${i}}`, line: entryLine(a, b, i), mark: i === k }));
    rows.push({ left: "c", line: `= (${c.map(v => exactTex(v)).join(", ")})`, mark: false });
    let html = table + rowsHTML(rows, render);
    if (params.polynomials === true) {
      html += `<p class="dict-figure__result">${tex(`(${polynomialTex(a)})(${polynomialTex(b)}) = ${polynomialTex(c)}`)}</p>`;
    }
    setHTML(body, html);
    setHTML(note, "");
  }
  render();
  return () => {};
};
