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
  readonly heat: Float32Array;
  /** Change in density from `base`, as a fraction of the density of the body of the disk. */
  readonly dens: Float32Array;
  /** The density of each row when the gas is undisturbed, as a fraction of the density of the body
   *  of the disk: 1 everywhere unless set, and falling to 0 past the edges of the disk. */
  readonly base: Float32Array;
  readonly dr: number;
  readonly dphi: number;

  constructor(readonly rIn: number, readonly rOut: number, readonly nr: number, readonly nphi: number) {
    this.heat = new Float32Array(nr * nphi);
    this.dens = new Float32Array(nr * nphi);
    this.base = new Float32Array(nr).fill(1);
    this.dr = (rOut - rIn) / nr;
    this.dphi = (Math.PI * 2) / nphi;
  }

  clear(): void {
    this.heat.fill(0);
    this.dens.fill(0);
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
        const c = a * this.base[i] * Math.cos(p);
        const s = a * this.base[i] * Math.sin(p);
        const base = i * this.nphi;
        for (let j = 0; j < this.nphi; j++) this.dens[base + j] += cm[j] * c - sm[j] * s;
      }
    }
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
      const h = heatFactor[i];
      const d = densFactor[i];
      const base = i * this.nphi;
      for (let j = 0; j < this.nphi; j++) {
        this.heat[base + j] *= h;
        this.dens[base + j] *= d;
      }
    }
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
    for (let i = i0; i <= i1; i++) {
      const ri = this.rowRadius(i);
      const dr = ri - r;
      // Angles within 3σ of the point along the arc at this radius.
      const span = Math.min(this.nphi / 2, Math.ceil((3 * sigma) / (ri * this.dphi)));
      const center = (a + offsets[i]) / this.dphi;
      const jc = Math.round(center);
      const base = i * this.nphi;
      for (let k = -span; k <= span; k++) {
        const da = (jc + k - center) * this.dphi;
        const d2 = (dr * dr + ri * ri * da * da) / s2;
        if (d2 > 9) continue;
        const g = Math.exp(-d2);
        const j = (((jc + k) % this.nphi) + this.nphi) % this.nphi;
        this.heat[base + j] += heat * g;
        this.dens[base + j] += push * (d2 - 1) * g;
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
    const got = { heat: 0, dens: 0 };
    let count = 0;
    let heatBefore = 0;
    let densBefore = 0;
    let heatAfter = 0;
    let densAfter = 0;
    let weightSum = 0;
    // First the new values, all read from the field as it was; then they are written.
    for (let i = i0; i <= i1; i++) {
      const ri = this.rowRadius(i);
      const x = ri - r;
      const span = Math.min(this.nphi / 2, Math.ceil(reach / (ri * this.dphi)));
      const center = (a + offsets[i]) / this.dphi;
      const jc = Math.round(center);
      const base = i * this.nphi;
      for (let k = -span; k <= span; k++) {
        const y = ri * (jc + k - center) * this.dphi;
        const d2 = (x * x + y * y) / s2;
        if (d2 > 4) continue;
        const t = angle * Math.exp(-d2);
        // Small turns, the usual case, don't need the full cosine and sine.
        const c = Math.abs(t) < 0.05 ? 1 - (t * t) / 2 : Math.cos(t);
        const sn = Math.abs(t) < 0.05 ? t : Math.sin(t);
        // The point that turns onto this cell: this cell turned back by t.
        const xs = x * c + y * sn;
        const ys = -x * sn + y * c;
        const rs = r + xs;
        this.sample(rs, a + ys / rs, offsets, got);
        const cell = base + ((((jc + k) % this.nphi) + this.nphi) % this.nphi);
        const density = this.baseAt(rs) + got.dens;
        cells[count] = cell;
        heats[count] = got.heat;
        denss[count] = density - this.base[i];
        count++;
        heatBefore += ri * this.heat[cell];
        densBefore += ri * (this.base[i] + this.dens[cell]);
        heatAfter += ri * got.heat;
        densAfter += ri * density;
        weightSum += ri;
      }
    }
    if (count === 0) return;
    const heatScale = heatAfter > 0 ? heatBefore / heatAfter : 1;
    const densShift = (densBefore - densAfter) / weightSum;
    for (let n = 0; n < count; n++) {
      this.heat[cells[n]] = heats[n] * heatScale;
      this.dens[cells[n]] = denss[n] + densShift;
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
    out.heat += w * (this.heat[base + j0] * (1 - fp) + this.heat[base + j1] * fp);
    out.dens += w * (this.dens[base + j0] * (1 - fp) + this.dens[base + j1] * fp);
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
