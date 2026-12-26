// ╭───────────────────────────────────────────────────────────────╮
// │   Electric current: charge passing a cross-section of a wire    │
// ╰───────────────────────────────────────────────────────────────╯
// Animated: charges, as dots, moving along a wire through a cross-section (dashed), with an arrow above the wire for the
// direction of the current. A box below counts the charge Q that has passed the cross-section in the time t since the
// count started, and works out I = Q/t. Buttons above choose the charges that move: positive charges, which move in the
// direction of the current, or electrons, which move against it (each electron that passes to the left counts as
// positive charge passing to the right). A slider sets the speed of the charges. Changing either starts the count over.
// A button over the canvas pauses the animation.
//
// Params (all optional):
//   carriers:  positive (default) or electrons.
//   speed:     the speed of the charges at the start, from 0.2 to 2 (default 1).

import { DARK_RED, OKABE_ITO, SUM_VIOLET } from "../common/scene3d";
import { addAnimation } from "./animation";
import { arrowhead, begin2D } from "./kit";
import { Plot2D, canvasRect } from "./plot2d";
import { Widget, addChoices, addControlGroup, addSlider, controlsAbove, fixed, showCalc, showKey, steadyTex } from "./widget";

/** The wire's length, the place of the cross-section, and the charge of each dot (in coulombs). */
export const WIRE_LENGTH = 12, CROSS_SECTION = 6, DOT_CHARGE = 0.5;

/**
 * The charge that passes the cross-section at `xc` to the right (in the direction of the current) when a dot with charge
 * `q` moves from x0 to x1 (with no wrapping): q when it passes to the right, −q when it passes to the left, 0 otherwise.
 * An electron (q < 0) that passes to the left counts as positive charge passing to the right.
 */
export function chargePassed(x0: number, x1: number, xc: number, q: number): number {
  if (x0 < xc && x1 >= xc) return q;
  if (x0 >= xc && x1 < xc) return -q;
  return 0;
}

/** The dots' places along the wire at the start: three lanes, about one unit apart, a little jittered. */
function startPlaces(): [number, number][] {
  const out: [number, number][] = [];
  for (const [lane, y] of [-0.45, 0, 0.45].entries()) {
    for (let x = 0.2 + lane * 0.33; x < WIRE_LENGTH; x += 1) out.push([x + 0.2 * (Math.random() - 0.5), y + 0.1 * (Math.random() - 0.5)]);
  }
  return out;
}

const POSITIVE = OKABE_ITO.vermillion, ELECTRON = OKABE_ITO.blue, WIRE_FILL = "rgba(95, 99, 104, 0.08)", WIRE_EDGE = "rgba(95, 99, 104, 0.55)";

export const electricCurrent: Widget = env => {
  const p = env.params;
  let carriers: "positive" | "electrons" = p.carriers === "electrons" ? "electrons" : "positive";
  let speed = Math.min(2, Math.max(0.2, Number(p.speed ?? 1)));
  const dots = startPlaces();
  let q = 0, t = 0;
  const restart = () => { q = 0; t = 0; };
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "2 / 1";

  controlsAbove(env);
  const g = addControlGroup(env, "Moving charges");
  const row = addChoices(env, "", [["positive", "positive charges"], ["electrons", "electrons (negative)"]], carriers, v => { carriers = v as typeof carriers; restart(); });
  row.classList.add("dict-figure__choices--full-size");
  row.querySelector(".dict-figure__choices-label")?.remove();
  g.append(row);
  const sg = addControlGroup(env, "Speed of the charges");
  const slider = addSlider(env, "", { min: 0.2, max: 2, step: 0.1, value: speed }, v => { speed = v; restart(); });
  slider.previousElementSibling?.remove();
  sg.append(slider.parentElement!);

  addAnimation(env, dt => {
    const sign = carriers === "positive" ? 1 : -1, charge = sign * DOT_CHARGE;
    for (const d of dots) {
      const x0 = d[0], x1 = x0 + sign * speed * dt;
      q += chargePassed(x0, x1, CROSS_SECTION, charge);
      d[0] = ((x1 % WIRE_LENGTH) + WIRE_LENGTH) % WIRE_LENGTH;
    }
    t += dt;
  }, "bottom-right");

  return () => {
    const s = begin2D(env);
    const positive = carriers === "positive";
    const color = positive ? POSITIVE : ELECTRON;
    const qTex = steadyTex(fixed(q, 1), "00.0"), tTex = steadyTex(fixed(t, 1), "00.0");
    showCalc(env, [t < 0.5
      ? `\\displaystyle I = \\frac{Q}{t} = \\frac{${qTex} \\text{ C}}{${tTex} \\text{ s}} = \\ ?`
      : `\\displaystyle I = \\frac{Q}{t} = \\frac{${qTex} \\text{ C}}{${tTex} \\text{ s}} \\approx ${steadyTex(fixed(q / t, 2), "0.00")} \\text{ A}`,
    ], "bottom-left");
    showKey(env, [
      { symbol: "●", color, label: positive ? `positive charge, ${DOT_CHARGE} C` : `electrons, −${DOT_CHARGE} C` },
      { symbol: "→", color: DARK_RED, label: "direction of the current" },
    ], "top-right");
    const rect = canvasRect(s, 4, env.calc, env.key);
    const pl = new Plot2D(s, rect, [0, WIRE_LENGTH], [-1.8, 1.9]);
    const ctx = s.ctx;
    // The wire, the cross-section, and the arrow for the current's direction.
    pl.polygon([[0, -0.75], [WIRE_LENGTH, -0.75], [WIRE_LENGTH, 0.75], [0, 0.75]], WIRE_FILL);
    pl.segment([0, 0.75], [WIRE_LENGTH, 0.75], WIRE_EDGE, 2);
    pl.segment([0, -0.75], [WIRE_LENGTH, -0.75], WIRE_EDGE, 2);
    const r = Math.max(5, Math.min(9, (pl.px(0.3, 0)[0] - pl.px(0, 0)[0]) * 0.9));
    for (const [x, y] of dots) {
      const [cx, cy] = pl.px(x, y);
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, 2 * Math.PI);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = Math.max(1.5, r * 0.25);
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.5, cy);
      ctx.lineTo(cx + r * 0.5, cy);
      if (positive) { ctx.moveTo(cx, cy - r * 0.5); ctx.lineTo(cx, cy + r * 0.5); }
      ctx.stroke();
    }
    pl.segment([CROSS_SECTION, -1.05], [CROSS_SECTION, 1.05], SUM_VIOLET, 2.5, [7, 5]);
    pl.label({ text: "cross-section", tex: "\\text{cross-section}" }, CROSS_SECTION, -1.05, SUM_VIOLET, [[...pl.px(CROSS_SECTION, -1.05), 0, 1]]);
    const [a, b] = [pl.px(CROSS_SECTION - 2.2, 1.35), pl.px(CROSS_SECTION + 2.2, 1.35)];
    ctx.strokeStyle = DARK_RED;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(...a);
    ctx.lineTo(b[0] - s.px(8), b[1]);
    ctx.stroke();
    arrowhead(ctx, a, b, DARK_RED, s.px(16));
    pl.label({ text: "I", tex: "I" }, CROSS_SECTION, 1.35, DARK_RED, [[...pl.px(CROSS_SECTION, 1.35), 0, -1]]);
    s.finish();
  };
};
