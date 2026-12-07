// ╭───────────────────────────────────────────────────────────────╮
// │   The roots of a polynomial: worked out, graphed, and in ℂ     │
// ╰───────────────────────────────────────────────────────────────╯
// The reader types the coefficients of a polynomial p of degree 1 to 4 in boxes inside the polynomial, such as
// p(x) = [1] x² + [−3] x + [2], above the canvas (a menu sets the degree). Below the polynomial, the figure works out
// its roots: exactly for degree 1 (x = −b/a) and degree 2 (the quadratic formula, with complex roots a ± bi when the
// discriminant is negative), and numerically for degrees 3 and 4. The canvas has two plots side by side: on the left,
// the graph of p over the real numbers, where its real roots are the points where the graph meets the x-axis; on the
// right, the complex plane with every root, real (on the real axis, in the same color as on the left) or not.
//
// Params:
//   coefficients:  the coefficients at the start, from the highest power down (default [1, -3, 2], for x² − 3x + 2).

import { keepNumberChars } from "../common/number_input";
import { OKABE_ITO } from "../common/scene3d";
import { mathHTML } from "../common/mathjax";
import { Fraction, add, div, fraction, mul, neg, parseEntry, reduce, sub } from "../matrix/fraction";
import { exactRoot, exactTex, isShort, parenTex, toNumber } from "./exact";
import { AXIS_COLOR, Plot2D, Rect, canvasRect, equalRanges } from "./plot2d";
import { Widget } from "./widget";
import { blocksHTML, fillTex, setHTML, texSpan } from "./worked";

export type C = [number, number];
const REAL_COLOR = OKABE_ITO.orange, COMPLEX_COLOR = OKABE_ITO.skyBlue, CURVE = OKABE_ITO.blue;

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

/** The polynomial in TeX, without terms whose coefficient is 0: "x^2 - 3x + 2". */
export function polyTex(coefs: Fraction[]): string {
  const n = coefs.length - 1;
  const terms: string[] = [];
  coefs.forEach((c, i) => {
    const power = n - i;
    if (c.num === 0n) return;
    const x = power === 0 ? "" : power === 1 ? "x" : `x^{${power}}`;
    let t = exactTex(c, false);
    if (power > 0 && (t === "1" || t === "-1")) t = t === "-1" ? "-" : "";
    else if (power > 0 && t.includes("/")) t = `(${t})`;
    terms.push(`${t}${x}`);
  });
  if (terms.length === 0) return "0";
  return terms.map((t, i) => (i === 0 ? t : t.startsWith("-") ? ` - ${t.slice(1)}` : ` + ${t}`)).join("");
}

/** A complex number a + bi in TeX, with 2 decimals (or exact numbers given as TeX). */
export function complexTex(z: C): string {
  const re = Math.abs(z[0]) < 5e-3 ? "" : z[0].toFixed(2);
  if (z[1] === 0) return z[0].toFixed(2).replace(/^-0\.00$/, "0.00");
  const im = Math.abs(z[1]).toFixed(2);
  const imPart = `${im === "1.00" ? "" : im}i`;
  return re ? `${re} ${z[1] < 0 ? "-" : "+"} ${imPart}` : `${z[1] < 0 ? "-" : ""}${imPart}`;
}

