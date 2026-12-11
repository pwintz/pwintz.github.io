---
published: false
title: '$u = 4 e + 2 \int_0^t e(\tau) \diff{\tau}$ for the system $\dot{y} = -y + u$ with the set point $r = 1$'
level: undergraduate
description: >-
  A controller that sets the input $u$ from the error $e = r - y$ between the set point $r = 1$ and the output $y$, and from the integral of the error.
is: [proportional_integral_control, pid_control]
is_not: [proportional_control]
why:
  proportional_control: >-
    $u = 4 e + 2 \int_0^t e(\tau) \diff{\tau}$ is not proportional control, because of the integral term, which removes the steady-state error of $0.2$ that the proportional controller $u = 4 e$ leaves for the same system.
  proportional_integral_control: |-
    $u = 4 e + 2 \int_0^t e(\tau) \diff{\tau}$ for $\dot{y} = -y + u$ with $r = 1$ is PI control with the proportional gain $k_p = 4$ and the integral gain $k_i = 2$.
    With $z = \int_0^t e(\tau) \diff{\tau}$, the closed loop is

    $$\dot{y} = 4 - 5 y + 2 z, \qquad \dot{z} = 1 - y,$$

    whose characteristic polynomial $s^2 + 5 s + 2$ has two negative roots, so every solution converges to the equilibrium $y = 1$, $z = 0.5$.
    The error converges to $0$, and the integral settles at the value $z = 0.5$ that supplies the input $u = 1$ needed to hold $y$ at $1$.
  pid_control: >-
    $u = 4 e + 2 \int_0^t e(\tau) \diff{\tau}$ is PID control with the derivative gain $k_d = 0$.
---
