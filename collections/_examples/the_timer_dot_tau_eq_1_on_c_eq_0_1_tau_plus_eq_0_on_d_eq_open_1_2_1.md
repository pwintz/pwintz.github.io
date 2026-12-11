---
published: false
title: 'The timer $\dot{\tau} = 1$ on $C = [0, 1]$, $\tau^{+} = 0$ on $D = (1/2, 1]$'
level: graduate
description: >-
  A timer hybrid system that can reset to $0$ whenever its value is greater than $1/2$, and must reset when its value reaches $1$.
is_not: [
  hybrid_basic_conditions,
  nominally_well_posed,
  well_posed_hybrid_system
]
why:
  hybrid_basic_conditions: >-
    The timer with the jump set $D = (1/2, 1]$ does not satisfy the hybrid basic conditions, because $D$ is not closed: $D$ does not contain its boundary point $1/2$.
  nominally_well_posed: |-
    The timer with the jump set $D = (1/2, 1]$ is not nominally well-posed.
    For $i \geq 2$, let $\phi_i$ be the solution from $\tau = 0$ that flows until $\tau = 1/2 + 1/i$, which is in $D$, and then jumps to $0$ and stops.
    The values of the solutions $\phi_i$ are in $[0, 1]$, so the sequence $(\phi_i)$ is locally eventually bounded, and the graphs of the $\phi_i$ converge to the graph of the hybrid arc $\phi$ that flows from $0$ to $1/2$ and then jumps to $0$, with

    $$\dom \phi = \bigl([0, 1/2] \times \setdef{0}\bigr) \cup \bigl(\setdef{1/2} \times \setdef{1}\bigr).$$

    The hybrid arc $\phi$ is not a solution, because it jumps from $\phi(1/2, 0) = 1/2$, which is not in $D$.
  well_posed_hybrid_system: >-
    The timer with the jump set $D = (1/2, 1]$ is not well-posed, because it is not even nominally well-posed: limits of its own solutions can jump from $\tau = 1/2$, which is not in $D$.
---
