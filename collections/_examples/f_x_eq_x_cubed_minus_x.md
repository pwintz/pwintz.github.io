---
published: false
title: '$f(x) = x^3 - x$, as a function $f : \reals \to \reals$'
level: high-school
description: >-
  The sum of the functions $x \mapsto x^3$ and $x \mapsto -x$, which are both quasiconvex.
figure:
  widget: function-plot
  params:
    x: [-2, 2]
    y: [-2, 2]
    curves:
      - { f: "x^3 - x", label: f }
    points:
      - { at: [-1, 0], color: 1 }
      - { at: [-0.5, 0.375], color: 1 }
      - { at: [0, 0], color: 1 }
      - { at: [1, 0], color: 1 }
  caption: |-
    The graph of $f(x) = x^3 - x$, with the points at $x = -1$, $x = -1/2$, $x = 0$, and $x = 1$ (dots).
  alt: "The graph of f(x) = x cubed minus x, which has its zeros at -1, 0, and 1, a local maximum between -1 and 0, and a local minimum between 0 and 1, with the points at x = -1, -1/2, 0, and 1."
is: [
  odd_function,
  surjective
]
is_not: [
  injective,
  bijective,
  quasiconvex_function
]
why:
  odd_function: >-
    The function $f(x) = x^3 - x$ is odd, because $(-x)^3 - (-x) = -(x^3 - x)$ for every real number $x$.
  surjective: >-
    The function $f(x) = x^3 - x$, as a function $\reals \to \reals$, is surjective, because $f$ is continuous, and its values go to $-\infty$ as $x \to -\infty$ and to $\infty$ as $x \to \infty$, so every real number is an output.
  injective: >-
    The function $f(x) = x^3 - x$ is not injective, because the three inputs $-1$, $0$, and $1$ all have the output $0$.
  bijective: >-
    The function $f(x) = x^3 - x$ is not bijective, because $f$ is not injective.
  quasiconvex_function: >-
    The function $f(x) = x^3 - x$ is not quasiconvex, because $f(-1/2) = 3/8$ is larger than both $f(-1) = 0$ and $f(0) = 0$, although $-1/2$ is between $-1$ and $0$.
---
