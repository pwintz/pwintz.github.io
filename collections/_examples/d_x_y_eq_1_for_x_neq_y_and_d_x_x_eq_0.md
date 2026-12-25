---
title: '$d(x, y) = 1$ for $x \neq y$, and $d(x, x) = 0$'
level: undergraduate
description: |-
  Consider a set $X$.
  The function $d$ on pairs of points of $X$ is

  $$d(x, y) = \begin{cases} 1 & \text{if } x \neq y, \\ 0 & \text{if } x = y. \end{cases}$$
definition: discrete_metric
is: [
  metric,
  discrete_metric
]
is_not: [norm]
why:
  metric: >-
    The function $d(x, y) = 1$ for $x \neq y$, and $d(x, x) = 0$, is a metric, because $d$ is zero only on equal points, $d$ is symmetric, and $d(x, z) \leq 1 \leq d(x, y) + d(y, z)$ whenever $x \neq z$.
  norm: >-
    The discrete metric does not come from a norm, because it does not scale: $d(2x, 0) = 1 = d(x, 0)$ for every $x \neq 0$.
lean_file: Examples/DiscreteMetric
lean:
  example:
    - name: discreteDistance
      text: |-
        `discreteDistance (x, y)` is $0$ if $x = y$, and $1$ otherwise, for points $x$ and $y$ of a set $X$.
        Its values are in `ℝ≥0`, the real numbers in $[0, \infty)$, as in the undergraduate definition of a metric.
        The set $X$ can be any set, as in the example.
  metric:
    - name: discreteDistance_is_metric
      text: |-
        `IsMetric` is the undergraduate definition in the [Lean formalization of metric](/dictionary/definitions/metric#lean).
        The theorem says that the discrete distance is a metric on every set $X$.
---
