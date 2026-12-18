---
published: false
title: '$\dot x_1 = x_2$, $\dot x_2 = -\sin x_1 + u$, $y = x_1$ (pendulum)'
level: graduate
description: >-
  A pendulum driven by the torque $u$, with the angle $x_1$ as its output.
values:
  relative_degree: '$2$'
why:
  relative_degree: |-
    The pendulum $\dot x_1 = x_2$, $\dot x_2 = -\sin x_1 + u$ with the output $y = x_1$ has relative degree $2$ at every point, because the input appears after differentiating the output twice:

    $$\dot{y} = x_2, \qquad \ddot{y} = -\sin x_1 + u.$$

    In terms of Lie derivatives, with $f(\vect{x}) = (x_2, -\sin x_1)$, $g(\vect{x}) = (0, 1)$, and $h(\vect{x}) = x_1$, the derivative $L_g h = 0$ everywhere and $L_g L_f h = 1 \neq 0$.
---
