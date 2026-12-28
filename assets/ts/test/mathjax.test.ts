import assert from "node:assert/strict";
import test from "node:test";
import { mathHTML } from "../src/common/mathjax";

test("math written as HTML isn't a stop for the Tab key", async () => {
  // MathJax's tex2svg gives an element with tabindex="0".
  const tex2svg = (tex: string) => {
    const attributes = new Map([["class", "MathJax"], ["tabindex", "0"]]);
    return {
      removeAttribute: (name: string) => attributes.delete(name),
      get outerHTML() { return `<m${[...attributes].map(([k, v]) => ` ${k}="${v}"`).join("")}>${tex}</m>`; },
    };
  };
  const scope = globalThis as unknown as { window?: unknown };
  const before = scope.window;
  scope.window = { MathJax: { tex2svg, typesetPromise: () => Promise.resolve() } };
  try {
    await new Promise<void>(ready => { mathHTML("p", ready); });
    assert.equal(mathHTML("p"), '<m class="MathJax">p</m>');
  } finally {
    scope.window = before;
  }
});
