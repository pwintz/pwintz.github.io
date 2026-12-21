---
published: false
title: '$F(x) = [0, \infty)$ for $x < 0$, $F(x) = [1, \infty)$ for $x \geq 0$'
level: graduate
description: |-
  The set-valued map $x \mapsto [f(x), \infty)$, whose graph is the epigraph of the step function $f$ that is $0$ for $x < 0$ and $1$ for $x \geq 0$.
  That is,

  $$F(x) = \begin{cases} [0, \infty) & \text{if } x < 0, \\ [1, \infty) & \text{if } x \geq 0. \end{cases}$$
is: [
  set_valued_map,
  inner_semicontinuous,
  lower_semicontinuous_setvalued
]
is_not: [
  outer_semicontinuous,
  upper_semicontinuous_setvalued
]
why:
  outer_semicontinuous: >-
    $F$ is not outer semicontinuous at $0$, because $0 \in F(-1/n)$ for every $n$, but $0 \notin F(0) = [1, \infty)$.
  upper_semicontinuous_setvalued: >-
    $F$ is not upper semicontinuous at $0$, because the open set $U = (1/2, \infty)$ contains $F(0) = [1, \infty)$, but $F(y) = [0, \infty)$ is not a subset of $U$ for $y < 0$.
  inner_semicontinuous: >-
    $F$ is inner semicontinuous, because $F(0) = [1, \infty)$ is a subset of $F(y)$ for every $y$, so every point of $F(0)$ is a limit of points of $F(y)$.
  lower_semicontinuous_setvalued: >-
    $F$ is lower semicontinuous at $0$, because $F(0) \subseteq F(y)$ for every $y$, so $F(y)$ intersects every open set that intersects $F(0)$.
    The step function $f$ is an upper semicontinuous function, so the map $x \mapsto [f(x), \infty)$ is lower semicontinuous, not upper.
---
