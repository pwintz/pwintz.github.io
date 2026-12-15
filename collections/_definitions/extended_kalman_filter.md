---
title: Extended Kalman Filter
term: extended Kalman filter
applies_to: state estimation
synonyms: [EKF]
# TODO(review): background drafted by Claude; review, then uncomment.
# background: |-
#   The [Kalman filter](/dictionary/definitions/kalman-filter) estimates the [state](/dictionary/definitions/state-control-system) of a system, such as the position and [velocity](/dictionary/definitions/velocity) of a car, from noisy measurements of the system's [output](/dictionary/definitions/output-control-system).
#   Its formulas require a [linear system](/dictionary/definitions/linear-system), whose equations only add up quantities multiplied by constants.
#   Most real systems are not linear: for example, the motion of a pendulum depends on the sine of its angle.
#   The extended Kalman filter is a standard way to apply the Kalman filter's predict-and-correct steps to a system that is not linear.
levels:
  high-school:
    text: |-
      An _extended Kalman filter_ is a version of the [Kalman filter](/dictionary/definitions/kalman-filter) for systems that are not linear.
      At each step, it approximates the system by a linear one near the current estimate, then applies the Kalman filter's predict-and-correct steps to the approximation.
  undergraduate:
    context: "discrete-time nonlinear systems with noise"
    text: |-
      Consider a discrete-time system with state $\vect{x}_k$, input $\vect{u}_k$, and measured output $\vect{y}_k$, given by

      $$\vect{x}_{k+1} = f(\vect{x}_k, \vect{u}_k) + \vect{w}_k, \qquad \vect{y}_k = h(\vect{x}_k) + \vect{v}_k,$$

      where $f$ and $h$ are [differentiable](/dictionary/definitions/differentiable), and the noises $\vect{w}_k$ and $\vect{v}_k$ are independent, zero-mean, and white, with [covariances](/dictionary/definitions/covariance) $Q$ and $R$.
      The _extended Kalman filter_ for this system is the [filter](/dictionary/definitions/filter-estimation) that computes a state estimate $\hat{\vect{x}}_k$ and an approximate error covariance $P_k$ by repeating two steps.
      First, it predicts

      $$\hat{\vect{x}}_k^- = f(\hat{\vect{x}}_{k-1}, \vect{u}_{k-1}), \qquad P_k^- = F_{k-1} P_{k-1} F_{k-1}\trans + Q,$$

      where $F_{k-1}$ is the [Jacobian](/dictionary/definitions/jacobian) of $f$ with respect to $\vect{x}$ at $(\hat{\vect{x}}_{k-1}, \vect{u}_{k-1})$.
      Then, it corrects the prediction using the measurement $\vect{y}_k$:

      $$\hat{\vect{x}}_k = \hat{\vect{x}}_k^- + K_k \bigl(\vect{y}_k - h(\hat{\vect{x}}_k^-)\bigr), \qquad P_k = (I - K_k H_k) P_k^-,$$

      where $H_k$ is the Jacobian of $h$ at $\hat{\vect{x}}_k^-$ and $K_k = P_k^- H_k\trans (H_k P_k^- H_k\trans + R)\invs$.
properties:
  - |-
    If $f$ and $h$ are linear, then the extended Kalman filter is the [Kalman filter](/dictionary/definitions/kalman-filter).
  - |-
    The extended Kalman filter is not optimal in general, and its estimate can diverge if the initial estimate is poor or the system is strongly nonlinear, because the linearization is accurate only near the estimate.
---
The continuous-time version is called the _extended Kalman–Bucy filter_.
