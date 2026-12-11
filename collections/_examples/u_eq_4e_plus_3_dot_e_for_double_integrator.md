---
published: false
title: '$u = 4 e + 3 \dot{e}$ for the double integrator $\ddot{y} = u$, where $e = r - y$ and the reference $r$ is constant'
level: undergraduate
description: >-
  A controller that pushes a mass at position $y$ toward the position $r$ with a force $u$ computed from the error $e = r - y$ and the rate of change of the error.
is: [
  proportional_derivative_control,
  pid_control,
  linear_controller
]
is_not: [
  lead_compensator,
  proportional_control
]
why:
  proportional_derivative_control: |-
    $u = 4 e + 3 \dot{e}$ for $\ddot{y} = u$ is PD control with the proportional gain $k_p = 4$ and the derivative gain $k_d = 3$.
    Because $r$ is constant, $\ddot{e} = -\ddot{y} = -u$, so the error satisfies

    $$\ddot{e} + 3 \dot{e} + 4 e = 0,$$

    which is the equation of a mass–spring–damper: the proportional term acts as a spring with stiffness $4$, and the derivative term acts as a damper with damping $3$.
    The roots of $s^2 + 3 s + 4$ have negative real parts, so $e(t)$ converges to $0$.
  pid_control: >-
    The controller $u = 4 e + 3 \dot{e}$ is PID control, because $u = 4 e + 3 \dot{e}$ has the form of PID control with the integral gain $k_i = 0$.
  linear_controller: >-
    $u = 4 e + 3 \dot{e}$ is a linear controller, because the input is a linear combination of the error and its derivative, so the input for a sum of error signals is the sum of the inputs for each signal.
  lead_compensator: >-
    $u = 4 e + 3 \dot{e}$ is not a lead compensator, although its derivative term adds phase lead.
    The transfer function $4 + 3 s$ of the controller has no pole, so its gain $\abs{4 + 3 i \omega}$ grows without bound as the frequency $\omega$ grows, but the gain of a lead compensator $k (s + z)/(s + p)$ levels off at $k$.
  proportional_control: >-
    The controller $u = 4 e + 3 \dot{e}$ is not proportional control, because its derivative gain $k_d = 3$ is not zero.
---
