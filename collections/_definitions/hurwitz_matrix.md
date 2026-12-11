---
published: false
title: Hurwitz Matrix
term: Hurwitz (matrix)
applies_to: square matrices
synonyms: [Hurwitz-stable matrix]
levels:
  undergraduate:
    text: |-
      A square matrix $A$ is called _Hurwitz_ if every [eigenvalue](/dictionary/definitions/eigenvalue) $\lambda$ of $A$ has negative real part:

      $$\operatorname{Re}(\lambda) < 0.$$
properties:
  - |-
    The [equilibrium](/dictionary/definitions/equilibrium) $\vect{0}$ of $\dot{\vect{x}} = A \vect{x}$ is [asymptotically stable](/dictionary/definitions/asymptotically-stable) if and only if $A$ is Hurwitz.
    If $A$ is Hurwitz, then the equilibrium is also [globally asymptotically stable](/dictionary/definitions/globally-asymptotically-stable) and [exponentially stable](/dictionary/definitions/exponentially-stable).
  - |-
    A square matrix $A$ is Hurwitz if and only if the [matrix exponential](/dictionary/definitions/matrix-exponential) satisfies

    $$\lim_{t \to \infty} e^{A t} = 0.$$
  - |-
    A square matrix $A$ is Hurwitz if and only if for every [positive definite matrix](/dictionary/definitions/positive-definite-matrix) $Q$, the [Lyapunov equation](/dictionary/definitions/lyapunov-equation)

    $$A\trans P + P A = -Q$$

    has a positive definite solution $P$.
  - |-
    A square matrix is Hurwitz if and only if every root of its [characteristic polynomial](/dictionary/definitions/characteristic-polynomial) has negative real part, which the [Routh–Hurwitz criterion](/dictionary/definitions/routh-hurwitz) tests without computing the roots.
  - |-
    If $A$ is Hurwitz and $T > 0$, then $e^{A T}$ is a [Schur-stable matrix](/dictionary/definitions/schur-stable-matrix), because each [eigenvalue](/dictionary/definitions/eigenvalue) $\lambda$ of $A$ gives the eigenvalue $e^{\lambda T}$ of $e^{A T}$, and

    $$\abs{e^{\lambda T}} = e^{\operatorname{Re}(\lambda) T} < 1.$$
---
A [polynomial](/dictionary/definitions/polynomial) is also called _Hurwitz_ (or _Hurwitz stable_) if every root has negative real part.
A matrix is Hurwitz if and only if its [characteristic polynomial](/dictionary/definitions/characteristic-polynomial) is Hurwitz.

In continuous-time control, "stable matrix" usually means a Hurwitz matrix, but in discrete-time control, "stable matrix" usually means a [Schur-stable matrix](/dictionary/definitions/schur-stable-matrix).
The names "Hurwitz" and "Schur-stable" avoid this ambiguity.
