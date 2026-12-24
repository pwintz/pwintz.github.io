// ╭───────────────────────────────────────────────────────────────╮
// │              Settings, the address, and examples              │
// ╰───────────────────────────────────────────────────────────────╯
// Everything the reader can set on the Spyrotechnics page, with its defaults, validation (for
// settings saved by older versions of the page, or typed into the address), the encoding of the
// picture in the address, the examples, and the app's rules for random and added circles.

import { circlesError, MAX_CIRCLES, MIN_CIRCLES, type Circles } from "./model";
import type { ColorMode } from "./color";

export interface SpiroSettings {
  radii: number[];
  /** speeds[0] is unused: circle 0 is fixed. */
  speeds: number[];
  /** Rotation offset formulas in turns, one per circle; offsets[0] is unused. */
  offsets: string[];
  /** The tracer's distance from the last center, as a multiple of the last radius (a formula). */
  tracer: string;
  mode: "trace" | "animate";
  /** Steps drawn per animation frame in Trace mode. */
  drawSpeed: number;
  showCircles: boolean;
  showRadius: boolean;
  showCenters: boolean;
  stroke: "ribbon" | "dots";
  width: string;
  colorMode: ColorMode;
  channels: [string, string, string];
  alpha: string;
  /** Frames per loop of the animation. */
  frames: number;
  fps: number;
  keepFrames: boolean;
  size: string;
  zoom: number;
  centerX: number;
  centerY: number;
  rotation: string;
  background: string;
}

/** Picture sizes in pixels (width, height). */
export const SIZE_PRESETS: Record<string, [number, number]> = {
  "1080x1080": [1080, 1080],
  "1920x1080": [1920, 1080],
  "1080x1920": [1080, 1920],
  "1080x1350": [1080, 1350],
  "540x540": [540, 540],
};

export const DRAW_SPEED_RANGE: [number, number] = [1, 5000];
export const FRAMES_RANGE: [number, number] = [2, 600];
export const FPS_RANGE: [number, number] = [5, 60];
export const ZOOM_RANGE: [number, number] = [0.5, 2];

export const DEFAULT_SETTINGS: SpiroSettings = {
  radii: [12, 7, 3],
  speeds: [0, 1, 3],
  offsets: ["0", "0", "0"],
  tracer: "1",
  mode: "trace",
  drawSpeed: 60,
  showCircles: true,
  showRadius: true,
  showCenters: false,
  stroke: "ribbon",
  width: "0.4 + 0.8*speed",
  colorMode: "hsb",
  channels: ["direction", "0.75", "1"],
  alpha: "0.8",
  frames: 50,
  fps: 30,
  keepFrames: false,
  size: "1080x1080",
  zoom: 0.95,
  centerX: 0.5,
  centerY: 0.5,
  rotation: "0",
  background: "#000000",
};

/** The settings that change the picture: these go in the address, and examples set them. */
const PICTURE_KEYS = [
  "radii", "speeds", "offsets", "tracer", "mode", "stroke", "width", "colorMode", "channels", "alpha",
  "frames", "keepFrames", "size", "zoom", "centerX", "centerY", "rotation", "background",
] as const satisfies readonly (keyof SpiroSettings)[];

// ⋘──────── Validation ────────⋙

const isFormula = (v: unknown): v is string => typeof v === "string" && v.length <= 300;
const clamp = (v: number, [lo, hi]: [number, number]) => Math.min(hi, Math.max(lo, v));

