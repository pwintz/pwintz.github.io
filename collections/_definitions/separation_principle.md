---
published: false
title: Separation Principle
term: separation principle
applies_to: observer-based controllers
synonyms: [separation theorem]
# TODO(review): background drafted by Claude; review, then uncomment.
# background: |-
#   When sensors cannot measure the whole [state](/dictionary/definitions/state-control-system), a [controller](/dictionary/definitions/controller) can apply [state feedback](/dictionary/definitions/state-feedback) to an estimate of the state from an [observer](/dictionary/definitions/observer).
#   For linear systems, the separation principle says that the feedback gain and the observer can be designed separately, each as if the other did not exist.
levels:
  undergraduate:
    context: linear observer-based controllers
    text: |-
      Consider a linear [time-invariant](/dictionary/definitions/time-invariant) system $\dot{\vect{x}} = A \vect{x} + B \vect{u}$ with the [output](/dictionary/definitions/output-control-system) $\vect{y} = C \vect{x}$, controlled by the [state feedback](/dictionary/definitions/state-feedback) $\vect{u} = -K \hat{\vect{x}}$, where $\hat{\vect{x}}$ is the estimate of the state from the [Luenberger observer](/dictionary/definitions/luenberger-observer)

      $$\dot{\hat{\vect{x}}} = A \hat{\vect{x}} + B \vect{u} + L (\vect{y} - C \hat{\vect{x}}).$$

      The _separation principle_ is the theorem that the [eigenvalues](/dictionary/definitions/eigenvalue) of the [closed loop](/dictionary/definitions/closed-loop) are the eigenvalues of $A - B K$ together with the eigenvalues of $A - L C$.
  graduate:
    context: stochastic optimal control
    text: |-
      Consider a linear system with Gaussian process noise and Gaussian [measurement noise](/dictionary/definitions/measurement-noise), and a quadratic cost.
      The _separation principle_ is the theorem that the optimal [controller](/dictionary/definitions/controller) applies the optimal [state-feedback](/dictionary/definitions/state-feedback) gain of the [linear–quadratic regulator](/dictionary/definitions/linear-quadratic-regulator) to the state estimate of the [Kalman filter](/dictionary/definitions/kalman-filter), each designed as if the other did not exist.
properties:
  - |-
    In the coordinates $\vect{x}$ and $\vect{e} = \vect{x} - \hat{\vect{x}}$, the [closed loop](/dictionary/definitions/closed-loop) of a linear observer-based [controller](/dictionary/definitions/controller) is

    $$\begin{bmatrix} \dot{\vect{x}} \\ \dot{\vect{e}} \end{bmatrix} = \begin{bmatrix} A - B K & B K \\ 0 & A - L C \end{bmatrix} \begin{bmatrix} \vect{x} \\ \vect{e} \end{bmatrix},$$

    which is block triangular, so its [eigenvalues](/dictionary/definitions/eigenvalue) are those of the diagonal blocks.
  - |-
    By the separation principle, the gains $K$ and $L$ can be designed separately: if $A - B K$ and $A - L C$ are [Hurwitz](/dictionary/definitions/hurwitz-matrix), then the [closed loop](/dictionary/definitions/closed-loop) is [asymptotically stable](/dictionary/definitions/asymptotically-stable).
    For example, see [an observer-based controller](/dictionary/examples/an-observer-based-controller).
  - |-
    The separation principle guarantees stability, not robustness.
    A [linear–quadratic–Gaussian](/dictionary/definitions/linear-quadratic-gaussian) [controller](/dictionary/definitions/controller) can have arbitrarily small [gain margins](/dictionary/definitions/gain-margin) (Doyle, 1978), even though the [linear–quadratic regulator](/dictionary/definitions/linear-quadratic-regulator) and the [Kalman filter](/dictionary/definitions/kalman-filter) each have good margins on their own.
  - |-
    For nonlinear systems, the separation principle fails in general: a stabilizing [state feedback](/dictionary/definitions/state-feedback) combined with an observer whose estimate converges to the state can make the state escape to infinity before the estimate converges.
---
In the linear setting, "separation principle" refers to the [eigenvalues](/dictionary/definitions/eigenvalue) (and so to stability), while in the stochastic setting, "separation theorem" often refers to optimality.
The optimality statement is also called the _certainty equivalence principle_, because the [controller](/dictionary/definitions/controller) treats the estimate as if it were the true state.
