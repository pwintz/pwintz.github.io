---
published: false
title: '$\dot{x} = f(x)$, where $f(x) = 1$ for $x \neq 0$ and $f(0) = -1$'
level: graduate
description: >-
  A differential equation with a discontinuous right side, as a hybrid system with the flow set $C = \reals$, the flow map $F(x) = \setdef{f(x)}$, and the jump set $D = \emptyset$.
is: [nominally_well_posed]
is_not: [
  hybrid_basic_conditions,
  well_posed_hybrid_system
]
why:
  hybrid_basic_conditions: >-
    The hybrid system $\dot{x} = f(x)$, where $f(x) = 1$ for $x \neq 0$ and $f(0) = -1$, does not satisfy the hybrid basic conditions, because its flow map $F(x) = \setdef{f(x)}$ is not [outer semicontinuous](/dictionary/definitions/outer-semicontinuous) at $0$: the points $x_i = 1/i$ converge to $0$ and $F(x_i) = \setdef{1}$, but $1 \notin F(0)$.
  nominally_well_posed: >-
    The hybrid system $\dot{x} = f(x)$, where $f(x) = 1$ for $x \neq 0$ and $f(0) = -1$, is nominally well-posed.
    A solution cannot stay at $0$ for a positive length of time, because $\dot{x} = f(0) = -1$ would move it away, so $\dot{x} = 1$ at almost every time, and the solutions are exactly the functions $x(t) = x(0) + t$.
    If solutions $x_i$ converge graphically and their initial states $x_i(0)$ converge to a number $\xi$, then the graphical limit is the solution $x(t) = \xi + t$.
  well_posed_hybrid_system: |-
    The hybrid system $\dot{x} = f(x)$, where $f(x) = 1$ for $x \neq 0$ and $f(0) = -1$, is not well-posed.
    For every $\delta > 0$, the flow map of the $\delta$-perturbation at $0$ is

    $$F_\delta(0) = \overline{\operatorname{co}} \setdef{-1, 1} + \delta \mathbb{B} = [-1 - \delta, 1 + \delta],$$

    where $\mathbb{B} = [-1, 1]$, and $F_\delta(0)$ contains $0$, so the constant function $x(t) = 0$ is a solution of every $\delta$-perturbation.
    So the solutions $x(t) = 0$ of the perturbations with $\delta = 1/i$ converge graphically to $x(t) = 0$, which is not a solution of $\dot{x} = f(x)$, because $\dot{x} = 0 \neq f(0)$.
---
