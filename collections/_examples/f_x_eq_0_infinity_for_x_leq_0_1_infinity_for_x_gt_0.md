---
published: false
title: '$F(x) = [0, \infty)$ for $x \leq 0$, $F(x) = [1, \infty)$ for $x > 0$'
level: graduate
description: |-
  The set-valued map $x \mapsto [g(x), \infty)$, whose graph is the epigraph of the step function $g$ that is $0$ for $x \leq 0$ and $1$ for $x > 0$.
  That is,

  $$F(x) = \begin{cases} [0, \infty) & \text{if } x \leq 0, \\ [1, \infty) & \text{if } x > 0. \end{cases}$$
is: [
  set_valued_map,
  outer_semicontinuous,
  upper_semicontinuous_setvalued
]
is_not: [
  inner_semicontinuous,
  lower_semicontinuous_setvalued
]
values:
  inner_limit_setvalued: '$\liminf_{y \to 0} F(y) = [1, \infty)$'
  outer_limit_setvalued: '$\limsup_{y \to 0} F(y) = [0, \infty)$'
why:
  inner_limit_setvalued: >-
    Every point of $[1, \infty)$ is in $F(y)$ for every $y$, so it is in the inner limit of $F$ at $0$.
    No other point is in the inner limit, because the sequence $y_n = 1/n$ converges to $0$, and $F(1/n) = [1, \infty)$ is closed.
  outer_limit_setvalued: >-
    Every point of $[0, \infty)$ is in $F(y)$ for every $y \leq 0$, so it is in the outer limit of $F$ at $0$.
    No other point is in the outer limit, because every set $F(y)$ is a subset of the closed set $[0, \infty)$.
  outer_semicontinuous: >-
    $F$ is outer semicontinuous, because its graph, the epigraph of the step function $g$, is closed.
  upper_semicontinuous_setvalued: >-
    $F$ is upper semicontinuous at $0$, because $F(y) \subseteq F(0) = [0, \infty)$ for every $y$, so $F(y)$ lies in every open set that contains $F(0)$.
    The step function $g$ is a lower semicontinuous function, so the map $x \mapsto [g(x), \infty)$ is upper semicontinuous, not lower.
  inner_semicontinuous: >-
    $F$ is not inner semicontinuous at $0$, because the point $0 \in F(0)$ is not a limit of points of $F(1/n) = [1, \infty)$.
  lower_semicontinuous_setvalued: >-
    $F$ is not lower semicontinuous at $0$, because the open set $U = (-1/2, 1/2)$ intersects $F(0)$, but $U$ does not intersect $F(y) = [1, \infty)$ for $y > 0$.
---
