// ╭───────────────────────────────────────────────────────────────╮
// │      Extremum seeking: finding the peak of an unknown map       │
// ╰───────────────────────────────────────────────────────────────╯
// Animated: an extremum seeking controller finding the maximum of a map y = J(θ) that it doesn't know, from
// measurements of y alone. The controller adds a small sinusoid (the dither) to its estimate θ̂, so that
// θ = θ̂ + a sin(ωt); removes the constant part of the measured y with a high-pass filter (η̇ = ω_h (y − η)); multiplies
// what is left by sin(ωt), which gives a number whose average is about (a/2) J′(θ̂); and integrates it:
//
//   dθ̂/dt = k (y − η) sin(ωt).
//
// On top, the graph of J (dashed gray, labeled as unknown to the controller), the measured point (θ, y) (blue), with a
// trail of the last two seconds, and the estimate θ̂ on the axis (vermillion); below, θ̂ (vermillion) and θ (blue, thin)
// over the last 20 seconds, with the maximizer θ* (dashed). Sliders set the dither's amplitude a and the gain k;
// a button starts θ̂ again from its start, and clicking the top plot starts it again from there; a button pauses.
//
// Params:
//   start:  θ̂ at the start (default −2).
//   a:      the dither's amplitude (default 0.5).
//   k:      the gain (default 4).

import { OKABE_ITO } from "../common/scene3d";
import { addAnimation } from "./animation";
import { Plot2D, Rect, AXIS_COLOR, canvasRect } from "./plot2d";
import { Widget, addButton, addSlider, fixed, mathLabel, showCalc, texColor } from "./widget";

/** The maximizer of the map, and the map: a parabola with its maximum 3 at θ* = 2. */
export const THETA_STAR = 2;
export const map = (theta: number) => 3 - 0.25 * (theta - THETA_STAR) ** 2;
/** The dither's angular frequency (one cycle per second) and the high-pass filter's corner. */
export const OMEGA = 2 * Math.PI, OMEGA_H = 1;

export interface EscState { t: number; thetaHat: number; eta: number }

/** One Euler step of length h of the controller and the high-pass filter, with the dither's amplitude a and gain k. */
export function escStep(x: EscState, h: number, a: number, k: number, J: (theta: number) => number = map): EscState {
  const theta = x.thetaHat + a * Math.sin(OMEGA * x.t);
  const y = J(theta);
  return {
    t: x.t + h,
    thetaHat: x.thetaHat + h * k * (y - x.eta) * Math.sin(OMEGA * x.t),
    eta: x.eta + h * OMEGA_H * (y - x.eta),
  };
}

/** Runs the controller for `duration` seconds with the step h. */
export function escRun(x: EscState, duration: number, h: number, a: number, k: number, J: (theta: number) => number = map): EscState {
  const n = Math.round(duration / h);
  for (let i = 0; i < n; i++) x = escStep(x, h, a, k, J);
  return x;
}

const MEASURE = OKABE_ITO.blue, ESTIMATE = OKABE_ITO.vermillion, MAP = "#9aa0a6";
const TH: [number, number] = [-3.5, 5.5], WINDOW = 20, H = 0.002;

