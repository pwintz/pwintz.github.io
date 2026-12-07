// ╭───────────────────────────────────────────────────────────────╮
// │   Snell's law: a ray of light bending at a boundary            │
// ╰───────────────────────────────────────────────────────────────╯
// Two materials meet along a horizontal boundary: the one above has the index of refraction n₁, and the one below n₂
// (menus beside the canvas choose them: air, water, glass, or diamond). The reader drags the start of a ray of light
// in the upper material, which sets its angle θ₁ from the normal (the dashed vertical line). Where the ray meets the
// boundary, part of it reflects (faintly, at the same angle) and the rest refracts into the lower material at the angle
// θ₂ given by Snell's law, n₁ sin θ₁ = n₂ sin θ₂, which a box works out. When n₁ > n₂ and θ₁ is past the critical
// angle θ_c (sin θ_c = n₂ / n₁), there is no angle θ₂: no light refracts, and all of it reflects (total internal
// reflection), as the box says.
//
// Params:
//   top, bottom:  the materials above and below: air, water, glass, or diamond (default air and water).
//   angle:        θ₁ at the start, in degrees (default 40).

import { OKABE_ITO } from "../common/scene3d";
import { Plot2D, canvasRect, equalRanges } from "./plot2d";
import { drawArrow } from "./plane_arrows";
import { enableDrag } from "../common/drag_points";
import { Widget, addSelect, showCalc, steadyTex, texColor, showReadout } from "./widget";

export const MATERIALS: Record<string, number> = { air: 1.0, water: 1.33, glass: 1.5, diamond: 2.42 };
const RAY = OKABE_ITO.orange, REFRACTED = OKABE_ITO.vermillion, REFLECTED = "rgba(230, 159, 0, 0.45)", ANGLE = OKABE_ITO.bluishGreen;
const TOP_FILL = "rgba(86, 180, 233, 0.06)", BOTTOM_FILL = "rgba(86, 180, 233, 0.22)";

const deg = (r: number) => (r * 180) / Math.PI;
const rad = (d: number) => (d * Math.PI) / 180;

/** θ₂ in degrees from Snell's law, or null when the light reflects totally. */
export function refractedAngle(n1: number, n2: number, theta1Deg: number): number | null {
  const s = (n1 / n2) * Math.sin(rad(theta1Deg));
  return s > 1 + 1e-12 ? null : deg(Math.asin(Math.min(1, s)));
}

/** The critical angle in degrees, or null when n₁ ≤ n₂ (when every ray refracts). */
export const criticalAngle = (n1: number, n2: number) => (n1 > n2 ? deg(Math.asin(n2 / n1)) : null);

const n2t = (n: number) => n.toFixed(2);

/** The lines of TeX that work out θ₂ (or show that there is none, and give the critical angle). */
export function snellLines(n1: number, n2: number, theta1Deg: number): string[] {
  const t1 = Math.round(theta1Deg);
  const ratio = (n1 / n2) * Math.sin(rad(theta1Deg));
  // From Snell's law, n₁ sin θ₁ = n₂ sin θ₂.
  // Fractions as a/b, so that the lines are all of one height and don't touch. θ₁ keeps room for 2 digits.
  const lines = ["\\sin \\theta_2 = (n_1 / n_2) \\sin \\theta_1", `\\phantom{\\sin \\theta_2} = (${n2t(n1)} / ${n2t(n2)}) \\sin ${steadyTex(String(t1), "88")}^{\\circ} = ${ratio.toFixed(2)}`];
  const t2 = refractedAngle(n1, n2, theta1Deg);
  if (t2 === null) {
    lines.push(`${ratio.toFixed(2)} > 1, \\text{ so no angle } \\theta_2 \\text{ works}`);
    lines.push(`\\theta_c = \\arcsin(n_2 / n_1) = ${criticalAngle(n1, n2)!.toFixed(1)}^{\\circ}`);
  } else {
    lines.push(`\\theta_2 = ${t2.toFixed(1)}^{\\circ}`);
    const c = criticalAngle(n1, n2);
    lines.push(c === null
      ? `n_2 \\ge n_1, \\text{ so every ray refracts}`
      : `\\theta_c = \\arcsin(n_2 / n_1) = ${c.toFixed(1)}^{\\circ} > \\theta_1`);
  }
  return lines;
}

