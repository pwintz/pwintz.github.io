---
published: false
title: 'The trajectory of $x_{k + 1} = x_k + u_k$ from $x_0 = 0$ with the inputs $u_k = (-1)^k$'
level: graduate
description: >-
  The system $x_{k + 1} = x_k + u_k$ has the state constraint set $\mathbb{X} = [-1, 1]$, the input constraint set $\mathbb{U} = [-1/2, 1/2]$, and the unsafe set $X_u = [2, \infty)$.
  Viability is checked in the set $K = \mathbb{X}$.
  With the inputs $u_k = 1, -1, 1, -1, \dots$, the trajectory is $0, 1, 0, 1, \dots$.
figure:
  widget: function-plot
  aspect: 4 / 3
  params:
    x: [-0.5, 6.5]
    y: [-3.5, 3.5]
    var: k
    y_var: x_k
    curves:
      - { f: "(1 - (-1)^k)/2", from: 0, to: 6, discrete: true, color: 0, key: 'x_k = 0, 1, 0, 1, \dots' }
    segments:
      - { from: [0, 1], to: [6.5, 1], color: 6, dash: true, key: '\text{bounds of } \mathbb{X} = [-1, 1]' }
      - { from: [0, -1], to: [6.5, -1], color: 6, dash: true }
      - { from: [0, 2], to: [6.5, 2], color: 3, key: '\text{edge of } X_u = [2, \infty)' }
  alt: "The trajectory 0, 1, 0, 1, … for k from 0 to 6, which stays in the state constraint set [−1, 1] and below the unsafe set [2, ∞)."
is: [
  viable_trajectory,
  safe_trajectory
]
is_not: [admissible_trajectory]
why:
  admissible_trajectory: >-
    The trajectory of $x_{k + 1} = x_k + u_k$ from $0$ with $u_k = (-1)^k$ is not admissible, because its inputs $\pm 1$ are not in $\mathbb{U} = [-1/2, 1/2]$, even though its states stay in $\mathbb{X}$.
  viable_trajectory: >-
    The trajectory of $x_{k + 1} = x_k + u_k$ from $0$ with $u_k = (-1)^k$ is viable in $K = [-1, 1]$, because its states $0$ and $1$ are in $K$.
  safe_trajectory: >-
    The trajectory of $x_{k + 1} = x_k + u_k$ from $0$ with $u_k = (-1)^k$ is safe, because its states $0$ and $1$ are not in the unsafe set $[2, \infty)$.
---
