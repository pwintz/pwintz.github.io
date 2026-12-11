---
published: false
title: 'The function $\phi$ with $\phi(t, 0) = 0$ on $[0, 1] \times \setdef{0}$ and $\phi(t, 1) = 1$ on $[1, 2] \times \setdef{1}$, compared with $\dot{x} = 0$ on $C = \reals$, $x^{+} = x + 1$ on $D = \setdef{0}$'
level: graduate
description: >-
  A function that stays at $0$ until $t = 1$, jumps to $1$, and stays at $1$ until $t = 2$.
is: [
  hybrid_arc,
  solution_hybrid_system
]
why:
  hybrid_arc: >-
    The function $\phi$ that jumps from $0$ to $1$ at $t = 1$, with $\phi(t, 0) = 0$ on $[0, 1] \times \setdef{0}$ and $\phi(t, 1) = 1$ on $[1, 2] \times \setdef{1}$, is a hybrid arc, because its domain is a hybrid time domain, and $\phi$ is constant on each interval of flow.
    The change of value at $t = 1$ is a jump, from $\phi(1, 0) = 0$ to $\phi(1, 1) = 1$, so $\phi$ need not be continuous across it.
  solution_hybrid_system: >-
    The function $\phi$ that jumps from $0$ to $1$ at $t = 1$, with $\phi(t, 0) = 0$ on $[0, 1] \times \setdef{0}$ and $\phi(t, 1) = 1$ on $[1, 2] \times \setdef{1}$, is a solution of $\dot{x} = 0$ on $C = \reals$, $x^{+} = x + 1$ on $D = \setdef{0}$.
    The function $\phi$ starts at $0$, which is in $C$, flows with $\dot{\phi} = 0$ in $C = \reals$ between jumps, and jumps from $\phi(1, 0) = 0$, which is in $D$, to $\phi(1, 1) = 0 + 1$.
---
