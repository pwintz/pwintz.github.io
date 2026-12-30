---
published: false
title: '$F(x) = \setdef{0}$ for $x < 0$, $F(x) = \setdef{1}$ for $x \geq 0$'
level: graduate
description: |-
  The set-valued map $x \mapsto \setdef{f(x)}$ for the step function $f$ that is $0$ for $x < 0$ and $1$ for $x \geq 0$.
  That is,

  $$F(x) = \begin{cases} \setdef{0} & \text{if } x < 0, \\ \setdef{1} & \text{if } x \geq 0. \end{cases}$$
is: [set_valued_map]
is_not: [
  outer_semicontinuous,
  upper_semicontinuous_setvalued,
  inner_semicontinuous,
  lower_semicontinuous_setvalued
]
values:
  inner_limit_setvalued: '$\liminf_{y \to 0} F(y) = \emptyset$'
  outer_limit_setvalued: '$\limsup_{y \to 0} F(y) = \setdef{0, 1}$'
why:
  inner_limit_setvalued: >-
    The sequences $y_n = -1/n$ and $y_n = 1/n$ converge to $0$.
    The points of $F(-1/n) = \setdef{0}$ converge only to $0$, and the points of $F(1/n) = \setdef{1}$ converge only to $1$, so no point is a limit for every sequence.
  outer_limit_setvalued: >-
    The sequence $y_n = -1/n$ converges to $0$, and $F(-1/n) = \setdef{0}$, so $0$ is in the outer limit of $F$ at $0$.
    The sequence $y_n = 1/n$ converges to $0$, and $F(1/n) = \setdef{1}$, so $1$ is in the outer limit.
    No other point is in the outer limit, because every set $F(y)$ is a subset of the closed set $\setdef{0, 1}$.
  outer_semicontinuous: >-
    $F$ is not outer semicontinuous at $0$, because $0 \in F(-1/n)$ for every $n$, but $0 \notin F(0)$.
  upper_semicontinuous_setvalued: >-
    $F$ is not upper semicontinuous at $0$, because the open set $U = (1/2, 3/2)$ contains $F(0) = \setdef{1}$, but $F(y) = \setdef{0}$ is not a subset of $U$ for $y < 0$.
    The step function $f$ is an upper semicontinuous function, but the set-valued definition, applied to $\setdef{f(x)}$, asks for continuity of $f$.
  inner_semicontinuous: >-
    $F$ is not inner semicontinuous at $0$, because the point $1 \in F(0)$ is not a limit of points of $F(-1/n) = \setdef{0}$.
  lower_semicontinuous_setvalued: >-
    $F$ is not lower semicontinuous at $0$, because the open set $U = (1/2, 3/2)$ intersects $F(0) = \setdef{1}$, but $F(y) = \setdef{0}$ does not intersect $U$ for $y < 0$.
---
