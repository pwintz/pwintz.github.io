---
title: '$f(x) = \abs{x}$'
level: high-school
figure:
  widget: function-plot
  aspect: 4 / 3
  params:
    equal: true
    x: [-2, 2]
    y: [-0.5, 2.5]
    curves:
      - {"f": "abs(x)", "label": "f"}
  caption: |-
    The graph of $f(x) = \abs{x}$.
  alt: "The graph of y = the absolute value of x, which has its minimum, 0, at the origin, where it has a corner."
is: [
  even_function,
  idempotent,
  convex_function,
  quasiconvex_function
]
is_not: [
  differentiable,
  continuously_differentiable,
  smooth,
  analytic,
  constant_function
]
values:
  one_sided_derivative: '$f_{+}^{\prime}(0) = 1$ and $f_{-}^{\prime}(0) = -1$'
  dini_derivative: '$D^{+} f(0) = D_{+} f(0) = 1$ and $D^{-} f(0) = D_{-} f(0) = -1$'
  clarke_generalized_directional_derivative: '$f^{\circ}(0; v) = \abs{v}$'
  clarke_generalized_gradient: '$\partial f(0) = [-1, 1]$'
  subdifferential: '$\partial f(0) = [-1, 1]$'
  weak_derivative: '$f^{\prime}(x) = \operatorname{sign}(x)$'
why:
  even_function: >-
    The function $x \mapsto \abs{x}$ is even, because $\abs{-x} = \abs{x}$ for every real number $x$.
  convex_function: >-
    The function $x \mapsto \abs{x}$ is convex, because the segment between two points on its V-shaped graph lies on or above the graph.
  quasiconvex_function: >-
    The function $x \mapsto \abs{x}$ is quasiconvex, because each sublevel set $\setdef{x \suchthat \abs{x} \leq c}$ is the interval $[-c, c]$ if $c \geq 0$ and is empty if $c < 0$.
  clarke_generalized_directional_derivative: >-
    The Clarke generalized directional derivative of $\abs{x}$ at $0$ is $\abs{v}$, because the difference quotient $(\abs{t v} - 0) / t = \abs{v}$ at $y = 0$ is the largest of the difference quotients $(\abs{y + t v} - \abs{y}) / t$, which are at most $\abs{v}$.
  clarke_generalized_gradient: >-
    The Clarke generalized gradient of $\abs{x}$ at $0$ is $[-1, 1]$, the convex hull of the nearby derivatives $\pm 1$.
  subdifferential: >-
    The subdifferential of $\abs{x}$ at $0$ equals its Clarke generalized gradient, because $\abs{x}$ is convex.
  weak_derivative: >-
    The weak derivative of $\abs{x}$ is $\operatorname{sign}(x)$, because $\operatorname{sign}(x)$ satisfies the integration-by-parts formula for $\abs{x}$.
    The value of $\operatorname{sign}(x)$ at the single point $0$ does not matter.
  differentiable: >-
    $x \mapsto \abs{x}$ is not differentiable at $0$, because it has a corner there.
  idempotent: >-
    $x \mapsto \abs{x}$ is idempotent, because $\abs{\abs{x}} = \abs{x}$.
  constant_function: >-
    The function $f(x) = \abs{x}$ is not constant, because $f(0) = 0$ but $f(1) = 1$.
  continuously_differentiable: >-
    $f(x) = \abs{x}$ is not continuously differentiable, because $f$ has no derivative at $0$, so the derivative is not a continuous function on all of $\reals$.
  one_sided_derivative: >-
    At $0$, the one-sided derivatives of $\abs{x}$ are $1$ and $-1$, because the difference quotient $\abs{h} / h$ is $1$ for every $h > 0$ and $-1$ for every $h < 0$.
  dini_derivative: >-
    At $0$, the right Dini derivatives of $\abs{x}$ are both $1$, and the left Dini derivatives are both $-1$, because the difference quotient $\abs{h} / h$ is constant on each side of $0$, so its $\limsup$ and $\liminf$ agree on each side.
  smooth: >-
    $f(x) = \abs{x}$ is not smooth, because it is not even differentiable at $0$.
  analytic: >-
    $f(x) = \abs{x}$ is not analytic, because it is not even differentiable at $0$.
---