/** `raw` as settings, with each field that is missing or invalid replaced by its default. */
export function decodeSettings(raw: unknown): SpiroSettings {
  const d = DEFAULT_SETTINGS;
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const number = (v: unknown, fallback: number, range: [number, number], integer = false) => {
    const n = typeof v === "string" && v.trim() !== "" ? Number(v) : v;
    if (typeof n !== "number" || !Number.isFinite(n)) return fallback;
    return clamp(integer ? Math.round(n) : n, range);
  };
  const choice = <T extends string>(v: unknown, options: readonly T[], fallback: T): T =>
    options.includes(v as T) ? (v as T) : fallback;
  const bool = (v: unknown, fallback: boolean) => (typeof v === "boolean" ? v : fallback);

  let radii = [...d.radii], speeds = [...d.speeds];
  if (Array.isArray(r.radii) && Array.isArray(r.speeds)) {
    const c: Circles = { radii: r.radii.map(Number), speeds: [0, ...r.speeds.slice(1).map(Number)] };
    if (r.radii.every(v => typeof v === "number") && r.speeds.length === r.radii.length && circlesError(c) === null) {
      ({ radii, speeds } = c);
    }
  }
  const rawOffsets = Array.isArray(r.offsets) ? r.offsets : [];
  const offsets = radii.map((_, i) => (isFormula(rawOffsets[i]) ? rawOffsets[i] as string : "0"));
  const rawChannels = Array.isArray(r.channels) && r.channels.length === 3 && r.channels.every(isFormula)
    ? r.channels as [string, string, string] : d.channels;

  return {
    radii, speeds, offsets,
    tracer: isFormula(r.tracer) ? r.tracer : d.tracer,
    mode: choice(r.mode, ["trace", "animate"] as const, d.mode),
    drawSpeed: number(r.drawSpeed, d.drawSpeed, DRAW_SPEED_RANGE, true),
    showCircles: bool(r.showCircles, d.showCircles),
    showRadius: bool(r.showRadius, d.showRadius),
    showCenters: bool(r.showCenters, d.showCenters),
    stroke: choice(r.stroke, ["ribbon", "dots"] as const, d.stroke),
    width: isFormula(r.width) ? r.width : d.width,
    colorMode: choice(r.colorMode, ["hsb", "rgb"] as const, d.colorMode),
    channels: [...rawChannels],
    alpha: isFormula(r.alpha) ? r.alpha : d.alpha,
    frames: number(r.frames, d.frames, FRAMES_RANGE, true),
    fps: number(r.fps, d.fps, FPS_RANGE, true),
    keepFrames: bool(r.keepFrames, d.keepFrames),
    size: typeof r.size === "string" && r.size in SIZE_PRESETS ? r.size : d.size,
    zoom: number(r.zoom, d.zoom, ZOOM_RANGE),
    centerX: number(r.centerX, d.centerX, [0, 1]),
    centerY: number(r.centerY, d.centerY, [0, 1]),
    rotation: isFormula(r.rotation) ? r.rotation : d.rotation,
    background: typeof r.background === "string" && /^#[0-9a-f]{6}$/i.test(r.background) ? r.background.toLowerCase() : d.background,
  };
}

// ⋘──────── The address ────────⋙
// Short names for the picture's settings. Formulas are percent-encoded, so lists of formulas can
// be joined with commas.

const QUERY_NAMES: Record<(typeof PICTURE_KEYS)[number], string> = {
  radii: "r", speeds: "v", offsets: "o", tracer: "k", mode: "m", stroke: "st", width: "w", colorMode: "cm",
  channels: "c", alpha: "a", frames: "n", keepFrames: "kf", size: "sz", zoom: "z", centerX: "cx", centerY: "cy",
  rotation: "rot", background: "bg",
};

/** The address's parameters for the settings that change the picture and differ from the defaults. */
export function encodeQuery(s: SpiroSettings): string[] {
  const parts: string[] = [];
  const differs = (key: (typeof PICTURE_KEYS)[number]) => JSON.stringify(s[key]) !== JSON.stringify(DEFAULT_SETTINGS[key]);
  const list = (items: readonly (string | number)[]) => items.map(v => encodeURIComponent(String(v))).join(",");
  // The circles go together, since they are only valid together.
  const circlesDiffer = differs("radii") || differs("speeds") || differs("offsets");
  for (const key of PICTURE_KEYS) {
    const isCircles = key === "radii" || key === "speeds" || key === "offsets";
    if (isCircles ? !circlesDiffer : !differs(key)) continue;
    const name = QUERY_NAMES[key];
    const value = s[key];
    if (key === "speeds") parts.push(`${name}=${list(s.speeds.slice(1))}`);
    else if (Array.isArray(value)) parts.push(`${name}=${list(value)}`);
    else if (typeof value === "boolean") parts.push(`${name}=${value ? 1 : 0}`);
    else if (key === "background") parts.push(`${name}=${s.background.slice(1)}`);
    else parts.push(`${name}=${encodeURIComponent(String(value))}`);
  }
  return parts;
}

/** The names of the address's parameters for the picture. */
export const QUERY_KEYS: readonly string[] = Object.values(QUERY_NAMES);

/**
 * The settings to start with: `saved`, or, if the address `search` names part of a picture, that
 * picture (the rest of it from the defaults, since the address leaves defaults out) with the saved
 * viewing settings.
 */
export function settingsFromAddress(saved: SpiroSettings, search: string): SpiroSettings {
  const raw = queryToRaw(search);
  if (Object.keys(raw).length === 0) return saved;
  const picture: Record<string, unknown> = {};
  for (const key of PICTURE_KEYS) picture[key] = DEFAULT_SETTINGS[key];
  return decodeSettings({ ...saved, ...picture, ...raw });
}

/** The settings named in the address `search` (raw: pass them through decodeSettings). */
export function queryToRaw(search: string): Record<string, unknown> {
  const raw: Record<string, unknown> = {};
  const byName = new Map(Object.entries(QUERY_NAMES).map(([key, name]) => [name, key]));
  for (const part of search.replace(/^\?/, "").split("&")) {
    const [name, value = ""] = part.split("=");
    const key = byName.get(name);
    if (!key) continue;
    const items = () => value.split(",").map(decodeURIComponent);
    switch (key) {
      case "radii": raw.radii = items().map(Number); break;
      case "speeds": raw.speeds = [0, ...items().map(Number)]; break;
      case "offsets": case "channels": raw[key] = items(); break;
      case "keepFrames": raw.keepFrames = value === "1"; break;
      case "background": raw.background = `#${value}`; break;
      case "frames": case "zoom": case "centerX": case "centerY": raw[key] = Number(decodeURIComponent(value)); break;
      default: raw[key] = decodeURIComponent(value);
    }
  }
  return raw;
}

