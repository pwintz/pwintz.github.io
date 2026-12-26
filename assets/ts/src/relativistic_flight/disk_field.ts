// The gas of a black hole's accretion disk, as a grid over the disk that moves with the gas.

/**
 * The state of the gas of an accretion disk: how much it has been heated, and how far its density
 * has been pushed from uniform. The grid is indexed by radius and by a material angle φ that moves
 * with the gas, so the orbits carry the gas's state along without any work: gas at radius r and
 * angle a at time t has material angle φ = a + Ω(r)·t (the gas orbits with the angle decreasing).
 * Each row of the grid has its own offset Ω(r)·t, so the inner gas, which orbits faster, pulls
 * ahead of the outer gas, and a disturbance shears into a spiral that winds tighter with time.
 * The gas starts out unheated, with the density `base` gives each row, apart from any small random
 * ripples that `roughen` adds. The grid can reach past the edges of the disk, where `base` is 0, so
 * gas stirred past an edge has somewhere to go.
 */
export class DiskField {
  /** The heat, stored divided by its row's heatScale. */
  readonly heat: Float32Array;
  /** Change in density from `base`, as a fraction of the density of the body of the disk, stored
   *  divided by its row's densScale. */
  readonly dens: Float32Array;
  /** Each row's factors for its stored heat and density change. Decaying a row (see `decay`) only
   *  shrinks its factors, so the cells of the grid don't all change in every frame and needn't all
   *  be sent to the GPU again. A row whose factors get small is rescaled to factors of 1. */
  readonly heatScale: Float64Array;
  readonly densScale: Float64Array;
  /** Rows changed since the last `takeDirty`. */
  readonly dirty: Uint8Array;
  /** The density of each row when the gas is undisturbed, as a fraction of the density of the body
   *  of the disk: 1 everywhere unless set, and falling to 0 past the edges of the disk. */
  readonly base: Float32Array;
  readonly dr: number;
  readonly dphi: number;

  constructor(readonly rIn: number, readonly rOut: number, readonly nr: number, readonly nphi: number) {
    this.heat = new Float32Array(nr * nphi);
    this.dens = new Float32Array(nr * nphi);
    this.base = new Float32Array(nr).fill(1);
    this.heatScale = new Float64Array(nr).fill(1);
    this.densScale = new Float64Array(nr).fill(1);
    this.dirty = new Uint8Array(nr).fill(1);
    this.dr = (rOut - rIn) / nr;
    this.dphi = (Math.PI * 2) / nphi;
  }

  clear(): void {
    this.heat.fill(0);
    this.dens.fill(0);
    this.heatScale.fill(1);
    this.densScale.fill(1);
    this.dirty.fill(1);
  }

  /** Marks rows i0 to i1 as changed. */
  private touch(i0: number, i1: number): void {
    for (let i = Math.max(0, i0); i <= Math.min(this.nr - 1, i1); i++) this.dirty[i] = 1;
  }

  /** Puts row i's factors into its stored values, leaving factors of 1. */
  private rescaleRow(i: number): void {
    const h = this.heatScale[i];
    const d = this.densScale[i];
    const base = i * this.nphi;
    for (let j = 0; j < this.nphi; j++) {
      this.heat[base + j] *= h;
      this.dens[base + j] *= d;
    }
    this.heatScale[i] = 1;
    this.densScale[i] = 1;
    this.dirty[i] = 1;
  }

  /** Puts every row's factors into its stored values, so `heat` and `dens` hold the values themselves. */
  normalize(): void {
    for (let i = 0; i < this.nr; i++) if (this.heatScale[i] !== 1 || this.densScale[i] !== 1) this.rescaleRow(i);
  }

  /**
   * Adds random ripples to the density: `modes` waves, each going around the disk a whole number of
   * times (2 to 24) and tilted into a spiral by a random radial wavenumber, whose sum has a standard
   * deviation of about `amplitude`. Each wave averages to zero around every ring, so no gas is made
   * or lost.
   */
  roughen(amplitude: number, modes: number, random: () => number = Math.random): void {
    const a = amplitude * Math.sqrt(2 / modes);
    for (let n = 0; n < modes; n++) {
      const m = 2 + Math.floor(random() * 23);
      const k = (random() * 2 - 1) * 6;
      const phase = random() * Math.PI * 2;
      // cos(m·φ_j + p) = cos(m·φ_j)·cos p − sin(m·φ_j)·sin p, with the cosines and sines of m·φ_j
      // worked out once for every row.
      const cm = new Float64Array(this.nphi);
      const sm = new Float64Array(this.nphi);
      for (let j = 0; j < this.nphi; j++) {
        cm[j] = Math.cos(m * j * this.dphi);
        sm[j] = Math.sin(m * j * this.dphi);
      }
      for (let i = 0; i < this.nr; i++) {
        const p = phase + k * this.rowRadius(i);
        const c = (a * this.base[i] * Math.cos(p)) / this.densScale[i];
        const s = (a * this.base[i] * Math.sin(p)) / this.densScale[i];
        const base = i * this.nphi;
        for (let j = 0; j < this.nphi; j++) this.dens[base + j] += cm[j] * c - sm[j] * s;
      }
    }
    this.dirty.fill(1);
  }

