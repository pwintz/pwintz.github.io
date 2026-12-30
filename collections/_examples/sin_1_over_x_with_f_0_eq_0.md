---
title: '$f(x) = \sin(1/x)$ for $x \neq 0$, $f(0) = 0$, at $x = 0$'
level: undergraduate
description: |-
  The function 

  $$f(x) = \begin{cases} \sin(1/x) & \text{if } x \neq 0, \\ 0 & \text{if } x = 0. \end{cases}$$
figure:
  widget: function-plot
  params:
    x: [-1, 1]
    y: [-1.4, 1.4]
    curves:
      - {"f": "sin(1/x)", "label": "f", "samples": 10000}
    points:
      - {"at": [0, 0]}
  # caption: |-
  #   The graph of $f(x) = \sin(1/x)$ for $x \neq 0$, with $f(0) = 0$ (dot).
  alt: "The graph of f, which is sin(1/x) for x not equal to 0 and oscillates between -1 and 1 faster and faster from both sides toward x = 0, and the point (0, 0)."
is: [oscillating_discontinuity]
is_not: [
  removable_discontinuity,
  jump_discontinuity,
  infinite_discontinuity
]
values:
  limsup_function: '$\limsup_{x \to 0} f(x) = 1$'
  liminf_function: '$\liminf_{x \to 0} f(x) = -1$'
why:
  limsup_function: >-
    For every $\delta > 0$, the supremum of $\sin(1/x)$ over the points $x$ such that $0 < \abs{x} < \delta$ is $1$, because $\sin(1/x) \leq 1$, and $\sin(1/x) = 1$ at the points $x = 1/(\pi/2 + 2 \pi n)$, which converge to $0$ as $n \to \infty$.
  liminf_function: >-
    For every $\delta > 0$, the infimum of $\sin(1/x)$ over the points $x$ such that $0 < \abs{x} < \delta$ is $-1$, because $\sin(1/x) \geq -1$, and $\sin(1/x) = -1$ at the points $x = 1/(3 \pi/2 + 2 \pi n)$, which converge to $0$ as $n \to \infty$.
  removable_discontinuity: >-
    $f(x) = \sin(1/x)$ for $x \neq 0$, $f(0) = 0$, has no removable discontinuity at $0$, because $\lim_{x \to 0} \sin(1/x)$ does not exist, so no choice of $f(0)$ makes $f$ continuous.
  jump_discontinuity: >-
    $f(x) = \sin(1/x)$ for $x \neq 0$, $f(0) = 0$, has no jump discontinuity at $0$, because neither one-sided limit at $0$ exists.
  infinite_discontinuity: >-
    $f(x) = \sin(1/x)$ for $x \neq 0$, $f(0) = 0$, has no infinite discontinuity at $0$, because $\abs{f(x)} \leq 1$ for every $x$.
  oscillating_discontinuity: >-
    $f(x) = \sin(1/x)$ for $x \neq 0$, $f(0) = 0$, has an oscillating discontinuity at $0$, because $f$ is bounded, but $f(x)$ takes the values $1$ and $-1$ at points $x = 1/(\pi/2 + 2\pi n)$ and $x = 1/(3\pi/2 + 2\pi n)$ arbitrarily close to $0$ on each side.
---
