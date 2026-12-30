// ╭───────────────────────────────────────────────────────────────╮
// │        A limit of integration that sweeps across an axis        │
// ╰───────────────────────────────────────────────────────────────╯

import { FigureEnv, addButton } from "./widget";

export interface Sweep {
  /** Where the sweep is, from `begin` to `finish`. Set it to move there (such as when the reader drags). */
  place: number;
  readonly playing: boolean;
  /** The button that starts, pauses, and resumes the sweep. */
  readonly button: HTMLButtonElement;
  /**
   * Starts from `begin`; or goes to `finish` at once, for a reader who asks for reduced motion and didn't ask for the
   * sweep (`asked`).
   */
  start(asked: boolean): void;
  pause(): void;
  /** Moves on to the time of this frame. Call it at the start of every frame. */
  advance(): void;
}

/** A sweep from `begin` to `finish` by `speed` per second, which waits while the figure is off the screen. */
export function addSweep(env: FigureEnv, o: { begin: number; finish: number; speed: number; place: number }): Sweep {
  let place = o.place, playing = false, last = 0, visible = true;
  const setPlaying = (on: boolean) => {
    playing = on;
    last = 0;
    button.textContent = on ? "Pause" : "Sweep";
    // A screen reader reads the calculation once the sweep stops, not at every step.
    env.calc.setAttribute("aria-live", on ? "off" : "polite");
    env.redraw();
  };
  const start = (asked: boolean) => {
    const still = !asked && typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
    place = still ? o.finish : o.begin;
    setPlaying(!still);
  };
  const button = addButton(env, "Sweep", () => {
    if (playing) setPlaying(false);
    else if (place >= o.finish) start(true);
    else setPlaying(true);
  });
  // As wide as "Pause", so that nothing moves when the text changes.
  Object.assign(button.style, { minWidth: "5.5em", fontSize: "1em" });
  new IntersectionObserver(entries => {
    visible = entries[entries.length - 1].isIntersecting;
    last = 0;
    if (visible && playing) env.redraw();
  }).observe(env.canvas);
  return {
    get place() { return place; },
    set place(to: number) { place = to; },
    get playing() { return playing; },
    button,
    start,
    pause: () => setPlaying(false),
    advance() {
      if (!playing || !visible) return;
      const now = performance.now();
      // A long gap (such as a tab in the background) counts as a short step.
      place = Math.min(o.finish, place + o.speed * (last ? Math.min(0.05, (now - last) / 1000) : 0));
      last = now;
      if (place >= o.finish) setPlaying(false); else env.redraw();
    },
  };
}
