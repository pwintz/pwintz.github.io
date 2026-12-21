// ╭───────────────────────────────────────────────────────────────╮
// │     A mass bobbing on a spring, and its height over time:       │
// │              the frequency f and the period T = 1/f              │
// ╰───────────────────────────────────────────────────────────────╯
// Animated. On the right, a mass hangs from a spring and bobs up and down. On the left, its height y over the last few
// seconds, drawn like a strip of paper moving past a pen: the pen (a dot at the plot's right edge) is level with the mass,
// joined to it by a dotted line, and the curve slides to the left as time passes. An arrow between two neighboring crests
// marks one period T (in orange); when a new crest appears, the arrow fades out of its old place and into the new one. Two sliders set the frequency f and the period T; moving one moves the other, since
// f = 1/T. The phase stays continuous when the frequency changes, so the mass never jumps. A box below the plot works out
// f = 1/T with the numbers.
//
// Params (all optional):
//   f:  the frequency at the start, in hertz (default 1; the slider goes from 0.5 to 2.5 Hz, so the period goes from
//       0.4 to 2 s).

import { OKABE_ITO, Scene } from "../common/scene3d";
import { addAnimation } from "./animation";
import { AXIS_COLOR, Plot2D, canvasRect } from "./plot2d";
import { FigureEnv, Widget, addSlider, controlsAbove, fixed, mathLabel, showCalc, steadyTex, texColor } from "./widget";

const MASS = OKABE_ITO.blue, PERIOD = OKABE_ITO.vermillion, INK = "#2f3542";
/** The length of time that the plot shows, in seconds: more than two of the longest periods, so two crests are always in view. */
export const WINDOW = 5;
export const F_RANGE = { min: 0.5, max: 2.5, step: 0.05 };
export const T_RANGE = { min: 1 / F_RANGE.max, max: 1 / F_RANGE.min, step: 0.05 };

/** The frequency at the start: the param `f`, within the slider's range (1 Hz if it is missing or not a number). */
export function startFrequency(f: unknown): number {
  const v = Number(f ?? 1);
  return Number.isFinite(v) && v > 0 ? Math.min(F_RANGE.max, Math.max(F_RANGE.min, v)) : 1;
}

/**
 * The height at the time s ≤ now of an oscillation that has completed `cycles` cycles at the time `now` at the frequency
 * f: cos(2π c), where c = cycles − f (now − s) is the number of cycles completed at the time s. Crests are where c is a
 * whole number.
 */
export const height = (cycles: number, f: number, now: number, s: number) => Math.cos(2 * Math.PI * (cycles - f * (now - s)));

/**
 * The time of the crest after k whole cycles (k ≤ cycles), for an oscillation that has completed `cycles` cycles at the
 * time `now` at the frequency f. The crest moves with the curve as time passes, even if the frequency changes.
 */
export const crestTime = (k: number, cycles: number, f: number, now: number) => now - (cycles - k) / f;

/** How long, in seconds, the period's arrow takes to fade out of its old place and into its new one. */
export const FADE = 0.35;

/**
 * The opacities of the period's arrow in its new place and in its old place, `age` seconds after it moved: the new one
 * fades in as the old one fades out.
 */
export function fadeOpacities(age: number): { incoming: number; outgoing: number } {
  const incoming = Math.min(1, Math.max(0, age / FADE));
  return { incoming, outgoing: 1 - incoming };
}

/**
 * The lines of TeX of the box: f = 1/T, then the numbers, with the period (symbol and value) in the color of its arrow.
 * The numbers keep the width of the widest the sliders give, so the box keeps its width as they move. In display
 * style, so the fractions are full size.
 */
export function frequencyLines(f: number, color = PERIOD): string[] {
  const T = texColor(color, "T");
  const tValue = texColor(color, `${steadyTex(fixed(1 / f, 2), "0.00")} \\text{ s}`);
  return [
    `\\displaystyle f = \\frac{1}{${T}} = \\frac{1}{${tValue}} = ${steadyTex(fixed(f, 2), "0.00")} \\text{ Hz}`,
  ];
}

