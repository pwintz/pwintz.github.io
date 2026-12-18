---
published: false
title: '$\dot x_1 = x_2$, $\dot x_2 = u$ (double integrator)'
level: undergraduate
is: [
  controllable,
  reachable,
  stabilizable,
  accessible_control_system,
  small_time_locally_controllable,
  kalman_rank_condition,
  lie_algebra_rank_condition
]
why:
  controllable: >-
    The double integrator is controllable and reachable because, with $B = (0, 1)\trans$, the matrix $\begin{bmatrix} B & A B \end{bmatrix}$ has rank $2$.
  stabilizable: >-
    The double integrator is stabilizable, because it is controllable.
  accessible_control_system: >-
    The double integrator $\dot x_1 = x_2$, $\dot x_2 = u$ with $\abs{u} \leq 1$ is accessible from the origin, because it is small-time locally controllable there, so its reachable sets have nonempty interiors.
  small_time_locally_controllable: >-
    The double integrator $\dot x_1 = x_2$, $\dot x_2 = u$ with $\abs{u} \leq 1$ is small-time locally controllable from the origin, because it is a controllable linear system and the input set $[-1, 1]$ contains $0$ in its interior.
  kalman_rank_condition: >-
    The double integrator $\dot x_1 = x_2$, $\dot x_2 = u$ satisfies the Kalman rank condition, because its controllability matrix $\begin{bmatrix} B & A B \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ has rank $2$.
  lie_algebra_rank_condition: >-
    The double integrator $\dot x_1 = x_2$, $\dot x_2 = u$ satisfies the Lie algebra rank condition at the origin, because its input field $(0, 1)$ and the Lie bracket $(-1, 0)$ of its drift $(x_2, 0)$ with the input field span $\reals^2$.
---
