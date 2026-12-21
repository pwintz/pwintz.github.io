// ╭───────────────────────────────────────────────────────────────╮
// │   Hybrid time domains, and the kinds of hybrid arcs on them     │
// ╰───────────────────────────────────────────────────────────────╯
// The hybrid time domain of a hybrid arc φ in the (t, j) plane: for each number of jumps j, the interval of the ordinary
// times t of the points (t, j) of the domain (blue, with a dot at each end), and a dashed segment (dark red) at each
// jump, from (t_j, j − 1) to (t_j, j). The reader drags the jumps left and right, and the final time T (a handle on the
// t-axis), and chooses with buttons above the plot the number of jumps J (0 to 4, or ∞) and whether T is finite. With
// infinitely many jumps, the jumps after the first few go on toward T, each halving the time left (or they stay at T,
// once a jump is at T); with T = ∞ too, they go on evenly. A box at the bottom says what kind of hybrid arc φ is:
// whether it has the kind `check`, and why, or every kind that it has.
//
// With `arc: true`, a plot above the domain shows a hybrid arc φ on it: φ(0, 0) = 1, φ grows at the rate 1/2 while it
// flows, and each jump halves it.
//
// With `mode: intervals`, the reader drags both ends of each interval instead (an end snaps to the end that it should
// meet), and the box says whether the set E of the points (t, j) is a hybrid time domain: whether E starts at (0, 0),
// and each interval starts where the one before it ends. A mismatch is drawn as a dashed orange segment.
//
// Params:
//   jumps:      the jump times t_1 ≤ t_2 ≤ … at the start, at most 4 (default [0.8, 1.5, 2.2]).
//   endless:    true for infinitely many jumps, which go on after `jumps` (default false).
//   T:          the final time at the start: a number, or "inf" for T = ∞ (default 3).
//   t_max:      the largest finite T, near the right end of the t-axis (default 4).
//   check:      the kind to check: nontrivial, compact, complete, zeno, genuinely_zeno, continuous, discrete,
//               eventually_continuous, or eventually_discrete; or "all" (default), to list the kinds that φ has.
//   arc:        true to plot a hybrid arc on the domain, above it.
//   intervals:  for `mode: intervals`, the intervals [a, b] at j = 0, 1, … at the start; with `open_end: true`, the
//               last one is [a, ∞) instead (its b is ignored).

import { enableDrag } from "../common/drag_points";
import { PLOT_COLORS } from "./function_plot";
import { Plot2D, canvasRect } from "./plot2d";
import { Widget, addChoices, fixed, mathLabel, pointGap, showReadout } from "./widget";

/** A hybrid time domain given by its jumps: t_1 ≤ t_2 ≤ … (the first few, when they go on without end) and T. */
export interface HybridDomain { jumps: number[]; endless: boolean; T: number }

const EPS = 1e-9;
const FLOW = PLOT_COLORS[0], JUMP = PLOT_COLORS[7], WRONG = PLOT_COLORS[1], GUIDE = "rgba(60, 64, 67, 0.55)";
/** The most jumps that the reader places; more go on without end. */
export const MAX_JUMPS = 4;

/**
 * The times t_0 = 0, t_1, t_2, … at which the arc jumps, through t_count: the given jumps, and for endless jumps, the
 * ones after them: halfway to T at each jump (or at T, once a jump is at T), or, for T = ∞, at the last spacing.
 */
export function jumpTimes(d: HybridDomain, count: number): number[] {
  const times = [0, ...d.jumps];
  if (!d.endless) return times;
  const n = d.jumps.length;
  const spacing = n >= 2 && d.jumps[n - 1] - d.jumps[n - 2] > EPS ? d.jumps[n - 1] - d.jumps[n - 2]
    : n === 1 && d.jumps[0] > EPS ? d.jumps[0] : 0.75;
  while (times.length <= count) {
    const last = times[times.length - 1];
    times.push(d.T === Infinity ? last + spacing : last >= d.T - EPS ? d.T : (last + d.T) / 2);
  }
  return times;
}

