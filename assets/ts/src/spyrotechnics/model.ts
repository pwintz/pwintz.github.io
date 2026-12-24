// ╭───────────────────────────────────────────────────────────────╮
// │                  A chain of rolling circles                   │
// ╰───────────────────────────────────────────────────────────────╯
// Ported from the Spyrotechnics app (Spirotechnic.java, AngularVelocityConverter.java,
// SpirotechnicVectorCalculator.java). Circle 0 is fixed, centered at the origin. Circle n rolls
// without slipping inside circle n − 1 (or outside it, when the radii have opposite signs), so the
// distance between their centers is r[n − 1] − r[n]. Its speed v[n] is the angular velocity of the
// line from center n − 1 to center n, measured in circle n − 1's rotating frame. The tracer is a
// point on the last circle, at k times its radius from its center.
//
// Absolute angular velocities, with φ[0] = 0:
//   θ[n] = φ[n − 1] + v[n]                        (the line from center n − 1 to center n)
//   φ[n] = φ[n − 1] + v[n] (1 − r[n − 1] / r[n])  (circle n itself, by rolling without slipping)
// Positions, with rotation offsets α[n] in turns:
//   c[n](t) = c[n − 1](t) + (r[n − 1] − r[n]) (cos(θ[n] t + 2πα[n]), sin(θ[n] t + 2πα[n]))
//   p(t)    = c[N](t) + k r[N] (cos(φ[N] t + 2πα[N]), sin(φ[N] t + 2πα[N]))

/** The circles: radii[0] is the fixed circle, and speeds[0] is ignored. */
export interface Circles {
  radii: number[];
  speeds: number[];
}

export const MIN_CIRCLES = 2;
export const MAX_CIRCLES = 8;

/** The tracer's position, velocity, and acceleration. */
export interface Motion {
  x: number; y: number;
  vx: number; vy: number;
  ax: number; ay: number;
}

/** Why `c` can't be drawn, or null if it can. */
export function circlesError(c: Circles): string | null {
  const { radii, speeds } = c;
  if (radii.length < MIN_CIRCLES) return `There must be at least ${MIN_CIRCLES} circles.`;
  if (radii.length > MAX_CIRCLES) return `There can be at most ${MAX_CIRCLES} circles.`;
  if (speeds.length !== radii.length) return "Each circle needs a speed.";
  for (let i = 0; i < radii.length; i++) {
    const r = radii[i];
    if (!Number.isInteger(r)) return `The radius of circle ${i} must be a whole number.`;
    if (r === 0) return `The radius of circle ${i} can't be zero.`;
    if (i > 0 && r === radii[i - 1]) return `Circles ${i - 1} and ${i} must have different radii.`;
    if (i > 0) {
      if (!Number.isInteger(speeds[i])) return `The speed of circle ${i} must be a whole number.`;
      if (speeds[i] === 0) return `The speed of circle ${i} can't be zero.`;
    }
  }
  return null;
}

// ⋘──────── Exact fractions ────────⋙
// The angular velocities are fractions whose denominators are products of radii, so the period
// is computed with exact (BigInt) fractions; floating point would miss it for large radii.

interface Fraction { num: bigint; den: bigint } // den > 0, reduced

const absBig = (a: bigint) => (a < 0n ? -a : a);
function gcdBig(a: bigint, b: bigint): bigint {
  a = absBig(a); b = absBig(b);
  while (b) [a, b] = [b, a % b];
  return a;
}
function fraction(num: bigint, den: bigint): Fraction {
  if (den < 0n) { num = -num; den = -den; }
  const g = gcdBig(num, den) || 1n;
  return { num: num / g, den: den / g };
}
const addF = (a: Fraction, b: Fraction) => fraction(a.num * b.den + b.num * a.den, a.den * b.den);
const mulF = (a: Fraction, b: Fraction) => fraction(a.num * b.num, a.den * b.den);

/** θ[n] and φ[n] as exact fractions. */
function exactVelocities(c: Circles): { theta: Fraction[]; phi: Fraction[] } {
  const zero = fraction(0n, 1n);
  const theta = [zero], phi = [zero];
  for (let n = 1; n < c.radii.length; n++) {
    const v = fraction(BigInt(c.speeds[n]), 1n);
    const r = BigInt(c.radii[n]), rPrev = BigInt(c.radii[n - 1]);
    theta.push(addF(phi[n - 1], v));
    phi.push(addF(phi[n - 1], mulF(v, fraction(r - rPrev, r))));
  }
  return { theta, phi };
}

