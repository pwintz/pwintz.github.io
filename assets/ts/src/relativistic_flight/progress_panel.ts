// ╭───────────────────────────────────────────────────────────────╮
// │          Relativistic Flight: the "Progress" panel            │
// ╰───────────────────────────────────────────────────────────────╯
// Graphs how long each recorded run took over a stretch of the course that the visitor picks.

import { OKABE_ITO } from "../common/scene3d";
import { RunRecord, StretchPoint, isFinished, stretchPoints, summarize } from "./history";
import { formatTime } from "./physics";
import { dateRange, dateTicks, runTicks, slowCutoff, timeAxis } from "./progress_axes";

const RUN_COLOR = OKABE_ITO.blue;
const BEST_COLOR = OKABE_ITO.vermillion;
const TYPICAL_COLOR = "#000";
const HEIGHT = 300;
const MARGIN = { left: 76, right: 16, top: 18, bottom: 44 };
const FONT = "14px system-ui, sans-serif";
/** How near the pointer must be to a run to show its details, in pixels. */
const HOVER_DISTANCE = 24;

export interface ProgressCourse {
  /** Changes when the stretch menus should start over. */
  id: string;
  /** The names of the start, each checkpoint in the order passed, and the finish. */
  labels: string[];
}

export interface ProgressPanel {
  setCourse(course: ProgressCourse): void;
  setRuns(runs: RunRecord[]): void;
  setSaveFailed(failed: boolean): void;
}

