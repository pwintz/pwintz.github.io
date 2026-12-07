// ╭───────────────────────────────────────────────────────────────╮
// │        Discrete-time linear systems: x_{k+1} = A x_k           │
// ╰───────────────────────────────────────────────────────────────╯
// The page /tools/discrete_linear_system/ (collections/_pages/discrete_linear_system.html).
// The visitor types a 2 × 2 matrix A and a starting state x₀ (or drags x₀ in the plot), then steps
// or plays through the states x₀, x₁ = Ax₀, …, x_N. The picture shows the eigenvector lines of A,
// and splits the current state into its eigenvector parts c₁λ₁ᵏv₁ and c₂λ₂ᵏv₂, so it is visible
// that each part changes on its own. Two graphs plot the coordinates of x_k and its eigenvector
// coefficients against k. The math is in discrete_system/system_math.ts.
//
// The Dimension menu switches to a 3 × 3 matrix: the plot then shows space in an orthographic view
// that the visitor turns by dragging, with the eigenvector lines and the planes in which A turns
// (a pair of complex eigenvalues) or scales (a repeated eigenvalue). The 3D math is in
// discrete_system/system_math3.ts.

import { keepNumberChars } from "./common/number_input";
import { setupHelp } from "./common/help";
import { mathHTML, typeset } from "./common/mathjax";
import { setupPanels } from "./common/panels";
import { PITCH_LIMIT, Rotator } from "./common/scene3d";
import { replaceQuery } from "./common/query";
import { loadJSON, saveJSON } from "./common/storage";
import { parseEntry } from "./matrix/fraction";
import {
  EigenInfo, Mat2, Vec2, apply, coordinates, eigenInfo, fate, norm, snapToLine, stepBetween, trajectory,
} from "./discrete_system/system_math";
import {
  Block3, EigenInfo3, Mat3, Vec3, add3, apply3, blockCoordinates, cross3, dot3, eigenInfo3, isDiagonal, matPow3, norm3,
  partsOf, scale3, size as blockSize, stepBetween3, trajectory3,
} from "./discrete_system/system_math3";
import { SHARE_KEYS, SharedSettings, decodeSettings, encodeSettings } from "./discrete_system/share";

const SETTINGS_KEY = "discrete_linear_system";
const PIN_KEY = "discrete_linear_system_pins";
// Okabe–Ito: blue and vermillion (orange) for the eigenvectors and their parts, bluish green and
// reddish purple for the two coordinates, black for the states, and gray-blue for the circle.
const EIG_COLORS = ["#0072B2", "#D55E00"];
const COORD_COLORS = ["#009E73", "#CC79A7"];
const STATE_COLOR = "#000000";
const CIRCLE_COLOR = "#5f7896";
const SNAP = (2.5 * Math.PI) / 180;
const DEG = Math.PI / 180;
const MAX_PITCH = PITCH_LIMIT;
const PLAY_INTERVAL_MS = 450;
const STEP_ANIMATION_MS = 330;    // Shorter than a Play step, so each step finishes before the next
const GHOST_ALPHA = 0.3;          // The previous state's arrow fades to this
const CIRCLE_DOTS = 12;
// In 3D: a third eigenvector color (reddish purple), so the coordinates use bluish green, orange,
// and sky blue instead.
const EIG3_COLORS = ["#0072B2", "#D55E00", "#CC79A7"];
const COORD3_COLORS = ["#009E73", "#E69F00", "#56B4E9"];

interface Example { A: string[]; x0: string[]; steps?: number }
const EXAMPLES: Record<string, Example> = {
  saddle: { A: ["1", "1", "0.1", "1"], x0: ["-5", "2"], steps: 20 },
  decay: { A: ["0.7", "0.2", "0.2", "0.4"], x0: ["-1", "1.5"], steps: 20 },
  grow: { A: ["1.3", "0.1", "0.2", "1.2"], x0: ["1", "-0.5"], steps: 10 },
  markov: { A: ["0.9", "0.2", "0.1", "0.8"], x0: ["0", "3"], steps: 20 },
  flip: { A: ["0.1", "0.9", "0.9", "0.1"], x0: ["2", "0"], steps: 20 },
  fib: { A: ["1", "1", "1", "0"], x0: ["1", "0"], steps: 10 },
  scalar: { A: ["0.8", "0", "0", "0.8"], x0: ["1.5", "1"], steps: 20 },
  defective: { A: ["0.9", "0.5", "0", "0.9"], x0: ["0", "2"], steps: 50 },
  rotate: { A: ["0.8", "-0.6", "0.6", "0.8"], x0: ["2", "0"], steps: 20 },
  spiralin: { A: ["0.8", "-0.5", "0.5", "0.8"], x0: ["2", "0"], steps: 30 },
  spiralout: { A: ["1", "-0.3", "0.3", "1"], x0: ["1", "0"], steps: 30 },
};

const EXAMPLES3: Record<string, Example> = {
  one_grows: { A: ["1.2", "0.4", "-0.3", "0", "0.8", "0.3", "0", "0", "0.5"], x0: ["-1", "2", "2"], steps: 20 },
  all_shrink: { A: ["0.9", "0.1", "0", "0", "0.7", "0.2", "0", "0", "0.5"], x0: ["-1", "1", "2"], steps: 20 },
  towns: { A: ["0.8", "0.1", "0.1", "0.1", "0.8", "0.2", "0.1", "0.1", "0.7"], x0: ["3", "0", "0"], steps: 30 },
  eigenplane: { A: ["0.8", "0", "0.3", "0", "0.8", "0.3", "0", "0", "1.1"], x0: ["2", "-1", "0.2"], steps: 20 },
  defective3: { A: ["0.9", "0.5", "0", "0", "0.9", "0", "0", "0", "0.6"], x0: ["0", "2", "1"], steps: 50 },
  helix: { A: ["0.8", "-0.5", "0", "0.5", "0.8", "0", "0", "0", "1.05"], x0: ["2", "0", "0.3"], steps: 30 },
  cycle: { A: ["0", "0", "1", "1", "0", "0", "0", "1", "0"], x0: ["2", "0", "0"], steps: 10 },
  average: { A: ["0.5", "0", "0.5", "0.5", "0.5", "0", "0", "0.5", "0.5"], x0: ["3", "0", "0"], steps: 20 },
};

interface Saved {
  dim?: 2 | 3; A?: string[]; x0?: string[]; A3?: string[]; x03?: string[]; steps?: number; k?: number;
  lines?: boolean; parts?: boolean; circle?: boolean; yaw?: number; pitch?: number;
}

const byId = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const $ = (tex: string) => `\\(${tex}\\)`;
const $$ = (tex: string) => `\\[${tex}\\]`;
const SUBSCRIPTS = "₀₁₂₃₄₅₆₇₈₉";
const sub = (k: number) => String(k).split("").map(d => SUBSCRIPTS[+d]).join("");
const toNum = (s: string): number | null => {
  const f = parseEntry(s.trim() === "" ? "x" : s);
  return f ? Number(f.num) / Number(f.den) : null;
};

// ⋘──────── Number formats ────────⋙

/** Fixed decimals (for numbers that change while dragging), with huge or tiny numbers in TeX powers of 10. */
function fixedTex(x: number, digits = 2): string {
  const size = Math.abs(x);
  if (size >= 1e5 || (size > 0 && size < 0.5 * 10 ** -digits && size >= 1e-12)) {
    const e = Math.floor(Math.log10(size));
    return `${(x / 10 ** e).toFixed(digits)} \\times 10^{${e}}`;
  }
  return (size < 0.5 * 10 ** -digits ? 0 : x).toFixed(digits);
}
/** Plain text with a typographic minus, for the canvas and the status line. */
const fixedText = (x: number, digits = 2) => fixedTex(x, digits).replace(/ \\times 10\^\{(-?\d+)\}/, "×10^$1").replace(/-/g, "−");
/** Up to three decimals, without trailing zeros, for values that don't change while dragging. */
const short = (x: number) => `${+x.toFixed(3)}`;
const shortText = (x: number) => short(x).replace("-", "−");
/** "= 1.5" if `x` is exactly 1.5, or "\approx 1.618" if it was rounded. */
const eqTex = (x: number) => (Math.abs(+x.toFixed(3) - x) > 1e-9 ? "\\approx " : "= ") + short(x);
/** An angle in degrees, to one decimal: "= 90" or "\approx 32.0". */
const degTex = (deg: number) => (Math.abs(+deg.toFixed(1) - deg) > 1e-9 ? `\\approx ${deg.toFixed(1)}` : `= ${+deg.toFixed(1)}`);
const colTex = (v: string[]) => `\\begin{bmatrix} ${v.join(" \\\\ ")} \\end{bmatrix}`;
const vecShort = (v: number[]) => colTex(v.map(short));
const vecFixed = (v: number[]) => colTex(v.map(x => fixedTex(x)));
const times = (m: number) => (m === 2 ? "twice" : "three times");
/** A TeX color command for an Okabe–Ito hex color. */
const colorTex = (hex: string, tex: string) => `{\\color[RGB]{${[1, 3, 5].map(j => parseInt(hex.slice(j, j + 2), 16)).join(",")}}${tex}}`;
const paren = (t: string) => `\\left(${t}\\right)`;

