// ╭───────────────────────────────────────────────────────────────╮
// │   Probability trees: the multiplication and addition rules,    │
// │   the law of total probability, and conditional probability    │
// ╰───────────────────────────────────────────────────────────────╯
// A tree drawn from left to right. Each branch is an event with its probability, given the events on
// the path that leads to it, so a path from the root to a leaf is an outcome whose probability is the
// product of the probabilities along it (the multiplication rule). The reader chooses what to calculate
// in a menu, or clicks a leaf; the paths used are highlighted, and the calculation is written out in a
// box below the tree. The params:
//
//   tree:     [{ event, p, children }], the branches from the root. `event` is TeX, such as "A" or "A^c".
//             `p` is a number (0.3) or a fraction in a string ("1/3"); with only fractions, the
//             calculations keep exact fractions, and otherwise they use decimals. `children` (optional)
//             are the branches from the end of this branch, with probabilities given this branch's path.
//   queries:  [{ find, given, label }], the calculations in the menu, before the leaves:
//               find:  a list of events (TeX, written as in `tree`); the leaves whose paths contain
//                      every one of them make up the event that is found, and their probabilities add
//                      (the addition rule, or the law of total probability).
//               given: (optional) a list of events to condition on: P(find | given).
//               label: (optional) the menu's text for the query (default: written from the TeX).
//   branch_labels: "values" (default: the probability, such as 0.3), "symbols" (such as P(B | A)), or
//             "both" (P(B | A) = 0.9).
//   leaf_probabilities: whether each leaf shows its path's probability beside it (default true).
//   sliders:  (optional) branches whose probabilities the reader sets with sliders, each given by the events on the
//             path to it, such as [A, B] for the branch B after A. The branch must have one sibling, whose
//             probability is set to 1 minus the slider's value.
//   independence: (optional) two events [A, B]: a line above the tree says whether A and B are independent,
//             comparing P(B | A) with P(B | A^c).
//   show:     the menu's first choice: a number (0 for the first query, or for the first leaf when there
//             are no queries), or "none" for nothing highlighted.

import { mathHTML, mathHTMLReady } from "../common/mathjax";
import { OKABE_ITO } from "../common/scene3d";
import { Fraction, add, div, formatFraction, fraction, mul, parseEntry } from "../matrix/fraction";
import { FigureEnv, Widget, addSelect, addSlider, controlsAbove, fixed, mathLabel, showCalc, texColor, texHTML, showReadout } from "./widget";

export interface BranchSpec { event: string; p: number | string; children?: BranchSpec[] }
export interface QuerySpec { find: string[]; given?: string[]; label?: string }

/** A path from the root to a leaf: its branches' events and probabilities, in order. */
export interface Leaf { events: string[]; ps: Fraction[]; texts: string[] }

/** The probability of a branch, exactly; `p` as written in the front matter. */
export function parseProbability(p: number | string): Fraction {
  const x = parseEntry(String(p));
  if (!x) throw new Error(`Probability tree: "${p}" is not a number.`);
  if (x.num < 0n || x.num > x.den) throw new Error(`Probability tree: the probability "${p}" is not between 0 and 1.`);
  return x;
}

/** The leaves of the tree, from top to bottom. */
export function treeLeaves(tree: BranchSpec[], above: Leaf = { events: [], ps: [], texts: [] }): Leaf[] {
  return tree.flatMap(b => {
    const leaf: Leaf = { events: [...above.events, b.event.trim()], ps: [...above.ps, parseProbability(b.p)], texts: [...above.texts, String(b.p).trim()] };
    return b.children?.length ? treeLeaves(b.children, leaf) : [leaf];
  });
}

/** The branches whose probabilities (from one node) don't add up to 1, by the events on the path to them. */
export function unbalancedNodes(tree: BranchSpec[], path: string[] = []): string[][] {
  const total = tree.reduce((sum, b) => add(sum, parseProbability(b.p)), fraction(0));
  const here = total.num === total.den ? [] : [path];
  return [...here, ...tree.flatMap(b => (b.children?.length ? unbalancedNodes(b.children, [...path, b.event.trim()]) : []))];
}