/**
 * The interval [start, end] of the ordinary times at each j from 0 to `jTop` (fewer, if the arc jumps fewer times);
 * the last end is Infinity when T = ∞.
 */
export function domainIntervals(d: HybridDomain, jTop: number): [number, number][] {
  const J = d.endless ? Infinity : d.jumps.length;
  const times = jumpTimes(d, jTop + 1);
  const out: [number, number][] = [];
  for (let j = 0; j <= Math.min(J, jTop); j++) out.push([times[j], j < J ? times[j + 1] : d.T]);
  return out;
}

export const KINDS = [
  "nontrivial", "compact", "complete", "zeno", "genuinely_zeno", "continuous", "discrete", "eventually_continuous", "eventually_discrete",
] as const;
export type ArcKind = (typeof KINDS)[number];

/** The kind's name in a sentence, such as "eventually continuous". */
export const kindName = (kind: ArcKind) => kind.replace("zeno", "Zeno").replace("_", " ");

/** Whether the arc jumps at its final time T (so that (T, j) and (T, j + 1) are both in its domain). */
function jumpsAtT(d: HybridDomain): boolean {
  if (d.T === Infinity) return false;
  const n = d.jumps.length;
  return n > 0 ? d.jumps[n - 1] >= d.T - EPS : d.endless && d.T <= EPS;
}

/** Which kinds of hybrid arcs an arc with this domain is. */
export function arcKinds(d: HybridDomain): Record<ArcKind, boolean> {
  const n = d.jumps.length, J = d.endless ? Infinity : n;
  const last = n ? d.jumps[n - 1] : 0;
  const nontrivial = J > 0 || d.T > EPS;
  const complete = J === Infinity || d.T === Infinity;
  const zeno = complete && d.T < Infinity;
  return {
    nontrivial,
    compact: !complete,
    complete,
    zeno,
    genuinely_zeno: zeno && !jumpsAtT(d),
    continuous: nontrivial && J === 0,
    discrete: nontrivial && d.T <= EPS,
    eventually_continuous: J < Infinity && d.T > last + EPS,
    eventually_discrete: jumpsAtT(d),
  };
}

const PHI = "<i>φ</i>";
const num = (v: number) => (v === Infinity ? "∞" : fixed(v));
const at = (t: number, j: number) => `(${num(t)}, ${j})`;
const tIs = (v: number) => `<i>t</i> = ${num(v)}`;
const TIs = (d: HybridDomain) => `<i>T</i> = ${num(d.T)}`;