  /** The undisturbed density at radius r, blended between the rows around it; 0 outside the grid. */
  baseAt(r: number): number {
    if (r < this.rIn || r > this.rOut) return 0;
    const x = Math.min(this.nr - 1, Math.max(0, (r - this.rIn) / this.dr - 0.5));
    const i = Math.min(this.nr - 2, Math.floor(x));
    const f = x - i;
    return this.base[i] * (1 - f) + this.base[i + 1] * f;
  }

  /** Radius at the middle of row i. */
  rowRadius(i: number): number {
    return this.rIn + (i + 0.5) * this.dr;
  }

  /** Multiplies the heat of row i by heatFactor[i] and the density change by densFactor[i]. */
  decay(heatFactor: ArrayLike<number>, densFactor: ArrayLike<number>): void {
    for (let i = 0; i < this.nr; i++) {
      this.heatScale[i] *= heatFactor[i];
      this.densScale[i] *= densFactor[i];
      // Rescaled long before the stored values could grow too large for 16-bit floats on the GPU.
      if (this.heatScale[i] < 0.25 || this.densScale[i] < 0.25) this.rescaleRow(i);
    }
  }

  /** Clears the marks on the changed rows (see `dirty`), once they have been sent to the GPU. */
  clearDirty(): void {
    this.dirty.fill(0);
  }

  /**
   * Disturbs the gas around the point at radius r and angle a (physical, not material), where
   * offsets[i] is row i's material-angle offset Ω(r_i)·t. Heats it by a Gaussian of width `sigma`
   * and height `heat`, and pushes gas from the middle to the sides by `push` times the
   * zero-total profile (d²/σ² - 1)·exp(-d²/σ²), so no gas is made or lost.
   */
  splat(r: number, a: number, offsets: ArrayLike<number>, sigma: number, heat: number, push: number): void {
    const i0 = Math.max(0, Math.floor((r - 3 * sigma - this.rIn) / this.dr));
    const i1 = Math.min(this.nr - 1, Math.floor((r + 3 * sigma - this.rIn) / this.dr));
    const s2 = sigma * sigma;
    const n = this.nphi;
    const heatArr = this.heat;
    const densArr = this.dens;
    this.touch(i0, i1);
    for (let i = i0; i <= i1; i++) {
      const ri = this.rowRadius(i);
      const dr = ri - r;
      const rowD2 = (dr * dr) / s2;
      if (rowD2 > 9) continue;
      const rowG = Math.exp(-rowD2);
      const hs = (heat / this.heatScale[i]) * rowG;
      const ps = (push / this.densScale[i]) * rowG;
      // Angles within 3σ of the point along the arc at this radius.
      const span = Math.min(n / 2, Math.ceil((3 * sigma) / (ri * this.dphi)));
      const center = (a + offsets[i]) / this.dphi;
      const jc = Math.round(center);
      const base = i * n;
      // The Gaussian along the row, exp(−q·u²) at u = jc + k − center cells from the point, worked
      // out by multiplying: from u to u + 1 it is multiplied by exp(−q·(2u + 1)), and that factor
      // by exp(−2q) each step.
      const q = (ri * ri * this.dphi * this.dphi) / s2;
      let u = jc - span - center;
      let g = Math.exp(-q * u * u);
      let step = Math.exp(-q * (2 * u + 1));
      const stepStep = Math.exp(-2 * q);
      let j = (jc - span) % n;
      if (j < 0) j += n;
      for (let k = -span; k <= span; k++) {
        const d2 = rowD2 + q * u * u;
        if (d2 <= 9) {
          heatArr[base + j] += hs * g;
          densArr[base + j] += ps * (d2 - 1) * g;
        }
        g *= step;
        step *= stepStep;
        u++;
        if (++j === n) j = 0;
      }
    }
  }

  /** Scratch space for `swirl`. */
  private swirlCells = new Int32Array(0);
  private swirlHeat = new Float32Array(0);
  private swirlDens = new Float32Array(0);

