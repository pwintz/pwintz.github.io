---
published: false
title: Types of PID Control
kind: family
areas: [control]
summary: >
  Proportional, PI, PD, and PID controllers compute the input to a system from the error $e = r - y$ between a reference $r$ and a [measured output](/dictionary/definitions/output-control-system) $y$, and the four kinds of control differ in which terms of the error they use.
  [Proportional control](/dictionary/definitions/proportional-control) uses only the current error, through the term $k_p e$.
  [Proportional–integral control](/dictionary/definitions/proportional-integral-control) adds a term $k_i \int_0^t e(\tau) \diff{\tau}$ proportional to the accumulated error, which removes the [steady-state error](/dictionary/definitions/steady-state-error) for constant references and [disturbances](/dictionary/definitions/disturbance).
  [Proportional–derivative control](/dictionary/definitions/proportional-derivative-control) adds a term $k_d \dot{e}$ proportional to the rate of change of the error, which damps oscillations.
  [PID control](/dictionary/definitions/pid-control) uses all three terms, and the other three kinds of control are its special cases with $k_i = k_d = 0$, with $k_d = 0$, and with $k_i = 0$.
relation:
  - relation: 'proportional ⊂ PI ⊂ PID'
  - relation: 'proportional ⊂ PD ⊂ PID'
terms:
  - proportional_control
  - proportional_integral_control
  - proportional_derivative_control
  - pid_control
examples:
  - example: a_thermostat_that_turns_a_heater_on_below_19_c_and_off_above_21_c
  - example: proportional_control_u_eq_minus_k_p_e
  - example: pi_control_u_eq_minus_k_p_e_minus_k_i_int_0_t_e_s
  - example: u_eq_2e_plus_int_e_plus_0_5_dot_e
  - example: u_eq_4e_for_dot_y_eq_minus_y_plus_u_with_set_point_1
  - example: u_eq_4e_plus_2_int_e_for_dot_y_eq_minus_y_plus_u_with_set_point_1
    why: >-
      $u = 4 e + 2 \int_0^t e(\tau) \diff{\tau}$ differs from the proportional controller $u = 4 e$ for the same system only by its integral term, which moves the final output from $0.8$ to the set point $1$.
  - example: u_eq_4e_plus_3_dot_e_for_double_integrator
  - example: a_lead_compensator_c_s_eq_s_plus_1_over_s_plus_10
see_also:
  - static_vs_dynamic_feedback
  - lead_vs_lag_compensator
  - on_off_vs_sliding_mode_control
---
## Notes

- "[PID control](/dictionary/definitions/pid-control)" usually names the whole family, including [controllers](/dictionary/definitions/controller) with $k_i = 0$ or $k_d = 0$, but some authors use it only when all three gains are nonzero.
  On this page, "PI control" and "PD control" mean that the integral gain or the derivative gain is nonzero, so a proportional controller is not called a PI or [PD controller](/dictionary/definitions/proportional-derivative-control).
- The integral term is what removes the [steady-state error](/dictionary/definitions/steady-state-error): [proportional control](/dictionary/definitions/proportional-control) of a plant without an integrator leaves an error that a larger gain shrinks but does not remove.
- [Lead compensators](/dictionary/definitions/lead-compensator) and [lag compensators](/dictionary/definitions/lag-compensator) are close to PD control and to PI control over a range of frequencies, but they are not PD or [PI controllers](/dictionary/definitions/proportional-integral-control).
