---
published: false
title: '$F(x) = (-\infty, 0]$ for $x < 0$, $F(x) = (-\infty, 1]$ for $x \geq 0$'
level: graduate
description: |-
  The set-valued map $x \mapsto (-\infty, f(x)]$, whose graph is the hypograph of the step function $f$ that is $0$ for $x < 0$ and $1$ for $x \geq 0$.
  That is,

  $$F(x) = \begin{cases} (-\infty, 0] & \text{if } x < 0, \\ (-\infty, 1] & \text{if } x \geq 0. \end{cases}$$
is: [
  set_valued_map,
  outer_semicontinuous,
  upper_semicontinuous_setvalued
]
is_not: [
  inner_semicontinuous,
  lower_semicontinuous_setvalued
]
why:
  outer_semicontinuous: >-
    $F$ is outer semicontinuous, because its graph, the hypograph of the step function $f$, is closed.
  upper_semicontinuous_setvalued: >-
    $F$ is upper semicontinuous at $0$, because $F(y) \subseteq F(0) = (-\infty, 1]$ for every $y$, so $F(y)$ lies in every open set that contains $F(0)$.
  inner_semicontinuous: >-
    $F$ is not inner semicontinuous at $0$, because the point $1 \in F(0)$ is not a limit of points of $F(-1/n) = (-\infty, 0]$.
  lower_semicontinuous_setvalued: >-
    $F$ is not lower semicontinuous at $0$, because the open set $U = (1/2, 3/2)$ intersects $F(0)$, but $U$ does not intersect $F(y) = (-\infty, 0]$ for $y < 0$.
---
