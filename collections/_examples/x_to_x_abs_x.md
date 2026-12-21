---
title: '$x \mapsto x \abs{x}$'
level: high-school
figure:
  widget: function-plot
  params:
    x: [-2, 2]
    curves:
      - {"f": "x abs(x)"}
  caption: |-
    The graph of $x \mapsto x \abs{x}$.
  alt: "The graph of y = x times the absolute value of x, which is minus x squared for negative x and x squared for positive x."
is: [
  odd_function,
  differentiable,
  continuously_differentiable
]
is_not: [
  smooth,
  analytic
]
why:
  odd_function: >-
    The function $x \mapsto x \abs{x}$ is odd, because $(-x) \abs{-x} = -x \abs{x}$ for every real number $x$.
  differentiable: >-
    $x \mapsto x \abs{x}$ is differentiable at every $x$: away from $0$, the function equals $x^2$ or $-x^2$, and at $0$, the difference quotient $(h \abs{h})/h = \abs{h}$ tends to $0$, so the derivative at $0$ is $0$.
  continuously_differentiable: >-
    $x \mapsto x \abs{x}$ is continuously differentiable, because its derivative $x \mapsto 2 \abs{x}$ is continuous.
  smooth: >-
    $x \mapsto x \abs{x}$ is not smooth, because its derivative $x \mapsto 2 \abs{x}$ is not differentiable at $0$.
  analytic: >-
    $x \mapsto x \abs{x}$ is not analytic, because every analytic function is smooth.
---
