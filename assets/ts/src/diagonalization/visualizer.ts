// ╭───────────────────────────────────────────────────────────────╮
// │          The picture: A = PDP⁻¹ in the plane or in space        │
// ╰───────────────────────────────────────────────────────────────╯
// Draws the practice problem's matrix A acting on a vector x: in the plane for a 2 × 2 matrix, and
// in space (turned by dragging) for a 3 × 3 matrix. Until the steps are finished, only x and Ax are
// drawn. Then these appear:
//   - the eigenvector lines (and, for a repeated eigenvalue, the eigenspace plane), with their eigenvalues;
//   - "Play": the factor animation, which carries the eigenvector grid (in 3D, the box spanned by the
//     columns of P) through P⁻¹ (to the standard grid), D (stretching along the axes), and P (back);
//   - on the e^{At} levels, the curve e^{At}x (Aᵏx is given in the readout, not drawn).
// A matrix with complex eigenvalues has no real eigenvector directions, so it has no lines and no
// animation.

import {
  EasedBox, OKABE_ITO, PlotLabel, Rotator, SPAN_EDGE, Scene, Vec3, fitBox, orthonormalBasis, redrawOnMathLabels, scale3, toVec3,
} from "../common/scene3d";
import { typeset } from "../common/mathjax";
import { Problem, diagonalize, toNumber, usesExp } from "./diag_math";
import { Mat, apply, expAt, gridRange, inverse, morph, movePoint, moveStage, mul } from "./visualizer_math";

const X_COLOR = OKABE_ITO.blue;
const AX_COLOR = OKABE_ITO.vermillion;
// Aᵏx and e^{At}x are what A does over and over, so they share Ax's color (orange is D's).
const PAYOFF_COLOR = AX_COLOR;
// Colors by role, matching the product PDP⁻¹x beside the plot: P, P⁻¹, and the eigenvectors (the
// columns of P) in one color; D and the eigenvalues (its diagonal) in another.
const P_COLOR = OKABE_ITO.bluishGreen;
const D_COLOR = OKABE_ITO.orange;
/**
 * A color "#RRGGBB" with opacity a, as "rgba(r, g, b, a)" for TeX's \\color: MathJax's tex2svg (which
 * draws the plot's math labels) reads "#" as a macro parameter, and the SVG's halo fades with the opacity.
 */
const texColor = (hex: string, a = 1) =>
  `rgba(${[1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)).join(",")},${+Math.min(1, Math.max(0, a)).toFixed(2)})`;
const dTex = (t: string) => `{\\color{${texColor(D_COLOR)}}${t}}`;
const pTex = (t: string) => `{\\color{${texColor(P_COLOR)}}${t}}`;
/** A color "#RRGGBB" with opacity a, as "#RRGGBBAA", for drawing on the canvas. */
const withAlpha = (hex: string, a: number) => `${hex}${Math.round(255 * Math.min(1, Math.max(0, a))).toString(16).padStart(2, "0").toUpperCase()}`;
const GRID_COLOR = "rgba(95, 120, 150, 0.35)";
const STAGE_SECONDS = 2;

export interface Visualizer {
  show(p: Problem | null): void;
  setFinished(finished: boolean): void;
}

/** Fixed decimals, so numbers don't change width while dragging; "−0.00" is shown as "0.00". */
const fixed = (x: number) => (Math.abs(x) < 0.005 ? 0 : x).toFixed(2).replace("-", "−");
const vecText = (v: number[]) => `(${v.map(fixed).join(", ")})`;
const label = (text: string, tex: string): PlotLabel => ({ text, tex });

