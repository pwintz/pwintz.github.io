---
published: false
title: Schur-Stable Matrix
term: Schur-stable (matrix)
applies_to: square matrices
synonyms: [Schur–Cohn stable matrix, discrete-time stable matrix]
levels:
  undergraduate:
    text: |-
      A square matrix $A$ is called _Schur-stable_ if every [eigenvalue](/dictionary/definitions/eigenvalue) $\lambda$ of $A$ has absolute value less than $1$:

      $$\abs{\lambda} < 1.$$
properties:
  - |-
    A square matrix $A$ is Schur-stable if and only if its spectral [radius](/dictionary/definitions/radius) (the largest absolute value of its [eigenvalues](/dictionary/definitions/eigenvalue)) is less than $1$.
  - |-
    The [equilibrium](/dictionary/definitions/equilibrium) $\vect{0}$ of $\vect{x}_{k + 1} = A \vect{x}_k$ is [asymptotically stable](/dictionary/definitions/asymptotically-stable) if and only if $A$ is Schur-stable.
  - |-
    A square matrix $A$ is Schur-stable if and only if its [powers](/dictionary/definitions/matrix-power) satisfy

    $$\lim_{k \to \infty} A^k = 0.$$
  - |-
    A square matrix $A$ is Schur-stable if and only if for every [positive definite matrix](/dictionary/definitions/positive-definite-matrix) $Q$, the discrete-time [Lyapunov equation](/dictionary/definitions/lyapunov-equation)

    $$A\trans P A - P = -Q$$

    has a positive definite solution $P$.
  - |-
    The [Jury stability criterion](/dictionary/definitions/jury-criterion) tests whether every root of the [characteristic polynomial](/dictionary/definitions/characteristic-polynomial) of $A$ has absolute value less than $1$, without computing the roots.
  - |-
    If $A$ is a [Hurwitz matrix](/dictionary/definitions/hurwitz-matrix) and $T > 0$, then $e^{A T}$ is Schur-stable.
    This is why [discretizing](/dictionary/definitions/discretization-control) an [asymptotically stable](/dictionary/definitions/asymptotically-stable) continuous-time system with a [zero-order hold](/dictionary/definitions/zero-order-hold) gives an asymptotically stable discrete-time system.
---
"Schur" is named after Issai Schur, and "Schur–Cohn" adds Arthur Cohn, who gave a test for the roots of a [polynomial](/dictionary/definitions/polynomial) to lie inside the unit [circle](/dictionary/definitions/circle).
Other objects named after Schur, such as the [Schur decomposition](/dictionary/definitions/schur-decomposition) and the Schur [complement](/dictionary/definitions/complement-of-set), are unrelated to Schur stability.

In discrete-time control, "stable matrix" usually means a Schur-stable matrix, but in continuous-time control it means a [Hurwitz matrix](/dictionary/definitions/hurwitz-matrix).
