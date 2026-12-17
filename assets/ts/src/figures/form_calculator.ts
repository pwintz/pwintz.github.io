// ╭───────────────────────────────────────────────────────────────╮
// │   Differential forms on ℝ³ at a point, worked out from what    │
// │   the reader types                                              │
// ╰───────────────────────────────────────────────────────────────╯
// No drawing (worked.ts). The reader types numbers in boxes, and the figure works out:
//
//   - mode "two-form": a 2-form ω = c dx₁ ∧ dx₂ on ℝ² (or a dx₁ ∧ dx₂ + b dx₁ ∧ dx₃ + c dx₂ ∧ dx₃ on ℝ³), its value at
//     one point, and then, under "Evaluate", two vectors u and v; it works out ω(u, v) from the coefficients and the
//     2 × 2 determinants of the entries of u and v, and ω(v, u), which is −ω(u, v), since ω is alternating.
//   - mode "wedge": two 1-forms α = a₁ dx₁ + a₂ dx₂ and β = b₁ dx₁ + b₂ dx₂ on ℝ² (or with dx₃ too, on ℝ³) and two
//     vectors u and v;
//     it simplifies α ∧ β into a 2-form step by step (distribute, drop dx_i ∧ dx_i = 0, reorder, collect), and then
//     evaluates it: α(u), α(v), β(u), β(v), and (α ∧ β)(u, v) = α(u) β(v) − α(v) β(u).
//
// An empty box, or one that isn't a number, is "?" in the calculation, and so is every number that depends on it.
//
// Params:
//   mode:   "two-form" (default) or "wedge".
//   coefficients:  for "two-form", [c] on ℝ² or [a, b, c] on ℝ³ (default [3]).
//   alpha, beta:   the coefficients of α and β for "wedge", 2 of them (on ℝ²) or 3 (on ℝ³) (default [1, 2] and [3, 1]).
//   u, v:          the vectors, typed as column vectors, with as many entries as α has coefficients in "wedge"
//                  in "wedge", and 2 or 3 entries for 1 or 3 coefficients in "two-form" (default [2, 1] and [1, 3] on
//                  ℝ², [1, 0, 2] and [0, 1, 1] on ℝ³).

import { OKABE_ITO } from "../common/scene3d";
import { Widget, texColor } from "./widget";
import { Block, blocksHTML, fillTex, setHTML, textField, texSpan, workedBox } from "./worked";

// The 1-forms α and β (mode "wedge") are blue and orange, the first two colors; the vectors u and v are pink and green.
const ALPHA_COLOR = OKABE_ITO.blue, BETA_COLOR = OKABE_ITO.vermillion, U_COLOR = OKABE_ITO.reddishPurple, V_COLOR = OKABE_ITO.bluishGreen;

/** A number that may be missing (null: shown as "?"). */
export type Num = number | null;

/** The number typed in a box, or null if the box is empty or isn't a number. */
export function parseNum(text: string): Num {
  const t = text.trim().replace(/−/g, "-");
  if (!/^[-+]?(\d+\.?\d*|\.\d+)$/.test(t)) return null;
  return Number(t);
}

/** A number in TeX: "?" if missing, at most 3 decimals, with no zeros at the end. */
export function numTex(x: Num): string {
  if (x === null) return "?";
  const r = Math.round(x * 1000) / 1000;
  return String(Object.is(r, -0) ? 0 : r);
}

/** A number as a factor: in parentheses when it is negative or missing. */
const factor = (x: Num) => (x === null || x < 0 ? `(${numTex(x)})` : numTex(x));

/** A number as the second factor of a product: in parentheses, so that 3(1) does not read as 31. */
const paren = (x: Num) => `(${numTex(x)})`;

const mul = (a: Num, b: Num): Num => (a === null || b === null ? null : a * b);
const sub = (a: Num, b: Num): Num => (a === null || b === null ? null : a - b);
const sum = (xs: Num[]): Num => (xs.some(x => x === null) ? null : (xs as number[]).reduce((s, x) => s + x, 0));

/** The pairs (i, j), i < j, of the basis 2-forms dx_i ∧ dx_j of ℝ³ (0-based). */
export const PAIRS: [number, number][] = [[0, 1], [0, 2], [1, 2]];

/** The pairs (i, j), i < j, of the basis 2-forms dx_i ∧ dx_j of ℝⁿ (0-based): [[0, 1]] for ℝ², PAIRS for ℝ³. */
export const pairsOf = (n: number): [number, number][] => PAIRS.filter(([, j]) => j < n);

