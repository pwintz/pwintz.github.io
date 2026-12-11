---
published: false
title: 'LQR state feedback $u = -K x$'
level: undergraduate
description: >-
  The feedback $u = -K x$ for $\dot{x} = A x + B u$, with the gain $K$ computed once, from the algebraic Riccati equation, before the system runs.
is: [
  static_feedback,
  state_feedback,
  linear_controller,
  linear_quadratic_regulator
]
is_not: [dynamic_feedback, model_predictive_control, linear_quadratic_gaussian]
why:
  linear_quadratic_regulator: >-
    LQR state feedback $u = -K x$ is the linear–quadratic regulator, because its gain $K = R\invs B\trans P$ minimizes the quadratic cost $\int_0^\infty (x\trans Q x + u\trans R u) \dt$ for $\dot{x} = A x + B u$.
  linear_quadratic_gaussian: >-
    LQR state feedback $u = -K x$ is not LQG control, because it uses the exact state $x$, not an estimate of $x$ from noisy measurements.
  static_feedback: >-
    LQR state feedback is static feedback because the gain $K$ is constant, and the input depends only on the current state.
  dynamic_feedback: >-
    LQR state feedback is not dynamic feedback, because the controller has no state of its own.
  linear_controller: >-
    LQR state feedback $u = -K x$ is a linear controller, because the input is a constant matrix times the state.
  model_predictive_control: >-
    LQR state feedback $u = -K x$ is not model predictive control, because the gain $K$ is computed once, before the system runs, and the controller solves no optimization problem while the system runs.
    The LQR also cannot enforce constraints on the input or the state.
---
