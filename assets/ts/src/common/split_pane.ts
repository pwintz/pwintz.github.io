// ╭───────────────────────────────────────────────────────────────╮
// │             Two panes with a draggable boundary               │
// ╰───────────────────────────────────────────────────────────────╯
// Lets the boundary between two side-by-side panes be dragged, or moved with the arrow keys, Home,
// and End while it has the focus. A double-click puts it back where it started.
//
// The layout is a grid with three columns: the left pane, the splitter, and the right pane. This
// file sets two custom properties on it, "--<prefix>-left" and "--<prefix>-right", which are the
// panes' shares of the room in fr. The page's CSS uses them for the columns' widths, so it can also
// ignore them, such as on a narrow screen where the panes are stacked and the splitter is hidden.

import { loadJSON, removeSaved, saveJSON } from "./storage";

export interface SplitLimits {
  /** The narrowest that each pane gets, in pixels. */
  minLeft: number;
  minRight: number;
}

/**
 * The left pane's share of `room` (the width of both panes together, in pixels), moved as little as
 * needed for both panes to have their smallest widths. Without room for both, they share it in
 * proportion to those widths.
 */
export function clampShare(share: number, room: number, { minLeft, minRight }: SplitLimits): number {
  if (room <= minLeft + minRight) return minLeft / (minLeft + minRight);
  return Math.min(Math.max(share, minLeft / room), 1 - minRight / room);
}

/** A saved share, or null if it isn't a number between 0 and 1. */
export function validShare(saved: unknown): number | null {
  return typeof saved === "number" && saved > 0 && saved < 1 ? saved : null;
}

export interface SplitPaneOptions extends SplitLimits {
  /** The grid that holds the left pane, the splitter, and the right pane. */
  layout: HTMLElement;
  /** The boundary: a focusable element with role="separator". */
  splitter: HTMLElement;
  /** The page's class prefix: the splitter has the class "<prefix>-resizing" while it is dragged. */
  prefix: string;
  /** Where the visitor's choice is saved. */
  storageKey: string;
  /** The left pane's share before the visitor moves the boundary, between 0 and 1. */
  initial: number;
}

const KEY_STEP = 0.02;

export function setupSplitPane(options: SplitPaneOptions): void {
  const { layout, splitter, prefix, storageKey, initial } = options;
  // The share that the visitor chose. The share shown can differ, in a window too narrow for it,
  // and returns to this one when the window is wide enough again.
  let chosen = validShare(loadJSON(storageKey)) ?? initial;

  const room = () => layout.clientWidth - splitter.offsetWidth;
  const shown = () => clampShare(chosen, room(), options);

  function show(): void {
    // Hidden: the panes are stacked.
    if (!splitter.offsetWidth) return;
    const share = shown();
    layout.style.setProperty(`--${prefix}-left`, `${share}fr`);
    layout.style.setProperty(`--${prefix}-right`, `${1 - share}fr`);
    const percent = (x: number) => String(Math.round(100 * x));
    splitter.setAttribute("aria-valuenow", percent(share));
    splitter.setAttribute("aria-valuemin", percent(clampShare(0, room(), options)));
    splitter.setAttribute("aria-valuemax", percent(clampShare(1, room(), options)));
    splitter.setAttribute("aria-valuetext", `${percent(share)}%`);
  }
  function choose(share: number): void {
    chosen = clampShare(share, room(), options);
    show();
  }
  const save = () => saveJSON(storageKey, chosen);

  splitter.addEventListener("pointerdown", event => {
    if (event.button !== 0 || !event.isPrimary) return;
    // Keeps the drag from selecting text. It also keeps the splitter from getting the focus, so that is done here.
    event.preventDefault();
    splitter.focus({ preventScroll: true });
    splitter.setPointerCapture(event.pointerId);
    splitter.classList.add(`${prefix}-resizing`);
    const startX = event.clientX, startLeft = shown() * room();
    let moved = false;

    const move = (e: PointerEvent) => {
      if (e.pointerId !== event.pointerId || (!moved && e.clientX === startX)) return;
      moved = true;
      choose((startLeft + e.clientX - startX) / room());
    };
    const end = (e: PointerEvent) => {
      if (e.pointerId !== event.pointerId) return;
      splitter.removeEventListener("pointermove", move);
      splitter.removeEventListener("lostpointercapture", end);
      splitter.classList.remove(`${prefix}-resizing`);
      if (moved) save();
    };
    splitter.addEventListener("pointermove", move);
    // Comes after the pointer is released and after the drag is canceled.
    splitter.addEventListener("lostpointercapture", end);
  });

  splitter.addEventListener("dblclick", () => {
    chosen = initial;
    show();
    removeSaved(storageKey);
  });

  splitter.addEventListener("keydown", event => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const share = event.key === "ArrowLeft" ? shown() - KEY_STEP
      : event.key === "ArrowRight" ? shown() + KEY_STEP
      : event.key === "Home" ? 0
      : event.key === "End" ? 1
      : null;
    if (share === null) return;
    event.preventDefault();
    choose(share);
    save();
  });

  // The window's width changes how much room there is, and whether the panes are side by side.
  new ResizeObserver(show).observe(layout);
  show();
}
