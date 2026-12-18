---
published: false
title: '$\dot x_1 = u$, $\dot x_2 = x_1^2$'
level: graduate
is: [
  control_affine,
  accessible_control_system,
  lie_algebra_rank_condition
]
is_not: [
  linear_system,
  affine_system,
  feedback_linearizable,
  small_time_locally_controllable,
  kalman_rank_condition
]
why:
  control_affine: >-
    $\dot x_1 = u$, $\dot x_2 = x_1^2$ is control-affine, because $u$ enters linearly.
  feedback_linearizable: >-
    $\dot x_1 = u$, $\dot x_2 = x_1^2$, is not feedback linearizable, because its linearization at the origin is not controllable, so no change of coordinates and feedback can make it a controllable linear system near the origin.
  linear_system: >-
    $\dot x_1 = u$, $\dot x_2 = x_1^2$, is not linear, because its linearization at the origin is not controllable, so no change of coordinates and feedback can make it a controllable linear system near the origin.
  affine_system: >-
    $\dot x_1 = u$, $\dot x_2 = x_1^2$, is not affine, because its linearization at the origin is not controllable, so no change of coordinates and feedback can make it a controllable linear system near the origin.
  accessible_control_system: >-
    The system $\dot x_1 = u$, $\dot x_2 = x_1^2$ is accessible from the origin, because the Lie bracket of its drift $(0, x_1^2)$ and its input field $(1, 0)$ is $(0, -2 x_1)$, and the second bracket with $(1, 0)$ is $(0, 2)$, so the fields and their brackets span $\reals^2$.
  small_time_locally_controllable: >-
    The system $\dot x_1 = u$, $\dot x_2 = x_1^2$ is not small-time locally controllable from the origin, because $\dot x_2 = x_1^2 \geq 0$, so it reaches no state with $x_2 < 0$.
  kalman_rank_condition: >-
    The linearization $\dot x_1 = u$, $\dot x_2 = 0$ of $\dot x_1 = u$, $\dot x_2 = x_1^2$ at the origin does not satisfy the Kalman rank condition, because its controllability matrix $\begin{bmatrix} B & A B \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ has rank $1$.
  lie_algebra_rank_condition: >-
    The system $\dot x_1 = u$, $\dot x_2 = x_1^2$ satisfies the Lie algebra rank condition at the origin, because its input field $(1, 0)$ and the bracket $(0, 2)$ of its drift with the input field, taken twice, span $\reals^2$.
---
