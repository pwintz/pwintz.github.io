---
published: false
title: '$K = [-1, 0]$, for $\dot{x} = \sqrt{\abs{x}}$'
level: graduate
description: >-
  The system $\dot{x} = \sqrt{\abs{x}}$ has no input, but its solutions starting at $0$ are not unique.
figure:
  widget: function-plot
  aspect: 4 / 3
  params:
    x: [0, 5]
    y: [-1.2, 1.5]
    var: t
    y_var: x
    curves:
      - { f: "-(1 - t/2)^2", from: 0, to: 2, ends: "[ ", color: 0, key: '\text{a solution from } {-1} \text{ that stays in } K' }
      - { f: "0", from: 2, color: 0 }
      - { f: "(t - 2)^2/4", from: 2, color: 1, key: '\text{solutions from } {-1} \text{ that leave } K' }
      - { f: "(t - 3)^2/4", from: 3, color: 1 }
      - { f: "(t - 4)^2/4", from: 4, color: 1 }
  alt: "Solutions of ẋ = √|x| from −1 over time. Each one rises to 0 at the time 2. One stays at 0 forever, inside K = [−1, 0]; the others stay at 0 for a while and then leave K."
values:
  viability_kernel: '$\operatorname{Viab}(K) = [-1, 0]$'
  invariance_kernel: '$\operatorname{Inv}(K) = \emptyset$'
is_not: [forward_invariant]
is: [weakly_forward_invariant]
why:
  viability_kernel: >-
    The viability kernel of $K = [-1, 0]$ for $\dot{x} = \sqrt{\abs{x}}$ is all of $K$.
    From $x_0 < 0$, the state increases and reaches $0$ in finite time, and from $0$, the solution $x(t) = 0$ stays at $0$ forever.
  invariance_kernel: >-
    The invariance kernel of $K = [-1, 0]$ for $\dot{x} = \sqrt{\abs{x}}$ is empty.
    From $0$, the function $x(t) = t^2/4$ is also a solution, and it leaves $K$.
    Every solution from $x_0 < 0$ reaches $0$ and can then follow such a solution out of $K$.
  forward_invariant: >-
    The interval $K = [-1, 0]$ is not forward invariant for $\dot{x} = \sqrt{\abs{x}}$, because the solution $x(t) = t^2/4$ from $0$ leaves $K$.
  weakly_forward_invariant: >-
    The interval $K = [-1, 0]$ is weakly forward invariant for $\dot{x} = \sqrt{\abs{x}}$, because from each $x_0 < 0$ a solution rises to $0$ and then stays at $0$ forever, and from $0$ the solution $x(t) = 0$ stays in $K$.
---
