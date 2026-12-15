---
published: false
title: Moving Horizon Estimator
term: moving horizon estimator
applies_to: state estimation
synonyms: [moving horizon estimation, MHE]
# TODO(review): background drafted by Claude; review, then uncomment.
# background: |-
#   The [Kalman filter](/dictionary/definitions/kalman-filter) estimates a system's [state](/dictionary/definitions/state-control-system) from noisy measurements, but it cannot enforce constraints on the state, such as a concentration that cannot be negative.
#   A moving horizon estimator instead solves an [optimization problem](/dictionary/definitions/optimization-problem) that can include constraints, and it uses only the most recent measurements to keep the problem small.
levels:
  graduate:
    context: "discrete-time systems with noise and constraints"
    text: |-
      Consider a discrete-time system with state $\vect{x}_k$, input $\vect{u}_k$, and measured output $\vect{y}_k$, given by

      $$\vect{x}_{k+1} = f(\vect{x}_k, \vect{u}_k) + \vect{w}_k, \qquad \vect{y}_k = h(\vect{x}_k) + \vect{v}_k,$$

      with unknown [disturbances](/dictionary/definitions/disturbance) $\vect{w}_k$ and $\vect{v}_k$, and a horizon length $N$.
      A _moving horizon estimator_ for this system computes the state estimate $\hat{\vect{x}}_k$ at each time $k$ by solving an [optimization problem](/dictionary/definitions/optimization-problem) over the last $N$ steps: it chooses states $\vect{x}_{k-N}, \dots, \vect{x}_k$ that satisfy the model and all known constraints, and that minimize a cost penalizing the disturbances $\vect{w}_j$, the output errors $\vect{y}_j - h(\vect{x}_j)$, and the distance of $\vect{x}_{k-N}$ from a prior estimate (the _arrival cost_).
      The estimate $\hat{\vect{x}}_k$ is the final state $\vect{x}_k$ of the minimizing [trajectory](/dictionary/definitions/trajectory).
properties:
  - |-
    A moving horizon estimator can enforce constraints on the state and [disturbances](/dictionary/definitions/disturbance), such as nonnegative concentrations, which the [Kalman filter](/dictionary/definitions/kalman-filter) cannot.
  - |-
    For a linear system without constraints, with quadratic costs weighted by the inverse noise [covariances](/dictionary/definitions/covariance) and an arrival cost given by the [Kalman filter](/dictionary/definitions/kalman-filter), the moving horizon estimate equals the Kalman filter's estimate.
---
Moving horizon estimation is the estimation counterpart of [model predictive control](/dictionary/definitions/model-predictive-control), which solves a similar [optimization problem](/dictionary/definitions/optimization-problem) over a horizon in the future instead of the past.
