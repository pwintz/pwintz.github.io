---
title: Kalman Filter
term: Kalman filter
applies_to: state estimation
background: |-
  When a [controller](/dictionary/definitions/controller) steers a system, such as a car or a drone, it needs to know the system's [state](/dictionary/definitions/state-control-system): a list of variables, such as position and [velocity](/dictionary/definitions/velocity), that describe the system at the current moment.
  For most systems, sensors cannot measure the whole state.
  They measure only some values, which are the system's [output](/dictionary/definitions/output-control-system).
  Furthermore, measurements are blurred by [measurement noise](/dictionary/definitions/measurement-noise).
  An [estimator](/dictionary/definitions/estimator) guesses the state by combining these measurements with a model of how the system moves, and a [filter](/dictionary/definitions/filter-estimation) is an estimator that updates its guess as each new measurement arrives.
  For a [linear system](/dictionary/definitions/linear-system) with noise that follows a [Gaussian distribution](/dictionary/definitions/normal-distribution), the Kalman filter is the filter that produces the most accurate estimation on average.
levels:
  high-school:
    text: |-
      A _Kalman filter_ is a method for estimating a changing quantity, such as the position of a car, from noisy measurements made over time.
      At each step, it predicts the quantity from a model of how the quantity changes, then corrects the prediction toward the new measurement, trusting whichever of the two is less uncertain more.
  undergraduate:
    context: "discrete-time linear systems with Gaussian noise"
    text: |-
      Consider a discrete-time [linear system](/dictionary/definitions/linear-system) with state $\vect{x}_k$, input $\vect{u}_k$, and measured output $\vect{y}_k$, given by

      $$\vect{x}_{k+1} = A \vect{x}_k + B \vect{u}_k + \vect{w}_k, \qquad \vect{y}_k = C \vect{x}_k + \vect{v}_k,$$

      where the [process noise](/dictionary/definitions/disturbance) $\vect{w}_k$ and the [measurement noise](/dictionary/definitions/measurement-noise) $\vect{v}_k$ are [independent](/dictionary/definitions/statistical-independence), [zero-mean](/dictionary/definitions/expected-value), [Gaussian](/dictionary/definitions/normal-distribution), and [white](/dictionary/definitions/white-noise), with [covariances](/dictionary/definitions/covariance) $Q$ and $R$, and the initial state $\vect{x}_0$ has mean $\hat{\vect{x}}_0$ and covariance $P_0$.
      The _Kalman filter_ for this system is the [filter](/dictionary/definitions/filter-estimation) that computes a state estimate $\hat{\vect{x}}_k$ and its error covariance $P_k$ by repeating two steps.
      First, it predicts

      $$\hat{\vect{x}}_k^- = A \hat{\vect{x}}_{k-1} + B \vect{u}_{k-1}, \qquad P_k^- = A P_{k-1} A\trans + Q.$$

      Then, it corrects the prediction using the measurement $\vect{y}_k$:

      $$\hat{\vect{x}}_k = \hat{\vect{x}}_k^- + K_k (\vect{y}_k - C \hat{\vect{x}}_k^-), \qquad P_k = (I - K_k C) P_k^-,$$

      where $K_k = P_k^- C\trans (C P_k^- C\trans + R)\invs$ is the _Kalman gain_.
properties:
  - |-
    For a linear system with Gaussian noise, the Kalman filter's estimate $\hat{\vect{x}}_k$ is the conditional mean of $\vect{x}_k$ given the measurements $\vect{y}_1, \dots, \vect{y}_k$, so it has the smallest mean-square error of every [estimator](/dictionary/definitions/estimator) of $\vect{x}_k$ from those measurements.
  - |-
    The Kalman filter is an [observer](/dictionary/definitions/observer) with the same structure as a [Luenberger observer](/dictionary/definitions/luenberger-observer), but with a time-varying gain $K_k$ chosen from the noise [covariances](/dictionary/definitions/covariance) $Q$ and $R$.
  - |-
    If $(A, C)$ is [detectable](/dictionary/definitions/detectable) and $(A, Q^{1/2})$ is [stabilizable](/dictionary/definitions/stabilizable), then the Kalman gain $K_k$ converges to a constant gain as $k \to \infty$.
---
For nonlinear systems, variants such as the [extended Kalman filter](/dictionary/definitions/extended-kalman-filter) and the [unscented Kalman filter](/dictionary/definitions/unscented-kalman-filter) apply the same predict-and-correct steps to approximations of the system.
These variants are not optimal in general.

The continuous-time version is called the _Kalman–Bucy filter_.
