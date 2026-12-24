// ╭───────────────────────────────────────────────────────────────╮
// │                         Spyrotechnics                         │
// ╰───────────────────────────────────────────────────────────────╯
// A web version of the Spyrotechnics app: a pen on the last of a chain of rolling circles draws a
// curve, styled by formulas. The math, the formulas, the colors, and the settings live in
// spyrotechnics/*.ts; this file connects them to the page and runs the drawing.
//
// Two stacked canvases, at the picture's size in pixels: the drawing, which builds up, and the
// overlay (the circles and the pen's arm), which is redrawn every frame. Both are drawn in the
// circles' coordinates through the same transform as the app's canvas: translated to the center,
// rotated by π/2 + 2π · rotation (so circle 0's start is at the bottom), and scaled so that the
// reach of the circles and the pen fills the canvas at zoom 1.

import { setupHelp } from "./common/help";
import { setupPanels } from "./common/panels";
import { loadJSON, saveJSON } from "./common/storage";
import { integerChars, keepNumberChars, wholeNumberChars } from "./common/number_input";
import { replaceQuery } from "./common/query";
import { typeset } from "./common/mathjax";
import { compileFormula, FRAME_VARIABLES, STYLE_VARIABLES, type Formula } from "./spyrotechnics/formula";
import { circlesError, equationsTeX, Spiro, type Circles, type Motion } from "./spyrotechnics/model";
import { colorFromChannels } from "./spyrotechnics/color";
import { ANIMATE_STEP_CAP, changesOverFrames, fillInstantValues, ribbonQuad, stepsPerCurve, type Scales } from "./spyrotechnics/render";
import {
  addCircle, decodeSettings, DEFAULT_SETTINGS, DRAW_SPEED_RANGE, encodeQuery, EXAMPLES, FRAMES_RANGE, QUERY_KEYS,
  randomCircles, removeCircle, settingsFromAddress, SIZE_PRESETS, withExample, type SpiroSettings,
} from "./spyrotechnics/settings";

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const STORAGE_KEY = "spyrotechnics_settings";
const PINNED_KEY = "spyrotechnics_pinned";
const finite = (v: number, fallback: number) => (Number.isFinite(v) ? v : fallback);
const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)");

let settings: SpiroSettings = settingsFromAddress(decodeSettings(loadJSON(STORAGE_KEY)), location.search);

// ⋘──────── Formulas ────────⋙
// Each formula box keeps its last valid formula, so a typo doesn't stop the drawing.

interface Compiled {
  offsets: Formula[];
  tracer: Formula;
  rotation: Formula;
  width: Formula;
  channels: [Formula, Formula, Formula];
  alpha: Formula;
}

/** `source` compiled, or else `fallback` compiled (for a saved formula that is no longer valid). */
function compileOr(source: string, fallback: string, allowed: readonly string[]): Formula {
  const f = compileFormula(source, allowed);
  if (!("error" in f)) return f;
  const g = compileFormula(fallback, allowed);
  if ("error" in g) throw new Error(`Default formula "${fallback}" doesn't compile: ${g.error}`);
  return g;
}

function compileAll(s: SpiroSettings): Compiled {
  const d = DEFAULT_SETTINGS;
  return {
    offsets: s.offsets.map(o => compileOr(o, "0", FRAME_VARIABLES)),
    tracer: compileOr(s.tracer, d.tracer, FRAME_VARIABLES),
    rotation: compileOr(s.rotation, d.rotation, FRAME_VARIABLES),
    width: compileOr(s.width, d.width, STYLE_VARIABLES),
    channels: [0, 1, 2].map(i => compileOr(s.channels[i], d.channels[i], STYLE_VARIABLES)) as [Formula, Formula, Formula],
    alpha: compileOr(s.alpha, d.alpha, STYLE_VARIABLES),
  };
}

let compiled = compileAll(settings);

const allFormulas = () => [...compiled.offsets, compiled.tracer, compiled.rotation, compiled.width, ...compiled.channels, compiled.alpha];
/** A formula that is a constant, such as "0.5" (or null if it uses a variable). */
const constantValue = (f: Formula) => (f.names.size === 0 ? f.evaluate({}) : null);

// ⋘──────── The drawing's state ────────⋙

const drawingCanvas = $<HTMLCanvasElement>("sp-drawing");
const overlayCanvas = $<HTMLCanvasElement>("sp-overlay");
const drawing = drawingCanvas.getContext("2d")!;
const overlay = overlayCanvas.getContext("2d")!;

let spiro = new Spiro(settings);
let period = 1;
/** The circles' and the pen's reach, which the drawing is scaled to fit (see Spiro.maxRadius). */
let reach = 1;
let scales: Scales = { maxSpeed: 1, maxAcceleration: 1, maxRadius: 1, period: 1 };
/** Pixels per unit of the circles' coordinates. */
let pxPerUnit = 1;
/** Whether the picture keeps changing after one period (a formula uses frame or random). */
let changing = false;

let t = 0;                 // The pen's time in Trace mode
let frameIndex = 0;        // Frames drawn since the start
let laps = 0;              // Times Trace mode has gone once around the curve
let playing = true;
let finished = false;      // Trace mode drew the whole curve, which doesn't change
let lastFrameTime = 0;     // For pacing frames at the frames per second