// ⋘──────── Examples ────────⋙

export interface Example {
  group: string;
  name: string;
  settings: Partial<SpiroSettings>;
}

/** `current` with the picture's settings replaced by the example's (and the rest of the picture reset). */
export function withExample(current: SpiroSettings, example: Example): SpiroSettings {
  const picture: Partial<SpiroSettings> = {};
  for (const key of PICTURE_KEYS) (picture as Record<string, unknown>)[key] = DEFAULT_SETTINGS[key];
  // The picture size is the reader's choice for their screen or video, so it is kept.
  return decodeSettings({ ...current, ...picture, size: current.size, ...example.settings });
}

export const EXAMPLES: Example[] = [
  { group: "Pictures", name: "Three circles", settings: {} },
  { group: "Pictures", name: "A classic spirograph", settings: { radii: [8, 5], speeds: [0, 1], offsets: ["0", "0"], tracer: "0.8" } },
  { group: "Pictures", name: "Rolling outside", settings: { radii: [5, -2], speeds: [0, 1], offsets: ["0", "0"] } },
  { group: "Pictures", name: "Four circles", settings: { radii: [12, 8, 5, 2], speeds: [0, 2, 3, -4], offsets: ["0", "0", "0", "0"] } },
  { group: "Pictures", name: "Wide where fast", settings: { radii: [9, 4, 1], speeds: [0, 1, 2], offsets: ["0", "0", "0"], width: "0.2 + 3*speed^2" } },
  { group: "Pictures", name: "A rainbow along the curve", settings: { radii: [7, 3, 1], speeds: [0, -1, 3], offsets: ["0", "0", "0"], channels: ["time", "0.8", "1"] } },
  { group: "Pictures", name: "Red where fast (the app's style)", settings: { radii: [10, 3, 1], speeds: [0, 1, -1], offsets: ["0", "0", "0"], width: "1", channels: ["1", "speed", "1"], alpha: "1" } },
  { group: "Pictures", name: "Dots far apart where fast", settings: { radii: [8, -3], speeds: [0, 1], offsets: ["0", "0"], tracer: "1.5", stroke: "dots", width: "0.8", channels: ["polarAngle", "0.8", "1"], alpha: "0.9" } },
  { group: "Animations", name: "A turning circle", settings: { mode: "animate", radii: [12, 7, 3], speeds: [0, 1, 3], offsets: ["0", "0", "frame"] } },
  { group: "Animations", name: "The pen moves in and out", settings: { mode: "animate", radii: [9, 4, 1], speeds: [0, 1, 2], offsets: ["0", "0", "0"], tracer: "0.5 + ncos(frame)" } },
  { group: "Animations", name: "Spinning", settings: { mode: "animate", radii: [8, -3], speeds: [0, 1], offsets: ["0", "0"], rotation: "frame/4", channels: ["direction + frame", "0.75", "1"] } },
];

// ⋘──────── Random and added circles (the app's rules) ────────⋙

/** Random circles, as the app made them: radii and speeds from −5 to 5, nonzero, with radii unlike their neighbors'. */
export function randomCircles(count: number, rand: () => number): Circles {
  const nonzero = () => {
    let v = 0;
    while (v === 0) v = Math.floor(rand() * 11) - 5;
    return v;
  };
  const radii: number[] = [], speeds: number[] = [0];
  for (let i = 0; i < count; i++) {
    let r = nonzero();
    while (i > 0 && r === radii[i - 1]) r = nonzero();
    radii.push(r);
    if (i > 0) speeds.push(nonzero());
  }
  return { radii, speeds };
}

/** `s` with one more circle: one larger than the last circle's radius, with its speed's size (the app's rule). */
export function addCircle(s: SpiroSettings): SpiroSettings {
  if (s.radii.length >= MAX_CIRCLES) return s;
  const last = s.radii.length - 1;
  return {
    ...s,
    radii: [...s.radii, Math.abs(s.radii[last]) + 1],
    speeds: [...s.speeds, Math.abs(s.speeds[last]) || 1],
    offsets: [...s.offsets, "0"],
  };
}

/** `s` without its last circle, keeping at least two. */
export function removeCircle(s: SpiroSettings): SpiroSettings {
  if (s.radii.length <= MIN_CIRCLES) return s;
  return { ...s, radii: s.radii.slice(0, -1), speeds: s.speeds.slice(0, -1), offsets: s.offsets.slice(0, -1) };
}
