---
published: false
title: '$F(x) = \setdef{0}$ for $x \neq 0$, $F(0) = (-1, 1)$'
level: graduate
description: |-
  The set-valued map $F$ is

  $$F(x) = \begin{cases} \setdef{0} & \text{if } x \neq 0, \\ (-1, 1) & \text{if } x = 0. \end{cases}$$
is: [
  set_valued_map,
  upper_semicontinuous_setvalued
]
is_not: [
  outer_semicontinuous,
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
    The constant sequence $y_n = 0$ converges to $0$, so every limit of points of $F(0) = (-1, 1)$ is in the outer limit of $F$ at $0$, including $-1$ and $1$.
    No other point is in the outer limit, because every set $F(y)$ is a subset of the closed set $[-1, 1]$.
  outer_semicontinuous: >-
    $F$ is not outer semicontinuous at $0$, because $F(0) = (-1, 1)$ is not closed: the points $1 - 1/n$ of $F(0)$ converge to $1 \notin F(0)$.
  upper_semicontinuous_setvalued: >-
    $F$ is upper semicontinuous at $0$, because every open set that contains $F(0) = (-1, 1)$ contains $F(y) = \setdef{0}$.
  inner_semicontinuous: >-
    $F$ is not inner semicontinuous at $0$, because the point $1/2 \in F(0)$ is not a limit of points of $F(y) = \setdef{0}$.
  lower_semicontinuous_setvalued: >-
    $F$ is not lower semicontinuous at $0$, because the open set $(1/4, 3/4)$ intersects $F(0)$, but $F(y) = \setdef{0}$ does not intersect it for $y \neq 0$.
  continuous_setvalued_upper_lower: >-
    $F$ is not continuous (in the upper and lower sense) at $0$, because $F$ is not lower semicontinuous at $0$, even though $F$ is upper semicontinuous at $0$.
  continuous_setvalued_inner_outer: >-
    $F$ is not continuous (in the inner and outer sense) at $0$, because $F$ is neither inner semicontinuous nor outer semicontinuous at $0$.
---
