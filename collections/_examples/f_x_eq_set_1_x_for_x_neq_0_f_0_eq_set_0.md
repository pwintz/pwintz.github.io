---
published: false
title: '$F(x) = \setdef{1/x}$ for $x \neq 0$, $F(0) = \setdef{0}$'
level: graduate
description: |-
  The set-valued map $F$ is

  $$F(x) = \begin{cases} \setdef{1/x} & \text{if } x \neq 0, \\ \setdef{0} & \text{if } x = 0. \end{cases}$$
is: [
  set_valued_map,
  outer_semicontinuous
]
is_not: [
  upper_semicontinuous_setvalued,
  inner_semicontinuous,
  lower_semicontinuous_setvalued,
  continuous_setvalued_upper_lower,
  continuous_setvalued_inner_outer
]
why:
  outer_semicontinuous: >-
    $F$ is outer semicontinuous because its graph (a hyperbola plus the origin) is closed.
  upper_semicontinuous_setvalued: >-
    $F$ is not upper semicontinuous at $0$, because $F(y)$ escapes every bounded open set $U \supseteq F(0)$ as $y \to 0$.
  inner_semicontinuous: >-
    $F$ is not inner semicontinuous at $0$, because $0 \in F(0)$ is not a limit of points of $F(y)$ as $y \to 0$: the only point $1/y$ of $F(y)$ runs off to $\pm\infty$.
  lower_semicontinuous_setvalued: >-
    $F$ is not lower semicontinuous at $0$, because the open set $(-1, 1)$ intersects $F(0) = \setdef{0}$, but $F(y) = \setdef{1/y}$ does not intersect it for $0 < \abs{y} \leq 1$.
  continuous_setvalued_upper_lower: >-
    $F$ is not continuous in the upper–lower sense at $0$, because $F$ is not upper semicontinuous at $0$.
  continuous_setvalued_inner_outer: >-
    $F$ is not continuous in the inner–outer sense at $0$, because $F$ is not inner semicontinuous at $0$.
---
