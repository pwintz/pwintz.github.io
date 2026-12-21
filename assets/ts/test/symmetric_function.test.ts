// Tests for the even and odd function figure (symmetric_function.ts).
import { test } from "node:test";
import assert from "node:assert/strict";
import { EVEN, ODD, SymmetryExample, compareAt, formulaTex, inDomain } from "../src/figures/symmetric_function";

const samples = Array.from({ length: 49 }, (_, k) => -2.4 + 0.1 * k);
const symmetricDomain = (ex: SymmetryExample) => !ex.domain || Math.abs(ex.domain[0] + ex.domain[1]) < 1e-12;

test("each example is even (or odd) exactly when the figure says so", () => {
  for (const [examples, kind] of [[EVEN, "even"], [ODD, "odd"]] as const) {
    for (const ex of examples) {
      const holds = symmetricDomain(ex) && samples.every(x => {
        const target = kind === "even" ? ex.f(x) : -ex.f(x);
        return Math.abs(ex.f(-x) - target) <= 1e-9 * Math.max(1, Math.abs(target));
      });
      assert.equal(holds, ex.symmetric, `${kind}: ${ex.id}`);
    }
  }
  // Each list has examples of both answers, and distinct ids.
  for (const examples of [EVEN, ODD]) {
    assert.ok(examples.some(ex => ex.symmetric) && examples.some(ex => !ex.symmetric));
    assert.equal(new Set(examples.map(ex => ex.id)).size, examples.length);
  }
});

test("compareAt compares f(−x) with f(x) or −f(x) as the figure shows them, and finds −x outside the domain", () => {
  const square = EVEN.find(ex => ex.id === "square")!;
  assert.deepEqual(compareAt(square, "even", 1.2), { value: 1.44, target: 1.44, agree: true });
  const shifted = EVEN.find(ex => ex.id === "shifted-square")!;
  const c = compareAt(shifted, "even", 1.2);
  assert.equal(c.agree, false);
  // Equal at x = 0 even for a function that isn't even.
  assert.equal(compareAt(shifted, "even", 0).agree, true);
  const cube = ODD.find(ex => ex.id === "cube")!;
  assert.equal(compareAt(cube, "odd", 1.5).agree, true);
  assert.equal(compareAt(cube, "even", 1.5).agree, false);
  // Values that differ by less than the rounding of the box count as equal, as the box shows them.
  const almost: SymmetryExample = { id: "almost", name: "", tex: "", f: x => x * x + 0.001 * x, symmetric: false, y: [0, 1] };
  assert.equal(compareAt(almost, "even", 1).agree, true);
  // −1.5 is outside [−1, 2].
  const interval = EVEN.find(ex => ex.id === "square-on-interval")!;
  assert.deepEqual(compareAt(interval, "even", 1.5), { value: null, target: 2.25, agree: false });
  assert.equal(compareAt(interval, "even", 0.5).agree, true);
  assert.ok(inDomain(interval, -1) && inDomain(interval, 2) && !inDomain(interval, -1.01));
});

test("formulaTex writes the domain when it isn't all of the reals", () => {
  assert.equal(formulaTex(EVEN[0]), "f(x) = x^2");
  assert.equal(formulaTex(EVEN.find(ex => ex.id === "square-on-interval")!), "f(x) = x^2 \\text{ for } -1 \\leq x \\leq 2");
});
