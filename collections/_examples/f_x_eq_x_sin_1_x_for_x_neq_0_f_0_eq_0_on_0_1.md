---
published: false
title: '$f(x) = x \sin(1/x)$ for $x \neq 0$, $f(0) = 0$, on $[0, 1]$'
level: undergraduate
description: |-
  The function $f$ on $[0, 1]$ is

  $$f(x) = \begin{cases} x \sin(1/x) & \text{if } 0 < x \leq 1, \\ 0 & \text{if } x = 0. \end{cases}$$
figure:
  widget: function-plot
  params:
    x: [-0.1, 1.1]
    y: [-0.4, 0.9]
    curves:
      - {"f": "x sin(1/x)", "label": "f", "samples": 8000, "from": 0, "to": 1, "ends": " ]"}
    points:
      - {"at": [0, 0]}
  caption: |-
    The graph of $f(x) = x \sin(1/x)$ on $(0, 1]$, with $f(0) = 0$ (dot).
  alt: "The graph of f on the interval from 0 to 1, which oscillates faster and faster toward x = 0 while its height shrinks to 0, and its endpoints at x = 0 and x = 1."
is: [uniformly_continuous]
is_not: [absolutely_continuous]
why:
  absolutely_continuous: >-
    The function $f(x) = x \sin(1/x)$ for $x \neq 0$, $f(0) = 0$, is not absolutely continuous on $[0, 1]$, because $f$ does not have bounded variation: near $0$, the graph of $f$ swings up and down by amounts of size about $2/((n + 1/2) \pi)$, and these amounts add up to $\infty$, like the harmonic series ([source](https://en.wikipedia.org/wiki/Absolute_continuity#Examples)).
  uniformly_continuous: >-
    The function $f(x) = x \sin(1/x)$ is uniformly continuous on $[0, 1]$, because it is continuous on a compact interval.
---
