---
title: '$f(x) = x^2 \sin(1/x)$ for $x \neq 0$, $f(0) = 0$'
level: undergraduate
description: |-
  The function $f$ is

  $$f(x) = \begin{cases} x^2 \sin(1/x) & \text{if } x \neq 0, \\ 0 & \text{if } x = 0. \end{cases}$$
figure:
  widget: function-plot
  params:
    x: [-0.5, 0.5]
    y: [-0.25, 0.25]
    curves:
      - {"f": "x^2 sin(1/x)", "label": "f", "samples": 8000}
    points:
      - {"at": [0, 0]}
  caption: |-
    The graph of $f(x) = x^2 \sin(1/x)$, with $f(0) = 0$ (dot).
  alt: "The graph of f, which oscillates faster and faster toward x = 0 while its height shrinks like x squared, and the point (0, 0)."
is: [
  odd_function,
  differentiable
]
is_not: [
  continuously_differentiable,
  smooth,
  analytic
]
why:
  odd_function: >-
    $f(x) = x^2 \sin(1/x)$ for $x \neq 0$, $f(0) = 0$, is odd, because $(-x)^2 \sin(-1/x) = -x^2 \sin(1/x)$ for every $x \neq 0$, and $f(0) = 0$.
  continuously_differentiable: >-
    $f(x) = x^2 \sin(1/x)$ for $x \neq 0$, $f(0) = 0$, is not continuously differentiable, because $f^{\prime}(x) = 2x \sin(1/x) - \cos(1/x)$ has no limit as $x \to 0$.
  differentiable: >-
    $f(x) = x^2 \sin(1/x)$ for $x \neq 0$, $f(0) = 0$, is differentiable at every $x$: away from $0$, the product and chain rules give $f^{\prime}(x) = 2x \sin(1/x) - \cos(1/x)$, and at $0$, the difference quotient $(h^2 \sin(1/h))/h = h \sin(1/h)$ tends to $0$ because $\abs{h \sin(1/h)} \leq \abs{h}$, so $f^{\prime}(0) = 0$.
  smooth: >-
    $f(x) = x^2 \sin(1/x)$ for $x \neq 0$, $f(0) = 0$, is not smooth, because $f^{\prime}(x) = 2x \sin(1/x) - \cos(1/x)$ has no limit as $x \to 0$.
  analytic: >-
    $f(x) = x^2 \sin(1/x)$ for $x \neq 0$, $f(0) = 0$, is not analytic, because $f^{\prime}(x) = 2x \sin(1/x) - \cos(1/x)$ has no limit as $x \to 0$.
---
