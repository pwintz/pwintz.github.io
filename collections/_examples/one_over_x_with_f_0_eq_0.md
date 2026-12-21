---
title: '$f(x) = \frac{1}{x}$ for $x \neq 0$, $f(0) = 0$, at $x = 0$'
level: high-school
description: |-
  The function $f$ is

  $$f(x) = \begin{cases} \frac{1}{x} & \text{if } x \neq 0, \\ 0 & \text{if } x = 0. \end{cases}$$
figure:
  widget: function-plot
  params:
    x: [-3, 3]
    y: [-5, 5]
    curves:
      - {"f": "1/x", "label": "f(x) = 1/x"}
    points:
      - {"at": [0, 0], "label": "f(0) = 0"}
  # caption: |-
  #   The graph of $f(x) = 1/x$ for $x \neq 0$, with $f(0) = 0$ (dot).
  alt: "The graph of f, which is 1/x for x not equal to 0, a hyperbola in two pieces for positive and negative x, and the point (0, 0)."
is: [infinite_discontinuity]
is_not: [
  removable_discontinuity,
  jump_discontinuity,
  oscillating_discontinuity
]
why:
  removable_discontinuity: >-
    $f(x) = 1/x$ for $x \neq 0$, $f(0) = 0$, has no removable discontinuity at $0$, because $1/x$ has no limit as $x \to 0$.
  jump_discontinuity: >-
    $f(x) = 1/x$ for $x \neq 0$, $f(0) = 0$, has no jump discontinuity at $0$, because the one-sided limits at $0$ do not exist as numbers.
  infinite_discontinuity: >-
    $f(x) = 1/x$ for $x \neq 0$, $f(0) = 0$, has an infinite discontinuity at $0$, because $1/x \to \infty$ as $x \to 0^{+}$ and $1/x \to -\infty$ as $x \to 0^{-}$.
  oscillating_discontinuity: >-
    $f(x) = 1/x$ for $x \neq 0$, $f(0) = 0$, has no oscillating discontinuity at $0$, because $f$ is unbounded near $0$ and moves steadily toward $\pm\infty$ instead of swinging.
---
