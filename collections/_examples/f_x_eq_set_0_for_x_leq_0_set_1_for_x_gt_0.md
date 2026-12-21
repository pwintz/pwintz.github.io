---
published: false
title: '$F(x) = \setdef{0}$ for $x \leq 0$, $F(x) = \setdef{1}$ for $x > 0$'
level: graduate
description: |-
  The set-valued map $x \mapsto \setdef{g(x)}$ for the step function $g$ that is $0$ for $x \leq 0$ and $1$ for $x > 0$.
  That is,

  $$F(x) = \begin{cases} \setdef{0} & \text{if } x \leq 0, \\ \setdef{1} & \text{if } x > 0. \end{cases}$$
is: [set_valued_map]
is_not: [
  outer_semicontinuous,
  upper_semicontinuous_setvalued,
  inner_semicontinuous,
  lower_semicontinuous_setvalued
]
why:
  outer_semicontinuous: >-
    $F$ is not outer semicontinuous at $0$, because $1 \in F(1/n)$ for every $n$, but $1 \notin F(0)$.
  upper_semicontinuous_setvalued: >-
    $F$ is not upper semicontinuous at $0$, because the open set $U = (-1/2, 1/2)$ contains $F(0) = \setdef{0}$, but $F(y) = \setdef{1}$ is not a subset of $U$ for $y > 0$.
  inner_semicontinuous: >-
    $F$ is not inner semicontinuous at $0$, because the point $0 \in F(0)$ is not a limit of points of $F(1/n) = \setdef{1}$.
  lower_semicontinuous_setvalued: >-
    $F$ is not lower semicontinuous at $0$, because the open set $U = (-1/2, 1/2)$ intersects $F(0) = \setdef{0}$, but $F(y) = \setdef{1}$ does not intersect $U$ for $y > 0$.
    The step function $g$ is a lower semicontinuous function, but the set-valued definition, applied to $\setdef{g(x)}$, asks for continuity of $g$.
---
