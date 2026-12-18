// ╭───────────────────────────────────────────────────────────────╮
// │   Pfaffian constraints vs. linear constraints                   │
// ╰───────────────────────────────────────────────────────────────╯
// The plane of configurations q = (x, y) of a point, and one of three constraints, chosen with buttons:
//
//   linear:  the linear constraint x + y = 1 on the configuration. The allowed configurations are a line (blue), and the
//            point q, which the reader drags, stays on it.
//   circle:  the Pfaffian constraint x ẋ + y ẏ = 0 on the velocity. Every configuration is allowed, but at each q the
//            allowed velocities form a line through 0, perpendicular to the row A(q) = [x  y] (an arrow): short gray
//            segments show these lines at points of a grid, and the dashed circle through q is the path that the point
//            follows while it obeys the constraint.
//   slope:   the Pfaffian constraint ẋ + ẏ = 0, whose row A = [1  1] is the same at every q, so the allowed velocities
//            are parallel everywhere and the point moves along a line x + y = c: this Pfaffian constraint is also linear.
//
// At q, a double arrow shows the allowed velocities, and a box writes the constraint with the numbers of q.
//
// Params (all optional):
//   show:  "linear", "circle", "slope", or a list of them (buttons; default all three).
//   q:     the configuration at the start (default [1.2, 0.6]; projected onto the line for "linear").

import { OKABE_ITO } from "../common/scene3d";
import { enableDrag } from "../common/drag_points";
import { PLOT_COLORS } from "./function_plot";
import { Plot2D, canvasRect, equalRanges } from "./plot2d";
import { drawArrow } from "./plane_arrows";
import { Widget, addChoices, fixed, mathLabel, showCalc, showReadout, texColor, texHTML } from "./widget";

export type ConstraintId = "linear" | "circle" | "slope";
const IDS: ConstraintId[] = ["linear", "circle", "slope"];

/** The row A(q) of a Pfaffian constraint A(q) q̇ = 0 (for "linear", the row of its derivative ẋ + ẏ = 0). */
export function constraintRow(id: ConstraintId, q: [number, number]): [number, number] {
  return id === "circle" ? [q[0], q[1]] : [1, 1];
}

/** A unit vector along the allowed velocities at q (perpendicular to A(q)), or null where every velocity is allowed. */
export function allowedDirection(id: ConstraintId, q: [number, number]): [number, number] | null {
  const [a, b] = constraintRow(id, q);
  const n = Math.hypot(a, b);
  return n < 1e-9 ? null : [-b / n, a / n];
}

/** The closest point to q on the line x + y = 1. */
export const ontoLine = (q: [number, number]): [number, number] => {
  const d = (q[0] + q[1] - 1) / 2;
  return [q[0] - d, q[1] - d];
};

const ALLOWED = PLOT_COLORS[0], ROW = OKABE_ITO.vermillion, FIELD = "rgba(90, 110, 140, 0.45)", PATH = "#7a8088", Q = "#2f3542";
const LIM = 2.4;

