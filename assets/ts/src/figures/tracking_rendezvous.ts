// ╭───────────────────────────────────────────────────────────────╮
// │      Tracking vs. rendezvous: following a target or meeting it  │
// ╰───────────────────────────────────────────────────────────────╯
// Animated: a target moves along a curved path in the plane (gray), and vehicles that start at rest away from it try to
// keep up with it.
//   - The tracking vehicle (blue) is steered by feedback on its error, u = a_T + k_p (p_T − p) + k_d (v_T − v), so the
//     distance to the target shrinks from the start and stays near zero.
//   - The rendezvous vehicle (orange) flies the path that meets the target at the final time t_f with the target's
//     velocity using the least effort ∫ |u|² dt: for a vehicle whose input is its acceleration, a cubic in time from
//     its start to the target's position at t_f. Before t_f it can be far from the target; after t_f it moves with the
//     target (docked).
// On top, the plane, with the target's path dashed, the paths so far, and arrows for the velocities; below, the distance
// from each vehicle to the target over time, with t_f marked. A key names the colors. The animation repeats.
//
//   - The intercepting vehicle (bluish green, with `show` listing "interception") flies the least-effort path that
//     reaches the target's position at t_f with any velocity, and then coasts on past the target.
//
// Params (all optional):
//   show:  the vehicles: a list of "tracking", "rendezvous", and "interception", or one of them, or "both" (default:
//          tracking and rendezvous).
//   t_f:   the time of the rendezvous and of the interception (default 7).

import { OKABE_ITO } from "../common/scene3d";
import { addAnimation } from "./animation";
import { Plot2D, Rect, AXIS_COLOR, canvasRect, equalRanges } from "./plot2d";
import { translucent } from "./plane_figure";
import { Widget, showKey } from "./widget";

export type Vec = [number, number];

/** The target's position, velocity, and acceleration at time t. */
export const target = (t: number): Vec => [-3 + 0.8 * t, 1.2 * Math.sin(0.6 * t)];
export const targetVelocity = (t: number): Vec => [0.8, 0.72 * Math.cos(0.6 * t)];
export const targetAcceleration = (t: number): Vec => [0, -0.432 * Math.sin(0.6 * t)];

/** Where both vehicles start, at rest, and the gains of the tracking controller. */
export const START: Vec = [0, -2.5];
export const KP = 1.5, KD = 2.5;
/** The time shown in one run of the animation. */
export const T_END = 11;

/** The tracking vehicle's positions at the times 0, h, 2h, …, T_END, from the feedback u = a_T + k_p e + k_d ė. */
export function trackingPath(h: number): Vec[] {
  let p: Vec = [...START], v: Vec = [0, 0];
  const out: Vec[] = [[...p]];
  const n = Math.round(T_END / h);
  for (let i = 0; i < n; i++) {
    const t = i * h, pt = target(t), vt = targetVelocity(t), at = targetAcceleration(t);
    const u: Vec = [0, 1].map(k => at[k] + KP * (pt[k] - p[k]) + KD * (vt[k] - v[k])) as Vec;
    // Semi-implicit Euler: the new velocity moves the position.
    v = [v[0] + h * u[0], v[1] + h * u[1]];
    p = [p[0] + h * v[0], p[1] + h * v[1]];
    out.push([...p]);
  }
  return out;
}

/**
 * The cubic in time from the position p0 with velocity v0 at time 0 to the position pf with velocity vf at time tf (the
 * least-effort path for a vehicle whose input is its acceleration), at time t: [position, velocity].
 */
export function cubicMeet(p0: Vec, v0: Vec, pf: Vec, vf: Vec, tf: number, t: number): [Vec, Vec] {
  const pos: number[] = [], vel: number[] = [];
  for (let k = 0; k < 2; k++) {
    const d = pf[k] - p0[k] - v0[k] * tf, dv = vf[k] - v0[k];
    const c2 = (3 * d - dv * tf) / tf ** 2, c3 = (dv * tf - 2 * d) / tf ** 3;
    pos.push(p0[k] + v0[k] * t + c2 * t ** 2 + c3 * t ** 3);
    vel.push(v0[k] + 2 * c2 * t + 3 * c3 * t ** 2);
  }
  return [pos as Vec, vel as Vec];
}

