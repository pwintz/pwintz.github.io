---
published: false
title: '$K = [-2, 2]$, for $\dot{x} = -x + u$ with $\abs{u} \leq 1$'
level: graduate
values:
  viability_kernel: '$\operatorname{Viab}(K) = [-2, 2]$'
  invariance_kernel: '$\operatorname{Inv}(K) = [-2, 2]$'
why:
  viability_kernel: >-
    The viability kernel of $K = [-2, 2]$ for $\dot{x} = -x + u$ with $\abs{u} \leq 1$ is all of $K$, because the input $u = 0$ makes the state decay toward $0$.
  invariance_kernel: >-
    The invariance kernel of $K = [-2, 2]$ for $\dot{x} = -x + u$ with $\abs{u} \leq 1$ is all of $K$.
    If $x > 1$, then $\dot{x} \leq -x + 1 < 0$, and if $x < -1$, then $\dot{x} \geq -x - 1 > 0$.
    So, for every input, $\abs{x}$ decreases whenever $\abs{x} > 1$, and no solution starting in $K$ reaches $\abs{x} > 2$.
---
