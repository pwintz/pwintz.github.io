---
published: false
title: Pointwise Convergence
term: pointwise convergence
applies_to: sequences of functions
synonyms: [converges pointwise]
levels:
  undergraduate:
    text: |-
      Consider a function $f$ and a [sequence](/dictionary/definitions/sequence) of functions $f_1, f_2, \dots$ on a set $X$.
      The sequence $f_n$ _converges pointwise_ to $f$ if, for every $x \in X$, the sequence of numbers $f_n(x)$ [converges](/dictionary/definitions/limit-of-sequence) to $f(x)$: for every $x \in X$ and every $\varepsilon > 0$, there exists $N \in \nats$ such that

      $$\abs{f_n(x) - f(x)} < \varepsilon \quad \text{for all } n \geq N.$$

      The number $N$ may depend on both $\varepsilon$ and $x$.
    figure:
      widget: function-plot
      params:
        x: [-0.1, 1.15]
        y: [-0.1, 1.15]
        curves:
          - { f: "x", from: 0, to: 1, ends: "[]", color: 0, key: 'f_n(x) = x^n \text{ for } n = 1, 2, 4, 8, 16, 32' }
          - { f: "x^2", from: 0, to: 1, ends: "[]", color: 0 }
          - { f: "x^4", from: 0, to: 1, ends: "[]", color: 0 }
          - { f: "x^8", from: 0, to: 1, ends: "[]", color: 0 }
          - { f: "x^16", from: 0, to: 1, ends: "[]", color: 0 }
          - { f: "x^32", from: 0, to: 1, ends: "[]", color: 0 }
          - { f: "0", from: 0, to: 1, ends: "[)", color: 1, key: 'f(x) = \lim_{n \to \infty} x^n' }
        points:
          - { at: [1, 1], color: 1 }
      alt: "The graphs of the functions x^n on [0, 1] for n = 1, 2, 4, 8, 16, and 32, and their pointwise limit f, which is 0 for 0 ≤ x < 1 and 1 at x = 1. At each x below 1, the values x^n approach 0, but more slowly for x closer to 1."
properties:
  - |-
    [Uniform convergence](/dictionary/definitions/uniform-convergence) implies pointwise convergence.
  - |-
    A pointwise limit of [continuous](/dictionary/definitions/continuous) functions need not be continuous.
  - |-
    On a [finite set](/dictionary/definitions/finite-set) $X$, pointwise convergence and [uniform convergence](/dictionary/definitions/uniform-convergence) are the same.
---
Pointwise convergence checks each point separately, so the convergence can be slower and slower at different points, with no single $N$ that works for every $x$.
Requiring one $N$ for all $x$ gives [uniform convergence](/dictionary/definitions/uniform-convergence).
See [Pointwise vs. Uniform Convergence](/dictionary/distinctions/pointwise-vs-uniform-convergence).
