// ╭───────────────────────────────────────────────────────────────╮
// │   A k-permutation as a function, and a k-combination as a subset │
// ╰───────────────────────────────────────────────────────────────╯
// The undergraduate pictures of permutations and combinations, drawn with the tokens, lists, and bags of selections.ts
// (the high-school pictures), so that the two levels look alike.
//
//   mode: "function"  A function σ : {1, …, k} → S, drawn as arrows from the dots 1, …, k to the tokens of the set S,
//                     with the list (σ(1), …, σ(k)) that it gives on the right. Menus in a list of settings above the
//                     drawing set n (the size of S), k, and each σ(i). A sentence below says whether σ is injective, and so a
//                     k-permutation of S (or bijective, and so a permutation of S, when k = n); outputs that σ repeats are
//                     marked in vermillion, and a note under the list says that it is not a permutation and which
//                     elements it repeats.
//   mode: "subset"    The set S, whose tokens the reader clicks to choose a subset T, drawn as a bag on the right. A
//                     sentence below says that T is a k-combination of S, for the k elements of T.
//
// Params:
//   objects:  the names of the objects (default ["A", "B", "C", "D", "E"]).
//   n:        the size of S at the start (default 4).
//   k:        (function) the size of the domain at the start (default 2).
//   sigma:    (function) the outputs σ(1), …, σ(k) at the start (default the first k objects).
//   subset:   (subset) the elements of T at the start (default the first 2 objects).

import { sharedOutputs } from "./set_map";
import {
  INK, K_COLOR, LIST_H, LIST_PAD, N_COLOR, OBJECT_COLORS, TOKEN_R, bagTokenCenters, drawBag, drawListBox, drawToken, frameFigure, listTex, settingsList,
  listWidth, setTex, tint,
} from "./selections";
import { Widget, mathLabel, nearestWithin, texColor, texHTML } from "./widget";
import { OKABE_ITO } from "../common/scene3d";

const BAD = OKABE_ITO.vermillion;

// ⋘──────── The math ────────⋙

/**
 * TeX for {1, …, k}, written out in full for k < 5 (such as {1, 2, 3}), with `last` applied to k (to color it).
 */
export function domainTex(k: number, last: (t: string) => string = t => t): string {
  if (k >= 5) return `\\setdef{1, \\dots, ${last(String(k))}}`;
  return `\\setdef{${Array.from({ length: k }, (_, i) => (i === k - 1 ? last(String(k)) : String(i + 1))).join(", ")}}`;
}

/** The radius of the ring that n tokens sit on in the set S, so that neighboring tokens are 1 apart. */
export const setRing = (n: number): number => (n <= 1 ? 0 : 0.5 / Math.sin(Math.PI / n));

/**
 * The outputs σ(1), …, σ(k) in a set of objects, after n or k changes: outputs still in the set stay, and the others
 * (and new ones, for a larger k) become the first objects of the set that no output uses yet (or the first object, when
 * every object is used).
 */
export function fitOutputs(sigma: string[], k: number, set: string[]): string[] {
  const out: string[] = [];
  for (let i = 0; i < k; i++) {
    const y = sigma[i];
    if (y !== undefined && set.includes(y) && !out.includes(y)) { out.push(y); continue; }
    out.push(set.find(x => !out.includes(x) && !sigma.slice(i + 1, k).includes(x)) ?? set.find(x => !out.includes(x)) ?? set[0]);
  }
  return out;
}

/**
 * The note under a list that repeats elements: a heading ("Not a permutation", or "Not a 2-permutation" when k < n)
 * and one line for each repeated element, in the order of the list. Empty when nothing is repeated.
 */
export function repeatNote(k: number, n: number, list: string[]): { heading: string; lines: string[] } | null {
  const repeated = list.filter((y, i) => list.indexOf(y) === i && list.indexOf(y, i + 1) !== -1);
  if (repeated.length === 0) return null;
  return { heading: k === n ? "Not a permutation" : `Not a ${k}-permutation`, lines: repeated.map(y => `${y} is repeated`) };
}

// ⋘──────── The figure ────────⋙

