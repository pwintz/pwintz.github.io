---
published: false
title: Adaptive Control
term: adaptive control
applies_to: controllers
levels:
  undergraduate:
    text: |-
      Consider a control system whose model has unknown parameters, or parameters that change slowly.
      _Adaptive control_ is control by a [controller](/dictionary/definitions/controller) that adjusts its own parameters while the system runs, based on the measured signals, so that the [closed loop](/dictionary/definitions/closed-loop) meets its goals despite the unknown parameters.
properties:
  - |-
    In _direct_ adaptive control, such as [model reference adaptive control](/dictionary/definitions/model-reference-adaptive-control), the gains of the [controller](/dictionary/definitions/controller) are adjusted directly.
    In _indirect_ adaptive control, the parameters of the plant are [estimated](/dictionary/definitions/parameter-estimation), and the controller is computed from the estimates as if the estimates were the true values (_certainty equivalence_), as in a _self-tuning regulator_.
  - |-
    An adaptive [controller](/dictionary/definitions/controller) is nonlinear and time-varying, even when the plant is linear.
  - |-
    The [tracking](/dictionary/definitions/tracking) error of an adaptive [controller](/dictionary/definitions/controller) can converge to $0$ while the parameter estimates do not converge to the true parameters.
    The estimates converge if the signals are _persistently exciting_ (rich enough in frequencies).
  - |-
    Proofs of convergence for adaptive [controllers](/dictionary/definitions/controller) often use a [Lyapunov function](/dictionary/definitions/lyapunov-function) whose derivative is only negative semidefinite, together with [Barbalat's lemma](/dictionary/definitions/barbalats-lemma).
  - |-
    Without modification, an adaptive law can let the parameter estimates drift without bound in the presence of [disturbances](/dictionary/definitions/disturbance) or unmodeled dynamics.
    Robust adaptive laws, such as projection, σ-modification, and dead zones, prevent the drift.
---
_Adaptive cruise control_ (ACC) in cars is not adaptive control in this sense: it adjusts the speed of a car to keep a safe distance from the car ahead, and "adaptive" refers to adapting to the traffic, not to adjusting the parameters of the [controller](/dictionary/definitions/controller).

[Gain scheduling](/dictionary/definitions/gain-scheduling) also changes the gains of a controller while the system runs, but according to a schedule designed in advance, so it is usually not called adaptive control.
