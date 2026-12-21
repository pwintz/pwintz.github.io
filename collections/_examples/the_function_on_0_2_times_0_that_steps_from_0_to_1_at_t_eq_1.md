---
published: false
title: 'The function $\phi$ on $[0, 2] \times \setdef{0}$ with $\phi(t, 0) = 0$ for $t < 1$ and $\phi(t, 0) = 1$ for $t \geq 1$'
level: graduate
description: |-
  A function whose value steps from $0$ to $1$ at the ordinary time $t = 1$, on a hybrid time domain with no jumps.
  That is,

  $$\phi(t, 0) = \begin{cases} 0 & \text{if } t < 1, \\ 1 & \text{if } t \geq 1. \end{cases}$$
is_not: [
  hybrid_arc,
  solution_hybrid_system
]
why:
  hybrid_arc: >-
    The function $\phi$ on $[0, 2] \times \setdef{0}$ that steps from $0$ to $1$ at $t = 1$ is not a hybrid arc, because $t \mapsto \phi(t, 0)$ is not continuous at $t = 1$, so it is not absolutely continuous on $[0, 2]$.
    To change value at $t = 1$, a hybrid arc must jump, with both $(1, 0)$ and $(1, 1)$ in its domain.
  solution_hybrid_system: >-
    The function $\phi$ on $[0, 2] \times \setdef{0}$ that steps from $0$ to $1$ at $t = 1$ is a solution of no hybrid system, because every solution is a hybrid arc, and $t \mapsto \phi(t, 0)$ is not continuous between jumps.
---