/** The indices of the leaves whose paths contain every one of `events`. */
export const matchingLeaves = (leaves: Leaf[], events: string[]): number[] =>
  leaves.flatMap((leaf, i) => (events.every(e => leaf.events.includes(e.trim())) ? [i] : []));

/** The probability of a leaf: the product of the probabilities along its path. */
export const leafProbability = (leaf: Leaf): Fraction => leaf.ps.reduce(mul, fraction(1));

/** Whether every probability was written as a fraction, so that the calculations can keep fractions. */
export const allFractions = (leaves: Leaf[]) => leaves.every(l => l.texts.every(t => t.includes("/")));

/** A probability as TeX: a fraction such as "2/15", or a decimal, exact or rounded to 4 places (with `exact` false). */
export function probabilityTex(x: Fraction, fractions: boolean): { tex: string; exact: boolean } {
  if (fractions) return { tex: formatFraction(x).replace("−", "-"), exact: true };
  // A fraction in lowest terms has a terminating decimal if its denominator has no prime factors but 2 and 5.
  const reduced = fraction(x.num, x.den);
  let d = reduced.den, places = 0;
  while (d % 10n === 0n) { d /= 10n; places++; }
  let extra = 0;
  while (d % 2n === 0n) { d /= 2n; extra++; }
  let fives = 0;
  while (d % 5n === 0n) { d /= 5n; fives++; }
  const total = places + Math.max(extra, fives);
  if (d === 1n && total <= 6) return { tex: decimal(reduced, total), exact: true };
  return { tex: decimal(reduced, 4), exact: false };
}

/** The fraction x as a decimal with `places` places (rounded), without trailing zeros past the first. */
function decimal(x: Fraction, places: number): string {
  const scale = 10n ** BigInt(places);
  const n = (x.num * scale * 2n + x.den) / (2n * x.den);
  const whole = n / scale, rest = (n % scale).toString().padStart(places, "0");
  return places === 0 ? `${whole}` : `${whole}.${rest}`;
}

/** The event made of several events happening together, in TeX: "A \cap B". */
export const intersectionTex = (events: string[]) => events.join(" \\cap ");

/** The conditional probability of the k-th branch of a path, in TeX: "P(C \mid A \cap B)". */
export const branchSymbolTex = (events: string[], k: number) =>
  k === 0 ? `P(${events[0]})` : `P(${events[k]} \\mid ${intersectionTex(events.slice(0, k))})`;

/** The branch at the end of a path of events, with its siblings (the branches from the same node), or null. */
export function findBranch(tree: BranchSpec[], path: string[]): { branch: BranchSpec; siblings: BranchSpec[] } | null {
  let level = tree;
  for (let k = 0; k < path.length; k++) {
    const branch = level.find(b => b.event.trim() === path[k].trim());
    if (!branch) return null;
    if (k === path.length - 1) return { branch, siblings: level.filter(b => b !== branch) };
    level = branch.children ?? [];
  }
  return null;
}

const sameFraction = (x: Fraction, y: Fraction) => x.num * y.den === y.num * x.den;

/**
 * Whether the events a and b are independent: P(a ∩ b) = P(a) P(b). Also P(b | a) and P(b | a^c), which are equal
 * exactly when a and b are independent (when 0 < P(a) < 1), or null where the condition has probability 0.
 */
export function independence(leaves: Leaf[], a: string, b: string): { independent: boolean; givenA: Fraction | null; givenNotA: Fraction | null } {
  const p = (events: string[]) => matchingLeaves(leaves, events).reduce((sum, i) => add(sum, leafProbability(leaves[i])), fraction(0));
  const pA = p([a]), pB = p([b]), pAB = p([a, b]), pNotA = p([`${a}^c`]), pNotAB = p([`${a}^c`, b]);
  return {
    independent: sameFraction(pAB, mul(pA, pB)),
    givenA: pA.num === 0n ? null : div(pAB, pA),
    givenNotA: pNotA.num === 0n ? null : div(pNotAB, pNotA),
  };
}

