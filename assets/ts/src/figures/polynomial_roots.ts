// ╭───────────────────────────────────────────────────────────────╮
// │   The roots of a polynomial: checked, graphed, and in ℂ        │
// ╰───────────────────────────────────────────────────────────────╯
// The reader types the coefficients of a polynomial p of degree 1 to 4 in boxes inside the polynomial, such as
// p(x) = [1] x² + [−3] x + [2], above the graph of p (a menu sets the degree), where the real roots are the points
// where the graph meets the x-axis. Below the graph, the roots, as buttons, each in its own color, above the complex
// plane with every root in the same colors. The figure finds the roots numerically, and exactly when they have rational
// parts. Last, the root the reader chooses (by its button or its dot) plugged into p, to show that p is 0 there:
// exactly for exact roots, such as 2 or 1 + 2i, and roughly for rounded ones.
//
// Params:
//   coefficients:  the coefficients at the start, from the highest power down (default [1, -3, 2], for x² − 3x + 2).
//   complex:       false for only the real roots, without the complex plane (default true).

import { keepNumberChars } from "../common/number_input";
import { OKABE_ITO, Scene, tickLabel, ticks } from "../common/scene3d";
import { mathHTML } from "../common/mathjax";
import { Fraction, add, fraction, mul, neg, parseEntry, reduce, sub } from "../matrix/fraction";
import { exactTex, toNumber } from "./exact";
import { AXIS_COLOR, Plot2D, Rect, canvasRect, equalRanges, stepFor } from "./plot2d";
import { Widget, pointGap, texColor } from "./widget";
import { Block, blocksHTML, fillTex, setHTML, texSpan } from "./worked";

export type C = [number, number];
const CURVE = OKABE_ITO.blue;

// ⋘──────── Finding the roots ────────⋙

const cmul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const cdiv = (a: C, b: C): C => {
  const d = b[0] * b[0] + b[1] * b[1];
  return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d];
};

/** p(z) for the coefficients from the highest power down (Horner's rule). */
export function evalPoly(coefs: number[], z: C): C {
  let v: C = [0, 0];
  for (const c of coefs) v = [cmul(v, z)[0] + c, cmul(v, z)[1]];
  return v;
}

/**
 * The roots of a polynomial (coefficients from the highest power down, the first not 0), found together by the
 * Durand–Kerner method, with imaginary parts below 1e-7 set to 0, sorted by real part and then by imaginary part.
 */
export function numericRoots(coefs: number[]): C[] {
  const n = coefs.length - 1;
  const monic = coefs.map(c => c / coefs[0]);
  let z: C[] = Array.from({ length: n }, (_, k) => {
    let w: C = [1, 0];
    for (let i = 0; i < k; i++) w = cmul(w, [0.4, 0.9]);
    return w;
  });
  for (let iter = 0; iter < 500; iter++) {
    let change = 0;
    z = z.map((zi, i) => {
      let denom: C = [1, 0];
      z.forEach((zj, j) => { if (j !== i) denom = cmul(denom, [zi[0] - zj[0], zi[1] - zj[1]]); });
      const step = cdiv(evalPoly(monic, zi), denom);
      change = Math.max(change, Math.hypot(...step));
      return [zi[0] - step[0], zi[1] - step[1]];
    });
    if (change < 1e-14) break;
  }
  const scale = Math.max(1, ...z.map(r => Math.hypot(...r)));
  return z.map(r => [r[0], Math.abs(r[1]) < 1e-7 * scale ? 0 : r[1]] as C).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
}

// ⋘──────── Working them out ────────⋙

/**
 * The polynomial in TeX, without terms whose coefficient is 0: "x^2 - 3x + 2". With `x` such as "(2)", the polynomial
 * with 2 plugged in: "(2)^{2} - 3(2) + 2".
 */
export const polyTex = (coefs: Fraction[], x = "x"): string => joinTerms(polyTerms(coefs, x));

