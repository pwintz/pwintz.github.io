---
published: false
title: Linear–Quadratic Regulator vs. Linear–Quadratic–Gaussian Control
kind: siblings
areas: [control]
summary: >
  The linear–quadratic regulator and linear–quadratic–Gaussian control are optimal feedback [controllers](/dictionary/definitions/controller) for linear systems with quadratic costs.
  The [linear–quadratic regulator](/dictionary/definitions/linear-quadratic-regulator) (LQR) assumes that the whole state $\vect{x}$ is measured exactly, and the LQR is the static [state feedback](/dictionary/definitions/state-feedback) $\vect{u} = -K \vect{x}$.
  [Linear–quadratic–Gaussian control](/dictionary/definitions/linear-quadratic-gaussian) (LQG) assumes that the system is driven by Gaussian noise and that only a noisy output $\vect{y}$ is measured, and LQG control is a [dynamic](/dictionary/definitions/dynamic-feedback) [output feedback](/dictionary/definitions/output-feedback): a [Kalman filter](/dictionary/definitions/kalman-filter) estimates the state, and the LQR gain is applied to the estimate, $\vect{u} = -K \hat{\vect{x}}$.
terms:
  - linear_quadratic_regulator
  - linear_quadratic_gaussian
examples:
  - example: lqr_state_feedback_u_eq_minus_k_x
  - example: lqr_state_feedback_u_eq_minus_1_plus_sqrt_2_x_for_xdot_eq_x_plus_u
  - example: lqg_control_of_xdot_eq_x_plus_u_plus_w_with_y_eq_x_plus_v
    why: >-
      LQG control of $\dot{x} = x + u + w$ with $y = x + v$ uses the same gain $K = 1 + \sqrt{2}$ as the LQR state feedback $u = -(1 + \sqrt{2}) x$ for $\dot{x} = x + u$, but LQG control applies the gain to the Kalman filter's estimate $\hat{x}$ instead of the state $x$, so the controller has a state of its own.
see_also:
  - lqr_vs_model_predictive_control
  - types_of_state_estimators
  - state_vs_output_feedback
  - static_vs_dynamic_feedback
---
## Notes

### The separation principle

The LQG [controller](/dictionary/definitions/controller) is designed in two separate parts: the LQR gain $K$, from the control Riccati equation, as if the state were measured, and the [Kalman filter](/dictionary/definitions/kalman-filter) gain $L$, from the filter Riccati equation, as if there were no control.
By the [separation principle](/dictionary/definitions/separation-principle), the [eigenvalues](/dictionary/definitions/eigenvalue) of the [closed loop](/dictionary/definitions/closed-loop) are the eigenvalues of $A - B K$ together with the eigenvalues of $A - L C$.
The LQG input is optimal among all inputs computed from past measurements, and the optimal input is the LQR feedback applied to the best estimate of the state, a property called _certainty equivalence_.

### Robustness margins

A single-input LQR loop has guaranteed robustness margins: its [gain margin](/dictionary/definitions/gain-margin) is infinite upward and at least $1/2$ downward, and its [phase margin](/dictionary/definitions/phase-margin) is at least $60^{\circ}$.
An LQG loop has no guaranteed margins, as John Doyle showed in "Guaranteed Margins for LQG Regulators" (1978), whose abstract reads, in full, "There are none."
_Loop transfer recovery_ tunes the Kalman filter to recover the margins of the LQR, at the cost of amplifying [measurement noise](/dictionary/definitions/measurement-noise).

### The names

"Gaussian" refers to the noise, which is assumed to be Gaussian white noise.
"Regulator" refers to driving the state to $\vect{0}$; to track a reference, the LQR is combined with a [feedforward](/dictionary/definitions/feedforward) term or with integral action.
