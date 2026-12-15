---
published: false
title: '$K = [-1, 0]$, for $\dot{x} = \sqrt{\abs{x}}$'
level: graduate
description: >-
  The system $\dot{x} = \sqrt{\abs{x}}$ has no input, but its solutions starting at $0$ are not unique.
values:
  viability_kernel: '$\operatorname{Viab}(K) = [-1, 0]$'
  invariance_kernel: '$\operatorname{Inv}(K) = \emptyset$'
why:
  viability_kernel: >-
    The viability kernel of $K = [-1, 0]$ for $\dot{x} = \sqrt{\abs{x}}$ is all of $K$.
    From $x_0 < 0$, the state increases and reaches $0$ in finite time, and from $0$, the solution $x(t) = 0$ stays at $0$ forever.
  invariance_kernel: >-
    The invariance kernel of $K = [-1, 0]$ for $\dot{x} = \sqrt{\abs{x}}$ is empty.
    From $0$, the function $x(t) = t^2/4$ is also a solution, and it leaves $K$.
    Every solution from $x_0 < 0$ reaches $0$ and can then follow such a solution out of $K$.
---
