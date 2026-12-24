// ╭───────────────────────────────────────────────────────────────╮
// │                Stroke colors from four channels               │
// ╰───────────────────────────────────────────────────────────────╯
// The app computed each step's color from four formulas: hue, saturation, and brightness (HSB) or
// red, green, and blue (RGB), and alpha (opacity), each from 0 to 1. HSB follows Java's
// Color.HSBtoRGB, where the hue wraps around (1.2 is the same as 0.2); RGB and alpha follow the
// app's ColorUtils.rgba, which truncates 255 · value. Values outside [0, 1] are clamped, and NaN
// counts as 0.

export type ColorMode = "hsb" | "rgb";

const clamp01 = (v: number) => (v > 0 ? (v < 1 ? v : 1) : 0); // NaN → 0
const to255 = (v: number) => Math.floor(clamp01(v) * 255);
const alphaText = (a: number) => String(+(to255(a) / 255).toFixed(3));

/** A CSS color, "rgba(r,g,b,a)", for the channels' values. */
export function colorFromChannels(mode: ColorMode, c1: number, c2: number, c3: number, alpha: number): string {
  if (mode === "rgb") return `rgba(${to255(c1)},${to255(c2)},${to255(c3)},${alphaText(alpha)})`;
  const [r, g, b] = hsbToRgb(Number.isFinite(c1) ? c1 : 0, clamp01(c2), clamp01(c3));
  return `rgba(${r},${g},${b},${alphaText(alpha)})`;
}

/** Java's Color.HSBtoRGB: the channels as integers from 0 to 255. */
function hsbToRgb(hue: number, saturation: number, brightness: number): [number, number, number] {
  const round = (v: number) => Math.floor(v * 255 + 0.5);
  if (saturation === 0) {
    const v = round(brightness);
    return [v, v, v];
  }
  const h = (hue - Math.floor(hue)) * 6;
  const f = h - Math.floor(h);
  const p = brightness * (1 - saturation);
  const q = brightness * (1 - saturation * f);
  const t = brightness * (1 - saturation * (1 - f));
  switch (Math.floor(h)) {
    case 0: return [round(brightness), round(t), round(p)];
    case 1: return [round(q), round(brightness), round(p)];
    case 2: return [round(p), round(brightness), round(t)];
    case 3: return [round(p), round(q), round(brightness)];
    case 4: return [round(t), round(p), round(brightness)];
    default: return [round(brightness), round(p), round(q)];
  }
}