  /**
   * Swirls the gas around the point at radius r and angle a (physical), like an eddy: each point
   * within 2σ of it turns around it by `angle`·exp(-d²/σ²) radians, where d is its distance from the
   * point, carrying its heat and density change along. (Past 2σ the turn is under 2% of `angle`.)
   * The density turned is the whole density, `base` and change together, so gas turned across an
   * edge of the disk carries its density with it. Reading the turned field between grid points
   * blurs it a little, so the total heat (weighted by the area of each cell) is put back to what it
   * was before, and so is the total density.
   */
  swirl(r: number, a: number, offsets: ArrayLike<number>, sigma: number, angle: number): void {
    if (angle === 0) return;
    const reach = 2 * sigma;
    const i0 = Math.max(0, Math.floor((r - reach - this.rIn) / this.dr));
    const i1 = Math.min(this.nr - 1, Math.floor((r + reach - this.rIn) / this.dr));
    if (i1 < i0) return;
    this.touch(i0, i1);
    const maxSpan = Math.min(this.nphi / 2, Math.ceil(reach / (this.rowRadius(i0) * this.dphi)));
    const capacity = (i1 - i0 + 1) * (2 * maxSpan + 1);
    if (this.swirlCells.length < capacity) {
      this.swirlCells = new Int32Array(capacity);
      this.swirlHeat = new Float32Array(capacity);
      this.swirlDens = new Float32Array(capacity);
    }
    const cells = this.swirlCells;
    const heats = this.swirlHeat;
    const denss = this.swirlDens;
    const s2 = sigma * sigma;
    let count = 0;
    let heatBefore = 0;
    let densBefore = 0;
    let heatAfter = 0;
    let densAfter = 0;
    let weightSum = 0;
    const n = this.nphi;
    const heatArr = this.heat;
    const densArr = this.dens;
    const hScale = this.heatScale;
    const dScale = this.densScale;
    const baseArr = this.base;
    const rIn = this.rIn;
    const rOut = this.rOut;
    const dr = this.dr;
    const dphi = this.dphi;
    const lastRow = this.nr - 1;
    // First the new values, all read from the field as it was; then they are written.
    for (let i = i0; i <= i1; i++) {
      const ri = this.rowRadius(i);
      const x = ri - r;
      const rowD2 = (x * x) / s2;
      if (rowD2 > 4) continue;
      const rowG = Math.exp(-rowD2);
      const span = Math.min(n / 2, Math.ceil(reach / (ri * dphi)));
      const center = (a + offsets[i]) / dphi;
      const jc = Math.round(center);
      const base = i * n;
      // The Gaussian along the row by multiplying, as in `splat`.
      const q = (ri * ri * dphi * dphi) / s2;
      let u = jc - span - center;
      let g = Math.exp(-q * u * u);
      let step = Math.exp(-q * (2 * u + 1));
      const stepStep = Math.exp(-2 * q);
      let j = (jc - span) % n;
      if (j < 0) j += n;
      for (let k = -span; k <= span; k++, u++, g *= step, step *= stepStep, j = j + 1 === n ? 0 : j + 1) {
        const y = ri * u * dphi;
        const d2 = rowD2 + q * u * u;
        if (d2 > 4) continue;
        const t = angle * rowG * g;
        // Small turns, the usual case, don't need the full cosine and sine.
        let c: number;
        let sn: number;
        if (Math.abs(t) < 0.3) {
          const t2 = t * t;
          c = 1 - (t2 / 2) * (1 - t2 / 12);
          sn = t * (1 - (t2 / 6) * (1 - t2 / 20));
        } else {
          c = Math.cos(t);
          sn = Math.sin(t);
        }
        // The point that turns onto this cell: this cell turned back by t.
        const xs = x * c + y * sn;
        const ys = -x * sn + y * c;
        const rs = r + xs;
        const cell = base + j;
        // The heat and density there, as `sample` and `baseAt` give them.
        let h = 0;
        let dens = 0;
        if (rs >= rIn && rs <= rOut) {
          const as = a + ys / rs;
          const xr = Math.min(lastRow, Math.max(0, (rs - rIn) / dr - 0.5));
          const row = Math.min(lastRow - 1, Math.floor(xr));
          const fr = xr - row;
          dens = baseArr[row] * (1 - fr) + baseArr[row + 1] * fr;
          for (let m = 0; m < 2; m++) {
            const rw = row + m;
            const w = m === 0 ? 1 - fr : fr;
            if (w === 0) continue;
            const yy = (as + offsets[rw]) / dphi;
            const jf = Math.floor(yy);
            const fp = yy - jf;
            let j0 = jf % n;
            if (j0 < 0) j0 += n;
            const j1 = j0 + 1 === n ? 0 : j0 + 1;
            const b = rw * n;
            h += w * hScale[rw] * (heatArr[b + j0] * (1 - fp) + heatArr[b + j1] * fp);
            dens += w * dScale[rw] * (densArr[b + j0] * (1 - fp) + densArr[b + j1] * fp);
          }
        }
        cells[count] = cell;
        heats[count] = h;
        denss[count] = dens - baseArr[i];
        count++;
        heatBefore += ri * heatArr[cell] * hScale[i];
        densBefore += ri * (baseArr[i] + densArr[cell] * dScale[i]);
        heatAfter += ri * h;
        densAfter += ri * dens;
        weightSum += ri;
      }
    }
    if (count === 0) return;
    const heatScale = heatAfter > 0 ? heatBefore / heatAfter : 1;
    const densShift = (densBefore - densAfter) / weightSum;
    for (let n = 0; n < count; n++) {
      const i = Math.floor(cells[n] / this.nphi);
      this.heat[cells[n]] = (heats[n] * heatScale) / this.heatScale[i];
      this.dens[cells[n]] = (denss[n] + densShift) / this.densScale[i];
    }
  }

