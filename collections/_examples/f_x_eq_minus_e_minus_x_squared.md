---
title: '$f(x) = -e^{-x^2}$'
level: high-school
figure:
  widget: function-plot
  params:
    x: [-3, 3]
    y: [-1.25, 0.5]
    curves:
      - { f: "-exp(-x^2)", label: f }
  caption: |-
    The graph of $f(x) = -e^{-x^2}$.
  alt: "The graph of f, which has its minimum, -1, at x = 0 and increases toward 0 on both sides."
is: [
  even_function,
  pseudoconvex_function,
  quasiconvex_function
]
is_not: [convex_function]
why:
  even_function: >-
    The function $f(x) = -e^{-x^2}$ is even, because $(-x)^2 = x^2$, so $f(-x) = f(x)$ for every real number $x$.
  convex_function: >-
    The function $f(x) = -e^{-x^2}$ is not convex, because its second derivative, $f^{\prime\prime}(x) = (2 - 4x^2) e^{-x^2}$, is negative for $\abs{x} > 1/\sqrt{2}$.
  pseudoconvex_function: >-
    The function $f(x) = -e^{-x^2}$ is pseudoconvex.
    Its derivative $f^{\prime}(x) = 2x e^{-x^2}$ has the same sign as $x$, so if $x \neq 0$ and $f^{\prime}(x)(y - x) \geq 0$, then $y$ is on the same side of $0$ as $x$ and $\abs{y} \geq \abs{x}$, which gives $f(y) \geq f(x)$.
    At $x = 0$, $f(y) \geq -1 = f(0)$ for every $y$.
  quasiconvex_function: >-
    The function $f(x) = -e^{-x^2}$ is quasiconvex, because $f$ decreases on $(-\infty, 0]$ and increases on $[0, \infty)$, so each sublevel set of $f$ is empty, a closed interval centered at $0$, or all of $\reals$.
---
