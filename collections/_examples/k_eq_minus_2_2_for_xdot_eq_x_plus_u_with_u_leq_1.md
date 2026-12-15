---
published: false
title: '$K = [-2, 2]$, for $\dot{x} = x + u$ with $\abs{u} \leq 1$'
level: graduate
values:
  viability_kernel: '$\operatorname{Viab}(K) = [-1, 1]$'
  invariance_kernel: '$\operatorname{Inv}(K) = \emptyset$'
why:
  viability_kernel: >-
    The viability kernel of $K = [-2, 2]$ for $\dot{x} = x + u$ with $\abs{u} \leq 1$ is $[-1, 1]$.
    For $\abs{x} \leq 1$, the input $u = -x$ holds the state still.
    For $1 < x \leq 2$, every allowed input gives $\dot{x} \geq x - 1 > 0$, so the state increases past $2$, and for $-2 \leq x < -1$, every allowed input makes the state decrease past $-2$.
  invariance_kernel: >-
    The invariance kernel of $K = [-2, 2]$ for $\dot{x} = x + u$ with $\abs{u} \leq 1$ is empty, because from every state in $K$, some input pushes the state out of $K$.
    From $x > -1$, the input $u = 1$ gives $\dot{x} = x + 1 > 0$, so the state increases past $2$.
    From $x \leq -1$, the input $u = -1$ gives $\dot{x} = x - 1 < 0$, so the state decreases past $-2$.
---
