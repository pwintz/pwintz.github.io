---
published: false
title: 'Proportional control $u = k_p e$'
level: high-school
description: >-
  A controller that sets the input $u$ to a constant $k_p$ times the error $e = r - y$ between a reference $r$ and a measured output $y$.
is: [
  proportional_control,
  pid_control,
  static_feedback,
  linear_controller
]
is_not: [
  dynamic_feedback,
  proportional_integral_control
]
why:
  pid_control: >-
    Proportional control $u = k_p e$ is PID control with the integral gain $k_i = 0$ and the derivative gain $k_d = 0$.
  static_feedback: >-
    Proportional control $u = k_p e$ is static feedback because the input depends only on the current error $e$.
  dynamic_feedback: >-
    Proportional control $u = k_p e$ is not dynamic feedback, because the controller has no state.
  linear_controller: >-
    Proportional control $u = k_p e$ is a linear controller, because multiplying the error signal by the constant $k_p$ is linear.
  proportional_integral_control: >-
    Proportional control $u = k_p e$ is not PI control, because $u = k_p e$ has no integral term, so a constant disturbance can leave a constant error.
---
