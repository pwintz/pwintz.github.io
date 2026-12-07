// ╭───────────────────────────────────────────────────────────────╮
// │   Scaling by several factors, and by their geometric mean      │
// ╰───────────────────────────────────────────────────────────────╯
// Two bar charts side by side, on one scale. In the left one (blue), the bars have the heights 1, x₁, x₁x₂, …,
// x₁x₂⋯xₙ: each bar is the one before it scaled by the next factor, written on an arrow from the top of one to the top
// of the next. In the right one (vermillion), the bars have the heights 1, g, g², …, gⁿ, where g is the geometric mean
// of the factors: each bar is the one before it scaled by g. Beside the last bar of each chart, an arrow from the
// height 1 to the top gives the cumulative ratio, x₁x₂⋯xₙ = gⁿ, the same in both; a dashed line joins the two last bars.
// The reader drags the tops of the blue bars up and down to change the factors (they snap to multiples of `snap`), and
// chooses n in a menu. A box works out the product, g, and gⁿ.
//
// Params:
//   data:        the factors at the start (default [2, 9, 1.5]).
//   range:       the smallest and the largest height of a bar (default [0.5, 32]); a bar can't be dragged so far
//                that a product leaves this range.
//   snap:        the step that the factors snap to (default 0.5).
//   max_factor:  the largest factor (default 16).
//   max_n:       the most factors in the menu for n (default 4).

import { enableDrag } from "../common/drag_points";
import { OKABE_ITO, tickLabel, ticks } from "../common/scene3d";
import { Fraction, mul, parseEntry, reduce } from "../matrix/fraction";
import { exactRoot, exactTex, productTex, roundedTex, toNumber } from "./exact";
import { AXIS_COLOR, GRID_COLOR, Plot2D, canvasRect, stepFor } from "./plot2d";
import { HoverTips, Widget, addSelect, mathLabel, showCalc, showKey, snapDecimals, steadyTex, texColor, texHTML, showReadout } from "./widget";

// The factors, which the reader drags, in blue; the geometric mean in vermillion (the order of the color guide).
const FACTOR = OKABE_ITO.blue, MEAN = OKABE_ITO.vermillion;
const INK = "#3c4043";

// ⋘──────── The arithmetic (exported for the tests) ────────⋙

/** The products so far: 1, x₁, x₁x₂, …, x₁x₂⋯xₙ. */
export function partialProducts(xs: number[]): number[] {
  const out = [1];
  for (const x of xs) out.push(out[out.length - 1] * x);
  return out;
}

/** The geometric mean of positive numbers. */
export const geometricMean = (xs: number[]) => Math.exp(xs.reduce((a, x) => a + Math.log(x), 0) / xs.length);

/**
 * The new value of the factor `xs[k]` when the reader drags the k-th product (the dot after its hop) to `target`: the
 * multiple of `snap` (at least `snap`) nearest target / (the product before it), among those that keep every product
 * from x₁ on (the later ones move with it) within [lo, hi], up to `maxFactor`. When no multiple of `snap` does, the factor stays.
 */
export function dragFactor(xs: number[], k: number, target: number, lo: number, hi: number, snap: number, maxFactor = Infinity): number {
  const before = partialProducts(xs)[k];
  // The products after the k-th, as multiples of it.
  let r = 1, minR = 1, maxR = 1;
  for (let i = k + 1; i < xs.length; i++) {
    r *= xs[i];
    minR = Math.min(minR, r);
    maxR = Math.max(maxR, r);
  }
  const eps = 1e-9;
  const fMin = Math.max(snap, lo / minR / before), fMax = Math.min(maxFactor, hi / maxR / before);
  let f = Math.round(target / before / snap) * snap;
  if (f > fMax + eps) f = Math.floor(fMax / snap + eps) * snap;
  if (f < fMin - eps) f = Math.ceil(fMin / snap - eps) * snap;
  if (f < fMin - eps || f > fMax + eps) return xs[k];
  return Number(f.toFixed(snapDecimals(snap)));
}

/** A factor (a short decimal) as an exact fraction. */
export const exactFactor = (x: number): Fraction => reduce(parseEntry(String(Number(x.toFixed(6))))!);

/** The root sign for an n-th root, with nothing written for n = 2. */
const rootOf = (n: number, t: string) => (n === 2 ? `\\sqrt{${t}}` : `\\sqrt[${n}]{${t}}`);

/**
 * The calculations of the box, one TeX line each: the product of the factors, the geometric mean g as the n-th root of
 * the product, and gⁿ, which is the product again. The factors are written by `factor` and g by `mean` (in their
 * colors in the figure). With `room`, each factor keeps the width of `room` and the product the width of
 * `productRoom` where something follows it, so that the lines hold still while the reader drags (see `steadyTex`).
 */