export const kSelection: Widget = env => {
  const p = env.params;
  const mode = p.mode === "subset" ? "subset" : "function";
  const objects = ((p.objects as unknown[] | undefined) ?? ["A", "B", "C", "D", "E"]).map(String);
  let n = Math.max(2, Math.min(objects.length, Number(p.n ?? 4)));
  let k = Math.max(1, Math.min(n, Number(p.k ?? 2)));
  let set = objects.slice(0, n);
  let sigma = fitOutputs(((p.sigma as unknown[] | undefined) ?? []).map(String), k, set);
  const subset = new Set(((p.subset as unknown[] | undefined) ?? objects.slice(0, 2)).map(String).filter(x => set.includes(x)));
  const color = (x: string) => OBJECT_COLORS[objects.indexOf(x) % OBJECT_COLORS.length];
  const tex = (t: string) => texHTML(env, t);
  const N = (t: string) => texColor(N_COLOR, t), K = (t: string) => texColor(K_COLOR, t);

  // ── The settings above the drawing, with the menus: n first, since it sets S and the choices of k ──
  const menu = (label: string, menuColor: string, values: string[], value: string, change: (v: string) => void) => {
    const select = document.createElement("select");
    select.setAttribute("aria-label", label);
    select.style.setProperty("--number-color", menuColor);
    select.replaceChildren(...values.map(v => new Option(v, v, v === value, v === value)));
    select.addEventListener("change", () => { change(select.value); env.redraw(); });
    return select;
  };
  const sizes = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => String(from + i));
  const nMenu = menu("n, the number of elements of S", N_COLOR, sizes(2, objects.length), String(n), v => {
    n = Number(v);
    set = objects.slice(0, n);
    if (mode === "function") {
      k = Math.min(k, n);
      kMenu.replaceChildren(...sizes(1, n).map(m => new Option(m, m, m === String(k), m === String(k))));
      sigma = fitOutputs(sigma, k, set);
      fillOutputMenus();
    } else {
      for (const x of [...subset]) if (!set.includes(x)) subset.delete(x);
    }
  });
  const kMenu = menu("k, the number of elements of the domain", K_COLOR, sizes(1, n), String(k), v => {
    k = Number(v);
    sigma = fitOutputs(sigma, k, set);
    fillOutputMenus();
  });
  // The menus for σ(1), …, σ(k), each tinted in the color of the object it has chosen.
  const outputs = document.createElement("span");
  outputs.className = "dict-figure__settings-items";
  const fillOutputMenus = () => {
    outputs.replaceChildren(...sigma.map((y, i) => {
      const item = document.createElement("span");
      item.innerHTML = mathLabel(`\\sigma(${i + 1}) =`);
      item.append(menu(`σ(${i + 1})`, color(y), set, y, v => { sigma[i] = v; fillOutputMenus(); }));
      return item;
    }));
  };
  const setSpan = document.createElement("span");
  const domainSpan = document.createElement("span");
  const settings = mode === "function"
    ? settingsList([
      ["Set:", [mathLabel("n ="), nMenu, setSpan]],
      ["Domain:", [mathLabel("k ="), kMenu, domainSpan]],
      [`Function ${mathLabel("\\sigma")}:`, [outputs]],
    ])
    : settingsList([
      ["Set:", [mathLabel("n ="), nMenu, setSpan]],
      ["Subset:", [`Click elements of ${mathLabel("S")} to choose ${mathLabel("T \\subseteq S")}.`]],
    ]);
  if (mode === "function") fillOutputMenus();
  frameFigure(env.figure, settings, null);
  // The math labels are typeset once MathJax is ready (see typesetMathLabels in dictionary_figures.ts).

  // ── The sentence below the drawing ──
  const result = document.createElement("p");
  result.className = "dict-figure__sentence dict-figure__result";
  result.setAttribute("aria-live", "polite");
  frameFigure(env.figure, null, result);
  // Each sentence of a result on a line of its own, so that a line break doesn't split one sentence's end from the next one's start.
  const lines = (...sentences: string[]) => sentences.map(t => `<span class="dict-figure__line">${t}</span>`).join(" ");
  const show = (el: HTMLElement, html: string) => { if (el.dataset.html !== html) { el.dataset.html = html; el.innerHTML = html; } };

  // ── Clicking tokens of S (subset) ──
  let tokens: { x: number; y: number; id: string }[] = [];
  let hitRadius = 18;
  const at = (e: PointerEvent): [number, number] => {
    const r = env.canvas.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  if (mode === "subset") {
    env.canvas.addEventListener("pointerdown", e => {
      const hit = nearestWithin(tokens, at(e), hitRadius);
      if (!hit) return;
      if (subset.has(hit.id)) subset.delete(hit.id); else subset.add(hit.id);
      env.redraw();
    });
    env.canvas.addEventListener("pointermove", e => {
      env.canvas.style.cursor = nearestWithin(tokens, at(e), hitRadius) ? "pointer" : "";
    });
  }

  return () => {
    const s = env.scene;
    show(setSpan, tex(`S = ${setTex(set.map(x => texColor(color(x), x)))}`));
    show(domainSpan, tex(`\\setdef{1, \\dots, ${K("k")}} = ${domainTex(k, K)}`));
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const ctx = s.ctx;
    const font = s.font(`${s.px(15)}px system-ui, sans-serif`);
    const ring = setRing(n), bagR = ring + TOKEN_R + 0.3;

    if (mode === "function") {
      const shared = sharedOutputs(sigma.map((_, i) => String(i + 1)), sigma);
      const repeated = new Set(shared.map(g => g.output));
      const injective = shared.length === 0;
      // ── Result ──
      const sig = (i: number) => `\\sigma(${i})`;
      const list = tex(listTex(sigma.map(y => texColor(color(y), y))));
      if (injective) {
        show(result, k === n
          ? lines(`Different inputs give different outputs, so ${tex("\\sigma")} is injective; every element of ${tex("S")} is an output, so ${tex("\\sigma")} is bijective.`, `It is a permutation of ${tex("S")}, listed as ${list}.`)
          : lines(`Different inputs give different outputs, so ${tex("\\sigma")} is injective.`, `It is a <span class="dict-figure__nowrap">${tex(`${K(String(k))}`)}-permutation</span> of ${tex("S")}, listed as ${list}.`));
      } else {
        const g = shared[0];
        show(result, `${tex(`${g.inputs.map(i => sig(Number(i))).join(" = ")} = ${texColor(BAD, g.output)}`)}, so ${tex("\\sigma")} is not injective, and it is not a <span class="dict-figure__nowrap">${tex(K(String(k)))}-permutation</span> of ${tex("S")}: the list ${list} repeats ${tex(texColor(BAD, g.output))}.`);
      }

      // ── Layout (world units): the domain at x = 0, S at x = GAP, the list at x = LIST_X ──
      // Both sets are ovals with their elements in a column (as in the figures of injective functions), so that an
      // arrow never crosses another element of S.
      const STEP = 1.1, sRx = 1, sRy = ((n - 1) * STEP) / 2 + 0.75;
      const GAP = 3.4, LIST_X = GAP + sRx + 1.6;
      // The dots sit right of the oval's center, with their numbers left of them, inside the oval.
      const domainRy = ((k - 1) * STEP) / 2 + 0.6, domainRx = 0.65, DOT_X = 0.2;
      // Room right of the list's left end for the note under it, when there is one.
      const note = repeatNote(k, n, sigma);
      const noteFont = s.font(`${s.px(15)}px system-ui, sans-serif`), noteHeadFont = s.font(`bold ${s.px(15)}px system-ui, sans-serif`);
      ctx.font = noteHeadFont;
      const noteW = note ? Math.max(ctx.measureText(note.heading).width, ...note.lines.map(t => { ctx.font = noteFont; return ctx.measureText(`• ${t}`).width; })) : 0;
      const left = -domainRx - 0.9, right = LIST_X + Math.max(listWidth(k), noteW / s.px(60)) + 0.3;
      // Room above the ovals for their names, and below the list for the note (measured at the largest scale, 60 px
      // per unit).
      const noteH = note ? (s.px(8) + s.px(20) * note.lines.length + s.px(18)) / s.px(60) : 0;
      const halfH = Math.max(Math.max(domainRy, sRy, LIST_H) + 1.4, LIST_H / 2 + noteH + 0.4);
      const u = Math.min((s.width - 2 * s.px(10)) / (right - left), (s.height - 2 * s.px(10)) / (2 * halfH), s.px(60));
      const x0 = (s.width - u * (right - left)) / 2 - u * left, yMid = s.height / 2;
      const X = (wx: number) => x0 + u * wx;

      // The domain {1, …, k}: an oval of dots.
      ctx.beginPath();
      ctx.ellipse(X(0), yMid, u * domainRx, u * domainRy, 0, 0, 2 * Math.PI);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      const dotY = (i: number) => yMid + u * STEP * (i - (k - 1) / 2);
      // S: an oval of tokens in a column. The oval first, then the arrows over it, then the tokens over the arrows' ends.
      const centers = set.map((_, j): [number, number] => [X(GAP), yMid + u * STEP * (j - (n - 1) / 2)]);
      ctx.beginPath();
      ctx.ellipse(X(GAP), yMid, u * sRx, u * sRy, 0, 0, 2 * Math.PI);
      ctx.fillStyle = "#fff";
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      // Arrows from each i to σ(i), under the tokens.
      let firstArrow: [[number, number], [number, number]] | null = null;
      sigma.forEach((y, i) => {
        const [tx, ty] = centers[set.indexOf(y)];
        const fx = X(DOT_X), fy = dotY(i);
        const len = Math.hypot(tx - fx, ty - fy), ux = (tx - fx) / len, uy = (ty - fy) / len;
        const sx = fx + ux * 6, sy = fy + uy * 6, ex = tx - ux * (u * TOKEN_R + 3), ey = ty - uy * (u * TOKEN_R + 3);
        const c = repeated.has(y) ? BAD : INK;
        ctx.strokeStyle = c;
        ctx.lineWidth = repeated.has(y) ? 2.5 : 1.75;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(ex, ey);
        ctx.stroke();
        const h = s.px(10);
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.moveTo(ex, ey);
        ctx.lineTo(ex - ux * h - uy * h * 0.42, ey - uy * h + ux * h * 0.42);
        ctx.lineTo(ex - ux * h + uy * h * 0.42, ey - uy * h - ux * h * 0.42);
        ctx.closePath();
        ctx.fill();
        s.avoidSegment(sx, sy, ex, ey);
        if (i === 0) firstArrow = [[sx, sy], [ex, ey]];
      });
      centers.forEach(([x, y], j) => drawToken(ctx, set[j], color(set[j]), x, y, u));
      // Repeated outputs are ringed in vermillion.
      for (const y of repeated) {
        const [tx, ty] = centers[set.indexOf(y)];
        ctx.beginPath();
        ctx.arc(tx, ty, u * TOKEN_R + 4, 0, 2 * Math.PI);
        ctx.strokeStyle = BAD;
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }
      sigma.forEach((_, i) => {
        ctx.beginPath();
        ctx.arc(X(DOT_X), dotY(i), Math.max(3.5, u * 0.09), 0, 2 * Math.PI);
        ctx.fillStyle = INK;
        ctx.fill();
        ctx.textBaseline = "middle";
        s.haloText(String(i + 1), X(DOT_X) - u * 0.22, dotY(i), INK, font, "right");
        ctx.textBaseline = "alphabetic";
      });
      // The list (σ(1), …, σ(k)), with the position of each box above it.
      const listY = yMid - (u * LIST_H) / 2;
      const marks = sigma.flatMap((y, i) => (repeated.has(y) ? [i] : []));
      drawListBox(ctx, sigma, color, X(LIST_X), listY, u, false, marks);
      ctx.textBaseline = "bottom";
      sigma.forEach((_, i) => s.haloText(String(i + 1), X(LIST_X + LIST_PAD + i + 0.5), listY - 3, tint(INK, 0.7), s.font(`${s.px(12)}px system-ui, sans-serif`)));
      ctx.textBaseline = "alphabetic";
      // The note under the list: not a permutation, and the elements it repeats.
      if (note) {
        const lineH = s.px(20);
        let y = listY + u * LIST_H + s.px(8);
        ctx.textBaseline = "top";
        s.haloText(note.heading, X(LIST_X), y, BAD, noteHeadFont, "left");
        for (const line of note.lines) {
          y += lineH;
          s.haloText(`• ${line}`, X(LIST_X) + s.px(4), y, INK, noteFont, "left");
        }
        ctx.textBaseline = "alphabetic";
      }
      // Names: the domain, S, σ, and the list.
      const above = (wx: number, top: number): [number, number, number, number][] => [[X(wx), top, 0, -1]];
      s.labelAway({ text: "{1, …, k}", tex: domainTex(k, K) }, above(0, yMid - u * domainRy), INK, font, 6);
      s.labelAway({ text: "S", tex: "S" }, above(GAP, yMid - u * sRy), INK, font, 6);
      // σ beside its first arrow, on the side away from the other labels.
      const arrow = firstArrow as [[number, number], [number, number]] | null;
      if (arrow) {
        const [[ax, ay], [bx, by]] = arrow;
        const len = Math.hypot(bx - ax, by - ay), nx = (by - ay) / len, ny = -(bx - ax) / len;
        const side = ny <= 0 ? 1 : -1;
        const mx = (ax + bx) / 2, my = (ay + by) / 2;
        s.labelAway({ text: "σ", tex: "\\sigma" }, [[mx, my, side * nx, side * ny], [mx, my, -side * nx, -side * ny]], INK, font, 4);
      }
      s.labelAway({ text: "list", tex: (k < 5 ? `(${sigma.map((_, i) => sig(i + 1)).join(", ")})` : `(${sig(1)}, \\dots, ${sig(k)})`) }, above(LIST_X + listWidth(k) / 2, listY - s.px(16)), INK, font, 4);
    } else {
      const t = set.filter(x => subset.has(x));
      const tk = t.length;
      // ── Result ──
      show(result, tk === 0
        ? `${tex("T = \\varnothing")} has ${tex(K("0"))} elements, so ${tex("T")} is the <span class="dict-figure__nowrap">${tex(K("0"))}-combination</span> of ${tex("S")}.`
        : `${tex(`T = ${setTex(t.map(x => texColor(color(x), x)))}`)} is a subset of ${tex("S")} with ${tex(`k = ${K(String(tk))}`)} element${tk === 1 ? "" : "s"}, so ${tex("T")} is a <span class="dict-figure__nowrap">${tex(K(String(tk)))}-combination</span> of ${tex("S")}.`);

      // ── Layout: S on the left, T on the right, the same size ──
      const GAP = 2 * bagR + 1.6;
      const halfW = bagR + 0.3, halfH = bagR + 0.9;
      const u = Math.min((s.width - 2 * s.px(10)) / (GAP + 2 * halfW), (s.height - 2 * s.px(10)) / (2 * halfH), s.px(60));
      const x0 = (s.width - u * GAP) / 2, yMid = s.height / 2 + u * 0.2;
      hitRadius = u * TOKEN_R + 4;
      drawBag(ctx, set, color, x0, yMid, u, false, u * bagR, u * ring);
      tokens = bagTokenCenters(n, x0, yMid, u * ring).map(([x, y], j) => ({ x, y, id: set[j] }));
      // The chosen tokens of S are ringed in the color of k (they are the k chosen).
      for (const tok of tokens) {
        if (!subset.has(tok.id)) continue;
        ctx.beginPath();
        ctx.arc(tok.x, tok.y, u * TOKEN_R + 4, 0, 2 * Math.PI);
        ctx.strokeStyle = K_COLOR;
        ctx.lineWidth = 2.5;
        ctx.setLineDash([4, 3]);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      drawBag(ctx, t, color, x0 + u * GAP, yMid, u, false, u * bagR, u * setRing(Math.max(tk, 2)) * (tk === 1 ? 0 : 1));
      const above = (wx: number): [number, number, number, number][] => [[wx, yMid - u * bagR, 0, -1]];
      s.labelAway({ text: "S", tex: "S" }, above(x0), INK, font, 6);
      s.labelAway({ text: "T", tex: "T \\subseteq S" }, above(x0 + u * GAP), INK, font, 6);
    }
    s.finish();
  };
};
