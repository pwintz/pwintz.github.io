---
published: false
title: 'The value $f(1.35) \approx -2.62$ of $f(x) = x^4 - 4x^2 + x$, its local minimum on the right'
level: high-school
figure:
  widget: local-extremum
  params:
    c: local_min
    check: min
    delta: 0.8
  caption: |-
    The graph of $f(x) = x^4 - 4x^2 + x$, the point $c \approx 1.35$ (draggable), the value $f(c) \approx -2.62$ (dashed), and the interval $(c - \delta, c + \delta)$.
  alt: "The graph of f(x) = x^4 − 4x^2 + x near its local minimum f(1.35) ≈ −2.62, with an interval around c = 1.35 whose width can be changed. Every δ up to about 2.08 works, so f(1.35) is a local minimum, but f(−1.47) ≈ −5.44 is smaller, so f(1.35) is not the smallest value of f."
is: [extremum]
is_not: [optimum]
why:
  extremum: >-
    The value $f(1.35) \approx -2.62$ of $f(x) = x^4 - 4x^2 + x$ is an extremum of $f$, a local minimum, because $f(x) \geq f(1.35)$ for every $x$ near $1.35$.
  optimum: >-
    The value $f(1.35) \approx -2.62$ of $f(x) = x^4 - 4x^2 + x$ is not the optimum of the problem of minimizing $f$ over $\reals$, because $f$ takes the smaller value $f(-1.47) \approx -5.44$.
---
