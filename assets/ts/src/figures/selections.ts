// ╭───────────────────────────────────────────────────────────────╮
// │      Choosing k of n objects: permutations and combinations    │
// ╰───────────────────────────────────────────────────────────────╯
// Every way to choose k different objects from n lettered objects, each object a token in its own color. A
// permutation is drawn as a row of boxes, one token per box, in order; a combination as a round bag with its tokens
// loose inside, in no row. With both, each combination is drawn above the k! permutations of its objects, in a gray
// group, so the reader sees that the permutations come in groups of k!; pointing at a group (or tapping it) highlights
// it and fades the others. A sentence below the drawing gives the counts, such as "There are 6 permutations, so
// P(3, 2) = 6."
//
// Params:
//   objects:        the names of the objects (single letters work best; default ["A", "B", "C", "D", "E"]).
//   n:              how many of the objects to choose from at the start (default 3).
//   k:              how many objects are chosen (default 2).
//   show:           "permutations", "combinations", or "both" (default "both").
//   choose:         a list of settings above the drawing, with menus that set n and k, which also shows the set of
//                   objects: "Objects: n = [4] {A, B, C, D}" and "Chosen: k = [2] objects, in order" (default
//                   false). Only choices with at most MAX_PERMUTATIONS permutations are offered (with
//                   "combinations", at most MAX_PERMUTATIONS combinations, so the bags shrink to fit). The values of n and
//                   k are in their own colors, in the menus and in the calculations.
//   highlight_set:  a combination to highlight at the start, such as ["A", "B"] (with "both", its group).
//   highlight_list: a permutation to highlight at the start, such as ["A", "B"]; with "both", the other
//                   group of its combination is highlighted, so that the other orders of its objects show.

import { OKABE_ITO } from "../common/scene3d";
import { Widget, mathLabel, texColor, texHTML } from "./widget";

// ⋘──────── Counting ────────⋙

/** The combinations of k of the items: lists in the items' order, listed in dictionary order. */
export function combinations<T>(items: T[], k: number): T[][] {
  if (k === 0) return [[]];
  const out: T[][] = [];
  items.forEach((x, i) => {
    for (const rest of combinations(items.slice(i + 1), k - 1)) out.push([x, ...rest]);
  });
  return out;
}

/** The permutations of k of the items, in dictionary order (by the items' order). */
export function permutations<T>(items: T[], k: number): T[][] {
  if (k === 0) return [[]];
  const out: T[][] = [];
  items.forEach((x, i) => {
    for (const rest of permutations([...items.slice(0, i), ...items.slice(i + 1)], k - 1)) out.push([x, ...rest]);
  });
  return out;
}

/** n!. */
export const factorial = (n: number): number => (n <= 1 ? 1 : n * factorial(n - 1));

/** The number of permutations of k of n objects, P(n, k) = n (n − 1) ⋯ (n − k + 1). */
export const countPermutations = (n: number, k: number): number => (k <= 0 ? 1 : n * countPermutations(n - 1, k - 1));

/** The binomial coefficient n choose k. */
export const binomial = (n: number, k: number): number => (k < 0 || k > n ? 0 : countPermutations(n, k) / factorial(k));

/** The most permutations (or combinations) a figure draws: more would be too small to read. */
export const MAX_PERMUTATIONS = 24;

/**
 * The values of k from 1 to n whose selections of k of n objects fit in a figure: the permutations, or, when only
 * the combinations are drawn, the combinations (fewer, so every k from 1 to n fits for n ≤ 5).
 */
export const kChoices = (n: number, onlyCombinations = false): number[] =>
  Array.from({ length: n }, (_, i) => i + 1)
    .filter(k => (onlyCombinations ? binomial(n, k) : countPermutations(n, k)) <= MAX_PERMUTATIONS);

/** "1st", "2nd", "3rd", "4th", …, for the positions in a list. */
export const ordinal = (i: number): string => {
  const tens = i % 100;
  if (tens >= 11 && tens <= 13) return `${i}th`;
  return `${i}${["th", "st", "nd", "rd"][i % 10] ?? "th"}`;
};

