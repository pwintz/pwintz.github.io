---
published: false
title: '$u = 4 e$ for the system $\dot{y} = -y + u$ with the set point $r = 1$'
level: undergraduate
figure:
  widget: regulation
  params:
    controllers: [p]
    feedforward: false
    r: 1
    k: 4
    d: 0
  caption: |-
    The output $y$ of $\dot{y} = -y + u + d$ under $u = 4 e$, with the set point $r = 1$ (dashed), and a disturbance $d$ that jumps to $D$ at $t = 6$.
    Set $D$ and the gain $k$.
  alt: "The output of the system dot y = −y + u under the proportional controller u = 4e, starting from 0. The output levels off at 0.8, short of the set point 1, and a disturbance at t = 6 moves the level further. The size of the disturbance and the gain can be changed."
description: >-
  A controller that sets the input $u$ to $4$ times the error $e = r - y$ between the set point $r = 1$ and the output $y$.
values:
  step_response: '$y(t) = 0.8 (1 - e^{-5 t})$'
  overshoot: '$M_p = 0$'
  rise_time: '$t_r = \ln(9)/5 \approx 0.44$ s'
  settling_time: '$t_s = \ln(100)/5 \approx 0.92$ s'
  steady_state_error: '$e_{ss} = 0.2$'
is: [
  proportional_control,
  pid_control
]
why:
  step_response: >-
    The step response of $u = 4 e$ for $\dot{y} = -y + u$ is $y(t) = 0.8 (1 - e^{-5 t})$, because the closed loop is $\dot{y} = -y + 4 (1 - y) = 4 - 5 y$, with $y(0) = 0$.
  overshoot: >-
    The step response of $u = 4 e$ for $\dot{y} = -y + u$ has no overshoot, because $y(t) = 0.8 (1 - e^{-5 t})$ increases toward its final value $0.8$ without passing it.
  rise_time: >-
    The rise time of $u = 4 e$ for $\dot{y} = -y + u$ is $\ln(9)/5 \approx 0.44$ s, because $y(t) = 0.8 (1 - e^{-5 t})$ reaches $10\%$ of its final value $0.8$ at $t_{10} = \ln(10/9)/5$ and $90\%$ at $t_{90} = \ln(10)/5$.
  settling_time: >-
    The settling time of $u = 4 e$ for $\dot{y} = -y + u$ is $\ln(100)/5 \approx 0.92$ s, because $\abs{y(t) - 0.8} = 0.8 e^{-5 t}$ is at most $1\%$ of $0.8$ exactly when $e^{-5 t} \leq 0.01$.
  steady_state_error: >-
    The steady-state error of $u = 4 e$ for $\dot{y} = -y + u$ with the set point $r = 1$ is $0.2$, because the output converges to $0.8$, where the input $u = 4 (1 - 0.8) = 0.8$ balances the term $-y$.
  proportional_control: >-
    $u = 4 e$ for $\dot{y} = -y + u$ with $r = 1$ is proportional control with the proportional gain $k_p = 4$.
    The closed loop is $\dot{y} = -y + 4 (1 - y) = 4 - 5 y$, so $y(t)$ converges to $0.8$, and the error settles at $e = 0.2$ instead of $0$.
    Holding $y$ at $0.8$ against the term $-y$ needs the nonzero input $u = 0.8$, and a proportional controller produces a nonzero input only when the error is nonzero.
  pid_control: >-
    The controller $u = 4 e$ is PID control, because $u = 4 e$ has the form of PID control with the integral gain $k_i = 0$ and the derivative gain $k_d = 0$.
---