export function setupProgressPanel(options: { onClear: () => void }): ProgressPanel {
  const el = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
  const fromSelect = el<HTMLSelectElement>("rf-progress-from");
  const toSelect = el<HTMLSelectElement>("rf-progress-to");
  const acrossSelect = el<HTMLSelectElement>("rf-progress-across");
  const clearBtn = el<HTMLButtonElement>("rf-progress-clear");
  const summary = el("rf-progress-summary");
  const title = el("rf-progress-title");
  const message = el("rf-progress-message");
  const chart = el("rf-progress-chart");
  const unsaved = el("rf-progress-unsaved");
  const canvas = el<HTMLCanvasElement>("rf-progress-canvas");
  const ctx = canvas.getContext("2d")!;

  let course: ProgressCourse = { id: "", labels: ["Start", "Finish"] };
  let runs: RunRecord[] = [];
  let points: StretchPoint[] = [];
  /** Where each point is drawn. */
  let places: { x: number; y: number }[] = [];
  let hovered = -1;
  // Drawing waits until the panel is on screen, so it doesn't take time from the game.
  let onScreen = false;
  let stale = true;

  const from = () => Number(fromSelect.value);
  const to = () => Number(toSelect.value);
  const last = () => course.labels.length - 1;

  /** Offers only checkpoints after the start of the stretch as its end. */
  const fillTo = (selected: number) => {
    toSelect.replaceChildren(...course.labels.map((label, k) => new Option(label, String(k))).slice(from() + 1));
    toSelect.value = String(Math.max(selected, from() + 1));
  };

  const refresh = () => {
    stale = true;
    if (!onScreen) return;
    stale = false;
    points = stretchPoints(runs, last(), from(), to());
    hovered = -1;
    showSummary();
    draw();
  };

  const showSummary = () => {
    const s = summarize(points);
    const set = (id: string, text: string) => { el(id).textContent = text; };
    const time = (t: number | null) => (t === null ? "—" : formatTime(t));
    clearBtn.disabled = runs.length === 0;
    summary.hidden = chart.hidden = s === null;
    message.hidden = s !== null;
    if (s === null) {
      message.textContent = runs.length === 0
        ? "Your times appear here once you fly through the first gates."
        : `None of your ${runs.length} recorded ${runs.length === 1 ? "run" : "runs"} covered this stretch. Try a shorter one.`;
      return;
    }
    title.textContent = `Race time from ${course.labels[from()]} to ${course.labels[to()]}`;
    set("rf-progress-count", `${points.length} of ${runs.length}`);
    set("rf-progress-first", time(s.first));
    set("rf-progress-best", time(s.best));
    set("rf-progress-typical", time(s.typical));
    set("rf-progress-change", s.change === null ? "—"
      : Math.abs(s.change) < 0.005 ? "no change"
      : `${Math.abs(s.change) < 60 ? `${Math.abs(s.change).toFixed(2)} s` : formatTime(Math.abs(s.change))} ${s.change < 0 ? "faster" : "slower"}`);
    canvas.setAttribute("aria-label",
      `Graph of the race time from ${course.labels[from()]} to ${course.labels[to()]} for ${points.length} runs, `
      + `with the best time so far, now ${formatTime(s.best)}, and the typical time.`);
  };

  const draw = () => {
    if (chart.hidden || points.length === 0) return;
    const width = chart.clientWidth;
    if (width === 0) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(HEIGHT * dpr);
    canvas.style.height = `${HEIGHT}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, HEIGHT);
    ctx.font = FONT;
    const plot = { left: MARGIN.left, right: width - MARGIN.right, top: MARGIN.top, bottom: HEIGHT - MARGIN.bottom };
    const byDate = acrossSelect.value === "date";

    const times = points.map(p => p.time);
    const cutoff = slowCutoff(times);
    const yAxis = timeAxis(times, 6);
    const [x0, x1] = byDate ? dateRange(points[0].run.at, points[points.length - 1].run.at)
      : [points[0].number - 0.5, points[points.length - 1].number + 0.5];
    const X = (v: number) => plot.left + ((v - x0) / (x1 - x0)) * (plot.right - plot.left);
    const Y = (t: number) => plot.bottom - ((t - yAxis.lo) / (yAxis.hi - yAxis.lo)) * (plot.bottom - plot.top);
    const xOf = (p: StretchPoint) => X(byDate ? p.run.at : p.number);

    // Axes.
    ctx.lineWidth = 1;
    ctx.fillStyle = "#333";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.strokeStyle = "#e3e6ea";
    for (const tick of yAxis.ticks) {
      const y = Y(tick.at);
      ctx.beginPath();
      ctx.moveTo(plot.left, y);
      ctx.lineTo(plot.right, y);
      ctx.stroke();
      ctx.fillText(tick.label, plot.left - 8, y);
    }
    const maxTicks = Math.max(2, Math.floor((plot.right - plot.left) / (byDate ? 80 : 45)));
    const xTicks = byDate ? dateTicks(x0, x1, maxTicks)
      : runTicks(x0, x1, maxTicks).map(n => ({ at: n, label: String(n) }));
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.strokeStyle = "#888";
    for (const tick of xTicks) {
      const x = X(tick.at);
      ctx.beginPath();
      ctx.moveTo(x, plot.bottom);
      ctx.lineTo(x, plot.bottom + 5);
      ctx.stroke();
      ctx.fillText(tick.label, x, plot.bottom + 8);
    }
    ctx.beginPath();
    ctx.moveTo(plot.left, plot.top);
    ctx.lineTo(plot.left, plot.bottom);
    ctx.lineTo(plot.right, plot.bottom);
    ctx.stroke();
    ctx.fillText(byDate ? "Date" : "Run", (plot.left + plot.right) / 2, plot.bottom + 27);

    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.left, 0, plot.right - plot.left, plot.bottom);
    ctx.clip();
    // Runs, with those too slow for the axis as triangles at the top.
    places = points.map(p => ({ x: xOf(p), y: p.time > cutoff ? plot.top - 8 : Y(p.time) }));
    ctx.fillStyle = RUN_COLOR;
    ctx.globalAlpha = points.length > 150 ? 0.4 : 0.65;
    points.forEach((p, i) => {
      const { x, y } = places[i];
      ctx.beginPath();
      if (p.time > cutoff) {
        ctx.moveTo(x, y - 5);
        ctx.lineTo(x + 5, y + 4);
        ctx.lineTo(x - 5, y + 4);
      } else {
        ctx.arc(x, y, points.length > 150 ? 3 : 4, 0, 2 * Math.PI);
      }
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    ctx.lineWidth = 2;
    ctx.lineJoin = "round";
    ctx.strokeStyle = TYPICAL_COLOR;
    ctx.beginPath();
    points.forEach((p, i) => { if (p.typical !== null) ctx.lineTo(places[i].x, Y(p.typical)); });
    ctx.stroke();
    // The best so far: level until a run beats it.
    ctx.strokeStyle = BEST_COLOR;
    ctx.beginPath();
    points.forEach((p, i) => {
      if (i > 0) ctx.lineTo(places[i].x, Y(points[i - 1].best));
      ctx.lineTo(places[i].x, Y(p.best));
    });
    ctx.lineTo(plot.right, Y(points[points.length - 1].best));
    ctx.stroke();
    ctx.restore();

    if (hovered >= 0) drawDetails(width, plot.bottom);
  };

  /** The details of the run under the pointer. */
  const drawDetails = (width: number, bottom: number) => {
    const p = points[hovered];
    const { x, y } = places[hovered];
    ctx.strokeStyle = RUN_COLOR;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, 7, 0, 2 * Math.PI);
    ctx.stroke();
    const date = new Date(p.run.at).toLocaleString("en-US",
      { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" });
    const lines = [formatTime(p.time), `Run ${p.number}${isFinished(p.run) ? "" : " (not finished)"}`, date];
    const w = Math.max(...lines.map(l => ctx.measureText(l).width)) + 20;
    const h = lines.length * 19 + 12;
    const bx = x + 14 + w <= width ? x + 14 : Math.max(0, x - 14 - w);
    const by = Math.min(bottom - h, Math.max(0, y - h / 2));
    ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
    ctx.strokeStyle = "#999";
    ctx.lineWidth = 1;
    ctx.fillRect(bx, by, w, h);
    ctx.strokeRect(bx, by, w, h);
    ctx.fillStyle = "#222";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    lines.forEach((l, i) => ctx.fillText(l, bx + 10, by + 8 + i * 19));
  };

  const hover = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    let nearest = -1;
    let distance = HOVER_DISTANCE;
    places.forEach((q, i) => {
      const d = Math.hypot(q.x - (e.clientX - r.left), q.y - (e.clientY - r.top));
      if (d < distance) [nearest, distance] = [i, d];
    });
    if (nearest === hovered) return;
    hovered = nearest;
    draw();
  };
  canvas.addEventListener("pointermove", hover);
  canvas.addEventListener("pointerdown", hover);
  canvas.addEventListener("pointerleave", () => {
    hovered = -1;
    draw();
  });

  fromSelect.addEventListener("change", () => {
    fillTo(to());
    refresh();
  });
  toSelect.addEventListener("change", refresh);
  acrossSelect.addEventListener("change", refresh);
  clearBtn.addEventListener("click", () => {
    const count = `${runs.length} recorded ${runs.length === 1 ? "run" : "runs"}`;
    if (confirm(`Clear the history of ${count} for this map and these settings? Your best times are kept.`)) options.onClear();
  });
  new ResizeObserver(() => draw()).observe(chart);
  new IntersectionObserver(entries => {
    onScreen = entries[entries.length - 1].isIntersecting;
    if (onScreen && stale) refresh();
  }).observe(el("rf-progress"));

  return {
    setCourse(next) {
      if (next.id === course.id) return;
      course = next;
      fromSelect.replaceChildren(...course.labels.slice(0, -1).map((label, k) => new Option(label, String(k))));
      fillTo(last());
      refresh();
    },
    setRuns(next) {
      runs = next;
      refresh();
    },
    setSaveFailed(failed) {
      unsaved.hidden = !failed;
    },
  };
}