/** The choices for each position of a permutation of k of n objects: "4 choices for the 1st object", "3 for the 2nd", …. */
export const choiceWords = (n: number, k: number): string[] =>
  Array.from({ length: k }, (_, i) => (i === 0 ? `${countWords(n, "choice")} for the 1st object` : `${n - i} for the ${ordinal(i + 1)}`));

/**
 * Where each permutation of k of n objects (in dictionary order) goes in the drawing of all of them: one band (a row
 * or a column) for each first object, and, with 3 or more objects in a list, an extra gap between the lists with
 * different second objects. `listW` is a list's length along the band (its width in a row, its height in a column).
 * Returns the number of bands, a band's length, and each list's band (`row`) and its distance `x` from the band's start
 * (in world units).
 */
export function permutationRowLayout(n: number, k: number, listW: number, gap: number, groupGap: number): { rows: number; rowW: number; at: { row: number; x: number }[] } {
  const perRow = countPermutations(n - 1, k - 1);
  const perGroup = k >= 3 ? countPermutations(n - 2, k - 2) : perRow;
  const x = (j: number) => j * (listW + gap) + Math.floor(j / perGroup) * groupGap;
  const at = Array.from({ length: n * perRow }, (_, i) => ({ row: Math.floor(i / perRow), x: x(i % perRow) }));
  return { rows: n, rowW: x(perRow - 1) + listW, at };
}

/** "1 permutation" or "6 permutations": a count and its noun. */
export const countWords = (count: number, noun: string): string => `${count} ${noun}${count === 1 ? "" : "s"}`;

/** Whether two lists have the same items, in any order. */
export const sameItems = <T>(a: T[], b: T[]): boolean => a.length === b.length && a.every(x => b.includes(x));

/**
 * The grid of `count` equal cells, each w × h (in world units) with gaps gx and gy between them, that fills a region
 * W × H (in pixels) at the largest scale: its number of columns and rows, and the pixels per world unit.
 */
export function gridLayout(count: number, w: number, h: number, gx: number, gy: number, W: number, H: number): { cols: number; rows: number; scale: number } {
  let best = { cols: 1, rows: count, scale: 0 };
  for (let cols = 1; cols <= Math.max(1, count); cols++) {
    const rows = Math.ceil(count / cols);
    // A column count that leaves the same rows as a smaller one only spreads the cells out.
    if (cols > 1 && Math.ceil(count / (cols - 1)) === rows) continue;
    const scale = Math.min(W / (cols * w + (cols - 1) * gx), H / (rows * h + (rows - 1) * gy));
    if (scale > best.scale) best = { cols, rows, scale };
  }
  return best;
}

// ⋘──────── The drawing ────────⋙

type Show = "permutations" | "combinations" | "both";

