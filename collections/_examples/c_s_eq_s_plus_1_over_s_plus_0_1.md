---
published: false
title: 'The controller $C(s) = (s + 1)/(s + 0.1)$'
level: undergraduate
description: >-
  A controller with the transfer function $C(s)$ from the error $e$ to the input $u$.
is: [
  dynamic_feedback,
  linear_controller,
  lag_compensator
]
is_not: [
  static_feedback,
  proportional_integral_control,
  lead_compensator
]
why:
  dynamic_feedback: >-
    The controller $C(s) = (s + 1)/(s + 0.1)$ is dynamic feedback, because its input $u$ and the error $e$ satisfy $\dot{u} + 0.1 u = \dot{e} + e$, so $u(t)$ depends on past values of $e$.
  static_feedback: >-
    The controller $C(s) = (s + 1)/(s + 0.1)$ is not static feedback, because its transfer function is not constant: its gain is $10$ at zero frequency and approaches $1$ at high frequencies.
  linear_controller: >-
    The controller $C(s) = (s + 1)/(s + 0.1)$ is a linear controller, because its input $u$ and the error $e$ satisfy the linear differential equation $\dot{u} + 0.1 u = \dot{e} + e$.
  proportional_integral_control: >-
    The controller $C(s) = (s + 1)/(s + 0.1)$ is not PI control, although $C(s)$ is close to the PI controller $(s + 1)/s = 1 + 1/s$ at frequencies well above $0.1$ rad/s.
    The pole of $C$ is at $s = -0.1$ instead of $s = 0$, so its gain at zero frequency is finite, $C(0) = 10$, but a PI controller has infinite gain at zero frequency, which is what removes the steady-state error.
  lag_compensator: >-
    The controller $C(s) = (s + 1)/(s + 0.1)$ is a lag compensator with $k = 1$, the zero at $s = -1$, and the pole at $s = -0.1$, which is closer to the origin.
    Its gain falls from $C(0) = 10$ at zero frequency toward $1$ at high frequencies, and its phase is negative at every frequency, most negative at $\omega = \sqrt{0.1} \approx 0.32$ rad/s, about $-55^\circ$.
  lead_compensator: >-
    The controller $C(s) = (s + 1)/(s + 0.1)$ is not a lead compensator, because its pole at $s = -0.1$ is closer to the origin than its zero at $s = -1$, but a lead compensator has its zero closer to the origin than its pole.
---