export const pfaffianConstraint: Widget = env => {
  const p = env.params;
  const listed = (Array.isArray(p.show) ? p.show : p.show ? [p.show] : IDS).filter((v): v is ConstraintId => IDS.includes(v as ConstraintId));
  let id: ConstraintId = listed[0] ?? "linear";
  const start = ((p.q as number[] | undefined) ?? [1.2, 0.6]).map(Number) as [number, number];
  const q: [number, number] = id === "linear" ? ontoLine(start) : [...start];
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "1 / 1";
  const names: Record<ConstraintId, string> = {
    linear: "x + y = 1",
    circle: "x \\dot{x} + y \\dot{y} = 0",
    slope: "\\dot{x} + \\dot{y} = 0",
  };
  if (listed.length > 1) {
    // In the panel beside the canvas, so that the readout goes there too, under the buttons.
    env.controls.append(addChoices(env, "Constraint:", listed.map(c => [c, mathLabel(names[c])] as [ConstraintId, string]), id, v => {
      id = v;
      if (id === "linear") [q[0], q[1]] = ontoLine(q);
    }));
  }
  let plot: Plot2D | null = null;
  enableDrag(env.canvas, {
    pick: (x, y) => {
      if (!plot) return null;
      const [hx, hy] = plot.px(...q);
      return Math.hypot(x - hx, y - hy) <= 16 ? "q" : null;
    },
    move: (_t, x, y) => {
      if (!plot) return;
      const [a, b] = plot.fromPx(x, y);
      let next: [number, number] = [Math.max(-LIM, Math.min(LIM, a)), Math.max(-LIM, Math.min(LIM, b))];
      if (id === "linear") next = ontoLine(next);
      next = [Math.round(next[0] * 20) / 20, Math.round(next[1] * 20) / 20];
      if (id === "linear") next[1] = Math.round((1 - next[0]) * 100) / 100;
      [q[0], q[1]] = next;
      env.redraw();
    },
  });
  const T = (tex: string) => texHTML(env, tex);
  const n2 = (v: number) => fixed(v, 2).replace("−", "-");

  return () => {
    const s = env.scene;
    const [a, b] = constraintRow(id, q);
    const xs = texColor(Q, n2(q[0])), ys = texColor(Q, n2(q[1]));
    if (id === "linear") {
      showCalc(env, [`x + y = ${xs} + ${ys} = 1`], "top-left");
      showReadout(env, `A linear constraint on the configuration: ${T("q")} must stay on the line ${T("x + y = 1")}.`, "bottom-left");
    } else if (id === "circle") {
      showCalc(env, [
        `${texColor(ROW, "A(q)")} = \\begin{bmatrix} x & y \\end{bmatrix} = \\begin{bmatrix} ${xs} & ${ys} \\end{bmatrix}`,
        `${n2(a)} \\, \\dot{x} + ${n2(b)} \\, \\dot{y} = 0`.replace("+ -", "- "),
      ], "top-left");
      showReadout(env, `A Pfaffian constraint: linear in ${T("\\dot{q}")}, but its coefficients change with ${T("q")}.`, "bottom-left");
    } else {
      showCalc(env, [
        `${texColor(ROW, "A(q)")} = \\begin{bmatrix} 1 & 1 \\end{bmatrix}`,
        `\\dot{x} + \\dot{y} = 0 \\iff x + y = ${n2(q[0] + q[1])}`,
      ], "top-left");
      showReadout(env, `A Pfaffian constraint with constant coefficients, so it is also linear: ${T("x + y")} stays constant.`, "bottom-left");
    }

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const rect = canvasRect(s, 4);
    const [xr, yr] = equalRanges([-2.6, 2.6], [-2.6, 2.6], rect.w, rect.h);
    const pl = new Plot2D(s, rect, xr, yr);
    plot = pl;
    pl.axes({ xStep: 1, yStep: 1, names: ["x", "y"] });
    const far = 10;
    pl.clipped(() => {
      if (id === "linear") {
        pl.segment([-far, 1 + far], [far, 1 - far], ALLOWED, 3);
      } else {
        // The allowed directions at points of a grid.
        for (let i = -5; i <= 5; i++) {
          for (let j = -5; j <= 5; j++) {
            const g: [number, number] = [i * 0.5, j * 0.5];
            const d = allowedDirection(id, g);
            if (!d) continue;
            const h = 0.16;
            pl.segment([g[0] - h * d[0], g[1] - h * d[1]], [g[0] + h * d[0], g[1] + h * d[1]], FIELD, 1.5);
          }
        }
        // The path through q that obeys the constraint.
        if (id === "circle") {
          const r = Math.hypot(...q);
          pl.path(Array.from({ length: 181 }, (_, k) => [r * Math.cos((k * Math.PI) / 90), r * Math.sin((k * Math.PI) / 90)] as [number, number]), PATH, 1.5, [6, 5]);
        } else {
          const c = q[0] + q[1];
          pl.segment([-far, c + far], [far, c - far], PATH, 1.5, [6, 5]);
        }
      }
    });
    // At q: the allowed velocities, and the row A(q).
    const d = allowedDirection(id, q);
    if (d) {
      const L = 0.75;
      drawArrow(pl, q, [q[0] + L * d[0], q[1] + L * d[1]], ALLOWED, 2.5);
      drawArrow(pl, q, [q[0] - L * d[0], q[1] - L * d[1]], ALLOWED, 2.5);
      pl.label({ text: "q̇", tex: "\\dot{q}" }, q[0] + L * d[0], q[1] + L * d[1], ALLOWED);
    }
    if (id !== "linear" && Math.hypot(a, b) > 1e-9) {
      const k = 0.55 / Math.hypot(a, b);
      drawArrow(pl, q, [q[0] + k * a, q[1] + k * b], ROW, 2.5);
      pl.label({ text: "A(q)", tex: "A(q)" }, q[0] + k * a, q[1] + k * b, ROW);
    }
    pl.dot(q[0], q[1], 6, Q);
    pl.pointLabel({ text: "q", tex: "q" }, q[0], q[1], Q, 6, id === "linear" ? "ne" : "sw");
    s.finish();
  };
};