export function scalingCalc(
  xs: number[], factor: (t: string) => string = t => t, mean: (t: string) => string = t => t,
  room?: { factor: string; product: string },
): string[] {
  const n = xs.length;
  const fs = xs.map(exactFactor);
  const p = fs.reduce(mul, { num: 1n, den: 1n });
  const names = xs.map((_, i) => factor(`x_{${i + 1}}`)).join(" ");
  const steadyFactor = (t: string) => (room ? steadyTex(t, room.factor) : t);
  // productTex writes 2(9)(1.5); each number in it goes in the factors' color.
  const values = productTex(fs).replace(/[\d.]+/g, t => factor(steadyFactor(t)));
  const pTex = exactTex(p);
  const pMid = room ? steadyTex(pTex, room.product) : pTex;
  const root = exactRoot(p, n);
  const g = mean("g"), gn = `${mean("g")}^{${n}}`;
  const gValue = root ? `= ${mean(exactTex(root))}` : `\\approx ${mean(roundedTex(toNumber(p) ** (1 / n)))}`;
  const power = root
    ? `${root.den === 1n ? mean(exactTex(root)) : `\\left(${mean(exactTex(root))}\\right)`}^{${n}}`
    : `(${rootOf(n, pTex)})^{${n}}`;
  return [
    `${names} = ${values} = ${pTex}`,
    `${g} = ${rootOf(n, names)} = ${rootOf(n, pMid)} ${gValue}`,
    `${gn} = ${power} = ${pTex}`,
  ];
}


// ⋘──────── The figure ────────⋙

