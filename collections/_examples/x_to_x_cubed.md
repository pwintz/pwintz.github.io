---
title: '$x \mapsto x^3$'
level: high-school
figure:
  widget: function-plot
  params:
    x: [-2, 2]
    y: [-5, 5]
    curves:
      - {"f": "x^3"}
  caption: |-
    The graph of $x \mapsto x^3$.
  alt: "The graph of y = x cubed, which passes through the origin with slope 0, decreases steeply to the left, and increases steeply to the right."
is: [
  odd_function,
  quasiconvex_function,
  monotonic_function
]
is_not: [
  even_function,
  convex_function,
  pseudoconvex_function
]
why:
  even_function: >-
    The function $x \mapsto x^3$ is not even, because $(-1)^3 = -1$ differs from $1^3 = 1$.
  odd_function: >-
    The function $x \mapsto x^3$ is odd, because $(-x)^3 = (-1)^3 x^3 = -x^3$ for every real number $x$.
  convex_function: >-
    The function $x \mapsto x^3$ is not convex, because its second derivative, $6x$, is negative for $x < 0$.
  # TODO: I need to review this "why". It doesn't clearly connect to the definition.
  pseudoconvex_function: >-
    The function $x \mapsto x^3$ is not pseudoconvex, because its derivative $3x^2$ is $0$ at $x = 0$, so the tangent line at $0$ is flat, but $(-1)^3 = -1$ is less than $0^3 = 0$.
  quasiconvex_function: >-
    The function $x \mapsto x^3$ is quasiconvex, because each sublevel set $\setdef{x \suchthat x^3 \leq c}$ is the interval $(-\infty, \sqrt[3]{c}\,]$.
  monotonic_function: >-
    The function $x \mapsto x^3$ is monotonic, because it is nondecreasing: $x \leq y$ implies $x^3 \leq y^3$.
---
