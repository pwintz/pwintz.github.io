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
values:
  inner_limit_setvalued: '$\liminf_{y \to 0} F(y) = \emptyset$'
  outer_limit_setvalued: '$\limsup_{y \to 0} F(y) = \setdef{0}$'
why:
  inner_limit_setvalued: >-
    The sequence $y_n = 1/n$ converges to $0$, but the only points $z_n \in F(1/n)$ are $z_n = n$, which do not converge.
  outer_limit_setvalued: >-
    The constant sequence $y_n = 0$ converges to $0$, and $F(0) = \setdef{0}$, so $0$ is in the outer limit of $F$ at $0$.
    No other point is in the outer limit, because $\abs{1/y} \to \infty$ as $y \to 0$, so the points $1/y$ of $F(y)$ do not have a limit.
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