// The state of the frame being drawn: the frame formulas' values.
const frameVars: Record<string, number> = { frame: 0 };
let offsets: number[] = [];
let k = 1;
let rotation = 0;
let scaleKey = "";         // The offsets and k that `scales` was computed for

// Reused for every step.
const vars: Record<string, number> = {};
let prev: Motion = { x: 0, y: 0, vx: 0, vy: 0, ax: 0, ay: 0 };
let current: Motion = { x: 0, y: 0, vx: 0, vy: 0, ax: 0, ay: 0 };
let hasPrev = false;
let prevHalfWidth = 0;
const quad = new Float64Array(8);
let centersBuffer = new Float64Array(16);

// A ribbon of constant opacity is drawn without seams: each step's quad is opaque and overlaps
// the step before by a pixel (see ribbonQuad). At opacity 1 the quads go straight onto the
// drawing. Below 1, they go onto a hidden layer, which is laid onto the drawing at the ribbon's
// opacity after every short stretch of the curve, so the curve still builds up where it crosses
// itself. A ribbon whose opacity is a formula is drawn straight onto the drawing at each step's
// opacity, with faint seams.
const layerCanvas = document.createElement("canvas");
const layer = layerCanvas.getContext("2d")!;
/**
 * The length of curve, in pixels, drawn on the layer before it is laid onto the drawing. When a
 * whole curve is drawn at once, the stretches are longer, so that it is laid down at most about
 * 24 times (laying it down is what takes the time).
 */
const LAYER_STRETCH = 120;
const LAYER_STRETCHES_PER_CURVE = 24;
let layerStretch = LAYER_STRETCH;
/** The ribbon's opacity if it is a constant (from 0 to 1), or null if it is a formula. */
let ribbonOpacity: number | null = null;
let layerLength = 0;
/**
 * Whether the layer was just laid down. The next quad then overlaps the one before (already on
 * the drawing) by only half a pixel: where two stretches meet, a full pixel's overlap is covered
 * twice (about 16% more opaque at opacity 0.8) and no overlap leaves a seam (about 16% less);
 * half a pixel is off by about 5%.
 */
let justLaidDown = false;
// The box on the layer, in pixels, that has been drawn on since it was last laid down.
let dirtyLeft = Infinity, dirtyTop = Infinity, dirtyRight = -Infinity, dirtyBottom = -Infinity;
// The drawing's transform, from the circles' coordinates to pixels.
let matrix = new DOMMatrix();

const pictureSize = () => SIZE_PRESETS[settings.size];
/** How far apart the dots of the Dots stroke are where the pen is fastest, in pixels of a 1080-pixel picture. */
const DOT_SPACING = 12;
/** The distance between steps where the pen is fastest, in pixels: dots spread apart, a ribbon's steps are short. */
const stepSpacing = () => (settings.stroke === "dots" ? (DOT_SPACING * Math.min(...pictureSize())) / 1080 : undefined);
const frameValue = () => (frameIndex % settings.frames) / settings.frames;

/** Evaluates the frame formulas at the current frame, and updates the scales if they changed. */
function evaluateFrame(): void {
  frameVars.frame = frameValue();
  offsets = compiled.offsets.map(f => finite(f.evaluate(frameVars), 0));
  k = finite(compiled.tracer.evaluate(frameVars), 0);
  rotation = finite(compiled.rotation.evaluate(frameVars), 0);
  const key = `${offsets.join(",")};${k}`;
  if (key !== scaleKey) {
    scaleKey = key;
    const { maxSpeed, maxAcceleration } = spiro.extrema(offsets, k);
    scales = { maxSpeed: maxSpeed || 1, maxAcceleration: maxAcceleration || 1, maxRadius: reach, period };
  }
}

function setTransform(ctx: CanvasRenderingContext2D): void {
  const [W, H] = pictureSize();
  pxPerUnit = (settings.zoom * Math.min(W, H)) / 2 / reach;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.translate(settings.centerX * W, settings.centerY * H);
  ctx.rotate(Math.PI / 2 + 2 * Math.PI * rotation);
  ctx.scale(pxPerUnit, pxPerUnit);
}

function clearDrawing(): void {
  const [W, H] = pictureSize();
  drawing.setTransform(1, 0, 0, 1, 0, 0);
  drawing.fillStyle = settings.background;
  drawing.fillRect(0, 0, W, H);
  layer.setTransform(1, 0, 0, 1, 0, 0);
  layer.clearRect(0, 0, W, H);
  resetDirty();
}

function resetDirty(): void {
  dirtyLeft = dirtyTop = Infinity;
  dirtyRight = dirtyBottom = -Infinity;
  layerLength = 0;
  justLaidDown = false;
}

/** Sets the transforms of the drawing and the layer, and evaluates the frame's formulas, before drawing steps. */
function beginSteps(): void {
  evaluateFrame();
  setTransform(drawing);
  setTransform(layer);
  matrix = drawing.getTransform();
}

