// Smooth courses through a few far-apart points.

/**
 * Control points for a smooth closed course through `points`, in order: a centripetal Catmull–Rom
 * spline, sampled about every `step` units, and at least `minPerLeg` times between each pair of
 * points. Unlike the uniform Catmull–Rom spline that the game draws courses with, the centripetal
 * spline stays smooth, without loops or sharp corners, when some points are much farther apart than
 * others, as the planets are; and sampled densely, it gives the game's spline points to follow
 * closely. The first control point is the first of `points`.
 */
export function smoothLoop(points: [number, number][], step: number, minPerLeg = 16): [number, number][] {
  const n = points.length;
  const out: [number, number][] = [];
  // Knot spacing: the square root of the distance between neighboring points.
  const knot = (a: [number, number], b: [number, number]) => Math.max(1e-9, Math.sqrt(Math.hypot(b[0] - a[0], b[1] - a[1])));
  for (let i = 0; i < n; i++) {
    const p0 = points[(i - 1 + n) % n];
    const p1 = points[i];
    const p2 = points[(i + 1) % n];
    const p3 = points[(i + 2) % n];
    const t1 = knot(p0, p1);
    const t2 = t1 + knot(p1, p2);
    const t3 = t2 + knot(p2, p3);
    const count = Math.max(minPerLeg, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / step));
    for (let k = 0; k < count; k++) {
      // The Barry–Goldman form of the spline, from t1 (at p1) to t2 (at p2).
      const t = t1 + ((t2 - t1) * k) / count;
      const lerp = (a: [number, number], b: [number, number], ta: number, tb: number): [number, number] => [
        ((tb - t) * a[0] + (t - ta) * b[0]) / (tb - ta),
        ((tb - t) * a[1] + (t - ta) * b[1]) / (tb - ta),
      ];
      const a1 = lerp(p0, p1, 0, t1);
      const a2 = lerp(p1, p2, t1, t2);
      const a3 = lerp(p2, p3, t2, t3);
      const b1 = lerp(a1, a2, 0, t2);
      const b2 = lerp(a2, a3, t1, t3);
      out.push(lerp(b1, b2, t1, t2));
    }
  }
  return out;
}
