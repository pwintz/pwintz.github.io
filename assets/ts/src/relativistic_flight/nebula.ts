// The gas of a nebula: a still cloud of glowing gas, gentle currents that churn it, and the swirling
// wake that a ship stirs up as it flies through.
//
// Positions in the gas are handled in three steps. A point x in the rest frame is first moved by the
// gentle currents (see AmbientFlow) to a point q. The wake (see NebulaWake) records, for each q, how
// far the gas there has been carried by the ship's eddies, so the gas at q came from m = q − D(q).
// The still cloud (see NebulaCloud) gives the gas's brightness and color at m.

import { seededRandom } from "./physics";

/** A rectangle in the rest frame, in world units. */
export interface Bounds {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
}

const smooth = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

/** Smoothly rises from 0 at a to 1 at b. */
export function smoothstep(a: number, b: number, x: number): number {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

/**
 * Smooth random values between 0 and 1 on a w × h grid: the sum of value noise with the given
 * periods (in grid cells), each weighted by `falloff` to the power of its place in the list, scaled
 * to run from 0 to 1 on average. Value noise picks a random value at every point of a lattice with
 * spacing `period` and blends between them with a smooth curve. With `wrap`, the noise repeats
 * across the grid's edges, so the grid can be tiled; then w and h must be multiples of every period.
 */
export function fractalNoise(w: number, h: number, periods: number[], falloff: number, random: () => number,
                             wrap = false): Float32Array {
  const out = new Float32Array(w * h);
  let total = 0;
  periods.forEach((period, k) => {
    const weight = falloff ** k;
    total += weight;
    const lw = wrap ? Math.round(w / period) : Math.ceil(w / period) + 2;
    const lh = wrap ? Math.round(h / period) : Math.ceil(h / period) + 2;
    const lattice = new Float32Array(lw * lh);
    for (let n = 0; n < lattice.length; n++) lattice[n] = random();
    // Offset each octave so that the lattices of different octaves don't line up.
    const ox = wrap ? 0 : random() * period;
    const oy = wrap ? 0 : random() * period;
    const fx = new Float32Array(w);
    const ix0 = new Int32Array(w);
    const ix1 = new Int32Array(w);
    for (let i = 0; i < w; i++) {
      const x = (i + ox) / period;
      const a = Math.floor(x);
      fx[i] = smooth(x - a);
      ix0[i] = wrap ? a % lw : a;
      ix1[i] = wrap ? (a + 1) % lw : a + 1;
    }
    for (let j = 0; j < h; j++) {
      const y = (j + oy) / period;
      const jy = Math.floor(y);
      const fy = smooth(y - jy);
      const row0 = (wrap ? jy % lh : jy) * lw;
      const row1 = (wrap ? (jy + 1) % lh : jy + 1) * lw;
      const base = j * w;
      for (let i = 0; i < w; i++) {
        const a = ix0[i];
        const b = ix1[i];
        const f = fx[i];
        const top = lattice[row0 + a] + (lattice[row0 + b] - lattice[row0 + a]) * f;
        const bottom = lattice[row1 + a] + (lattice[row1 + b] - lattice[row1 + a]) * f;
        out[base + i] += weight * (top + (bottom - top) * fy);
      }
    }
  });
  // Sums of several random values bunch up around the middle; stretch them back out around 0.5.
  const spread = 1.6;
  for (let n = 0; n < out.length; n++) out[n] = Math.min(1, Math.max(0, 0.5 + (out[n] / total - 0.5) * spread));
  return out;
}

/** The value of a w × h grid at (u, v), in grid cells, blended between the grid points around it,
 *  and clamped to the grid's edges. */
function bilinear(grid: Float32Array, w: number, h: number, u: number, v: number): number {
  const x = Math.min(w - 1.001, Math.max(0, u));
  const y = Math.min(h - 1.001, Math.max(0, v));
  const i = Math.floor(x);
  const j = Math.floor(y);
  const fx = x - i;
  const fy = y - j;
  const k = j * w + i;
  const top = grid[k] + (grid[k + 1] - grid[k]) * fx;
  const bottom = grid[k + w] + (grid[k + w + 1] - grid[k + w]) * fx;
  return top + (bottom - top) * fy;
}

/** Halves a grid's resolution by averaging 2 × 2 blocks. With `weights`, each value is weighted by
 *  the matching weight (and the weights themselves must be halved separately). */
function halve(grid: Float32Array, w: number, h: number, weights?: Float32Array): Float32Array {
  const nw = Math.ceil(w / 2);
  const nh = Math.ceil(h / 2);
  const out = new Float32Array(nw * nh);
  for (let j = 0; j < nh; j++) {
    for (let i = 0; i < nw; i++) {
      let sum = 0;
      let weight = 0;
      for (let b = 0; b < 2; b++) {
        for (let a = 0; a < 2; a++) {
          const k = Math.min(h - 1, 2 * j + b) * w + Math.min(w - 1, 2 * i + a);
          const wt = weights ? weights[k] : 1;
          sum += wt * grid[k];
          weight += wt;
        }
      }
      out[j * nw + i] = weight > 0 ? sum / weight : 0;
    }
  }
  return out;
}

/**
 * Blurs a w × h grid with a box of 2·radius + 1 cells, three times over, which is close to a
 * Gaussian blur with a standard deviation of about `radius` cells. Near the edges, each box averages
 * only the cells inside the grid.
 */
export function blur(grid: Float32Array, w: number, h: number, radius: number): Float32Array {
  const r = Math.max(0, Math.round(radius));
  let a = Float32Array.from(grid);
  if (r === 0) return a;
  let b = new Float32Array(w * h);
  // One pass of the box along a line of `count` cells, from `start`, `stride` cells apart.
  const pass = (src: Float32Array, dst: Float32Array, start: number, stride: number, count: number) => {
    let sum = 0;
    let lo = 0;
    let hi = Math.min(count - 1, r);
    for (let k = lo; k <= hi; k++) sum += src[start + k * stride];
    for (let k = 0; k < count; k++) {
      dst[start + k * stride] = sum / (hi - lo + 1);
      if (k + r + 1 < count) sum += src[start + (k + r + 1) * stride], hi++;
      if (k - r >= 0) sum -= src[start + (k - r) * stride], lo++;
    }
  };
  for (let round = 0; round < 3; round++) {
    for (let j = 0; j < h; j++) pass(a, b, j * w, 1, w);
    [a, b] = [b, a];
    for (let i = 0; i < w; i++) pass(a, b, i, w, h);
    [a, b] = [b, a];
  }
  return a;
}

/** How far the colors of a NebulaCloud's gas blend into each other, in world units: the mix of warm
 *  clouds and cool glow, and the tone of each, change smoothly over about this distance, so the gas
 *  shades from one color into the next instead of breaking into patches of single colors. */
const COLOR_BLEND = 250;

/** How brightly the faint haze glows in the cavities of a NebulaCloud that the cool glow leaves
 *  empty, as a fraction of the glow. */
const HAZE = 0.35;

/** How far a NebulaCloud looks toward its central star cluster to decide whether a point on a cloud
 *  faces the cluster (lit) or faces away (in shadow). */
const LIGHT_REACH = 220;

/** One level of a NebulaCloud's texture, with texels `texel` world units across. */
export interface CloudLevel {
  w: number;
  h: number;
  texel: number;
  /** Brightness of the warm dusty clouds (gold to orange), and of the cool glow (blue-green to green)
   *  that fills the cavities between them, each from 0 up to about 1. */
  warm: Float32Array;
  cool: Float32Array;
  /** The color of each, from 0 to 1: for the warm clouds, gold (0) to orange-red (1), and for the
   *  cool glow, cyan (0) to green (1). */
  warmTone: Float32Array;
  coolTone: Float32Array;
}

/** The gas of a NebulaCloud at a point (see CloudLevel). */
export interface CloudSample {
  warm: number;
  cool: number;
  warmTone: number;
  coolTone: number;
}

/** One level of a NebulaCloud's fine detail, which repeats every `w` texels. */
interface DetailLevel {
  w: number;
  texel: number;
  value: Float32Array;
}

/**
 * How much of each of the GAS_KINDS kinds of gas mixed into a NebulaCloud's cool glow there is, over
 * the cloud, on a grid with texels `texel` world units across: `GAS_KINDS` values per texel. Each
 * is from 0 to 2, and 1 on average, and each kind is spread out on its own, so the kinds overlap in
 * different proportions from place to place.
 */
export interface GasMix {
  w: number;
  h: number;
  texel: number;
  data: Float32Array;
}

/** The number of kinds of gas in a NebulaCloud's GasMix. */
export const GAS_KINDS = 4;
/** Texel size, in world units, of a cloud's GasMix. The proportions change over hundreds of units,
 *  so a coarse grid holds them. */
const MIX_TEXEL = 64;

/** Side, in texels, and texel size, in world units, of the finest level of a cloud's fine detail. */
const DETAIL_SIZE = 256;
const DETAIL_TEXEL = 4;

/**
 * The still cloud of a nebula: its brightness and color over a rectangle, fading out toward the
 * edges, and zero outside it. The texture is stored at several resolutions, each half the one before,
 * so that a view zoomed out (or stretched by the Lorentz transformation) can read a smoothed version
 * instead of picking out single texels, which would flicker as the view moves. Detail finer than
 * the texture comes from a small tile of fine noise, repeated across the cloud, that brightens and
 * darkens the gas.
 */
export class NebulaCloud {
  readonly levels: CloudLevel[] = [];
  private readonly detail: DetailLevel[] = [];
  readonly mix: GasMix;

  /**
   * Makes the cloud over `bounds`, with texels `texel` units across. The gas is brightest over
   * `core` and fades out over `fade` units outside it.
   */
  constructor(readonly bounds: Bounds, texel: number, core: Bounds, fade: number, seed = 7) {
    const random = seededRandom(seed);
    const w = Math.ceil((bounds.maxX - bounds.minX) / texel);
    const h = Math.ceil((bounds.maxY - bounds.minY) / texel);
    const cells = (units: number) => units / texel;
    // Billowing clouds, from a few thousand units across down to a few dozen.
    const clouds = fractalNoise(w, h, [3200, 1600, 800, 400, 200, 100, 50].map(cells), 0.7, random);
    // Thin bright filaments, where a second noise crosses its middle value.
    const strands = fractalNoise(w, h, [1400, 700, 350, 175, 90].map(cells), 0.55, random);
    // Dark lanes of dust.
    const dust = fractalNoise(w, h, [1100, 550, 275, 140].map(cells), 0.6, random);
    // Which cavities between the clouds glow, and the colors of the clouds and of the glow.
    const cavities = fractalNoise(w, h, [3000, 1500, 750, 375].map(cells), 0.5, random);
    // Knots and veils within the glow, so it isn't one flat wash.
    const veils = fractalNoise(w, h, [900, 450, 225, 110].map(cells), 0.7, random);
    const warmHue = fractalNoise(w, h, [3500, 1700, 850].map(cells), 0.5, random);
    const coolHue = fractalNoise(w, h, [2500, 1200, 600].map(cells), 0.5, random);
    // The clouds and filaments are read through a smooth random warp, which twists them into the
    // curling shapes of real nebulae and hides the square lattices the noise is made on.
    const warpX = fractalNoise(w, h, [2000, 1000, 500].map(cells), 0.5, random);
    const warpY = fractalNoise(w, h, [2000, 1000, 500].map(cells), 0.5, random);
    const warpAmount = cells(900);
    // The nebula's ragged edge, with lobes and fingers of gas of many sizes. This noise has its own
    // random numbers, so the rest of the cloud is the same as without it.
    const edge = fractalNoise(w, h, [3000, 1500, 750, 375].map(cells), 0.75, seededRandom(seed + 1));
    const envelopes = new Float32Array(w * h);
    // How much of the sky the clouds cover, from 0 to 1. The clouds and filaments are read through
    // the warp.
    const cover = new Float32Array(w * h);
    const wisps = new Float32Array(w * h);
    for (let j = 0; j < h; j++) {
      for (let i = 0; i < w; i++) {
        const n = j * w + i;
        // How far outside the core the point is, as a fraction of `fade`, read through the warp (at
        // twice its strength) so the edge curls. The gas thins out with it, more slowly in some
        // places than others, so it ends in a ragged edge.
        const x = bounds.minX + (i + 0.5 + 2 * (warpX[n] - 0.5) * warpAmount) * texel;
        const y = bounds.minY + (j + 0.5 + 2 * (warpY[n] - 0.5) * warpAmount) * texel;
        const out = Math.hypot(Math.max(core.minX - x, 0, x - core.maxX), Math.max(core.minY - y, 0, y - core.maxY)) / fade;
        const thick = smoothstep(0.1, 0.6, 1 - out + 0.9 * (edge[n] - 0.5));
        if (thick === 0) continue;
        // The few lobes that reach near `bounds` fade out before reaching them.
        const x0 = bounds.minX + (i + 0.5) * texel;
        const y0 = bounds.minY + (j + 0.5) * texel;
        const plainOut = Math.hypot(Math.max(core.minX - x0, 0, x0 - core.maxX), Math.max(core.minY - y0, 0, y0 - core.maxY)) / fade;
        envelopes[n] = thick * (1 - smoothstep(0.75, 1, plainOut));
        const u = i + (warpX[n] - 0.5) * warpAmount;
        const v = j + (warpY[n] - 0.5) * warpAmount;
        cover[n] = smoothstep(0.3, 0.82, bilinear(clouds, w, h, u, v));
        wisps[n] = (1 - Math.abs(2 * bilinear(strands, w, h, u, v) - 1)) ** 6;
      }
    }
    // The clouds are lit by a cluster of stars at the middle of the core, as in real nebulae: the sides
    // of the clouds that face it glow brightly, while the far sides are in shadow, which gives the
    // clouds their depth. A side faces the cluster where the cover thins toward the cluster.
    const lightX = (core.minX + core.maxX) / 2;
    const lightY = (core.minY + core.maxY) / 2;
    const reach = cells(LIGHT_REACH);
    const warm = new Float32Array(w * h);
    const cool = new Float32Array(w * h);
    const warmTone = new Float32Array(w * h);
    const coolTone = new Float32Array(w * h);
    for (let j = 0; j < h; j++) {
      const y = bounds.minY + (j + 0.5) * texel;
      for (let i = 0; i < w; i++) {
        const n = j * w + i;
        const envelope = envelopes[n];
        if (envelope === 0) continue;
        const x = bounds.minX + (i + 0.5) * texel;
        const toLight = Math.hypot(lightX - x, lightY - y) || 1;
        const c = cover[n];
        const ahead = bilinear(cover, w, h, i + ((lightX - x) / toLight) * reach, j + ((lightY - y) / toLight) * reach);
        const lit = Math.min(1, Math.max(0, 0.5 + 1.8 * (c - ahead)));
        const rim = (4 * c * (1 - c)) ** 2;
        const lane = smoothstep(0.55, 0.78, dust[n]);
        const body = 0.5 * c ** 1.5 + 0.3 * rim * Math.sqrt(c) + 0.4 * wisps[n] * (0.2 + c);
        warm[n] = envelope * body * (0.25 + 1.3 * lit * lit) * (1 - 0.85 * lane);
        // The cool glow fills most of the cavities, fading where the clouds cover them, and a faint
        // haze (HAZE) fills the rest, so few patches of the nebula are empty.
        // Within it, brighter knots and veils and fine filaments, between darker gaps.
        const veil = 0.15 + 1.1 * smoothstep(0.35, 0.85, veils[n]) ** 2 + 0.6 * wisps[n];
        const filled = HAZE + (1 - HAZE) * smoothstep(0.25, 0.6, cavities[n]);
        cool[n] = envelope * 0.85 * (1 - c) ** 1.5 * filled * veil * (1 - 0.6 * lane);
        // The lit sides are gold, and the rest of the clouds range from orange to a dim red-brown.
        warmTone[n] = Math.min(1, 0.6 * smoothstep(0.25, 0.75, warmHue[n]) + 0.6 * (1 - lit));
        // The glow turns green toward the edges of its cavities.
        coolTone[n] = Math.min(1, 0.6 * smoothstep(0.3, 0.7, coolHue[n]) + 0.9 * c);
      }
    }
    // Blend the colors over COLOR_BLEND, leaving the gas's brightness where it was: the mix of warm
    // clouds and cool glow is averaged, weighted by brightness, and so is the tone of each.
    const radius = cells(COLOR_BLEND);
    const total = new Float32Array(w * h);
    const warmToned = new Float32Array(w * h);
    const coolToned = new Float32Array(w * h);
    for (let n = 0; n < w * h; n++) {
      total[n] = warm[n] + cool[n];
      warmToned[n] = warm[n] * warmTone[n];
      coolToned[n] = cool[n] * coolTone[n];
    }
    const [totalB, warmB, coolB, warmTonedB, coolTonedB] =
      [total, warm, cool, warmToned, coolToned].map(grid => blur(grid, w, h, radius));
    // Averages over nearly empty gas are left out: they are mostly rounding error.
    const tiny = 1e-5;
    const ratio = (part: number, whole: number) => Math.min(1, Math.max(0, part / whole));
    for (let n = 0; n < w * h; n++) {
      if (total[n] === 0) continue;
      const coolShare = totalB[n] > tiny ? ratio(coolB[n], totalB[n]) : cool[n] / total[n];
      if (warmB[n] > tiny) warmTone[n] = ratio(warmTonedB[n], warmB[n]);
      if (coolB[n] > tiny) coolTone[n] = ratio(coolTonedB[n], coolB[n]);
      cool[n] = total[n] * coolShare;
      warm[n] = total[n] - cool[n];
    }
    this.levels.push({ w, h, texel, warm, cool, warmTone, coolTone });
    // Each coarser level averages 2 × 2 blocks of the one before. Each color is weighted by how
    // bright it is, so dim gas doesn't wash out the color.
    while (this.levels.length < 10) {
      const prev = this.levels[this.levels.length - 1];
      if (prev.w < 8 || prev.h < 8) break;
      this.levels.push({
        w: Math.ceil(prev.w / 2), h: Math.ceil(prev.h / 2), texel: prev.texel * 2,
        warm: halve(prev.warm, prev.w, prev.h), cool: halve(prev.cool, prev.w, prev.h),
        warmTone: halve(prev.warmTone, prev.w, prev.h, prev.warm),
        coolTone: halve(prev.coolTone, prev.w, prev.h, prev.cool),
      });
    }
    // The fine detail: noise from 64 units across down to 8, around an average of 1.
    const fine = fractalNoise(DETAIL_SIZE, DETAIL_SIZE, [16, 8, 4, 2], 0.7, random, true);
    for (let n = 0; n < fine.length; n++) fine[n] = 0.45 + 1.1 * fine[n];
    this.detail.push({ w: DETAIL_SIZE, texel: DETAIL_TEXEL, value: fine });
    while (this.detail[this.detail.length - 1].w > 4) {
      const prev = this.detail[this.detail.length - 1];
      this.detail.push({ w: prev.w / 2, texel: prev.texel * 2, value: halve(prev.value, prev.w, prev.w) });
    }
    // The kinds of gas, each spread out by its own noise. They have their own random numbers, so the
    // rest of the cloud is the same as without them.
    const mixRandom = seededRandom(seed + 2);
    const mw = Math.ceil((bounds.maxX - bounds.minX) / MIX_TEXEL);
    const mh = Math.ceil((bounds.maxY - bounds.minY) / MIX_TEXEL);
    const data = new Float32Array(mw * mh * GAS_KINDS);
    for (let kind = 0; kind < GAS_KINDS; kind++) {
      const amount = fractalNoise(mw, mh, [2400, 1200, 600, 300].map(u => u / MIX_TEXEL), 0.6, mixRandom);
      // Centered on the noise's own average, so each kind is 1 on average.
      let mean = 0;
      for (let n = 0; n < mw * mh; n++) mean += amount[n] / (mw * mh);
      for (let n = 0; n < mw * mh; n++) data[n * GAS_KINDS + kind] = 2 * smoothstep(mean - 0.2, mean + 0.2, amount[n]);
    }
    this.mix = { w: mw, h: mh, texel: MIX_TEXEL, data };
  }

  /** How much of each kind of gas there is at (x, y) (see GasMix), blended between the texels
   *  around it, into out. Outside the grid, the nearest texels are used. */
  sampleMix(x: number, y: number, out: number[]): void {
    const { w, h, texel, data } = this.mix;
    const u = Math.min(w - 1, Math.max(0, (x - this.bounds.minX) / texel - 0.5));
    const v = Math.min(h - 1, Math.max(0, (y - this.bounds.minY) / texel - 0.5));
    const i = Math.min(w - 2, Math.floor(u));
    const j = Math.min(h - 2, Math.floor(v));
    const fu = u - i;
    const fv = v - j;
    const k = (j * w + i) * GAS_KINDS;
    const k2 = k + w * GAS_KINDS;
    for (let c = 0; c < GAS_KINDS; c++) {
      const top = data[k + c] + (data[k + GAS_KINDS + c] - data[k + c]) * fu;
      const bottom = data[k2 + c] + (data[k2 + GAS_KINDS + c] - data[k2 + c]) * fu;
      out[c] = top + (bottom - top) * fv;
    }
  }

  /** The gas at (x, y) on one level, blended between the texels around it. */
  private sampleLevel(level: CloudLevel, x: number, y: number, out: CloudSample): void {
    const u = (x - this.bounds.minX) / level.texel - 0.5;
    const v = (y - this.bounds.minY) / level.texel - 0.5;
    out.warm = 0;
    out.cool = 0;
    out.warmTone = 0;
    out.coolTone = 0;
    if (!(u > -1 && v > -1 && u < level.w && v < level.h)) return;
    const i = Math.floor(u);
    const j = Math.floor(v);
    const fu = u - i;
    const fv = v - j;
    let wt = 0;
    let ct = 0;
    for (let b = 0; b < 2; b++) {
      const jj = j + b;
      if (jj < 0 || jj >= level.h) continue;
      const wv = b === 0 ? 1 - fv : fv;
      for (let a = 0; a < 2; a++) {
        const ii = i + a;
        if (ii < 0 || ii >= level.w) continue;
        const weight = wv * (a === 0 ? 1 - fu : fu);
        const k = jj * level.w + ii;
        const wk = level.warm[k] * weight;
        const ck = level.cool[k] * weight;
        out.warm += wk;
        out.cool += ck;
        wt += wk * level.warmTone[k];
        ct += ck * level.coolTone[k];
      }
    }
    out.warmTone = out.warm > 0 ? wt / out.warm : 0;
    out.coolTone = out.cool > 0 ? ct / out.cool : 0;
  }

  /** The fine detail at (x, y) on one level: a factor around 1. */
  private detailLevel(level: DetailLevel, x: number, y: number): number {
    const n = level.w;
    const u = x / level.texel - 0.5;
    const v = y / level.texel - 0.5;
    const fi = Math.floor(u);
    const fj = Math.floor(v);
    const fu = u - fi;
    const fv = v - fj;
    const i0 = ((fi % n) + n) % n;
    const j0 = ((fj % n) + n) % n;
    const i1 = (i0 + 1) % n;
    const j1 = (j0 + 1) % n;
    const g = level.value;
    const top = g[j0 * n + i0] + (g[j0 * n + i1] - g[j0 * n + i0]) * fu;
    const bottom = g[j1 * n + i0] + (g[j1 * n + i1] - g[j1 * n + i0]) * fu;
    return top + (bottom - top) * fv;
  }

  private scratch: CloudSample = { warm: 0, cool: 0, warmTone: 0, coolTone: 0 };

  /** The finest level of the fine detail, a tile `w` texels across that repeats, and the number of
   *  coarser levels it is smoothed over before it is left out. */
  get detailTile(): { w: number; texel: number; value: Float32Array; levels: number } {
    const { w, texel, value } = this.detail[0];
    return { w, texel, value, levels: this.detail.length };
  }

  /**
   * The gas at (x, y), smoothed over about `footprint` world units: the size of what one cell of the
   * picture covers. Reading the levels whose texels are about that size, and blending the two levels
   * around it, keeps the picture from flickering or jumping as the view zooms.
   */
  sample(x: number, y: number, footprint: number, out: CloudSample): void {
    const lod = Math.log2(Math.max(1e-9, footprint) / this.levels[0].texel);
    const top = this.levels.length - 1;
    const l = Math.min(top, Math.max(0, lod));
    const l0 = Math.floor(l);
    const f = l - l0;
    this.sampleLevel(this.levels[l0], x, y, out);
    if (f > 0 && l0 < top) {
      const s = this.scratch;
      this.sampleLevel(this.levels[l0 + 1], x, y, s);
      const warm = out.warm * (1 - f) + s.warm * f;
      const cool = out.cool * (1 - f) + s.cool * f;
      out.warmTone = warm > 0 ? (out.warm * out.warmTone * (1 - f) + s.warm * s.warmTone * f) / warm : 0;
      out.coolTone = cool > 0 ? (out.cool * out.coolTone * (1 - f) + s.cool * s.coolTone * f) / cool : 0;
      out.warm = warm;
      out.cool = cool;
    }
    if (out.warm === 0 && out.cool === 0) return;
    // The fine detail, smoothed the same way; once it is smoothed away entirely, it is 1 everywhere.
    const dl = Math.log2(Math.max(1e-9, footprint) / DETAIL_TEXEL);
    const dtop = this.detail.length - 1;
    if (dl >= dtop) return;
    const d = Math.max(0, dl);
    const d0 = Math.floor(d);
    const df = d - d0;
    let detail = this.detailLevel(this.detail[d0], x, y);
    if (df > 0) detail += (this.detailLevel(this.detail[d0 + 1], x, y) - detail) * df;
    out.warm *= detail;
    out.cool *= detail;
  }
}

/**
 * Gentle currents in a nebula: each point of the gas drifts around a small loop, in step with its
 * neighbors, so the cloud slowly churns in place without ever drifting away. The drift is
 * amplitude · (cos(ωt) A(x) + sin(ωt) B(x)), where A and B are smooth random flows that make no gas
 * pile up or thin out (each is the curl of a random stream function).
 */
export class AmbientFlow {
  /** A and B, interleaved: Ax, Ay, Bx, By for each grid point. */
  readonly field: Float32Array;
  readonly w: number;
  readonly h: number;

  constructor(readonly bounds: Bounds, readonly cell: number, readonly amplitude: number, readonly period: number,
              seed = 11) {
    const random = seededRandom(seed);
    this.w = Math.ceil((bounds.maxX - bounds.minX) / cell) + 1;
    this.h = Math.ceil((bounds.maxY - bounds.minY) / cell) + 1;
    const { w, h } = this;
    this.field = new Float32Array(w * h * 4);
    const periods = [2400, 1200, 600].map(p => p / cell);
    for (let c = 0; c < 2; c++) {
      const psi = fractalNoise(w, h, periods, 0.5, random);
      // The curl (∂ψ/∂y, −∂ψ/∂x), by central differences, scaled below so a typical drift is about 1.
      let sum = 0;
      for (let j = 0; j < h; j++) {
        for (let i = 0; i < w; i++) {
          const ip = Math.min(w - 1, i + 1);
          const im = Math.max(0, i - 1);
          const jp = Math.min(h - 1, j + 1);
          const jm = Math.max(0, j - 1);
          const fx = (psi[j * w + ip] - psi[j * w + im]) / (ip - im);
          const fy = (psi[jp * w + i] - psi[jm * w + i]) / (jp - jm);
          const k = (j * w + i) * 4 + 2 * c;
          this.field[k] = fy;
          this.field[k + 1] = -fx;
          sum += fx * fx + fy * fy;
        }
      }
      const rms = Math.sqrt(sum / (w * h)) || 1;
      for (let n = 0; n < w * h; n++) {
        this.field[n * 4 + 2 * c] /= rms;
        this.field[n * 4 + 2 * c + 1] /= rms;
      }
    }
  }

  /** The currents' angular frequency, 2π/period. */
  get rate(): number {
    return (2 * Math.PI) / this.period;
  }

  /** The velocity of the gas at (x, y), with ca and sb as in `driftAt`: the rate of change of the
   *  drift, rate·(−sb·A(x) + ca·B(x)). Written into out. */
  velocityAt(x: number, y: number, ca: number, sb: number, out: { x: number; y: number }): void {
    this.driftAt(x, y, -this.rate * sb, this.rate * ca, out);
  }

  /** How far the gas at (x, y) has drifted from its resting place at time t: written into out. */
  drift(x: number, y: number, t: number, out: { x: number; y: number }): void {
    const phase = (2 * Math.PI * t) / this.period;
    this.driftAt(x, y, this.amplitude * Math.cos(phase), this.amplitude * Math.sin(phase), out);
  }

  /** Like `drift`, with ca = amplitude·cos(ωt) and sb = amplitude·sin(ωt) worked out beforehand. */
  driftAt(x: number, y: number, ca: number, sb: number, out: { x: number; y: number }): void {
    out.x = 0;
    out.y = 0;
    const u = (x - this.bounds.minX) / this.cell;
    const v = (y - this.bounds.minY) / this.cell;
    if (!(u >= 0 && v >= 0 && u < this.w - 1 && v < this.h - 1)) return;
    const i = Math.floor(u);
    const j = Math.floor(v);
    const fu = u - i;
    const fv = v - j;
    const f = this.field;
    const k00 = (j * this.w + i) * 4;
    const k10 = k00 + 4;
    const k01 = k00 + this.w * 4;
    const k11 = k01 + 4;
    const w00 = (1 - fu) * (1 - fv);
    const w10 = fu * (1 - fv);
    const w01 = (1 - fu) * fv;
    const w11 = fu * fv;
    for (let c = 0; c < 2; c++) {
      const ax = w00 * f[k00 + c] + w10 * f[k10 + c] + w01 * f[k01 + c] + w11 * f[k11 + c];
      const bx = w00 * f[k00 + 2 + c] + w10 * f[k10 + 2 + c] + w01 * f[k01 + 2 + c] + w11 * f[k11 + 2 + c];
      const d = ca * ax + sb * bx;
      if (c === 0) out.x = d;
      else out.y = d;
    }
  }
}

/** An eddy in a nebula's wake. */
export interface Vortex {
  x: number;
  y: number;
  /** Width of its core when it is born; it widens as it ages. */
  sigma0: number;
  /** Total angle, in radians, it turns the gas at its center over its life. Positive is from +x toward +y. */
  turn: number;
  age: number;
  life: number;
  /** Seconds since it last turned the gas. */
  wait: number;
}

/** Side, in cells, of the tiles that a NebulaWake marks as changed. */
export const WAKE_TILE = 32;
/** The largest factor the stored glow is scaled up by before it is scaled back down, and the glow
 *  below which it is too faint to see and is set to 0 then. */
const MAX_GLOW_SCALE = 1000;
const MIN_GLOW = 1e-4;

/** How an eddy's core widens: after `age` seconds it is sigma0·√(1 + age/VORTEX_SPREAD_TIME) wide. */
const VORTEX_SPREAD_TIME = 1.5;
/** Seconds between the turns each eddy gives the gas. */
const VORTEX_STEP = 0.03;

/** Width of an eddy's core at its age. */
export function vortexSigma(v: Vortex): number {
  return v.sigma0 * Math.sqrt(1 + v.age / VORTEX_SPREAD_TIME);
}

/**
 * Angular speed of the gas at an eddy's center, in radians per second. It is strongest when the
 * eddy is born and dies away like (1 − age/life)², and, as the core widens, it slows so that the
 * eddy's total spin (angular speed times core area) only fades with that factor. Without the
 * widening, the gas at the center would turn by `turn` over the eddy's life.
 */
export function vortexSpin(v: Vortex): number {
  const u = Math.min(1, v.age / v.life);
  return ((3 * v.turn) / v.life) * (1 - u) ** 2 * (v.sigma0 / vortexSigma(v)) ** 2;
}

/**
 * The velocity, in world units per second, of the gas that a nebula's eddies move, on a grid with a
 * point at the center of each cell. Adding up every eddy at every pixel would take too long, so the
 * velocity is worked out here once a frame (see `update`) and then looked up (see `sample`). The grid
 * is split into square tiles WAKE_TILE cells across, and a tile is marked in `dirty` when its values
 * change, so that a copy of the grid (such as a texture on the GPU) can update only those tiles.
 */
export class WakeMotion {
  readonly w: number;
  readonly h: number;
  readonly vx: Float32Array;
  readonly vy: Float32Array;
  readonly tilesW: number;
  readonly tilesH: number;
  readonly dirty: Uint8Array;
  /** The tiles that may hold velocities other than 0. */
  private readonly used: Uint8Array;
  /** Scratch space for `update`. */
  private columnFactor = new Float64Array(0);

  constructor(readonly bounds: Bounds, readonly cell: number) {
    this.w = Math.ceil((bounds.maxX - bounds.minX) / cell);
    this.h = Math.ceil((bounds.maxY - bounds.minY) / cell);
    this.vx = new Float32Array(this.w * this.h);
    this.vy = new Float32Array(this.w * this.h);
    this.tilesW = Math.ceil(this.w / WAKE_TILE);
    this.tilesH = Math.ceil(this.h / WAKE_TILE);
    this.dirty = new Uint8Array(this.tilesW * this.tilesH).fill(1);
    this.used = new Uint8Array(this.tilesW * this.tilesH);
  }

  /**
   * Works out the velocity of the gas from the eddies, as NebulaWake.velocity does at each grid
   * point. An eddy whose gas moves at most `minSpeed` is left out: its gas is too slow to matter.
   */
  update(vortices: readonly Vortex[], minSpeed = 0): void {
    const { w, tilesW } = this;
    for (let t = 0; t < this.used.length; t++) {
      if (!this.used[t]) continue;
      const ti = t % tilesW;
      const tj = (t - ti) / tilesW;
      const i1 = Math.min(w, (ti + 1) * WAKE_TILE);
      const j1 = Math.min(this.h, (tj + 1) * WAKE_TILE);
      for (let j = tj * WAKE_TILE; j < j1; j++) {
        this.vx.fill(0, j * w + ti * WAKE_TILE, j * w + i1);
        this.vy.fill(0, j * w + ti * WAKE_TILE, j * w + i1);
      }
      this.used[t] = 0;
      this.dirty[t] = 1;
    }
    for (const v of vortices) {
      const s = vortexSigma(v);
      const spin = vortexSpin(v);
      // The gas moves fastest at s/√2 from the center, at spin·s·e^(−1/2)/√2.
      if (Math.abs(spin) * s * 0.4289 <= minSpeed) continue;
      const reach = 3 * s;
      const i0 = Math.max(0, Math.floor((v.x - reach - this.bounds.minX) / this.cell));
      const i1 = Math.min(w - 1, Math.floor((v.x + reach - this.bounds.minX) / this.cell));
      const j0 = Math.max(0, Math.floor((v.y - reach - this.bounds.minY) / this.cell));
      const j1 = Math.min(this.h - 1, Math.floor((v.y + reach - this.bounds.minY) / this.cell));
      if (i1 < i0 || j1 < j0) continue;
      for (let tj = Math.floor(j0 / WAKE_TILE); tj <= Math.floor(j1 / WAKE_TILE); tj++) {
        for (let ti = Math.floor(i0 / WAKE_TILE); ti <= Math.floor(i1 / WAKE_TILE); ti++) {
          this.used[tj * tilesW + ti] = 1;
          this.dirty[tj * tilesW + ti] = 1;
        }
      }
      const s2 = s * s;
      // exp(−(rx² + ry²)/s²) = exp(−rx²/s²)·exp(−ry²/s²), so the columns' factors are worked out
      // once and each row's once, rather than an exponential at every grid point.
      const n = i1 - i0 + 1;
      if (this.columnFactor.length < n) this.columnFactor = new Float64Array(n);
      const ex = this.columnFactor;
      for (let i = i0; i <= i1; i++) {
        const rx = this.bounds.minX + (i + 0.5) * this.cell - v.x;
        ex[i - i0] = Math.exp(-(rx * rx) / s2);
      }
      for (let j = j0; j <= j1; j++) {
        const ry = this.bounds.minY + (j + 0.5) * this.cell - v.y;
        const ry2 = (ry * ry) / s2;
        if (ry2 > 9) continue;
        const fy = spin * Math.exp(-ry2);
        for (let i = i0; i <= i1; i++) {
          const rx = this.bounds.minX + (i + 0.5) * this.cell - v.x;
          if ((rx * rx) / s2 + ry2 > 9) continue;
          const f = fy * ex[i - i0];
          this.vx[j * w + i] -= f * ry;
          this.vy[j * w + i] += f * rx;
        }
      }
    }
  }

  /** The velocity at (x, y), blended between the grid points around it, into out; outside the
   *  grid, 0. */
  sample(x: number, y: number, out: { x: number; y: number }): void {
    out.x = 0;
    out.y = 0;
    const u = (x - this.bounds.minX) / this.cell - 0.5;
    const v = (y - this.bounds.minY) / this.cell - 0.5;
    if (!(u >= 0 && v >= 0 && u < this.w - 1 && v < this.h - 1)) return;
    const i = Math.floor(u);
    const j = Math.floor(v);
    const fu = u - i;
    const fv = v - j;
    const k = j * this.w + i;
    const k2 = k + this.w;
    const w00 = (1 - fu) * (1 - fv);
    const w10 = fu * (1 - fv);
    const w01 = (1 - fu) * fv;
    const w11 = fu * fv;
    out.x = w00 * this.vx[k] + w10 * this.vx[k + 1] + w01 * this.vx[k2] + w11 * this.vx[k2 + 1];
    out.y = w00 * this.vy[k] + w10 * this.vy[k + 1] + w01 * this.vy[k2] + w11 * this.vy[k2 + 1];
  }
}

/**
 * The wake that ships stir up in a nebula. It holds, on a grid, how far the gas has been carried
 * from where it was (D), and how brightly the gas glows from being disturbed. Eddies left behind a
 * ship turn the gas around their centers, carrying both along, so the wake curls into spirals. The
 * glow fades away by itself.
 */
export class NebulaWake {
  readonly w: number;
  readonly h: number;
  readonly dx: Float32Array;
  readonly dy: Float32Array;
  /** The glow, times glowScale (see `glowAt`). */
  readonly glow: Float32Array;
  vortices: Vortex[] = [];
  /** The grid is split into square tiles WAKE_TILE cells across, and a tile is marked when its cells
   *  change, so that a copy of the grid (such as a texture on the GPU) can update only those tiles. */
  readonly tilesW: number;
  readonly tilesH: number;
  readonly dirty: Uint8Array;
  /** The glow fades like exp(−t/glowLife). Rather than fading every cell each frame, the stored values
   *  stay put and the scale they are divided by grows. */
  private glowScale = 1;

  /** The velocity of the gas the eddies move, on the same grid (see `updateMotion`). It changes
   *  over an eddy's core as finely as the gas the eddy turns, so a coarser grid would show blocky
   *  shifts of color. */
  readonly motion: WakeMotion;

  constructor(readonly bounds: Bounds, readonly cell: number, readonly glowLife: number, readonly maxVortices = 240) {
    this.motion = new WakeMotion(bounds, cell);
    this.w = Math.ceil((bounds.maxX - bounds.minX) / cell);
    this.h = Math.ceil((bounds.maxY - bounds.minY) / cell);
    this.dx = new Float32Array(this.w * this.h);
    this.dy = new Float32Array(this.w * this.h);
    this.glow = new Float32Array(this.w * this.h);
    this.tilesW = Math.ceil(this.w / WAKE_TILE);
    this.tilesH = Math.ceil(this.h / WAKE_TILE);
    this.dirty = new Uint8Array(this.tilesW * this.tilesH).fill(1);
  }

  clear(): void {
    this.dx.fill(0);
    this.dy.fill(0);
    this.glow.fill(0);
    this.glowScale = 1;
    this.vortices = [];
    this.dirty.fill(1);
    this.motion.update(this.vortices);
  }

  /** Marks the tiles that hold cells i0…i1 across and j0…j1 down as changed. */
  private markDirty(i0: number, j0: number, i1: number, j1: number): void {
    const ti1 = Math.floor(i1 / WAKE_TILE);
    const tj1 = Math.floor(j1 / WAKE_TILE);
    for (let tj = Math.floor(j0 / WAKE_TILE); tj <= tj1; tj++) {
      for (let ti = Math.floor(i0 / WAKE_TILE); ti <= ti1; ti++) this.dirty[tj * this.tilesW + ti] = 1;
    }
  }

  /** The factor that turns stored glow into glow; multiply what `sample` returns by it. */
  get glowFactor(): number {
    return 1 / this.glowScale;
  }

  /**
   * How far the gas at (x, y) has been carried, and its stored glow, blended between the grid points
   * around it, into out. Outside the grid, both are 0.
   */
  sample(x: number, y: number, out: { dx: number; dy: number; glow: number }): void {
    out.dx = 0;
    out.dy = 0;
    out.glow = 0;
    const u = (x - this.bounds.minX) / this.cell - 0.5;
    const v = (y - this.bounds.minY) / this.cell - 0.5;
    if (!(u >= 0 && v >= 0 && u < this.w - 1 && v < this.h - 1)) return;
    const i = Math.floor(u);
    const j = Math.floor(v);
    const fu = u - i;
    const fv = v - j;
    const k = j * this.w + i;
    const w00 = (1 - fu) * (1 - fv);
    const w10 = fu * (1 - fv);
    const w01 = (1 - fu) * fv;
    const w11 = fu * fv;
    const k2 = k + this.w;
    out.dx = w00 * this.dx[k] + w10 * this.dx[k + 1] + w01 * this.dx[k2] + w11 * this.dx[k2 + 1];
    out.dy = w00 * this.dy[k] + w10 * this.dy[k + 1] + w01 * this.dy[k2] + w11 * this.dy[k2 + 1];
    out.glow = w00 * this.glow[k] + w10 * this.glow[k + 1] + w01 * this.glow[k2] + w11 * this.glow[k2 + 1];
  }

  /** The glow at (x, y). */
  glowAt(x: number, y: number): number {
    const s = { dx: 0, dy: 0, glow: 0 };
    this.sample(x, y, s);
    return s.glow * this.glowFactor;
  }

  /**
   * Makes the gas glow along the straight path from (x0, y0) to (x1, y1): an even streak `sigma`
   * wide (the standard deviation of a Gaussian across it) and `amount` high.
   */
  light(x0: number, y0: number, x1: number, y1: number, sigma: number, amount: number): void {
    const len = Math.hypot(x1 - x0, y1 - y0);
    // Gaussians spaced ds apart along a line add up to √π·σ/ds times one Gaussian.
    const n = Math.max(1, Math.ceil(len / (sigma / 2)));
    const ds = len / n;
    const height = len === 0 ? amount : (amount * ds) / (Math.sqrt(Math.PI) * sigma);
    const s2 = sigma * sigma;
    const reach = 3 * sigma;
    for (let k = len === 0 ? n : 1; k <= n; k++) {
      const px = x0 + ((x1 - x0) * k) / n;
      const py = y0 + ((y1 - y0) * k) / n;
      const i0 = Math.max(0, Math.floor((px - reach - this.bounds.minX) / this.cell));
      const i1 = Math.min(this.w - 1, Math.floor((px + reach - this.bounds.minX) / this.cell));
      const j0 = Math.max(0, Math.floor((py - reach - this.bounds.minY) / this.cell));
      const j1 = Math.min(this.h - 1, Math.floor((py + reach - this.bounds.minY) / this.cell));
      if (i1 >= i0 && j1 >= j0) this.markDirty(i0, j0, i1, j1);
      for (let j = j0; j <= j1; j++) {
        const gy = this.bounds.minY + (j + 0.5) * this.cell - py;
        for (let i = i0; i <= i1; i++) {
          const gx = this.bounds.minX + (i + 0.5) * this.cell - px;
          const d2 = (gx * gx + gy * gy) / s2;
          if (d2 > 9) continue;
          this.glow[j * this.w + i] += height * this.glowScale * Math.exp(-d2);
        }
      }
    }
  }

  /**
   * Leaves an eddy beside the point (x, y) on the path of something moving in the direction (nx, ny)
   * (a unit vector): `offset` to its left (measured from +x toward +y) if `side` is +1, or to its
   * right if `side` is −1, and `sigma` wide. It spins the way that carries the gas on the path
   * along after the ship, so eddies left on alternate sides, spinning opposite ways, make a wake
   * like the row of swirls behind a post in a stream. `turn` is how far it turns the gas at its
   * center over its life, `life` seconds.
   */
  shed(x: number, y: number, nx: number, ny: number, side: number, offset: number, sigma: number, turn: number,
       life: number): void {
    const px = x - side * ny * offset;
    const py = y + side * nx * offset;
    // Velocity at (x, y) from an eddy at p turning positively: ω·(−(y − py), x − px).
    const forward = -(y - py) * nx + (x - px) * ny;
    this.vortices.push({ x: px, y: py, sigma0: sigma, turn: (forward < 0 ? -1 : 1) * turn, age: 0, life, wait: 0 });
    // Too many eddies at once take too long to work out: the oldest, which are the weakest, go first.
    if (this.vortices.length > this.maxVortices) this.vortices.splice(0, this.vortices.length - this.maxVortices);
  }

  /** Works out `motion` from the eddies as they are now, leaving out those whose gas moves at most
   *  `minSpeed`. */
  updateMotion(minSpeed = 0): void {
    this.motion.update(this.vortices, minSpeed);
  }

  /** Velocity of the gas at (x, y) from the eddies, except eddy `skip`, into out. */
  velocity(x: number, y: number, out: { x: number; y: number }, skip = -1): void {
    out.x = 0;
    out.y = 0;
    for (let n = 0; n < this.vortices.length; n++) {
      if (n === skip) continue;
      const v = this.vortices[n];
      const s = vortexSigma(v);
      const rx = x - v.x;
      const ry = y - v.y;
      const d2 = (rx * rx + ry * ry) / (s * s);
      if (d2 > 9) continue;
      const w = vortexSpin(v) * Math.exp(-d2);
      out.x -= w * ry;
      out.y += w * rx;
    }
  }

  /**
   * Lets dt seconds pass: each eddy drifts with the gas the other eddies move (so a pair of eddies
   * spinning opposite ways moves along together), turns the gas around it, widens, and weakens; and
   * the glow fades. To save time, each eddy turns the gas every VORTEX_STEP seconds rather than every
   * frame; the turns are exact rotations, so taking them in bigger steps changes little.
   */
  advance(dt: number): void {
    if (dt <= 0) return;
    const vel = { x: 0, y: 0 };
    // Over a long step, an eddy moves only until it dies.
    const moves = this.vortices.map((v, n) => {
      this.velocity(v.x, v.y, vel, n);
      const span = Math.max(0, Math.min(dt, v.life - v.age));
      return [vel.x * span, vel.y * span];
    });
    let kept = 0;
    this.vortices.forEach((v, n) => {
      v.x += moves[n][0];
      v.y += moves[n][1];
      v.wait += dt;
      const ending = v.age + v.wait >= v.life;
      if (v.wait >= VORTEX_STEP || ending) {
        // The angle over the step, with the spin taken halfway through it.
        const span = Math.min(v.wait, v.life - v.age);
        v.age += span / 2;
        const angle = vortexSpin(v) * span;
        const sigma = vortexSigma(v);
        v.age += span / 2;
        v.wait = 0;
        this.rotate(v.x, v.y, sigma, angle);
      }
      if (v.age < v.life) this.vortices[kept++] = v;
    });
    this.vortices.length = kept;
    this.glowScale *= Math.exp(dt / this.glowLife);
    // Keep the stored glow well inside the range of 16-bit floats, which the GPU's copy of the
    // grid uses. Glow too faint to see is set to 0, so that only the tiles with glow left in them
    // change.
    if (this.glowScale > MAX_GLOW_SCALE) {
      const f = 1 / this.glowScale;
      for (let n = 0; n < this.glow.length; n++) {
        if (this.glow[n] === 0) continue;
        const g = this.glow[n] * f;
        this.glow[n] = g < MIN_GLOW ? 0 : g;
        const i = n % this.w;
        const j = (n - i) / this.w;
        this.dirty[Math.floor(j / WAKE_TILE) * this.tilesW + Math.floor(i / WAKE_TILE)] = 1;
      }
      this.glowScale = 1;
    }
  }

  /** Scratch space for `rotate`. */
  private cells = new Int32Array(0);
  private newDx = new Float32Array(0);
  private newDy = new Float32Array(0);
  private newGlow = new Float32Array(0);

  /**
   * Turns the gas around (cx, cy): each point at distance r turns by angle·exp(−r²/σ²), carrying the
   * glow and the distance carried along. (Past 2σ the turn is under 2% of `angle` and is left out.)
   * The gas now at x came from x′, which is x turned back by the same angle, so D at x becomes
   * (x − x′) + D(x′), and the glow at x becomes the glow at x′.
   */
  rotate(cx: number, cy: number, sigma: number, angle: number): void {
    if (angle === 0) return;
    const reach = 2 * sigma;
    const i0 = Math.max(0, Math.floor((cx - reach - this.bounds.minX) / this.cell));
    const i1 = Math.min(this.w - 1, Math.floor((cx + reach - this.bounds.minX) / this.cell));
    const j0 = Math.max(0, Math.floor((cy - reach - this.bounds.minY) / this.cell));
    const j1 = Math.min(this.h - 1, Math.floor((cy + reach - this.bounds.minY) / this.cell));
    if (i1 < i0 || j1 < j0) return;
    this.markDirty(i0, j0, i1, j1);
    const capacity = (i1 - i0 + 1) * (j1 - j0 + 1);
    if (this.cells.length < capacity) {
      this.cells = new Int32Array(capacity);
      this.newDx = new Float32Array(capacity);
      this.newDy = new Float32Array(capacity);
      this.newGlow = new Float32Array(capacity);
    }
    const s2 = sigma * sigma;
    const got = { dx: 0, dy: 0, glow: 0 };
    let count = 0;
    // First the new values, all read from the field as it was; then they are written.
    for (let j = j0; j <= j1; j++) {
      const y = this.bounds.minY + (j + 0.5) * this.cell - cy;
      for (let i = i0; i <= i1; i++) {
        const x = this.bounds.minX + (i + 0.5) * this.cell - cx;
        const d2 = (x * x + y * y) / s2;
        if (d2 > 4) continue;
        const t = angle * Math.exp(-d2);
        const c = Math.cos(t);
        const s = Math.sin(t);
        // x turned back by t.
        const xs = x * c + y * s;
        const ys = -x * s + y * c;
        this.sample(cx + xs, cy + ys, got);
        this.cells[count] = j * this.w + i;
        this.newDx[count] = x - xs + got.dx;
        this.newDy[count] = y - ys + got.dy;
        this.newGlow[count] = got.glow;
        count++;
      }
    }
    for (let n = 0; n < count; n++) {
      const k = this.cells[n];
      this.dx[k] = this.newDx[n];
      this.dy[k] = this.newDy[n];
      this.glow[k] = this.newGlow[n];
    }
  }
}
