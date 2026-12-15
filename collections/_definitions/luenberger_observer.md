---
title: Luenberger Observer
term: Luenberger observer
applies_to: linear systems
# TODO(review): background drafted by Claude; review, then uncomment.
# background: |-
#   An [observer](/dictionary/definitions/observer) estimates the parts of a system's [state](/dictionary/definitions/state-control-system) that sensors do not measure, using the measured [output](/dictionary/definitions/output-control-system) and a model of the system.
#   Controllers use the estimate in place of the true state, so the estimate must approach the true state over time.
#   For a [linear system](/dictionary/definitions/linear-system), whose equations only add up quantities multiplied by constants, the Luenberger observer is the basic observer, and the other observers for linear systems build on its structure.
levels:
  high-school:
    text: |-
      A _Luenberger observer_ estimates the unmeasured quantities of a system by running a copy of the system's model alongside it and nudging the copy toward the real system whenever their measurements disagree.
  undergraduate:
    context: "continuous-time linear systems"
    text: |-
      Consider a [linear system](/dictionary/definitions/linear-system) $\dot{\vect{x}} = A \vect{x} + B \vect{u}$ with state $\vect{x}$, input $\vect{u}$, and measured output $\vect{y} = C \vect{x}$.
      A _Luenberger observer_ for this system is the dynamical system

      $$\dot{\hat{\vect{x}}} = A \hat{\vect{x}} + B \vect{u} + L (\vect{y} - C \hat{\vect{x}}),$$

      where $\hat{\vect{x}}$ is the state estimate and the matrix $L$ is a constant gain, called the _observer gain_.
properties:
  - |-
    The estimation error $\vect{e} = \vect{x} - \hat{\vect{x}}$ of a Luenberger observer satisfies $\dot{\vect{e}} = (A - L C) \vect{e}$, so it converges to zero from every initial condition exactly when every [eigenvalue](/dictionary/definitions/eigenvalue) of $A - L C$ has negative real part.
  - |-
    A gain $L$ that makes the error converge to zero exists exactly when $(A, C)$ is [detectable](/dictionary/definitions/detectable).
  - |-
    If $(A, C)$ is [observable](/dictionary/definitions/observable), then $L$ can be chosen to place the [eigenvalues](/dictionary/definitions/eigenvalue) of $A - L C$ anywhere (in complex-conjugate pairs).
---
The discrete-time version is $\hat{\vect{x}}_{k+1} = A \hat{\vect{x}}_k + B \vect{u}_k + L (\vect{y}_k - C \hat{\vect{x}}_k)$.

The [Kalman filter](/dictionary/definitions/kalman-filter) has the same structure, with a time-varying gain chosen from the noise [covariances](/dictionary/definitions/covariance).