/** What the box says about one kind: whether the arc has it, and why. */
export function kindVerdict(d: HybridDomain, kind: ArcKind): { yes: boolean; html: string } {
  const k = arcKinds(d);
  const yes = k[kind];
  const n = d.jumps.length, J = d.endless ? Infinity : n;
  const head = `${PHI} is ${yes ? "" : "not "}${kindName(kind)}: `;
  if (!k.nontrivial && kind !== "compact") return { yes, html: `${head}its domain is the single point (0, 0).` };
  const intervals = domainIntervals(d, Math.min(J, 50));
  const lastStart = intervals[intervals.length - 1][0];
  // The first point of the domain with t = T, for an arc that jumps at T.
  const firstAtT = () => {
    const j = intervals.findIndex(([, b]) => b >= d.T - EPS);
    return at(d.T, Math.max(0, j));
  };
  const bounds = `it jumps ${J} time${J === 1 ? "" : "s"}, and ${TIs(d)}`;
  const why: Record<ArcKind, () => string> = {
    nontrivial: () => "its domain has more than one point.",
    compact: () => (yes ? `its domain is closed and bounded: ${bounds}.`
      : `its domain is unbounded, since ${d.T === Infinity ? TIs(d) : "it jumps without end"}.`),
    complete: () => (yes ? `its domain is unbounded, since ${d.T === Infinity ? TIs(d) : "it jumps without end"}.`
      : `its domain is bounded: ${bounds}.`),
    zeno: () => (yes ? `it jumps without end, while its ordinary time stays at most ${TIs(d)}.`
      : d.T === Infinity ? `its ordinary time is unbounded (${TIs(d)}).` : `it isn't complete: ${bounds}.`),
    genuinely_zeno: () => {
      if (yes) return `it jumps without end, and ${"<i>t</i> &lt; "}${TIs(d)} at every (<i>t</i>, <i>j</i>) in its domain.`;
      if (k.zeno) return `it is Zeno, but it reaches its final time: ${firstAtT()} is in its domain.`;
      return d.T === Infinity ? `it isn't Zeno: its ordinary time is unbounded (${TIs(d)}).` : `it isn't Zeno: ${bounds}.`;
    },
    continuous: () => (yes ? "it never jumps." : `it jumps, at ${tIs(d.jumps.length ? d.jumps[0] : 0)}.`),
    discrete: () => {
      if (yes) return "it never flows: all of its jumps are at <i>t</i> = 0.";
      const flow = intervals.find(([a, b]) => b > a + EPS)!;
      return `it flows, from ${tIs(flow[0])} to ${flow[1] === Infinity ? "<i>t</i> = ∞" : tIs(flow[1])}${J > 0 ? ` at <i>j</i> = ${intervals.indexOf(flow)}` : ""}.`;
    },
    eventually_continuous: () => {
      if (yes) return J === 0 ? `it never jumps, and it flows until ${TIs(d)}.` : `after its last jump, it flows from ${tIs(lastStart)} until ${TIs(d)}.`;
      return J === Infinity ? "it jumps without end." : `its last jump is at its final time ${TIs(d)}, so it doesn't flow after that jump.`;
    },
    eventually_discrete: () => {
      if (yes) return `it jumps at its final time ${TIs(d)}.`;
      if (d.T === Infinity) return `its ordinary time is unbounded (${TIs(d)}).`;
      if (d.endless) return `its jumps approach ${TIs(d)} without reaching it.`;
      return `it doesn't jump at its final time ${TIs(d)}.`;
    },
  };
  return { yes, html: head + why[kind]() };
}

