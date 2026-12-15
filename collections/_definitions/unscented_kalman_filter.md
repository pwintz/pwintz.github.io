---
title: Unscented Kalman Filter
term: unscented Kalman filter
applies_to: state estimation
synonyms: [UKF]
# TODO(review): background drafted by Claude; review, then uncomment.
# background: |-
#   The [Kalman filter](/dictionary/definitions/kalman-filter) estimates the [state](/dictionary/definitions/state-control-system) of a system from noisy measurements, but its formulas require a [linear system](/dictionary/definitions/linear-system).
#   The [extended Kalman filter](/dictionary/definitions/extended-kalman-filter) handles a system that is not linear by approximating the system with a linear one near the current estimate.
#   That approximation needs the derivatives of the system's equations, and it can be poor when the system is far from linear near the estimate.
#   The unscented Kalman filter is a version of the Kalman filter for systems that are not linear that uses no derivatives and is often more accurate than the extended Kalman filter for strongly nonlinear systems.
levels:
  high-school:
    text: |-
      
      An _unscented Kalman filter_ is a version of the [Kalman filter](/dictionary/definitions/kalman-filter) for systems that are not linear.
      Instead of approximating the system by a linear one, it represents the current estimate and its uncertainty by a few carefully chosen sample points, passes each point through the system's model, and computes the new estimate and uncertainty from the results.
  graduate:
    context: "discrete-time nonlinear systems with noise"
    text: |-
      Consider a discrete-time system with state $\vect{x}_k \in \reals^n$, input $\vect{u}_k$, and measured output $\vect{y}_k$, given by

      $$\vect{x}_{k+1} = f(\vect{x}_k, \vect{u}_k) + \vect{w}_k, \qquad \vect{y}_k = h(\vect{x}_k) + \vect{v}_k,$$

      where the noises $\vect{w}_k$ and $\vect{v}_k$ are independent, zero-mean, and white, with [covariances](/dictionary/definitions/covariance) $Q$ and $R$.
      The _unscented Kalman filter_ for this system is the [filter](/dictionary/definitions/filter-estimation) that alternates prediction and correction steps like the [Kalman filter](/dictionary/definitions/kalman-filter), but computes each mean and covariance by the _unscented transform_.
      To pass a mean $\hat{\vect{x}}$ and covariance $P$ through a function $g$, the unscented [transform](/dictionary/definitions/transform) chooses $2 n + 1$ points, called _sigma points_, whose [weighted mean](/dictionary/definitions/weighted-average) is $\hat{\vect{x}}$ and whose weighted covariance is $P$, applies $g$ to each point, and returns the weighted mean and covariance of the results.
properties:
  - |-
    The unscented Kalman filter does not need the [Jacobians](/dictionary/definitions/jacobian) of $f$ and $h$, unlike the [extended Kalman filter](/dictionary/definitions/extended-kalman-filter).
  - |-
    The unscented [transform](/dictionary/definitions/transform) computes the mean and [covariance](/dictionary/definitions/covariance) of $g(\vect{x})$ correctly to second order in the Taylor expansion of $g$, whereas the linearization in the [extended Kalman filter](/dictionary/definitions/extended-kalman-filter) is correct only to first order.
  - |-
    If $f$ and $h$ are linear, then the unscented Kalman filter is the [Kalman filter](/dictionary/definitions/kalman-filter).
---
The sigma points are not random samples, unlike the particles of a [particle filter](/dictionary/definitions/particle-filter).
