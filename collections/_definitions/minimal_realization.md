---
published: false
title: Minimal Realization
term: minimal realization
applies_to: transfer functions
levels:
  undergraduate:
    text: |-
      Consider a proper rational [transfer function](/dictionary/definitions/transfer-function) $G(s)$.
      A _minimal realization_ of $G$ is a [realization](/dictionary/definitions/state-space-realization) $(A, B, C, D)$ of $G$ such that no realization of $G$ has fewer states.
properties:
  - |-
    A [realization](/dictionary/definitions/state-space-realization) $(A, B, C, D)$ is minimal if and only if $(A, B)$ is [controllable](/dictionary/definitions/controllable) and $(A, C)$ is [observable](/dictionary/definitions/observable).
  - |-
    If $(A_1, B_1, C_1, D)$ and $(A_2, B_2, C_2, D)$ are minimal realizations of the same [transfer function](/dictionary/definitions/transfer-function), then there is exactly one [invertible](/dictionary/definitions/invertible-matrix) matrix $T$ such that

    $$A_2 = T A_1 T\invs, \quad B_2 = T B_1, \quad C_2 = C_1 T\invs.$$
  - |-
    For a minimal realization, the [poles](/dictionary/definitions/pole) of $G(s)$ are exactly the [eigenvalues](/dictionary/definitions/eigenvalue) of $A$.
  - |-
    The number of states of a minimal realization of a [transfer function](/dictionary/definitions/transfer-function) with one input and one output is the [degree](/dictionary/definitions/degree-of-polynomial) of the denominator after common factors of the numerator and the denominator are canceled.
    For example, see [the transfer function $G(s) = (s + 1)/(s^2 + 3 s + 2)$](/dictionary/examples/g-s-eq-s-plus-1-over-s-sq-plus-3s-plus-2), whose minimal realizations have one state.
  - |-
    The [controllable](/dictionary/definitions/controllable) and [observable](/dictionary/definitions/observable) part of the [Kalman decomposition](/dictionary/definitions/kalman-decomposition) of a [realization](/dictionary/definitions/state-space-realization) is a minimal realization.
---
Some books define a minimal realization as a [realization](/dictionary/definitions/state-space-realization) that is [controllable](/dictionary/definitions/controllable) and [observable](/dictionary/definitions/observable).
By the first property, the two definitions agree.