/** The period as 2π · num / den, from the angular velocities of the terms that appear in p(t). */
function periodFraction(c: Circles, tracerOffset: number): Fraction {
  const { theta, phi } = exactVelocities(c);
  const last = c.radii.length - 1;
  const terms = theta.slice(1);
  if (tracerOffset !== 0) terms.push(phi[last]);
  // T = 2π / g, where g = gcd(numerators) / lcm(denominators) of the nonzero velocities.
  let g = 0n, l = 1n;
  for (const f of terms) {
    if (f.num === 0n) continue;
    g = gcdBig(g, f.num);
    l = (l * f.den) / gcdBig(l, f.den);
  }
  return fraction(l, g || 1n);
}

// ⋘──────── The circles ────────⋙

export class Spiro {
  /** The number of circles, circle 0 included. */
  readonly n: number;
  readonly radii: readonly number[];
  readonly theta: Float64Array;
  readonly phi: Float64Array;
  /** The distance from center n − 1 to center n (index 0 unused). */
  private readonly inner: Float64Array;
  private readonly circles: Circles;

  constructor(c: Circles) {
    this.circles = { radii: [...c.radii], speeds: [...c.speeds] };
    this.n = c.radii.length;
    this.radii = this.circles.radii;
    this.theta = new Float64Array(this.n);
    this.phi = new Float64Array(this.n);
    this.inner = new Float64Array(this.n);
    for (let i = 1; i < this.n; i++) {
      const v = c.speeds[i], r = c.radii[i], rPrev = c.radii[i - 1];
      this.theta[i] = this.phi[i - 1] + v;
      this.phi[i] = this.phi[i - 1] + v * (1 - rPrev / r);
      this.inner[i] = rPrev - r;
    }
  }

  /**
   * The time it takes the tracer to return to its start: 2π divided by the greatest common divisor
   * of the angular velocities in p(t). With `tracerOffset` 0, the tracer's own turning drops out.
   */
  period(tracerOffset: number): number {
    const f = periodFraction(this.circles, tracerOffset);
    return (2 * Math.PI * Number(f.num)) / Number(f.den);
  }

  /**
   * The scale for the drawing: the inner radii plus the last circle's radius, as in the app, or
   * plus |penReach| times the last radius if the pen is farther out than the last circle's edge
   * (the app's scale left such pens off the canvas). `penReach` is the tracer offset k, or the
   * largest |k| over an animation's frames.
   */
  maxRadius(penReach = 1): number {
    let sum = Math.max(1, Math.abs(penReach)) * Math.abs(this.radii[this.n - 1]);
    for (let i = 1; i < this.n; i++) sum += Math.abs(this.inner[i]);
    return sum;
  }

  /** Writes the centers of the circles at time t into `out` as x0, y0, x1, y1, …. */
  centers(t: number, offsets: readonly number[], out: Float64Array): void {
    let x = 0, y = 0;
    out[0] = 0; out[1] = 0;
    for (let i = 1; i < this.n; i++) {
      const angle = this.theta[i] * t + 2 * Math.PI * (offsets[i] ?? 0);
      x += this.inner[i] * Math.cos(angle);
      y += this.inner[i] * Math.sin(angle);
      out[2 * i] = x; out[2 * i + 1] = y;
    }
  }

  /** Writes the tracer's position, velocity, and acceleration at time t into `out`. */
  tracer(t: number, offsets: readonly number[], k: number, out: Motion): void {
    let x = 0, y = 0, vx = 0, vy = 0, ax = 0, ay = 0;
    const add = (length: number, omega: number, angle: number) => {
      const cos = Math.cos(angle), sin = Math.sin(angle);
      x += length * cos; y += length * sin;
      vx -= length * omega * sin; vy += length * omega * cos;
      ax -= length * omega * omega * cos; ay -= length * omega * omega * sin;
    };
    for (let i = 1; i < this.n; i++) {
      add(this.inner[i], this.theta[i], this.theta[i] * t + 2 * Math.PI * (offsets[i] ?? 0));
    }
    const last = this.n - 1;
    add(k * this.radii[last], this.phi[last], this.phi[last] * t + 2 * Math.PI * (offsets[last] ?? 0));
    out.x = x; out.y = y; out.vx = vx; out.vy = vy; out.ax = ax; out.ay = ay;
  }

