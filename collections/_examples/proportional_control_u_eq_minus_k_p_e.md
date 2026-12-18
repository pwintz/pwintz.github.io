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
  linear_controller,
  controller
]
is_not: [
  dynamic_feedback,
  proportional_integral_control,
  control_input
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
  control_input: >-
    Proportional control $u = k_p e$ is not a control input, because it is the rule that chooses the input $u$ from the error $e$, not the input itself.
  controller: >-
    Proportional control $u = k_p e$ is a controller, because it is a rule that chooses the control input $u$ at each time from the measured error $e$.
---
