---
published: false
title: Linear–Quadratic Regulator vs. Model Predictive Control
kind: siblings
areas: [control]
summary: >
  The linear–quadratic regulator and model predictive control both compute a feedback from an [optimal control](/dictionary/definitions/optimal-control) problem that uses a model of the system.
  The [linear–quadratic regulator](/dictionary/definitions/linear-quadratic-regulator) solves one problem, with a linear model, a quadratic cost over an infinite horizon, and no constraints, before the system runs, and the answer is a constant linear [state feedback](/dictionary/definitions/state-feedback) $u = -K x$.
  [Model predictive control](/dictionary/definitions/model-predictive-control) solves a problem over a finite horizon again at each sampling time, from the current state, and it can include constraints, nonlinear [models](/dictionary/definitions/model-control-system), and other costs.
terms:
  - linear_quadratic_regulator
  - model_predictive_control
examples:
  - example: lqr_state_feedback_u_eq_minus_k_x
  - example: adaptive_cruise_control_replanning_every_0_1_s
  - example: mpc_with_a_quadratic_cost_and_the_input_bound_abs_u_leq_1
  - example: unconstrained_mpc_with_the_riccati_terminal_cost
    why: >-
      Model predictive control with a quadratic cost, no constraints, and the Riccati terminal cost produces the same inputs as the linear–quadratic regulator, but it computes the inputs differently: it solves an $N$-step optimization problem at each time, but the LQR computes the gain $K$ once, from the Riccati equation, before the system runs.
see_also:
  - optimal_control_vs_extremum_seeking_control
  - calculus_of_variations_vs_optimal_control
  - static_vs_dynamic_feedback
---
## Notes

- The difference between solving before the system runs and solving while the system runs is a difference in the algorithm, and two [controllers](/dictionary/definitions/controller) that differ in this way can have the same feedback law.
  _Explicit_ MPC computes the piecewise affine feedback of a linear [model](/dictionary/definitions/model-control-system) predictive controller before the system runs and then evaluates the feedback as a lookup, like a gain schedule.
- [Model predictive control](/dictionary/definitions/model-predictive-control) can be seen as a way to approximate an infinite-horizon [optimal control](/dictionary/definitions/optimal-control) problem with constraints, which usually has no closed-form solution, by solving finite-horizon problems while the system runs.
- Both controllers need the state.
  When only an output is measured, the [linear–quadratic regulator](/dictionary/definitions/linear-quadratic-regulator) is usually combined with a [Kalman filter](/dictionary/definitions/kalman-filter), and model predictive control with a Kalman filter or a [moving horizon estimator](/dictionary/definitions/moving-horizon-estimator).
