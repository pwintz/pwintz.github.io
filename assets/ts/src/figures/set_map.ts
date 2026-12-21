// ╭───────────────────────────────────────────────────────────────╮
// │        A function between two small sets, drawn as arrows      │
// ╰───────────────────────────────────────────────────────────────╯
// The domain and the codomain as ovals of dots, with an arrow from each input to its output. The
// figure can highlight the domain, the codomain, the range, the image of a set A, or the preimage of
// a set B, and can check whether the function is injective or surjective, marking what breaks the
// property in vermillion. Given entirely by the params:
//
//   domain:      the inputs, as TeX, such as ["1", "2", "3"].
//   codomain:    the codomain at the start, such as ["4", "5", "6", "7"].
//   map:         the output of each input, in the order of `domain`, such as ["4", "5", "5"].
//   name:        the function's name (TeX, default "f"); `domain_name` and `codomain_name` name the sets
//                (default "X" and "Y").
//   edit:        menus in the panel beside the figure that set each output f(x) (default false).
//   edit_sets:   boxes in the panel to type the domain and the codomain in, such as "1, 2, 3" (default false).
//   codomains:   a list of codomains to choose from in a menu, such as [["4", "5"], ["4", "5", "6", "7"]].
//                When a smaller codomain leaves out an output, that output moves to the nearest element of
//                the new codomain, and the readout says so.
//   check:       properties to check, from "injective", "surjective", "bijective", and "identity": a key says
//                whether the function has each, and the figure marks the inputs that share an output
//                (injective) and the elements of the codomain that no input maps to (surjective). "identity"
//                checks that the codomain is the domain and that each input maps to itself, as for an
//                inclusion map whose codomain is chosen from `codomains`.
//   show:        a set to highlight: "domain", "codomain", "range", "image" (of A), "preimage" (of B), or
//                "choose" for a menu of all five (or of those in `show_options`, such as [codomain, range], the
//                first shown first). With "image" or "preimage", clicking a dot adds it to the
//                set or removes it: the dots to click are in dashed rings (solid under the pointer), and a hint
//                in the panel says what a click does.
//   sets:        for an identity function, a list of sets X to choose from in a menu, such as
//                [["1", "2"], ["1", "2", "3"]]. Choosing one makes it both the domain and the codomain, with
//                each input mapped to itself.
//   a, b:        the elements of A (for the image) and of B (for the preimage) at the start.

import { OKABE_ITO } from "../common/scene3d";
import { Pt } from "./geometry";
import { HoverTips, pointGap, Widget, addChoices, addSelect, nearestWithin, showCalc, showKey, texColor, texHTML, showReadout } from "./widget";

// ⋘──────── The sets ────────⋙

/** The elements of the codomain that some input maps to, in the codomain's order. */
export function rangeOf(map: string[], codomain: string[]): string[] {
  return codomain.filter(y => map.includes(y));
}

/** The image f(A): the outputs of the inputs in A, in the codomain's order. */
export function imageOf(domain: string[], map: string[], codomain: string[], a: string[]): string[] {
  return codomain.filter(y => domain.some((x, i) => a.includes(x) && map[i] === y));
}

/** The preimage f⁻¹(B): the inputs whose outputs are in B, in the domain's order. */
export function preimageOf(domain: string[], map: string[], b: string[]): string[] {
  return domain.filter((_, i) => b.includes(map[i]));
}

/** The elements of the codomain that no input maps to (empty exactly when the function is surjective). */
export function missedOutputs(map: string[], codomain: string[]): string[] {
  return codomain.filter(y => !map.includes(y));
}

/** The outputs shared by two or more inputs, each with those inputs (empty exactly when the function is injective). */
export function sharedOutputs(domain: string[], map: string[]): { output: string; inputs: string[] }[] {
  const out: { output: string; inputs: string[] }[] = [];
  for (const y of [...new Set(map)]) {
    const inputs = domain.filter((_, i) => map[i] === y);
    if (inputs.length > 1) out.push({ output: y, inputs });
  }
  return out;
}

/**
 * The outputs moved into a new codomain: each output outside it goes to the element of the codomain nearest to it in
 * `order` (a list of every element, in order; ties go to the earlier one). Returns the new outputs and the inputs whose
 * outputs moved.
 */
