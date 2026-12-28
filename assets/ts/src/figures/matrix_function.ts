// ╭───────────────────────────────────────────────────────────────╮
// │     A matrix-valued function of t: its entries and its value     │
// ╰───────────────────────────────────────────────────────────────╯
// The graphs of the entries of a matrix function A(t) against t (each different formula once), and, for a 2 × 2 matrix,
// the graphs of its real eigenvalues (dashed). The reader picks a time t with a slider or by dragging on the plot; a
// vertical line marks it, with a dot on each graph, and a box over the top of the plot shows the matrix A(t) as an
// array, each entry in the color of its graph, and its eigenvalues. The key goes at the bottom, so that the two boxes
// fit on a narrow canvas.
//
// Params:
//   t:           the range of t (default [0, 6.3]).
//   y:           the range of the vertical axis (default: fit to the graphs).
//   matrix:      the entries, as formulas in t (see ./expression.ts), row by row, such as
//                [["1 + (sin(t))^2", "-sin(t) cos(t)"], ["-sin(t) cos(t)", "1 + (cos(t))^2"]].
//   tex:         (optional) the entries in TeX, row by row, for the key, such as [["1 + \sin^2 t", …], …].
//   graph:       (optional) the entries to graph, as [row, column] from 0 (default: all of them).
//   name:        the matrix's name (TeX, default A).
//   at:          the time shown first (default: a third of the way along).
//   eigenvalues: false to leave out the eigenvalues of a 2 × 2 matrix (default true).

import { enableDrag } from "../common/drag_points";
import { Fn, parseFormula } from "./expression";
import { PLOT_COLORS } from "./function_plot";
import { eigenvalues2 } from "./hyperbolic_equilibrium";
import { Plot2D, canvasRect } from "./plot2d";
import {
  KeyEntry, Widget, addSlider, fixed, mathLabel, showCalc, showKey, steadyFixedTex, texColor, texHTML,
} from "./widget";

/** The entries of a matrix that share a formula: their places [row, column], in order, and the formula. */
export interface EntryGroup { formula: string; places: [number, number][] }

/**
 * The different formulas among the entries (in the order they first appear, row by row), each with the places of the
 * entries that have it, among the places `only` (default: every place).
 */
export function entryGroups(matrix: string[][], only?: [number, number][]): EntryGroup[] {
  const groups: EntryGroup[] = [];
  matrix.forEach((row, i) => row.forEach((src, j) => {
    if (only && !only.some(([r, c]) => r === i && c === j)) return;
    const formula = String(src).replace(/\s+/g, " ").trim();
    const g = groups.find(x => x.formula === formula);
    if (g) g.places.push([i, j]);
    else groups.push({ formula, places: [[i, j]] });
  }));
  return groups;
}

/** The name of an entry, such as a_{12}(t), for a matrix named A (the lowercase letter, then the row and column from 1). */
export const entryName = (name: string, [i, j]: [number, number], v = "t") => `${name.toLowerCase()}_{${i + 1}${j + 1}}(${v})`;

/** The real eigenvalues of a 2 × 2 matrix, the larger first, or null when they are not real. */
export function realEigenvalues(m: number[][]): [number, number] | null {
  const e = eigenvalues2([[m[0][0], m[0][1]], [m[1][0], m[1][1]]]);
  return e.real ? e.values : null;
}

