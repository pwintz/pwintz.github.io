---
published: false
title: '$u = 2 e + \int_0^t e(\tau) \diff{\tau} + 0.5 \dot{e}$'
level: high-school
description: >-
  A controller that sets the input $u$ from the error $e = r - y$ between a reference $r$ and a measured output $y$.
is: [
  pid_control,
  linear_controller
]
is_not: [proportional_integral_control]
why:
  pid_control: >-
    $u = 2 e + \int_0^t e(\tau) \diff{\tau} + 0.5 \dot{e}$ is PID control with the proportional gain $k_p = 2$, the integral gain $k_i = 1$, and the derivative gain $k_d = 0.5$.
    Its transfer function from the error to the input is $C(s) = 2 + 1/s + 0.5 s$.
  linear_controller: >-
    $u = 2 e + \int_0^t e(\tau) \diff{\tau} + 0.5 \dot{e}$ is a linear controller, because each of its three terms is linear in the error signal $e$, so the input for a sum of error signals is the sum of the inputs for each signal.
  proportional_integral_control: >-
    The controller $u = 2 e + \int_0^t e(\tau) \diff{\tau} + 0.5 \dot{e}$ is not PI control, because its derivative gain $k_d = 0.5$ is not zero.
---
