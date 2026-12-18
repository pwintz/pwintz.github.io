---
published: false
title: '$[0, 1]$, for $\dot{x} = 1 + u$ with $\abs{u} \leq 1/2$'
level: graduate
is_not: [
  forward_invariant,
  weakly_forward_invariant,
  controlled_invariant
]
why:
  forward_invariant: >-
    The interval $[0, 1]$ is not forward invariant for $\dot{x} = 1 + u$ with $\abs{u} \leq 1/2$, because the solution from $1$ with $u = 0$ leaves it.
  weakly_forward_invariant: >-
    The interval $[0, 1]$ is not weakly forward invariant for the differential inclusion $\dot{x} \in [1/2, 3/2]$ of $\dot{x} = 1 + u$ with $\abs{u} \leq 1/2$, because every solution from $1$ increases, so no solution from $1$ stays in $[0, 1]$.
  controlled_invariant: >-
    The interval $[0, 1]$ is not controlled invariant for $\dot{x} = 1 + u$ with $\abs{u} \leq 1/2$, because $\dot{x} \geq 1/2$ for every admissible input, so no input keeps the solution from $1$ in $[0, 1]$.
---
