---
title: State-Space Realization
term: realization
applies_to: transfer functions
synonyms: [state-space realization]
levels:
  undergraduate:
    text: |-
      Consider a [transfer function](/dictionary/definitions/transfer-function) $G(s)$, which is a rational function of $s$ (or a matrix of rational functions, for a system with several inputs or outputs).
      A _realization_ of $G$ is a [state-space representation](/dictionary/definitions/state-space-representation) $\dot{\vect{x}} = A \vect{x} + B \vect{u}$, $\vect{y} = C \vect{x} + D \vect{u}$ whose transfer function is $G$:

      $$C (s I - A)\invs B + D = G(s).$$
properties:
  - |-
    A rational [transfer function](/dictionary/definitions/transfer-function) has a realization if and only if it is _proper_: the [degree](/dictionary/definitions/degree-of-polynomial) of the numerator is at most the degree of the denominator (in each entry).
    The matrix $D$ of every realization is then $D = \lim_{s \to \infty} G(s)$.
  - |-
    Realizations are not unique.
    If $T$ is an [invertible](/dictionary/definitions/invertible-matrix) matrix, then $(T A T\invs, T B, C T\invs, D)$ is a realization of the same [transfer function](/dictionary/definitions/transfer-function), and states that are not [controllable](/dictionary/definitions/controllable) or not [observable](/dictionary/definitions/observable) can be added without changing the transfer function.
  - |-
    The [controllable canonical form](/dictionary/definitions/controllable-canonical-form) and the [observable canonical form](/dictionary/definitions/observable-canonical-form) are realizations that can be written down directly from the coefficients of $G(s)$.
  - |-
    A realization with the fewest states is called a [minimal realization](/dictionary/definitions/minimal-realization).
---
<!-- TODO: Create and link the statistics meaning of "realization" -->
"Realization" also has an unrelated meaning in [probability](/dictionary/definitions/probability): a realization of a [random variable](/dictionary/definitions/random-variable) is one of its observed values.
