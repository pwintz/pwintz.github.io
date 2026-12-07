// ╭───────────────────────────────────────────────────────────────╮
// │        Probabilities as areas under a probability density       │
// ╰───────────────────────────────────────────────────────────────╯
// The density f of the standard normal distribution, with the area under it shaded.
//
// Params (all optional):
//   mode: "interval" (default): the reader drags a and b, and the shaded area from a to b is
//           P(a ≤ X ≤ b).
//         With `parameters: true`, sliders set the mean μ and the standard deviation σ, and the axes are
//           wide and tall enough for every choice, so that they stay put while the curve changes.
//         "cumulative": the reader drags x, and the shaded area to the left of x is
//           F(x) = P(X ≤ x). A second plot below shows the graph of the cumulative distribution
//           function F, with its height at x. The value of F(x) labels both the shaded area (at its
//           center) and the point (x, F(x)).

import { OKABE_ITO } from "../common/scene3d";
import { areaCentroid, normalCdf, normalPdf } from "./functions";
import { ABOVE, AREA_FONT, CURVE, HANDLE, dragEndpoints, drawEndpoint } from "./integral";
import { Plot2D, Rect, canvasRect } from "./plot2d";
import { Widget, addSlider, controlsAbove, fixed, mathLabel, showCalc, steadyFixedTex, texColor, showReadout } from "./widget";

const X_RANGE: [number, number] = [-3.6, 3.6];
const PDF_Y: [number, number] = [-0.05, 0.47];
// With sliders for μ and σ: room for μ from −2 to 2 and σ from 0.5 (the tallest curve, of height 0.80) to 2.
const MU_RANGE = { min: -2, max: 2, step: 0.1 };
const SIGMA_RANGE = { min: 0.5, max: 2, step: 0.1 };
const WIDE_X: [number, number] = [-6, 6];
const TALL_Y: [number, number] = [-0.09, 0.86];
const CDF_Y: [number, number] = [-0.12, 1.15];
const CDF_COLOR = OKABE_ITO.vermillion;

const AREA_COLOR = OKABE_ITO.blue;

/**
 * The center (centroid) of the region under the standard normal density f to the left of x:
 * its mean x-coordinate, ∫ t f(t) dt / F(x) = −f(x) / F(x), and its mean y-coordinate,
 * ∫ f(t)²/2 dt / F(x), where f(t)² = e^{−t²} / (2π) integrates to Φ(x√2) / (2√π).
 */
export function shadedCentroid(x: number): [number, number] {
  const F = normalCdf(x);
  return [-normalPdf(x) / F, normalCdf(x * Math.SQRT2) / (4 * Math.sqrt(Math.PI) * F)];
}

/**
 * A probability with two decimals, or with more (up to four) where two would round it to 0.00 or 1.00, which would
 * read as an impossible or a certain event.
 */
export function probabilityText(p: number): string {
  let digits = 2;
  while (digits < 4 && p > 0 && p < 1 && (Number(fixed(p, digits)) === 0 || Number(fixed(p, digits)) === 1)) digits++;
  return fixed(p, digits);
}

