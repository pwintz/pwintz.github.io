---
published: false
title: '$u = 4 e$ for the system $\dot{y} = -y + u$ with the set point $r = 1$'
level: undergraduate
description: >-
  A controller that sets the input $u$ to $4$ times the error $e = r - y$ between the set point $r = 1$ and the output $y$.
is: [proportional_control, pid_control]
why:
  proportional_control: >-
    $u = 4 e$ for $\dot{y} = -y + u$ with $r = 1$ is proportional control with the proportional gain $k_p = 4$.
    The closed loop is $\dot{y} = -y + 4 (1 - y) = 4 - 5 y$, so $y(t)$ converges to $0.8$, and the error settles at $e = 0.2$ instead of $0$.
    Holding $y$ at $0.8$ against the term $-y$ needs the nonzero input $u = 0.8$, and a proportional controller produces a nonzero input only when the error is nonzero.
  pid_control: >-
    $u = 4 e$ is PID control with the integral gain $k_i = 0$ and the derivative gain $k_d = 0$.
---