/** The terms of polyTex, each with its sign: ["(2)^{2}", "-3(2)", "2"]. */
function polyTerms(coefs: Fraction[], x: string): string[] {
  const n = coefs.length - 1;
  const terms: string[] = [];
  coefs.forEach((c, i) => {
    const power = n - i;
    if (c.num === 0n) return;
    const xp = power === 0 ? "" : power === 1 ? x : `${x}^{${power}}`;
    let t = exactTex(c, false);
    if (power > 0 && (t === "1" || t === "-1")) t = t === "-1" ? "-" : "";
    else if (power > 0 && t.includes("/")) t = `(${t})`;
    terms.push(`${t}${xp}`);
  });
  return terms;
}

/** Terms joined by "+", with "+ -3" written "- 3"; "0" when there are none. */
const joinTerms = (terms: string[]): string =>
  terms.length === 0 ? "0" : terms.map((t, i) => (i === 0 ? t : t.startsWith("-") ? ` - ${t.slice(1)}` : ` + ${t}`)).join("");

/** A complex number a + bi in TeX, with 2 decimals. */
export function complexTex(z: C): string {
  const re = Math.abs(z[0]) < 5e-3 ? "" : z[0].toFixed(2);
  if (z[1] === 0) return z[0].toFixed(2).replace(/^-0\.00$/, "0.00");
  const im = Math.abs(z[1]).toFixed(2);
  const imPart = `${im === "1.00" ? "" : im}i`;
  return re ? `${re} ${z[1] < 0 ? "-" : "+"} ${imPart}` : `${z[1] < 0 ? "-" : ""}${imPart}`;
}

// ⋘──────── Exact complex numbers ────────⋙

/** A complex number a + bi with rational parts a and b. */
export type CF = [Fraction, Fraction];
const ZERO = fraction(0);
const cfMul = (a: CF, b: CF): CF => [sub(mul(a[0], b[0]), mul(a[1], b[1])), add(mul(a[0], b[1]), mul(a[1], b[0]))];
const cfPow = (z: CF, k: number): CF => {
  let w: CF = [fraction(1), ZERO];
  for (let i = 0; i < k; i++) w = cfMul(w, z);
  return w;
};
const cfIsZero = (z: CF) => z[0].num === 0n && z[1].num === 0n;

/** An exact complex number in TeX: "1 + 2i", "-i", "\frac{1}{2}i", "3". */
export function cfTex(z: CF): string {
  if (z[1].num === 0n) return exactTex(z[0]);
  const im = exactTex(z[1].num < 0n ? neg(z[1]) : z[1]);
  const imPart = `${im === "1" ? "" : im}i`;
  if (z[0].num === 0n) return `${z[1].num < 0n ? "-" : ""}${imPart}`;
  return `${exactTex(z[0])} ${z[1].num < 0n ? "-" : "+"} ${imPart}`;
}

/**
 * The root z exactly, when a complex number near it with rational parts of a small denominator is a root exactly, as
 * the roots of polynomials with whole-number coefficients often are; otherwise null.
 */
export function exactRootNear(coefs: Fraction[], z: C): CF | null {
  if (!z.every(Number.isFinite) || Math.max(...z.map(Math.abs)) > 1e9) return null;
  for (let d = 1; d <= 60; d++) {
    const w: CF = [fraction(Math.round(z[0] * d), d), fraction(Math.round(z[1] * d), d)];
    if (Math.hypot(toNumber(w[0]) - z[0], toNumber(w[1]) - z[1]) > 1e-3 * Math.max(1, Math.hypot(...z))) continue;
    const n = coefs.length - 1;
    let value: CF = [ZERO, ZERO];
    coefs.forEach((c, i) => { const t = cfMul([c, ZERO], cfPow(w, n - i)); value = [add(value[0], t[0]), add(value[1], t[1])]; });
    if (cfIsZero(value)) return w;
  }
  return null;
}

// ⋘──────── Checking them ────────⋙

/** Values in TeX, each that has a real and an imaginary part in parentheses, for joinTerms. */
const valueTerms = (values: string[]) => values.map(v => (/\S [+-] /.test(v) ? `(${v})` : v));