/** u_i v_j − u_j v_i: the signed area of the parallelogram of u and v, projected onto the x_i x_j-plane. */
export const minor2 = (u: Num[], v: Num[], i: number, j: number): Num => sub(mul(u[i], v[j]), mul(u[j], v[i]));

/** ω(u, v) for ω = Σ c_ij dx_i ∧ dx_j, on ℝ² or ℝ³ (from the number of entries of u). */
export const twoFormValue = (c: Num[], u: Num[], v: Num[]): Num => sum(pairsOf(u.length).map(([i, j], k) => mul(c[k], minor2(u, v, i, j))));

/** α(u) = Σ a_i u_i. */
export const oneFormValue = (a: Num[], u: Num[]): Num => sum(a.map((ai, i) => mul(ai, u[i])));

/** The coefficients a_i b_j − a_j b_i of α ∧ β on dx_i ∧ dx_j: on dx₁ ∧ dx₂ in ℝ², and on dx₁ ∧ dx₂, dx₁ ∧ dx₃, dx₂ ∧ dx₃ in ℝ³. */
export const wedgeCoefficients = (a: Num[], b: Num[]): Num[] => pairsOf(a.length).map(([i, j]) => minor2(a, b, i, j));

const dx = (i: number, j: number) => `\\dx_{${i + 1}} \\wedge \\dx_{${j + 1}}`;
const uTex = (i: number) => texColor(U_COLOR, `u_{${i + 1}}`), vTex = (i: number) => texColor(V_COLOR, `v_{${i + 1}}`);
const U = texColor(U_COLOR, "\\vect{u}"), V = texColor(V_COLOR, "\\vect{v}");
const ALPHA = texColor(ALPHA_COLOR, "\\alpha"), BETA = texColor(BETA_COLOR, "\\beta");
// A 2-form ω (mode "two-form") has the first color, like α.
const OMEGA_COLOR = ALPHA_COLOR, OMEGA = texColor(OMEGA_COLOR, "\\omega");
const colored = (color: string, x: Num) => texColor(color, factor(x));
const coloredParen = (color: string, x: Num) => texColor(color, paren(x));

/**
 * The blocks for a 2-form on ℝ² or ℝ³ (from the number of entries of u): ω(u, v) worked out from the coefficients of ω
 * and the minors u_i v_j − u_j v_i, and ω(v, u).
 */
export function twoFormBlocks(c: Num[], u: Num[], v: Num[]): Block[] {
  const pairs = pairsOf(u.length), C = (k: number) => colored(OMEGA_COLOR, c[k]);
  const formula = pairs.map(([i, j], k) => `${C(k)} (${uTex(i)} ${vTex(j)} - ${uTex(j)} ${vTex(i)})`).join(" + ");
  const numbers = pairs.map(([i, j], k) => `${C(k)} \\big(${colored(U_COLOR, u[i])}${coloredParen(V_COLOR, v[j])} - ${colored(U_COLOR, u[j])}${coloredParen(V_COLOR, v[i])}\\big)`).join(" + ");
  const minors = pairs.map(([i, j], k) => `${C(k)} ${paren(minor2(u, v, i, j))}`).join(" + ");
  const value = twoFormValue(c, u, v);
  return [
    { left: `${OMEGA}(${U}, ${V})`, lines: [`= ${formula}`, `= ${numbers}`, `= ${minors}`, `= ${numTex(value)}`] },
    { left: `${OMEGA}(${V}, ${U})`, lines: [`= -${OMEGA}(${U}, ${V}) = ${numTex(value === null ? null : -value)}`] },
  ];
}

/**
 * The blocks for a wedge product. Under "Simplify", the steps from α ∧ β to a 2-form: distribute the wedge over the
 * sums, drop dx_i ∧ dx_i = 0 and turn dx_j ∧ dx_i (j > i) into −dx_i ∧ dx_j, collect the coefficient a_i b_j − a_j b_i
 * of each dx_i ∧ dx_j, and work it out. Then the blocks of "Evaluate" (whose title the widget draws, above the boxes
 * for u and v): the four values of α and β and (α ∧ β)(u, v) = α(u) β(v) − α(v) β(u).
 */
