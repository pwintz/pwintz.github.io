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
      widget: pointwise-convergence
      aspect: 1 / 1
      params:
        epsilon: 0.1
      alt: "Above, the graphs of several functions f_n of a sequence and its candidate limit f, with a point x of the domain and the heights within ε of f(x); below, the numbers f_n(x) plotted against n, with the band within ε of f(x) and the N after which every f_n(x) stays in the band. The reader drags x, sets ε, and chooses among sequences that converge pointwise, such as f_n(x) = x^n on [0, 1], where N grows as x nears 1, and sequences that don't converge to f, such as x^n with f = 0, which fails at x = 1."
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