export const refraction: Widget = env => {
  const p = env.params;
  const names = Object.keys(MATERIALS);
  let top = names.includes(String(p.top)) ? String(p.top) : "air";
  let bottom = names.includes(String(p.bottom)) ? String(p.bottom) : "water";
  let theta1 = Number(p.angle ?? 40);
  // Square, unless the page sets the shape: the box of calculations takes the top of the canvas, beside the controls.
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "1 / 1";
  const options = names.map(n => [n, `${n} (${n2t(MATERIALS[n])})`] as [string, string]);
  addSelect(env, "Above:", options, top, v => { top = v; });
  addSelect(env, "Below:", options, bottom, v => { bottom = v; });
  let plot = new Plot2D(env.scene, { x: 0, y: 0, w: 1, h: 1 }, [-2, 2], [-2, 2]);
  // The ray starts on a circle of radius 1.6 around the point where it meets the boundary.
  const R = 1.6;
  const start = (): [number, number] => [-R * Math.sin(rad(theta1)), R * Math.cos(rad(theta1))];
  enableDrag(env.canvas, {
    pick: (x, y) => {
      const [sx, sy] = plot.px(...start());
      return Math.hypot(x - sx, y - sy) <= 18 ? "ray" : null;
    },
    move: (_t, x, y) => {
      const [a, b] = plot.fromPx(x, y);
      // The angle from the normal, from 0° to 89°, on the left of it.
      const next = Math.round(Math.max(0, Math.min(89, deg(Math.atan2(-a, Math.max(0.01, b))))));
      if (next !== theta1) { theta1 = next; env.redraw(); }
    },
  });

  return () => {
    const s = env.scene;
    const n1 = MATERIALS[top], n2 = MATERIALS[bottom];
    const t2 = refractedAngle(n1, n2, theta1);
    showCalc(env, snellLines(n1, n2, theta1).map((l, i) => (i >= 2 ? texColor(REFRACTED, l) : l)), "top-left");
    showReadout(env, t2 === null ? "Total internal reflection: all of the light reflects." : "");

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    // The box has four lines, each with the same kind of math, whether or not the light reflects totally, so it keeps
    // its height, and the plot below it doesn't move while the ray is dragged past the critical angle.
    const rect = canvasRect(s, 4, env.calc);
    const [ex, ey] = equalRanges([-2, 2], [-1.9, 1.9], rect.w, rect.h);
    plot = new Plot2D(s, rect, ex, ey);
    // The two materials, the boundary, and the normal.
    plot.polygon([[ex[0], 0], [ex[1], 0], [ex[1], ey[1]], [ex[0], ey[1]]], TOP_FILL);
    plot.polygon([[ex[0], 0], [ex[1], 0], [ex[1], ey[0]], [ex[0], ey[0]]], BOTTOM_FILL);
    plot.segment([ex[0], 0], [ex[1], 0], "#5f6368", 1.5);
    plot.segment([0, ey[0]], [0, ey[1]], "#5f6368", 1.25, [5, 5]);
    const font = `${s.px(14)}px system-ui, sans-serif`;
    s.ctx.textBaseline = "top";
    const [lx, ly] = plot.px(ex[1], 0);
    s.haloText(`${top}, n₁ = ${n2t(n1)}`, lx - 6, ly - s.px(14) * 1.4, "#5f6368", font, "right");
    s.haloText(`${bottom}, n₂ = ${n2t(n2)}`, lx - 6, ly + 6, "#5f6368", font, "right");
    s.ctx.textBaseline = "alphabetic";
    // The rays: in, reflected, and refracted (unless the light reflects totally).
    const a = start();
    drawArrow(plot, a, [0, 0], RAY, 3);
    const reflectedWidth = t2 === null ? 3 : 1.75;
    drawArrow(plot, [0, 0], [-a[0], a[1]], t2 === null ? RAY : REFLECTED, reflectedWidth);
    if (t2 !== null) drawArrow(plot, [0, 0], [R * Math.sin(rad(t2)), -R * Math.cos(rad(t2))], REFRACTED, 3);
    // The angles from the normal.
    const arc = (from: number, to: number, r: number) => plot.path(Array.from({ length: 31 }, (_, i) => {
      const t = rad(from + ((to - from) * i) / 30);
      return [r * Math.cos(t), r * Math.sin(t)] as [number, number];
    }), ANGLE, 2);
    if (theta1 > 0) {
      arc(90, 90 + theta1, 0.5);
      plot.label({ text: "θ₁", tex: "\\theta_1" }, 0.55 * Math.cos(rad(90 + theta1 / 2)), 0.55 * Math.sin(rad(90 + theta1 / 2)), ANGLE);
    }
    if (t2 !== null && t2 > 0) {
      arc(-90, -90 + t2, 0.5);
      plot.label({ text: "θ₂", tex: "\\theta_2" }, 0.55 * Math.cos(rad(-90 + t2 / 2)), 0.55 * Math.sin(rad(-90 + t2 / 2)), ANGLE);
    }
    plot.dot(a[0], a[1], 6, RAY);
    s.finish();
  };
};