/** A double-headed arrow from a to b (canvas pixels). */
function doubleArrow(s: Scene, a: [number, number], b: [number, number], color: string): void {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (len < 1) return;
  const ux = (b[0] - a[0]) / len, uy = (b[1] - a[1]) / len;
  const head = Math.min(s.px(9), len / 2), w = head * 0.55;
  const ctx = s.ctx;
  ctx.save();
  ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(a[0] + ux * head, a[1] + uy * head); ctx.lineTo(b[0] - ux * head, b[1] - uy * head); ctx.stroke();
  for (const [tip, d] of [[b, 1], [a, -1]] as [[number, number], number][]) {
    ctx.beginPath();
    ctx.moveTo(tip[0], tip[1]);
    ctx.lineTo(tip[0] - d * ux * head - uy * w, tip[1] - d * uy * head + ux * w);
    ctx.lineTo(tip[0] - d * ux * head + uy * w, tip[1] - d * uy * head - ux * w);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

/** A slider labeled with words and TeX that shows its value; returns the slider and a function that rewrites the label. */
function texSlider(env: FigureEnv, words: string, tex: (v: number) => string, o: { min: number; max: number; step: number; value: number }, input: (v: number) => void) {
  let shown = "";
  const show = (v: number) => {
    const t = tex(v);
    if (t !== shown) { shown = t; span.innerHTML = `${words} ${mathLabel(t)}`; }
  };
  const slider = addSlider(env, "", o, v => input(v));
  const span = slider.previousElementSibling as HTMLElement;
  show(o.value);
  return { slider, show };
}

export const oscillationFrequency: Widget = env => {
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "2 / 1";
  // The sliders go above the canvas, so that the strip of paper gets the figure's whole width.
  controlsAbove(env);
  let f = startFrequency(env.params.f);
  // The time (starting with a full window, so the time axis starts at 0) and the cycles completed so far, which go up by
  // f dt each step, so that a change of frequency changes the speed of the mass but not its place.
  let now = WINDOW, cycles = f * WINDOW;

  const fSlider = texSlider(env, "Frequency", v => `f = ${fixed(v, 2)} \\text{ Hz}`, { ...F_RANGE, value: f }, v => {
    f = v;
    tSlider.slider.value = String(1 / f);
    tSlider.show(1 / f);
    fSlider.show(f);
  });
  const tSlider = texSlider(env, "Period", v => `T = ${fixed(v, 2)} \\text{ s}`, { ...T_RANGE, value: 1 / f }, v => {
    f = 1 / v;
    fSlider.slider.value = String(f);
    fSlider.show(f);
    tSlider.show(v);
  });
  // The period's arrow spans the crests after `crest` − 1 and `crest` whole cycles, the latest two. When a new crest
  // appears, the arrow fades out of its old place (which keeps moving with the curve) and into the new one.
  let crest = Math.floor(cycles), age = FADE;
  addAnimation(env, dt => {
    now += dt;
    cycles += f * dt;
    age += dt;
    if (Math.floor(cycles) !== crest) { crest = Math.floor(cycles); age = 0; }
  });

  return () => {
    const s = env.scene;
    showCalc(env, frequencyLines(f), "bottom-left");
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const whole = canvasRect(s, 4, env.calc);
    // The plot on the left, and a strip for the spring and the mass on the right.
    const strip = Math.min(s.px(90), whole.w * 0.2);
    const plot = new Plot2D(s, { x: whole.x, y: whole.y, w: whole.w - strip, h: whole.h }, [now - WINDOW, now], [-1.7, 1.9]);
    plot.axes({ xStep: 1, yStep: 1, yTickLabels: false, names: [{ text: "t", tex: "t" }, { text: "y", tex: "y" }] });

    const n = 600;
    const pts = Array.from({ length: n + 1 }, (_, i) => {
      const t = now - WINDOW + (WINDOW * i) / n;
      return [t, height(cycles, f, now, t)] as [number, number];
    });
    const top = 1.45;
    plot.clipped(() => plot.path(pts, MASS, 2.25));
    // The period's arrow between the crests after k − 1 and k cycles, at the opacity `alpha`, with dashed lines up from
    // the crests to the arrow.
    const periodArrow = (k: number, alpha: number) => {
      if (alpha <= 0) return;
      const c0 = crestTime(k - 1, cycles, f, now), c1 = crestTime(k, cycles, f, now);
      const ctx = s.ctx;
      ctx.save();
      ctx.globalAlpha = alpha;
      plot.clipped(() => {
        plot.segment([c0, 1], [c0, top + 0.15], PERIOD, 1.25, [4, 3]);
        plot.segment([c1, 1], [c1, top + 0.15], PERIOD, 1.25, [4, 3]);
      });
      doubleArrow(s, plot.px(c0, top), plot.px(c1, top), PERIOD);
      ctx.restore();
      s.labelAway({ text: "T", tex: "T" }, [[...plot.px((c0 + c1) / 2, top), 0, -1]], PERIOD, `${s.px(16)}px serif`, 5, false, alpha);
    };
    const { incoming, outgoing } = fadeOpacities(age);
    periodArrow(crest - 1, outgoing);
    periodArrow(crest, incoming);

    // The pen, at the plot's right edge, level with the mass.
    const y = height(cycles, f, now, now);
    const [penX, penY] = plot.px(now, y);
    const ctx = s.ctx;
    // The spring hangs from a bar at the top of the strip, over the middle of the strip.
    const cx = penX + strip / 2 + s.px(4);
    const [, barY] = plot.px(now, 1.9);
    const r = s.px(11);
    ctx.save();
    ctx.strokeStyle = INK; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - strip * 0.3, barY); ctx.lineTo(cx + strip * 0.3, barY); ctx.stroke();
    // The spring: a zigzag from the bar to the top of the mass, stretched or squeezed as the mass moves.
    const coils = 10, end = penY - r, lead = s.px(6);
    ctx.lineWidth = 1.5; ctx.strokeStyle = AXIS_COLOR;
    ctx.beginPath(); ctx.moveTo(cx, barY); ctx.lineTo(cx, barY + lead);
    for (let k = 1; k < 2 * coils; k++) {
      const yy = barY + lead + ((end - lead - barY) * k) / (2 * coils);
      ctx.lineTo(cx + (k % 2 ? 1 : -1) * s.px(7), yy);
    }
    ctx.lineTo(cx, end); ctx.stroke();
    // A dotted line from the pen to the mass.
    ctx.setLineDash([2, 4]); ctx.strokeStyle = MASS; ctx.lineWidth = 1.25;
    ctx.beginPath(); ctx.moveTo(penX, penY); ctx.lineTo(cx - r, penY); ctx.stroke();
    ctx.restore();
    plot.dot(now, y, 4.5, MASS);
    ctx.save();
    ctx.fillStyle = MASS;
    ctx.beginPath(); ctx.arc(cx, penY, r, 0, 2 * Math.PI); ctx.fill();
    ctx.restore();
    s.finish();
  };
};