export const geometricScaling: Widget = env => {
  const p = env.params;
  const xs = (Array.isArray(p.data) ? p.data : [2, 9, 1.5]).map(Number);
  const [lo, hi] = (Array.isArray(p.range) ? p.range : [0.5, 32]).map(Number);
  const snap = Number(p.snap ?? 0.5), maxN = Math.max(2, Number(p.max_n ?? 4)), maxFactor = Number(p.max_factor ?? 16);
  // Room above the tallest bar for the arrows between the bars and their labels.
  const yRange: [number, number] = [0, hi * 1.3];
  const layout = () => chartLayout(xs.length);
  let plot = new Plot2D(env.scene, { x: 0, y: 0, w: 1, h: 1 }, layout().xRange, yRange);

  addSelect(env, mathLabel("n ="),
    Array.from({ length: maxN - 1 }, (_, i): [string, string] => [String(i + 2), String(i + 2)]), String(xs.length),
    v => {
      const n = Number(v);
      while (xs.length > n) xs.pop();
      // A new factor is 2 when the products stay in the range, and else as near 2 as they allow.
      while (xs.length < n) {
        xs.push(1);
        xs[xs.length - 1] = dragFactor(xs, xs.length - 1, partialProducts(xs)[xs.length - 1] * 2, lo, hi, snap, maxFactor);
      }
    });
  const hint = document.createElement("p");
  hint.className = "dict-figure__note dict-figure__hint";
  hint.textContent = "Drag the tops of the blue bars up and down to change the factors.";
  // The key goes in the panel too: the box of calculations takes the top of the canvas.
  env.controls.append(hint, env.key);

  // The blue bars after the first can be dragged by their tops (or anywhere along them).
  enableDrag<number>(env.canvas, {
    pick: (px, py) => {
      const { left } = layout(), half = BAR / 2;
      const products = partialProducts(xs);
      for (let k = 1; k < products.length; k++) {
        const [x0, top] = plot.px(left(k) - half, products[k]), [x1, bottom] = plot.px(left(k) + half, 0);
        if (px >= x0 - 4 && px <= x1 + 4 && py >= top - 14 && py <= bottom) return k - 1;
      }
      return null;
    },
    move: (k, _px, py) => {
      const next = dragFactor(xs, k, plot.fromPx(0, py)[1], lo, hi, snap, maxFactor);
      if (next === xs[k]) return;
      xs[k] = next;
      env.redraw();
    },
  });
  const tips = new HoverTips(env, 14);

  return () => {
    const s = env.scene, n = xs.length;
    const subs = Array.from({ length: n }, (_, i) => `x_{${i + 1}}`).join(", ");
    showCalc(env, scalingCalc(xs, t => texColor(FACTOR, t), t => texColor(MEAN, t)), "top-left");
    showKey(env, [
      { symbol: "■", color: FACTOR, label: `scaled by ${texHTML(env, subs)} in turn` },
      { symbol: "■", color: MEAN, label: `scaled by ${texHTML(env, "g")} each time` },
    ]);
    showReadout(env, "");
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const ctx = s.ctx;
    const tickFont = `${s.px(13)}px system-ui, sans-serif`;
    const rect = canvasRect(s, 4, env.calc);
    // Room on the left for the heights, and below the bars for their names.
    const leftRoom = s.px(13) * 2.2, bottomRoom = s.px(16) * 2;
    const { xRange, left, right } = layout();
    plot = new Plot2D(s, { x: rect.x + leftRoom, y: rect.y, w: rect.w - leftRoom, h: rect.h - bottomRoom }, xRange, yRange);
    tips.clear();

    // The heights, as grid lines across both charts.
    const step = stepFor(hi);
    ctx.textBaseline = "middle";
    for (const t of ticks(0, hi, step)) {
      plot.segment([xRange[0], t], [xRange[1], t], GRID_COLOR, 1);
      const [x, y] = plot.px(xRange[0], t);
      s.haloText(tickLabel(t, step), x - 5, y, AXIS_COLOR, tickFont, "right");
    }
    ctx.textBaseline = "alphabetic";
    plot.segment([xRange[0], 0], [xRange[1], 0], AXIS_COLOR, 1.5);

    const products = partialProducts(xs);
    const g = geometricMean(xs);
    const powers = products.map((_, k) => g ** k);
    const exactProduct = xs.map(exactFactor).reduce(mul, { num: 1n, den: 1n });
    const root = exactRoot(exactProduct, n);
    const productLabel = `\\times ${exactTex(exactProduct)}`;

    // The bars, with their heights below them.
    const bars = (heights: number[], at: (k: number) => number, color: string, fill: string, name: (k: number) => string) => {
      heights.forEach((h, k) => {
        const x = at(k);
        plot.polygon([[x - BAR / 2, 0], [x + BAR / 2, 0], [x + BAR / 2, h], [x - BAR / 2, h]], fill, color, 2);
        const [bx, by] = plot.px(x, 0);
        s.labelAway({ text: name(k), tex: name(k) }, [[bx, by, 0, 1]], color, `${s.px(15)}px serif`, 4);
      });
    };
    // (The names x₁x₂⋯ would be wider than the bars: they are in the tips and the caption.)
    const exactProducts = products.map((_, k) => xs.slice(0, k).map(exactFactor).reduce(mul, { num: 1n, den: 1n }));
    bars(products, left, FACTOR, FACTOR_FILL, k => exactTex(exactProducts[k]));
    // The powers of g by name, since their values are often long decimals (the values are in the tips).
    bars(powers, right, MEAN, MEAN_FILL, k => (k === 0 ? "1" : k === 1 ? "g" : `g^{${k}}`));

    // The last bars have the same height.
    plot.segment([left(n) + BAR / 2, products[n]], [right(n) - BAR / 2, products[n]], INK, 1.5, [5, 4]);
    s.avoidSegment(...plot.px(left(n) + BAR / 2, products[n]), ...plot.px(right(n) - BAR / 2, products[n]));

    // The ratio of each bar to the one before it, on an arrow from top to top.
    for (let k = 1; k <= n; k++) {
      ratioArrow(plot, [left(k - 1), products[k - 1]], [left(k), products[k]], FACTOR, `\\times ${exactTex(exactFactor(xs[k - 1]))}`);
      ratioArrow(plot, [right(k - 1), powers[k - 1]], [right(k), powers[k]], MEAN, "\\times g");
    }
    // The cumulative ratio, beside each chart: from the height 1 up (or down) to the last bar's top.
    for (const [x, at] of [[left(n) + CUMULATIVE, left], [right(n) + CUMULATIVE, right]] as const) {
      plot.segment([at(0) - BAR / 2, 1], [x, 1], INK, 1, [2, 3]);
      cumulativeArrow(plot, x, 1, products[n], productLabel);
    }

    products.slice(1).forEach((v, i) => {
      const [x, y] = plot.px(left(i + 1), v);
      const names = Array.from({ length: i + 1 }, (_, j) => `x<sub>${j + 1}</sub>`).join("");
      tips.add(x, y, `${names} = ${formatValue(v)}`);
    });
    powers.slice(1).forEach((v, i) => {
      const [x, y] = plot.px(right(i + 1), v);
      tips.add(x, y, `g${i > 0 ? `<sup>${i + 1}</sup>` : ""} ${i + 1 === n || root ? "=" : "≈"} ${formatValue(v)}`);
    });
    s.finish();
    tips.update();
  };
};

/** The width of a bar, in the plot's units (one bar per unit), and the gap from the last bar to the cumulative arrow. */
const BAR = 0.58, CUMULATIVE = 0.65;
const FACTOR_FILL = "rgba(0, 114, 178, 0.22)", MEAN_FILL = "rgba(213, 94, 0, 0.2)";

