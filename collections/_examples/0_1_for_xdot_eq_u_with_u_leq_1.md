---
title: '$[0, 1]$, for $\dot{x} = u$ with $\abs{u} \leq 1$'
level: graduate
is: [
  controlled_invariant,
  weakly_forward_invariant
]
is_not: [forward_invariant]
why:
  controlled_invariant: >-
    $[0, 1]$ is controlled invariant because the input $u = 0$ keeps solutions in place.
  forward_invariant: >-
    $[0, 1]$ is not forward invariant for every input, because $u = 1$ pushes solutions out through $1$.
  weakly_forward_invariant: >-
    The interval $[0, 1]$ is weakly forward invariant for the differential inclusion $\dot{x} \in [-1, 1]$ of $\dot{x} = u$ with $\abs{u} \leq 1$, because the solution $x(t) = x_0$ with $\dot{x} = 0$ stays in $[0, 1]$.
---