/** About how many characters wide a line of TeX is. */
const texWidth = (t: string) => t.replace(/\\color\[RGB\]\{[^}]*\}/g, "").replace(/\\[a-z]+|[{}^]/g, "").length;

/**
 * The lines of "= t₁ + t₂ + ⋯" (or "≈"), with the terms over more than one line when they don't fit in `width`
 * characters, each later line starting with its term's sign.
 */
export function sumLines(relation: string, terms: string[], width = 36): string[] {
  const rows: string[][] = [[]];
  for (const t of terms) {
    const row = rows[rows.length - 1];
    if (row.length > 0 && texWidth(joinTerms([...row, t])) > width) rows.push([t]);
    else row.push(t);
  }
  return rows.map((row, i) => {
    const text = joinTerms(row);
    if (i === 0) return `${relation} ${text}`;
    return `\\phantom{${relation}} ${row[0].startsWith("-") ? `- ${text.slice(1)}` : `+ ${text}`}`;
  });
}

/** A root of p, once (with how many times it is a root), and the check that p is 0 there. */
export interface RootCheck {
  /** The root (exact, when it is a complex number with rational parts). */
  z: C;
  tex: string;
  multiplicity: number;
  /** True when the root is rounded, so that p of it is only close to 0. */
  rounded: boolean;
  /** The root plugged into p, the value of each term, and 0. */
  block: Block;
}

/**
 * Each root of p, once, sorted by real part and then from the top down, with the check that p is 0 there; `mark` writes
 * the k-th root's TeX in the check (such as in its color). Also the roots with their multiplicities, for the plots.
 */
export function rootChecks(
  coefs: Fraction[], mark: (tex: string, k: number) => string = t => t, realOnly = false,
): { checks: RootCheck[]; roots: C[] } {
  const n = coefs.length - 1;
  const found = numericRoots(coefs.map(toNumber)).map(z => ({ z, exact: exactRootNear(coefs, z) }))
    .map(({ z, exact }) => ({ exact, z: exact ? [toNumber(exact[0]), toNumber(exact[1])] as C : z }))
    .filter(({ z }) => !realOnly || z[1] === 0)
    .sort((a, b) => a.z[0] - b.z[0] || b.z[1] - a.z[1]);
  const checks: RootCheck[] = [];
  for (const { z, exact } of found) {
    const tex = exact ? cfTex(exact) : complexTex(z);
    const same = checks.find(c => c.tex === tex);
    if (same) { same.multiplicity++; continue; }
    const zTex = mark(tex, checks.length);
    const plugged = polyTerms(coefs, `(${zTex})`);
    let values: string[];
    if (exact) {
      values = valueTerms(coefs.flatMap((c, i) => (c.num === 0n ? [] : [cfTex(cfMul([c, ZERO], cfPow(exact, n - i)))])));
    } else {
      values = valueTerms(coefs.flatMap((c, i) => {
        if (c.num === 0n) return [];
        let w: C = [toNumber(c), 0];
        for (let k = 0; k < n - i; k++) w = cmul(w, z);
        return [complexTex(w)];
      }));
    }
    const lines = sumLines("=", plugged);
    if (joinTerms(values) !== joinTerms(polyTerms(coefs, `(${tex})`)) && joinTerms(values) !== "0") lines.push(...sumLines("=", values));
    lines.push(exact ? "= 0" : "\\approx 0");
    checks.push({ z, tex, multiplicity: 1, rounded: !exact, block: { left: `p(${zTex})`, lines } });
  }
  return { checks, roots: found.map(f => f.z) };
}

/** The coefficients from typed text, or the position of the first that isn't a number (or a leading 0). */
export function parseCoefficients(texts: string[]): Fraction[] | { bad: number } {
  const out: Fraction[] = [];
  for (let i = 0; i < texts.length; i++) {
    const x = texts[i].trim() === "" ? null : parseEntry(texts[i]);
    if (!x || (i === 0 && x.num === 0n)) return { bad: i };
    out.push(reduce(x));
  }
  return out;
}

// ⋘──────── The figure ────────⋙

