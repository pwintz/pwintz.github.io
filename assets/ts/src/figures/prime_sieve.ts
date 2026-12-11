// ╭───────────────────────────────────────────────────────────────╮
// │         The sieve of Eratosthenes: finding the primes           │
// ╰───────────────────────────────────────────────────────────────╯
// The numbers from 1 to n in a grid, ten to a row. Step by step (a slider), the multiples of 2, 3, 5, 7, … (each prime
// p with p² ≤ n) other than p are crossed out, each crossed number with a slash in the color of the first prime that
// crossed it out. The primes used so far are filled in blue; after the last step, every number left (other than 1) is
// prime and is filled in blue too. A line in the panel says what the step did. Pointing at a number shows its prime
// factorization.
//
// Params:
//   n:      the largest number (default 100; at most 200).
//   step:   the number of steps done at the start (default 0).

import { OKABE_ITO } from "../common/scene3d";
import { HoverTips, Widget, addSlider, showReadout } from "./widget";

/** Whether each number from 0 to n is prime, by the sieve of Eratosthenes. */
export function sieve(n: number): boolean[] {
  const prime = Array<boolean>(n + 1).fill(true);
  prime[0] = false;
  if (n >= 1) prime[1] = false;
  for (let p = 2; p * p <= n; p++) if (prime[p]) for (let m = p * p; m <= n; m += p) prime[m] = false;
  return prime;
}

/** The primes p such that p² ≤ n, whose multiples the sieve crosses out. */
export const sievingPrimes = (n: number) => sieve(n).flatMap((isPrime, p) => (isPrime && p * p <= n ? [p] : []));

/** For each number from 0 to n, the first prime (of the first `steps` sieving primes) that crosses it out, or 0. */
export function crossedBy(n: number, steps: number): number[] {
  const by = Array<number>(n + 1).fill(0);
  for (const p of sievingPrimes(n).slice(0, steps)) for (let m = 2 * p; m <= n; m += p) if (!by[m]) by[m] = p;
  return by;
}

/** The prime factorization of m ≥ 2, as [prime, exponent] pairs in increasing order. */
export function factorize(m: number): [number, number][] {
  const out: [number, number][] = [];
  for (let p = 2; p * p <= m; p++) {
    let e = 0;
    while (m % p === 0) { m /= p; e++; }
    if (e) out.push([p, e]);
  }
  if (m > 1) out.push([m, 1]);
  return out;
}

/** The factorization of m as HTML, such as "12 = 2<sup>2</sup> × 3", or a sentence for 1 and for primes. */
export function factorizationHtml(m: number): string {
  if (m === 1) return "1 is neither prime nor composite";
  const f = factorize(m);
  if (f.length === 1 && f[0][1] === 1) return `${m} is prime`;
  return `${m} = ${f.map(([p, e]) => (e > 1 ? `${p}<sup>${e}</sup>` : String(p))).join(" × ")}`;
}

const COLORS = [OKABE_ITO.vermillion, OKABE_ITO.orange, OKABE_ITO.reddishPurple, OKABE_ITO.bluishGreen, OKABE_ITO.skyBlue, "#5f6368"];
const PRIME = OKABE_ITO.blue;

export const primeSieve: Widget = env => {
  const p = env.params;
  const n = Math.max(10, Math.min(200, Math.round(Number(p.n ?? 100))));
  const primes = sievingPrimes(n);
  const isPrime = sieve(n);
  const rows = Math.ceil(n / 10);
  let steps = Math.max(0, Math.min(primes.length, Math.round(Number(p.step ?? 0))));
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = `10 / ${rows}`;
  const input = addSlider(env, "", { min: 0, max: primes.length, step: 1, value: steps }, v => { steps = v; label(); });
  const span = input.previousElementSibling as HTMLElement;
  const label = () => { span.textContent = `Steps done: ${steps} of ${primes.length}`; };
  label();
  const tips = new HoverTips(env, 16);

  return () => {
    const s = env.scene;
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const by = crossedBy(n, steps);
    const done = steps === primes.length;
    const last = primes[steps - 1];
    // The next number left after the last prime used is the next prime q; every composite number left is at least q².
    let next = (last ?? 1) + 1;
    while (next <= n && !isPrime[next]) next++;
    showReadout(env, steps === 0
      ? "Every number from 2 on is still in the running. Move the slider to cross out multiples."
      : done
        ? `Done: the next prime is ${next}, and ${next}<sup>2</sup> = ${next * next} is over ${n}, so every number left (other than 1) is prime.`
        : `Step ${steps}: the multiples of ${last} other than ${last} are crossed out. Every number left below ${next}<sup>2</sup> = ${next * next} is prime.`);
    const ctx = s.ctx;
    const cw = s.width / 10, ch = s.height / rows;
    const font = `${s.px(Math.min(16, ch * 0.42))}px system-ui, sans-serif`;
    tips.clear();
    for (let m = 1; m <= n; m++) {
      const col = (m - 1) % 10, row = Math.floor((m - 1) / 10);
      const x = col * cw, y = row * ch;
      const known = isPrime[m] && (done || primes.slice(0, steps).includes(m) || (steps > 0 && m < next * next && !by[m]));
      const crosser = by[m];
      ctx.fillStyle = known ? PRIME : crosser ? "#f1f3f4" : m === 1 ? "#e8eaed" : "#ffffff";
      ctx.fillRect(x + 1.5, y + 1.5, cw - 3, ch - 3);
      ctx.strokeStyle = "#dadce0";
      ctx.lineWidth = 1;
      ctx.strokeRect(x + 1.5, y + 1.5, cw - 3, ch - 3);
      ctx.textBaseline = "middle";
      // Plain text (no halo), which would blur white digits on the blue fill.
      ctx.font = s.font(known ? `bold ${font}` : font);
      ctx.textAlign = "center";
      ctx.fillStyle = known ? "#ffffff" : crosser || m === 1 ? "#9aa0a6" : "#202124";
      ctx.fillText(String(m), x + cw / 2, y + ch / 2);
      ctx.textAlign = "start";
      if (crosser) {
        ctx.strokeStyle = COLORS[primes.indexOf(crosser) % COLORS.length];
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(x + cw * 0.22, y + ch * 0.78);
        ctx.lineTo(x + cw * 0.78, y + ch * 0.22);
        ctx.stroke();
      }
      tips.add(x + cw / 2, y + ch / 2, factorizationHtml(m));
    }
    ctx.textBaseline = "alphabetic";
    s.finish();
    tips.update();
  };
};