/**
 * The least-effort path from the position p0 with velocity v0 at time 0 to the position pf at time tf, with any velocity
 * there (so the acceleration is 0 at tf), at time t ≤ tf: [position, velocity].
 */
export function cubicReach(p0: Vec, v0: Vec, pf: Vec, tf: number, t: number): [Vec, Vec] {
  const pos: number[] = [], vel: number[] = [];
  for (let k = 0; k < 2; k++) {
    const d = pf[k] - p0[k] - v0[k] * tf;
    const c3 = -d / (2 * tf ** 3), c2 = -3 * c3 * tf;
    pos.push(p0[k] + v0[k] * t + c2 * t ** 2 + c3 * t ** 3);
    vel.push(v0[k] + 2 * c2 * t + 3 * c3 * t ** 2);
  }
  return [pos as Vec, vel as Vec];
}

/** The intercepting vehicle at time t: on the least-effort path to the target's position at tf, and then coasting on. */
export function interceptAt(t: number, tf: number): [Vec, Vec] {
  const [pf, vf] = cubicReach(START, [0, 0], target(tf), tf, tf);
  if (t >= tf) return [[pf[0] + vf[0] * (t - tf), pf[1] + vf[1] * (t - tf)], vf];
  return cubicReach(START, [0, 0], target(tf), tf, t);
}

/** The rendezvous vehicle at time t: on the cubic until tf, and then with the target. */
export function rendezvousAt(t: number, tf: number): [Vec, Vec] {
  if (t >= tf) return [target(t), targetVelocity(t)];
  return cubicMeet(START, [0, 0], target(tf), targetVelocity(tf), tf, t);
}

const TARGET = "#5f6368", PATH = "rgba(95, 99, 104, 0.55)";
const H = 0.01;
// The seconds that the animation rests at the end before it starts again.
const REST = 1.5;

interface Vehicle { name: string; color: string; at: (t: number) => [Vec, Vec]; until: number }

