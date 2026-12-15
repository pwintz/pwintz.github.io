---
published: false
title: Lead Compensator vs. Lag Compensator
kind: siblings
areas: [control]
summary: >
  Lead and lag compensators are [controllers](/dictionary/definitions/controller) with a [transfer function](/dictionary/definitions/transfer-function) $C(s) = k (s + z)/(s + p)$, with one zero and one pole on the negative real axis, used in frequency-domain control design.
  In a [lead compensator](/dictionary/definitions/lead-compensator), the zero is closer to the origin ($0 < z < p$), so the compensator adds positive phase and raises the gain at high frequencies; it increases the [phase margin](/dictionary/definitions/phase-margin), and it is close to [PD control](/dictionary/definitions/proportional-derivative-control) at low frequencies.
  In a [lag compensator](/dictionary/definitions/lag-compensator), the pole is closer to the origin ($0 < p < z$), so the compensator adds negative phase and raises the gain at low frequencies; it reduces the [steady-state error](/dictionary/definitions/steady-state-error), and it is close to [PI control](/dictionary/definitions/proportional-integral-control) at high frequencies.
terms:
  - lead_compensator
  - lag_compensator
examples:
  - example: a_lead_compensator_c_s_eq_s_plus_1_over_s_plus_10
  - example: c_s_eq_s_plus_1_over_s_plus_0_1
    why: >-
      The controller $C(s) = (s + 1)/(s + 0.1)$ has the same zero as the lead compensator $(s + 1)/(s + 10)$, but its pole is closer to the origin than the zero, which turns the phase lead into a phase lag.
  - example: u_eq_4e_plus_3_dot_e_for_double_integrator
  - example: pi_control_u_eq_minus_k_p_e_minus_k_i_int_0_t_e_s
see_also:
  - types_of_pid_control
  - static_vs_dynamic_feedback
---
## Notes

- The names come from the phase of the [frequency response](/dictionary/definitions/frequency-response): for a sinusoidal error, the input computed by a [lead compensator](/dictionary/definitions/lead-compensator) reaches its peaks earlier than the error does, and the input computed by a [lag compensator](/dictionary/definitions/lag-compensator) reaches its peaks later.
- A _lead–lag compensator_ is the product of a lead compensator and a lag compensator, which adds phase lead near the crossover [frequency](/dictionary/definitions/frequency-oscillation) and raises the gain at low frequencies.
