---
published: false
title: 'The controller $C(s) = (s + 1)/(s + 10)$'
level: undergraduate
description: >-
  A controller with the transfer function $C(s)$ from the error $e$ to the input $u$.
is: [
  dynamic_feedback,
  linear_controller,
  lead_compensator,
  proper_transfer_function,
  biproper_transfer_function
]
is_not: [
  static_feedback,
  proportional_derivative_control,
  lag_compensator,
  pid_control,
  strictly_proper_transfer_function
]
why:
  dynamic_feedback: >-
    The controller $C(s) = (s + 1)/(s + 10)$ is dynamic feedback because its transfer function is not constant, so it has an internal state.
  static_feedback: >-
    The controller $C(s) = (s + 1)/(s + 10)$ is not static feedback, because its output depends on the history of its input: in the time domain, its output $u$ and its input $e$ satisfy $\dot{u} + 10 u = \dot{e} + e$, so $u(t)$ depends on past values of $e$.
    The phase lead that the compensator is used for also needs dynamics: the frequency response $C(i \omega)$ has a positive phase, which is largest, about $55^\circ$, at $\omega = \sqrt{10}$ rad/s, but a static gain $k$ has the phase $0^\circ$ (or $180^\circ$) at every frequency, so no static controller adds phase lead.
  linear_controller: >-
    The controller $C(s) = (s + 1)/(s + 10)$ is a linear controller, because its input $u$ and the error $e$ satisfy the linear differential equation $\dot{u} + 10 u = \dot{e} + e$.
  lead_compensator: >-
    The controller $C(s) = (s + 1)/(s + 10)$ is a lead compensator with $k = 1$, the zero at $s = -1$, and the pole at $s = -10$, which is farther from the origin.
    Its gain rises from $C(0) = 0.1$ at zero frequency toward $1$ at high frequencies, and its phase is positive at every frequency, largest at $\omega = \sqrt{10} \approx 3.2$ rad/s, about $55^\circ$.
  proportional_derivative_control: >-
    The controller $C(s) = (s + 1)/(s + 10)$ is not PD control, although $C(s)$ is close to the PD controller $0.1 + 0.1 s$ at frequencies well below $10$ rad/s.
    The pole at $s = -10$ makes the gain of $C$ level off at $1$, but the gain of a PD controller grows without bound as the frequency grows.
  lag_compensator: >-
    The controller $C(s) = (s + 1)/(s + 10)$ is not a lag compensator, because its pole at $s = -10$ is farther from the origin than its zero at $s = -1$, but a lag compensator has its pole closer to the origin than its zero.
  pid_control: >-
    The lead compensator $C(s) = (s + 1)/(s + 10)$ is not PID control, because $C(s)$ has a pole at $s = -10$, but the transfer function $k_p + k_i/s + k_d s$ of a PID controller has no pole other than $s = 0$.
  proper_transfer_function: >-
    The controller $C(s) = (s + 1)/(s + 10)$ is proper, because its numerator and its denominator both have degree $1$.
  biproper_transfer_function: |-
    The controller $C(s) = (s + 1)/(s + 10)$ is biproper, because its numerator and its denominator both have degree $1$.
    Its gain tends to $1$ at high frequencies, and its inverse $(s + 10)/(s + 1)$ is proper too.
  strictly_proper_transfer_function: >-
    The controller $C(s) = (s + 1)/(s + 10)$ is not strictly proper, because its numerator has the same degree as its denominator, so $C(s) \to 1$, not $0$, as $\abs{s} \to \infty$.
---