export const trackingRendezvous: Widget = env => {
  const p = env.params;
  const list = Array.isArray(p.show) ? p.show.map(String) : p.show === undefined || p.show === "both" ? ["tracking", "rendezvous"] : [String(p.show)];
  const tf = Math.min(T_END - 1, Math.max(1, Number(p.t_f ?? 7)));
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "5 / 6";
  const track = trackingPath(H);
  const step = (t: number) => Math.min(track.length - 1, Math.round(t / H));
  const all: Record<string, Vehicle> = {
    tracking: {
      name: "Tracking", color: OKABE_ITO.blue, until: T_END,
      at: t => {
        const i = Math.max(1, step(t));
        return [track[step(t)], [(track[i][0] - track[i - 1][0]) / H, (track[i][1] - track[i - 1][1]) / H]];
      },
    },
    rendezvous: { name: "Rendezvous", color: OKABE_ITO.vermillion, until: tf, at: t => rendezvousAt(t, tf) },
    interception: { name: "Interception", color: OKABE_ITO.bluishGreen, until: T_END, at: t => interceptAt(t, tf) },
  };
  const vehicles = list.filter(v => v in all).map(v => all[v]);
  const meets = list.includes("rendezvous") || list.includes("interception");
  const times = Array.from({ length: Math.round(T_END / 0.05) + 1 }, (_, i) => i * 0.05);
  const dist = (a: Vec, b: Vec) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const distances = vehicles.map(v => times.map(u => [u, dist(v.at(u)[0], target(u))] as Vec));
  // The top of the distance plot: a little above the largest distance.
  const big = 1.1 * Math.max(1, ...distances.flat().map(([, d]) => d));
  let clock = 0;
  addAnimation(env, dt => { clock = (clock + dt) % (T_END + REST); });

  return () => {
    const s = env.scene;
    const t = Math.min(clock, T_END);
    showKey(env, [{ symbol: "●", color: TARGET, label: "Target" }, ...vehicles.map(v => ({ symbol: "●", color: v.color, label: v.name }))], "top-right");

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    // The key goes over the empty top-right corner of the plane.
    const whole = canvasRect(s, 4);
    const title = s.px(14) * 1.5, gap = s.px(10);
    const room = whole.h - 2 * title - gap;
    const r1: Rect = { ...whole, y: whole.y + title, h: room * 0.6 };
    const r2: Rect = { ...whole, y: r1.y + r1.h + gap + title, h: room * 0.4 };
    const titleFont = `bold ${s.px(13)}px system-ui, sans-serif`;
    s.ctx.textBaseline = "middle";
    s.haloText("The plane", r1.x + 4, r1.y - title / 2, AXIS_COLOR, titleFont, "left");
    s.haloText("The distance to the target over time", r2.x + 4, r2.y - title / 2, AXIS_COLOR, titleFont, "left");
    s.ctx.textBaseline = "alphabetic";

    // ── The plane ──
    const [xr, yr] = equalRanges([-3.4, 6.2], [-3, 3.2], r1.w, r1.h);
    const p1 = new Plot2D(s, r1, xr, yr);
    p1.axes({ xStep: 1, yStep: 1 });
    const path = (f: (u: number) => Vec, t0: number, t1: number): Vec[] => {
      const n = Math.max(1, Math.ceil((t1 - t0) / 0.05));
      return Array.from({ length: n + 1 }, (_, i) => f(t0 + ((t1 - t0) * i) / n));
    };
    const arrow = (from: Vec, v: Vec, color: string) => {
      const to: Vec = [from[0] + 0.6 * v[0], from[1] + 0.6 * v[1]];
      const [ax, ay] = p1.px(...from), [bx, by] = p1.px(...to);
      const len = Math.hypot(bx - ax, by - ay);
      if (len < 4) return;
      p1.segment(from, to, color, 2);
      const ux = (bx - ax) / len, uy = (by - ay) / len, head = s.px(8);
      s.ctx.fillStyle = color;
      s.ctx.beginPath();
      s.ctx.moveTo(bx + ux * 2, by + uy * 2);
      s.ctx.lineTo(bx - ux * head - uy * head * 0.5, by - uy * head + ux * head * 0.5);
      s.ctx.lineTo(bx - ux * head + uy * head * 0.5, by - uy * head - ux * head * 0.5);
      s.ctx.closePath();
      s.ctx.fill();
    };
    p1.clipped(() => {
      p1.path(path(target, 0, T_END), PATH, 1.5, [6, 5]);
      if (meets) {
        // Where the meeting will be.
        const [mx, my] = p1.px(...target(tf));
        s.ctx.strokeStyle = TARGET;
        s.ctx.lineWidth = 1.5;
        s.ctx.setLineDash([3, 3]);
        s.ctx.beginPath();
        s.ctx.arc(mx, my, s.px(10), 0, 2 * Math.PI);
        s.ctx.stroke();
        s.ctx.setLineDash([]);
      }
      for (const v of vehicles) p1.path(path(u => v.at(u)[0], 0, Math.min(t, v.until)), v.color, 2.25);
    });
    const pt = target(t);
    arrow(pt, targetVelocity(t), TARGET);
    for (const v of vehicles) arrow(...v.at(t), v.color);
    p1.dot(pt[0], pt[1], 7, TARGET);
    for (const v of vehicles) {
      const [q] = v.at(t);
      p1.dot(q[0], q[1], 5.5, v.color);
    }

    // ── The distance over time ──
    const p2 = new Plot2D(s, r2, [0, T_END], [-0.2, big]);
    p2.axes({ xStep: 1, yStep: 1 });
    s.ctx.textBaseline = "bottom";
    s.haloText("t", p2.rect.x + p2.rect.w - 4, p2.px(0, 0)[1] - 4, AXIS_COLOR, `italic ${s.px(13)}px serif`, "right");
    s.ctx.textBaseline = "alphabetic";
    if (meets) {
      p2.segment([tf, -0.2], [tf, big], TARGET, 1.25, [4, 4]);
      p2.label({ text: "t_f", tex: "t_f" }, tf, big, TARGET, [[...p2.px(tf, big), 1, 0.6]], 4);
    }
    p2.clipped(() => {
      vehicles.forEach((v, i) => {
        p2.path(distances[i], translucent(v.color, 0.25), 1.5);
        p2.path(distances[i].filter(([u]) => u <= t + 1e-9), v.color, 2.25);
      });
    });
    p2.segment([t, -0.2], [t, big], AXIS_COLOR, 1);
    s.finish();
  };
};
