---
published: false
title: '$F(x) = \setdef{0, 1/x}$ for $x \neq 0$, $F(0) = \setdef{0}$'
level: graduate
description: |-
  The set-valued map $F$ is

  $$F(x) = \begin{cases} \setdef{0, 1/x} & \text{if } x \neq 0, \\ \setdef{0} & \text{if } x = 0. \end{cases}$$
is: [
  set_valued_map,
  outer_semicontinuous,
  inner_semicontinuous,
  lower_semicontinuous_setvalued,
  continuous_setvalued_inner_outer
]
is_not: [
  upper_semicontinuous_setvalued,
  continuous_setvalued_upper_lower
]
why:
  outer_semicontinuous: >-
    $F$ is outer semicontinuous, because its graph (the $x$-axis and the hyperbola $y = 1/x$) is closed.
  upper_semicontinuous_setvalued: >-
    $F$ is not upper semicontinuous at $0$, because the open set $U = (-1, 1)$ contains $F(0) = \setdef{0}$, but the point $1/y$ of $F(y)$ is not in $U$ for $0 < \abs{y} < 1$.
  inner_semicontinuous: >-
    $F$ is inner semicontinuous, because the only point $0$ of $F(0)$ is in $F(y)$ for every $y$.
  lower_semicontinuous_setvalued: >-
    $F$ is lower semicontinuous, because $0 \in F(y)$ for every $y$, so $F(y)$ intersects every open set that intersects $F(0) = \setdef{0}$.
  continuous_setvalued_inner_outer: >-
    $F$ is continuous in the inner–outer sense, because $F$ is inner semicontinuous and outer semicontinuous.
    The branch $1/x$ escapes to infinity as $x \to 0$, so it does not affect the inner or outer limits at $0$.
  continuous_setvalued_upper_lower: >-
    $F$ is not continuous in the upper–lower sense at $0$, because $F$ is not upper semicontinuous at $0$.
---
