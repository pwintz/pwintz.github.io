---
published: false
title: '$u = 4 e + 2 \int_0^t e(\tau) \diff{\tau}$ for the system $\dot{y} = -y + u$ with the set point $r = 1$'
level: undergraduate
figure:
  widget: regulation
  params:
    controllers: [p, pi]
    feedforward: false
    r: 1
    k: 4
    ki: 2
    d: 0
  caption: |-
    The output $y$ of $\dot{y} = -y + u + d$ under $u = 4 e + 2 \int_0^t e(\tau) \diff{\tau}$ and under $u = 4 e$, with the set point $r = 1$ (dashed), and a disturbance $d$ that jumps to $D$ at $t = 6$.
    Set $D$ and the gain $k$.
  alt: "The output of the system dot y = −y + u under the PI controller u = 4e + 2 times the integral of e, and under the proportional controller u = 4e, both starting from 0. The PI output reaches the set point 1, and returns to it after a disturbance at t = 6, but the proportional output levels off short of the set point. The size of the disturbance and the proportional gain can be changed."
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