export function fitToCodomain(domain: string[], map: string[], codomain: string[], order: string[]): { map: string[]; moved: string[] } {
  const moved: string[] = [];
  const next = map.map((y, i) => {
    if (codomain.includes(y)) return y;
    moved.push(domain[i]);
    const at = order.indexOf(y);
    return codomain.reduce((best, c) => (Math.abs(order.indexOf(c) - at) < Math.abs(order.indexOf(best) - at) ? c : best));
  });
  return { map: next, moved };
}

/**
 * What keeps a function from being the identity function on its domain: the elements of the codomain that are not in
 * the domain, and the inputs that don't map to themselves. (Both empty exactly when the function is an identity function.)
 */
export function notIdentity(domain: string[], map: string[], codomain: string[]): { extra: string[]; moved: string[] } {
  return {
    extra: codomain.filter(y => !domain.includes(y)),
    moved: domain.filter((x, i) => map[i] !== x || !codomain.includes(x)),
  };
}

/** The runs of consecutive positions (as [first, last]) at which `inSet` holds, for drawing a set as pills. */
export function runs(n: number, inSet: (i: number) => boolean): [number, number][] {
  const out: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    if (!inSet(i)) continue;
    if (out.length && out[out.length - 1][1] === i - 1) out[out.length - 1][1] = i;
    else out.push([i, i]);
  }
  return out;
}

/** "1", "1 and 2", or "1, 2, and 3", for a list of elements in the key. */
export function listWords(items: string[], last = "and"): string {
  if (items.length <= 1) return items.join("");
  if (items.length === 2) return `${items[0]} ${last} ${items[1]}`;
  return `${items.slice(0, -1).join(", ")}, ${last} ${items[items.length - 1]}`;
}

/** The most elements a typed set can have, so that its dots fit in the figure. */
export const MAX_SET_SIZE = 7;

/**
 * The elements of a set typed as "1, 2, 3" (each 1 to 3 letters or digits, separated by commas or spaces), or what is
 * wrong with the text.
 */
export function parseSetText(text: string): string[] | string {
  const items = text.split(/[,\s]+/).filter(t => t !== "");
  if (items.length === 0) return "Type at least one element, such as 1, 2, 3.";
  const bad = items.find(t => !/^[A-Za-z0-9]{1,3}$/.test(t));
  if (bad !== undefined) return "Each element is 1 to 3 letters or digits, separated by commas.";
  if (new Set(items).size < items.length) return "A set lists each element once.";
  if (items.length > MAX_SET_SIZE) return `The figure shows sets of at most ${MAX_SET_SIZE} elements.`;
  return items;
}

/** The outputs for a new domain: each input that was in the old domain keeps its output; each new one maps to an element of the codomain, in turn. */
export function mapForDomain(old: Map<string, string>, domain: string[], codomain: string[]): string[] {
  return domain.map((x, i) => {
    const y = old.get(x);
    return y !== undefined && codomain.includes(y) ? y : codomain[i % codomain.length];
  });
}

/** The outputs in a new codomain: each output that isn't in it moves to the element in the same place (or the last). */
export function fitByPosition(map: string[], oldCodomain: string[], codomain: string[]): string[] {
  return map.map(y => (codomain.includes(y) ? y : codomain[Math.min(Math.max(0, oldCodomain.indexOf(y)), codomain.length - 1)]));
}

/** TeX for a finite set, such as \setdef{1, 2}, or \varnothing. */
export const setTex = (items: string[]) => (items.length ? `\\setdef{${items.join(", ")}}` : "\\varnothing");

// ⋘──────── The drawing ────────⋙

type Show = "none" | "domain" | "codomain" | "range" | "image" | "preimage";
const SHOW_MENU: [Show, string][] = [
  ["domain", "Domain"], ["codomain", "Codomain"], ["range", "Range"], ["image", "Image <i>f</i>(<i>A</i>)"], ["preimage", "Preimage <i>f</i><sup>−1</sup>(<i>B</i>)"],
];