export const INK = "#2f3542";
export const OBJECT_COLORS = [OKABE_ITO.blue, OKABE_ITO.orange, OKABE_ITO.bluishGreen, OKABE_ITO.reddishPurple, OKABE_ITO.skyBlue, OKABE_ITO.vermillion, OKABE_ITO.yellow];
const HIGHLIGHT = OKABE_ITO.vermillion;
/** The colors of the values of n and k (as in permutation_count.ts), with `choose`. */
export const N_COLOR = OKABE_ITO.blue;
export const K_COLOR = OKABE_ITO.vermillion;
/** A color with an alpha, from #rrggbb. */
export const tint = (color: string, alpha: number) => {
  const n = parseInt(color.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
};

// World units: tokens are 1 apart in a list.
export const TOKEN_R = 0.38;
export const LIST_PAD = 0.12;
export const LIST_H = 1;
const LIST_GAP = 0.22;
/** The radius of the circle that the tokens of a combination of k sit on, so that they don't form a row. */
export const bagRing = (k: number) => (k <= 1 ? 0 : k === 2 ? 0.48 : k === 3 ? 0.56 : 0.62 + 0.18 * (k - 4));
export const bagRadius = (k: number) => bagRing(k) + TOKEN_R + 0.22;
export const listWidth = (k: number) => k + 2 * LIST_PAD;
const GROUP_PAD = 0.3;

/** TeX for a permutation, such as (A, B), and a combination, such as \setdef{A, B}. */
export const listTex = (items: string[]) => `(${items.join(", ")})`;
export const setTex = (items: string[]) => (items.length ? `\\setdef{${items.join(", ")}}` : "\\varnothing");

/**
 * HTML for a set of objects drawn as small round tokens, like those in the drawing, between braces: {Ⓐ, Ⓑ, Ⓒ}.
 */
export function tokenSetHTML(items: string[], colorOf: (x: string) => string): string {
  const tokens = items.map(x => {
    const c = colorOf(x);
    return `<span class="dict-figure__token" style="--token-color: ${c}; --token-fill: ${tint(c, 0.28)}">${x}</span>`;
  });
  return `<span class="dict-figure__token-set"><span class="dict-figure__brace">{</span>${tokens.join(", ")}<span class="dict-figure__brace">}</span></span>`;
}

// ⋘──────── Pieces, shared with k_selection.ts (positions in canvas pixels, sizes in world units of u pixels) ────────⋙

/**
 * Puts the figure's drawing (its body) in a bordered frame, with text and controls above it (such as a list of
 * settings) and below it (such as a sentence with the result, and the readout) inside the frame too, so they read as
 * part of the figure: nothing interactive is left below the frame.
 * Returns the frame.
 */
export function frameFigure(figure: HTMLElement, above: HTMLElement | null, below: HTMLElement | null): HTMLElement {
  const body = figure.querySelector<HTMLElement>(".dict-figure__body")!;
  let frame = body.parentElement!;
  if (!frame.classList.contains("dict-figure__frame")) {
    frame = document.createElement("div");
    frame.className = "dict-figure__frame";
    body.before(frame);
    frame.append(body);
  }
  if (above) body.before(above);
  if (below) body.after(below);
  // The readout (text that changes as the reader points at the drawing) goes last, inside the frame too.
  const readout = figure.querySelector<HTMLElement>(".dict-figure__readout");
  if (readout) frame.append(readout);
  return frame;
}

/**
 * The settings of a figure as an aligned list above its drawing: a label on the left of each row (such as "Objects:")
 * and its menus and values on the right. Each row's content is HTML strings and nodes (such as menus), in order.
 */
export function settingsList(rows: [label: string, content: (Node | string)[]][]): HTMLElement {
  const list = document.createElement("dl");
  list.className = "dict-figure__settings";
  for (const [label, content] of rows) {
    const dt = document.createElement("dt");
    dt.innerHTML = label;
    const dd = document.createElement("dd");
    for (const part of content) {
      if (typeof part !== "string") { dd.append(part); continue; }
      const span = document.createElement("span");
      span.innerHTML = part;
      dd.append(span);
    }
    list.append(dt, dd);
  }
  return list;
}

/** An object: a round token in its color, with its name. */
export function drawToken(ctx: CanvasRenderingContext2D, name: string, color: string, cx: number, cy: number, u: number): void {
  ctx.beginPath();
  ctx.arc(cx, cy, u * TOKEN_R, 0, 2 * Math.PI);
  ctx.fillStyle = tint(color, 0.28);
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1.5, u * 0.07);
  ctx.stroke();
  ctx.font = `italic ${Math.max(9, Math.round(u * 0.5))}px "Times New Roman", serif`;
  ctx.fillStyle = INK;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(name, cx - u * 0.02, cy + u * 0.03);
  ctx.textAlign = "start";
  ctx.textBaseline = "alphabetic";
}

/**
 * A permutation: a row of boxes with its top-left corner at (x, y), one token in each box, outlined in HIGHLIGHT when
 * `mark`; the boxes at the positions in `markCells` are outlined in HIGHLIGHT too.
 */
export function drawListBox(
  ctx: CanvasRenderingContext2D, items: string[], colorOf: (x: string) => string, x: number, y: number, u: number,
  mark: boolean, markCells: number[] = [],
): void {
  const w = u * listWidth(items.length), h = u * LIST_H;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, u * 0.12);
  ctx.fillStyle = "#fff";
  ctx.fill();
  ctx.strokeStyle = mark ? HIGHLIGHT : INK;
  ctx.lineWidth = mark ? 3 : 1.5;
  ctx.stroke();
  ctx.lineWidth = 1;
  ctx.strokeStyle = tint(INK, 0.45);
  for (let j = 1; j < items.length; j++) {
    const lx = x + u * (LIST_PAD + j);
    ctx.beginPath();
    ctx.moveTo(lx, y + u * 0.1);
    ctx.lineTo(lx, y + h - u * 0.1);
    ctx.stroke();
  }
  for (const j of markCells) {
    ctx.beginPath();
    ctx.roundRect(x + u * (LIST_PAD + j + 0.04), y + u * 0.06, u * 0.92, h - u * 0.12, u * 0.1);
    ctx.strokeStyle = HIGHLIGHT;
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }
  items.forEach((name, j) => drawToken(ctx, name, colorOf(name), x + u * (LIST_PAD + j + 0.5), y + h / 2, u));
}

