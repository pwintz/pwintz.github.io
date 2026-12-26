---
title: 'The Cantor function on $[0, 1]$'
level: undergraduate
description: >-
  The Cantor function $c$, also called the devil's staircase, is constant on each of the intervals removed to build the Cantor set: $c = 1/2$ on $[1/3, 2/3]$, $c = 1/4$ on $[1/9, 2/9]$, $c = 3/4$ on $[7/9, 8/9]$, and so on, with $c(0) = 0$ and $c(1) = 1$.
  Between those intervals, on the Cantor set, $c$ rises continuously.
figure:
  widget: function-plot
  params:
    x: [-0.1, 1.1]
    y: [-0.1, 1.1]
    curves:
      - {"f": "cantor(x)", "samples": 4000, "from": 0, "to": 1, "ends": "[]"}
  caption: |-
    The graph of the Cantor function.
  alt: "The graph of the Cantor function, which increases from (0, 0) to (1, 1) and is constant on infinitely many intervals, the longest at height 1/2 over the middle third."
is: [
  Holder_continuous,
  uniformly_continuous,
  continuous
]
is_not: [
  Lipschitz_continuous,
  absolutely_continuous,
  locally_absolutely_continuous,
  continuously_differentiable
]
why:
  Lipschitz_continuous: >-
    The Cantor function is not Lipschitz continuous, because it rises by $2^{-n}$ over intervals of length $3^{-n}$, so its slopes are unbounded.
  uniformly_continuous: >-
    The Cantor function is uniformly continuous because it is continuous on the compact interval $[0, 1]$.
  absolutely_continuous: >-
    The Cantor function is not absolutely continuous: it rises from $0$ to $1$, but its derivative is $0$ almost everywhere, so it is not the integral of its derivative.
  locally_absolutely_continuous: >-
    The Cantor function is not locally absolutely continuous, because $[0, 1]$ is itself a closed bounded interval in $[0, 1]$, and the Cantor function is not absolutely continuous on $[0, 1]$.
  Holder_continuous: >-
    The Cantor function is Hölder continuous with $\alpha = \log 2 / \log 3$, because it rises by at most $2^{-n}$ over each interval of length $3^{-n}$.
  continuous: >-
    The Cantor function is continuous, because it is nondecreasing and takes every value in $[0, 1]$, so it has no jumps.
  continuously_differentiable: >-
    The Cantor function is not continuously differentiable, because the Cantor function is not differentiable at the points of the Cantor set, where its difference quotients grow without bound.
---