/** The box's sentence that lists every kind that the arc has. */
export function kindsSentence(d: HybridDomain): string {
  const k = arcKinds(d);
  if (!k.nontrivial) return `${PHI} is trivial: its domain is the single point (0, 0).`;
  // Genuinely Zeno says Zeno already.
  const names = KINDS.filter(kind => k[kind] && !(kind === "zeno" && k.genuinely_zeno)).map(kindName);
  const list = names.length <= 2 ? names.join(" and ") : `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
  return `${PHI} is ${list}.`;
}

/** Whether intervals [a_0, b_0], [a_1, b_1], … at j = 0, 1, … make a hybrid time domain, and why (as HTML). */
export function intervalVerdict(intervals: [number, number][]): { yes: boolean; html: string } {
  const E = "<i>E</i>";
  const no = (why: string) => ({ yes: false, html: `${E} is not a hybrid time domain: ${why}` });
  if (Math.abs(intervals[0][0]) > EPS) return no(`at <i>j</i> = 0, its times start at ${tIs(intervals[0][0])} instead of <i>t</i> = 0.`);
  for (let j = 0; j + 1 < intervals.length; j++) {
    const end = intervals[j][1], start = intervals[j + 1][0];
    if (start > end + EPS) return no(`there is a gap: the times at <i>j</i> = ${j} end at ${tIs(end)}, but those at <i>j</i> = ${j + 1} start at ${tIs(start)}.`);
    if (start < end - EPS) return no(`the times at <i>j</i> = ${j + 1} start at ${tIs(start)}, before those at <i>j</i> = ${j} end, at ${tIs(end)}.`);
  }
  return { yes: true, html: `${E} is a hybrid time domain: it starts at (0, 0), and the times at each <i>j</i> start where those at <i>j</i> − 1 end.` };
}

/** The values of the arc φ drawn on the domain: at the start and the end of each interval (φ(0, 0) = 1; φ̇ = 1/2; φ⁺ = φ/2). */
export function arcValues(intervals: [number, number][]): [number, number][] {
  let phi = 1;
  return intervals.map(([a, b], j) => {
    if (j > 0) phi /= 2;
    const start = phi;
    phi += b === Infinity ? 0 : (b - a) / 2;
    return [start, b === Infinity ? Infinity : phi];
  });
}

/** Rounds a time to a multiple of 0.05, so that two times can be made exactly equal. */
const snapTime = (t: number) => Math.round(t * 20) / 20 + 0;

// An end of an interval that is a single point is either end (side −1), until the reader drags it left (its start) or
// right (its end).
type Handle = { kind: "jump"; k: number } | { kind: "T" } | { kind: "end"; j: number; side: 0 | 1 | -1 };

export const hybridDomain: Widget = env => {
  const p = env.params;
  const tMax = Number(p.t_max ?? 4);
  const intervalsMode = p.mode === "intervals";
  const check = (KINDS as readonly string[]).includes(String(p.check)) ? (p.check as ArcKind) : "all";
  const d: HybridDomain = {
    jumps: ((p.jumps as number[] | undefined) ?? [0.8, 1.5, 2.2]).slice(0, MAX_JUMPS).map(Number).sort((a, b) => a - b),
    endless: p.endless === true,
    T: p.T === "inf" || p.T === Infinity ? Infinity : Number(p.T ?? 3),
  };
  if (d.T < Infinity) d.jumps = d.jumps.map(t => Math.min(t, d.T));
  // The finite T to go back to after T = ∞.
  let finiteT = d.T < Infinity ? d.T : Math.min(tMax, Math.max(3, ...d.jumps.map(t => t + 0.8)));
  const openEnd = p.open_end === true;
  const ivs: [number, number][] = ((p.intervals as [number, number][] | undefined) ?? [[0, 1], [1, 2.5], [2.5, 2.5], [2.5, 4]]).map(([a, b]) => [Number(a), Number(b)]);
  let dragged = false;

  if (!intervalsMode) {
    const jumpOptions: [string, string][] = [...Array.from({ length: MAX_JUMPS + 1 }, (_, k): [string, string] => [String(k), String(k)]), ["inf", "∞"]];
    addChoices(env, `Jumps ${mathLabel("J")}:`, jumpOptions, d.endless ? "inf" : String(d.jumps.length), v => {
      d.endless = v === "inf";
      const want = d.endless ? Math.min(d.jumps.length, 3) : Number(v);
      // New jumps go after the last one, spread toward T (or a step apart, for T = ∞).
      while (d.jumps.length < want) {
        const last = d.jumps.length ? d.jumps[d.jumps.length - 1] : 0;
        const room = (d.T === Infinity ? tMax : d.T) - last;
        d.jumps.push(snapTime(Math.min(d.T, last + (room > 0.3 ? room / (want - d.jumps.length + 1) : 0.5))));
      }
      d.jumps.length = want;
    });
    addChoices(env, `Final time ${mathLabel("T")}:`, [["finite", "Finite"], ["inf", "∞"]], d.T === Infinity ? "inf" : "finite", v => {
      if (v === "inf") { if (d.T < Infinity) finiteT = d.T; d.T = Infinity; }
      else { d.T = Math.max(finiteT, ...d.jumps); }
    });
  }

  let plot: Plot2D | null = null;
  // The largest j in view: the same for every number of jumps, so that the plot keeps its scale.
  const jTop = () => (intervalsMode ? Math.max(3, ivs.length - 1) : MAX_JUMPS + 1);
  enableDrag<Handle>(env.canvas, {
    pick: (px, py) => {
      if (!plot) return null;
      const near = (x: number, y: number, r = 14) => Math.hypot(px - x, py - y) < r;
      if (intervalsMode) {
        let best: Handle | null = null, bestD = 16;
        ivs.forEach(([a, b], j) => {
          for (const side of [0, 1] as const) {
            if (side === 1 && openEnd && j === ivs.length - 1) continue;
            const [hx, hy] = plot!.px(side ? b : a, j), dd = Math.hypot(px - hx, py - hy);
            const single = b - a < EPS && !(openEnd && j === ivs.length - 1);
            if (dd < bestD) { bestD = dd; best = { kind: "end", j, side: single ? -1 : side }; }
          }
        });
        return best;
      }
      if (d.T < Infinity && near(...plot.px(d.T, Math.min(plot.yRange[1], Math.max(plot.yRange[0], 0))))) return { kind: "T" };
      for (let k = d.jumps.length; k >= 1; k--) {
        const [jx, y0] = plot.px(d.jumps[k - 1], k - 1), [, y1] = plot.px(d.jumps[k - 1], k);
        if (Math.abs(px - jx) < 10 && py < y0 + 6 && py > y1 - 6) return { kind: "jump", k };
      }
      return null;
    },
    move: (h, px, py, dx) => {
      if (!plot) return;
      if (h.kind === "end" && h.side === -1) {
        if (dx === 0) return;
        h.side = dx > 0 ? 1 : 0;
      }
      const t = snapTime(plot.fromPx(px, py)[0]);
      if (h.kind === "T") {
        d.T = Math.min(tMax, Math.max(0, t));
        // Jumps after T move back to it.
        d.jumps = d.jumps.map(u => Math.min(u, d.T));
      } else if (h.kind === "jump") {
        const lo = h.k >= 2 ? d.jumps[h.k - 2] : 0;
        const hi = h.k < d.jumps.length ? d.jumps[h.k] : d.T === Infinity ? tMax : d.T;
        d.jumps[h.k - 1] = Math.min(hi, Math.max(lo, t));
      } else {
        const iv = ivs[h.j];
        // An end snaps to the end that it should meet (the start of the first interval to t = 0) when it is near it.
        const target = h.side === 0 ? (h.j === 0 ? 0 : ivs[h.j - 1][1]) : h.j + 1 < ivs.length ? ivs[h.j + 1][0] : null;
        let u = Math.min(tMax, Math.max(0, t));
        if (target !== null && Math.abs(plot.px(u, 0)[0] - plot.px(target, 0)[0]) < 8) u = target;
        if (h.side === 0) iv[0] = Math.min(u, iv[1]);
        else iv[1] = Math.max(u, iv[0]);
      }
      dragged = true;
      env.redraw();
    },
  });

  // The band at the bottom of the canvas kept for the box, the tallest that it has been at this width, so that the plot
  // doesn't move when the box gains a line.
  let band = 0, bandWidth = 0;
  return () => {
    const s = env.scene;
    const verdict = intervalsMode ? intervalVerdict(ivs) : check === "all" ? { yes: true, html: kindsSentence(d) } : kindVerdict(d, check);
    // Until the reader drags something, the box starts with what they can drag.
    const targets = [d.jumps.length ? "a jump" : "", d.T < Infinity ? "<i>T</i>" : ""].filter(Boolean);
    const hint = dragged ? "" : intervalsMode ? "Drag the ends of the intervals." : targets.length ? `Drag ${targets.join(" or ")}.` : "";
    showReadout(env, `${hint ? `<div class="dict-figure__readout-hint">${hint}</div>` : ""}${verdict.html}`, "bottom-left", { accent: verdict.yes ? FLOW : WRONG });
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    if (bandWidth !== s.width) { band = 0; bandWidth = s.width; }
    if (!env.readout.hidden && env.readout.parentElement === env.canvas.parentElement) band = Math.max(band, env.readout.offsetHeight + 10);
    const full = canvasRect(s, 4);
    full.h -= band;
    const xRange: [number, number] = [-0.09 * tMax, 1.15 * tMax];
    const tStep = tMax <= 2 ? 0.5 : 1;
    const top = jTop();
    const intervals: [number, number][] = intervalsMode
      ? ivs.map(([a, b], j): [number, number] => [a, openEnd && j === ivs.length - 1 ? Infinity : b])
      : domainIntervals(d, top);
    const domainRect = p.arc === true ? { ...full, y: full.y + full.h * 0.45, h: full.h * 0.55 } : full;
    plot = new Plot2D(s, domainRect, xRange, [-0.75, top + 0.6]);

    // The arc φ above the domain, on the same t-axis.
    if (p.arc === true) {
      const values = arcValues(intervals);
      const arcPlot = new Plot2D(s, { ...full, h: full.h * 0.4 }, xRange, [-0.4, 1.4 + tMax / 2]);
      arcPlot.axes({ names: [{ text: "t", tex: "t" }, { text: "φ", tex: "\\phi" }], xStep: tStep, yStep: 1 });
      arcPlot.clipped(() => {
        intervals.forEach(([a, b], j) => {
          const v0 = values[j][0], end = b === Infinity ? xRange[1] + 1 : b;
          if (j > 0) arcPlot.segment([a, values[j - 1][1]], [a, v0], JUMP, 2, [5, 4]);
          arcPlot.path([[a, v0], [end, v0 + (end - a) / 2]], FLOW, 2.5);
        });
      });
      intervals.forEach(([a, b], j) => {
        const [v0, v1] = values[j];
        arcPlot.dot(a, v0, 4, FLOW);
        if (b !== Infinity) arcPlot.dot(b, v1, 4, FLOW);
      });
    }

    plot.axes({ names: [{ text: "t", tex: "t" }, { text: "j", tex: "j" }], xStep: tStep, yStep: 1, clearOf: !intervalsMode && d.T < Infinity ? [d.T] : [] });
    const [, axisY] = plot.px(0, 0);
    // The final time T: a guide up from the axis, and its handle.
    if (!intervalsMode && d.T < Infinity) {
      const [tx] = plot.px(d.T, 0);
      plot.clipped(() => plot!.segment([d.T, 0], [d.T, top + 0.6], GUIDE, 1.25, [4, 4]));
      s.avoidSegment(tx, axisY, tx, plot.px(d.T, top + 0.6)[1]);
    }
    // The intervals of ordinary time at each j, and the jumps between them (or, for a set that isn't a hybrid time domain,
    // the mismatches, in orange).
    plot.clipped(() => {
      intervals.forEach(([a, b], j) => {
        if (j > 0) {
          const prevEnd = intervals[j - 1][1];
          const matches = Math.abs(prevEnd - a) < EPS;
          plot!.segment([matches ? a : prevEnd, j - 1], [a, j], matches ? JUMP : WRONG, 2.5, [6, 4]);
        }
        const end = b === Infinity ? xRange[1] + 1 : b;
        if (end > a + EPS) plot!.segment([a, j], [end, j], FLOW, 3.5);
      });
    });
    intervals.forEach(([a, b], j) => {
      plot!.dot(a, j, 5, FLOW);
      if (b !== Infinity) plot!.dot(b, j, 5, FLOW);
      const [ax, ay] = plot!.px(a, j);
      s.avoidSegment(ax - 6, ay, plot!.px(b === Infinity ? xRange[1] : b, j)[0] + 6, ay);
    });
    if (intervalsMode) {
      // Handles at the ends that the reader drags: rings around the dots.
      intervals.forEach(([a, b], j) => {
        plot!.dot(a, j, 7, FLOW, true);
        plot!.dot(a, j, 4, FLOW);
        if (b !== Infinity) { plot!.dot(b, j, 7, FLOW, true); plot!.dot(b, j, 4, FLOW); }
      });
    } else if (d.T < Infinity) {
      plot.dot(d.T, 0, 6.5, FLOW);
      const [tx] = plot.px(d.T, 0);
      plot.label({ text: "T", tex: "T" }, d.T, 0, FLOW, [[tx, axisY, 0, 1], [tx, axisY, 1, 1]], pointGap(s, 6.5));
    }
    s.finish();
  };
};