/** The center of each token in a bag centered at (cx, cy) whose tokens sit on a tilted ring of radius `ring`. */
export function bagTokenCenters(count: number, cx: number, cy: number, ring: number): [number, number][] {
  return Array.from({ length: count }, (_, j): [number, number] => {
    const t = -Math.PI / 2 + Math.PI / 5 + (2 * Math.PI * j) / count;
    return [cx + ring * Math.cos(t), cy + ring * Math.sin(t)];
  });
}

/** A combination or a set: a round bag of radius `radius` (in pixels) centered at (cx, cy), its tokens loose inside. */
export function drawBag(
  ctx: CanvasRenderingContext2D, items: string[], colorOf: (x: string) => string, cx: number, cy: number, u: number,
  mark: boolean, radius = u * bagRadius(items.length), ring = u * bagRing(items.length),
): void {
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, 2 * Math.PI);
  ctx.fillStyle = "#fff";
  ctx.fill();
  ctx.strokeStyle = mark ? HIGHLIGHT : INK;
  ctx.lineWidth = mark ? 3 : 1.5;
  ctx.stroke();
  bagTokenCenters(items.length, cx, cy, ring).forEach(([x, y], j) => drawToken(ctx, items[j], colorOf(items[j]), x, y, u));
}

export const selections: Widget = env => {
  const p = env.params;
  const objects = ((p.objects as unknown[] | undefined) ?? ["A", "B", "C", "D", "E"]).map(String);
  let n = Math.max(1, Math.min(objects.length, Number(p.n ?? 3)));
  let k = Math.max(1, Math.min(n, Number(p.k ?? 2)));
  const show: Show = p.show === "permutations" || p.show === "combinations" ? p.show : "both";
  const pinnedSet = (p.highlight_set as unknown[] | undefined)?.map(String) ?? null;
  const pinnedList = (p.highlight_list as unknown[] | undefined)?.map(String) ?? null;
  const color = (x: string) => OBJECT_COLORS[objects.indexOf(x) % OBJECT_COLORS.length];

  // ── The settings above the drawing: n (which sets the objects and the choices of k), then k ──
  const choose = p.choose === true;
  let setSpan: HTMLElement | null = null;
  if (choose) {
    const menu = (label: string, color: string, values: number[], value: number, change: (v: number) => void) => {
      const select = document.createElement("select");
      select.setAttribute("aria-label", label);
      select.style.setProperty("--number-color", color);
      select.replaceChildren(...values.map(v => new Option(String(v), String(v), v === value, v === value)));
      select.addEventListener("change", () => { change(Number(select.value)); env.redraw(); });
      return select;
    };
    const nOptions = Array.from({ length: objects.length }, (_, i) => i + 1).filter(m => m >= 2);
    const onlyCombinations = show === "combinations";
    const kMenu = menu("k, the number of objects chosen", K_COLOR, kChoices(n, onlyCombinations), k, v => { k = v; });
    const nMenu = menu("n, the number of objects", N_COLOR, nOptions, n, v => {
      n = v;
      const ks = kChoices(n, onlyCombinations);
      if (!ks.includes(k)) k = ks[ks.length - 1];
      kMenu.replaceChildren(...ks.map(m => new Option(String(m), String(m), m === k, m === k)));
    });
    setSpan = document.createElement("span");
    const order = show === "permutations" ? "objects, in order" : show === "combinations" ? "objects, in no order" : "objects";
    const settings = settingsList([
      ["Objects:", [mathLabel("n ="), nMenu, setSpan]],
      ["Chosen:", [mathLabel("k ="), kMenu, order]],
    ]);
    frameFigure(env.figure, settings, null);
  }

  // ── The counts, in a sentence below the drawing, since they come from what is drawn ──
  const result = document.createElement("p");
  result.className = "dict-figure__sentence dict-figure__result";
  result.setAttribute("aria-live", "polite");
  frameFigure(env.figure, null, result);

  // ── Pointing at a group (with "both") ──
  let groupBoxes: { x0: number; y0: number; x1: number; y1: number }[] = [];
  let hovered: number | null = null;
  const at = (e: PointerEvent): [number, number] => {
    const r = env.canvas.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  const groupAt = ([x, y]: [number, number]) => {
    const i = groupBoxes.findIndex(b => b.x0 <= x && x <= b.x1 && b.y0 <= y && y <= b.y1);
    return i < 0 ? null : i;
  };
  const point = (e: PointerEvent) => {
    const g = show === "both" ? groupAt(at(e)) : null;
    if (g !== hovered) { hovered = g; env.redraw(); }
  };
  env.canvas.addEventListener("pointermove", point);
  env.canvas.addEventListener("pointerdown", point);
  env.canvas.addEventListener("pointerleave", () => { if (hovered !== null) { hovered = null; env.redraw(); } });

  return () => {
    const s = env.scene;
    const chosen = objects.slice(0, n);
    const combos = combinations(chosen, k);
    const perms = permutations(chosen, k);
    const P = perms.length, C = combos.length, kf = factorial(k);

    // ── What is highlighted: a combination (its group), and maybe one permutation in it ──
    const pinnedGroup = (() => {
      const target = pinnedSet ?? pinnedList;
      if (!target) return null;
      const i = combos.findIndex(c => sameItems(c, target));
      return i < 0 ? null : i;
    })();
    const group = hovered ?? pinnedGroup;
    const list = hovered === null && pinnedList && group !== null ? pinnedList : null;

    // ── The text above and below the drawing ──
    const tex = (t: string) => texHTML(env, t);
    // With the menus, n and k are in their colors, as in the menus.
    const N = choose ? texColor(N_COLOR, String(n)) : String(n);
    const K = choose ? texColor(K_COLOR, String(k)) : String(k);
    // The set of objects, each in the color of its tokens.
    if (setSpan) {
      const html = tokenSetHTML(chosen, color);
      if (setSpan.dataset.html !== html) { setSpan.dataset.html = html; setSpan.innerHTML = html; }
    }
    const counts: string[] = [];
    if (show !== "combinations") counts.push(`${countWords(P, "permutation")}, so ${tex(`P(${N}, ${K}) = ${P}`)}`);
    if (show !== "permutations") counts.push(`${countWords(C, "combination")}, so ${tex(`\\binom{${N}}{${K}} = ${C}`)}`);
    // With both, the sentence says how the counts are related: each combination is listed in k! orders.
    // With only permutations, the sentence counts them one position at a time, as the rows of the drawing do.
    const product = Array.from({ length: k }, (_, i) => (i ? String(n - i) : N)).join(" \\cdot ");
    const choices = choiceWords(n, k);
    choices[0] += " (one gray band for each)";
    const choicesText = choices.length <= 2 ? choices.join(", then ") : `${choices.slice(0, -1).join(", ")}, and ${choices[choices.length - 1]}`;
    const resultHtml = show === "permutations"
      ? `There ${n === 1 ? "is" : "are"} ${choicesText}: ${tex(k === 1 ? N : `${product} = ${P}`)} ${P === 1 ? "permutation" : "permutations"}, so ${tex(`P(${N}, ${K}) = ${P}`)}.`
      : show === "both"
      ? `Each combination of ${tex(K)} objects can be put in order in ${tex(`${K}! = ${kf}`)} ways, so the ${countWords(C, "combination")} give ${tex(`${C} \\cdot ${kf} = ${P}`)} permutations: ${tex(`\\binom{${N}}{${K}} = ${C}`)} and ${tex(`P(${N}, ${K}) = ${P}`)}.`
      : `There ${(show === "combinations" ? C : P) === 1 ? "is" : "are"} ${counts.join(", and ")}.`;
    if (result.dataset.html !== resultHtml) { result.dataset.html = resultHtml; result.innerHTML = resultHtml; }

    // The readout says what is highlighted.
    if (show === "both" && group !== null) {
      const c = combos[group];
      const ps = perms.filter(q => sameItems(q, c));
      const words = ps.map(q => tex(listTex(q)));
      const listed = words.length <= 2 ? words.join(" and ") : `${words.slice(0, -1).join(", ")}, and ${words[words.length - 1]}`;
      env.readout.innerHTML = list
        ? `The permutation ${tex(listTex(list))} is one of the ${tex(`${k}! = ${kf}`)} permutations of the objects in the combination ${tex(setTex(c))}: ${listed}.`
        : `The combination ${tex(setTex(c))} corresponds to ${tex(`${k}! = ${kf}`)} permutation${kf === 1 ? "" : "s"}: ${listed}.`;
    } else {
      env.readout.innerHTML = "";
    }

    // ── Layout: a grid of equal cells (groups, lists, or bags) ──
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const ctx = s.ctx;
    const bagR = bagRadius(k), listW = listWidth(k);
    let cellW: number, cellH: number, count: number, gx: number, gy: number;
    if (show === "both") {
      cellW = Math.max(listW, 2 * bagR) + 2 * GROUP_PAD;
      cellH = GROUP_PAD + 2 * bagR + 0.35 + kf * LIST_H + (kf - 1) * LIST_GAP + GROUP_PAD;
      count = C; gx = 0.35; gy = 0.35;
    } else if (show === "permutations") {
      // Not a grid: rows by first object (see permutationRowLayout); count = 0 leaves the grid unused.
      cellW = listW; cellH = LIST_H; count = 0; gx = 0.5; gy = LIST_GAP + 0.15;
    } else {
      cellW = 2 * bagR; cellH = 2 * bagR; count = C; gx = 0.5; gy = 0.4;
    }
    const margin = s.px(10);
    // With both, a column of labels on the left says what each row of a group is: the combination (a bag) at the top,
    // and its permutations (rows of boxes) below it.
    const labelFont = s.font(`bold ${s.px(14)}px system-ui, sans-serif`), noteFont = s.font(`${s.px(13)}px system-ui, sans-serif`);
    const header = show === "both"
      ? [["A combination", "(a set: no order)"], [kf === 1 ? "Its permutation" : "Its permutations", kf === 1 ? "(a list: in order)" : "(lists: in order)"]]
      : [];
    let headerW = 0;
    for (const [title, note] of header) {
      ctx.font = labelFont; headerW = Math.max(headerW, ctx.measureText(title).width);
      ctx.font = noteFont; headerW = Math.max(headerW, ctx.measureText(note).width);
    }
    const headerGap = headerW ? s.px(14) : 0;
    const region = { x: margin + headerW + headerGap, y: margin, w: s.width - 2 * margin - headerW - headerGap, h: s.height - 2 * margin };
    const grid = gridLayout(count, cellW, cellH, gx, gy, Math.max(1, region.w), Math.max(1, region.h));
    const u = Math.min(grid.scale, s.px(60));
    const usedW = u * (grid.cols * cellW + (grid.cols - 1) * gx), usedH = u * (grid.rows * cellH + (grid.rows - 1) * gy);
    // With labels on the left, the groups start right after them, so that the labels sit beside the rows they name.
    const ox = region.x + (headerW ? 0 : (region.w - usedW) / 2), oy = region.y + (region.h - usedH) / 2;
    const cellAt = (i: number): [number, number] => {
      const col = i % grid.cols, row = Math.floor(i / grid.cols);
      return [ox + u * col * (cellW + gx), oy + u * row * (cellH + gy)];
    };

    // ── Pieces ──
    const drawList = (items: string[], x: number, y: number, mark: boolean) => drawListBox(ctx, items, color, x, y, u, mark);
    const drawBagAt = (items: string[], cx: number, cy: number, mark: boolean) => drawBag(ctx, items, color, cx, cy, u, mark);

    // The labels of the rows of the groups, once for each row of groups.
    for (let row = 0; row < (header.length ? grid.rows : 0); row++) {
      const top = oy + u * row * (cellH + gy);
      const bagY = top + u * (GROUP_PAD + bagR);
      const listsY = top + u * (GROUP_PAD + 2 * bagR + 0.35 + (kf * LIST_H + (kf - 1) * LIST_GAP) / 2);
      [bagY, listsY].forEach((y, j) => {
        ctx.textBaseline = "middle";
        s.haloText(header[j][0], margin, y - s.px(9), INK, labelFont, "left");
        s.haloText(header[j][1], margin, y + s.px(9), tint(INK, 0.75), noteFont, "left");
        ctx.textBaseline = "alphabetic";
      });
    }

    groupBoxes = [];
    if (show === "both") {
      combos.forEach((c, i) => {
        const [x, y] = cellAt(i);
        const w = u * cellW, h = u * cellH;
        const on = group === i;
        ctx.globalAlpha = group === null || on ? 1 : 0.3;
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, u * 0.25);
        ctx.fillStyle = on ? tint(HIGHLIGHT, 0.08) : tint(INK, 0.05);
        ctx.fill();
        ctx.strokeStyle = on ? tint(HIGHLIGHT, 0.6) : tint(INK, 0.18);
        ctx.lineWidth = on ? 2 : 1;
        ctx.stroke();
        groupBoxes.push({ x0: x, y0: y, x1: x + w, y1: y + h });
        drawBagAt(c, x + w / 2, y + u * (GROUP_PAD + bagR), on && !list);
        const ps = perms.filter(q => sameItems(q, c));
        ps.forEach((q, j) => {
          const ly = y + u * (GROUP_PAD + 2 * bagR + 0.35 + j * (LIST_H + LIST_GAP));
          drawList(q, x + (w - u * listW) / 2, ly, on && (!list || list.join() === q.join()));
        });
      });
      ctx.globalAlpha = 1;
    } else if (show === "permutations") {
      // One gray band for each first object, so there are n bands with the same number of lists in each, and so on for
      // the later positions: the drawing is the product n (n − 1) ⋯ (n − k + 1).
      // The bands are rows or columns, whichever draws the lists larger.
      const PAD = 0.22, BAND_GAP = 0.3;
      const orient = (across: boolean) => {
        const bands = across
          ? permutationRowLayout(n, k, listW, 0.3, 0.45)
          : permutationRowLayout(n, k, LIST_H, 0.2, 0.4);
        // A band's length and thickness, and the whole drawing's width and height.
        const len = bands.rowW + 2 * PAD, thick = (across ? LIST_H : listW) + 2 * PAD;
        const span = bands.rows * thick + (bands.rows - 1) * BAND_GAP;
        const [w, h] = across ? [len, span] : [span, len];
        return { across, bands, len, thick, w, h, scale: Math.min(region.w / w, region.h / h, s.px(60)) };
      };
      const rows = orient(true), cols = orient(false);
      const o = cols.scale > rows.scale ? cols : rows;
      const v = o.scale;
      const bx = region.x + (region.w - v * o.w) / 2, by = region.y + (region.h - v * o.h) / 2;
      // The top-left corner of band b, and of the list at distance x along it.
      const band = (b: number): [number, number] => (o.across ? [bx, by + v * b * (o.thick + BAND_GAP)] : [bx + v * b * (o.thick + BAND_GAP), by]);
      for (let b = 0; b < o.bands.rows; b++) {
        const [x, y] = band(b);
        ctx.beginPath();
        ctx.roundRect(x, y, v * (o.across ? o.len : o.thick), v * (o.across ? o.thick : o.len), v * 0.25);
        ctx.fillStyle = tint(INK, 0.05);
        ctx.fill();
        ctx.strokeStyle = tint(INK, 0.18);
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      perms.forEach((q, i) => {
        const { row, x: along } = o.bands.at[i];
        const [x, y] = band(row);
        const [lx, ly] = o.across ? [x + v * (PAD + along), y + v * PAD] : [x + v * PAD, y + v * (PAD + along)];
        drawListBox(ctx, q, color, lx, ly, v, pinnedList !== null && pinnedList.join() === q.join());
      });
    } else {
      combos.forEach((c, i) => {
        const [x, y] = cellAt(i);
        drawBagAt(c, x + u * bagR, y + u * bagR, pinnedSet !== null && sameItems(pinnedSet, c));
      });
    }
    s.finish();
  };
};
