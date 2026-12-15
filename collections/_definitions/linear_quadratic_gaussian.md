---
published: false
title: Linear–Quadratic–Gaussian Control
term: linear–quadratic–Gaussian control
applies_to: control laws
synonyms: [LQG, LQG control, linear-quadratic-Gaussian control]
# TODO(review): background drafted by Claude; review, then uncomment.
# background: |-
#   The [linear–quadratic regulator](/dictionary/definitions/linear-quadratic-regulator) chooses the best [state feedback](/dictionary/definitions/state-feedback) for a linear system, but for most systems, sensors cannot measure the whole [state](/dictionary/definitions/state-control-system).
#   The [Kalman filter](/dictionary/definitions/kalman-filter) estimates the state from noisy measurements of the system's [output](/dictionary/definitions/output-control-system).
#   Linear–quadratic–Gaussian control combines the two: it applies the regulator's gain to the Kalman filter's estimate.
levels:
  undergraduate:
    context: optimal control of linear systems with noise
    text: |-
      Consider a linear [time-invariant](/dictionary/definitions/time-invariant) system with process noise $\vect{w}$ and [measurement noise](/dictionary/definitions/measurement-noise) $\vect{v}$,

      $$\dot{\vect{x}} = A \vect{x} + B \vect{u} + \vect{w}, \qquad \vect{y} = C \vect{x} + \vect{v},$$

      where $\vect{w}$ and $\vect{v}$ are independent Gaussian white noises with mean $\vect{0}$ and the [covariance](/dictionary/definitions/covariance) matrices $W$ and $V$, and consider the quadratic cost

      $$J = \lim_{T \to \infty} \frac{1}{T} \mathbb{E}\left[\int_0^T \bigl(\vect{x}(t)\trans Q \vect{x}(t) + \vect{u}(t)\trans R \vect{u}(t)\bigr) \dt\right].$$

      The _linear–quadratic–Gaussian_ (LQG) controller is the controller that minimizes $J$ among all [controllers](/dictionary/definitions/controller) that use only the [measured output](/dictionary/definitions/output-control-system) $\vect{y}$.
properties:
  - |-
    By the [separation principle](/dictionary/definitions/separation-principle), the LQG [controller](/dictionary/definitions/controller) is $\vect{u} = -K \hat{\vect{x}}$, where $K$ is the gain of the [linear–quadratic regulator](/dictionary/definitions/linear-quadratic-regulator) for $(A, B, Q, R)$, and $\hat{\vect{x}}$ is the estimate of the [steady-state](/dictionary/definitions/steady-state) [Kalman filter](/dictionary/definitions/kalman-filter)

    $$\dot{\hat{\vect{x}}} = A \hat{\vect{x}} + B \vect{u} + L (\vect{y} - C \hat{\vect{x}}), \qquad L = \Sigma C\trans V\invs,$$

    where $\Sigma$ is the stabilizing solution of the Riccati equation $A \Sigma + \Sigma A\trans - \Sigma C\trans V\invs C \Sigma + W = 0$.
  - |-
    The LQG [controller](/dictionary/definitions/controller) is [dynamic feedback](/dictionary/definitions/dynamic-feedback) with as many states as the plant:

    $$\dot{\hat{\vect{x}}} = (A - B K - L C) \hat{\vect{x}} + L \vect{y}, \qquad \vect{u} = -K \hat{\vect{x}}.$$
  - |-
    For a system with one input, the [linear–quadratic regulator](/dictionary/definitions/linear-quadratic-regulator) stays stable when its gain is multiplied by every factor $c \geq 1/2$, and its [phase margin](/dictionary/definitions/phase-margin) is at least $60^{\circ}$.
    An LQG [controller](/dictionary/definitions/controller) has no such guarantees: its [gain margin](/dictionary/definitions/gain-margin) and phase margin can be arbitrarily small (Doyle, 1978).
  - |-
    The LQG problem is an [H2 control](/dictionary/definitions/h2-control) problem.
---
"LQG" names both the [optimal control](/dictionary/definitions/optimal-control) problem and the [controller](/dictionary/definitions/controller) that solves it.

_Loop transfer recovery_ (LTR) is a design procedure that adjusts the noise [covariances](/dictionary/definitions/covariance) of the [Kalman filter](/dictionary/definitions/kalman-filter) so that the margins of the LQG controller approach the margins of the [linear–quadratic regulator](/dictionary/definitions/linear-quadratic-regulator), which works for [minimum-phase](/dictionary/definitions/minimum-phase) plants.