/** The lines of TeX that work out the roots, each starting with "=" or "x", and the roots (for the plots). */
export function rootLines(coefs: Fraction[]): { left: string; lines: string[]; roots: C[] } {
  const n = coefs.length - 1;
  if (n === 1) {
    const [a, b] = coefs;
    const x = div(neg(b), a);
    return { left: "x", lines: [`= -\\frac{b}{a} = -\\frac{${exactTex(b)}}{${exactTex(a)}} = ${exactTex(x)}`], roots: [[toNumber(x), 0]] };
  }
  if (n === 2) {
    const [a, b, c] = coefs;
    const d = sub(mul(b, b), mul(fraction(4), mul(a, c)));
    const twoA = mul(fraction(2), a);
    const lines = [
      "= \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}",
      `= \\frac{${exactTex(neg(b))} \\pm \\sqrt{${parenTex(b)}^2 - 4${parenTex(a)}${parenTex(c)}}}{2${parenTex(a)}}`,
      `= \\frac{${exactTex(neg(b))} \\pm \\sqrt{${exactTex(d)}}}{${exactTex(twoA)}}`,
    ];
    const negD = d.num < 0n;
    const root = exactRoot(negD ? neg(d) : d, 2);
    const nb = toNumber(neg(b)), ta = toNumber(twoA), dd = toNumber(d);
    if (d.num === 0n) {
      const x = div(neg(b), twoA);
      lines.push(`= ${exactTex(x)} \\quad \\text{(a double root)}`);
      return { left: "x", lines, roots: [[toNumber(x), 0], [toNumber(x), 0]] };
    }
    if (!negD) {
      if (root) {
        const x1 = div(add(neg(b), root), twoA), x2 = div(sub(neg(b), root), twoA);
        lines.push(`= \\frac{${exactTex(neg(b))} \\pm ${exactTex(root)}}{${exactTex(twoA)}}`, `= ${exactTex(x1)} \\text{ or } ${exactTex(x2)}`);
        return { left: "x", lines, roots: [[toNumber(x1), 0], [toNumber(x2), 0]] };
      }
      const x1 = (nb + Math.sqrt(dd)) / ta, x2 = (nb - Math.sqrt(dd)) / ta;
      lines.push(`\\approx ${x1.toFixed(2)} \\text{ or } ${x2.toFixed(2)}`);
      return { left: "x", lines, roots: [[x1, 0], [x2, 0]] };
    }
    // A negative discriminant: √(b² − 4ac) = i √(4ac − b²), and the roots are complex conjugates.
    const re = div(neg(b), twoA);
    const imTex = root ? exactTex(root) : `\\sqrt{${exactTex(neg(d))}}`;
    lines.push(`= \\frac{${exactTex(neg(b))} \\pm ${imTex === "1" ? "" : imTex} i}{${exactTex(twoA)}}`);
    const im = Math.sqrt(-dd) / Math.abs(ta);
    if (root) {
      const imPart = div(root, twoA.num < 0n ? neg(twoA) : twoA);
      const reT = re.num === 0n ? "" : `${exactTex(re)} `;
      const imT = exactTex(imPart);
      lines.push(`= ${reT}\\pm ${imT === "1" ? "" : isShort(imPart) ? imT : `${imT}\\,`}i`);
    } else lines.push(`\\approx ${complexTex([toNumber(re), im])} \\text{ or } ${complexTex([toNumber(re), -im])}`);
    return { left: "x", lines, roots: [[toNumber(re), im], [toNumber(re), -im]] };
  }
  const roots = numericRoots(coefs.map(toNumber));
  const listed = dedupeConjugates(roots).map(r => (r[1] === 0 ? r[0].toFixed(2) : `${r[0].toFixed(2)} \\pm ${Math.abs(r[1]).toFixed(2)}i`).replace(/^-0\.00/, "0.00"));
  return { left: "x", lines: [`\\approx ${listed.join(", \\quad ")}`], roots };
}

/** The roots with each pair of complex conjugates once (the one with a positive imaginary part). */
const dedupeConjugates = (roots: C[]): C[] => roots.filter(r => r[1] >= 0);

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