  /**
   * The heat and density change at radius r and angle a (physical), interpolated between the grid
   * points around it. Each row is read at its own material angle a + offsets[i]. Outside the grid,
   * both are 0.
   */
  sample(r: number, a: number, offsets: ArrayLike<number>, out: { heat: number; dens: number }): void {
    out.heat = 0;
    out.dens = 0;
    if (r < this.rIn || r > this.rOut) return;
    const x = Math.min(this.nr - 1, Math.max(0, (r - this.rIn) / this.dr - 0.5));
    const i = Math.min(this.nr - 2, Math.floor(x));
    const fr = x - i;
    this.addRow(i, 1 - fr, a, offsets, out);
    this.addRow(i + 1, fr, a, offsets, out);
  }

  private addRow(row: number, w: number, a: number, offsets: ArrayLike<number>, out: { heat: number; dens: number }): void {
    if (w === 0) return;
    const y = (a + offsets[row]) / this.dphi;
    const j = Math.floor(y);
    const fp = y - j;
    const j0 = ((j % this.nphi) + this.nphi) % this.nphi;
    const j1 = (j0 + 1) % this.nphi;
    const base = row * this.nphi;
    out.heat += w * this.heatScale[row] * (this.heat[base + j0] * (1 - fp) + this.heat[base + j1] * fp);
    out.dens += w * this.densScale[row] * (this.dens[base + j0] * (1 - fp) + this.dens[base + j1] * fp);
  }
}

/**
 * Compresses a brightness so it never clips: below `knee` it is unchanged, and above it the curve
 * bends smoothly (with no kink) toward 1 without reaching it, so very bright gas still shows how much
 * brighter one part is than another.
 */
export function toneMap(x: number, knee = 0.6): number {
  if (x <= knee) return x;
  const room = 1 - knee;
  return knee + room * (1 - Math.exp(-(x - knee) / room));
}

/**
 * Side, in pixels, of the square cells a disk is drawn with: big enough that `area` pixels hold at
 * most about `budget` cells, and no smaller than `detailPx`, the size on screen of the finest detail
 * the disk has (finer cells would only show the same smooth picture at more cost), and at least one
 * pixel. Sizes come in steps of a quarter of a power of 2, so the resolution doesn't shimmer as the
 * budget wobbles from frame to frame or the view zooms.
 */
export function diskCellSize(area: number, budget: number, detailPx: number): number {
  const want = Math.max(1, Math.sqrt(area / budget), detailPx);
  return Math.max(1, 2 ** (Math.floor(4 * Math.log2(want)) / 4));
}

/**
 * How many times longer than usual a disk `radiusPx` pixels across on screen waits between stirrings
 * by its eddies. Each stirring moves the gas by about the same fraction of the disk's size, so on a
 * small disk it moves the gas by fewer pixels and fewer, bigger stirrings look the same. At
 * `fullDetailPx` and above, the disk is stirred as often as usual; smaller disks wait longer, up to
 * `maxScale` times as long.
 */
export function stirStepScale(radiusPx: number, fullDetailPx: number, maxScale: number): number {
  return Math.min(maxScale, Math.max(1, fullDetailPx / Math.max(1e-9, radiusPx)));
}