/** Lays what was drawn on the layer onto the drawing, at the ribbon's opacity, and clears it. */
function layDownLayer(): void {
  if (dirtyLeft <= dirtyRight && dirtyTop <= dirtyBottom) {
    const [W, H] = pictureSize();
    const x = Math.max(0, Math.floor(dirtyLeft) - 2), y = Math.max(0, Math.floor(dirtyTop) - 2);
    const w = Math.min(W, Math.ceil(dirtyRight) + 2) - x, h = Math.min(H, Math.ceil(dirtyBottom) + 2) - y;
    if (w > 0 && h > 0) {
      // Without save() and restore(), which cost more here than the drawing itself.
      drawing.setTransform(1, 0, 0, 1, 0, 0);
      drawing.globalAlpha = ribbonOpacity ?? 1;
      drawing.drawImage(layerCanvas, x, y, w, h, x, y, w, h);
      drawing.globalAlpha = 1;
      drawing.setTransform(matrix);
      layer.setTransform(1, 0, 0, 1, 0, 0);
      layer.clearRect(x, y, w, h);
      layer.setTransform(matrix);
    }
  }
  resetDirty();
  justLaidDown = true;
}

/** The color of the step whose values are in `vars`. */
function stepColor(alpha: number): string {
  const [c1, c2, c3] = compiled.channels;
  return colorFromChannels(settings.colorMode, c1.evaluate(vars), c2.evaluate(vars), c3.evaluate(vars), alpha);
}

/** Draws one step of the curve, at the pen's motion `current` at time `time`. */
function drawStep(time: number): void {
  fillInstantValues(current, scales, time, frameVars.frame, vars);
  const width = compiled.width.evaluate(vars);
  const halfWidth = 0.01 * Math.max(0, finite(width, 0)) * scales.maxRadius;
  if (settings.stroke === "dots") {
    if (halfWidth > 0) {
      drawing.fillStyle = stepColor(compiled.alpha.evaluate(vars));
      drawing.beginPath();
      drawing.arc(current.x, current.y, halfWidth, 0, 2 * Math.PI);
      drawing.fill();
    }
  } else if (hasPrev && (halfWidth > 0 || prevHalfWidth > 0)) {
    const seamless = ribbonOpacity !== null;
    const onLayer = seamless && ribbonOpacity! < 1;
    const overlap = !seamless ? 0 : onLayer && justLaidDown ? 0.5 / pxPerUnit : 1 / pxPerUnit;
    if (ribbonQuad(prev, current, prevHalfWidth, halfWidth, quad, overlap)) {
      justLaidDown = false;
      const ctx = onLayer ? layer : drawing;
      ctx.fillStyle = stepColor(seamless ? 1 : compiled.alpha.evaluate(vars));
      ctx.beginPath();
      ctx.moveTo(quad[0], quad[1]);
      ctx.lineTo(quad[2], quad[3]);
      ctx.lineTo(quad[4], quad[5]);
      ctx.lineTo(quad[6], quad[7]);
      ctx.closePath();
      ctx.fill();
      if (onLayer) {
        for (let i = 0; i < 8; i += 2) {
          const px = matrix.a * quad[i] + matrix.c * quad[i + 1] + matrix.e;
          const py = matrix.b * quad[i] + matrix.d * quad[i + 1] + matrix.f;
          if (px < dirtyLeft) dirtyLeft = px;
          if (px > dirtyRight) dirtyRight = px;
          if (py < dirtyTop) dirtyTop = py;
          if (py > dirtyBottom) dirtyBottom = py;
        }
        layerLength += Math.hypot(current.x - prev.x, current.y - prev.y) * pxPerUnit;
        if (layerLength > layerStretch) layDownLayer();
      }
    }
  }
  [prev, current] = [current, prev];
  hasPrev = true;
  prevHalfWidth = halfWidth;
}

/** Trace mode: draws `count` steps, stopping at the end of the curve if the picture doesn't change. */
function traceSteps(count: number): void {
  beginSteps();
  layerStretch = LAYER_STRETCH;
  const dt = period / stepsPerCurve(scales.maxSpeed, period, pxPerUnit, 1e7, stepSpacing());
  for (let i = 0; i < count; i++) {
    t += dt;
    if (t >= period) {
      if (!changing) {
        spiro.tracer(period, offsets, k, current);
        drawStep(period);
        layDownLayer();
        t = period;
        finished = true;
        laps++;
        return;
      }
      t -= period;
      laps++;
    }
    spiro.tracer(t, offsets, k, current);
    drawStep(t);
  }
  layDownLayer();
}

/** Draws the whole curve at once (each frame of Animate mode, or Trace mode for reduced motion). */
function drawWholeCurve(): void {
  beginSteps();
  const steps = stepsPerCurve(scales.maxSpeed, period, pxPerUnit, ANIMATE_STEP_CAP, stepSpacing());
  const dt = period / steps;
  // The curve's length is at most its fastest speed times its period.
  layerStretch = Math.max(LAYER_STRETCH, (scales.maxSpeed * period * pxPerUnit) / LAYER_STRETCHES_PER_CURVE);
  hasPrev = false;
  for (let i = 0; i <= steps; i++) {
    spiro.tracer(i * dt, offsets, k, current);
    drawStep(i * dt);
  }
  layDownLayer();
}

// ⋘──────── The overlay ────────⋙