export const polynomialRoots: Widget = env => {
  const params = env.params;
  const start = ((params.coefficients as unknown[] | undefined) ?? [1, -3, 2]).map(String);
  let degree = Math.min(4, Math.max(1, start.length - 1));
  // The typed coefficients of every power, kept when the degree changes.
  const typed: string[] = Array.from({ length: 5 }, (_, power) => start[start.length - 1 - power] ?? (power === degree ? "1" : "0"));
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "2 / 1";

  // The polynomial with its boxes, and the calculation, in a box above the canvas.
  const box = document.createElement("div");
  box.className = "dict-figure__box dict-figure__worked dict-figure__worked--above";
  const head = document.createElement("div");
  head.className = "dict-figure__worked-head";
  const body = document.createElement("div");
  body.className = "dict-figure__worked-body";
  body.setAttribute("aria-live", "polite");
  const note = document.createElement("p");
  note.className = "dict-figure__note";
  note.hidden = true;
  box.append(head, body, note);
  // Above the canvas and its panel, outside the stage, whose labels are placed from the canvas's top-left corner.
  env.figure.querySelector(".dict-figure__body")!.before(box);

  const degreeMenu = document.createElement("select");
  degreeMenu.className = "dict-figure__field";
  degreeMenu.setAttribute("aria-label", "The degree of p");
  for (let d = 1; d <= 4; d++) degreeMenu.add(new Option(String(d), String(d), d === degree, d === degree));
  degreeMenu.addEventListener("change", () => { degree = Number(degreeMenu.value); build(); render(); });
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
  let coefs: number[] = [];
  function render() {
    fillTex(head, render);
    const parsed = parseCoefficients(fields.map(f => f.value));
    if ("bad" in parsed) {
      setHTML(body, "");
      setHTML(note, parsed.bad === 0 && parseEntry(fields[0].value)?.num === 0n
        ? `The coefficient of ${mathHTML(degree === 1 ? "x" : `x^{${degree}}`, render)} can't be 0 in a polynomial of degree ${degree}.`
        : "Type a number in each box, such as 3, −2, 0.5, or 1/3.");
      roots = [];
      coefs = [];
      env.redraw();
      return;
    }
    const work = rootLines(parsed);
    setHTML(body, `<p class="dict-figure__result">${mathHTML(`p(x) = ${polyTex(parsed)} = 0`, render)}</p>` + blocksHTML([{ left: work.left, lines: work.lines }], render));
    setHTML(note, degree >= 3 ? "The roots of a polynomial of degree 3 or 4 have formulas too, but they are long, so the figure finds these numerically." : "");
    roots = work.roots;
    coefs = parsed.map(toNumber);
    env.redraw();
  }
  render();

  return () => {
    const s = env.scene;
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    if (coefs.length === 0) { s.finish(); return; }
    const whole = canvasRect(s, 4);
    const gap = s.px(16);
    const titleH = s.px(16) * 1.6;
    const left: Rect = { x: whole.x, y: whole.y + titleH, w: (whole.w - gap) / 2, h: whole.h - titleH };
    const right: Rect = { x: whole.x + left.w + gap, y: whole.y + titleH, w: left.w, h: left.h };
    const titleFont = `bold ${s.px(13)}px system-ui, sans-serif`;
    s.ctx.textBaseline = "middle";
    s.haloText("Real roots, on the graph", left.x + left.w / 2, whole.y + titleH / 2, AXIS_COLOR, titleFont);
    s.haloText("All roots, in the complex plane", right.x + right.w / 2, whole.y + titleH / 2, AXIS_COLOR, titleFont);
    s.ctx.textBaseline = "alphabetic";

    // The graph: x from a little left of the leftmost root (or critical point) to a little right of the rightmost.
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
    for (const r of roots) if (r[1] === 0) graph.dot(r[0], 0, 6, REAL_COLOR);

    // The complex plane, with equal scales.
    const reach = Math.max(2, ...roots.map(r => Math.max(Math.abs(r[0]), Math.abs(r[1])))) * 1.25;
    const [cx, cy] = equalRanges([-reach, reach], [-reach, reach], right.w, right.h);
    const plane = new Plot2D(s, right, cx, cy);
    plane.axes({ names: [{ text: "Re", tex: "\\operatorname{Re}" }, { text: "Im", tex: "\\operatorname{Im}" }] });
    for (const r of roots) {
      plane.dot(r[0], r[1], 6, r[1] === 0 ? REAL_COLOR : COMPLEX_COLOR);
      // Beside the dot, where there is room (not above it, where the plot's title is).
      const [px, py] = plane.px(r[0], r[1]);
      s.labelAway({ text: complexTex(r), tex: complexTex(r) }, [[px, py, 1, 0.3], [px, py, -1, 0.3], [px, py, 1, -0.3], [px, py, -1, -0.3], [px, py, 0, 1]],
        r[1] === 0 ? REAL_COLOR : COMPLEX_COLOR, `${s.px(13)}px serif`, 5);
    }
    s.finish();
  };
};
