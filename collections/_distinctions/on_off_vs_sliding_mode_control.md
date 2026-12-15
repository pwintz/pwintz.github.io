---
published: false
title: On–Off Control vs. Sliding Mode Control
kind: siblings
areas: [control]
summary: >
  On–off control and sliding mode control both use an input that switches abruptly, depending on the sign of a measured quantity.
  [On–off control](/dictionary/definitions/on-off-control) switches between two input values on the sign of the error $e = r - y$, so the output oscillates about the [set point](/dictionary/definitions/set-point) instead of settling at the set point.
  [Sliding mode control](/dictionary/definitions/sliding-mode-control) switches on the sign of a sliding variable $\sigma(x)$, which combines the components of the state, such as a position and a [velocity](/dictionary/definitions/velocity), and the switching gain is large enough to drive the state to the surface $\sigma(x) = 0$ in finite time and keep it there, so the state slides along the surface to the [equilibrium](/dictionary/definitions/equilibrium), despite [bounded](/dictionary/definitions/bounded) matched [disturbances](/dictionary/definitions/disturbance).
terms:
  - on_off_control
  - sliding_mode_control
examples:
  - example: a_thermostat_that_turns_a_heater_on_below_19_c_and_off_above_21_c
  - example: u_eq_minus_sgn_y_for_ddot_y_eq_u
  - example: u_eq_minus_dot_y_minus_2_sgn_dot_y_plus_y_for_ddot_y_eq_u_plus_d
    why: >-
      $u = -\dot{y} - 2 \operatorname{sgn}(\dot{y} + y)$ and $u = -\operatorname{sgn}(y)$ both switch on a sign, but the controller $u = -\operatorname{sgn}(y)$ switches on the position alone, so the mass oscillates forever, while $u = -\dot{y} - 2 \operatorname{sgn}(\dot{y} + y)$ switches on a combination of the position and the velocity, so the mass slides to rest at $y = 0$.
see_also:
  - types_of_pid_control
  - static_vs_dynamic_feedback
  - hybrid_vs_switched_systems
---
## Notes

- Ideal [on–off control](/dictionary/definitions/on-off-control) and [sliding mode control](/dictionary/definitions/sliding-mode-control) both switch infinitely fast in theory, and both chatter in practice.
  On–off [controllers](/dictionary/definitions/controller) use hysteresis to switch less often, and sliding mode controllers use a boundary layer.
- A sliding mode controller can be built from an on–off actuator, such as a relay or a switching power converter, by switching it on the sign of a well-chosen sliding variable instead of the sign of the error.
