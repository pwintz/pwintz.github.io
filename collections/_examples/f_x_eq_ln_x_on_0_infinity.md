---
published: false
title: '$f(x) = \ln x$ on $(0, \infty)$'
level: high-school
figure:
  widget: function-plot
  params:
    x: [0, 5]
    y: [-3, 2]
    curves:
      - { f: "ln(x)", from: 0.01, label: f }
  caption: |-
    The graph of $f(x) = \ln x$.
  alt: "A curve that rises steeply from far below near x = 0, crosses the x-axis at x = 1, and then rises more and more slowly."
is: [
  pseudoconvex_function,
  quasiconvex_function
]
is_not: [convex_function]
why:
  convex_function: >-
    The function $f(x) = \ln x$ on $(0, \infty)$ is not convex, because its second derivative, $-1/x^2$, is negative for every $x > 0$.
  pseudoconvex_function: >-
    The function $f(x) = \ln x$ on $(0, \infty)$ is pseudoconvex, because its derivative $1/x$ is positive, so $f^{\prime}(x)(y - x) \geq 0$ implies $y \geq x$, and so $\ln y \geq \ln x$.
  quasiconvex_function: >-
    The function $f(x) = \ln x$ on $(0, \infty)$ is quasiconvex, because each sublevel set $\setdef{x > 0 \suchthat \ln x \leq c}$ is the interval $(0, e^c]$.
---