  /** The largest speed and acceleration of the tracer, estimated at `samples` evenly spaced times. */
  extrema(offsets: readonly number[], k: number, samples = 2000): { maxSpeed: number; maxAcceleration: number } {
    const T = this.period(k), m: Motion = { x: 0, y: 0, vx: 0, vy: 0, ax: 0, ay: 0 };
    let maxSpeed = 0, maxAcceleration = 0;
    for (let i = 0; i < samples; i++) {
      this.tracer((i / samples) * T, offsets, k, m);
      maxSpeed = Math.max(maxSpeed, Math.hypot(m.vx, m.vy));
      maxAcceleration = Math.max(maxAcceleration, Math.hypot(m.ax, m.ay));
    }
    return { maxSpeed, maxAcceleration };
  }
}

// ⋘──────── The app's period, for comparison ────────⋙

/**
 * The period as the app computed it (PeriodCalculator.calculateTotalPeriod), from least common
 * multiples of the radii and speeds. Used only by the tests, which check that it is a multiple of
 * `Spiro.period`.
 */
export function periodLikeApp(c: Circles): number {
  const gcd = (a: number, b: number): number => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  const lcm = (a: number, b: number) => Math.abs((a / gcd(a, b)) * b);
  const velocities = [1, ...c.speeds.slice(1)];
  const lcmOfVelocities = velocities.reduce(lcm, 1);
  let scaledPeriod = 1;
  for (let i = 1; i < c.radii.length; i++) {
    const rotations = lcm(c.radii[i - 1], c.radii[i]) / Math.abs(c.radii[i - 1]);
    scaledPeriod = lcm(scaledPeriod, rotations * (lcmOfVelocities / velocities[i]));
  }
  return (2 * Math.PI * scaledPeriod) / lcmOfVelocities;
}

// ⋘──────── Equations ────────⋙

/** A fraction for display TeX: "\frac{14}{3}", "2", or "" for 1 (when `omitOne`). */
function texNumber(f: Fraction, omitOne: boolean): string {
  const num = absBig(f.num);
  if (f.den === 1n) return omitOne && num === 1n ? "" : num.toString();
  return `\\frac{${num}}{${f.den}}`;
}

/**
 * The tracer's coordinates as display TeX. `k` is the tracer offset, or null when it is a formula
 * (written k). `offsetShown[n]` adds the term 2πα_n to circle n's angles.
 */
export function equationsTeX(c: Circles, k: number | null, offsetShown: readonly boolean[]): { x: string; y: string; period: string } {
  const { theta, phi } = exactVelocities(c);
  const last = c.radii.length - 1;
  const terms: { length: string; negative: boolean; omega: Fraction; n: number }[] = [];
  for (let n = 1; n <= last; n++) {
    const inner = c.radii[n - 1] - c.radii[n];
    terms.push({ length: Math.abs(inner) === 1 ? "" : String(Math.abs(inner)), negative: inner < 0, omega: theta[n], n });
  }
  const r = c.radii[last];
  if (k === null) {
    terms.push({ length: `${Math.abs(r) === 1 ? "" : Math.abs(r)}k`, negative: r < 0, omega: phi[last], n: last });
  } else if (k !== 0) {
    const length = Math.abs(k * r);
    terms.push({ length: length === 1 ? "" : String(+length.toFixed(3)), negative: k * r < 0, omega: phi[last], n: last });
  }
  const write = (fn: string) => terms.map((term, i) => {
    const sign = term.negative ? (i === 0 ? "-" : " - ") : (i === 0 ? "" : " + ");
    const omega = term.omega.num === 0n ? "0" : `${term.omega.num < 0n ? "-" : ""}${texNumber(term.omega, true)}t`;
    const offset = offsetShown[term.n] ? ` + 2\\pi\\alpha_${term.n}` : "";
    return `${sign}${term.length}\\${fn}\\left(${omega}${offset}\\right)`;
  }).join("");
  const T = periodFraction(c, k === null ? 1 : k);
  const twice = fraction(2n * T.num, T.den);
  const period = `${twice.den === 1n ? (twice.num === 1n ? "" : twice.num.toString()) + "\\pi" : `\\frac{${twice.num === 1n ? "" : twice.num}\\pi}{${twice.den}}`}`;
  return { x: write("cos"), y: write("sin"), period };
}
