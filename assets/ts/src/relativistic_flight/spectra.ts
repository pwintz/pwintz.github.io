// Colors of light with a whole spectrum, Doppler shifted. Light from a source at rest reaches an
// observer with Doppler factor D (observed / emitted frequency) with every wavelength divided by D,
// so light from outside the visible range (ultraviolet or infrared) can be shifted into it. The
// specific intensity I_ν / ν³ is the same for every observer, so the spectrum per unit wavelength
// that the observer sees is I′_λ(λ) = D⁵ I_λ(Dλ), and a narrow emission line of total intensity F
// at λ₀ is seen at λ₀/D with total intensity D⁴F.

/** A narrow emission line at `lambda` nm, with total intensity `strength`. */
export interface Line {
  lambda: number;
  strength: number;
}

/** The continuous glow of a blackbody at temperature T (K), with total intensity `strength`. */
export interface Continuum {
  T: number;
  strength: number;
}

/** The light a source emits: its emission lines and its continuous glow. */
export interface Spectrum {
  lines: Line[];
  continua: Continuum[];
}

/** One lobe of the fit to the CIE 1931 color matching functions: a Gaussian with different widths
 *  on its two sides. */
function lobe(l: number, mu: number, below: number, above: number): number {
  const t = (l - mu) / (l < mu ? below : above);
  return Math.exp(-0.5 * t * t);
}

/** The CIE 1931 color matching functions x̄, ȳ, z̄ at wavelength l (nm), with the multi-lobe fit of
 *  Wyman, Sloan, and Shirley (2013). */
export function cieXYZ(l: number): [number, number, number] {
  return [
    1.056 * lobe(l, 599.8, 37.9, 31.0) + 0.362 * lobe(l, 442.0, 16.0, 26.7) - 0.065 * lobe(l, 501.1, 20.4, 26.2),
    0.821 * lobe(l, 568.8, 46.9, 40.5) + 0.286 * lobe(l, 530.9, 16.3, 31.1),
    1.217 * lobe(l, 437.0, 11.8, 36.0) + 0.681 * lobe(l, 459.0, 26.0, 13.8),
  ];
}

/** Second radiation constant hc/k, in nm·K. */
const C2 = 1.4388e7;

/** A blackbody's spectrum per nm at l (nm), as a fraction of its total: it integrates to 1. */
export function planckFraction(l: number, T: number): number {
  const x = C2 / (l * T);
  if (x > 700) return 0;
  return ((15 / Math.PI ** 4) * (C2 / T) ** 4) / (l ** 5 * Math.expm1(x));
}

/** The visible range the color matching functions are summed over, and the step, in nm. */
const VISIBLE_MIN = 360;
const VISIBLE_MAX = 830;
const VISIBLE_STEP = 5;
const GRID = Array.from({ length: (VISIBLE_MAX - VISIBLE_MIN) / VISIBLE_STEP + 1 }, (_, i) => VISIBLE_MIN + i * VISIBLE_STEP);
const GRID_CMF = GRID.map(cieXYZ);

/** The CIE XYZ color of a spectrum seen with Doppler factor D. */
export function observedXYZ(spectrum: Spectrum, D: number): [number, number, number] {
  const xyz: [number, number, number] = [0, 0, 0];
  const d4 = D ** 4;
  for (const line of spectrum.lines) {
    const l = line.lambda / D;
    if (l < VISIBLE_MIN || l > VISIBLE_MAX) continue;
    const cmf = cieXYZ(l);
    for (let c = 0; c < 3; c++) xyz[c] += d4 * line.strength * cmf[c];
  }
  const d5 = D ** 5;
  for (const cont of spectrum.continua) {
    GRID.forEach((l, i) => {
      const s = d5 * cont.strength * planckFraction(D * l, cont.T) * VISIBLE_STEP;
      if (s === 0) return;
      for (let c = 0; c < 3; c++) xyz[c] += s * GRID_CMF[i][c];
    });
  }
  return xyz;
}

/** The sRGB color (0–255 per channel, with the brightest channel 255) of a CIE XYZ color. A color
 *  outside what a screen can show is moved toward white until it can be shown. */
export function xyzToRGB([X, Y, Z]: [number, number, number]): [number, number, number] {
  let r = 3.2406 * X - 1.5372 * Y - 0.4986 * Z;
  let g = -0.9689 * X + 1.8758 * Y + 0.0415 * Z;
  let b = 0.0557 * X - 0.204 * Y + 1.057 * Z;
  const low = Math.min(r, g, b);
  if (low < 0) {
    r -= low;
    g -= low;
    b -= low;
  }
  const high = Math.max(r, g, b);
  if (!(high > 0)) return [0, 0, 0];
  const encode = (c: number) => {
    const v = c / high;
    return 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
  };
  return [encode(r), encode(g), encode(b)];
}

/**
 * Colors and brightnesses of several spectra (its rows) over a range of Doppler factors, worked out
 * beforehand so they can be looked up quickly. Each row holds, for `size` values of D spaced evenly
 * in log₁₀ D from `logMin` to `logMax`, the color (0–255 per channel) and the brightness relative to
 * the spectrum's brightness at rest (D = 1), at most `maxBrightness`.
 */
export class SpectrumTable {
  /** Row by row, r, g, b, brightness for each D. */
  readonly data: Float32Array;

  constructor(readonly rows: Spectrum[], readonly logMin: number, readonly logMax: number, readonly size: number,
              readonly maxBrightness: number) {
    this.data = new Float32Array(rows.length * size * 4);
    rows.forEach((spectrum, row) => {
      const rest = observedXYZ(spectrum, 1)[1];
      for (let i = 0; i < size; i++) {
        const D = 10 ** (logMin + ((logMax - logMin) * i) / (size - 1));
        const xyz = observedXYZ(spectrum, D);
        const o = (row * size + i) * 4;
        this.data.set(xyzToRGB(xyz), o);
        this.data[o + 3] = rest > 0 ? Math.min(maxBrightness, xyz[1] / rest) : 0;
      }
    });
  }

  /**
   * The color and brightness at row `row` (which may fall between rows, to blend two of them) and
   * Doppler factor D, blended between the values around it, into out as [r, g, b, brightness].
   */
  light(row: number, D: number, out: number[]): void {
    const x = Math.min(this.size - 1, Math.max(0, ((Math.log10(D) - this.logMin) / (this.logMax - this.logMin)) * (this.size - 1)));
    const y = Math.min(this.rows.length - 1, Math.max(0, row));
    const i = Math.min(this.size - 2, Math.floor(x));
    const j = Math.min(this.rows.length - 2, Math.floor(y));
    const fx = x - i;
    const fy = this.rows.length > 1 ? y - j : 0;
    const j0 = Math.max(0, j);
    const j1 = Math.min(this.rows.length - 1, j0 + 1);
    for (let c = 0; c < 4; c++) {
      const at = (jj: number, ii: number) => this.data[(jj * this.size + ii) * 4 + c];
      const top = at(j0, i) + (at(j0, i + 1) - at(j0, i)) * fx;
      const bottom = at(j1, i) + (at(j1, i + 1) - at(j1, i)) * fx;
      out[c] = top + (bottom - top) * fy;
    }
  }
}
