---
published: false
title: '$\dot x_1 = -x_1$, $\dot x_2 = x_2 + u$'
level: undergraduate
is: [stabilizable]
is_not: [
  controllable,
  reachable,
  kalman_rank_condition,
  lie_algebra_rank_condition
]
why:
  controllable: >-
    The system $\dot x_1 = -x_1$, $\dot x_2 = x_2 + u$ is not controllable, because the input cannot affect $x_1$.
  stabilizable: >-
    The system $\dot x_1 = -x_1$, $\dot x_2 = x_2 + u$ is stabilizable, because $x_1$ decays on its own, and $u = -2 x_2$ stabilizes $x_2$.
  reachable: >-
    The system $\dot x_1 = -x_1$, $\dot x_2 = x_2 + u$ is not reachable, because the input cannot affect $x_1$.
  kalman_rank_condition: >-
    The system $\dot x_1 = -x_1$, $\dot x_2 = x_2 + u$ does not satisfy the Kalman rank condition, because its controllability matrix $\begin{bmatrix} B & A B \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 1 & 1 \end{bmatrix}$ has rank $1$.
  lie_algebra_rank_condition: >-
    The system $\dot x_1 = -x_1$, $\dot x_2 = x_2 + u$ does not satisfy the Lie algebra rank condition at the origin, because its drift $(-x_1, x_2)$ is $\vect{0}$ there, and its input field $(0, 1)$ and all of its Lie brackets point along the $x_2$-axis.
---
