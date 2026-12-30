---
published: false
title: '$F(x) = [-1, 1]$ for $x \neq 0$, $F(0) = \setdef{0}$'
level: graduate
description: |-
  The set-valued map $F$ is

  $$F(x) = \begin{cases} [-1, 1] & \text{if } x \neq 0, \\ \setdef{0} & \text{if } x = 0. \end{cases}$$
is: [
  set_valued_map,
  inner_semicontinuous,
  lower_semicontinuous_setvalued
]
is_not: [
  outer_semicontinuous,
  upper_semicontinuous_setvalued,
  continuous_setvalued_upper_lower,
  continuous_setvalued_inner_outer
]
values:
  inner_limit_setvalued: '$\liminf_{y \to 0} F(y) = \setdef{0}$'
  outer_limit_setvalued: '$\limsup_{y \to 0} F(y) = [-1, 1]$'
why:
  inner_limit_setvalued: >-
    The point $0$ is in $F(y)$ for every $y$, so $0$ is in the inner limit of $F$ at $0$.
    No other point is in the inner limit, because the constant sequence $y_n = 0$ converges to $0$, and $F(0) = \setdef{0}$.
  outer_limit_setvalued: >-
    Every point of $[-1, 1]$ is in $F(1/n)$ for every $n$, so it is in the outer limit of $F$ at $0$.
    No other point is in the outer limit, because every set $F(y)$ is a subset of the closed set $[-1, 1]$.
  outer_semicontinuous: >-
    $F$ jumps down at $0$, so $F$ is not outer semicontinuous at $0$: the points $1 \in F(1/n)$ converge to $1$, but $1 \notin F(0)$.
  upper_semicontinuous_setvalued: >-
    $F$ jumps down at $0$, so $F$ is not upper semicontinuous at $0$: the open set $(-1/2, 1/2)$ contains $F(0)$, but $F(y) = [-1, 1]$ is not a subset of it for $y \neq 0$.
  inner_semicontinuous: >-
    $F$ jumps down at $0$, so $F$ is inner semicontinuous: the only point $0$ of $F(0)$ is in $F(y)$ for every $y$.
  lower_semicontinuous_setvalued: >-
    $F$ jumps down at $0$, so $F$ is lower semicontinuous: $F(0) \subseteq F(y)$ for every $y$, so $F(y)$ intersects every open set that intersects $F(0)$.
  continuous_setvalued_upper_lower: >-
    $F$ is not continuous in the upper–lower sense at $0$, because $F$ is not upper semicontinuous at $0$.
  continuous_setvalued_inner_outer: >-
    $F$ is not continuous in the inner–outer sense at $0$, because $F$ is not outer semicontinuous at $0$.
---
