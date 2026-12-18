import { test } from "node:test";
import assert from "node:assert/strict";
import { fitByPosition, fitToCodomain, mapForDomain, parseSetText, imageOf, listWords, missedOutputs, notIdentity, preimageOf, rangeOf, runs, setTex, sharedOutputs } from "../src/figures/set_map";

const domain = ["1", "2", "3"];
const codomain = ["4", "5", "6", "7"];
const map = ["4", "6", "5"];

test("the range, image, and preimage of a function between finite sets", () => {
  assert.deepEqual(rangeOf(["5", "4", "5"], codomain), ["4", "5"]);
  assert.deepEqual(imageOf(domain, map, codomain, ["2", "3"]), ["5", "6"]);
  assert.deepEqual(imageOf(domain, map, codomain, []), []);
  assert.deepEqual(preimageOf(domain, ["5", "4", "5"], ["5", "7"]), ["1", "3"]);
  assert.deepEqual(preimageOf(domain, map, ["7"]), []);
});

test("surjectivity and injectivity are found from the missed and shared outputs", () => {
  assert.deepEqual(missedOutputs(map, codomain), ["7"]);
  assert.deepEqual(missedOutputs(map, ["4", "5", "6"]), []);
  assert.deepEqual(sharedOutputs(domain, map), []);
  assert.deepEqual(sharedOutputs(domain, ["4", "5", "4"]), [{ output: "4", inputs: ["1", "3"] }]);
  assert.deepEqual(sharedOutputs(domain, ["4", "4", "4"]), [{ output: "4", inputs: ["1", "2", "3"] }]);
});

test("outputs outside a smaller codomain move to its nearest element", () => {
  const fit = fitToCodomain(domain, ["4", "6", "7"], ["4", "5"], codomain);
  assert.deepEqual(fit.map, ["4", "5", "5"]);
  assert.deepEqual(fit.moved, ["2", "3"]);
  assert.deepEqual(fitToCodomain(domain, map, codomain, codomain), { map, moved: [] });
});

test("runs, lists, and set TeX", () => {
  assert.deepEqual(runs(5, i => [0, 1, 3].includes(i)), [[0, 1], [3, 3]]);
  assert.deepEqual(runs(3, () => false), []);
  assert.equal(listWords(["1"]), "1");
  assert.equal(listWords(["1", "2"]), "1 and 2");
  assert.equal(listWords(["1", "2", "3"], "or"), "1, 2, or 3");
  assert.equal(setTex(["4", "5"]), "\\setdef{4, 5}");
  assert.equal(setTex([]), "\\varnothing");
});

test("a function is an identity function when its codomain is its domain and each input maps to itself", () => {
  assert.deepEqual(notIdentity(domain, domain, domain), { extra: [], moved: [] });
  assert.deepEqual(notIdentity(domain, domain, ["1", "2", "3", "4"]), { extra: ["4"], moved: [] });
  assert.deepEqual(notIdentity(domain, ["1", "3", "3"], domain), { extra: [], moved: ["2"] });
});

test("typed sets, and the outputs when the sets change", () => {
  assert.deepEqual(parseSetText("1, 2,3  a"), ["1", "2", "3", "a"]);
  assert.equal(typeof parseSetText(""), "string");
  assert.equal(typeof parseSetText("1, 1"), "string");
  assert.equal(typeof parseSetText("1, x+y"), "string");
  assert.equal(typeof parseSetText("1, 2, 3, 4, 5, 6, 7, 8"), "string");
  // 1 and 2 keep their outputs; 9 is new, and maps to the codomain's elements in turn.
  assert.deepEqual(mapForDomain(new Map([["1", "5"], ["2", "4"], ["3", "6"]]), ["1", "2", "9"], ["4", "5", "6"]), ["5", "4", "6"]);
  // 7 is gone from the codomain, so the output 7 moves to the element in its place.
  assert.deepEqual(fitByPosition(["4", "7"], ["4", "5", "6", "7"], ["4", "5", "8", "9"]), ["4", "9"]);
  assert.deepEqual(fitByPosition(["7"], ["4", "5", "6", "7"], ["4", "5"]), ["5"]);
});