export const extremumSeeking: Widget = env => {
  const p = env.params;
  const o = { a: Number(p.a ?? 0.5), k: Number(p.k ?? 4) };
  const start = Number(p.start ?? -2);
  const fresh = (thetaHat: number): EscState => ({ t: 0, thetaHat, eta: map(thetaHat) });
  let x = fresh(start);
  let history: [number, number, number][] = [[0, x.thetaHat, x.thetaHat]];
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "1 / 1";

  const slider = (tex: string, key: "a" | "k", min: number, max: number, step: number) => {
    const input = addSlider(env, "", { min, max, step, value: o[key] }, v => { o[key] = v; label(); });
    const span = input.previousElementSibling as HTMLElement;
    let shown = "";
    const label = () => {
      const text = `${tex} = ${fixed(o[key], 2)}`;
      if (text !== shown) { shown = text; span.innerHTML = mathLabel(text); }
    };
    label();
  };
  slider("a", "a", 0.1, 1.5, 0.05);
  slider("k", "k", 0.5, 8, 0.1);
  const restart = (thetaHat: number) => {
    x = fresh(thetaHat);
    history = [[0, x.thetaHat, x.thetaHat]];
    env.redraw();
  };
  addButton(env, "Restart", () => restart(start));
  addAnimation(env, dt => {
    const n = Math.round(dt / H);
    for (let i = 0; i < n; i++) {
      x = escStep(x, H, o.a, o.k);
      if (i % 10 === 0) history.push([x.t, x.thetaHat, x.thetaHat + o.a * Math.sin(OMEGA * x.t)]);
    }
    history = history.filter(([t]) => t >= x.t - WINDOW);
  });

  let top: Plot2D | null = null;
  env.canvas.addEventListener("pointerdown", e => {
    if (!top) return;
    const r = env.canvas.getBoundingClientRect();
    const px = e.clientX - r.left, py = e.clientY - r.top;
    const { rect } = top;
    if (px < rect.x || px > rect.x + rect.w || py < rect.y || py > rect.y + rect.h) return;
    const [theta] = top.fromPx(px, py);
    restart(Math.max(TH[0] + 0.5, Math.min(TH[1] - 0.5, theta)));
  });

  return () => {
    const s = env.scene;
    showCalc(env, [
      `${texColor(MEASURE, "\\theta")} = ${texColor(ESTIMATE, "\\hat{\\theta}")} + a \\sin(\\omega t)`,
      `\\dot{${texColor(ESTIMATE, "\\hat{\\theta}")}} = k \\, (${texColor(MEASURE, "y")} - \\eta) \\sin(\\omega t)`,
    ], "top-right");
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const whole = canvasRect(s, 4, env.calc);
    const title = s.px(14) * 1.5, gap = s.px(10);
    const room = whole.h - 2 * title - gap;
    const r1: Rect = { ...whole, y: whole.y + title, h: room * 0.55 };
    const r2: Rect = { ...whole, y: r1.y + r1.h + gap + title, h: room * 0.45 };
    const titleFont = `bold ${s.px(13)}px system-ui, sans-serif`;
    s.ctx.textBaseline = "middle";
    s.haloText("The measured output y = J(θ)", r1.x + 4, r1.y - title / 2, AXIS_COLOR, titleFont, "left");
    s.haloText("The estimate (orange) and the input θ (blue) over time", r2.x + 4, r2.y - title / 2, AXIS_COLOR, titleFont, "left");
    s.ctx.textBaseline = "alphabetic";

    const p1 = new Plot2D(s, r1, TH, [-3.8, 4]);
    top = p1;
    p1.axes({ xStep: 1, yStep: 2, names: [{ text: "θ", tex: "\\theta" }, { text: "y", tex: "y" }] });
    const n = 300;
    p1.clipped(() => {
      p1.path(Array.from({ length: n + 1 }, (_, i) => {
        const th = TH[0] + ((TH[1] - TH[0]) * i) / n;
        return [th, map(th)] as [number, number];
      }), MAP, 2, [6, 5], true);
    });
    s.ctx.textBaseline = "middle";
    const [lx, ly] = p1.px(5.3, map(5.3));
    s.haloText("J, unknown to the controller", lx, ly - s.px(14), MAP, `${s.px(12)}px system-ui, sans-serif`, "right");
    s.ctx.textBaseline = "alphabetic";
    p1.segment([THETA_STAR, -3.8], [THETA_STAR, 4], AXIS_COLOR, 1, [3, 4]);
    p1.label({ text: "θ*", tex: "\\theta^{\\ast}" }, THETA_STAR, 3.75, AXIS_COLOR, [[p1.px(THETA_STAR, 3.75)[0], p1.px(THETA_STAR, 3.75)[1], 1, 0], [p1.px(THETA_STAR, 3.75)[0], p1.px(THETA_STAR, 3.75)[1], -1, 0]]);
    // The trail of measured points over the last two seconds, fading.
    const recent = history.filter(([t]) => t >= x.t - 2);
    recent.forEach(([t, , th], i) => {
      if (i % 3 !== 0) return;
      const alpha = 0.15 + 0.5 * (1 - (x.t - t) / 2);
      s.ctx.globalAlpha = Math.max(0, alpha);
      p1.dot(th, map(th), 2.5, MEASURE);
    });
    s.ctx.globalAlpha = 1;
    const theta = x.thetaHat + o.a * Math.sin(OMEGA * x.t);
    p1.segment([theta, -3.8], [theta, map(theta)], MEASURE, 1, [2, 3]);
    p1.dot(theta, map(theta), 5.5, MEASURE);
    const [ex, ey] = p1.px(x.thetaHat, -3.8);
    s.ctx.fillStyle = ESTIMATE;
    s.ctx.beginPath();
    s.ctx.moveTo(ex, ey - s.px(12));
    s.ctx.lineTo(ex - s.px(7), ey);
    s.ctx.lineTo(ex + s.px(7), ey);
    s.ctx.closePath();
    s.ctx.fill();
    p1.label({ text: "θ̂", tex: "\\hat{\\theta}" }, x.thetaHat, -3.8, ESTIMATE, [[ex, ey - s.px(12), 0, -1], [ex, ey - s.px(6), 1, -0.4]]);

    const t1 = Math.max(WINDOW, x.t), t0 = t1 - WINDOW;
    const p2 = new Plot2D(s, r2, [t0, t1], TH);
    p2.axes({ xStep: 5, yStep: 2 });
    s.ctx.textBaseline = "bottom";
    s.haloText("t (s)", p2.rect.x + p2.rect.w - 4, p2.px(t0, 0)[1] - 4, AXIS_COLOR, `italic ${s.px(12)}px serif`, "right");
    s.ctx.textBaseline = "alphabetic";
    p2.segment([t0, THETA_STAR], [t1, THETA_STAR], AXIS_COLOR, 1, [3, 4]);
    p2.clipped(() => {
      p2.path(history.map(([t, , th]) => [t, th] as [number, number]), MEASURE, 1);
      p2.path(history.map(([t, hat]) => [t, hat] as [number, number]), ESTIMATE, 2.25);
    });
    s.finish();
  };
};
