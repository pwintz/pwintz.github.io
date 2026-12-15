---
published: false
title: White Noise
term: white noise
applies_to: stochastic processes
synonyms: [white process]
levels:
  high-school:
    text: |-
      Consider a signal that changes randomly over time, like the hiss of a radio tuned between stations.
      The signal is _white noise_ if its value at each moment averages to zero and gives no information about its values at other moments.
  undergraduate:
    context: discrete-time stochastic processes
    text: |-
      Consider a discrete-time [stochastic process](/dictionary/definitions/stochastic-process) $\vect{w}_0, \vect{w}_1, \vect{w}_2, \ldots$ of random vectors in $\reals^n$.
      The process is _white noise_ if each $\vect{w}_k$ has mean zero and $\vect{w}_j$ and $\vect{w}_k$ are uncorrelated for $j \neq k$:

      $$\mathbb{E}[\vect{w}_k] = \vect{0} \quad \text{and} \quad \mathbb{E}\big[\vect{w}_j \vect{w}_k\trans\big] = 0 \quad \text{for } j \neq k.$$
  graduate:
    context: continuous-time stochastic processes
    text: |-
      Consider a wide-sense stationary [stochastic process](/dictionary/definitions/stochastic-process) $w(t)$ with mean zero.
      The process is _white noise_ if its [autocorrelation](/dictionary/definitions/autocorrelation) is a multiple of the Dirac delta,

      $$R_w(\tau) = \sigma^2 \delta(\tau),$$

      so that its power spectral density is the constant $\sigma^2$ at every [frequency](/dictionary/definitions/frequency-oscillation).
    caveat: >-
      No process with finite values at each time has this [autocorrelation](/dictionary/definitions/autocorrelation), because its [variance](/dictionary/definitions/variance), $R_w(0)$, would be infinite; continuous-time white noise is a generalized process, made rigorous through its integral, [Brownian motion](/dictionary/definitions/brownian-motion).
properties:
  - |-
    Uncorrelated values need not be [independent](/dictionary/definitions/statistical-independence), but the values of Gaussian white noise are independent.
  - |-
    If each $\vect{w}_k$ of a discrete-time white noise has the same [covariance](/dictionary/definitions/covariance) $Q$, then its power spectral density is the constant $Q$ at every [frequency](/dictionary/definitions/frequency-oscillation).
  - |-
    The integral of continuous-time Gaussian white noise is [Brownian motion](/dictionary/definitions/brownian-motion).
---
The name comes from white light, which contains every visible [frequency](/dictionary/definitions/frequency-oscillation) in roughly equal amounts, just as white noise has the same power at every frequency.

The [Kalman filter](/dictionary/definitions/kalman-filter) assumes that both the process noise and the [measurement noise](/dictionary/definitions/measurement-noise) are white, so that the noise at one step gives no information about the noise at the next.