function drawOverlay(time: number): void {
  const [W, H] = pictureSize();
  overlay.setTransform(1, 0, 0, 1, 0, 0);
  overlay.clearRect(0, 0, W, H);
  if (!settings.showCircles && !settings.showRadius && !settings.showCenters) return;
  setTransform(overlay);
  const px = 1 / pxPerUnit;
  const lineScale = Math.max(W, H) / 1080;
  overlay.lineWidth = 2 * lineScale * px;
  // White on a dark background, black on a light one.
  const onDark = isDark(settings.background);
  overlay.strokeStyle = onDark ? "rgba(255, 255, 255, 0.7)" : "rgba(0, 0, 0, 0.6)";
  overlay.fillStyle = onDark ? "rgba(255, 255, 255, 0.9)" : "rgba(0, 0, 0, 0.8)";

  const n = spiro.n;
  if (centersBuffer.length < 2 * n) centersBuffer = new Float64Array(2 * n);
  spiro.centers(time, offsets, centersBuffer);
  const c = centersBuffer;
  // The pen's position on circle i, at k times its radius from its center.
  const pen = (i: number): [number, number] => {
    const angle = spiro.phi[i] * time + 2 * Math.PI * (offsets[i] ?? 0);
    const arm = k * spiro.radii[i];
    return [c[2 * i] + arm * Math.cos(angle), c[2 * i + 1] + arm * Math.sin(angle)];
  };

  if (settings.showCenters) {
    overlay.beginPath();
    overlay.moveTo(c[0], c[1]);
    for (let i = 1; i < n; i++) overlay.lineTo(c[2 * i], c[2 * i + 1]);
    overlay.stroke();
  }
  if (settings.showCircles) {
    for (let i = 0; i < n; i++) {
      overlay.beginPath();
      overlay.arc(c[2 * i], c[2 * i + 1], Math.abs(spiro.radii[i]), 0, 2 * Math.PI);
      overlay.stroke();
    }
    for (let i = 1; i < n - 1; i++) {
      const [x, y] = pen(i);
      overlay.beginPath();
      overlay.arc(x, y, 3 * lineScale * px, 0, 2 * Math.PI);
      overlay.fill();
    }
  }
  const [x, y] = pen(n - 1);
  if (settings.showRadius) {
    overlay.beginPath();
    overlay.moveTo(c[2 * (n - 1)], c[2 * (n - 1) + 1]);
    overlay.lineTo(x, y);
    overlay.stroke();
  }
  overlay.beginPath();
  overlay.arc(x, y, 5 * lineScale * px, 0, 2 * Math.PI);
  overlay.fill();
}

function isDark(hex: string): boolean {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return 0.299 * r + 0.587 * g + 0.114 * b < 140;
}

// ⋘──────── Running ────────⋙

let rafId = 0;

/**
 * Starts the drawing over. With `withMotion` false (the standard for readers who prefer reduced
 * motion), it shows the finished picture, paused; Play then starts the motion.
 */
function restart(withMotion = !reducedMotion?.matches): void {
  spiro = new Spiro(settings);
  const tracerConstant = constantValue(compiled.tracer);
  period = spiro.period(tracerConstant === 0 ? 0 : 1);
  reach = spiro.maxRadius(penReach());
  changing = changesOverFrames(allFormulas());
  const opacity = constantValue(compiled.alpha);
  ribbonOpacity = opacity === null ? null : Math.min(1, Math.max(0, finite(opacity, 0)));
  t = 0;
  frameIndex = 0;
  laps = 0;
  finished = false;
  hasPrev = false;
  scaleKey = "";
  lastFrameTime = 0;
  clearDrawing();
  evaluateFrame();
  if (!withMotion && !recorder) {
    if (settings.mode === "trace") { drawWholeCurve(); finished = !changing; t = period; }
    else drawWholeCurve();
    drawOverlay(settings.mode === "trace" ? t : 0);
    setPlaying(false);
    return;
  }
  if (settings.mode === "trace") {
    beginSteps();
    spiro.tracer(0, offsets, k, current);
    drawStep(0);
  }
  drawOverlay(0);
  setPlaying(true);
}

/** The largest distance of the pen from the last center, in multiples of its radius, over the frames of a loop. */
function penReach(): number {
  const constant = constantValue(compiled.tracer);
  if (constant !== null) return finite(Math.abs(constant), 1);
  let largest = 0;
  for (let i = 0; i < settings.frames; i++) largest = Math.max(largest, finite(Math.abs(compiled.tracer.evaluate({ frame: i / settings.frames })), 0));
  return largest;
}

function frameInterval(): number {
  return 1000 / settings.fps;
}

function tick(now: number): void {
  rafId = 0;
  if (!playing) return;
  rafId = requestAnimationFrame(tick);
  // Animate mode and recordings run at the frames per second; Trace mode at the screen's rate.
  if (settings.mode === "animate" || recorder) {
    if (lastFrameTime && now - lastFrameTime < frameInterval() - 2) return;
    lastFrameTime = lastFrameTime && now - lastFrameTime < 3 * frameInterval() ? lastFrameTime + frameInterval() : now;
  }
  if (settings.mode === "trace") {
    traceSteps(settings.drawSpeed);
    frameIndex++;
    drawOverlay(t);
    if (finished) setPlaying(false);
  } else {
    if (!settings.keepFrames) clearDrawing();
    drawWholeCurve();
    drawOverlay(0);
    frameIndex++;
  }
  if (recorder) recordFrame();
}

function setPlaying(value: boolean): void {
  playing = value;
  $("sp-play").textContent = playing ? "Pause" : "Play";
  if (playing && !rafId) rafId = requestAnimationFrame(tick);
}

// ⋘──────── Saving the picture and recording ────────⋙