export const matrixFunction: Widget = env => {
  const p = env.params;
  const tRange = ((p.t as number[] | undefined) ?? [0, 6.3]).map(Number) as [number, number];
  const srcs = ((p.matrix as unknown[][] | undefined) ?? [["1", "0"], ["0", "1"]]).map(row => row.map(String));
  const texs = p.tex as string[][] | undefined;
  const name = String(p.name ?? "A");
  const n = srcs.length;
  const fns: Fn[][] = srcs.map(row => row.map(src => {
    try {
      return parseFormula(src, "t");
    } catch (e) {
      console.warn(`Matrix function: ${(e as Error).message}`);
      return (() => NaN) as Fn;
    }
  }));
  const at = (t: number) => fns.map(row => row.map(f => f(t)));
  const groups = entryGroups(srcs, p.graph as [number, number][] | undefined);
  // The colors of the graphs, in order, leaving pink (4) for the eigenvalues.
  const ORDER = [0, 1, 2, 3, 5, 6, 7];
  const colorOf = (g: number) => PLOT_COLORS[ORDER[g % ORDER.length]];
  const EIG_COLOR = PLOT_COLORS[4];
  const eig = p.eigenvalues !== false && n === 2 && srcs.every(r => r.length === 2);
  // Each entry's color: its group's, or black for an entry that isn't graphed.
  const entryColor = (i: number, j: number) => {
    const g = groups.findIndex(x => x.places.some(([r, c]) => r === i && c === j));
    return g < 0 ? "#000" : colorOf(g);
  };

  // The vertical range: as asked, or fit to the graphs.
  const samples = Array.from({ length: 401 }, (_, k) => tRange[0] + ((tRange[1] - tRange[0]) * k) / 400);
  const yRange = ((): [number, number] => {
    if (Array.isArray(p.y)) return (p.y as number[]).map(Number) as [number, number];
    const ys = samples.flatMap(t => {
      const m = at(t);
      const e = eig ? realEigenvalues(m) ?? [] : [];
      return [...groups.map(g => m[g.places[0][0]][g.places[0][1]]), ...e];
    }).filter(Number.isFinite);
    const lo = Math.min(0, ...ys), hi = Math.max(0, ...ys), pad = 0.1 * (hi - lo || 1);
    return [lo - pad, hi + pad];
  })();

  let t = Number(p.at ?? tRange[0] + (tRange[1] - tRange[0]) / 3);
  const input = addSlider(env, "", { min: tRange[0], max: tRange[1], step: 0.01, value: t }, v => { t = v; label(); });
  const span = input.previousElementSibling as HTMLElement;
  let shown = "";
  const label = () => {
    const text = `t = ${fixed(t, 2)}`;
    if (text !== shown) { shown = text; span.innerHTML = mathLabel(text); env.redraw(); }
  };
  label();

  let plot = new Plot2D(env.scene, { x: 0, y: 0, w: 1, h: 1 }, tRange, yRange);
  // A press anywhere on the plot picks that time, and dragging moves it.
  enableDrag<"t">(env.canvas, {
    pick: (x, y) => {
      const r = plot.rect;
      return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h ? "t" : null;
    },
    move: (_k, x) => {
      const next = Math.round(Math.min(tRange[1], Math.max(tRange[0], plot.fromPx(x, 0)[0])) * 100) / 100;
      if (next === t) return;
      t = next;
      input.value = String(t);
      label();
      env.redraw();
    },
  });

  return () => {
    const s = env.scene;
    const m = at(t);
    const [lo, hi] = yRange;
    const entry = (i: number, j: number) => texColor(entryColor(i, j), steadyFixedTex(m[i][j], lo, hi));
    const rows = m.map((row, i) => row.map((_, j) => entry(i, j)).join(" & ")).join(" \\\\ ");
    const tTex = steadyFixedTex(t, tRange[0], tRange[1]);
    const lines = [`${name}(${tTex}) = \\begin{bmatrix} ${rows} \\end{bmatrix}`];
    const ev = eig ? realEigenvalues(m) : null;
    if (eig) {
      const e = eigenvalues2([[m[0][0], m[0][1]], [m[1][0], m[1][1]]]);
      const l1 = texColor(EIG_COLOR, "\\lambda_1"), l2 = texColor(EIG_COLOR, "\\lambda_2");
      lines.push(e.real
        ? `${l1} = ${steadyFixedTex(e.values[0], lo, hi)}, \\quad ${l2} = ${steadyFixedTex(e.values[1], lo, hi)}`
        : `${texColor(EIG_COLOR, "\\lambda")} = ${steadyFixedTex(e.re, lo, hi)} \\pm ${steadyFixedTex(e.im, 0, hi - lo)} i`);
    }
    showCalc(env, lines, "top-left");
    showKey(env, [
      ...groups.map((g, k): KeyEntry => {
        const names = g.places.map(pl => entryName(name, pl)).join(" = ");
        const [i, j] = g.places[0];
        const tex = texs?.[i]?.[j];
        return { line: "solid", color: colorOf(k), label: texHTML(env, tex ? `${names} = ${tex}` : names) };
      }),
      ...(eig ? [{ line: "dashed" as const, color: EIG_COLOR, label: texHTML(env, `\\text{eigenvalues of } ${name}(t)`) }] : []),
    ], "bottom-right");

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    // Below the boxes, so that they cover none of the plot.
    const rect = canvasRect(s, 4, env.calc, env.key);
    plot = new Plot2D(s, rect, tRange, yRange);
    plot.axes({ names: [{ text: "t", tex: "t" }, { text: "", tex: "" }] });
    plot.clipped(() => {
      // The eigenvalues first, dashed, under the entries.
      if (eig) {
        for (const k of [0, 1]) {
          let run: [number, number][] = [];
          const runs: [number, number][][] = [];
          for (const u of samples) {
            const e = realEigenvalues(at(u));
            if (e) run.push([u, e[k]]);
            else if (run.length) { runs.push(run); run = []; }
          }
          if (run.length) runs.push(run);
          for (const r of runs) plot.path(r, EIG_COLOR, 2.25, [7, 5]);
        }
      }
      groups.forEach((g, k) => {
        const [i, j] = g.places[0];
        plot.path(samples.map((u): [number, number] => [u, fns[i][j](u)]).filter(q => Number.isFinite(q[1])), colorOf(k), 2.5);
      });
      // The time t: a vertical line, with a dot on each graph.
      plot.segment([t, lo], [t, hi], "rgba(60, 64, 67, 0.6)", 1.5, [4, 4]);
    });
    if (ev) for (const v of ev) if (v >= lo && v <= hi) plot.dot(t, v, 4.5, EIG_COLOR);
    groups.forEach((g, k) => {
      const v = m[g.places[0][0]][g.places[0][1]];
      if (v >= lo && v <= hi) plot.dot(t, v, 5, colorOf(k));
    });
    s.finish();
  };
};
