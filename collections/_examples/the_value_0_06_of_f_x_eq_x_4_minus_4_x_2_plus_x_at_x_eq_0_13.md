---
published: false
title: 'The value $f(0.13) \approx 0.06$ of $f(x) = x^4 - 4x^2 + x$, its local maximum'
level: high-school
figure:
  widget: local-extremum
  params:
    c: local_max
    check: max
    delta: 0.8
  caption: |-
    The graph of $f(x) = x^4 - 4x^2 + x$, the point $c \approx 0.13$ (draggable), the value $f(c) \approx 0.06$ (dashed), and the interval $(c - \delta, c + \delta)$.
  alt: "The graph of f(x) = x^4 − 4x^2 + x near its local maximum f(0.13) ≈ 0.06, with an interval around c = 0.13 whose width can be changed. Every δ up to about 1.74 works, so f(0.13) is a local maximum, but f has larger values far from 0.13, so f(0.13) is not the largest value of f."
is: [extremum]
is_not: [optimum]
why:
  extremum: >-
    The value $f(0.13) \approx 0.06$ of $f(x) = x^4 - 4x^2 + x$ is an extremum of $f$, a local maximum, because $f(x) \leq f(0.13)$ for every $x$ near $0.13$.
  optimum: >-
    The value $f(0.13) \approx 0.06$ of $f(x) = x^4 - 4x^2 + x$ is not the optimum of the problem of maximizing $f$ over $\reals$, because $f(x) \to \infty$ as $x \to \infty$, so that problem has no optimum.
---