function composite(target: HTMLCanvasElement): void {
  const [W, H] = pictureSize();
  if (target.width !== W || target.height !== H) { target.width = W; target.height = H; }
  const ctx = target.getContext("2d")!;
  ctx.drawImage(drawingCanvas, 0, 0);
  ctx.drawImage(overlayCanvas, 0, 0);
}

function fileName(extension: string): string {
  return `spyrotechnics_r${settings.radii.join("_")}_v${settings.speeds.slice(1).join("_")}.${extension}`;
}

function download(blob: Blob, name: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

function savePicture(): void {
  const canvas = document.createElement("canvas");
  composite(canvas);
  canvas.toBlob(blob => { if (blob) download(blob, fileName("png")); }, "image/png");
}

const canRecord = typeof MediaRecorder !== "undefined" && typeof HTMLCanvasElement.prototype.captureStream === "function";
const videoType = canRecord
  ? ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm", "video/mp4"].find(type => MediaRecorder.isTypeSupported(type)) ?? ""
  : "";
let recorder: MediaRecorder | null = null;
let recordCanvas: HTMLCanvasElement | null = null;
let recordTrack: (MediaStreamTrack & { requestFrame?: () => void }) | null = null;
let recordedFrames = 0;

function startRecording(): void {
  recordCanvas = document.createElement("canvas");
  composite(recordCanvas);
  const stream = recordCanvas.captureStream(0);
  recordTrack = stream.getVideoTracks()[0] as MediaStreamTrack & { requestFrame?: () => void };
  const chunks: Blob[] = [];
  const [W, H] = pictureSize();
  recorder = new MediaRecorder(stream, { mimeType: videoType, videoBitsPerSecond: Math.round(12e6 * (W * H) / (1920 * 1080)) });
  recorder.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
  recorder.onstop = () => {
    const type = recorder?.mimeType || videoType;
    download(new Blob(chunks, { type }), fileName(type.includes("mp4") ? "mp4" : "webm"));
    recorder = null;
    recordCanvas = null;
    recordTrack = null;
    updateRecordButton();
  };
  recordedFrames = 0;
  recorder.start();
  updateRecordButton();
  restart();
  // Trace mode's video starts at the pen's first point; Animate mode's starts with its first frame,
  // drawn at the next tick, so that the video loops without a blank frame.
  if (settings.mode === "trace") recordFrame();
}

function recordFrame(): void {
  if (!recorder || !recordCanvas) return;
  composite(recordCanvas);
  recordTrack?.requestFrame?.();
  recordedFrames++;
  const done = settings.mode === "animate" ? recordedFrames >= settings.frames : finished || laps >= 1;
  if (done) stopRecording();
}

function stopRecording(): void {
  if (recorder && recorder.state !== "inactive") recorder.stop();
}

function updateRecordButton(): void {
  const button = $("sp-record");
  button.textContent = recorder ? "Stop recording" : "Record video";
  button.classList.toggle("sp-recording", !!recorder);
}

// ⋘──────── Saving the settings and the address ────────⋙

let saveTimer = 0;
function saveSettings(): void {
  clearTimeout(saveTimer);
  saveTimer = window.setTimeout(() => {
    saveJSON(STORAGE_KEY, settings);
    replaceQuery(QUERY_KEYS, encodeQuery(settings));
  }, 300);
}

/** After a change to the picture: save it, update the equations, and draw it again. */
function pictureChanged(): void {
  saveSettings();
  updateEquations();
  restart();
}

// ⋘──────── The equations ────────⋙

let equationTimer = 0;
function updateEquations(): void {
  clearTimeout(equationTimer);
  equationTimer = window.setTimeout(() => {
    const tracerConstant = constantValue(compiled.tracer);
    const offsetShown = compiled.offsets.map((f, i) => i > 0 && constantValue(f) !== 0);
    const tex = equationsTeX(settings, tracerConstant, offsetShown);
    const equations = $("sp-equations"), periodText = $("sp-period-text");
    equations.textContent = `\\[ x(t) = ${tex.x} \\] \\[ y(t) = ${tex.y} \\]`;
    periodText.textContent = `These circles close the curve after the time \\(T = ${tex.period}\\).`;
    void typeset([equations, periodText]);
  }, 400);
}

// ⋘──────── The controls ────────⋙

/** A formula box: shows errors, and applies each valid formula. */
function bindFormula(input: HTMLInputElement, error: HTMLElement, allowed: readonly string[], apply: (source: string, f: Formula) => void): void {
  input.addEventListener("input", () => {
    const f = compileFormula(input.value, allowed);
    if ("error" in f) {
      input.setAttribute("aria-invalid", "true");
      error.textContent = f.error;
      return;
    }
    input.removeAttribute("aria-invalid");
    error.textContent = "";
    apply(input.value, f);
  });
}

function showFormulaErrors(): void {
  const check = (input: HTMLInputElement, error: HTMLElement, allowed: readonly string[]) => {
    const f = compileFormula(input.value, allowed);
    const message = "error" in f ? `${f.error}. Using the standard formula instead.` : "";
    input.toggleAttribute("aria-invalid", !!message);
    error.textContent = message;
  };
  check($("sp-tracer"), $("sp-tracer-error"), FRAME_VARIABLES);
  check($("sp-rotation"), $("sp-rotation-error"), FRAME_VARIABLES);
  check($("sp-width"), $("sp-width-error"), STYLE_VARIABLES);
  for (let i = 1; i <= 3; i++) check($(`sp-channel-${i}`), $(`sp-channel-${i}-error`), STYLE_VARIABLES);
  check($("sp-alpha"), $("sp-alpha-error"), STYLE_VARIABLES);
}

// The circles table.
const rows = $("sp-circle-rows");
const circlesStatus = $("sp-circles-status");

/** "−3", "- 3", or "+4" as an integer, or NaN. */
function parseInteger(text: string): number {
  const cleaned = text.replace(/[−–]/g, "-").replace(/\s/g, "");
  return /^[+-]?\d+$/.test(cleaned) ? Number(cleaned) : NaN;
}

function numberBox(value: number, label: string, onInput: () => void): HTMLInputElement {
  const input = document.createElement("input");
  input.type = "text";
  input.inputMode = "numeric";
  input.className = "sp-number";
  input.value = String(value);
  input.setAttribute("aria-label", label);
  keepNumberChars(input, integerChars);
  input.addEventListener("input", onInput);
  // ↑ and ↓ change the number by 1, skipping 0.
  input.addEventListener("keydown", e => {
    if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
    const v = parseInteger(input.value);
    if (Number.isNaN(v)) return;
    e.preventDefault();
    let next = v + (e.key === "ArrowUp" ? 1 : -1);
    if (next === 0) next += e.key === "ArrowUp" ? 1 : -1;
    input.value = String(next);
    input.dispatchEvent(new Event("input"));
  });
  return input;
}

function readCircles(): Circles {
  const radii: number[] = [], speeds: number[] = [0];
  rows.querySelectorAll<HTMLTableRowElement>("tr").forEach((row, i) => {
    radii.push(parseInteger(row.querySelector<HTMLInputElement>("[data-field=radius]")!.value));
    if (i > 0) speeds.push(parseInteger(row.querySelector<HTMLInputElement>("[data-field=speed]")!.value));
  });
  return { radii, speeds };
}

function circlesEdited(input: HTMLInputElement): void {
  const c = readCircles();
  const message = circlesError(c);
  rows.querySelectorAll("input.sp-number").forEach(box => box.removeAttribute("aria-invalid"));
  if (message) {
    input.setAttribute("aria-invalid", "true");
    circlesStatus.textContent = `${message} The drawing shows the last valid circles.`;
    circlesStatus.classList.add("sp-bad");
    return;
  }
  circlesStatus.textContent = "";
  circlesStatus.classList.remove("sp-bad");
  settings = { ...settings, radii: c.radii, speeds: c.speeds };
  pictureChanged();
}

function buildCircleRows(): void {
  rows.replaceChildren();
  settings.radii.forEach((radius, i) => {
    const row = document.createElement("tr");
    const label = document.createElement("td");
    label.textContent = String(i);
    row.append(label);

    const radiusCell = document.createElement("td");
    const radiusBox = numberBox(radius, `Radius of circle ${i}`, () => circlesEdited(radiusBox));
    radiusBox.dataset.field = "radius";
    radiusCell.append(radiusBox);
    row.append(radiusCell);

    const speedCell = document.createElement("td");
    const offsetCell = document.createElement("td");
    if (i > 0) {
      const speedBox = numberBox(settings.speeds[i], `Speed of circle ${i}`, () => circlesEdited(speedBox));
      speedBox.dataset.field = "speed";
      speedCell.append(speedBox);

      const offsetBox = document.createElement("input");
      offsetBox.type = "text";
      offsetBox.spellcheck = false;
      offsetBox.autocomplete = "off";
      offsetBox.value = settings.offsets[i];
      offsetBox.setAttribute("aria-label", `Offset of circle ${i}, in turns`);
      const offsetError = document.createElement("span");
      offsetError.className = "sp-error";
      offsetError.setAttribute("role", "status");
      bindFormula(offsetBox, offsetError, FRAME_VARIABLES, (source, f) => {
        const next = [...settings.offsets];
        next[i] = source;
        settings = { ...settings, offsets: next };
        compiled.offsets[i] = f;
        pictureChanged();
      });
      offsetCell.append(offsetBox, offsetError);
    }
    row.append(speedCell, offsetCell);
    rows.append(row);
  });
  $<HTMLButtonElement>("sp-add-circle").disabled = settings.radii.length >= 8;
  $<HTMLButtonElement>("sp-remove-circle").disabled = settings.radii.length <= 2;
  circlesStatus.textContent = "";
  circlesStatus.classList.remove("sp-bad");
}

// The drawing speed slider is logarithmic, from 1 to 5000 steps per frame.
const [minSpeed, maxSpeed] = DRAW_SPEED_RANGE;
const speedToSlider = (steps: number) => Math.log(steps / minSpeed) / Math.log(maxSpeed / minSpeed);
const sliderToSpeed = (p: number) => Math.round(minSpeed * Math.pow(maxSpeed / minSpeed, p));

const stepsText = (n: number) => `${n} ${n === 1 ? "step" : "steps"}`;

const CHANNEL_NAMES = { hsb: ["Hue", "Saturation", "Brightness"], rgb: ["Red", "Green", "Blue"] };

/** Sets every control from `settings`. */
function showSettings(): void {
  buildCircleRows();
  $<HTMLInputElement>("sp-tracer").value = settings.tracer;
  updateTracerSlider();
  document.querySelectorAll<HTMLButtonElement>("[data-mode]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.mode === settings.mode)));
  $<HTMLInputElement>("sp-draw-speed").value = String(speedToSlider(settings.drawSpeed));
  $<HTMLInputElement>("sp-draw-speed").disabled = settings.mode !== "trace";
  $("sp-draw-speed-out").textContent = stepsText(settings.drawSpeed);
  $<HTMLInputElement>("sp-show-circles").checked = settings.showCircles;
  $<HTMLInputElement>("sp-show-radius").checked = settings.showRadius;
  $<HTMLInputElement>("sp-show-centers").checked = settings.showCenters;
  document.querySelectorAll<HTMLButtonElement>("[data-stroke]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.stroke === settings.stroke)));
  $<HTMLInputElement>("sp-width").value = settings.width;
  document.querySelectorAll<HTMLButtonElement>("[data-color-mode]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.colorMode === settings.colorMode)));
  CHANNEL_NAMES[settings.colorMode].forEach((name, i) => { $(`sp-channel-${i + 1}-label`).textContent = name; });
  settings.channels.forEach((source, i) => { $<HTMLInputElement>(`sp-channel-${i + 1}`).value = source; });
  $<HTMLInputElement>("sp-alpha").value = settings.alpha;
  $<HTMLInputElement>("sp-frames").value = String(settings.frames);
  $<HTMLInputElement>("sp-fps").value = String(settings.fps);
  $("sp-fps-out").textContent = String(settings.fps);
  $<HTMLInputElement>("sp-keep-frames").checked = settings.keepFrames;
  $<HTMLSelectElement>("sp-size").value = settings.size;
  $<HTMLInputElement>("sp-zoom").value = String(settings.zoom);
  $("sp-zoom-out").textContent = settings.zoom.toFixed(2);
  $<HTMLInputElement>("sp-center-x").value = String(settings.centerX);
  $("sp-center-x-out").textContent = settings.centerX.toFixed(2);
  $<HTMLInputElement>("sp-center-y").value = String(settings.centerY);
  $("sp-center-y-out").textContent = settings.centerY.toFixed(2);
  $<HTMLInputElement>("sp-rotation").value = settings.rotation;
  $<HTMLInputElement>("sp-background").value = settings.background;
  showFormulaErrors();
  sizeCanvases();
}

function updateTracerSlider(): void {
  const value = constantValue(compiled.tracer);
  const slider = $<HTMLInputElement>("sp-tracer-slider");
  // The slider follows a constant; for a formula of frame it rests at its value for frame 0.
  slider.value = String(value ?? finite(compiled.tracer.evaluate({ frame: 0 }), 1));
}

function sizeCanvases(): void {
  const [W, H] = pictureSize();
  for (const canvas of [drawingCanvas, overlayCanvas, layerCanvas]) {
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
  }
  $("sp-canvases").style.setProperty("--sp-ratio", String(W / H));
}

/** Applies a change to settings that don't change the picture (they are saved but not in the address). */
function viewChanged(): void {
  saveSettings();
  drawOverlay(settings.mode === "trace" ? t : 0);
}

function setupControls(): void {
  // Examples, in their groups.
  const examples = $<HTMLSelectElement>("sp-examples");
  const groups = new Map<string, HTMLOptGroupElement>();
  EXAMPLES.forEach((example, i) => {
    let group = groups.get(example.group);
    if (!group) {
      group = document.createElement("optgroup");
      group.label = example.group;
      groups.set(example.group, group);
      examples.append(group);
    }
    group.append(new Option(example.name, String(i)));
  });
  examples.addEventListener("change", () => {
    const example = EXAMPLES[Number(examples.value)];
    examples.value = "";
    if (!example) return;
    settings = withExample(settings, example);
    compiled = compileAll(settings);
    showSettings();
    pictureChanged();
  });

  $("sp-randomize").addEventListener("click", () => {
    const c = randomCircles(settings.radii.length, Math.random);
    settings = { ...settings, radii: c.radii, speeds: c.speeds };
    buildCircleRows();
    pictureChanged();
  });
  $("sp-play").addEventListener("click", () => {
    if (finished) restart(true);
    else setPlaying(!playing);
  });
  $("sp-restart").addEventListener("click", () => restart());
  $("sp-save").addEventListener("click", savePicture);
  if (canRecord && videoType) {
    $("sp-record").hidden = false;
    $("sp-record").addEventListener("click", () => (recorder ? stopRecording() : startRecording()));
  }

  $("sp-add-circle").addEventListener("click", () => {
    settings = addCircle(settings);
    compiled.offsets = settings.offsets.map(o => compileOr(o, "0", FRAME_VARIABLES));
    buildCircleRows();
    pictureChanged();
  });
  $("sp-remove-circle").addEventListener("click", () => {
    settings = removeCircle(settings);
    compiled.offsets = compiled.offsets.slice(0, settings.radii.length);
    buildCircleRows();
    pictureChanged();
  });

  // The pen: a formula box and a slider that writes a number into it.
  const tracer = $<HTMLInputElement>("sp-tracer");
  bindFormula(tracer, $("sp-tracer-error"), FRAME_VARIABLES, (source, f) => {
    settings = { ...settings, tracer: source };
    compiled.tracer = f;
    updateTracerSlider();
    pictureChanged();
  });
  const tracerSlider = $<HTMLInputElement>("sp-tracer-slider");
  tracerSlider.addEventListener("input", () => {
    tracer.value = Number(tracerSlider.value).toFixed(2);
    tracer.dispatchEvent(new Event("input"));
  });

  document.querySelectorAll<HTMLButtonElement>("[data-mode]").forEach(button => button.addEventListener("click", () => {
    settings = { ...settings, mode: button.dataset.mode as SpiroSettings["mode"] };
    showSettings();
    pictureChanged();
  }));
  const drawSpeed = $<HTMLInputElement>("sp-draw-speed");
  drawSpeed.addEventListener("input", () => {
    settings = { ...settings, drawSpeed: sliderToSpeed(Number(drawSpeed.value)) };
    $("sp-draw-speed-out").textContent = stepsText(settings.drawSpeed);
    saveSettings();
  });
  const checkbox = (id: string, key: "showCircles" | "showRadius" | "showCenters" | "keepFrames") => {
    const box = $<HTMLInputElement>(id);
    box.addEventListener("change", () => {
      settings = { ...settings, [key]: box.checked };
      if (key === "keepFrames") pictureChanged();
      else viewChanged();
    });
  };
  checkbox("sp-show-circles", "showCircles");
  checkbox("sp-show-radius", "showRadius");
  checkbox("sp-show-centers", "showCenters");
  checkbox("sp-keep-frames", "keepFrames");

  // Style.
  document.querySelectorAll<HTMLButtonElement>("[data-stroke]").forEach(button => button.addEventListener("click", () => {
    settings = { ...settings, stroke: button.dataset.stroke as SpiroSettings["stroke"] };
    showSettings();
    pictureChanged();
  }));
  bindFormula($("sp-width"), $("sp-width-error"), STYLE_VARIABLES, (source, f) => {
    settings = { ...settings, width: source };
    compiled.width = f;
    pictureChanged();
  });
  document.querySelectorAll<HTMLButtonElement>("[data-color-mode]").forEach(button => button.addEventListener("click", () => {
    settings = { ...settings, colorMode: button.dataset.colorMode as SpiroSettings["colorMode"] };
    showSettings();
    pictureChanged();
  }));
  for (let i = 0; i < 3; i++) {
    bindFormula($(`sp-channel-${i + 1}`), $(`sp-channel-${i + 1}-error`), STYLE_VARIABLES, (source, f) => {
      const channels = [...settings.channels] as SpiroSettings["channels"];
      channels[i] = source;
      settings = { ...settings, channels };
      compiled.channels[i] = f;
      pictureChanged();
    });
  }
  bindFormula($("sp-alpha"), $("sp-alpha-error"), STYLE_VARIABLES, (source, f) => {
    settings = { ...settings, alpha: source };
    compiled.alpha = f;
    pictureChanged();
  });

  // Animation.
  const frames = $<HTMLInputElement>("sp-frames");
  keepNumberChars(frames, wholeNumberChars);
  frames.addEventListener("input", () => {
    const n = Number(frames.value);
    const valid = frames.value !== "" && n >= FRAMES_RANGE[0] && n <= FRAMES_RANGE[1];
    frames.toggleAttribute("aria-invalid", !valid);
    if (!valid) return;
    settings = { ...settings, frames: n };
    pictureChanged();
  });
  frames.addEventListener("change", () => { frames.value = String(settings.frames); frames.removeAttribute("aria-invalid"); });
  const fps = $<HTMLInputElement>("sp-fps");
  fps.addEventListener("input", () => {
    settings = { ...settings, fps: Number(fps.value) };
    $("sp-fps-out").textContent = String(settings.fps);
    saveSettings();
  });

  // Canvas.
  const size = $<HTMLSelectElement>("sp-size");
  size.addEventListener("change", () => {
    settings = { ...settings, size: size.value };
    sizeCanvases();
    pictureChanged();
  });
  const slider = (id: string, key: "zoom" | "centerX" | "centerY") => {
    const input = $<HTMLInputElement>(id);
    input.addEventListener("input", () => {
      settings = { ...settings, [key]: Number(input.value) };
      $(`${id}-out`).textContent = Number(input.value).toFixed(2);
      pictureChanged();
    });
  };
  slider("sp-zoom", "zoom");
  slider("sp-center-x", "centerX");
  slider("sp-center-y", "centerY");
  bindFormula($("sp-rotation"), $("sp-rotation-error"), FRAME_VARIABLES, (source, f) => {
    settings = { ...settings, rotation: source };
    compiled.rotation = f;
    pictureChanged();
  });
  const background = $<HTMLInputElement>("sp-background");
  background.addEventListener("input", () => {
    settings = { ...settings, background: background.value };
    pictureChanged();
  });
}

// ⋘──────── Start ────────⋙

setupControls();
showSettings();
setupHelp("sp");
const panels = setupPanels("sp", () => saveJSON(PINNED_KEY, panels.list.map(p => panels.isPinned(p))));
const pinned = loadJSON<boolean[]>(PINNED_KEY);
if (Array.isArray(pinned)) panels.list.forEach((panel, i) => { if (pinned[i] === true) panels.setPinned(panel, true); });
updateEquations();
restart();