export function wedgeBlocks(a: Num[], b: Num[], u: Num[], v: Num[]): Block[] {
  // The dimension n (2 or 3) comes from the number of coefficients of α.
  const indices = a.map((_, i) => i), pairs = pairsOf(a.length);
  const A = (i: number) => colored(ALPHA_COLOR, a[i]), B = (j: number) => coloredParen(BETA_COLOR, b[j]);
  const oneForm = (f: Num[], color: string) => f.map((fi, i) => `${colored(color, fi)} \\, \\dx_{${i + 1}}`).join(" + ");
  const more = "\\phantom{=} + ";
  // α ∧ β with the wedge distributed over the sums: a_i b_j dx_i ∧ dx_j, one line for each term of α.
  const distributed = indices.map(i => indices.map(j => `${A(i)}${B(j)} \\, ${dx(i, j)}`).join(" + "));
  // The same terms, without dx_i ∧ dx_i, and with each dx_j ∧ dx_i (j > i) as −dx_i ∧ dx_j: one line for each dx_i ∧ dx_j.
  const paired = pairs.map(([i, j]) => `${A(i)}${B(j)} \\, ${dx(i, j)} - ${A(j)}${B(i)} \\, ${dx(i, j)}`);
  // The rules for that step, in gray on a line of their own (no "="), so that the lines of the calculation stay narrow.
  const rules = `\\color{gray}{\\text{Use } \\dx_i \\wedge \\dx_i = 0 \\text{ and } \\dx_j \\wedge \\dx_i = -\\dx_i \\wedge \\dx_j \\text{:}}`;
  const collected = pairs.map(([i, j]) => `\\big(${A(i)}${B(j)} - ${A(j)}${B(i)}\\big) \\, ${dx(i, j)}`);
  const w = wedgeCoefficients(a, b);
  // A negative first coefficient needs no parentheses: −5 dx₁ ∧ dx₂.
  const result = pairs.map(([i, j], k) => `${k === 0 ? numTex(w[k]) : factor(w[k])} \\, ${dx(i, j)}`).join(" + ");
  // The first line of a list starts with "=", and the others with "+".
  const continued = (lines: string[]) => lines.map((line, k) => (k === 0 ? `= ${line}` : more + line));
  const simplify: Block = {
    left: `${ALPHA} \\wedge ${BETA}`,
    lines: [
      `= (${oneForm(a, ALPHA_COLOR)}) \\wedge (${oneForm(b, BETA_COLOR)})`,
      ...continued(distributed),
      rules,
      ...continued(paired),
      ...continued(collected),
      `= ${result}`,
    ],
    title: "Simplify <i>α</i> ∧ <i>β</i>",
  };
  // α(u) = a₁ u₁ + a₂ u₂ + a₃ u₃, with the coefficients in the 1-form's color and the entries in the vector's color.
  const value = (f: Num[], fc: string, x: Num[], xc: string) => `= ${f.map((fi, i) => `${colored(fc, fi)} ${coloredParen(xc, x[i])}`).join(" + ")} = ${numTex(oneFormValue(f, x))}`;
  const au = oneFormValue(a, u), av = oneFormValue(a, v), bu = oneFormValue(b, u), bv = oneFormValue(b, v);
  return [
    simplify,
    { left: `${ALPHA}(${U})`, lines: [value(a, ALPHA_COLOR, u, U_COLOR)] },
    { left: `${ALPHA}(${V})`, lines: [value(a, ALPHA_COLOR, v, V_COLOR)] },
    { left: `${BETA}(${U})`, lines: [value(b, BETA_COLOR, u, U_COLOR)] },
    { left: `${BETA}(${V})`, lines: [value(b, BETA_COLOR, v, V_COLOR)] },
    {
      left: `(${ALPHA} \\wedge ${BETA})(${U}, ${V})`,
      lines: [`= ${ALPHA}(${U}) \\, ${BETA}(${V}) - ${ALPHA}(${V}) \\, ${BETA}(${U})`, `= ${factor(au)} ${paren(bv)} - ${factor(av)} ${paren(bu)}`, `= ${numTex(sub(mul(au, bv), mul(av, bu)))}`],
    },
  ];
}

