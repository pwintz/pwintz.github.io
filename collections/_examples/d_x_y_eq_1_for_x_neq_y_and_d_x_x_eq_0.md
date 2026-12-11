---
title: '$d(x, y) = 1$ for $x \neq y$, and $d(x, x) = 0$'
level: undergraduate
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
---
