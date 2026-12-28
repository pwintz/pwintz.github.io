// ╭───────────────────────────────────────────────────────────────╮
// │   A Poincaré map: where the solution from x₀ next crosses Σ      │
// ╰───────────────────────────────────────────────────────────────╯
// The vector field of ṙ = s r (1 − r²)/10, θ̇ = 1 (in polar coordinates), whose periodic orbit γ is the unit circle,
// a Poincaré section Σ (a segment from the origin, which the reader turns by dragging it), and a point x₀ of Σ, which
// the reader drags along Σ. An animation draws the solution φ(t, x₀) and marks where it crosses Σ: x₁ = P(x₀),
// x₂ = P(x₁), and so on, approaching the point x* where γ crosses Σ, or moving away from it. Buttons choose s: 1, so that
// solutions spiral toward γ; −1, so that they spiral away from it; or 0, so that every circle about the origin is a
// periodic orbit. A key names γ, Σ, and φ, and the box at the bottom says whether γ is asymptotically stable, from the
// slope P′(x*) = e^(−2πs/5) of the Poincaré map at its fixed point x*.
//
// Params (all optional):
//   system:  in (default), out, or circles: s = 1, −1, or 0.
//   x0:      the distance from the origin to x₀ (default 0.2).
//   angle:   the angle of Σ, in degrees (default 0).

import { enableDrag } from "../common/drag_points";
import { addAnimation } from "./animation";
import { PLOT_COLORS } from "./function_plot";
import { Pt } from "./geometry";
import { drawField } from "./hyperbolic_equilibrium";
import { avoidDot, avoidPath, begin2D, clamp, readoutBand, showVerdict, verdictHTML } from "./kit";
import { Plot2D, canvasRect, equalRanges } from "./plot2d";
import { Widget, addChoices, fixed, mathLabel, pointGap, showKey, texHTML } from "./widget";

export type PoincareSystem = "in" | "out" | "circles";
export const SIGN: Record<PoincareSystem, number> = { in: 1, out: -1, circles: 0 };

/** The distance from the origin at the time t of the solution from distance r0, or Infinity once it has escaped. */
export function radiusAt(s: number, r0: number, t: number): number {
  if (s === 0) return r0;
  // With u = 1/r², the equation is u′ = −(s/5)(u − 1).
  const u = 1 + (1 / (r0 * r0) - 1) * Math.exp((-s * t) / 5);
  return u > 0 ? 1 / Math.sqrt(u) : Infinity;
}

/** The Poincaré map on a ray from the origin, as a map of distances: one turn takes the time 2π. */
export const poincare = (s: number, r: number) => radiusAt(s, r, 2 * Math.PI);

/** The slope P′(x*) of the Poincaré map at the fixed point x* (distance 1). */
export const slopeAtFixedPoint = (s: number) => Math.exp((-2 * Math.PI * s) / 5);

/** The conclusion: whether γ is asymptotically stable, and why. */
export function conclusion(s: number): { yes: boolean; html: string } {
  const slope = `<i>P</i>′(<i>x</i>*)&nbsp;=&nbsp;${fixed(slopeAtFixedPoint(s))}`;
  if (s > 0) return { yes: true, html: `γ is asymptotically stable: ${slope}&nbsp;&lt;&nbsp;1, so <i>P</i> pulls the points of Σ near <i>x</i>* toward <i>x</i>*.` };
  if (s < 0) return { yes: false, html: `γ isn't asymptotically stable: ${slope}&nbsp;&gt;&nbsp;1, so <i>P</i> pushes the points of Σ near <i>x</i>* away from <i>x</i>*.` };
  return { yes: false, html: "γ is stable, but not asymptotically stable: <i>P</i>(<i>x</i>) = <i>x</i> for every <i>x</i> of Σ, so nearby solutions don't approach γ." };
}

const TURNS = 4, SPEED = 2.6, HOLD = 1.6, SIGMA = 1.7;
const BLUE = PLOT_COLORS[0], ORANGE = PLOT_COLORS[1], GREEN = PLOT_COLORS[2];
const HINT = "Drag <i>x</i><sub>0</sub> or Σ.";

