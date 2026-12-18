---
published: false
title: '$f(x) = x + 1/x$ on $[1, \infty)$'
level: undergraduate
figure:
  widget: function-plot
  aspect: 4 / 3
  params:
    x: [0, 6]
    y: [0, 7]
    curves:
      - { f: "x + 1/x", from: 1, ends: "[ ", color: 0, label: 'f(x) = x + 1/x', label_at: 2 }
      - { f: "x", color: 6, dash: true, label: 'y = x', label_at: 4 }
  alt: "The graph of f(x) = x + 1/x for x ≥ 1, which stays above the line y = x and gets closer to it as x grows, so f has no fixed point."
is_not: [contraction_map]
why:
  contraction_map: |-
    The function $f(x) = x + 1/x$ on $[1, \infty)$ is not a contraction, even though it shrinks the distance between every two different numbers.
    For $1 \leq x < y$,

    $$\abs{f(x) - f(y)} = \left( 1 - \frac{1}{x y} \right) \abs{x - y} < \abs{x - y},$$

    but the factor $1 - 1/(x y)$ approaches $1$ as $x$ and $y$ grow, so no single $L < 1$ works for all $x$ and $y$.
    The interval $[1, \infty)$ is complete, but $f$ has no fixed point, because $x + 1/x > x$ for every $x$.
---
