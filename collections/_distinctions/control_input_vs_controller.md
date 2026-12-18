---
published: false
title: Control Input vs. Controller
kind: siblings
areas: [control]
summary: >
  "Control" is used for both the signal that steers a system and the rule that produces the signal.
  A [control input](/dictionary/definitions/control-input) $\vect{u}(t)$ is the signal: the value applied to the system at each time, such as the power of a heater or the thrust of a motor.
  A [controller](/dictionary/definitions/controller) (or control law) is the rule or device that chooses the control input, such as a thermostat or the feedback law $u = k_p e$.
terms:
  - control_input
  - controller
examples:
  - example: the_power_of_a_heater_that_a_thermostat_switches_on_and_off
  - example: a_thermostat_that_turns_a_heater_on_below_19_c_and_off_above_21_c
  - example: the_motor_commands_of_a_quadcopter_drone
  - example: proportional_control_u_eq_minus_k_p_e
see_also:
  - types_of_exogenous_input
  - open_loop_vs_closed_loop
---
## "The control"

In [optimal control](/dictionary/definitions/optimal-control), "the control" usually means the [control input](/dictionary/definitions/control-input) $\vect{u}(t)$, as in "the optimal control."
In engineering, "the controls" can also mean the physical devices, such as levers and pedals, through which an operator sets the inputs.
A feedback law $\vect{u} = k(\vect{x})$ is a [controller](/dictionary/definitions/controller), and the signal $\vect{u}(t) = k(\vect{x}(t))$ that it produces along a solution is a control input.
