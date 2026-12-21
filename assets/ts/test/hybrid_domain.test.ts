import { test } from "node:test";
import assert from "node:assert/strict";
import { assertClose } from "./helpers";
import {
  HybridDomain, arcKinds, arcValues, domainIntervals, intervalVerdict, jumpTimes, kindName, kindVerdict, kindsSentence,
} from "../src/figures/hybrid_domain";

const dom = (jumps: number[], T: number, endless = false): HybridDomain => ({ jumps, T, endless });
const kinds = (d: HybridDomain) => Object.entries(arcKinds(d)).filter(([, yes]) => yes).map(([k]) => k).sort();

test("jumpTimes continues endless jumps toward T, at T once a jump is there, or evenly for T = ∞", () => {
  assert.deepEqual(jumpTimes(dom([0.8, 1.5], 3), 5), [0, 0.8, 1.5]);
  const zeno = jumpTimes(dom([0.5, 0.75], 1, true), 4);
  assert.equal(zeno.length, 5);
  assertClose(zeno[3], 0.875);
  assertClose(zeno[4], 0.9375);
  assert.deepEqual(jumpTimes(dom([0.5, 1], 1, true), 4), [0, 0.5, 1, 1, 1]);
  assert.deepEqual(jumpTimes(dom([1, 1.5], Infinity, true), 4), [0, 1, 1.5, 2, 2.5]);
  // Without a spacing to repeat, the jumps go on 0.75 apart.
  assert.deepEqual(jumpTimes(dom([], Infinity, true), 2), [0, 0.75, 1.5]);
});

test("domainIntervals gives the times at each j, up to the last jump or the top of the view", () => {
  assert.deepEqual(domainIntervals(dom([0.8, 1.5], 3), 5), [[0, 0.8], [0.8, 1.5], [1.5, 3]]);
  assert.deepEqual(domainIntervals(dom([], Infinity), 5), [[0, Infinity]]);
  assert.deepEqual(domainIntervals(dom([0, 0], 0), 5), [[0, 0], [0, 0], [0, 0]]);
  assert.equal(domainIntervals(dom([0.5], 1, true), 3).length, 4);
});

test("arcKinds tells apart the kinds of hybrid arcs by their domains", () => {
  assert.deepEqual(kinds(dom([], 3)), ["compact", "continuous", "eventually_continuous", "nontrivial"]);
  assert.deepEqual(kinds(dom([], Infinity)), ["complete", "continuous", "eventually_continuous", "nontrivial"]);
  assert.deepEqual(kinds(dom([0, 0, 0], 0)), ["compact", "discrete", "eventually_discrete", "nontrivial"]);
  assert.deepEqual(kinds(dom([0.8, 1.5, 2.2], Infinity)), ["complete", "eventually_continuous", "nontrivial"]);
  assert.deepEqual(kinds(dom([1, 1.8, 1.8], 1.8)), ["compact", "eventually_discrete", "nontrivial"]);
  assert.deepEqual(kinds(dom([0.5, 0.75], 1, true)), ["complete", "genuinely_zeno", "nontrivial", "zeno"]);
  assert.deepEqual(kinds(dom([0.5, 1], 1, true)), ["complete", "eventually_discrete", "nontrivial", "zeno"]);
  assert.deepEqual(kinds(dom([], 0, true)), ["complete", "discrete", "eventually_discrete", "nontrivial", "zeno"]);
  assert.deepEqual(kinds(dom([1], Infinity, true)), ["complete", "nontrivial"]);
  // The single point (0, 0).
  assert.deepEqual(kinds(dom([], 0)), ["compact"]);
});

test("kindVerdict says whether the arc has the kind, and why", () => {
  assert.deepEqual(kindVerdict(dom([], 3), "continuous"), { yes: true, html: "<i>φ</i> is continuous: it never jumps." });
  assert.equal(kindVerdict(dom([0.8], 3), "continuous").html, "<i>φ</i> is not continuous: it jumps, at <i>t</i> = 0.80.");
  assert.equal(kindVerdict(dom([0.8], 3), "discrete").html, "<i>φ</i> is not discrete: it flows, from <i>t</i> = 0.00 to <i>t</i> = 0.80 at <i>j</i> = 0.");
  assert.equal(kindVerdict(dom([], 0), "continuous").html, "<i>φ</i> is not continuous: its domain is the single point (0, 0).");
  assert.equal(kindVerdict(dom([1, 1.8], 1.8), "eventually_continuous").yes, false);
  assert.match(kindVerdict(dom([1, 1.8], 1.8), "eventually_discrete").html, /jumps at its final time <i>T<\/i> = 1\.80/);
  assert.match(kindVerdict(dom([0.5, 1], 1, true), "genuinely_zeno").html, /it is Zeno, but it reaches its final time: \(1\.00, 1\) is in its domain/);
  assert.match(kindVerdict(dom([0.5, 0.75], 1, true), "eventually_discrete").html, /approach <i>T<\/i> = 1\.00 without reaching it/);
  assert.equal(kindName("genuinely_zeno"), "genuinely Zeno");
  assert.equal(kindName("eventually_continuous"), "eventually continuous");
});

test("kindsSentence lists the kinds that the arc has", () => {
  assert.equal(kindsSentence(dom([0.8], 3)), "<i>φ</i> is nontrivial, compact, and eventually continuous.");
  assert.equal(kindsSentence(dom([0.5, 0.75], 1, true)), "<i>φ</i> is nontrivial, complete, and genuinely Zeno.");
  assert.equal(kindsSentence(dom([], 0)), "<i>φ</i> is trivial: its domain is the single point (0, 0).");
});

test("intervalVerdict checks that each interval starts where the one before it ends", () => {
  assert.equal(intervalVerdict([[0, 1], [1, 2.5], [2.5, Infinity]]).yes, true);
  assert.match(intervalVerdict([[0.3, 1]]).html, /start at <i>t<\/i> = 0\.30 instead of <i>t<\/i> = 0/);
  assert.match(intervalVerdict([[0, 1], [1.5, 2]]).html, /there is a gap/);
  assert.match(intervalVerdict([[0, 1], [0.6, 2]]).html, /start at <i>t<\/i> = 0\.60, before those at <i>j<\/i> = 0 end/);
});

test("arcValues: the arc grows at the rate 1/2 while it flows, and each jump halves it", () => {
  assert.deepEqual(arcValues([[0, 2], [2, 2], [2, 4]]), [[1, 2], [1, 1], [0.5, 1.5]]);
  assert.deepEqual(arcValues([[0, Infinity]]), [[1, Infinity]]);
});