/** The events of `find` and then those of `given` that aren't already in it. */
const union = (find: string[], given: string[]) => [...find, ...given.filter(g => !find.includes(g))];

/**
 * The calculation of a query, as lines of TeX: the probability of `find` as a sum over the leaves that make it
 * up, each a product along its path, or, with `given`, the quotient of two such sums.
 */
export function queryLines(leaves: Leaf[], query: QuerySpec, fractions: boolean, paint: Paint = plain): string[] {
  const num = (x: Fraction) => probabilityTex(x, fractions);
  const find = query.find.map(e => e.trim()), given = (query.given ?? []).map(e => e.trim());
  if (given.length === 0) return sumLines(leaves, find, fractions, paint);
  const both = union(find, given);
  const pBoth = matchingLeaves(leaves, both).map(i => leafProbability(leaves[i])).reduce(add, fraction(0));
  const pGiven = matchingLeaves(leaves, given).map(i => leafProbability(leaves[i])).reduce(add, fraction(0));
  const lines = [...leafSumLine(leaves, given, fractions, paint), ...leafSumLine(leaves, both, fractions, paint)];
  const findTex = intersectionTex(find), givenTex = intersectionTex(given), bothTex = intersectionTex(both);
  if (pGiven.num === 0n) return [...lines, `P(${findTex} \\mid ${givenTex}) \\text{ is undefined, because } P(${givenTex}) = 0`];
  const answer = num(div(pBoth, pGiven));
  lines.push(`P(${findTex} \\mid ${givenTex}) = \\dfrac{P(${bothTex})}{P(${givenTex})}`);
  lines.push(`= \\dfrac{${num(pBoth).tex}}{${num(pGiven).tex}} ${answer.exact ? "=" : "\\approx"} ${answer.tex}`);
  return lines;
}

/**
 * TeX for a leaf's number in a calculation, given the leaf's index: in the color of its path in the figure, to tie
 * the number to the path.
 */
export type Paint = (leaf: number, tex: string) => string;
const plain: Paint = (_, tex) => tex;

/** One line: the probability of an event as the sum of the probabilities of its leaves (shown beside the leaves). */
function leafSumLine(leaves: Leaf[], events: string[], fractions: boolean, paint: Paint): string[] {
  const ids = matchingLeaves(leaves, events);
  const ps = ids.map(i => leafProbability(leaves[i]));
  const total = num(ps.reduce(add, fraction(0)), fractions);
  const terms = ps.map((p, k) => paint(ids[k], num(p, fractions).tex));
  const head = `P(${intersectionTex(events)}) = `;
  if (ids.length === 0) return [`${head}0`];
  return [ids.length === 1 ? `${head}${terms[0]}` : `${head}${terms.join(" + ")} ${total.exact ? "=" : "\\approx"} ${total.tex}`];
}

const num = (x: Fraction, fractions: boolean) => probabilityTex(x, fractions);

/** The lines for the probability of `events` as a sum over its leaves of products along their paths. */
function sumLines(leaves: Leaf[], events: string[], fractions: boolean, paint: Paint): string[] {
  const ids = matchingLeaves(leaves, events);
  const eventTex = intersectionTex(events);
  if (ids.length === 0) return [`P(${eventTex}) = 0`];
  const chosen = ids.map(i => leaves[i]);
  const lines: string[] = [];
  // When the event is not exactly one leaf, first write it as the leaves that make it up.
  const oneLeaf = chosen.length === 1 && sameEvents(chosen[0].events, events);
  let first = `P(${eventTex})`;
  if (!oneLeaf) first += ` = ${chosen.map(l => `P(${intersectionTex(l.events)})`).join(" + ")}`;
  lines.push(first);
  lines.push(`= ${chosen.map(l => l.events.map((_, k) => branchSymbolTex(l.events, k)).join(" \\, ")).join(" + ")}`);
  const factors = chosen.map((l, k) => paint(ids[k], l.ps.map(p => `(${num(p, fractions).tex})`).join("")));
  const products = chosen.map(l => num(leafProbability(l), fractions));
  const productTexts = products.map((p, k) => paint(ids[k], p.tex));
  const total = num(chosen.map(leafProbability).reduce(add, fraction(0)), fractions);
  const eq = (exact: boolean) => (exact ? "=" : "\\approx");
  if (chosen.length === 1) {
    lines.push(`= ${factors[0]} ${eq(total.exact)} ${total.tex}`);
  } else {
    lines.push(`= ${factors.join(" + ")}`);
    lines.push(`${eq(products.every(p => p.exact))} ${productTexts.join(" + ")} ${eq(total.exact)} ${total.tex}`);
  }
  return lines;
}