export const density: Widget = env => {
  const cumulative = env.params.mode === "cumulative";
  const adjustable = !cumulative && env.params.parameters === true;
  const xRange = adjustable ? WIDE_X : X_RANGE, pdfY = adjustable ? TALL_Y : PDF_Y;
  // On the wider axes of the sliders' version, a and b start farther apart, so that their labels don't overlap.
  const ends: Record<string, number> = cumulative ? { x: 0.5 } : adjustable ? { a: -2, b: 2 } : { a: -1, b: 1 };
  // The mean and the standard deviation (0 and 1 unless the sliders change them).
  let mu = 0, sigma = 1;
  const pdf = (x: number) => normalPdf((x - mu) / sigma) / sigma;
  const cdfAt = (x: number) => normalCdf((x - mu) / sigma);
  if (adjustable) {
    // Above the plot, which keeps the figure's whole width for the wide axis.
    controlsAbove(env);
    const slider = (name: string, range: { min: number; max: number; step: number }, get: () => number, set: (v: number) => void) => {
      const input = addSlider(env, "", { ...range, value: get() }, v => { set(v); label(); });
      const span = input.previousElementSibling as HTMLElement;
      const label = () => { span.innerHTML = mathLabel(`${name} = ${fixed(get(), 1)}`); };
      label();
    };
    slider("\\mu", MU_RANGE, () => mu, v => { mu = v; });
    slider("\\sigma", SIGMA_RANGE, () => sigma, v => { sigma = v; });
  }
  // The plot that maps the x-coordinate (both plots share it) and that the pointer can grab in.
  let span = new Plot2D(env.scene, { x: 0, y: 0, w: 1, h: 1 }, xRange, pdfY);
  dragEndpoints(env, () => span, ends, cumulative ? [] : ["a", "b"]);

  const graph = (plot: Plot2D, f: (x: number) => number, color: string) =>
    plot.path(Array.from({ length: 301 }, (_, i) => {
      const x = xRange[0] + ((xRange[1] - xRange[0]) * i) / 300;
      return [x, f(x)];
    }), color, 2.25, [], true);

  return () => {
    const s = env.scene;
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const whole = canvasRect(s, 4, env.calc);
    // In the cumulative mode, the density is on top and F below it, with a gap for the tick labels.
    const gap = s.px(14);
    const top: Rect = cumulative ? { ...whole, h: (whole.h - gap) * 0.5 } : whole;
    const plot = new Plot2D(s, top, xRange, pdfY);
    span = new Plot2D(s, whole, xRange, pdfY);
    // No tick labels where the labels of a and b (or x) go.
    plot.axes({ yStep: 0.1, names: [{ text: "x", tex: "x" }, { text: "y", tex: "y" }], clearOf: cumulative ? [ends.x] : [ends.a, ends.b] });

    if (!cumulative) {
      const { a, b } = ends;
      plot.clipped(() => {
        plot.areaUnder(pdf, a, b, ABOVE.fill);
        graph(plot, pdf, CURVE);
      });
      drawEndpoint(plot, a, "a", pdf(a), HANDLE, true);
      drawEndpoint(plot, b, "b", pdf(b), HANDLE, true);
      const fx = mu + 0.9 * sigma;
      plot.label({ text: "f", tex: "f" }, fx, pdf(fx), CURVE);
      const p = cdfAt(b) - cdfAt(a);
      // The probability in the shaded region (where it is wide enough), in the same color as in the calculation.
      const [cx, cy] = areaCentroid(pdf, a, b);
      const [px, py] = plot.px(cx, cy), [left] = plot.px(a, 0), [right] = plot.px(b, 0);
      s.ctx.font = s.font(AREA_FONT(s));
      if (right - left > s.ctx.measureText(probabilityText(p)).width + 6) {
        s.ctx.textBaseline = "middle";
        s.haloText(probabilityText(p), px, py, AREA_COLOR, AREA_FONT(s));
        s.ctx.textBaseline = "alphabetic";
      }
      s.finish();
      const [A, B] = [steadyFixedTex(a, ...xRange), steadyFixedTex(b, ...xRange)];
      const event = `P(${A} \\le X \\le ${B})`, integral = `\\displaystyle\\int_{${A}}^{${B}} f(x) \\, \\dx = ${texColor(AREA_COLOR, probabilityText(p))}`;
      showCalc(env, [`${event} = ${integral}`]);
      // The caption says what the drawing shows; a second sentence below the figure would split its text in two.
      showReadout(env, "");
      return;
    }

    const { x } = ends;
    const Fx = normalCdf(x);
    const bottom: Rect = { ...whole, y: top.y + top.h + gap, h: whole.h - top.h - gap };
    const cdf = new Plot2D(s, bottom, X_RANGE, CDF_Y);
    cdf.axes({ yStep: 0.5, names: [{ text: "x", tex: "x" }, { text: "y", tex: "y" }], clearOf: [x] });
    plot.clipped(() => {
      plot.areaUnder(normalPdf, X_RANGE[0], x, ABOVE.fill);
      graph(plot, normalPdf, CURVE);
    });
    cdf.clipped(() => {
      graph(cdf, normalCdf, CDF_COLOR);
      // The height of F at x, against the y-axis.
      cdf.segment([0, Fx], [x, Fx], CDF_COLOR, 1.25, [4, 3]);
    });
    // x, with its value, in both plots.
    drawEndpoint(plot, x, "x", normalPdf(x), HANDLE, true);
    drawEndpoint(cdf, x, "x", Fx, HANDLE, true);
    cdf.dot(x, Fx, 5, CDF_COLOR);
    // The names of the graphs first, so that the value's label below avoids them.
    plot.label({ text: "f", tex: "f" }, 2.1, normalPdf(2.1), CURVE);
    cdf.label({ text: "F", tex: "F" }, 2.6, normalCdf(2.6), CDF_COLOR, [[...cdf.px(2.6, normalCdf(2.6)), 0, -1] as [number, number, number, number]]);
    // F(x), as the shaded area (at its center) and as the height of the point (x, F(x)).
    const value = probabilityText(Fx);
    const font = AREA_FONT(s);
    const [cx, cy] = shadedCentroid(x);
    const [ax, ay] = plot.px(Math.max(cx, X_RANGE[0] + 0.45), cy);
    s.ctx.textBaseline = "middle";
    s.haloText(value, ax, ay, AREA_COLOR, font);
    s.ctx.textBaseline = "alphabetic";
    const [px, py] = cdf.px(x, Fx);
    s.labelAway(value, [[px, py, -0.6, -0.8], [px, py, 0.6, 0.8], [px, py, -1, 0], [px, py, 1, 0]], AREA_COLOR, font, 6);
    s.finish();
    const X = steadyFixedTex(x, ...X_RANGE);
    showCalc(env, [`F(${X}) = P(X \\le ${X}) = ${texColor(AREA_COLOR, value)}`], "bottom-right");
    showReadout(env, "");
  };
};