/**
 * The ranges of the complex plane for the roots: around the roots and 0 (so that the axes show), with a margin, each at
 * least 4 wide. (The figure then widens one of them, so that the scales are equal.)
 */
export function planeRanges(roots: C[]): [[number, number], [number, number]] {
  const range = (vs: number[]): [number, number] => {
    let lo = Math.min(0, ...vs), hi = Math.max(0, ...vs);
    const pad = Math.max(0.75, 0.2 * (hi - lo));
    lo -= pad;
    hi += pad;
    if (hi - lo < 4) { const c = (lo + hi) / 2; lo = c - 2; hi = c + 2; }
    return [lo, hi];
  };
  return [range(roots.map(r => r[0])), range(roots.map(r => r[1]))];
}

/** The colors of the roots, in order, each the same in the list, the checks, and the plots (the graph is blue). */
export const ROOT_COLORS = [OKABE_ITO.vermillion, OKABE_ITO.bluishGreen, OKABE_ITO.reddishPurple, OKABE_ITO.skyBlue];
const rootColor = (k: number) => ROOT_COLORS[k % ROOT_COLORS.length];

export const polynomialRoots: Widget = env => {
  const params = env.params;
  const start = ((params.coefficients as unknown[] | undefined) ?? [1, -3, 2]).map(String);
  // With `complex: false`, only the real roots: no complex plane.
  const complex = params.complex !== false;
  let degree = Math.min(4, Math.max(1, start.length - 1));
  // The typed coefficients of every power, kept when the degree changes.
  const typed: string[] = Array.from({ length: 5 }, (_, power) => start[start.length - 1 - power] ?? (power === degree ? "1" : "0"));
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "2 / 1";

  // From the top down: (1) the polynomial, with its boxes, above its graph (the figure's canvas); (2) the roots, as
  // buttons, above the complex plane (a second canvas); (3) the chosen root plugged into p.
  const box = document.createElement("div");
  box.className = "dict-figure__box dict-figure__worked dict-figure__worked--above";
  const head = document.createElement("div");
  head.className = "dict-figure__worked-head";
  const note = document.createElement("p");
  note.className = "dict-figure__note";
  note.hidden = true;
  box.append(head, note);
  const figureBody = env.figure.querySelector(".dict-figure__body")!;
  // Above the canvas and its panel, outside the stage, whose labels are placed from the canvas's top-left corner.
  figureBody.before(box);

  const rootsPart = document.createElement("div");
  rootsPart.className = "dict-figure__part";
  const choices = document.createElement("div");
  choices.className = "dict-figure__choices dict-figure__choices--full-size";
  choices.setAttribute("role", "group");
  choices.setAttribute("aria-label", "The roots of p; pick one to plug into p");
  const planeStage = document.createElement("div");
  planeStage.className = "dict-figure__stage";
  const planeCanvas = document.createElement("canvas");
  planeCanvas.className = "dict-figure__canvas";
  planeCanvas.style.aspectRatio = complex ? "2 / 1" : "5 / 1";
  planeCanvas.setAttribute("role", "img");
  planeCanvas.setAttribute("aria-label", `The ${complex ? "roots of p in the complex plane" : "real roots of p on the number line"}; click a root to plug it into p.`);
  // Without the complex plane, a note when p has roots that aren't real, so that the reader knows they exist.
  const hiddenNote = document.createElement("p");
  hiddenNote.className = "dict-figure__note";
  hiddenNote.hidden = true;
  planeStage.append(planeCanvas);
  rootsPart.append(choices);
  rootsPart.append(hiddenNote, planeStage);

  const check = document.createElement("div");
  check.className = "dict-figure__box dict-figure__worked dict-figure__part";
  check.setAttribute("aria-live", "polite");
  const checkBody = document.createElement("div");
  checkBody.className = "dict-figure__worked-body";
  const checkNote = document.createElement("p");
  checkNote.className = "dict-figure__note";
  checkNote.hidden = true;
  check.append(checkBody, checkNote);
  figureBody.after(rootsPart, check);

  const planeScene = new Scene();
  new ResizeObserver(() => env.redraw()).observe(planeCanvas);

  const degreeMenu = document.createElement("select");
  degreeMenu.className = "dict-figure__field";
  degreeMenu.setAttribute("aria-label", "The degree of p");
  for (let d = 1; d <= 4; d++) degreeMenu.add(new Option(String(d), String(d), d === degree, d === degree));
  degreeMenu.addEventListener("change", () => {
    degree = Number(degreeMenu.value);
    // A new leading coefficient starts at 1, not 0 (which would leave a polynomial of lower degree).
    if (parseEntry(typed[degree])?.num === 0n) typed[degree] = "1";
    build();
    render();
  });
  const formula = document.createElement("span");
  formula.className = "dict-figure__formula-inputs dict-figure__poly-inputs";
  const degreeLine = document.createElement("span");
  degreeLine.className = "dict-figure__nowrap";
  degreeLine.append("Degree ", degreeMenu);
  head.append(formula, degreeLine);

  let fields: HTMLInputElement[] = [];
  /** The boxes inside p(x) = [a] x² + [b] x + [c], for the degree. */
  function build() {
    formula.innerHTML = "";
    fields = [];
    formula.append(texSpan("p(x) ="));
    for (let power = degree; power >= 0; power--) {
      const input = document.createElement("input");
      Object.assign(input, { type: "text", inputMode: "decimal", autocomplete: "off", value: typed[power] });
      input.className = "dict-figure__field";
      input.setAttribute("aria-label", power === 0 ? "The constant term" : `The coefficient of x to the power ${power}`);
      keepNumberChars(input);
      input.addEventListener("input", () => { typed[power] = input.value; render(); });
      if (power < degree) formula.append(texSpan("+"));
      formula.append(input);
      if (power > 0) formula.append(texSpan(power === 1 ? "x" : `x^{${power}}`));
      fields.push(input);
    }
  }
  build();

  let roots: C[] = [];
  let checks: RootCheck[] = [];
  let coefs: number[] = [];
  // The chosen root, by its place in the list (kept when the polynomial changes, if there are still that many roots).
  let chosen = 0;

  /** The buttons of the roots, each in its color, with the chosen one pressed. */
  function showChoices() {
    const p = mathHTML("p", render);
    const roots = `${checks.length === 1 ? "oot" : "oots"} of ${p}:`;
    const label = `<span class="dict-figure__choices-label">${checks.length === 0 ? `${p} has no real roots.`
      : complex ? `R${roots}` : `Real r${roots}`}</span>`;
    setHTML(choices, label + checks.map((c, k) => {
      const times = c.multiplicity === 2 ? "double" : c.multiplicity === 3 ? "triple" : `${c.multiplicity}-fold`;
      const tex = c.multiplicity > 1 ? `${c.tex} \\text{ (${times})}` : c.tex;
      return `<button type="button" class="dict-figure__choice" data-k="${k}" style="--choice-color: ${rootColor(k)}" aria-pressed="${k === chosen}">`
        + `<span>${mathHTML(tex, render)}</span></button>`;
    }).join(""));
  }
  choices.addEventListener("click", e => {
    const button = (e.target as HTMLElement).closest<HTMLElement>("[data-k]");
    if (button) choose(Number(button.dataset.k));
  });

  function choose(k: number) {
    chosen = k;
    render();
  }

  function render() {
    fillTex(head, render);
    const parsed = parseCoefficients(fields.map(f => f.value));
    fields.forEach((f, i) => f.setAttribute("aria-invalid", String("bad" in parsed && parsed.bad === i)));
    if ("bad" in parsed) {
      setHTML(note, parsed.bad === 0 && parseEntry(fields[0].value)?.num === 0n
        ? `The coefficient of ${mathHTML(degree === 1 ? "x" : `x^{${degree}}`, render)} can't be 0 in a polynomial of degree ${degree}.`
        : "Type a number in each box, such as 3, −2, 0.5, or 1/3.");
      rootsPart.hidden = check.hidden = true;
      roots = [];
      checks = [];
      coefs = [];
      env.redraw();
      return;
    }
    setHTML(note, "");
    rootsPart.hidden = check.hidden = false;
    const work = rootChecks(parsed, (tex, k) => texColor(rootColor(k), tex), !complex);
    roots = work.roots;
    checks = work.checks;
    coefs = parsed.map(toNumber);
    if (chosen >= checks.length) chosen = 0;
    showChoices();
    const notReal = complex ? 0 : degree - roots.length;
    setHTML(hiddenNote, notReal === 0 ? ""
      : notReal === degree ? `Its ${notReal === 1 ? "root is a complex number" : `${notReal} roots are complex numbers`} that ${notReal === 1 ? "is" : "are"} not real, which the figure doesn't show.`
      : `${mathHTML("p", render)} also has ${notReal === 1 ? "a root that is a complex number" : `${notReal} roots that are complex numbers`} but not real, which the figure doesn't show.`);
    check.hidden = checks.length === 0;
    env.redraw();
    if (checks.length === 0) return;
    const c = checks[chosen];
    setHTML(checkBody, blocksHTML([{ ...c.block, title: `The chosen root, plugged into ${mathHTML("p", render)}` }], render));
    setHTML(checkNote, c.rounded ? "This root is rounded to 2 decimals, so p of it is only close to 0." : "");
    env.redraw();
  }
  render();

  // A click on a root in the complex plane chooses it; over a root, the cursor is a hand.
  let plane: Plot2D | null = null;
  /** The root whose dot is under the pointer (within 20 pixels), or −1. */
  const rootAt = (e: MouseEvent) => {
    if (!plane) return -1;
    const r = planeCanvas.getBoundingClientRect();
    let best = -1, bestD = 20;
    checks.forEach((c, k) => {
      const [px, py] = plane!.px(c.z[0], c.z[1]);
      const d = Math.hypot(px - (e.clientX - r.left), py - (e.clientY - r.top));
      if (d < bestD) { best = k; bestD = d; }
    });
    return best;
  };
  planeCanvas.addEventListener("click", e => {
    const k = rootAt(e);
    if (k >= 0) choose(k);
  });
  planeCanvas.addEventListener("pointermove", e => { planeCanvas.style.cursor = rootAt(e) >= 0 ? "pointer" : ""; });
  planeCanvas.addEventListener("pointerleave", () => { planeCanvas.style.cursor = ""; });

  /** The real line of the plot, at y = 0, with ticks and their labels below it. */
  const numberLine = (plot: Plot2D) => {
    const sc = plot.scene, ctx = plot.ctx;
    const [x0, x1] = plot.xRange;
    plot.segment([x0, 0], [x1, 0], AXIS_COLOR, 1.5);
    const step = stepFor(x1 - x0);
    const font = `${sc.px(11)}px system-ui, sans-serif`;
    ctx.textBaseline = "middle";
    for (const t of ticks(x0, x1, step)) {
      const [x, y] = plot.px(t, 0);
      ctx.strokeStyle = AXIS_COLOR;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(x, y - 5);
      ctx.lineTo(x, y + 5);
      ctx.stroke();
      sc.haloText(tickLabel(t, step), x, y + sc.px(11) * 1.4, AXIS_COLOR, font);
    }
    ctx.textBaseline = "alphabetic";
  };

  /** A dot for the root, with a ring around it when it is the chosen one. */
  const rootDot = (plot: Plot2D, x: number, y: number, k: number) => {
    plot.dot(x, y, 6, rootColor(k));
    if (k !== chosen) return;
    const [px, py] = plot.px(x, y);
    const ctx = plot.ctx;
    ctx.beginPath();
    ctx.arc(px, py, 10, 0, 2 * Math.PI);
    ctx.strokeStyle = rootColor(k);
    ctx.lineWidth = 2;
    ctx.stroke();
  };

  return () => {
    // (1) The graph: x from a little left of the leftmost root to a little right of the rightmost.
    const s = env.scene;
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    if (coefs.length === 0) { s.finish(); return; }
    const titleFont = (sc: Scene) => `bold ${sc.px(13)}px system-ui, sans-serif`;
    const whole = canvasRect(s, 4);
    const titleH = s.px(16) * 1.6;
    const left: Rect = { x: whole.x, y: whole.y + titleH, w: whole.w, h: whole.h - titleH };
    s.ctx.textBaseline = "middle";
    s.haloText("Real roots, on the graph of p", whole.x + whole.w / 2, whole.y + titleH / 2, AXIS_COLOR, titleFont(s));
    s.ctx.textBaseline = "alphabetic";
    const reals = roots.map(r => r[0]);
    let x0 = Math.min(-1, ...reals) - 1.2, x1 = Math.max(1, ...reals) + 1.2;
    if (x1 - x0 < 5) { const c = (x0 + x1) / 2; x0 = c - 2.5; x1 = c + 2.5; }
    const f = (x: number) => evalPoly(coefs, [x, 0])[0];
    const samples = Array.from({ length: 301 }, (_, i) => f(x0 + ((x1 - x0) * i) / 300)).sort((a, b) => a - b);
    let y0 = Math.min(0, samples[15]), y1 = Math.max(0, samples[285]);
    if (y1 - y0 < 2) { y0 -= 1; y1 += 1; }
    const pad = 0.12 * (y1 - y0);
    const graph = new Plot2D(s, left, [x0, x1], [y0 - pad, y1 + pad]);
    graph.axes({ names: [{ text: "x", tex: "x" }, { text: "y", tex: "y" }] });
    graph.clipped(() => graph.path(Array.from({ length: 401 }, (_, i) => {
      const x = x0 + ((x1 - x0) * i) / 400;
      return [x, f(x)] as [number, number];
    }), CURVE, 2.25, [], true));
    checks.forEach((c, k) => { if (c.z[1] === 0) rootDot(graph, c.z[0], 0, k); });
    s.finish();

    // (2) The roots: on a number line below the graph, lined up with it, or in the complex plane.
    const q = planeScene;
    q.pageText = s.pageText;
    q.htmlLayer = planeStage;
    q.begin(planeCanvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const all = canvasRect(q, 4);
    const planeTitleH = q.px(16) * 1.6;
    const area: Rect = { x: all.x, y: all.y + planeTitleH, w: all.w, h: all.h - planeTitleH };
    q.ctx.textBaseline = "middle";
    q.haloText(complex ? "All roots, in the complex plane" : "Real roots, on the number line", all.x + all.w / 2, all.y + planeTitleH / 2, AXIS_COLOR, titleFont(q));
    q.ctx.textBaseline = "alphabetic";
    if (!complex) {
      plane = new Plot2D(q, { x: graph.rect.x, y: area.y, w: graph.rect.w, h: area.h }, [x0, x1], [-1, 1]);
      numberLine(plane);
    } else {
      const [cx, cy] = equalRanges(...planeRanges(roots), area.w, area.h);
      plane = new Plot2D(q, area, cx, cy);
      plane.axes({ names: [{ text: "Re", tex: "\\operatorname{Re}" }, { text: "Im", tex: "\\operatorname{Im}" }] });
    }
    checks.forEach((c, k) => {
      rootDot(plane!, c.z[0], c.z[1], k);
      // A real root's label above its dot, clear of the tick labels below the real axis; another root's beside its dot,
      // where there is room (not above it, where the plot's title is).
      const [px, py] = plane!.px(c.z[0], c.z[1]);
      const sides: [number, number, number, number][] = c.z[1] === 0
        ? [[px, py, 0, -1], [px, py, 1, -0.3], [px, py, -1, -0.3]]
        : [[px, py, 1, 0.3], [px, py, -1, 0.3], [px, py, 1, -0.3], [px, py, -1, -0.3], [px, py, 0, 1]];
      q.labelAway({ text: c.tex, tex: c.tex }, sides,
        rootColor(k), `${q.px(13)}px serif`, pointGap(q, 10));
    });
    q.finish();
  };
};