function initPage(): void {
  const canvas = byId<HTMLCanvasElement>("dls-canvas");
  const ctx = canvas.getContext("2d")!;
  const aInputs = ["dls-a00", "dls-a01", "dls-a10", "dls-a11"].map(id => byId<HTMLInputElement>(id));
  const xInputs = ["dls-x0", "dls-x1"].map(id => byId<HTMLInputElement>(id));
  const example = byId<HTMLSelectElement>("dls-example");
  const stepsSelect = byId<HTMLSelectElement>("dls-steps");
  const showLines = byId<HTMLInputElement>("dls-show-lines");
  const showParts = byId<HTMLInputElement>("dls-show-parts");
  const showCircle = byId<HTMLInputElement>("dls-show-circle");
  const slider = byId<HTMLInputElement>("dls-k");
  const kLabel = byId<HTMLSpanElement>("dls-k-label");
  const playButton = byId<HTMLButtonElement>("dls-play");
  const resetButton = byId<HTMLButtonElement>("dls-reset");
  const backButton = byId<HTMLButtonElement>("dls-back");
  const forwardButton = byId<HTMLButtonElement>("dls-forward");
  const eigList = byId<HTMLUListElement>("dls-eigs");
  const sumBox = byId<HTMLDivElement>("dls-sum");
  const status = byId<HTMLParagraphElement>("dls-status");
  const graphXY = byId<HTMLCanvasElement>("dls-graph-xy");
  const graphEig = byId<HTMLCanvasElement>("dls-graph-eig");
  const eigLegend = byId<HTMLParagraphElement>("dls-eig-legend");
  const eigNote = byId<HTMLParagraphElement>("dls-eig-note");
  const analysis = byId<HTMLDivElement>("dls-analysis");
  const dimSelect = byId<HTMLSelectElement>("dls-dim");
  const example3 = byId<HTMLSelectElement>("dls-example3");
  const a3Inputs = [0, 1, 2].flatMap(i => [0, 1, 2].map(j => byId<HTMLInputElement>(`dls-b${i}${j}`)));
  const x3Inputs = [0, 1, 2].map(i => byId<HTMLInputElement>(`dls-y${i}`));
  [...aInputs, ...xInputs, ...a3Inputs, ...x3Inputs].forEach(input => keepNumberChars(input));
  const coordLegend = byId<HTMLParagraphElement>("dls-coord-legend");

  // ⋘──────── State ────────⋙
  let A: Mat2 = [[1, 1], [0.25, 1]];
  let x0: Vec2 = [0.5, 1];
  let steps = 20;
  let k = 0;
  let info: EigenInfo = eigenInfo(A);
  let xs: Vec2[] = [];
  let coeffs: Vec2 | null = null;     // c₁, c₂ in the case of two distinct real eigenvalues
  let playTimer: number | null = null;
  let dragging = false;

  // In 3D: the matrix, the starting state, and the direction the plot is seen from.
  let dim: 2 | 3 = 2;
  let A3: Mat3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  let x03: Vec3 = [1, 1, 1];
  let info3: EigenInfo3 = eigenInfo3(A3);
  let xs3: Vec3[] = [];
  let yaw = 35 * DEG, pitch = 22 * DEG;

  // Settings in the address (from a shared link) win over the ones saved in this browser.
  const stepChoices = [...stepsSelect.options].map(o => +o.value);
  const link: Partial<SharedSettings> & Saved = decodeSettings(location.search, e => toNum(e) !== null, stepChoices);
  if (link.dim === 3) {
    link.A3 = link.A;
    link.x03 = link.x0;
    delete link.A;
    delete link.x0;
  }
  const saved: Saved = { ...(loadJSON<Saved>(SETTINGS_KEY) ?? {}), ...link };
  const validEntries = (e: unknown, n: number): e is string[] =>
    Array.isArray(e) && e.length === n && e.every(s => typeof s === "string" && toNum(s) !== null);
  const startA = validEntries(saved.A, 4) ? saved.A : EXAMPLES.saddle.A;
  const startX = validEntries(saved.x0, 2) ? saved.x0 : EXAMPLES.saddle.x0;
  aInputs.forEach((input, i) => { input.value = startA[i]; });
  xInputs.forEach((input, i) => { input.value = startX[i]; });
  const start3 = validEntries(saved.A3, 9) && validEntries(saved.x03, 3) ? { A: saved.A3, x0: saved.x03 } : EXAMPLES3.helix;
  a3Inputs.forEach((input, i) => { input.value = start3.A[i]; });
  x3Inputs.forEach((input, i) => { input.value = start3.x0[i]; });
  if (saved.dim === 3) dim = 3;
  dimSelect.value = String(dim);
  if (typeof saved.yaw === "number" && Number.isFinite(saved.yaw)) yaw = saved.yaw;
  if (typeof saved.pitch === "number" && Number.isFinite(saved.pitch)) pitch = Math.min(Math.max(saved.pitch, -MAX_PITCH), MAX_PITCH);
  if (typeof saved.steps === "number" && [...stepsSelect.options].some(o => +o.value === saved.steps)) stepsSelect.value = String(saved.steps);
  else stepsSelect.value = String(EXAMPLES.saddle.steps);
  if (typeof saved.lines === "boolean") showLines.checked = saved.lines;
  if (typeof saved.parts === "boolean") showParts.checked = saved.parts;
  if (typeof saved.circle === "boolean") showCircle.checked = saved.circle;
  steps = +stepsSelect.value;
  if (typeof saved.k === "number" && Number.isInteger(saved.k)) k = Math.min(Math.max(saved.k, 0), steps);

  // Saves the settings in this browser and in the page's address, so the address can be shared.
  function save(): void {
    const settings = {
      dim, A: aInputs.map(i => i.value), x0: xInputs.map(i => i.value), A3: a3Inputs.map(i => i.value), x03: x3Inputs.map(i => i.value),
      steps, k, lines: showLines.checked, parts: showParts.checked, circle: showCircle.checked, yaw, pitch,
    } satisfies Saved;
    saveJSON(SETTINGS_KEY, settings);
    replaceQuery(SHARE_KEYS, encodeSettings({ ...settings, A: dim === 3 ? settings.A3 : settings.A, x0: dim === 3 ? settings.x03 : settings.x0 }));
  }

  // ⋘──────── Reading the entries ────────⋙
  function readMatrix(): boolean {
    if (dim === 3) {
      const values = a3Inputs.map(input => toNum(input.value));
      a3Inputs.forEach((input, i) => input.classList.toggle("dls-bad", values[i] === null));
      if (values.some(v => v === null)) return false;
      const v = values as number[];
      A3 = [[v[0], v[1], v[2]], [v[3], v[4], v[5]], [v[6], v[7], v[8]]];
      info3 = eigenInfo3(A3);
      return true;
    }
    const values = aInputs.map(input => toNum(input.value));
    aInputs.forEach((input, i) => input.classList.toggle("dls-bad", values[i] === null));
    if (values.some(v => v === null)) return false;
    const v = values as number[];
    A = [[v[0], v[1]], [v[2], v[3]]];
    info = eigenInfo(A);
    return true;
  }

  function readX0(): boolean {
    if (dim === 3) {
      const values = x3Inputs.map(input => toNum(input.value));
      x3Inputs.forEach((input, i) => input.classList.toggle("dls-bad", values[i] === null));
      if (values.some(v => v === null)) return false;
      x03 = values as Vec3;
      return true;
    }
    const values = xInputs.map(input => toNum(input.value));
    xInputs.forEach((input, i) => input.classList.toggle("dls-bad", values[i] === null));
    if (values.some(v => v === null)) return false;
    x0 = values as Vec2;
    return true;
  }

  function recompute(): void {
    if (dim === 3) { xs3 = trajectory3(A3, x03, steps); return; }
    xs = trajectory(A, x0, steps);
    coeffs = info.kind === "real" ? coordinates(info.vectors, x0) : null;
  }

  // Which eigenvector line x₀ lies on (0 or 1), if any: a coefficient that is tiny next to the other.
  function lineOfX0(): number | null {
    if (!coeffs || info.kind !== "real") return null;
    const sizes = coeffs.map((c, i) => Math.abs(c) * norm(info.kind === "real" ? info.vectors[i] : [0, 0]));
    if (Math.max(...sizes) < 1e-12) return null;
    if (sizes[1] <= 1e-9 * sizes[0]) return 0;
    if (sizes[0] <= 1e-9 * sizes[1]) return 1;
    return null;
  }

  // ⋘──────── The plane ────────⋙
  let width = 0, height = 0, scale = 1;
  let R = 2;           // Half the width of the plot, in plot units, as drawn (eased toward `targetR`)
  let targetR = 2;
  let easing: number | null = null;
  const toPx = (x: number, y: number): [number, number] => [width / 2 + x * scale, height / 2 - y * scale];
  const fromPx = (px: number, py: number): Vec2 => [(px - width / 2) / scale, (height / 2 - py) / scale];

  function niceStep(span: number, ticks = 6): number {
    const raw = span / ticks;
    const p = 10 ** Math.floor(Math.log10(raw));
    for (const m of [1, 2, 5, 10]) if (raw <= m * p) return m * p;
    return 10 * p;
  }

  function matPow(n: number): Mat2 {
    let M: Mat2 = [[1, 0], [0, 1]];
    for (let i = 0; i < n; i++) M = [[A[0][0] * M[0][0] + A[0][1] * M[1][0], A[0][0] * M[0][1] + A[0][1] * M[1][1]],
      [A[1][0] * M[0][0] + A[1][1] * M[1][0], A[1][0] * M[0][1] + A[1][1] * M[1][1]]];
    return M;
  }

  // The points of the circle through x₀, after `n` steps.
  function circleAt(n: number, count: number): Vec2[] {
    const r = norm(x0), start = Math.atan2(x0[1], x0[0]);
    const M = matPow(n);
    return Array.from({ length: count }, (_, i) => {
      const t = start + (2 * Math.PI * i) / count;
      return apply(M, [r * Math.cos(t), r * Math.sin(t)]);
    });
  }

  // The plot fits every state up to the current one, so it zooms out as the states grow, but keeps
  // x₀ in view as they shrink. While x₀ is dragged, the scale stays put.
  function fitTarget(): number {
    if (dim === 3) return fitTarget3();
    let reach = 0;
    for (let j = 0; j <= k; j++) reach = Math.max(reach, norm(xs[j]));
    if (showCircle.checked) {
      for (let j = 0; j <= k; j++) for (const p of circleAt(j, 24)) reach = Math.max(reach, norm(p));
    }
    // The eigenvector arrows v₁ and v₂, too.
    if (showLines.checked) {
      const vs = info.kind === "real" ? info.vectors : info.kind === "defective" ? [info.vector] : [];
      for (const v of vs) reach = Math.max(reach, norm(v));
    }
    if (!Number.isFinite(reach)) reach = 1e12;
    return reach > 1e-9 ? reach * 1.2 : 2;
  }

  function refit(immediately = false): void {
    if (dragging) return;
    targetR = fitTarget();
    if (immediately) R = targetR;
    if (easing === null) easing = requestAnimationFrame(easeStep);
  }

  function easeStep(): void {
    easing = null;
    const ratio = targetR / R;
    if (Math.abs(Math.log(ratio)) < 0.003) R = targetR;
    else R *= ratio ** 0.25;
    drawPlane();
    if (R !== targetR) easing = requestAnimationFrame(easeStep);
  }

  function arrowBetween(from: Vec2, to: Vec2, color: string, lineWidth: number, dashed = false): void {
    arrowPx(toPx(...from), toPx(...to), color, lineWidth, dashed);
  }

  function arrowPx([x0p, y0p]: [number, number], [x1, y1]: [number, number], color: string, lineWidth: number, dashed = false): void {
    const len = Math.hypot(x1 - x0p, y1 - y0p);
    if (len < 1) return;
    const ux = (x1 - x0p) / len, uy = (y1 - y0p) / len;
    const head = Math.min(12, len * 0.45);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = "round";
    if (dashed) ctx.setLineDash([6, 5]);
    ctx.beginPath();
    ctx.moveTo(x0p, y0p);
    ctx.lineTo(x1 - ux * head * 0.8, y1 - uy * head * 0.8);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - ux * head - uy * head * 0.45, y1 - uy * head + ux * head * 0.45);
    ctx.lineTo(x1 - ux * head + uy * head * 0.45, y1 - uy * head - ux * head * 0.45);
    ctx.closePath();
    ctx.fill();
  }

  function label(text: string, x: number, y: number, color: string, dx: number, dy: number): void {
    labelPx(text, toPx(x, y), color, dx, dy);
  }

  function labelPx(text: string, [px, py]: [number, number], color: string, dx: number, dy: number): void {
    ctx.font = "bold 15px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineWidth = 4;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
    const half = ctx.measureText(text).width / 2 + 4;
    const tx = Math.min(Math.max(px + dx, half), width - half), ty = Math.min(Math.max(py + dy, 12), height - 12);
    ctx.strokeText(text, tx, ty);
    ctx.fillStyle = color;
    ctx.fillText(text, tx, ty);
  }

  // An offset of `d` pixels away from the origin, in the direction of v.
  const outward = (v: Vec2, d: number): [number, number] => {
    const n = norm(v) || 1;
    return [(d * v[0]) / n, (-d * v[1]) / n];
  };

  function sizeCanvas(c: HTMLCanvasElement, context: CanvasRenderingContext2D): [number, number] {
    const dpr = window.devicePixelRatio || 1;
    const w = c.clientWidth, h = c.clientHeight;
    if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) {
      c.width = Math.round(w * dpr);
      c.height = Math.round(h * dpr);
    }
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    context.clearRect(0, 0, w, h);
    return [w, h];
  }

  function drawPlane(): void {
    [width, height] = sizeCanvas(canvas, ctx);
    if (width === 0 || height === 0) return;
    if (dim === 3) { drawSpace(); return; }
    scale = Math.min(width, height) / (2 * R);
    const halfW = width / 2 / scale, halfH = height / 2 / scale;

    // The grid and axes, with tick labels.
    const step = niceStep(2 * R);
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(128, 128, 128, 0.16)";
    ctx.beginPath();
    for (let i = Math.ceil(-halfW / step); i * step <= halfW; i++) {
      const [px] = toPx(i * step, 0);
      ctx.moveTo(px, 0); ctx.lineTo(px, height);
    }
    for (let i = Math.ceil(-halfH / step); i * step <= halfH; i++) {
      const [, py] = toPx(0, i * step);
      ctx.moveTo(0, py); ctx.lineTo(width, py);
    }
    ctx.stroke();
    ctx.strokeStyle = "rgba(60, 64, 67, 0.55)";
    ctx.beginPath();
    const [ox, oy] = toPx(0, 0);
    ctx.moveTo(0, oy); ctx.lineTo(width, oy);
    ctx.moveTo(ox, 0); ctx.lineTo(ox, height);
    ctx.stroke();
    ctx.font = "11px system-ui, sans-serif";
    ctx.fillStyle = "#80868b";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    const tick = (v: number) => (Math.abs(v) >= 1e5 ? v.toExponential(0) : `${+v.toPrecision(6)}`).replace("-", "−");
    for (let i = Math.ceil(-halfW / step); i * step <= halfW; i++) {
      if (i === 0) continue;
      const [px] = toPx(i * step, 0);
      if (px > 14 && px < width - 14) ctx.fillText(tick(i * step), px, oy + 3);
    }
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    for (let i = Math.ceil(-halfH / step); i * step <= halfH; i++) {
      if (i === 0) continue;
      const [, py] = toPx(0, i * step);
      if (py > 8 && py < height - 8) ctx.fillText(tick(i * step), ox - 4, py);
    }

    // The eigenvector lines, each labeled with its eigenvalue. The eigenvectors listed in the
    // readout (v₁ and v₂) are drawn as arrows later, on top of the eigenvector parts.
    const lines: { v: Vec2; text: string; name: string; color: string }[] = [];
    if (showLines.checked) {
      if (info.kind === "real") {
        info.vectors.forEach((v, i) => lines.push({ v, text: `λ${sub(i + 1)} = ${shortText(info.kind === "real" ? info.values[i] : 0)}`, name: `v${sub(i + 1)}`, color: EIG_COLORS[i] }));
      } else if (info.kind === "defective") {
        lines.push({ v: info.vector, text: `λ = ${shortText(info.value)}`, name: "v", color: EIG_COLORS[0] });
      }
      for (const line of lines) {
        const n = norm(line.v);
        let c = line.v[0] / n, s = line.v[1] / n;
        if (s < 0 || (s === 0 && c < 0)) { c = -c; s = -s; }   // Label the upper end
        const far = 3 * R;
        ctx.strokeStyle = line.color;
        ctx.lineWidth = 2;
        ctx.setLineDash([8, 6]);
        ctx.beginPath();
        ctx.moveTo(...toPx(-far * c, -far * s));
        ctx.lineTo(...toPx(far * c, far * s));
        ctx.stroke();
        ctx.setLineDash([]);
        const t = 0.82 * Math.min(halfW / Math.max(Math.abs(c), 1e-9), halfH / Math.max(Math.abs(s), 1e-9));
        label(line.text, t * c, t * s, line.color, -42 * s, -16 * c);
      }
    }

    // While a step is animated (animT is not null), the newest state moves from x_{k−1} toward x_k.
    const moving = (p: Vec2) => (animT === null ? apply(A, p) : stepBetween(A, info, p, animT));
    const circleNow = (count: number) => (animT === null ? circleAt(k, count) : circleAt(k - 1, count).map(moving));

    // The circle of starting states, after k steps, with some of its points.
    if (showCircle.checked && norm(x0) > 0) {
      const curve = circleNow(180);
      ctx.strokeStyle = CIRCLE_COLOR;
      ctx.lineWidth = 2;
      ctx.beginPath();
      curve.forEach((p, i) => { const [px, py] = toPx(...p); if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); });
      ctx.closePath();
      ctx.stroke();
      ctx.fillStyle = CIRCLE_COLOR;
      for (const p of circleNow(CIRCLE_DOTS)) {
        const [px, py] = toPx(...p);
        ctx.beginPath();
        ctx.arc(px, py, 3.5, 0, 2 * Math.PI);
        ctx.fill();
      }
    }

    // The path x₀ → x₁ → ⋯ → x_k, with a dot at each state.
    const xk = animT === null || k === 0 ? xs[k] : moving(xs[k - 1]);
    ctx.strokeStyle = "rgba(0, 0, 0, 0.35)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (let j = 0; j <= k; j++) {
      const [px, py] = toPx(...(j === k ? xk : xs[j]));
      if (j === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
    for (let j = 1; j < k; j++) {
      const [px, py] = toPx(...xs[j]);
      ctx.fillStyle = "rgba(0, 0, 0, 0.55)";
      ctx.beginPath();
      ctx.arc(px, py, 3, 0, 2 * Math.PI);
      ctx.fill();
    }

    // The eigenvector parts of x_k: two arrows from the origin, and dashed lines that complete the
    // parallelogram whose diagonal is x_k.
    if (showParts.checked && info.kind === "real" && coeffs) {
      const vectors = info.vectors, c = coordinates(vectors, xk);
      const parts = [0, 1].map(i => [c[i] * vectors[i][0], c[i] * vectors[i][1]] as Vec2);
      ctx.strokeStyle = "rgba(95, 99, 104, 0.6)";
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      for (const p of parts) { ctx.moveTo(...toPx(...p)); ctx.lineTo(...toPx(...xk)); }
      ctx.stroke();
      ctx.setLineDash([]);
      parts.forEach((p, i) => arrowBetween([0, 0], p, EIG_COLORS[i], 3));
    }

    // The eigenvectors v₁ and v₂ from the readout: thin arrows with a white edge, so they stand out
    // where they overlap the eigenvector parts.
    for (const line of lines) {
      arrowBetween([0, 0], line.v, "#fff", 5);
      arrowBetween([0, 0], line.v, line.color, 2);
      const n = norm(line.v);
      label(line.name, line.v[0], line.v[1], line.color, ...outward(line.v, 4).map((d, j) => d + (j === 0 ? -1 : 1) * 17 * [line.v[1], line.v[0]][j] / n) as [number, number]);
    }

    // The previous state, as a faded arrow: it fades as the new state moves away from it.
    if (k > 0) {
      ctx.globalAlpha = animT === null ? GHOST_ALPHA : 1 - (1 - GHOST_ALPHA) * animT;
      arrowBetween([0, 0], xs[k - 1], STATE_COLOR, 3);
      ctx.globalAlpha = 1;
    }

    // The current state, as an arrow, and x₀ as a handle.
    arrowBetween([0, 0], xk, STATE_COLOR, 3);
    const [hx, hy] = toPx(...x0);
    ctx.fillStyle = "#fff";
    ctx.strokeStyle = STATE_COLOR;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(hx, hy, 6.5, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    label("x₀", x0[0], x0[1], STATE_COLOR, ...outward(x0, 18));
    if (k > 0 && Math.hypot(...toPx(...xk).map((p, i) => p - [hx, hy][i])) > 20) {
      label(`x${sub(k)}`, xk[0], xk[1], STATE_COLOR, ...outward(xk, 20));
    }
  }

  // ⋘──────── Space (3D) ────────⋙
  // An orthographic view from the direction at angle `yaw` around the x₃-axis and `pitch` above the
  // x₁x₂-plane. `right` and `up` are the screen's directions in space.
  let right: Vec3 = [0, 1, 0], up: Vec3 = [0, 0, 1];
  function setView(): void {
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    right = [-sy, cy, 0];
    up = [-sp * cy, -sp * sy, cp];
  }
  const proj = (p: Vec3): [number, number] => [width / 2 + dot3(p, right) * scale, height / 2 - dot3(p, up) * scale];
  // An offset of `d` pixels on the screen, away from the origin in the direction of p.
  const outward3 = (p: Vec3, d: number): [number, number] => {
    const sx = dot3(p, right), sy = dot3(p, up), n = Math.hypot(sx, sy) || 1;
    return [(d * sx) / n, (-d * sy) / n];
  };

  // How each block of A is drawn and named. Eigenvector lines are numbered v₁, v₂, … in order.
  interface Look {
    block: Block3;
    color: string;
    n: number;                                          // The number of its eigenvector line, or 0
    name: string;                                       // Its part in the readout: "v₁ part" or "plane part"
    lines: { v: Vec3; name: string; text: string }[];   // Eigenvector lines, with their labels
    plane: [Vec3, Vec3] | null;                         // A plane in which A turns, or of eigenvectors
    planeText: string;
  }
  function looks3(): Look[] {
    let n = 0;
    return info3.blocks.map((b, i): Look => {
      const color = EIG3_COLORS[i];
      const base = { block: b, color, n: 0, name: "plane part", lines: [], plane: null, planeText: "" };
      if (b.kind === "complex") return { ...base, plane: b.basis, planeText: `|λ| = ${shortText(b.modulus)}` };
      if (b.eigvecs.length === 1) {
        n++;
        const text = b.mult === 1 ? `λ${sub(n)} = ${shortText(b.value)}` : `λ = ${shortText(b.value)}`;
        return { ...base, n, name: b.mult === 1 ? `v${sub(n)} part` : base.name, lines: [{ v: b.eigvecs[0], name: `v${sub(n)}`, text }] };
      }
      if (b.eigvecs.length === 2) return { ...base, plane: [b.eigvecs[0], b.eigvecs[1]], planeText: `λ = ${shortText(b.value)}` };
      return base;
    });
  }

  // Three circles of the sphere through x₀ (in the coordinate planes), after n steps.
  function sphereAt(n: number, count: number): Vec3[][] {
    const r = norm3(x03), M = matPow3(A3, n);
    return [[0, 1], [1, 2], [2, 0]].map(([i, j]) => Array.from({ length: count }, (_, s) => {
      const t = (2 * Math.PI * s) / count;
      const p: Vec3 = [0, 0, 0];
      p[i] = r * Math.cos(t);
      p[j] = r * Math.sin(t);
      return apply3(M, p);
    }));
  }

  function fitTarget3(): number {
    let reach = 0;
    for (let j = 0; j <= k; j++) reach = Math.max(reach, norm3(xs3[j]));
    if (showCircle.checked) {
      for (let j = 0; j <= k; j++) for (const c of sphereAt(j, 16)) for (const p of c) reach = Math.max(reach, norm3(p));
    }
    if (showLines.checked) for (const look of looks3()) for (const line of look.lines) reach = Math.max(reach, norm3(line.v));
    if (!Number.isFinite(reach)) reach = 1e12;
    return reach > 1e-9 ? reach * 1.2 : 2;
  }

  function polyline(points: Vec3[], close = false): void {
    ctx.beginPath();
    points.forEach((p, i) => { const [px, py] = proj(p); if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); });
    if (close) ctx.closePath();
  }

  function drawSpace(): void {
    setView();
    scale = Math.min(width, height) / (2 * R);
    const step = niceStep(2 * R);
    const nGrid = Math.max(1, Math.floor((0.9 * R) / step)), G = nGrid * step;
    const axes: Vec3[] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];

    // The x₁x₂-plane, as a grid.
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(128, 128, 128, 0.18)";
    for (let i = -nGrid; i <= nGrid; i++) {
      polyline([[i * step, -G, 0], [i * step, G, 0]]);
      ctx.stroke();
      polyline([[-G, i * step, 0], [G, i * step, 0]]);
      ctx.stroke();
    }

    // The axes, with tick labels beside them and their names at the positive ends.
    const reachAxis = G + 0.5 * step;
    ctx.strokeStyle = "rgba(60, 64, 67, 0.55)";
    for (const e of axes) { polyline([scale3(-reachAxis, e), scale3(reachAxis, e)]); ctx.stroke(); }
    ctx.font = "11px system-ui, sans-serif";
    ctx.fillStyle = "#80868b";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const tick = (v: number) => (Math.abs(v) >= 1e5 ? v.toExponential(0) : `${+v.toPrecision(6)}`).replace("-", "−");
    axes.forEach(e => {
      const sx = dot3(e, right), sy = -dot3(e, up), n = Math.hypot(sx, sy);
      if (n < 0.15) return;   // The axis points at the viewer
      const [ox, oy] = [(-sy / n) * 10, (sx / n) * 10];
      for (let i = -nGrid; i <= nGrid; i++) {
        if (i === 0) continue;
        const [px, py] = proj(scale3(i * step, e));
        ctx.fillText(tick(i * step), px + ox, py + oy);
      }
    });
    axes.forEach((e, i) => labelPx(`x${sub(i + 1)}`, proj(scale3(reachAxis, e)), "#5f6368", ...outward3(e, 12)));

    // The planes in which A turns or scales, as tinted disks, and the eigenvector lines.
    const looks = looks3();
    if (showLines.checked) {
      for (const look of looks) {
        if (!look.plane) continue;
        const [a, b] = look.plane;
        const e1 = scale3(1 / norm3(a), a);
        const b2 = add3(b, scale3(-dot3(b, e1), e1));
        const e2 = scale3(1 / norm3(b2), b2);
        const rim = Array.from({ length: 72 }, (_, s) => {
          const t = (2 * Math.PI * s) / 72;
          return add3(scale3(0.85 * R * Math.cos(t), e1), scale3(0.85 * R * Math.sin(t), e2));
        });
        ctx.fillStyle = look.color;
        ctx.globalAlpha = 0.08;
        polyline(rim, true);
        ctx.fill();
        ctx.globalAlpha = 0.7;
        ctx.strokeStyle = look.color;
        ctx.lineWidth = 1.5;
        ctx.setLineDash([8, 6]);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.globalAlpha = 1;
        // Label the upper right of the rim, away from the axes and the lines through the origin.
        const corner = add3(right, up);
        const spot = rim.reduce((p, q) => (dot3(q, corner) > dot3(p, corner) ? q : p));
        labelPx(look.planeText, proj(spot), look.color, 28, -12);
      }
      for (const look of looks) {
        for (const line of look.lines) {
          let u = scale3(1 / norm3(line.v), line.v);
          if (dot3(u, up) < 0) u = scale3(-1, u);   // Label the upper end
          ctx.strokeStyle = look.color;
          ctx.lineWidth = 2;
          ctx.setLineDash([8, 6]);
          polyline([scale3(-3 * R, u), scale3(3 * R, u)]);
          ctx.stroke();
          ctx.setLineDash([]);
          const [sx, sy] = [dot3(u, right), dot3(u, up)];
          const along = 0.82 * Math.min(width / 2 / scale / Math.max(Math.abs(sx), 1e-9), height / 2 / scale / Math.max(Math.abs(sy), 1e-9), 3 * R);
          labelPx(line.text, proj(scale3(along, u)), look.color, -42 * sy / (Math.hypot(sx, sy) || 1), -16 * sx / (Math.hypot(sx, sy) || 1));
        }
      }
    }

    // While a step is animated, the newest state moves from x_{k−1} toward x_k.
    const moving = (p: Vec3) => (animT === null ? apply3(A3, p) : stepBetween3(A3, info3, p, animT));

    // Three circles of the sphere of starting states, after k steps, with the points where they meet.
    if (showCircle.checked && norm3(x03) > 0) {
      const circles = animT === null ? sphereAt(k, 120) : sphereAt(k - 1, 120).map(c => c.map(moving));
      ctx.strokeStyle = CIRCLE_COLOR;
      ctx.lineWidth = 1.8;
      for (const c of circles) { polyline(c, true); ctx.stroke(); }
      ctx.fillStyle = CIRCLE_COLOR;
      for (const c of circles) {
        for (const s of [0, 60]) {
          const [px, py] = proj(c[s]);
          ctx.beginPath();
          ctx.arc(px, py, 3.5, 0, 2 * Math.PI);
          ctx.fill();
        }
      }
    }

    // The path x₀ → x₁ → ⋯ → x_k, with a dot at each state.
    const xk = animT === null || k === 0 ? xs3[k] : moving(xs3[k - 1]);
    ctx.strokeStyle = "rgba(0, 0, 0, 0.35)";
    ctx.lineWidth = 1.2;
    polyline([...xs3.slice(0, k), xk]);
    ctx.stroke();
    ctx.fillStyle = "rgba(0, 0, 0, 0.55)";
    for (let j = 1; j < k; j++) {
      const [px, py] = proj(xs3[j]);
      ctx.beginPath();
      ctx.arc(px, py, 3, 0, 2 * Math.PI);
      ctx.fill();
    }

    // A dashed drop line from x_k to the x₁x₂-plane, to show its height.
    if (Math.abs(xk[2]) > 1e-9 * Math.max(1, norm3(xk))) {
      const foot: Vec3 = [xk[0], xk[1], 0];
      ctx.strokeStyle = "rgba(60, 64, 67, 0.5)";
      ctx.lineWidth = 1.2;
      ctx.setLineDash([3, 4]);
      polyline([xk, foot]);
      ctx.stroke();
      ctx.setLineDash([]);
      const [fx, fy] = proj(foot);
      ctx.strokeStyle = "rgba(60, 64, 67, 0.6)";
      ctx.beginPath();
      ctx.arc(fx, fy, 3, 0, 2 * Math.PI);
      ctx.stroke();
    }

    // The parts of x_k, one in each block, as colored arrows that add tip to tail to x_k.
    if (showParts.checked && info3.blocks.length >= 2) {
      let at: Vec3 = [0, 0, 0];
      partsOf(info3, xk).forEach((p, i) => {
        const next = add3(at, p);
        arrowPx(proj(at), proj(next), looks[i].color, 3);
        at = next;
      });
    }

    // The eigenvectors from the readout, as thin arrows with a white edge.
    if (showLines.checked) {
      for (const look of looks) {
        for (const line of look.lines) {
          arrowPx(proj([0, 0, 0]), proj(line.v), "#fff", 5);
          arrowPx(proj([0, 0, 0]), proj(line.v), look.color, 2);
          labelPx(line.name, proj(line.v), look.color, ...outward3(line.v, 16));
        }
      }
    }

    // The previous state, fading, the current state, and x₀.
    if (k > 0) {
      ctx.globalAlpha = animT === null ? GHOST_ALPHA : 1 - (1 - GHOST_ALPHA) * animT;
      arrowPx(proj([0, 0, 0]), proj(xs3[k - 1]), STATE_COLOR, 3);
      ctx.globalAlpha = 1;
    }
    arrowPx(proj([0, 0, 0]), proj(xk), STATE_COLOR, 3);
    const [hx, hy] = proj(x03);
    ctx.fillStyle = "#fff";
    ctx.strokeStyle = STATE_COLOR;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(hx, hy, 6.5, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    labelPx("x₀", [hx, hy], STATE_COLOR, ...outward3(x03, 18));
    const [kx, ky] = proj(xk);
    if (k > 0 && Math.hypot(kx - hx, ky - hy) > 20) labelPx(`x${sub(k)}`, [kx, ky], STATE_COLOR, ...outward3(xk, 20));
  }

  // ⋘──────── Graphs, readout, and analysis in 3D ────────⋙
  function drawGraphs3(): void {
    drawGraph(graphXY, [0, 1, 2].map(i => ({ values: xs3.map(x => x[i]), color: COORD3_COLORS[i] })));
    const blocks = info3.blocks;
    const show = blocks.length >= 2 && blocks.every(b => b.kind === "complex" || isDiagonal(b));
    graphEig.hidden = !show;
    eigLegend.hidden = !show;
    eigNote.hidden = show;
    if (show) {
      const cs = xs3.map(x => blockCoordinates(info3, x));
      let i = 0;
      const series = looks3().flatMap(look => look.block.basis.map((_, j) => {
        const index = i++;
        return { values: cs.map(c => c[index]), color: look.color, dashed: j === 1 };
      }));
      drawGraph(graphEig, series);
    } else {
      eigNote.textContent = blocks.length === 1 && isDiagonal(blocks[0])
        ? "A = λI, so every nonzero vector is an eigenvector, and each state is λ times the one before."
        : blocks.length === 1
          ? "A has one eigenvalue, repeated three times, without enough eigenvectors to split the states into parts."
          : "A has a repeated eigenvalue without enough eigenvectors, so the states can't be split into parts that are each multiplied by a number.";
    }
  }

  // The legends of the graphs, which depend on the dimension and on the kinds of blocks of A.
  let legendKey = "";
  function updateLegends(): void {
    const looks = looks3();
    const key = dim === 3 ? looks.map(l => `${l.block.kind}${l.block.basis.length}${l.n}`).join() : "2";
    if (key === legendKey) return;
    legendKey = key;
    const item = (color: string, html: string, dashed = false) => `<span class="${dashed ? "dls-dashed" : ""}" style="--c: ${color}">${html}</span>`;
    const names = ["first", "second", "third"];
    if (dim === 2) {
      coordLegend.innerHTML = [0, 1].map(i => item(COORD_COLORS[i], `${names[i]} coordinate`)).join("");
      eigLegend.innerHTML = [0, 1].map(i => item(EIG_COLORS[i], $(`c_${i + 1} \\lambda_${i + 1}^k`))).join("");
    } else {
      coordLegend.innerHTML = [0, 1, 2].map(i => item(COORD3_COLORS[i], `${names[i]} coordinate`)).join("");
      eigLegend.innerHTML = looks.map(look => {
        if (look.block.kind === "complex") return item(look.color, `${$("\\vect{u}")} coefficient`) + item(look.color, `${$("\\vect{w}")} coefficient`, true);
        if (look.n) return item(look.color, $(`c_${look.n} \\lambda_${look.n}^k`));
        return item(look.color, "first plane coefficient") + item(look.color, "second plane coefficient", true);
      }).join("");
    }
    void typeset([eigLegend]);
  }

  function eigenItems3(): string {
    const m = (tex: string) => mathHTML(tex, redrawReadout);
    const lineSwatch = (color: string) => `<span class="dls-swatch" style="color: ${color}"></span>`;
    const planeSwatch = (color: string) => `<span class="dls-swatch dls-swatch-plane" style="color: ${color}"></span>`;
    const vec = (v: Vec3) => `(${v.map(short).join(", ")})`;
    return looks3().map(look => {
      const b = look.block, c = look.color;
      if (b.kind === "complex") {
        return `<li style="color: ${c}">${planeSwatch(c)}${m(`\\lambda = ${short(b.re)} \\pm ${short(b.im)} i`)}: ${m(`|\\lambda| ${eqTex(b.modulus)}`)}, turning ${m(`\\theta ${degTex(b.angle / DEG)}^\\circ`)} per step in a plane</li>`;
      }
      const lam = look.n && b.mult === 1 ? `\\lambda_${look.n}` : "\\lambda";
      const value = m(`${lam} ${eqTex(b.value)}`);
      const v = look.lines.length ? m(`\\vect{v}_${look.n} = ${vec(look.lines[0].v)}`) : "";
      if (b.mult === 1) return `<li style="color: ${c}">${lineSwatch(c)}${m(`${lam} ${eqTex(b.value)}, \\enspace \\vect{v}_${look.n} = ${vec(b.eigvecs[0])}`)}</li>`;
      if (isDiagonal(b)) {
        return b.mult === 3 ? `<li>${value} (three times); every nonzero vector is an eigenvector</li>`
          : `<li style="color: ${c}">${planeSwatch(c)}${value} (twice); its eigenvectors fill a plane</li>`;
      }
      if (look.lines.length) return `<li style="color: ${c}">${lineSwatch(c)}${value} (${times(b.mult)}), with one eigenvector line ${v}</li>`;
      return `<li style="color: ${c}">${planeSwatch(c)}${value} (three times), with its eigenvectors filling only a plane</li>`;
    }).join("");
  }

  function sumTex3(): string[] {
    const xk = xs3[k];
    const K = `{${k}}`;
    const looks = looks3();
    if (looks.length === 3) {
      // Three distinct real eigenvalues: x_k = c₁λ₁ᵏv₁ + c₂λ₂ᵏv₂ + c₃λ₃ᵏv₃.
      const c = blockCoordinates(info3, x03);
      const l = looks.map(look => (look.block.kind === "real" ? look.block.value : 0));
      const col = (i: number, tex: string) => colorTex(looks[i].color, tex);
      const f = [0, 1, 2].map(i => c[i] * l[i] ** k);
      return [
        `\\vect{x}_${K} = ${[0, 1, 2].map(i => col(i, `c_${i + 1} \\lambda_${i + 1}^${K} \\vect{v}_${i + 1}`)).join(" + ")}`,
        `= ${[0, 1, 2].map(i => col(i, `${paren(fixedTex(c[i]))}${paren(fixedTex(l[i]))}^${K} \\vect{v}_${i + 1}`)).join(" + ")}`,
        `= ${col(0, `${fixedTex(f[0])}\\vect{v}_1`)} ${[1, 2].map(i => `${f[i] < 0 ? "-" : "+"} ${col(i, `${fixedTex(Math.abs(f[i]))}\\vect{v}_${i + 1}`)}`).join(" ")}`,
        `= ${vecFixed(xk)}`,
      ];
    }
    if (looks.length === 2) {
      const parts = partsOf(info3, xk);
      return [`\\vect{x}_${K} = A^${K} \\vect{x}_0`, `= ${parts.map((p, i) => colorTex(looks[i].color, vecFixed(p))).join(" + ")}`, `= ${vecFixed(xk)}`];
    }
    const b = info3.blocks[0];
    if (b.kind === "real" && isDiagonal(b)) {
      return [`\\vect{x}_${K} = \\lambda^${K} \\vect{x}_0 = ${paren(short(b.value))}^${K} ${vecFixed(x03)}`, `= ${vecFixed(xk)}`];
    }
    return [`\\vect{x}_${K} = A^${K} \\vect{x}_0 = ${vecFixed(xk)}`];
  }

  function statusText3(): { text: string; color: string | null } {
    const sizeWord = (x: number) => (Math.abs(x) < 1 - 1e-9 ? "shrinks" : Math.abs(x) > 1 + 1e-9 ? "grows" : "keeps its size");
    const flips = (x: number) => (x < 0 ? ", flipping sign at each step" : "");
    const spiral = (r: number) => (r < 1 - 1e-9 ? "spiral inward" : r > 1 + 1e-9 ? "spiral outward" : "go around an ellipse");
    if (norm3(x03) < 1e-12) return { text: "x₀ = 0, so every state is 0.", color: null };
    const looks = looks3();
    const first = info3.blocks[0];
    if (looks.length === 1 && first.kind === "real" && isDiagonal(first)) {
      const l = first.value;
      return { text: `A = λI, so every nonzero vector is an eigenvector, and x<sub>k</sub> = (${shortText(l)})<sup>k</sup> x₀ stays on the line through x₀. Each step, the state ${sizeWord(l)}${flips(l)}.`, color: null };
    }

    // x₀ is an eigenvector if Ax₀ is a multiple of x₀.
    const Ax = apply3(A3, x03);
    const l = dot3(Ax, x03) / dot3(x03, x03);
    if (norm3(add3(Ax, scale3(-l, x03))) < 1e-9 * Math.max(norm3(Ax), norm3(x03))) {
      const look = looks.find(lk => lk.block.kind === "real" && Math.abs(lk.block.value - l) < 1e-6 * Math.max(1, Math.abs(l)));
      const line = look?.lines.find(ln => norm3(cross3(ln.v, x03)) < 1e-9 * norm3(ln.v) * norm3(x03));
      const where = line ? `<strong>x₀ is on the ${line.name} line</strong>, so it is an eigenvector` : `<strong>x₀ is an eigenvector</strong> for λ = ${shortText(l)}`;
      return {
        text: `${where}: every state stays on the line through x₀, and x<sub>k</sub> = (${shortText(l)})<sup>k</sup> x₀. Each step, the state ${sizeWord(l)}${flips(l)}.`,
        color: look?.color ?? null,
      };
    }
    if (looks.length === 1) {
      const b = first as Extract<Block3, { kind: "real" }>;
      const shape = b.eigvecs.length === 1 ? "line" : "plane";
      const end = Math.abs(b.value) < 1 - 1e-9 ? "Because |λ| < 1, the states still approach 0." : "The states grow at least like k.";
      return { text: `A has the single eigenvalue λ = ${shortText(b.value)}, but its eigenvectors fill only a ${shape}. States that start off that ${shape} turn toward it at each step. ${end}`, color: null };
    }

    const parts = partsOf(info3, x03);
    const sizes = parts.map(norm3);
    const biggest = Math.max(...sizes);
    const active = looks.map((_, i) => i).filter(i => sizes[i] > 1e-9 * biggest);
    if (active.length === 1) {
      const look = looks[active[0]], b = look.block;
      if (b.kind === "complex") {
        return { text: `<strong>x₀ is in the plane</strong> where A turns, so every state stays in that plane: the states turn about ${+(b.angle / DEG).toFixed(1)}° per step and ${spiral(b.modulus)}.`, color: look.color };
      }
      return { text: `<strong>x₀ is in the plane</strong> that A turns toward the ${look.lines[0]?.name ?? "eigenvector"} line, so every state stays in that plane and turns toward the line.`, color: look.color };
    }
    const describe = (i: number) => {
      const look = looks[i], b = look.block;
      if (b.kind === "complex") return `the plane part turns about ${+(b.angle / DEG).toFixed(1)}° and ${spiral(b.modulus).replace(/^spiral/, "spirals").replace(/^go /, "goes ")}`;
      if (isDiagonal(b)) return `the ${look.name} ${sizeWord(b.value)}${flips(b.value)}`;
      return `the ${look.name} ${Math.abs(b.value) < 1 ? "shrinks" : "grows"} while turning toward the ${look.lines[0]?.name ?? "eigenvector"} line`;
    };
    const list = active.map(describe);
    let text = `Each step, ${list.length === 2 ? `${list[0]}, and ${list[1]}` : `${list[0]}, ${list[1]}, and ${list[2]}`}.`;
    // The part with the largest |λ| among those of x₀ takes over.
    const top = Math.max(...active.map(i => blockSize(looks[i].block)));
    const winners = active.filter(i => blockSize(looks[i].block) > top - 1e-9);
    if (winners.length > 1) return { text: `${text} Some parts change size at the same rate, so no one part takes over.`, color: null };
    const w = winners[0], look = looks[w], b = look.block;
    const defective = b.kind === "real" && !isDiagonal(b);
    const where = look.lines.length ? `on the ${look.lines[0].name} line` : "in the plane";
    if (top < 1 - 1e-9) text += ` The ${look.name} shrinks slowest, so the states approach 0, nearly ${where}.`;
    else if (top > 1 + 1e-9) text += ` The ${look.name} grows fastest, so the states end up nearly ${where}, growing.`;
    else if (defective) text += ` The ${look.name} grows like k, so the states end up nearly ${where}.`;
    else if (b.kind === "complex") text += " The other parts fade away, so the states end up going around an ellipse in the plane.";
    else if (b.value > 0) text += ` The other parts fade away, so the states approach (${parts[w].map(x => fixedText(x)).join(", ")}).`;
    else text += ` The other parts fade away, so the states end up jumping between (${parts[w].map(x => fixedText(x)).join(", ")}) and its negative.`;
    return { text, color: null };
  }

  function writeAnalysis3(): string[] {
    const out: string[] = [];
    const Atex = colTexMat(A3);
    const looks = looks3();
    const named = (n: number, v: Vec3) => `\\vect{v}_${n} ${approxVec(v)} ${vecShort(v)}`;
    const list = (items: string[]) => (items.length === 2 ? items.join(" and ") : `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`);
    if (looks.length === 3) {
      const values = looks.map(look => (look.block.kind === "real" ? look.block.value : 0));
      out.push(`<p>The eigenvalues of ${$(`A = ${Atex}`)} are ${list(values.map((l, i) => $(`\\lambda_${i + 1} ${eqTex(l)}`)))}, with eigenvectors
        ${$$(`${looks.map(look => named(look.n, look.lines[0].v)).join(", \\qquad ")}.`)}</p>`);
    } else {
      const items = looks.map(look => {
        const b = look.block;
        if (b.kind === "complex") {
          const [u, w] = b.basis;
          return `<li>The complex pair
            ${$$(`\\lambda = ${short(b.re)} \\pm ${short(b.im)} i = r (\\cos \\theta \\pm i \\sin \\theta),`)}
            with ${$(`r = |\\lambda| ${eqTex(b.modulus)}`)} and ${$(`\\theta ${degTex(b.angle / DEG)}^\\circ`)}.
            An eigenvector for ${$(`${short(b.re)} + ${short(b.im)} i`)} is ${$("\\vect{u} + i \\vect{w}")}, with
            ${$$(`\\vect{u} ${approxVec(u)} ${vecShort(u)}, \\qquad \\vect{w} ${approxVec(w)} ${vecShort(w)}.`)}
            No real vector in the plane of ${$("\\vect{u}")} and ${$("\\vect{w}")} is an eigenvector: in that plane, ${$("A")} turns by ${$("\\theta")} and scales by ${$("r")}, since
            ${$$(`A \\vect{u} = ${short(b.re)} \\vect{u} - ${short(b.im)} \\vect{w}, \\qquad A \\vect{w} = ${short(b.im)} \\vect{u} + ${short(b.re)} \\vect{w}.`)}</li>`;
        }
        const lam = look.n && b.mult === 1 ? `\\lambda_${look.n}` : "\\lambda";
        if (b.mult === 1) return `<li>${$(`${lam} ${eqTex(b.value)}`)}, with the eigenvector ${$(named(look.n, b.eigvecs[0]))}.</li>`;
        if (isDiagonal(b)) {
          return `<li>${$(`\\lambda ${eqTex(b.value)}`)}, ${times(b.mult)}, ${b.mult === 3 ? "and every nonzero vector is an eigenvector"
            : `and its eigenvectors fill the plane of ${$(vecShort(b.eigvecs[0]))} and ${$(vecShort(b.eigvecs[1]))}`}.</li>`;
        }
        const span = b.eigvecs.length === 1 ? `only the nonzero multiples of ${$(named(look.n, b.eigvecs[0]))}`
          : `only the plane of ${$(vecShort(b.eigvecs[0]))} and ${$(vecShort(b.eigvecs[1]))}`;
        return `<li>${$(`\\lambda ${eqTex(b.value)}`)}, ${times(b.mult)}, but its eigenvectors are ${span}.
          So ${$("A")} doesn't just multiply ${b.mult === 3 ? "every vector" : "the vectors of its plane"} by ${$("\\lambda")}: it also turns them toward the eigenvectors.</li>`;
      });
      out.push(`<p>The eigenvalues of ${$(`A = ${Atex}`)}:</p><ul>${items.join("")}</ul>`);
    }

    if (looks.length >= 2 && norm3(x03) > 1e-12) {
      const c = blockCoordinates(info3, x03);
      const parts = partsOf(info3, x03);
      let i = 0;
      const coeffs = looks.map(look => look.block.basis.map(() => c[i++]));
      const start = looks.map((look, j) => {
        const b = look.block, cs = coeffs[j];
        if (b.kind === "complex") return colorTex(look.color, `${paren(fixedTex(cs[0]))} \\vect{u} + ${paren(fixedTex(cs[1]))} \\vect{w}`);
        if (b.mult === 1) return colorTex(look.color, `${paren(fixedTex(cs[0]))} \\vect{v}_${look.n}`);
        return colorTex(look.color, vecFixed(parts[j]));
      });
      out.push(`<p>The starting state is a sum of one part from each of these:
        ${$$(`\\vect{x}_0 = ${vecFixed(x03)} = ${start.join(" + ")}.`)}</p>`);
      if (info3.blocks.every(b => b.kind === "complex" || isDiagonal(b))) {
        const terms = looks.map((look, j) => {
          const b = look.block, cs = coeffs[j];
          if (b.kind === "complex") {
            const [al, be] = cs.map(x => fixedTex(x));
            return colorTex(look.color, `${paren(short(b.modulus))}^k \\left[ \\left(${al} \\cos k\\theta + ${paren(be)} \\sin k\\theta\\right) \\vect{u} + \\left(${be} \\cos k\\theta - ${paren(al)} \\sin k\\theta\\right) \\vect{w} \\right]`);
          }
          if (b.mult === 1) return colorTex(look.color, `${paren(fixedTex(cs[0]))} ${paren(short(b.value))}^k \\vect{v}_${look.n}`);
          return colorTex(look.color, `${paren(short(b.value))}^k ${vecFixed(parts[j])}`);
        });
        const how = looks.some(look => look.block.kind === "complex")
          ? `Each step multiplies the eigenvector part by its eigenvalue, and turns the plane part by ${$("\\theta")} while scaling it by ${$("r")}, so`
          : "Each step multiplies each part by its own eigenvalue, so";
        out.push(`<p>${how} ${$$(`\\vect{x}_k = ${terms.join(" + ")}.`)}</p>`);
      }
    }
    return out;
  }

  // ⋘──────── Graphs against k ────────⋙
  // A `dashed` series has a dashed line and hollow dots, to tell it apart from a series of the same color.
  function drawGraph(c: HTMLCanvasElement, series: { values: number[]; color: string; dashed?: boolean }[]): void {
    const g = c.getContext("2d")!;
    const [w, h] = sizeCanvas(c, g);
    if (w === 0 || h === 0) return;
    const left = 46, right = 24, top = 10, bottom = 24;
    let lo = 0, hi = 0;
    for (const s of series) for (let j = 0; j <= k; j++) {
      if (Number.isFinite(s.values[j])) { lo = Math.min(lo, s.values[j]); hi = Math.max(hi, s.values[j]); }
    }
    if (hi - lo < 1e-12) { hi += 1; lo -= 1; }
    const pad = 0.08 * (hi - lo);
    lo -= pad; hi += pad;
    const X = (j: number) => left + ((w - left - right) * j) / steps;
    const Y = (v: number) => top + ((h - top - bottom) * (hi - v)) / (hi - lo);

    // Grid lines and tick labels.
    g.font = "11px system-ui, sans-serif";
    g.fillStyle = "#80868b";
    g.lineWidth = 1;
    const yStep = niceStep(hi - lo, 4);
    g.textAlign = "right";
    g.textBaseline = "middle";
    for (let i = Math.ceil(lo / yStep); i * yStep <= hi; i++) {
      const y = Y(i * yStep);
      g.strokeStyle = i === 0 ? "rgba(60, 64, 67, 0.55)" : "rgba(128, 128, 128, 0.16)";
      g.beginPath(); g.moveTo(left, y); g.lineTo(w - right, y); g.stroke();
      const v = i * yStep;
      g.fillText((Math.abs(v) >= 1e5 ? v.toExponential(0) : `${+v.toPrecision(6)}`).replace("-", "−"), left - 5, y);
    }
    const xStep = Math.max(1, niceStep(steps, 5));
    g.textAlign = "center";
    g.textBaseline = "top";
    for (let j = 0; j <= steps; j += xStep) g.fillText(String(j), X(j), h - bottom + 5);
    g.textAlign = "left";
    g.fillText("k", w - right + 9, h - bottom - 14);

    // The current step.
    g.strokeStyle = "rgba(0, 0, 0, 0.25)";
    g.setLineDash([4, 4]);
    g.beginPath(); g.moveTo(X(k), top); g.lineTo(X(k), h - bottom); g.stroke();
    g.setLineDash([]);

    // Each series: points joined by thin lines, up to step k.
    g.save();
    g.beginPath();
    g.rect(left, 0, w - left - right + 6, h);
    g.clip();
    for (const s of series) {
      g.strokeStyle = s.color;
      g.globalAlpha = 0.5;
      g.lineWidth = 1.5;
      if (s.dashed) g.setLineDash([5, 4]);
      g.beginPath();
      for (let j = 0; j <= k; j++) { if (j === 0) g.moveTo(X(j), Y(s.values[j])); else g.lineTo(X(j), Y(s.values[j])); }
      g.stroke();
      g.setLineDash([]);
      g.globalAlpha = 1;
      g.fillStyle = s.dashed ? "#fff" : s.color;
      g.lineWidth = 1.5;
      for (let j = 0; j <= k; j++) {
        g.beginPath();
        g.arc(X(j), Y(s.values[j]), j === k ? 4.5 : 3, 0, 2 * Math.PI);
        g.fill();
        if (s.dashed) g.stroke();
      }
    }
    g.restore();
  }

  function drawGraphs(): void {
    if (dim === 3) { drawGraphs3(); return; }
    drawGraph(graphXY, [0, 1].map(i => ({ values: xs.map(x => x[i]), color: COORD_COLORS[i] })));
    const real = info.kind === "real" && coeffs !== null;
    graphEig.hidden = !real;
    eigLegend.hidden = !real;
    eigNote.hidden = real;
    if (real && info.kind === "real" && coeffs) {
      const c = coeffs, values = info.values;
      drawGraph(graphEig, [0, 1].map(i => ({ values: xs.map((_, j) => c[i] * values[i] ** j), color: EIG_COLORS[i] })));
    } else {
      eigNote.textContent = info.kind === "complex"
        ? "A has complex eigenvalues, so it has no real eigenvectors to split the states into."
        : info.kind === "scalar"
          ? "A = λI, so every nonzero vector is an eigenvector, and each state is λ times the one before."
          : "A has only one eigenvector line, so the states can't be split into two eigenvector parts.";
    }
  }

  // ⋘──────── Readout ────────⋙
  const redrawReadout = () => updateReadout();

  function eigenItems(): string {
    if (dim === 3) return eigenItems3();
    const m = (tex: string) => mathHTML(tex, redrawReadout);
    const swatch = (color: string) => `<span class="dls-swatch" style="color: ${color}"></span>`;
    switch (info.kind) {
      case "real":
        return info.values.map((value, i) => `<li style="color: ${EIG_COLORS[i]}">${swatch(EIG_COLORS[i])}${m(`\\lambda_${i + 1} ${eqTex(value)}, \\enspace \\vect{v}_${i + 1} = (${(info.kind === "real" ? info.vectors[i] : [0, 0]).map(short).join(", ")})`)}</li>`).join("");
      case "scalar":
        return `<li>${m(`\\lambda ${eqTex(info.value)}`)} (repeated); every nonzero vector is an eigenvector</li>`;
      case "defective":
        return `<li style="color: ${EIG_COLORS[0]}">${swatch(EIG_COLORS[0])}${m(`\\lambda ${eqTex(info.value)}, \\enspace \\vect{v} = (${info.vector.map(short).join(", ")})`)}</li><li>(repeated, with one eigenvector line)</li>`;
      case "complex":
        return `<li>${m(`\\lambda = ${short(info.re)} \\pm ${short(info.im)} i`)}</li><li>${m(`|\\lambda| ${eqTex(info.modulus)}`)}, turning ${m(`\\theta ${degTex((info.angle * 180) / Math.PI)}^\\circ`)} per step</li>`;
    }
  }

  function sumTex(): string[] {
    if (dim === 3) return sumTex3();
    const xk = xs[k];
    const K = `{${k}}`;
    if (info.kind === "real" && coeffs) {
      const c = coeffs, l = info.values;
      // Each eigenvector's term in its color, as in the eigenvalue list and the plot.
      const rgb = (hex: string) => [1, 3, 5].map(j => parseInt(hex.slice(j, j + 2), 16)).join(",");
      const col = (i: number, tex: string) => `{\\color[RGB]{${rgb(EIG_COLORS[i])}}${tex}}`;
      const general = `\\vect{x}_${K} = ${col(0, `c_1 \\lambda_1^${K} \\vect{v}_1`)} + ${col(1, `c_2 \\lambda_2^${K} \\vect{v}_2`)}`;
      const term = (i: number) => col(i, `${paren(fixedTex(c[i]))}${paren(fixedTex(l[i]))}^${K} \\vect{v}_${i + 1}`);
      const f = [0, 1].map(i => c[i] * l[i] ** k);
      const second = `${f[1] < 0 ? "-" : "+"} ${col(1, `${fixedTex(Math.abs(f[1]))}\\vect{v}_2`)}`;
      return [general, `= ${term(0)} + ${term(1)}`, `= ${col(0, `${fixedTex(f[0])}\\vect{v}_1`)} ${second}`, `= ${vecFixed(xk)}`];
    }
    if (info.kind === "scalar") {
      return [`\\vect{x}_${K} = \\lambda^${K} \\vect{x}_0 = ${paren(short(info.value))}^${K} ${vecFixed(x0)}`, `= ${vecFixed(xk)}`];
    }
    return [`\\vect{x}_${K} = A^${K} \\vect{x}_0 = ${vecFixed(xk)}`];
  }

  function updateReadout(): void {
    eigList.innerHTML = eigenItems();
    sumBox.classList.toggle("dls-sum-3", dim === 3);
    sumBox.innerHTML = sumTex().map(t => `<div>${mathHTML(t, redrawReadout)}</div>`).join("");
    const s = statusText();
    status.innerHTML = s.text;
    status.classList.toggle("dls-on-line", s.color !== null);
    status.style.setProperty("--dls-line-color", s.color ?? "");
  }

  // ⋘──────── What the states do ────────⋙
  // A sentence for the readout (plain text, updated while dragging) and the analysis below.
  function statusText(): { text: string; color: string | null } {
    if (dim === 3) return statusText3();
    const size = (x: number) => (Math.abs(x) < 1 - 1e-9 ? "shrinks" : Math.abs(x) > 1 + 1e-9 ? "grows" : "keeps its size");
    const flips = (x: number) => (x < 0 ? ", flipping sign at each step" : "");
    if (norm(x0) < 1e-12) return { text: "x₀ = 0, so every state is 0.", color: null };
    switch (info.kind) {
      case "real": {
        const [l1, l2] = info.values;
        const on = lineOfX0();
        if (on !== null) {
          const l = info.values[on];
          return {
            text: `<strong>x₀ is on the v${sub(on + 1)} line</strong>, so it is an eigenvector: every state stays on that line, and x<sub>k</sub> = (${shortText(l)})<sup>k</sup> x₀. Each step, the state ${size(l)}${flips(l)}.`,
            color: EIG_COLORS[on],
          };
        }
        const parts = `Each step, the v₁ part ${size(l1)}${flips(l1)}, and the v₂ part ${size(l2)}${flips(l2)}.`;
        const f = fate(info);
        if (Math.abs(Math.abs(l1) - Math.abs(l2)) < 1e-9) {
          return { text: `${parts} The parts change size at the same rate, so neither one takes over.`, color: null };
        }
        const end = f === "decays" ? "The v₂ part shrinks faster, so the states approach 0 along the v₁ line."
          : f === "grows" ? "The v₁ part grows faster, so the states end up nearly on the v₁ line, growing."
            : f === "saddle" ? "The v₂ part fades away, so the states end up nearly on the v₁ line, growing."
              : Math.abs(l1 - 1) < 1e-9 ? `The v₂ part fades away, so the states approach c₁v₁ = (${xsLimit().map(x => fixedText(x)).join(", ")}).`
                : "The v₂ part fades away, so the states end up jumping between c₁v₁ and −c₁v₁.";
        return { text: `${parts} ${end}`, color: null };
      }
      case "scalar": {
        const l = info.value;
        return { text: `A = λI, so every nonzero vector is an eigenvector, and x<sub>k</sub> = (${shortText(l)})<sup>k</sup> x₀ stays on the line through x₀. Each step, the state ${size(l)}${flips(l)}.`, color: EIG_COLORS[0] };
      }
      case "defective": {
        const l = info.value;
        if (Math.abs(x0[0] * info.vector[1] - x0[1] * info.vector[0]) < 1e-9 * norm(x0) * norm(info.vector)) {
          return { text: `<strong>x₀ is on the eigenvector line</strong>, so every state stays on it, and x<sub>k</sub> = (${shortText(l)})<sup>k</sup> x₀.`, color: EIG_COLORS[0] };
        }
        const where = Math.abs(l) < 1 - 1e-9 ? "Because |λ| < 1, the states still approach 0, but they first swing toward the line."
          : "The states grow at least like k, turning toward the eigenvector line.";
        return { text: `A has only one eigenvector line. States off the line turn toward it at each step: x<sub>k</sub> = λ<sup>k</sup>x₀ + kλ<sup>k−1</sup>(A − λI)x₀. ${where}`, color: null };
      }
      case "complex": {
        const r = info.modulus;
        const shape = r < 1 - 1e-9 ? "spiral inward to 0" : r > 1 + 1e-9 ? "spiral outward" : "go around one ellipse";
        return { text: `No real vector keeps its direction, so the states circle the origin, about ${+((info.angle * 180) / Math.PI).toFixed(1)}° per step on average. Because |λ| = ${shortText(r)}, they ${shape}.`, color: null };
      }
    }
  }

  // The limit c₁v₁, when λ₁ = 1.
  function xsLimit(): Vec2 {
    if (info.kind !== "real" || !coeffs) return [0, 0];
    return [coeffs[0] * info.vectors[0][0], coeffs[0] * info.vectors[0][1]];
  }

  // ⋘──────── The analysis below the plots (typeset, so not redone while dragging) ────────⋙
  let analysisTimer: number | null = null;
  function scheduleAnalysis(): void {
    if (analysisTimer !== null) window.clearTimeout(analysisTimer);
    analysisTimer = window.setTimeout(() => { analysisTimer = null; writeAnalysis(); }, 250);
  }

  function writeAnalysis(): void {
    const Atex = colTexMat(A);
    const parts: string[] = dim === 3 ? writeAnalysis3() : [];
    const x0tex = vecFixed(x0);
    if (dim === 2) switch (info.kind) {
      case "real": {
        const [l1, l2] = info.values;
        const [v1, v2] = info.vectors;
        const c = coeffs!;
        parts.push(`<p>The eigenvalues of ${$(`A = ${Atex}`)} are ${$(`\\lambda_1 ${eqTex(l1)}`)} and ${$(`\\lambda_2 ${eqTex(l2)}`)}, with eigenvectors
          ${$$(`\\vect{v}_1 ${approxVec(v1)} ${vecShort(v1)}, \\qquad \\vect{v}_2 ${approxVec(v2)} ${vecShort(v2)}.`)}</p>`);
        parts.push(`<p>The starting state is the linear combination
          ${$$(`\\vect{x}_0 = ${x0tex} = ${paren(fixedTex(c[0]))} ${vecShort(v1)} + ${paren(fixedTex(c[1]))} ${vecShort(v2)}.`)}</p>`);
        parts.push(`<p>Each step multiplies the first part by ${$(`\\lambda_1`)} and the second part by ${$(`\\lambda_2`)}, so
          ${$$(`\\vect{x}_k = ${paren(fixedTex(c[0]))} ${paren(short(l1))}^k ${vecShort(v1)} + ${paren(fixedTex(c[1]))} ${paren(short(l2))}^k ${vecShort(v2)}.`)}</p>`);
        break;
      }
      case "scalar":
        parts.push(`<p>The matrix ${$(`A = ${Atex}`)} is ${$(`${short(info.value)} I`)}, so ${$(`A \\vect{x} = ${short(info.value)} \\vect{x}`)} for every vector ${$("\\vect{x}")}: every nonzero vector is an eigenvector, with eigenvalue ${$(short(info.value))}.
          Starting from ${$(`\\vect{x}_0 = ${x0tex}`)},
          ${$$(`\\vect{x}_k = ${paren(short(info.value))}^k ${x0tex}.`)}</p>`);
        break;
      case "defective": {
        const l = info.value;
        const S: Mat2 = [[A[0][0] - l, A[0][1]], [A[1][0], A[1][1] - l]];
        const w = apply(S, x0);
        parts.push(`<p>The matrix ${$(`A = ${Atex}`)} has the repeated eigenvalue ${$(`\\lambda ${eqTex(l)}`)}, but its eigenvectors are only the nonzero multiples of ${$(`\\vect{v} = ${vecShort(info.vector)}`)}.
          So ${$("\\vect{x}_0")} can't be split into two eigenvector parts.
          Instead, ${$("A = \\lambda I + N")} with ${$("N = A - \\lambda I")}, and ${$("N^2 = 0")}, so
          ${$$(`\\vect{x}_k = \\lambda^k \\vect{x}_0 + k \\lambda^{k-1} N \\vect{x}_0 = ${paren(short(l))}^k ${x0tex} + k ${paren(short(l))}^{k-1} ${vecFixed(w)}.`)}
          The vector ${$(`N \\vect{x}_0 = ${vecFixed(w)}`)} is on the eigenvector line, and its coefficient ${$("k \\lambda^{k-1}")} grows relative to ${$("\\lambda^k")}, so the states turn toward the eigenvector line.</p>`);
        break;
      }
      case "complex": {
        const deg = (info.angle * 180) / Math.PI;
        parts.push(`<p>The eigenvalues of ${$(`A = ${Atex}`)} are the complex numbers
          ${$$(`\\lambda = ${short(info.re)} \\pm ${short(info.im)} i = r (\\cos \\theta \\pm i \\sin \\theta),`)}
          with ${$(`r = |\\lambda| ${eqTex(info.modulus)}`)} and ${$(`\\theta ${degTex(deg)}^\\circ`)}.
          No real vector is an eigenvector, so every state turns at each step.
          In a suitable basis, ${$("A")} rotates by ${$("\\theta")} and then scales by ${$("r")}, so ${$("\\vect{x}_k")} goes around the origin about once every ${$(`360^\\circ / \\theta \\approx ${(360 / deg).toFixed(1)}`)} steps, while its size is multiplied by about ${$("r^k")}.</p>`);
        break;
      }
    }
    parts.push(`<p>${statusText().text}</p>`);
    analysis.innerHTML = parts.join("");
    void typeset([analysis]);
  }

  const colTexMat = (M: number[][]) => `\\begin{bmatrix} ${M.map(row => row.map(short).join(" & ")).join(" \\\\ ")} \\end{bmatrix}`;
  const approxVec = (v: number[]) => (v.some(x => Math.abs(+x.toFixed(3) - x) > 1e-9) ? "\\approx" : "=");

  // ⋘──────── Updating ────────⋙
  function updateStepControls(): void {
    slider.max = String(steps);
    slider.value = String(k);
    kLabel.textContent = `k = ${k}`;
    backButton.disabled = k === 0;
    resetButton.disabled = k === 0;
    forwardButton.disabled = k === steps;
  }

  function redraw(): void {
    updateStepControls();
    refit();
    drawPlane();
    drawGraphs();
    updateReadout();
  }

  // ⋘──────── Animating a step ────────⋙
  // A step forward by one animates the new state: it starts as a copy of the previous state and
  // moves to its place (stepBetween: each eigenvector part grows or shrinks by its own eigenvalue),
  // while the previous state's arrow fades. Jumps, steps back, and reduced motion skip it.
  let animT: number | null = null;     // Eased progress of the animated step, from 0 to 1
  let animFrame: number | null = null;
  const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)");

  function cancelAnimation(): void {
    if (animFrame !== null) cancelAnimationFrame(animFrame);
    animFrame = null;
    animT = null;
  }

  function animateStep(): void {
    cancelAnimation();
    const start = performance.now();
    const frame = (now: number) => {
      const u = Math.min((now - start) / STEP_ANIMATION_MS, 1);
      animT = u < 1 ? (u < 0.5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2) : null;   // Ease in and out
      animFrame = u < 1 ? requestAnimationFrame(frame) : null;
      drawPlane();
    };
    animT = 0;
    animFrame = requestAnimationFrame(frame);
  }

  function setK(next: number): void {
    next = Math.min(Math.max(next, 0), steps);
    const animate = next === k + 1 && !dragging && !reducedMotion?.matches;
    k = next;
    if (animate) animateStep(); else cancelAnimation();
    redraw();
    save();
  }

  function stop(): void {
    if (playTimer !== null) window.clearInterval(playTimer);
    playTimer = null;
    playButton.textContent = "▶ Play";
    playButton.setAttribute("aria-pressed", "false");
  }

  function play(): void {
    if (k >= steps) setK(0);
    playButton.textContent = "⏸ Pause";
    playButton.setAttribute("aria-pressed", "true");
    playTimer = window.setInterval(() => {
      if (k >= steps) { stop(); return; }
      setK(k + 1);
      if (k >= steps) stop();
    }, PLAY_INTERVAL_MS);
  }

  function onSystemChange(): void {
    cancelAnimation();
    recompute();
    updateLegends();
    redraw();
    scheduleAnalysis();
    save();
  }

  // ⋘──────── Events ────────⋙
  aInputs.forEach(input => input.addEventListener("input", () => { if (readMatrix()) onSystemChange(); }));
  xInputs.forEach(input => input.addEventListener("input", () => { if (readX0()) onSystemChange(); }));
  a3Inputs.forEach(input => input.addEventListener("input", () => { if (readMatrix()) onSystemChange(); }));
  x3Inputs.forEach(input => input.addEventListener("input", () => { if (readX0()) onSystemChange(); }));
  stepsSelect.addEventListener("change", () => {
    steps = +stepsSelect.value;
    k = Math.min(k, steps);
    onSystemChange();
  });
  for (const box of [showLines, showParts, showCircle]) box.addEventListener("change", () => { redraw(); save(); });
  slider.addEventListener("input", () => { stop(); setK(+slider.value); });
  playButton.addEventListener("click", () => (playTimer === null ? play() : stop()));
  resetButton.addEventListener("click", () => { stop(); setK(0); });
  backButton.addEventListener("click", () => { stop(); setK(k - 1); });
  forwardButton.addEventListener("click", () => { stop(); setK(k + 1); });

  // Reads the entries and redraws everything, with the plot fit at once (after loading an example
  // or switching the dimension).
  function restart(): void {
    cancelAnimation();
    readMatrix();
    readX0();
    recompute();
    updateLegends();
    refit(true);
    redraw();
    scheduleAnalysis();
    save();
  }

  function loadExample(select: HTMLSelectElement, examples: Record<string, Example>, aBoxes: HTMLInputElement[], xBoxes: HTMLInputElement[]): void {
    const ex = examples[select.value];
    select.value = "";
    if (!ex) return;
    stop();
    aBoxes.forEach((input, i) => { input.value = ex.A[i]; });
    xBoxes.forEach((input, i) => { input.value = ex.x0[i]; });
    if (ex.steps) { stepsSelect.value = String(ex.steps); steps = ex.steps; }
    k = 0;
    restart();
  }
  example.addEventListener("change", () => loadExample(example, EXAMPLES, aInputs, xInputs));
  example3.addEventListener("change", () => loadExample(example3, EXAMPLES3, a3Inputs, x3Inputs));

  // Shows the entries, examples, and labels of the dimension in use. Labels with 3D versions keep
  // their 2D text and help in data-text2 and data-help2.
  function applyDimension(): void {
    for (const el of document.querySelectorAll<HTMLElement>(".dls [data-dim]")) el.hidden = el.dataset.dim !== String(dim);
    for (const el of document.querySelectorAll<HTMLElement>(".dls [data-help3]")) {
      if (el.dataset.help2 === undefined) {
        el.dataset.help2 = el.dataset.help ?? "";
        el.dataset.text2 = el.textContent ?? "";
      }
      el.dataset.help = dim === 3 ? el.dataset.help3 : el.dataset.help2;
      el.textContent = (dim === 3 ? el.dataset.text3 : el.dataset.text2) ?? "";
      const button = el.nextElementSibling;
      if (button?.classList.contains("dls-help")) button.setAttribute("aria-label", `About ${el.textContent}`);
    }
    canvas.classList.toggle("dls-turnable", dim === 3);
    canvas.setAttribute("aria-label", dim === 3
      ? "Space, seen from a direction that dragging changes, with the states x₀ through x_k and the eigenvector lines and planes of A"
      : "The plane with the states x₀ through x_k and the eigenvector lines of A");
  }
  dimSelect.addEventListener("change", () => {
    stop();
    rotator.stop();
    dim = dimSelect.value === "3" ? 3 : 2;
    applyDimension();
    restart();
  });

  // Dragging in the plot moves x₀, which snaps to the eigenvector lines.
  function moveX0(e: PointerEvent): void {
    const rect = canvas.getBoundingClientRect();
    let p = fromPx(e.clientX - rect.left, e.clientY - rect.top);
    const lines = info.kind === "real" ? info.vectors : info.kind === "defective" ? [info.vector] : [];
    if (showLines.checked) {
      for (const v of lines) {
        const snapped = snapToLine(p, v, SNAP);
        if (snapped) { p = snapped; break; }
      }
    }
    cancelAnimation();
    x0 = p;
    xInputs.forEach((input, i) => { input.value = (Math.abs(x0[i]) < 0.005 ? 0 : x0[i]).toFixed(2); input.classList.remove("dls-bad"); });
    recompute();
    redraw();
  }
  // In 3D, dragging turns the view instead: sideways around the x₃-axis, and up and down. After a
  // fling, the view keeps turning until the canvas is touched again (see common/scene3d.ts). The
  // view is saved once it has been still for a moment.
  let viewSaveTimer: number | undefined;
  const rotator = new Rotator(
    // The rotator turns the yaw the other way from this view's convention.
    { get yaw() { return -yaw; }, set yaw(v) { yaw = -v; }, get pitch() { return pitch; }, set pitch(v) { pitch = v; } },
    () => {
      drawPlane();
      clearTimeout(viewSaveTimer);
      viewSaveTimer = window.setTimeout(save, 300);
    },
  );
  canvas.addEventListener("pointerdown", e => {
    canvas.setPointerCapture(e.pointerId);
    rotator.stop();
    if (dim === 3) { rotator.start(e.clientX, e.clientY); return; }
    stop();
    dragging = true;
    moveX0(e);
  });
  canvas.addEventListener("pointermove", e => {
    if (rotator.dragging) rotator.move(e.clientX, e.clientY);
    else if (dragging) moveX0(e);
  });
  const endDrag = (e: PointerEvent) => {
    if (rotator.dragging) { rotator.end(e.type === "pointerup"); return; }
    if (!dragging) return;
    dragging = false;
    refit();
    scheduleAnalysis();
    save();
  };
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);

  new ResizeObserver(() => { drawPlane(); drawGraphs(); }).observe(canvas);
  new ResizeObserver(() => drawGraphs()).observe(graphXY);

  // "Copy link": the page's address, which holds the current settings.
  const copyButton = byId<HTMLButtonElement>("dls-copy-link");
  const copyFeedback = byId<HTMLSpanElement>("dls-copy-feedback");
  let feedbackTimer: number | null = null;
  copyButton.addEventListener("click", async () => {
    save();
    const url = location.href;
    // If copying fails (or a browser leaves it waiting on a permission prompt), show the link to
    // copy by hand instead.
    const timeout = new Promise<never>((_, reject) => setTimeout(() => reject(new Error("timeout")), 1500));
    try {
      await Promise.race([navigator.clipboard.writeText(url), timeout]);
      copyFeedback.textContent = "Copied a link to these settings.";
    } catch {
      copyFeedback.textContent = `Copy this link: ${url}`;
    }
    if (feedbackTimer !== null) window.clearTimeout(feedbackTimer);
    feedbackTimer = window.setTimeout(() => { copyFeedback.textContent = ""; }, 6000);
  });

  // ⋘──────── Start ────────⋙
  applyDimension();
  readMatrix();
  readX0();
  recompute();
  updateLegends();
  targetR = R = fitTarget();
  redraw();
  writeAnalysis();
  save();

  setupHelp("dls");
  const panels = setupPanels("dls", () =>
    saveJSON(PIN_KEY, panels.list.map((panel, i) => (panels.isPinned(panel) ? i : -1)).filter(i => i >= 0)));
  for (const i of loadJSON<number[]>(PIN_KEY) ?? []) {
    if (panels.list[i]) panels.setPinned(panels.list[i], true);
  }
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initPage);
  else initPage();
}
