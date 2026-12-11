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
values:
  step_response: '$y(t) \approx 1 - 0.864 e^{-4.56 t} - 0.136 e^{-0.438 t}$'
  overshoot: '$M_p = 0$'
  rise_time: '$t_r \approx 0.94$ s'
  settling_time: '$t_s \approx 5.96$ s'
  steady_state_error: '$e_{ss} = 0$'
is: [proportional_integral_control, pid_control]
is_not: [proportional_control]
why:
  step_response: |-
    The step response of $u = 4 e + 2 \int_0^t e(\tau) \diff{\tau}$ for $\dot{y} = -y + u$ is $y(t) \approx 1 - 0.864 e^{-4.56 t} - 0.136 e^{-0.438 t}$, because the closed-loop transfer function from $r$ to $y$ is

    $$T(s) = \frac{4 s + 2}{s^2 + 5 s + 2},$$

    whose poles are $(-5 \pm \sqrt{17})/2 \approx -4.56$ and $-0.438$.
  overshoot: >-
    The step response of $u = 4 e + 2 \int_0^t e(\tau) \diff{\tau}$ for $\dot{y} = -y + u$ has no overshoot, because both exponential terms of $y(t) \approx 1 - 0.864 e^{-4.56 t} - 0.136 e^{-0.438 t}$ are negative, so $y(t) < 1$ for every $t$.
  rise_time: >-
    The rise time of $u = 4 e + 2 \int_0^t e(\tau) \diff{\tau}$ for $\dot{y} = -y + u$ is about $0.94$ s, because the output reaches $0.1$ at $t_{10} \approx 0.03$ s and $0.9$ at $t_{90} \approx 0.96$ s, mostly through the fast term $-0.864 e^{-4.56 t}$.
  settling_time: >-
    The settling time of $u = 4 e + 2 \int_0^t e(\tau) \diff{\tau}$ for $\dot{y} = -y + u$ is about $5.96$ s, much longer than the rise time, because the slow term $-0.136 e^{-0.438 t}$ stays larger than $0.01$ until $t \approx 5.96$ s.
  steady_state_error: >-
    The steady-state error of $u = 4 e + 2 \int_0^t e(\tau) \diff{\tau}$ for $\dot{y} = -y + u$ with the set point $r = 1$ is $0$, because the integral term keeps changing until the error is $0$.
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