const INK = "#2f3542";
const BAD = OKABE_ITO.vermillion;
const GOOD = OKABE_ITO.bluishGreen;
// For an image or a preimage, the chosen set (A or B) is blue, and the set it gives (f(A) or f⁻¹(B)) has the color of
// its button, so that the button, the set, and its equation match.
const CHOSEN = OKABE_ITO.blue;
/** The color of each highlighted set (for its button). */
const SHOW_COLOR: Record<Show, string> = {
  none: INK, domain: OKABE_ITO.blue, codomain: OKABE_ITO.blue, range: OKABE_ITO.bluishGreen, image: OKABE_ITO.reddishPurple, preimage: OKABE_ITO.orange,
};
/** A color with an alpha, from #rrggbb. */
const tint = (color: string, alpha: number) => {
  const n = parseInt(color.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
};

// World units: the dots of a set are 1 apart, and the ovals are GAP apart.
const GAP = 3;
const RX = 0.8;
const PAD_Y = 0.62;

export const setMap: Widget = env => {
  const p = env.params;
  // For an identity function, sets X to choose from: each choice is both the domain and the codomain.
  const sets = ((p.sets as unknown[][] | undefined) ?? []).map(c => c.map(String));
  let domain = ((p.domain as unknown[] | undefined) ?? sets[sets.length - 1] ?? ["1", "2", "3"]).map(String);
  const choices = ((p.codomains as unknown[][] | undefined) ?? []).map(c => c.map(String));
  let codomain = ((p.codomain as unknown[] | undefined) ?? choices[choices.length - 1] ?? ["4", "5", "6"]).map(String);
  if (!choices.some(c => c.join() === codomain.join()) && choices.length) choices.push(codomain);
  // Every element that a codomain can have, in order, for moving outputs into a smaller codomain.
  const order = [...new Set([...choices.flat(), ...codomain])];
  let map = ((p.map as unknown[] | undefined) ?? domain.map((_, i) => codomain[i % codomain.length])).map(String);
  map = fitToCodomain(domain, map, codomain, order).map;
  const name = String(p.name ?? "f"), domainName = String(p.domain_name ?? "X"), codomainName = String(p.codomain_name ?? "Y");
  const checks = ((p.check as unknown[] | undefined) ?? []).map(String);
  // The sets in the menu of `show: choose`, and the one shown first.
  const asked = Array.isArray(p.show_options) ? p.show_options.map(String) : null;
  const showOptions = SHOW_MENU.filter(([v]) => !asked || asked.includes(v));
  const firstShown: Show = asked ? (showOptions.find(([v]) => v === asked[0]) ?? showOptions[0])?.[0] ?? "range" : "range";
  let show: Show = (p.show === "choose" ? firstShown : (p.show as Show | undefined)) ?? "none";
  const chosenA = new Set(((p.a as unknown[] | undefined) ?? []).map(String));
  const chosenB = new Set(((p.b as unknown[] | undefined) ?? []).map(String));
  let note = "";

  // ── Controls ──
  // A panel along the right side of the canvas holds the controls, the calculations, and the key, where the reader
  // sees them beside the drawing; on a narrow screen, it goes below the canvas instead.
  const panel = document.createElement("div");
  panel.className = "dict-figure__panel";
  env.canvas.parentElement!.append(panel);
  // The choice of a set to show.
  if (p.show === "choose") {
    panel.append(addChoices(env, "Show", showOptions.map(([v, text]): [Show, string, string] => [v, text, SHOW_COLOR[v]]), show, v => { show = v; }, "top-right"));
  }
  // Menus for the codomain and the outputs.
  const options = document.createElement("div");
  options.className = "dict-figure__box dict-figure__options";
  const noteLine = document.createElement("p");
  noteLine.className = "dict-figure__note";
  noteLine.setAttribute("aria-live", "polite");
  // Each menu's label is words (HTML) and then math (TeX, typeset by MathJax once it is ready; see typesetLabels).
  const mathLabels: { el: HTMLElement; tex: string }[] = [];
  const menu = (words: string, tex: string, opts: [string, string][], value: string, change: (v: string) => void) => {
    const select = addSelect(env, `<span>${words}${words ? " " : ""}<span class="dict-figure__math-label"></span></span>`, opts, value, change);
    mathLabels.push({ el: select.parentElement!.querySelector<HTMLElement>(".dict-figure__math-label")!, tex });
    options.append(select.parentElement!);
    return select;
  };
  const typesetLabels = () => {
    for (const l of mathLabels) {
      if (l.el.dataset.done) continue;
      l.el.innerHTML = texHTML(env, l.tex);
      if (!/visibility:hidden/.test(l.el.innerHTML)) l.el.dataset.done = "1";
    }
  };
  // A heading over a group of menus, so that the menus' labels start with their math and their equals signs line up.
  const heading = (words: string, tex = "") => {
    const h = document.createElement("p");
    h.className = "dict-figure__options-heading";
    h.innerHTML = `${words}${tex ? ' <span class="dict-figure__math-label"></span>' : ""}`;
    if (tex) mathLabels.push({ el: h.querySelector<HTMLElement>(".dict-figure__math-label")!, tex });
    options.append(h);
  };
  const outputMenus: HTMLSelectElement[] = [];
  const fillOutputMenus = () => outputMenus.forEach((m, i) => {
    m.replaceChildren(...codomain.map(y => new Option(y, y, y === map[i], y === map[i])));
  });
  if (sets.length > 1) {
    heading("Set");
    const setMenu = menu("", `${domainName} =`, sets.map((c, i): [string, string] => [String(i), `{${c.join(", ")}}`]),
      String(Math.max(0, sets.findIndex(c => c.join() === domain.join()))), v => {
        domain = sets[Number(v)];
        codomain = domain;
        map = [...domain];
        note = "";
        fillOutputMenus();
        for (const x of [...chosenA]) if (!domain.includes(x)) chosenA.delete(x);
        for (const y of [...chosenB]) if (!codomain.includes(y)) chosenB.delete(y);
      });
    setMenu.setAttribute("aria-label", `The set ${domainName}`);
  }
  if (choices.length > 1) {
    const text = (c: string[]) => `{${c.join(", ")}}`;
    heading("Codomain");
    const codomainMenu = menu("", `${codomainName} =`, choices.map((c, i): [string, string] => [String(i), text(c)]),
      String(choices.findIndex(c => c.join() === codomain.join())), v => {
        codomain = choices[Number(v)];
        const fit = fitToCodomain(domain, map, codomain, order);
        note = fit.moved.map(x => {
          const i = domain.indexOf(x);
          return `${tex(`${name}(${x})`)} was ${tex(map[i])}, which is not in the new codomain, so it is now ${tex(fit.map[i])}.`;
        }).join(" ");
        map = fit.map;
        fillOutputMenus();
        for (const y of [...chosenB]) if (!codomain.includes(y)) chosenB.delete(y);
      });
    codomainMenu.setAttribute("aria-label", `Codomain ${codomainName}`);
  }
  // Boxes to type the domain and the codomain in, such as "1, 2, 3".
  if (p.edit_sets === true) {
    heading("Sets");
    const setBox = (setName: string, get: () => string[], set: (items: string[]) => void) => {
      const label = document.createElement("label");
      label.className = "dict-figure__select";
      label.innerHTML = '<span><span class="dict-figure__math-label"></span></span>';
      mathLabels.push({ el: label.querySelector<HTMLElement>(".dict-figure__math-label")!, tex: `${setName} =` });
      const input = document.createElement("input");
      Object.assign(input, { type: "text", autocomplete: "off", spellcheck: false, value: get().join(", ") });
      input.className = "dict-figure__field dict-figure__set-field";
      input.setAttribute("aria-label", `The elements of ${setName}, separated by commas`);
      input.addEventListener("input", () => {
        const parsed = parseSetText(input.value);
        input.setAttribute("aria-invalid", String(typeof parsed === "string"));
        if (typeof parsed === "string") { note = parsed; env.redraw(); return; }
        note = "";
        set(parsed);
        panelFixed = false;
        env.redraw();
      });
      label.append(input);
      options.append(label);
    };
    setBox(domainName, () => domain, items => {
      domain = items;
      map = mapForDomain(oldDomainMap(), domain, codomain);
      for (const x of [...chosenA]) if (!domain.includes(x)) chosenA.delete(x);
      buildOutputMenus();
    });
    setBox(codomainName, () => codomain, items => {
      const old = codomain;
      codomain = items;
      const fit = fitByPosition(map, old, codomain);
      note = domain.filter((_, i) => fit[i] !== map[i])
        .map(x => {
          const i = domain.indexOf(x);
          return `${tex(`${name}(${x})`)} was ${tex(map[i])}, which is not in the new codomain, so it is now ${tex(fit[i])}.`;
        }).join(" ");
      map = fit;
      for (const y of [...chosenB]) if (!codomain.includes(y)) chosenB.delete(y);
      buildOutputMenus();
    });
  }
  /** The output of each input, by name, before a change to the domain. */
  const oldDomainMap = () => new Map(outputDomain.map((x, i) => [x, map[i]]));
  // The domain that the output menus were made for.
  let outputDomain = domain;
  let outputLabels: HTMLElement[] = [];
  /** The menus that set each output f(x), one per input, remade when the domain or the codomain changes. */
  function buildOutputMenus() {
    if (p.edit !== true) return;
    for (const l of outputLabels) {
      const i = mathLabels.findIndex(m => l.contains(m.el));
      if (i >= 0) mathLabels.splice(i, 1);
      l.remove();
    }
    outputMenus.length = 0;
    outputDomain = domain;
    outputLabels = domain.map((x, i) => {
      const m = menu("", `${name}(${x}) =`, codomain.map((y): [string, string] => [y, y]), map[i], v => { map[i] = v; note = ""; });
      m.setAttribute("aria-label", `${name}(${x})`);
      outputMenus.push(m);
      return m.parentElement!;
    });
    // The note stays last, below the menus.
    if (noteLine.parentElement === options) options.append(noteLine);
  }
  if (p.edit === true) heading("Definition of", name);
  buildOutputMenus();
  if (options.childElementCount) {
    options.append(noteLine);
    panel.append(options);
  }
  // How to choose A or B, above the calculations, with the ring that marks the dots to click.
  const hint = document.createElement("p");
  hint.className = "dict-figure__note dict-figure__hint";
  panel.append(hint, env.calc, env.key);

  // ── Clicking dots to choose A or B ──
  let dots: { x: number; y: number; side: "domain" | "codomain"; id: string }[] = [];
  const clickable = () => dots.filter(d => (show === "image" && d.side === "domain") || (show === "preimage" && d.side === "codomain"));
  const at = (e: PointerEvent): [number, number] => {
    const r = env.canvas.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  env.canvas.addEventListener("pointerdown", e => {
    const hit = nearestWithin(clickable(), at(e), 18);
    if (!hit) return;
    const set = hit.side === "domain" ? chosenA : chosenB;
    if (set.has(hit.id)) set.delete(hit.id); else set.add(hit.id);
    env.redraw();
  });
  // The dot under the pointer, drawn with a solid ring, so that the reader sees which dot a click toggles.
  let hoveredDot: string | null = null;
  const hover = (id: string | null) => { if (id !== hoveredDot) { hoveredDot = id; env.redraw(); } };
  env.canvas.addEventListener("pointermove", e => {
    const hit = nearestWithin(clickable(), at(e), 18);
    env.canvas.style.cursor = hit ? "pointer" : "";
    hover(hit ? `${hit.side}:${hit.id}` : null);
  });
  env.canvas.addEventListener("pointerleave", () => hover(null));
  const tips = new HoverTips(env, 12);

  // ── The key's checks ──
  const tex = (t: string) => texHTML(env, t);
  // The elements named in a failed check are in vermillion, like the dots and arrows that show the failure.
  const bad = (t: string) => tex(texColor(BAD, t));
  const words = (items: string[], last?: string) => listWords(items.map(bad), last);
  const keyEntries = (shared: { output: string; inputs: string[] }[], missed: string[]) => {
    const key: { symbol: string; color: string; label: string }[] = [];
    const injective = shared.length === 0, surjective = missed.length === 0;
    if (checks.includes("injective")) {
      key.push(injective
        ? { symbol: "✓", color: GOOD, label: "Injective: different inputs give different outputs." }
        : { symbol: "✗", color: BAD, label: `Not injective: ${shared.map(g => `${words(g.inputs)} ${g.inputs.length > 2 ? "all" : "both"} map to ${bad(g.output)}`).join("; ")}.` });
    }
    if (checks.includes("surjective")) {
      key.push(surjective
        ? { symbol: "✓", color: GOOD, label: "Surjective: every element of the codomain is an output." }
        : { symbol: "✗", color: BAD, label: `Not surjective: no input maps to ${words(missed, "or")}.` });
    }
    if (checks.includes("identity")) {
      const { extra, moved } = notIdentity(domain, map, codomain);
      key.push(!extra.length && !moved.length
        ? { symbol: "✓", color: GOOD, label: "Identity function: the codomain is the domain, and each input maps to itself." }
        : { symbol: "✗", color: BAD, label: `Not an identity function: ${[
          extra.length ? `the codomain has ${words(extra)}, which ${extra.length > 1 ? "are" : "is"} not in the domain` : "",
          moved.length ? `${moved.map(x => tex(`${name}(${x}) \\neq ${x}`)).join(", ")}` : "",
        ].filter(Boolean).join(", and ")}.` });
    }
    if (checks.includes("bijective")) {
      key.push(injective && surjective
        ? { symbol: "✓", color: GOOD, label: "Bijective: injective and surjective." }
        : { symbol: "✗", color: BAD, label: `Not bijective: not ${[injective ? "" : "injective", surjective ? "" : "surjective"].filter(Boolean).join(" or ")}.` });
    }
    return key;
  };

  // ── The panel's width ──
  // The panel keeps one width, wide enough for its widest calculation, so that neither it nor the drawing, which keeps
  // clear of it, shifts when the reader changes the function or the set shown.
  let panelFixed = false;
  const fixPanel = () => {
    if (panelFixed) return;
    const f = name;
    const inputs = [domain, ...sets].reduce((w, c) => (c.length > w.length ? c : w));
    const outputs = [order, ...sets].reduce((w, c) => (c.length > w.length ? c : w));
    const lines = [
      `${domainName} = ${setTex(inputs)}`, `${codomainName} = ${setTex(outputs)}`, `\\range{${f}} = ${setTex(outputs)}`,
      `A = ${setTex(inputs)}`, `${f}(A) = ${setTex(outputs)}`, `B = ${setTex(outputs)}`, `${f}^{-1}(B) = ${setTex(inputs)}`,
    ];
    const html = lines.map(l => `<div>${tex(l)}</div>`).join("");
    // Until MathJax is ready, the math is a hidden placeholder of the wrong width; the figure is redrawn once it is.
    if (/visibility:hidden/.test(html)) return;
    const probe = env.calc.cloneNode(false) as HTMLElement;
    probe.hidden = false;
    Object.assign(probe.style, { visibility: "hidden", position: "absolute", whiteSpace: "nowrap" });
    probe.innerHTML = html;
    panel.append(probe);
    let widest = probe.offsetWidth;
    probe.remove();
    // And the menus, on one line each, once their math is typeset.
    if (options.isConnected) {
      if (mathLabels.some(l => !l.el.dataset.done)) return;
      const copy = options.cloneNode(true) as HTMLElement;
      Object.assign(copy.style, { visibility: "hidden", position: "absolute", width: "max-content" });
      panel.append(copy);
      widest = Math.max(widest, copy.offsetWidth);
      copy.remove();
    }
    panel.style.setProperty("--panel-min", `${widest + 2}px`);
    panelFixed = true;
  };

  return () => {
    const s = env.scene;
    const a = domain.filter(x => chosenA.has(x)), b = codomain.filter(y => chosenB.has(y));
    const range = rangeOf(map, codomain);
    const missed = checks.some(c => c !== "injective") ? missedOutputs(map, codomain) : [];
    const shared = checks.some(c => c !== "surjective") ? sharedOutputs(domain, map) : [];

    // ── The panel, first, so the drawing can keep clear of it ──
    typesetLabels();
    fixPanel();
    const calc: string[] = [];
    const f = name;
    // Each highlighted set's equation is in the set's color, to tie it to its highlight.
    const showRange = show === "range" || checks.includes("surjective") || checks.includes("bijective");
    if (show === "domain") calc.push(texColor(SHOW_COLOR.domain, `${domainName} = ${setTex(domain)}`));
    if (show === "codomain") calc.push(texColor(SHOW_COLOR.codomain, `${codomainName} = ${setTex(codomain)}`));
    // The codomain above the range, so that the reader compares the range with the codomain under it.
    if (checks.includes("surjective") || checks.includes("bijective")) calc.push(`${codomainName} = ${setTex(codomain)}`);
    if (showRange) calc.push(texColor(SHOW_COLOR.range, `\\range{${f}} = ${setTex(range)}`));
    if (show === "image") calc.push(texColor(CHOSEN, `A = ${setTex(a)}`), texColor(SHOW_COLOR.image, `${f}(A) = ${setTex(imageOf(domain, map, codomain, a))}`));
    if (show === "preimage") calc.push(texColor(CHOSEN, `B = ${setTex(b)}`), texColor(SHOW_COLOR.preimage, `${f}^{-1}(B) = ${setTex(preimageOf(domain, map, b))}`));
    showCalc(env, calc, "top-right");
    const key = keyEntries(shared, missed);
    showKey(env, key, "bottom-right");
    noteLine.innerHTML = note;
    noteLine.hidden = !note;
    const ring = '<span class="dict-figure__click-ring" aria-hidden="true"></span>';
    const hintHtml = show === "image"
      ? `${ring} Click an input to add it to ${tex(texColor(CHOSEN, "A"))} or remove it.`
      : show === "preimage"
      ? `${ring} Click an output to add it to ${tex(texColor(CHOSEN, "B"))} or remove it.`
      : "";
    if (hint.dataset.html !== hintHtml) { hint.dataset.html = hintHtml; hint.innerHTML = hintHtml; }
    hint.hidden = !hintHtml;
    showReadout(env, "");

    // ── Layout ──
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const ctx = s.ctx;
    // The ovals keep the size of the largest codomain, so the drawing doesn't jump when the codomain changes.
    const rows = Math.max(domain.length, ...choices.map(c => c.length), ...sets.map(c => c.length), codomain.length);
    const halfH = (rows - 1) / 2 + PAD_Y;
    // The panel takes a column on the right, unless the canvas is too narrow for both, and then it goes below.
    const empty = [...panel.children].every(c => (c as HTMLElement).hidden);
    panel.hidden = empty;
    panel.classList.toggle("is-below", s.width < 520);
    const right = empty || s.width < 520 ? 0 : panel.offsetWidth + 16;
    const marginX = s.px(34), top = s.px(34), bottom = s.px(34);
    const k = Math.min((s.width - right - 2 * marginX) / (GAP + 2 * RX), (s.height - top - bottom) / (2 * halfH));
    const x0 = (s.width - right - k * GAP) / 2;
    const yMid = top + (s.height - top - bottom) / 2;
    const pt = (wx: number, wy: number): Pt => [x0 + k * wx, yMid + k * wy];
    const ys = (n: number, i: number) => i - (n - 1) / 2;
    const font = s.font(`${s.px(15)}px system-ui, sans-serif`);
    const r = Math.max(3.5, Math.min(5.5, k * 0.09));

    // ── Ovals ──
    const oval = (wx: number, n: number, fill: string | null, label: string, setName: string) => {
      const ry = (n - 1) / 2 + PAD_Y;
      const [cx, cy] = pt(wx, 0);
      ctx.beginPath();
      ctx.ellipse(cx, cy, k * RX, k * ry, 0, 0, 2 * Math.PI);
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      ctx.stroke();
      // The names of both sets sit on one line, below the larger oval.
      ctx.textBaseline = "top";
      s.haloText(label, cx, cy + k * ((Math.max(domain.length, codomain.length) - 1) / 2 + PAD_Y) + s.px(6), INK, font);
      ctx.textBaseline = "alphabetic";
      s.labelAway({ text: setName, tex: setName }, [[cx, cy - k * ry, 0, -1]], INK, font, 4);
    };
    const showFill = (side: Show) => (show === side ? tint(SHOW_COLOR[side], 0.14) : null);
    oval(0, domain.length, showFill("domain"), "Domain", domainName);
    oval(GAP, codomain.length, showFill("codomain"), "Codomain", codomainName);

    // ── Highlighted sets, as pills around runs of dots ──
    const pills = (wx: number, n: number, inSet: (i: number) => boolean, color: string) => {
      for (const [i0, i1] of runs(n, inSet)) {
        const [ax, ay] = pt(wx, ys(n, i0)), [, by] = pt(wx, ys(n, i1));
        const w = k * RX * 0.78, h = k * 0.36;
        ctx.beginPath();
        ctx.roundRect(ax - w, ay - h, 2 * w, by - ay + 2 * h, h);
        ctx.fillStyle = tint(color, 0.16);
        ctx.fill();
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.5;
        ctx.setLineDash([5, 3]);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    };
    const pre = preimageOf(domain, map, b), img = imageOf(domain, map, codomain, a);
    if (showRange) pills(GAP, codomain.length, i => range.includes(codomain[i]), SHOW_COLOR.range);
    if (show === "image") {
      pills(0, domain.length, i => a.includes(domain[i]), CHOSEN);
      pills(GAP, codomain.length, i => img.includes(codomain[i]), SHOW_COLOR.image);
    }
    if (show === "preimage") {
      pills(GAP, codomain.length, i => b.includes(codomain[i]), CHOSEN);
      pills(0, domain.length, i => pre.includes(domain[i]), SHOW_COLOR.preimage);
    }

    // ── Arrows ──
    const sharedOut = new Set(shared.map(g => g.output));
    const domainPt = (i: number) => pt(0, ys(domain.length, i));
    const codomainPt = (y: string) => pt(GAP, ys(codomain.length, codomain.indexOf(y)));
    let firstArrow: [Pt, Pt] | null = null;
    domain.forEach((x, i) => {
      const from = domainPt(i), to = codomainPt(map[i]);
      const lit = (show === "image" && a.includes(x)) || (show === "preimage" && b.includes(map[i]));
      const c = sharedOut.has(map[i]) ? BAD : lit ? SHOW_COLOR[show] : INK;
      const len = Math.hypot(to[0] - from[0], to[1] - from[1]);
      const ux = (to[0] - from[0]) / len, uy = (to[1] - from[1]) / len;
      const sx = from[0] + ux * (r + 4), sy = from[1] + uy * (r + 4), ex = to[0] - ux * (r + 4), ey = to[1] - uy * (r + 4);
      ctx.strokeStyle = c;
      ctx.lineWidth = lit || sharedOut.has(map[i]) ? 2.5 : 1.75;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(ex, ey);
      ctx.stroke();
      const h = s.px(11);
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

    // ── Dots and their names ──
    dots = [];
    tips.clear();
    domain.forEach((x, i) => {
      const [cx, cy] = domainPt(i);
      dot(cx, cy, sharedOut.has(map[i]) ? BAD : INK, false);
      s.labelAway({ text: x, tex: x }, [[cx, cy, -1, 0]], INK, font, pointGap(s, show === "image" ? r + 4.5 : r));
      dots.push({ x: cx, y: cy, side: "domain", id: x });
      tips.add(cx, cy, tex(`${name}(${x}) = ${map[i]}`));
    });
    codomain.forEach(y => {
      const [cx, cy] = codomainPt(y);
      const hollow = missed.includes(y);
      dot(cx, cy, hollow || sharedOut.has(y) ? BAD : INK, hollow);
      s.labelAway({ text: y, tex: y }, [[cx, cy, 1, 0]], hollow ? BAD : INK, font, pointGap(s, show === "preimage" ? r + 4.5 : r));
      dots.push({ x: cx, y: cy, side: "codomain", id: y });
      const ins = domain.filter((_, i) => map[i] === y);
      tips.add(cx, cy, ins.length ? ins.map(x => tex(`${name}(${x}) = ${y}`)).join(", ") : `No input maps to ${tex(y)}.`);
    });
    // The dots that a click adds or removes, each in a dashed ring (solid under the pointer), as the hint shows.
    for (const d of clickable()) {
      const on = hoveredDot === `${d.side}:${d.id}`;
      ctx.beginPath();
      ctx.arc(d.x, d.y, r + 4.5, 0, 2 * Math.PI);
      if (on) { ctx.fillStyle = tint(CHOSEN, 0.18); ctx.fill(); }
      ctx.strokeStyle = on ? CHOSEN : tint(CHOSEN, 0.75);
      ctx.lineWidth = on ? 2.25 : 1.5;
      ctx.setLineDash(on ? [] : [3, 2.5]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    function dot(cx: number, cy: number, c: string, hollow: boolean) {
      ctx.beginPath();
      ctx.arc(cx, cy, hollow ? r + 1 : r, 0, 2 * Math.PI);
      if (hollow) {
        ctx.fillStyle = "#fff";
        ctx.fill();
        ctx.strokeStyle = c;
        ctx.lineWidth = 2;
        ctx.stroke();
      } else {
        ctx.fillStyle = c;
        ctx.fill();
      }
    }

    // The function's name, above its first arrow.
    if (firstArrow) {
      const [[ax, ay], [bx, by]] = firstArrow as [Pt, Pt];
      s.labelAway({ text: name, tex: name }, [[(ax + bx) / 2, (ay + by) / 2, 0, -1]], INK, font, 4);
    }
    s.finish();
    tips.update();
  };
};