/** Lines of a calculation with each sum broken before its "+" signs, for a box too narrow for the sums. */
export const breakSums = (lines: string[]) =>
  lines.flatMap(line => line.split(" + ").map((part, i) => (i === 0 ? part : `\\quad {} + ${part}`)));

const sameEvents = (a: string[], b: string[]) => a.length === b.length && a.every(e => b.includes(e));

/** Menu text for TeX such as "A^c \cap B": "Aᶜ ∩ B". */
export function plainText(tex: string): string {
  return tex
    .replace(/\\cap/g, "∩").replace(/\\cup/g, "∪").replace(/\\mid/g, "|")
    .replace(/\^\{?c\}?/g, "ᶜ").replace(/_\{?(\d+)\}?/g, (_, d: string) => [...d].map(c => "₀₁₂₃₄₅₆₇₈₉"[Number(c)]).join("")).replace(/\\(?:text|mathrm|operatorname)\{([^}]*)\}/g, "$1")
    .replace(/\\[a-zA-Z]+/g, "").replace(/[{}]/g, "").replace(/\s+/g, " ").trim();
}

/** The menu's text for a query: "P(A ∩ B)" or "P(A | B)". */
export function queryText(q: QuerySpec): string {
  if (q.label) return q.label;
  const find = plainText(intersectionTex(q.find));
  return q.given?.length ? `P(${find} | ${plainText(intersectionTex(q.given))})` : `P(${find})`;
}

/** About how wide TeX is, in em, to leave room for it before MathJax has measured it. */
export function texWidthEm(tex: string): number {
  const t = tex.replace(/\\(cap|cup)/g, "∩").replace(/\\mid/g, "|").replace(/\^\{?c\}?/g, "ᶜ").replace(/\\[a-zA-Z]+/g, "").replace(/[{}\s]/g, "");
  return [...t].reduce((w, c) => w + (c === "∩" || c === "=" ? 1.3 : c === "|" ? 0.9 : c === "ᶜ" ? 0.4 : /[()./]/.test(c) ? 0.4 : 0.6), 0);
}

/**
 * The width of TeX in pixels at a font size, as MathJax typesets it in the figure's layer of math labels (measured
 * once and remembered), or an estimate until MathJax is ready.
 */
function texWidth(env: FigureEnv, tex: string, size: number): number {
  if (!mathHTMLReady()) return texWidthEm(tex) * size * 1.25;
  const key = `${size} ${tex}`;
  let w = measured.get(key);
  if (w === undefined) {
    const probe = document.createElement("span");
    probe.className = "scene-math-label";
    probe.style.cssText = `visibility: hidden; font-size: ${size}px`;
    probe.innerHTML = mathHTML(tex);
    env.canvas.parentElement!.append(probe);
    w = probe.offsetWidth;
    probe.remove();
    if (w > 0) measured.set(key, w);
  }
  return w || texWidthEm(tex) * size * 1.25;
}
const measured = new Map<string, number>();

const INK = "#2f3542";
const FIND = OKABE_ITO.vermillion;
const GIVEN = OKABE_ITO.blue;

interface Node { x: number; y: number; event: string; symbol: string; text: string; children: Node[]; leaf: number | null }