export const poincareMap: Widget = env => {
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "1 / 1";
  const p0 = env.params;
  let system: PoincareSystem = p0.system === "out" || p0.system === "circles" ? p0.system : "in";
  let r0 = Number(p0.x0 ?? 0.2), angle = (Number(p0.angle ?? 0) * Math.PI) / 180;
  // The animation's time: the solution's time, which runs through TURNS turns, and then a pause before it starts again.
  let time = 0, dragged = false;
  const restart = () => { time = 0; };
  const field = (q: Pt): Pt => {
    const [x, y] = q, g = (SIGN[system] * (1 - x * x - y * y)) / 10;
    return [x * g - y, y * g + x];
  };
  addChoices(env, `With ${mathLabel("\\dot{\\theta} = 1")}:`, [
    ["in", mathLabel("\\dot{r} = r (1 - r^2) / 10")],
    ["out", mathLabel("\\dot{r} = -r (1 - r^2) / 10")],
    ["circles", mathLabel("\\dot{r} = 0")],
  ], system, v => { system = v; restart(); });
  const animation = addAnimation(env, dt => {
    time += dt * SPEED;
    if (time > TURNS * 2 * Math.PI + HOLD * SPEED) restart();
  }, "top-left");

  let plot: Plot2D | null = null;
  const dir = (): Pt => [Math.cos(angle), Math.sin(angle)];
  enableDrag<"x0" | "sigma">(env.canvas, {
    pick: (px, py) => {
      if (!plot) return null;
      const [dx, dy] = dir(), [ax, ay] = plot.px(r0 * dx, r0 * dy);
      if (Math.hypot(px - ax, py - ay) < 14) return "x0";
      // Anywhere along Σ, away from x₀, turns it.
      const [ox, oy] = plot.px(0, 0), [ex, ey] = plot.px(SIGMA * dx, SIGMA * dy);
      const t = clamp(((px - ox) * (ex - ox) + (py - oy) * (ey - oy)) / ((ex - ox) ** 2 + (ey - oy) ** 2), 0, 1);
      return t > 0.15 && Math.hypot(px - (ox + t * (ex - ox)), py - (oy + t * (ey - oy))) < 10 ? "sigma" : null;
    },
    move: (k, px, py) => {
      if (!plot) return;
      const [x, y] = plot.fromPx(px, py);
      if (k === "x0") {
        const [dx, dy] = dir();
        r0 = clamp(Math.round((x * dx + y * dy) * 100) / 100, 0.05, SIGMA - 0.05);
      } else angle = Math.round((Math.atan2(y, x) * 180) / Math.PI / 5) * 5 * (Math.PI / 180);
      dragged = true;
      restart();
      env.redraw();
    },
  });

  return () => {
    const s = SIGN[system], [dx, dy] = dir();
    const T = (tex: string) => texHTML(env, tex);
    showKey(env, [
      { line: "dashed", color: GREEN, label: `${T("\\gamma")}: the periodic orbit` },
      { line: "solid", color: ORANGE, label: `${T("\\Sigma")}: the Poincaré section` },
      { line: "solid", color: BLUE, label: `${T("\\varphi(t, x_0)")}: the solution from ${T("x_0")}` },
    ], "top-right");
    const verdict = conclusion(s);
    showVerdict(env, verdict.yes, verdict.html, dragged ? "" : HINT);

    const sc = begin2D(env), rect = canvasRect(sc, 4, env.key);
    rect.h -= readoutBand(env, [1, -1, 0].flatMap(v => [verdictHTML(conclusion(v).html, HINT), verdictHTML(conclusion(v).html)]));
    const [xr, yr] = equalRanges([-1.85, 1.85], [-1.85, 1.85], rect.w, rect.h);
    const p = (plot = new Plot2D(sc, rect, xr, yr));
    p.axes();
    drawField(p, field);
    // γ, and the circle of every other periodic orbit (none, unless s = 0).
    const circle = (r: number) => Array.from({ length: 181 }, (_, k): [number, number] => [r * Math.cos((k * Math.PI) / 90), r * Math.sin((k * Math.PI) / 90)]);
    p.clipped(() => p.path(circle(1), GREEN, 2.5, [8, 6]));
    avoidPath(sc, circle(1).filter((_, k) => k % 6 === 0).map(q => p.px(...q)));
    // The solution so far, and where it is now: all of it, when the animation hasn't run (such as for readers who ask
    // for reduced motion).
    const tNow = animation.paused() && time === 0 ? TURNS * 2 * Math.PI : Math.min(time, TURNS * 2 * Math.PI), pts: [number, number][] = [];
    for (let k = 0; k <= 400; k++) {
      const t = (tNow * k) / 400, r = radiusAt(s, r0, t);
      if (!Number.isFinite(r) || r > 3) break;
      pts.push([r * Math.cos(angle + t), r * Math.sin(angle + t)]);
    }
    p.clipped(() => p.path(pts, BLUE, 2.25));
    avoidPath(sc, pts.filter((_, k) => k % 8 === 0).map(q => p.px(...q)));
    // Σ, and its point x* on γ.
    p.segment([0, 0], [SIGMA * dx, SIGMA * dy], ORANGE, 3);
    avoidPath(sc, [p.px(0, 0), p.px(SIGMA * dx, SIGMA * dy)]);
    p.dot(dx, dy, 5, GREEN, true);
    // The crossings of Σ so far: x₁ = P(x₀), x₂ = P(x₁), …
    const side = (k: number) => (k % 2 === 0 ? 1 : -1);
    const normalAnchors = (q: Pt, k: number): [number, number, number, number][] => {
      const [qx, qy] = p.px(...q), nx = -dy * side(k), ny = -dx * side(k);
      return [[qx, qy, nx, ny], [qx, qy, -nx, -ny]];
    };
    for (let k = 1; k <= TURNS && 2 * Math.PI * k <= tNow + 1e-9; k++) {
      const r = radiusAt(s, r0, 2 * Math.PI * k);
      if (!Number.isFinite(r) || r > SIGMA) break;
      p.dot(r * dx, r * dy, 4.5, ORANGE);
      avoidDot(sc, ...p.px(r * dx, r * dy), 5);
      if (k <= 3 && Math.abs(r - r0) > 0.06) p.label({ text: `x${k}`, tex: `x_${k}` }, r * dx, r * dy, ORANGE, normalAnchors([r * dx, r * dy], k), pointGap(sc, 4.5));
    }
    if (pts.length) {
      const [mx, my] = pts[pts.length - 1];
      if (tNow > 0) p.dot(mx, my, 5, BLUE);
    }
    p.dot(r0 * dx, r0 * dy, 6.5, BLUE);
    avoidDot(sc, ...p.px(r0 * dx, r0 * dy), 6.5);
    p.label({ text: "x0", tex: "x_0" }, r0 * dx, r0 * dy, BLUE, normalAnchors([r0 * dx, r0 * dy], 0), pointGap(sc, 6.5));
    p.label({ text: "x*", tex: "x^{\\ast}" }, dx, dy, GREEN, normalAnchors([dx, dy], 1).reverse(), pointGap(sc, 5));
    const [sx, sy] = p.px(SIGMA * dx, SIGMA * dy);
    p.label({ text: "Σ", tex: "\\Sigma" }, SIGMA * dx, SIGMA * dy, ORANGE, [[sx, sy, dx, -dy], [sx, sy, -dy, -dx]], 6);
    const [gx, gy] = p.px(Math.cos(angle + 2.4), Math.sin(angle + 2.4));
    p.label({ text: "γ", tex: "\\gamma" }, Math.cos(angle + 2.4), Math.sin(angle + 2.4), GREEN,
      [[gx, gy, -Math.cos(angle + 2.4), Math.sin(angle + 2.4)], [gx, gy, Math.cos(angle + 2.4), -Math.sin(angle + 2.4)]], 6);
    sc.finish();
  };
};