/**
 * Where the bars of the two charts go, for n factors: the k-th bar of the left chart at left(k) = k, and of the right
 * chart at right(k), after the cumulative arrow of the left chart and a gap; and the plot's range across.
 */
export function chartLayout(n: number): { xRange: [number, number]; left: (k: number) => number; right: (k: number) => number } {
  const offset = n + 2.6;
  return { xRange: [-0.55, offset + n + 1.9], left: k => k, right: k => offset + k };
}

/** A value in a tip: up to 3 decimals, without zeros at the end. */
const formatValue = (v: number) => String(Number(v.toFixed(3)));

/** An arrowhead with its tip at (x, y), pointing in the direction (dx, dy) (a unit vector). */
function arrowhead(ctx: CanvasRenderingContext2D, x: number, y: number, dx: number, dy: number, size: number): void {
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x - dx * size - dy * size * 0.45, y - dy * size + dx * size * 0.45);
  ctx.lineTo(x - dx * size + dy * size * 0.45, y - dy * size - dx * size * 0.45);
  ctx.closePath();
  ctx.fill();
}

/** An arc from the top of one bar (a, in plot units) to the top of the next (b), over both, with the label above it. */
function ratioArrow(plot: Plot2D, a: [number, number], b: [number, number], color: string, tex: string): void {
  const s = plot.scene, ctx = s.ctx;
  const gap = 4;
  const [ax, ay0] = plot.px(...a), [bx, by0] = plot.px(...b);
  const ay = ay0 - gap, by = by0 - gap;
  // A quadratic curve whose control point is high enough that the curve clears both ends by `rise`.
  const rise = s.px(18);
  const cx = (ax + bx) / 2, cy = 2 * (Math.min(ay, by) - rise) - (ay + by) / 2;
  const at = (u: number): [number, number] => [
    (1 - u) ** 2 * ax + 2 * u * (1 - u) * cx + u * u * bx,
    (1 - u) ** 2 * ay + 2 * u * (1 - u) * cy + u * u * by,
  ];
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(ax, ay);
  let last: [number, number] = [ax, ay];
  const end = 0.93;
  for (let i = 1; i <= 24; i++) {
    const pt = at((end * i) / 24);
    ctx.lineTo(...pt);
    s.avoidSegment(last[0], last[1], pt[0], pt[1]);
    last = pt;
  }
  ctx.stroke();
  ctx.lineCap = "butt";
  const len = Math.hypot(bx - last[0], by - last[1]);
  arrowhead(ctx, bx, by, (bx - last[0]) / len, (by - last[1]) / len, s.px(9));
  // On the outside of the arc, at its middle: away from the middle of the chord.
  const [tx, ty] = at(0.5);
  const ox = tx - (ax + bx) / 2, oy = ty - (ay + by) / 2, ol = Math.hypot(ox, oy) || 1;
  const out: [number, number, number, number] = [tx, ty, ox / ol, oy / ol];
  // Farther out along the same direction, or above, when a label is already there.
  const far = (d: number): [number, number, number, number] => [tx + (ox / ol) * d, ty + (oy / ol) * d, ox / ol, oy / ol];
  const anchors = [out, [tx, ty, 0, -1], [tx, ty, -0.7, -0.7], [tx, ty, 0.7, -0.7], far(s.px(14)), far(s.px(28))] as [number, number, number, number][];
  s.labelAway({ text: tex.replace("\\times ", "×"), tex }, anchors, color, `${s.px(16)}px serif`, 3);
}

/** A vertical arrow at x from the height `from` to the height `to`, with the label to its right. */
function cumulativeArrow(plot: Plot2D, x: number, from: number, to: number, tex: string): void {
  const s = plot.scene, ctx = s.ctx;
  const [px, y0] = plot.px(x, from), [, y1] = plot.px(x, to);
  ctx.strokeStyle = INK;
  ctx.fillStyle = INK;
  ctx.lineWidth = 2;
  if (Math.abs(y1 - y0) > 2) {
    const dir = Math.sign(y1 - y0), head = Math.min(s.px(9), Math.abs(y1 - y0) * 0.6);
    plot.ctx.beginPath();
    plot.ctx.moveTo(px, y0);
    plot.ctx.lineTo(px, y1 - dir * head * 0.8);
    plot.ctx.stroke();
    arrowhead(ctx, px, y1, 0, dir, head);
    s.avoidSegment(px, y0, px, y1);
  }
  const my = (y0 + y1) / 2;
  s.labelAway({ text: tex.replace("\\times ", "×"), tex }, [[px, my, 1, 0], [px, my, -1, 0]], INK, `${s.px(16)}px serif`, 4);
}
