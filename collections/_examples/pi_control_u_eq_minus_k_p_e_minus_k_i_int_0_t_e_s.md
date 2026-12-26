---
published: false
title: 'PI control $u = k_p e + k_i \int_0^t e(\tau) \diff{\tau}$'
level: high-school
description: >-
  A controller that sets the input $u$ from the error $e = r - y$ between a reference $r$ and a measured output $y$, and from the integral of the error, with nonzero constants $k_p$ and $k_i$.
is: [
  proportional_integral_control,
  pid_control,
  dynamic_feedback,
  linear_controller,
  parallel_connection
]
is_not: [
  static_feedback,
  lag_compensator,
  proportional_control
]
why:
  pid_control: >-
    PI control $u = k_p e + k_i \int_0^t e(\tau) \diff{\tau}$ is PID control with the derivative gain $k_d = 0$.
  dynamic_feedback: >-
    PI control is dynamic feedback because the integral is an internal controller state $z$, with $\dot{z} = e$.
  static_feedback: >-
    PI control is not static feedback, because the input depends on the history of the error, not only its current value.
  linear_controller: >-
    PI control $u = k_p e + k_i \int_0^t e(\tau) \diff{\tau}$ is a linear controller, because both of its terms are linear in the error signal $e$.
  lag_compensator: >-
    PI control $u = k_p e + k_i \int_0^t e(\tau) \diff{\tau}$ is not a lag compensator, although a lag compensator is close to PI control at high frequencies.
    The transfer function $k_p + k_i / s$ of a PI controller has its pole at $s = 0$, so its gain grows without bound as the frequency approaches $0$, but a lag compensator $k (s + z)/(s + p)$ has its pole at $s = -p < 0$, so its gain at zero frequency is the finite number $k z / p$.
  parallel_connection: >-
    PI control $u = k_p e + k_i \int_0^t e(\tau) \diff{\tau}$ is a parallel connection of the gain $k_p$ and an integrator with the gain $k_i$, because both receive the error $e$ as their input, and $u$ is the sum of their outputs.
    So the transfer function of a PI controller is the sum $k_p + k_i / s$.
  proportional_control: >-
    PI control $u = k_p e + k_i \int_0^t e(\tau) \diff{\tau}$ is not proportional control if $k_i \neq 0$, because the input then depends on the history of the error, not only on the current error.
---