export function setupVisualizer(): Visualizer {
  const canvas = document.getElementById("dg-canvas") as HTMLCanvasElement;
  const caption = document.getElementById("dg-caption") as HTMLElement;
  const playButton = document.getElementById("dg-play") as HTMLButtonElement;
  const timeline = document.getElementById("dg-timeline") as HTMLDivElement;
  // One slider for each move (P⁻¹, D, P), each from the start of its move (0) to its end (1).
  const moveSliders = [...document.querySelectorAll<HTMLInputElement>("#dg-timeline .dg-move-slider")];
  const stageCaption = document.getElementById("dg-stage-caption") as HTMLElement;
  // The product PDP⁻¹x, whose factors fade in as their moves are applied.
  const factors = [...document.querySelectorAll<HTMLElement>("#dg-expr .dg-factor")];
  const readout = document.getElementById("dg-readout") as HTMLDivElement;
  const hint = document.getElementById("dg-plot-hint") as HTMLParagraphElement;

  let problem: Problem | null = null;
  let finished = false;
  // Numbers for drawing.
  let A: Mat = [[1, 0], [0, 1]];
  let n: 2 | 3 = 2;
  let real: { P: Mat; D: number[]; spaces: { value: number; basis: number[][] }[] } | null = null;
  let x: number[] = [1, 0.4];
  // The time on the timeline of the three moves of A = PDP⁻¹, from 0 (x) to 3 (PDP⁻¹x = Ax). At 0,
  // the picture shows x, Ax, and the eigenvectors; after 0, it shows the moves.
  let time = 0;
  let playing = false;
  let animFrame = 0;
  let captionKey = "";
  const view = { yaw: -0.6, pitch: 0.45 };
  const scene = new Scene();

  const box = new EasedBox(() => {
    const pts: Vec3[] = [];
    const cols = (M: Mat) => M[0].map((_, j) => toVec3(M.map(row => row[j])));
    for (const v of [...cols(identity(n)), ...cols(A), ...(real ? cols(real.P) : [])]) pts.push(v, toVec3(v.map(t => -t)));
    return fitBox(pts, n, 1.15, 1.5);
  }, () => draw());
  redrawOnMathLabels(() => draw());
  const rotator = new Rotator(view, () => draw());

  // ⋘──────── Drawing ────────⋙
  function draw(): void {
    if (!problem) return;
    const sc = scene;
    sc.begin(canvas, { dim: n, yaw: view.yaw, pitch: view.pitch, perspective: false, center: n === 2 ? [0, 0, 0] : box.center, extent: box.extent });
    sc.gridAndAxes(n === 2 ? "rgba(128,128,128,0.22)" : "rgba(128,128,128,0.16)", n === 2);
    // Once the steps are finished, the picture is the moves at the current time (at time 0, x and
    // Ax with the eigenvectors), so leaving time 0 changes nothing abruptly.
    if (real && finished) drawMoves(sc, real.P, real.D, time);
    else {
      if (finished) {
        drawEigenspaces(sc);
        drawPayoff(sc);
      }
      const ax = apply(A, x);
      sc.arrow([0, 0, 0], toVec3(ax), AX_COLOR, 3, label("Ax", "A\\vect{x}"));
      sc.arrow([0, 0, 0], toVec3(x), X_COLOR, 3, label("x", "\\vect{x}"));
      handle(sc, x);
    }
    sc.dot([0, 0, 0], 3.5, "#202124");
    sc.finish();
  }

  /** The draggable tip of x. */
  function handle(sc: Scene, v: number[]): void {
    const [px, py] = sc.project(toVec3(v));
    const ctx = sc.ctx;
    ctx.fillStyle = "#fff";
    ctx.strokeStyle = X_COLOR;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(px, py, 6.5, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
  }

  /** The eigenvector lines (or planes), with their eigenvalues; `alpha` fades them out as the moves start. */
  function drawEigenspaces(sc: Scene, alpha = 1): void {
    if (!real || alpha <= 0) return;
    sc.ctx.globalAlpha = alpha;
    const font = `bold ${sc.px(14)}px system-ui, sans-serif`;
    real.spaces.forEach(s => {
      const color = P_COLOR;
      const name = `λ = ${+s.value.toFixed(3)}`.replace("-", "−");
      if (s.basis.length === 1) {
        const [from, to] = sc.clipLine(toVec3(s.basis[0]));
        sc.line(from, to, color, 2, [8, 6]);
        const [lx, ly] = sc.project(scale3(0.82, to));
        sc.haloText(name, lx, ly - 10, D_COLOR, font);
      } else if (n === 3) {
        // The plane's label is drawn after everything else, so it is left out while the plane fades.
        sc.subspace(orthonormalBasis(s.basis.map(toVec3)), alpha < 1 ? undefined : label(name, dTex(`\\lambda = ${+s.value.toFixed(3)}`)));
      }
    });
    sc.ctx.globalAlpha = 1;
  }

  /** The curve e^{At}x, on the levels that ask for e^{At}. (Aᵏx is given only in the readout: its points clutter the plot.) */
  function drawPayoff(sc: Scene, alpha = 1): void {
    if (!problem || alpha <= 0) return;
    sc.ctx.globalAlpha = alpha;
    if (usesExp(problem.kind) && real) {
      // The curve e^{At}x, broken where it leaves the view by far.
      const limit = 3 * box.extent;
      let run: Vec3[] = [];
      const runs: Vec3[][] = [];
      for (let k = -200; k <= 200; k++) {
        const t = (k / 200) * 3;
        const p = apply(expAt(real.P, real.D, t), x);
        if (Math.hypot(...p) > limit) {
          if (run.length > 1) runs.push(run);
          run = [];
        } else run.push(toVec3(p));
      }
      if (run.length > 1) runs.push(run);
      runs.forEach(r => sc.path(r, PAYOFF_COLOR, 2.5));
      // An arrowhead showing the direction of increasing t, just after x.
      const ahead = toVec3(apply(expAt(real.P, real.D, 0.15), x));
      if (Math.hypot(...ahead) < limit) sc.arrow(toVec3(x), ahead, PAYOFF_COLOR, 2.5);
      const t1 = toVec3(apply(expAt(real.P, real.D, 1), x));
      if (Math.hypot(...t1) < limit) {
        sc.dot(t1, 4, PAYOFF_COLOR);
        const [px, py] = sc.project(t1);
        sc.haloText("eᴬx", px, py - 12, PAYOFF_COLOR, `bold ${sc.px(13)}px system-ui, sans-serif`);
      }
    }
    sc.ctx.globalAlpha = 1;
  }

  /**
   * The picture once the steps are finished, at time s of the three moves (0 to 3). At s = 0 it shows
   * x, Ax, the eigenvectors p, and the eigenvector lines (and the e^{At}x curve). As the first move
   * starts, the eigenvector lines and the curve fade out and the eigenvector grid and the coordinates
   * of x fade in (over the first quarter of the move), so there is no jump.
   */
  function drawMoves(sc: Scene, P: Mat, D: number[], s: number): void {
    const f = Math.min(1, s / 0.25);   // How far the picture has turned into the moves
    const M = morph(P, D, s);
    const cols = P[0].map((_, j) => P.map(row => row[j]));
    drawEigenspaces(sc, 1 - f);
    drawPayoff(sc, 1 - f);
    if (f > 0) {
      sc.ctx.globalAlpha = f;
      if (n === 2) {
        // The eigenvector grid: the lines c₁ = k and c₂ = k in eigenvector coordinates, carried by M.
        // The ranges of k come from the view's corners, so the lines reach every edge of the plot.
        // When M nearly collapses the grid, its lines crowd together, so they are left out.
        const range = gridRange(mul(M, P), sc.lo, sc.hi);
        if (range && range.every(([lo, hi]) => hi - lo <= 80)) {
          for (let a = 0; a < 2; a++) {
            const [kLo, kHi] = range[a], [tLo, tHi] = range[1 - a];
            for (let k = kLo; k <= kHi; k++) {
              const at = (t: number) => toVec3(apply(M, cols[a].map((v, i) => k * v + t * cols[1 - a][i])));
              sc.line(at(tLo), at(tHi), GRID_COLOR, 1);
            }
          }
        }
      } else {
        // The box spanned by the columns of P.
        const corners: number[][] = [[0, 0, 0]];
        for (const c of cols) corners.push(...corners.map(p => p.map((t, i) => t + c[i])));
        for (let a = 0; a < 8; a++) {
          for (let k = 0; k < 3; k++) {
            if (a & (1 << k)) continue;
            sc.line(toVec3(apply(M, corners[a])), toVec3(apply(M, corners[a | (1 << k)])), SPAN_EDGE, 1.3);
          }
        }
      }
      // The eigenvector lines, faint and dashed, where the arrows start and where move 3 brings them back.
      for (const col of cols) {
        const [from, to] = sc.clipLine(toVec3(col));
        sc.line(from, to, withAlpha(P_COLOR, 0.45), 1.5, [8, 6]);
      }
      // The moving vector as a sum of multiples of the (moving) columns of P: its eigenvector coordinates.
      const c = apply(inverse(P), x);
      let tip = [0, 0, 0].slice(0, n);
      cols.forEach((col, j) => {
        const next = tip.map((t, i) => t + c[j] * col[i]);
        sc.line(toVec3(apply(M, tip)), toVec3(apply(M, next)), P_COLOR, 1.5, [3, 3]);
        tip = next;
      });
      sc.ctx.globalAlpha = 1;
    }
    // Where x starts (faint once it starts to move) and where it ends: Ax, solid at the start and
    // faint and dashed during the moves.
    if (f > 0) sc.arrow([0, 0, 0], toVec3(x), withAlpha(X_COLOR, 0.6 * f), 1.5, label("x", "\\vect{x}"), [4, 4]);
    sc.arrow([0, 0, 0], toVec3(apply(A, x)), AX_COLOR, 3 - 1.5 * f, label("Ax", "A\\vect{x}"), f > 0.5 ? [4, 4] : []);
    // The columns of P, labeled like x: the product PDP⁻¹p with its factors fading in as their moves
    // are applied, equal to where the move takes p: [p]_B (a 1 in place j, in eigenvector
    // coordinates), then λ[p]_B, then λp (back in standard coordinates, on its eigenvector line). So
    // the label says which factor is moving the arrow. The eigenvalue is in D's color.
    const point = movePoint(s);
    const sub = (j: number) => "₁₂₃"[j];
    const num = (v: number) => `${+v.toFixed(3)}`.replace("-", "−");
    cols.forEach((col, j) => {
      const lam = D[j];
      // The " = …" fades in with the factor that is moving the arrow, so "p = [p]_B" never shows
      // without its P⁻¹; its eigenvalue fades in with it, in D's color.
      const a = point === 0 ? 0 : Math.round(10 * Math.min(1, s - (point - 1))) / 10;
      const lamTex = `{\\color{${texColor(D_COLOR, a)}}${num(lam).replace("−", "-")}}`;
      const p = `\\vect{p}_${j + 1}`, pB = `[${p}]_{\\mathcal{B}}`;
      const [text, rhs] = point === 0 ? [`p${sub(j)}`, ""]
        : point === 1 ? [`P⁻¹p${sub(j)} = [p${sub(j)}]_B`, ` = ${pB}`]
          : point === 2 ? [`DP⁻¹p${sub(j)} = ${num(lam)}[p${sub(j)}]_B`, ` = ${lamTex}${pB}`]
            : [`PDP⁻¹p${sub(j)} = ${num(lam)}p${sub(j)}`, ` = ${lamTex}${p}`];
      const tail = a === 0 ? "" : `{\\color{${texColor(P_COLOR, a)}}${rhs}}`;
      sc.arrow([0, 0, 0], toVec3(apply(M, col)), P_COLOR, 2.5, label(text, `${fadingProductTex(s, p)}${tail}`));
    });
    // A faded trail: P⁻¹x and DP⁻¹x stay in view once they are reached, fading in.
    const Pic = pTex("P^{-1}"), Dc = dTex("D");
    const trail: [string, string][] = [["", ""], ["[x]_B = P⁻¹x", `[\\vect{x}]_{\\mathcal{B}} = ${Pic}\\vect{x}`], ["[Ax]_B = DP⁻¹x", `[A\\vect{x}]_{\\mathcal{B}} = ${Dc}${Pic}\\vect{x}`]];
    for (const k of [1, 2]) {
      if (s < k || point === k) continue;
      const alpha = 0.5 * Math.min(1, (s - k) / 0.3);
      sc.arrow([0, 0, 0], toVec3(apply(morph(P, D, k), x)), withAlpha(X_COLOR, alpha), 2, label(...trail[k]), [5, 4]);
    }
    // The moving vector, labeled with the product PDP⁻¹x, its factors fading in as their moves are
    // applied (as in the product beside the plot). Its tip at the start is the handle for dragging x.
    sc.arrow([0, 0, 0], toVec3(apply(M, x)), X_COLOR, 3, label("x", fadingProductTex(s)));
    if (f < 1) {
      sc.ctx.globalAlpha = 1 - f;
      handle(sc, x);
      sc.ctx.globalAlpha = 1;
    }
  }

  /**
   * PDP⁻¹x with each factor's opacity set by how far its move has gone (P⁻¹ over move 1, D over move 2,
   * P over move 3), so a factor appears as it is applied. A fading factor is partly transparent, and
   * its halo fades with it; a factor whose move hasn't started is left out. The opacity is in tenths,
   * so the label's few images are cached.
   */
  function fadingProductTex(s: number, vec = "\\vect{x}"): string {
    const f = (tex: string, hex: string, from: number) => {
      const a = Math.round(10 * Math.min(1, Math.max(0, s - from))) / 10;
      // A factor whose move hasn't started is left out, so at rest the label is just the vector.
      return a === 0 ? "" : `{\\color{${texColor(hex, a)}}${tex}}`;
    };
    return `${f("P", P_COLOR, 2)}${f("D", D_COLOR, 1)}${f("P^{-1}", P_COLOR, 0)}${vec}`;
  }

  // ⋘──────── The timeline ────────⋙
  const fmt = (v: number) => (Math.abs(v) < 0.005 ? 0 : v).toFixed(2);
  const colTex = (v: number[]) => `\\begin{bmatrix} ${v.map(fmt).join(" \\\\ ")} \\end{bmatrix}`;
  // The factors in the colors of the picture and of the product beside it.
  const Pt = pTex("P"), Pinv = pTex("P^{-1}"), Dt = dTex("D");
  const xt = `{\\color{${texColor(X_COLOR)}}\\vect{x}}`, axt = `{\\color{${texColor(AX_COLOR)}}A\\vect{x}}`;
  const pj = (j: number | string) => pTex(`\\vect{p}_${j}`);
  /** c₁p₁ + c₂p₂ (+ c₃p₃), with signs. */
  const comboTex = (c: number[]) => c.map((v, j) => {
    const term = `${fmt(Math.abs(v))}\\,${pj(j + 1)}`;
    return j === 0 ? `${v < 0 && fmt(v) !== "0.00" ? "-" : ""}${term}` : ` ${v < 0 && fmt(v) !== "0.00" ? "-" : "+"} ${term}`;
  }).join("");
  const lamTex = (v: number) => dTex(`${+v.toFixed(3)}`);

  /** What the current move does, with the numbers for this x. */
  function captionHtml(): string {
    if (!real) return "";
    if (!finished) return `Finish the steps to see the three moves of \\(A = ${Pt}${Dt}${Pinv}\\).`;
    if (time === 0) return `Press <b>Play</b> or drag the sliders to see \\(${axt} = ${Pt}${Dt}${Pinv}${xt}\\) as three moves, applied from right to left. Each factor has its own slider.`;
    const c = apply(inverse(real.P), x);
    const dc = c.map((v, j) => real!.D[j] * v);
    const idx = c.map((_, j) => j + 1);
    switch (moveStage(time)) {
      case 0:
        return `<b>Move 1 of 3: \\(${Pinv}\\).</b> \\(${Pinv}\\) changes coordinates, from the standard basis to the eigenvector basis \\(\\mathcal{B} = \\setdef{${idx.map(j => pj(j)).join(", ")}}\\).
          In standard coordinates, \\(${xt} = ${colTex(x)}\\).
          As a combination of the eigenvectors, \\(${xt} = ${comboTex(c)}\\), so its coordinates with respect to \\(\\mathcal{B}\\) are \\([${xt}]_{\\mathcal{B}} = ${Pinv}${xt} = ${colTex(c)}\\).
          The picture redraws the plane in eigenvector coordinates: the eigenvector grid straightens into a square grid, and each eigenvector \\(${pj("j")}\\) becomes \\([${pj("j")}]_{\\mathcal{B}}\\), with a 1 in place \\(j\\).`;
      case 1:
        return `<b>Move 2 of 3: \\(${Dt}\\).</b> In eigenvector coordinates, \\(A\\) only scales: it multiplies each coordinate by its eigenvalue.
          \\([${axt}]_{\\mathcal{B}} = ${Dt}[${xt}]_{\\mathcal{B}} = \\begin{bmatrix} ${c.map((v, j) => `${lamTex(real!.D[j])}(${fmt(v)})`).join(" \\\\ ")} \\end{bmatrix} = ${colTex(dc)}\\).`;
      default:
        return `<b>Move 3 of 3: \\(${Pt}\\).</b> \\(${Pt}\\) changes coordinates back, from the eigenvector basis \\(\\mathcal{B}\\) to the standard basis:
          \\(${axt} = ${Pt}[${axt}]_{\\mathcal{B}} = ${comboTex(dc)} = ${colTex(apply(A, x))}\\).
          The square grid turns back into the eigenvector grid, and each eigenvector has become \\(A${pj("j")} = ${dTex("\\lambda_j")}${pj("j")}\\).`;
    }
  }
  function renderCaption(): void {
    const key = `${finished}|${time === 0 ? -1 : moveStage(time)}|${x.map(fmt).join(",")}|${real ? real.D.join(",") : ""}`;
    if (key === captionKey) return;
    captionKey = key;
    stageCaption.innerHTML = captionHtml();
    void typeset([stageCaption]);
  }
  function setTime(t: number): void {
    time = Math.min(3, Math.max(0, t));
    const stage = time === 0 ? -1 : moveStage(time);
    moveSliders.forEach((slider, k) => {
      slider.value = `${Math.min(1, Math.max(0, time - k))}`;
      slider.closest(".dg-move-row")?.classList.toggle("dg-move-current", k === stage);
    });
    for (const f of factors) {
      const from = Number(f.dataset.from ?? 0), length = Number(f.dataset.length ?? 1);
      f.style.opacity = `${Math.min(1, Math.max(0, (time - from) / length))}`;
    }
    renderCaption();
    draw();
  }
  function pause(): void {
    cancelAnimationFrame(animFrame);
    playing = false;
    playButton.textContent = "▶ Play";
    playButton.setAttribute("aria-pressed", "false");
  }
  playButton.addEventListener("click", () => {
    if (playing) { pause(); return; }
    const from = time >= 3 ? 0 : time;
    const start = performance.now() - (from * STAGE_SECONDS * 1000);
    playing = true;
    playButton.textContent = "❚❚ Pause";
    playButton.setAttribute("aria-pressed", "true");
    const step = (now: number) => {
      const s = (now - start) / 1000 / STAGE_SECONDS;
      setTime(s);
      if (s >= 3) { pause(); return; }  // Stays at the end, at Ax, until the slider moves
      animFrame = requestAnimationFrame(step);
    };
    animFrame = requestAnimationFrame(step);
  });
  // Dragging the slider of move k finishes the moves before it and undoes the ones after it.
  moveSliders.forEach((slider, k) => slider.addEventListener("input", () => {
    pause();
    setTime(k + Number(slider.value));
  }));

  // ⋘──────── The readout and hints ────────⋙
  function update(): void {
    if (!problem) return;
    const d = diagonalize(problem.A);
    n = problem.A.length === 3 ? 3 : 2;
    A = problem.A.map(row => row.map(toNumber));
    real = d && !d.complex ? {
      P: d.P.map(row => row.map(z => toNumber(z.re))),
      D: d.values.map(z => toNumber(z.re)),
      spaces: d.spaces.map(s => ({ value: toNumber(s.value.re), basis: s.basis.map(v => v.map(z => toNumber(z.re))) })),
    } : null;
    if (x.length !== n) x = n === 2 ? [1, 0.4] : [1, 0.6, 0.8];
    caption.innerHTML = n === 2 ? "The vector \\(\\vect{x}\\) and its image \\(A\\vect{x}\\)" : "The vector \\(\\vect{x}\\) and its image \\(A\\vect{x}\\) in space";
    void typeset([caption]);
    timeline.hidden = !real;
    for (const el of [playButton, ...moveSliders]) el.disabled = !finished;
    playButton.title = finished ? "Play the three moves of A = PDP⁻¹: P⁻¹, then D, then P" : "Finish the steps to play the moves";
    hint.textContent = (n === 2 ? "Drag anywhere in the plot to move x." : "Drag the tip of x to move it; drag elsewhere to turn the view.")
      + (finished ? "" : " The eigenvectors, the animation, and the answers appear when you finish the steps.")
      + (finished && !real ? " The eigenvalues are complex, so A has no real eigenvector directions to draw." : "");
    renderReadout();
    box.update();
    captionKey = "";
    setTime(finished ? time : 0);
  }

  function renderReadout(): void {
    if (!problem) { readout.innerHTML = ""; return; }
    const rows = [`<p><span class="dg-swatch" style="background:${X_COLOR}"></span><b>x</b> = ${vecText(x)}</p>`];
    if (finished) {
      rows.push(`<p><span class="dg-swatch" style="background:${AX_COLOR}"></span><i>A</i><b>x</b> = ${vecText(apply(A, x))}</p>`);
      if (usesExp(problem.kind) && real) {
        rows.push(`<p><span class="dg-swatch" style="background:${PAYOFF_COLOR}"></span><i>e</i><sup><i>A</i></sup><b>x</b> = ${vecText(apply(expAt(real.P, real.D, 1), x))} (the curve at <i>t</i> = 1)</p>`);
      } else {
        const k = problem.k ?? 1;
        let v = x;
        for (let j = 0; j < k; j++) v = apply(A, v);
        rows.push(`<p><span class="dg-swatch" style="background:${PAYOFF_COLOR}"></span><i>A</i><sup>${k}</sup><b>x</b> = ${vecText(v)}</p>`);
      }
      if (real) {
        rows.push(`<p class="dg-readout-title">Eigenvalues</p>` + real.spaces.map(s =>
          `<p><span class="dg-swatch dg-swatch-line" style="color:${P_COLOR}"></span><span style="color:${D_COLOR}">λ = ${`${+s.value.toFixed(3)}`.replace("-", "−")}</span>${s.basis.length > 1 ? ` (an eigenspace of dimension ${s.basis.length})` : ""}</p>`).join(""));
      }
    } else {
      rows.push(`<p class="dg-hidden">Finish the steps to see <i>A</i><b>x</b> and the eigenvalues.</p>`);
    }
    readout.innerHTML = rows.join("");
  }

  // ⋘──────── Dragging ────────⋙
  let dragging: "x" | "rotate" | null = null;
  const pointer = (e: PointerEvent): [number, number] => {
    const r = canvas.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  const nearTip = (px: number, py: number) => {
    const [tx, ty] = scene.project(toVec3(x));
    return Math.hypot(tx - px, ty - py) < 18;
  };
  /** Moves x to the canvas point (px, py): in 2D, exactly; in 3D, within the screen's plane through x. */
  function moveX(px: number, py: number): void {
    if (n === 2) {
      const [wx, wy] = scene.unproject2D(px, py);
      x = [wx, wy];
    } else {
      // The screen's directions for the world axes; move x by the least change that puts its tip under the pointer.
      const o = scene.project([0, 0, 0]);
      const J = [0, 1, 2].map(k => { const p = scene.project(toVec3([0, 1, 2].map(i => (i === k ? 1 : 0)))); return [p[0] - o[0], p[1] - o[1]]; });
      const [tx, ty] = scene.project(toVec3(x));
      const dx = px - tx, dy = py - ty;
      // d = Jᵀ (J Jᵀ)⁻¹ Δ, where J is 2 × 3 with columns J[k].
      const a = J.reduce((s, c) => s + c[0] * c[0], 0), b = J.reduce((s, c) => s + c[0] * c[1], 0), c2 = J.reduce((s, c) => s + c[1] * c[1], 0);
      const det = a * c2 - b * b;
      if (Math.abs(det) < 1e-9) return;
      const u = (c2 * dx - b * dy) / det, w = (-b * dx + a * dy) / det;
      x = x.map((t, k) => t + J[k][0] * u + J[k][1] * w);
    }
    renderReadout();
    draw();
  }
  canvas.addEventListener("pointerdown", e => {
    if (!problem || playing) return;
    const [px, py] = pointer(e);
    rotator.stop();
    if (n === 2 || nearTip(px, py)) {
      dragging = "x";
      moveX(px, py);
    } else {
      dragging = "rotate";
      rotator.start(px, py);
    }
    canvas.setPointerCapture(e.pointerId);
    canvas.classList.add("dg-dragging");
    e.preventDefault();
  });
  canvas.addEventListener("pointermove", e => {
    const [px, py] = pointer(e);
    if (dragging === "x") moveX(px, py);
    else if (dragging === "rotate") rotator.move(px, py);
    else canvas.style.cursor = n === 3 && !nearTip(px, py) ? "grab" : "pointer";
  });
  const drop = (e: PointerEvent) => {
    if (dragging === "rotate") rotator.end(e.type === "pointerup");
    dragging = null;
    canvas.classList.remove("dg-dragging");
  };
  canvas.addEventListener("pointerup", drop);
  canvas.addEventListener("pointercancel", drop);
  canvas.addEventListener("touchmove", e => { if (dragging) e.preventDefault(); }, { passive: false });
  new ResizeObserver(() => draw()).observe(canvas);

  return {
    show(p) {
      pause();
      time = 0;
      problem = p;
      box.snap();
      update();
    },
    setFinished(f) {
      if (f === finished) return;
      finished = f;
      if (!f) { pause(); time = 0; }
      update();
    },
  };
}

const identity = (n: number): Mat => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)));
