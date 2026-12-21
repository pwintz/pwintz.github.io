// ╭───────────────────────────────────────────────────────────────╮
// │          Animations of figures, and the ODEs behind them        │
// ╰───────────────────────────────────────────────────────────────╯

import { Corner, FigureEnv, addButton } from "./widget";

/**
 * Calls `step(dt)` (dt in seconds) once per animation frame, and redraws, while the figure is on screen and not
 * paused. A button in the figure's control panel beside the canvas (or over the `corner` of the canvas, if given) pauses and plays. Readers who ask
 * for reduced motion start paused. With `pauseButton: false`, the animation has no button and just plays, except for
 * readers who ask for reduced motion, who still get the button (as "Play") so that they can start it.
 */
export function addAnimation(env: FigureEnv, step: (dt: number) => void, corner?: Corner, o: { pauseButton?: boolean } = {}): { paused(): boolean } {
  let paused = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  let visible = false, frame = 0, last = 0;
  const tick = (now: number) => {
    frame = 0;
    // A long gap (such as a tab in the background) counts as one short step, so nothing jumps.
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    step(dt);
    env.redraw();
    schedule();
  };
  const schedule = () => {
    if (!frame && !paused && visible) frame = requestAnimationFrame(tick);
    if (paused || !visible) last = 0;
  };
  new IntersectionObserver(entries => {
    visible = entries.some(e => e.isIntersecting);
    if (!visible && frame) { cancelAnimationFrame(frame); frame = 0; }
    schedule();
  }).observe(env.figure);
  if (o.pauseButton === false && !paused) return { paused: () => paused };
  const button = addButton(env, paused ? "Play" : "Pause", () => {
    paused = !paused;
    button.textContent = paused ? "Play" : "Pause";
    if (paused && frame) { cancelAnimationFrame(frame); frame = 0; }
    schedule();
  });
  if (corner) {
    button.classList.add("dict-figure__button--over");
    button.dataset.corner = corner;
    env.canvas.parentElement!.append(button);
  }
  return { paused: () => paused };
}

/** The right side f(t, x) of the differential equation ẋ = f(t, x). */
export type VectorField = (t: number, x: number[]) => number[];

/**
 * The solution of ẋ = f(t, x) such that x(0) = x0, by the classical Runge–Kutta method with the step h: the states at
 * the times 0, h, 2h, …, n h.
 */
export function rungeKutta(f: VectorField, x0: number[], h: number, n: number): number[][] {
  const out = [x0.slice()];
  let x = x0.slice();
  const plus = (a: number[], k: number[], s: number) => a.map((v, i) => v + s * k[i]);
  for (let i = 0; i < n; i++) {
    const t = i * h;
    const k1 = f(t, x);
    const k2 = f(t + h / 2, plus(x, k1, h / 2));
    const k3 = f(t + h / 2, plus(x, k2, h / 2));
    const k4 = f(t + h, plus(x, k3, h));
    x = x.map((v, j) => v + (h / 6) * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]));
    out.push(x);
  }
  return out;
}

/**
 * Sets the canvas's height to `height` pixels (keeping its width) by its aspect ratio, unless it is within 2 pixels of
 * that already. Returns whether it changed, in which case the frame should stop: the figure is redrawn at the new size.
 */
export function fitHeight(env: FigureEnv, width: number, height: number, current: number): boolean {
  if (Math.abs(height - current) <= 2) return false;
  env.canvas.style.aspectRatio = `${Math.round(width)} / ${Math.round(height)}`;
  return true;
}