export const formCalculator: Widget = env => {
  const p = env.params;
  const mode = p.mode === "wedge" ? "wedge" : "two-form";
  const list = (key: string, fallback: number[]) => ((p[key] as number[] | undefined) ?? fallback).map(String);
  const { box, head, body, note } = workedBox(env);
  const row = (html: (string | HTMLElement)[]) => {
    const div = document.createElement("div");
    div.className = "dict-figure__worked-row";
    div.style.margin = "0.25em 0";
    // Each row on a line of its own in the head (a wrapping flex box), centered.
    div.style.flexBasis = "100%";
    div.style.textAlign = "center";
    for (const part of html) div.append(typeof part === "string" ? texSpan(part) : part);
    head.append(div);
  };
  const fields = (name: string, values: string[], color?: string, width = "3.5em") =>
    values.map((value, i) => textField(`${name}, entry ${i + 1}`, value, render, { width, numeric: true, color }));
  // The vectors' boxes as column vectors in brackets, side by side: u = [u₁; u₂; u₃], v = [v₁; v₂; v₃].
  const vectorsRow = (parent: HTMLElement, vectors: [string, HTMLInputElement[]][]) => {
    const div = document.createElement("div");
    div.className = "dict-figure__matrix-row";
    div.style.flexBasis = "100%";
    vectors.forEach(([tex, boxes], k) => {
      const name = texSpan(`${tex} =`);
      if (k > 0) name.style.marginLeft = "1.5em";
      const column = document.createElement("span");
      column.className = "dict-figure__matrix-input";
      column.style.setProperty("--cols", "1");
      column.append(...boxes);
      div.append(name, column);
    });
    parent.append(div);
  };

  let forms: HTMLInputElement[][];
  if (mode === "wedge") {
    forms = [fields("alpha", list("alpha", [1, 2]), ALPHA_COLOR), fields("beta", list("beta", [3, 1]), BETA_COLOR)];
    // α = [a₁] dx₁ + [a₂] dx₂ (+ [a₃] dx₃).
    forms.forEach((boxes, k) => row([`${k === 0 ? ALPHA : BETA} = `, ...boxes.flatMap((box, i) => [box, ` \\dx_${i + 1}${i < boxes.length - 1 ? " + {}" : ""}`])]));
  } else {
    // One coefficient for a 2-form on ℝ² (on dx₁ ∧ dx₂), or three on ℝ³.
    const given = list("coefficients", [3]);
    forms = [fields("coefficient", given.length >= 3 ? given.slice(0, 3) : given.slice(0, 1), OMEGA_COLOR)];
    const pairs = pairsOf(forms[0].length === 1 ? 2 : 3);
    // ω = [c₁₂] dx₁ ∧ dx₂ (+ [c₁₃] dx₁ ∧ dx₃ + [c₂₃] dx₂ ∧ dx₃).
    row([`${OMEGA} = `, ...forms[0].flatMap((box, k) => [box, ` \\, ${dx(...pairs[k])}${k < pairs.length - 1 ? " + {}" : ""}`])]);
  }
  // The vectors have as many entries as the space has dimensions: as many as α has coefficients (mode "wedge"), or 2
  // for a 2-form with one coefficient and 3 for one with three.
  const n = mode === "wedge" ? forms[0].length : forms[0].length === 1 ? 2 : 3;
  const vector = (key: string, fallback: number[]) => list(key, fallback).slice(0, n);
  const u = fields("u", vector("u", n === 2 ? [2, 1] : [1, 0, 2]), U_COLOR, "100%");
  const v = fields("v", vector("v", n === 2 ? [1, 3] : [0, 1, 1]), V_COLOR, "100%");
  // u and v matter only once the form is evaluated, so their boxes start the "Evaluate" section: below the steps that
  // simplify α ∧ β (mode "wedge"), or below ω (mode "two-form").
  const evalSection = document.createElement("div");
  evalSection.className = "dict-figure__worked-section";
  const title = document.createElement("div");
  title.className = "dict-figure__worked-title";
  title.innerHTML = `Evaluate ${mode === "wedge" ? "<i>α</i> ∧ <i>β</i>" : "<i>ω</i>"} at <b><i>u</i></b> and <b><i>v</i></b>`;
  evalSection.append(title);
  vectorsRow(evalSection, [[U, u], [V, v]]);
  const evalBody = document.createElement("div");
  evalBody.className = "dict-figure__worked-body";
  evalBody.setAttribute("aria-live", "polite");
  evalSection.append(evalBody);
  box.insertBefore(evalSection, note);
  // In mode "two-form", nothing comes between ω and the "Evaluate" section.
  if (mode !== "wedge") body.hidden = true;

  function render() {
    fillTex(head, render);
    const read = (boxes: HTMLInputElement[]) => boxes.map(b => parseNum(b.value));
    fillTex(evalSection, render);
    if (mode === "wedge") {
      // The first block simplifies α ∧ β; the others evaluate it, below the boxes for u and v.
      const [simplify, ...evaluate] = wedgeBlocks(read(forms[0]), read(forms[1]), read(u), read(v));
      setHTML(body, blocksHTML([simplify], render));
      setHTML(evalBody, blocksHTML(evaluate, render));
    } else setHTML(evalBody, blocksHTML(twoFormBlocks(read(forms[0]), read(u), read(v)), render));
    const missing = [...forms.flat(), ...u, ...v].some(b => parseNum(b.value) === null);
    setHTML(note, missing ? "Type a number in each box." : "");
  }
  render();
  return () => {};
};
