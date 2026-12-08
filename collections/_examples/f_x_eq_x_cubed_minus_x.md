---
published: false
title: '$f(x) = x^3 - x$'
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
  caption: |-
    The graph of $f(x) = x^3 - x$, with the points at $x = -1$, $x = -1/2$, and $x = 0$ (dots).
  alt: "The graph of f(x) = x cubed minus x, which has its zeros at -1, 0, and 1, a local maximum between -1 and 0, and a local minimum between 0 and 1, with the points at x = -1, -1/2, and 0."
is_not: [quasiconvex_function]
why:
  quasiconvex_function: >-
    The function $f(x) = x^3 - x$ is not quasiconvex, because $f(-1/2) = 3/8$ is larger than both $f(-1) = 0$ and $f(0) = 0$, although $-1/2$ is between $-1$ and $0$.
---
