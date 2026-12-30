---
published: false
title: '$F(x) = \setdef{0}$ for $x \neq 0$, $F(0) = [-1, 1]$'
level: graduate
description: |-
  The set-valued map $F$ is

  $$F(x) = \begin{cases} \setdef{0} & \text{if } x \neq 0, \\ [-1, 1] & \text{if } x = 0. \end{cases}$$
is: [
  set_valued_map,
  outer_semicontinuous,
  upper_semicontinuous_setvalued
]
is_not: [
  inner_semicontinuous,
  lower_semicontinuous_setvalued,
  continuous_setvalued_upper_lower,
  continuous_setvalued_inner_outer
]
values:
  inner_limit_setvalued: '$\liminf_{y \to 0} F(y) = \setdef{0}$'
  outer_limit_setvalued: '$\limsup_{y \to 0} F(y) = [-1, 1]$'
why:
  inner_limit_setvalued: >-
    The point $0$ is in $F(y)$ for every $y$, so $0$ is in the inner limit of $F$ at $0$.
    No other point is in the inner limit, because the sequence $y_n = 1/n$ converges to $0$, and $F(1/n) = \setdef{0}$.
  outer_limit_setvalued: >-
    The constant sequence $y_n = 0$ converges to $0$, so every point of $F(0) = [-1, 1]$ is in the outer limit of $F$ at $0$.
    No other point is in the outer limit, because every set $F(y)$ is a subset of the closed set $[-1, 1]$.
  outer_semicontinuous: >-
    $F$ jumps up at $0$, so $F$ is outer semicontinuous: the only point of $F(y)$ for $y \neq 0$ is $0$, which is in $F(0)$, and $F(0)$ is closed.
  upper_semicontinuous_setvalued: >-
    $F$ jumps up at $0$, so $F$ is upper semicontinuous: $F(y) \subseteq F(0)$ for every $y$, so $F(y)$ lies in every open set that contains $F(0)$.
  inner_semicontinuous: >-
    $F$ jumps up at $0$, so $F$ is not inner semicontinuous at $0$: the point $1 \in F(0)$ is not a limit of points of $F(y) = \setdef{0}$.
  lower_semicontinuous_setvalued: >-
    $F$ jumps up at $0$, so $F$ is not lower semicontinuous at $0$: the open set $(1/2, 3/2)$ intersects $F(0)$, but $F(y) = \setdef{0}$ does not intersect it for $y \neq 0$.
  continuous_setvalued_upper_lower: >-
    $F$ is not continuous in the upper–lower sense at $0$, because $F$ is not lower semicontinuous at $0$.
  continuous_setvalued_inner_outer: >-
    $F$ is not continuous in the inner–outer sense at $0$, because $F$ is not inner semicontinuous at $0$.
---