export const probabilityTree: Widget = env => {
  const tree = (env.params.tree as BranchSpec[] | undefined) ?? [];
  const queries = (env.params.queries as QuerySpec[] | undefined) ?? [];
  const branchLabels = String(env.params.branch_labels ?? "values");
  const leafProbabilities = env.params.leaf_probabilities !== false;
  let leaves: Leaf[] = [];
  try {
    leaves = treeLeaves(tree);
    for (const path of unbalancedNodes(tree)) {
      console.warn(`Probability tree: the branches after ${path.length ? path.join(", ") : "the root"} don't add up to 1.`);
    }
  } catch (error) {
    console.warn(String(error));
  }
  let fractions = allFractions(leaves);
  // The options go above the tree, so that the tree gets the figure's whole width.
  controlsAbove(env);
  // Sliders for the probabilities of some branches (the sibling of each gets the rest), and whether two events are
  // independent for the values chosen.
  const sliderPaths = ((env.params.sliders as string[][] | undefined) ?? []).map(path => path.map(String));
  for (const path of sliderPaths) {
    const found = findBranch(tree, path);
    if (!found || found.siblings.length !== 1) {
      console.warn(`Probability tree: no branch ${path.join(", ")} with one sibling for a slider.`);
      continue;
    }
    const { branch, siblings: [sibling] } = found;
    const symbol = branchSymbolTex(path, path.length - 1);
    const input = addSlider(env, "", { min: 0, max: 1, step: 0.1, value: Number(parseProbability(branch.p).num) / Number(parseProbability(branch.p).den) }, v => {
      branch.p = fixed(v, 1);
      sibling.p = fixed(1 - v, 1);
      leaves = treeLeaves(tree);
      fractions = allFractions(leaves);
      label();
    });
    const span = input.previousElementSibling as HTMLElement;
    const label = () => { span.innerHTML = mathLabel(`${symbol} = ${fixed(Number(input.value), 1)}`); };
    label();
  }
  const pair = (env.params.independence as string[] | undefined)?.map(String);
  const verdict = document.createElement("p");
  verdict.className = "dict-figure__note";
  verdict.setAttribute("aria-live", "polite");
  if (pair?.length === 2) env.controls.append(verdict);
  let verdictShown = "";
  const showVerdict = () => {
    if (pair?.length !== 2) return;
    const [a, b] = pair;
    const r = independence(leaves, a, b);
    const num = (x: Fraction | null) => (x === null ? "?" : probabilityTex(x, fractions).tex);
    const tex = r.givenA !== null && r.givenNotA !== null
      ? `P(${b} \\mid ${a}) = ${num(r.givenA)} ${r.independent ? "=" : "\\neq"} ${num(r.givenNotA)} = P(${b} \\mid ${a}^c)`
      : `P(${a} \\cap ${b}) ${r.independent ? "=" : "\\neq"} P(${a}) \\, P(${b})`;
    const html = `${texHTML(env, tex)}, so ${texHTML(env, a)} and ${texHTML(env, b)} are <b>${r.independent ? "independent" : "dependent"}</b>.`;
    if (html !== verdictShown) { verdictShown = html; verdict.innerHTML = html; }
  };
  // The canvas's width / height from the front matter (or the default 4 / 3), before a narrow canvas grows taller.
  const [aw, ah] = (env.canvas.style.aspectRatio || "4 / 3").split("/").map(Number);
  const baseAspect = aw > 0 && ah > 0 ? aw / ah : 4 / 3;

  // The menu: each query, then each leaf (the multiplication rule for its path).
  const choices: QuerySpec[] = [...queries, ...leaves.map(l => ({ find: l.events }))];
  const shown = env.params.show === "none" ? -1 : Math.min(Number(env.params.show ?? 0) || 0, choices.length - 1);
  let choice = shown;
  // Whether the calculations' sums are broken into several lines, for the canvas's width when that was decided.
  let broken = false, calcWidth = 0;
  const select = addSelect(env, "Calculate: ", [
    ["none", "—"],
    ...choices.map((q, i): [string, string] => [String(i), queryText(q)]),
  ], choice < 0 ? "none" : String(choice), v => { choice = v === "none" ? -1 : Number(v); });

  // Clicking a leaf (or its row) calculates the probability of its path.
  let rows: { y: number; x: number; half: number }[] = [];
  const leafAt = (e: PointerEvent): number | null => {
    const r = env.canvas.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    const i = rows.findIndex(row => x > row.x - 24 && Math.abs(y - row.y) <= row.half);
    return i < 0 ? null : i;
  };
  env.canvas.addEventListener("pointerdown", e => {
    const i = leafAt(e);
    if (i === null) return;
    choice = queries.length + i;
    select.value = String(choice);
    env.redraw();
  });
  env.canvas.addEventListener("pointermove", e => { env.canvas.style.cursor = leafAt(e) === null ? "" : "pointer"; });

  return () => {
    const s = env.scene;
    showVerdict();
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const ctx = s.ctx;
    const query = choice >= 0 ? choices[choice] : null;
    // Which leaves to highlight: those of the event found (with the condition), and those of the condition alone.
    const findIds = new Set(query ? matchingLeaves(leaves, union(query.find, query.given ?? [])) : []);
    const givenIds = new Set(query?.given?.length ? matchingLeaves(leaves, query.given) : []);
    const color = (ids: number[]) =>
      ids.some(i => findIds.has(i)) ? FIND : ids.some(i => givenIds.has(i)) ? GIVEN : INK;
    const paint: Paint = (leaf, tex) => (color([leaf]) === INK ? tex : texColor(color([leaf]), tex));
    // The calculations, with long sums broken into several lines when they are wider than the canvas.
    const lines = query ? queryLines(leaves, query, fractions, paint) : [];
    if (s.width !== calcWidth) { calcWidth = s.width; broken = false; }
    showCalc(env, broken ? breakSums(lines) : lines, "bottom-left");
    if (!broken && env.calc.scrollWidth > env.calc.clientWidth + 1) {
      broken = true;
      showCalc(env, breakSums(lines), "bottom-left");
    }
    if (leaves.length === 0) { s.finish(); return; }

    // The layout: the calculations' box below the tree, the leaves in rows, and the levels in columns.
    const size = s.px(15);
    const calcH = env.calc.hidden ? 0 : env.calc.offsetHeight + s.px(10);
    const top = s.px(14);
    // A narrow canvas grows taller than its aspect ratio, so that the rows of leaves stay apart above the calculations.
    const needed = top + leaves.length * size * (branchLabels === "values" ? 2.4 : 2.8) + calcH + s.px(6);
    const height = Math.round(Math.max(s.width / baseAspect, needed));
    if (Math.abs(height - s.height) > 2) {
      env.canvas.style.aspectRatio = `${Math.round(s.width)} / ${height}`;
      s.finish();
      return;
    }
    const bottom = Math.max(top + 40, s.height - calcH - s.px(6));
    const depth = Math.max(...leaves.map(l => l.events.length));
    const eventW = Math.max(...leaves.map(l => texWidth(env, l.events[l.events.length - 1], size))) + s.px(16);
    // Each leaf's probability, named (such as "P(A ∩ B) = 0.27"), or only the number when the names would crowd the tree.
    const leafNumbers = leaves.map(l => probabilityTex(leafProbability(l), fractions).tex);
    const named = leaves.map((l, i) => `P(${intersectionTex(l.events)}) = ${leafNumbers[i]}`);
    const widest = (texts: string[]) => Math.max(...texts.map(t => texWidth(env, t, size))) + s.px(8);
    const leafTexts = widest(named) <= 0.36 * s.width ? named : leafNumbers;
    const annotationW = leafProbabilities ? widest(leafTexts) : 0;
    const left = s.px(12);
    const colW = Math.max(s.px(40), (s.width - left - eventW - annotationW - s.px(8)) / depth);
    const rowH = (bottom - top) / leaves.length;

    // Build the nodes, placing each leaf in its row and each inner node level with the middle of its children.
    let next = 0;
    const build = (branches: BranchSpec[], level: number, path: string[]): Node[] => branches.map(b => {
      const events = [...path, b.event.trim()];
      const children = b.children?.length ? build(b.children, level + 1, events) : [];
      const leaf = children.length ? null : next++;
      const y = leaf !== null ? top + (leaf + 0.5) * rowH : (children[0].y + children[children.length - 1].y) / 2;
      return { x: left + level * colW, y, event: events[events.length - 1], symbol: branchSymbolTex(events, events.length - 1), text: String(b.p).trim(), children, leaf };
    });
    const roots = build(tree, 1, []);
    const rootY = (roots[0].y + roots[roots.length - 1].y) / 2;
    const leafIdsUnder = (n: Node): number[] => (n.leaf !== null ? [n.leaf] : n.children.flatMap(leafIdsUnder));

    // The branches, with the highlighted ones on top.
    const branches: { from: [number, number]; to: Node }[] = [];
    const collect = (from: [number, number], nodes: Node[]) => nodes.forEach(n => { branches.push({ from, to: n }); collect([n.x, n.y], n.children); });
    collect([left, rootY], roots);
    const order = [...branches].sort((a, b) => Number(color(leafIdsUnder(a.to)) !== INK) - Number(color(leafIdsUnder(b.to)) !== INK));
    for (const { from, to } of order) {
      const c = color(leafIdsUnder(to));
      ctx.strokeStyle = c;
      ctx.lineWidth = c === INK ? 1.75 : 3.5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(from[0], from[1]);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
      s.avoidSegment(from[0], from[1], to.x, to.y);
    }
    // The root and the nodes.
    const dot = (x: number, y: number, c: string) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, 4, 0, 2 * Math.PI); ctx.fill(); };
    dot(left, rootY, INK);
    for (const { to } of branches) dot(to.x, to.y, color(leafIdsUnder(to)));

    // Labels: each branch's probability, each node's event, and each leaf's probability.
    const font = `${size}px serif`;
    const tex = (t: string) => ({ text: plainText(t), tex: t });
    // "P(B | A) = 0.9" on each branch, or only "0.9" when that is wider than a branch.
    const both = branchLabels === "both" && branches.every(({ to }) => texWidth(env, `${to.symbol} = ${to.text}`, size) <= 0.9 * colW);
    for (const { from, to } of branches) {
      const c = color(leafIdsUnder(to));
      const label = branchLabels === "symbols" ? to.symbol : both ? `${to.symbol} = ${to.text}` : to.text;
      // On the side of the branch away from its siblings: above a branch that rises, below one that falls.
      const mx = (from[0] + to.x) / 2, my = (from[1] + to.y) / 2;
      const len = Math.hypot(to.x - from[0], to.y - from[1]) || 1;
      let nx = -(to.y - from[1]) / len, ny = (to.x - from[0]) / len;
      const away = to.y <= from[1] ? -1 : 1;
      if (Math.sign(ny) !== away && ny !== 0) { nx = -nx; ny = -ny; }
      if (ny === 0) { nx = 0; ny = -1; }
      s.labelAway(tex(label), [[mx, my, nx, ny], [mx, my, -nx, -ny]], c, font, 4);
    }
    rows = [];
    for (const { to } of branches) {
      const c = color(leafIdsUnder(to));
      if (to.leaf === null) {
        // An inner node's event, above it or below it (away from its parent's other branches).
        s.labelAway(tex(to.event), [[to.x, to.y, 0, to.y <= rootY ? -1 : 1], [to.x, to.y, 0, to.y <= rootY ? 1 : -1], [to.x, to.y, -1, 0]], c, font, 6);
        continue;
      }
      s.labelAway(tex(to.event), [[to.x, to.y, 1, 0]], c, font, 8);
      if (leafProbabilities) s.labelAway(tex(leafTexts[to.leaf]), [[s.width - annotationW - 2, to.y, 1, 0]], c, font, 0);
      rows[to.leaf] = { x: to.x, y: to.y, half: rowH / 2 };
    }
    s.finish();
    showReadout(env, "");
  };
};
