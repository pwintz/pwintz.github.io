// Checks, in headless Chrome, that the math labels of the dictionary's figures don't flash or slide while the reader
// drags: on every page of a built site with a figure, it drags quickly back and forth across each figure's canvas and,
// after every frame, checks that each label shows where the figure placed it (Scene.htmlLabel in
// assets/ts/src/common/scene3d.ts). A label away from its place is drawn somewhere the figure didn't put it, such as on
// its way from its last place (a CSS transition did this once: it made labels flash across the figure).
// It also reports errors thrown on the page.
//
// Usage: build the site and serve it (e.g., `bundle exec jekyll serve`), then
//   node scripts/check_figure_labels.mjs [--site _site] [--base http://localhost:4000] [page name filter]
// For example, `node scripts/check_figure_labels.mjs disjoint` checks only the disjoint union's page.
// Needs google-chrome (or set CHROME to another Chrome or Chromium) and Node 22 or later (for WebSocket).

import { spawn } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, relative } from "node:path";

const args = process.argv.slice(2);
const option = (name, fallback) => {
  const i = args.indexOf(name);
  if (i < 0) return fallback;
  const [value] = args.splice(i, 2).slice(1);
  return value;
};
const site = option("--site", "_site");
const base = option("--base", "http://localhost:4000").replace(/\/$/, "");
const filter = args[0] ?? "";

// The pages of the built site with a figure.
function* htmlFiles(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* htmlFiles(path);
    else if (name.endsWith(".html")) yield path;
  }
}
const pages = [...htmlFiles(join(site, "dictionary"))]
  .filter(path => path.includes(filter) && readFileSync(path, "utf8").includes('class="dict-figure"'))
  .map(path => `${base}/${relative(site, path)}`);
if (pages.length === 0) {
  console.error(`No pages with figures under ${join(site, "dictionary")}${filter ? ` matching "${filter}"` : ""}.`);
  process.exit(1);
}

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const port = 9400 + Math.floor(Math.random() * 400);
const profile = mkdtempSync(join(tmpdir(), "check-figure-labels-"));
const chrome = spawn(process.env.CHROME ?? "google-chrome",
  ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, "about:blank"], { stdio: "ignore" });
const quit = async code => {
  const exited = new Promise(resolve => chrome.once("exit", resolve));
  chrome.kill();
  await Promise.race([exited, sleep(3000)]);
  try { rmSync(profile, { recursive: true, force: true }); } catch { /* Chrome may still hold a file; tmp is cleaned anyway. */ }
  process.exit(code);
};

let ws;
for (let i = 0; i < 100 && !ws; i++) {
  try {
    const page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === "page");
    if (page) ws = new WebSocket(page.webSocketDebuggerUrl);
  } catch { /* Chrome is still starting. */ }
  if (!ws) await sleep(100);
}
if (!ws) { console.error("Could not start Chrome."); await quit(1); }
if (ws.readyState !== WebSocket.OPEN) await new Promise(resolve => ws.addEventListener("open", resolve));

let id = 0;
const pending = new Map();
let errors = [];
ws.addEventListener("message", event => {
  const m = JSON.parse(event.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m.result); pending.delete(m.id); }
  if (m.method === "Runtime.exceptionThrown") errors.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text);
});
const send = (method, params = {}) => new Promise(resolve => { const i = ++id; pending.set(i, resolve); ws.send(JSON.stringify({ id: i, method, params })); });
const evaluate = async expression => (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result?.value;
await send("Runtime.enable");
await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 1300, height: 950, deviceScaleFactor: 1, mobile: false });

// Runs in the page: drags across each figure's canvas and checks the labels after every frame.
const dragAndCheck = `(async () => {
  const raf = requestAnimationFrame.bind(window);
  const frame = () => new Promise(resolve => raf(resolve));
  const results = [];
  for (const figure of document.querySelectorAll(".dict-figure")) {
    const canvas = figure.querySelector("canvas");
    if (!canvas || canvas.clientWidth === 0) continue;
    canvas.scrollIntoView({ block: "center" });
    await frame();
    const layer = canvas.parentElement;
    let checks = 0;
    const away = [];
    const check = () => {
      const l = layer.getBoundingClientRect();
      for (const el of layer.querySelectorAll(".scene-math-label")) {
        if (el.hidden) continue;
        checks++;
        const b = el.getBoundingClientRect();
        const dx = b.left - l.left - el.offsetLeft, dy = b.top - l.top - el.offsetTop;
        if (Math.hypot(dx, dy) > 1.5) away.push((el.dataset.tex ?? "").slice(0, 40) + " (off by " + Math.round(dx) + ", " + Math.round(dy) + ")");
      }
    };
    const r = canvas.getBoundingClientRect();
    const pointer = (type, x, y) => canvas.dispatchEvent(new PointerEvent(type, {
      clientX: r.left + x * r.width, clientY: r.top + y * r.height, bubbles: true, pointerId: 1, isPrimary: true,
      pointerType: "mouse", button: 0, buttons: type === "pointerup" ? 0 : 1 }));
    // From points on a grid, quick drags right and left, and up and down, a few times each.
    for (const y0 of [0.2, 0.4, 0.6, 0.8]) for (const x0 of [0.2, 0.4, 0.6, 0.8]) {
      pointer("pointerdown", x0, y0);
      for (let k = 0; k < 4; k++) for (let i = 1; i <= 4; i++) {
        const s = (k % 2 ? 4 - i : i) / 4;
        pointer("pointermove", x0 + (k < 2 ? 0.3 * s : 0), y0 + (k < 2 ? 0 : 0.2 * s));
        await frame();
        check();
      }
      pointer("pointerup", x0, y0);
      await frame();
      check();
    }
    results.push({ widget: figure.dataset.widget, checks, away: [...new Set(away)] });
  }
  return results;
})()`;

let failures = 0;
for (const url of pages) {
  errors = [];
  await send("Page.navigate", { url });
  // Waits for the page, MathJax, and the figures.
  for (let i = 0; i < 100; i++) {
    await sleep(100);
    if (await evaluate(`document.readyState === "complete" && !!window.MathJax?.tex2svg`)) break;
  }
  await sleep(500);
  const results = (await evaluate(dragAndCheck)) ?? [];
  const name = url.slice(base.length);
  for (const { widget, checks, away } of results) {
    if (away.length) {
      failures++;
      console.log(`FAIL ${name} (${widget}): labels away from their places:\n  ${away.slice(0, 5).join("\n  ")}`);
    } else {
      console.log(`ok   ${name} (${widget}): ${checks} label checks`);
    }
  }
  if (errors.length) {
    failures++;
    console.log(`FAIL ${name}: errors on the page:\n  ${[...new Set(errors)].slice(0, 5).join("\n  ")}`);
  }
}
console.log(failures ? `${failures} failures.` : "All labels stayed in place.");
await quit(failures ? 1 : 0);
