---
published: false
title: '$f(x) = 1/x$, at $x = 0$'
level: high-school
figure:
  widget: function-plot
  params:
    x: [-3, 3]
    y: [-5, 5]
    curves:
      - {"f": "1/x", "label": "f"}
  caption: |-
    The graph of $f(x) = 1/x$.
  alt: "The graph of y = 1/x, a hyperbola in two pieces: one for positive x and one for negative x, each approaching the axes."
values:
  limit_of_function: '$\lim_{x \to 0} f(x)$ does not exist'
  left_limit: '$\lim_{x \to 0^{-}} f(x)$ does not exist'
  right_limit: '$\lim_{x \to 0^{+}} f(x)$ does not exist'
  limsup_function: '$\limsup_{x \to 0} f(x) = \infty$'
  liminf_function: '$\liminf_{x \to 0} f(x) = -\infty$'
why:
  limsup_function: >-
    For every $\delta > 0$, the values of $f(x) = 1/x$ at the points $x$ such that $0 < \abs{x} < \delta$ have no upper bound, because $1/x \to \infty$ as $x \to 0^{+}$.
  liminf_function: >-
    For every $\delta > 0$, the values of $f(x) = 1/x$ at the points $x$ such that $0 < \abs{x} < \delta$ have no lower bound, because $1/x \to -\infty$ as $x \to 0^{-}$.
  left_limit: >-
    The left limit of $f(x) = 1/x$ at $0$ does not exist, because $f(x) \to -\infty$ as $x \to 0^{-}$.
  right_limit: >-
    The right limit of $f(x) = 1/x$ at $0$ does not exist, because $f(x) \to \infty$ as $x \to 0^{+}$.
    The values grow without bound, so they do not approach a number.
    "$\lim_{x \to 0^{+}} f(x) = \infty$" is shorthand for this.
  limit_of_function: >-
    $1/x$ tends to $-\infty$ from the left of $0$ and to $\infty$ from the right, so neither one-sided limit exists as a real number.
    So the limit at $0$ does not exist.
---
