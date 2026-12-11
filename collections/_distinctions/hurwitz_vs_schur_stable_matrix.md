---
published: false
title: Hurwitz Matrix vs. Schur-Stable Matrix
kind: siblings
areas: [control, linear-algebra, dynamics]
summary: >
  Hurwitz matrices and Schur-stable matrices are the square matrices $A$ whose linear systems have an [asymptotically stable](/dictionary/definitions/asymptotically-stable) origin, in continuous time and in discrete time.
  A [Hurwitz matrix](/dictionary/definitions/hurwitz-matrix) has every [eigenvalue](/dictionary/definitions/eigenvalue) in the open left half-plane, which makes the origin of $\dot{\vect{x}} = A \vect{x}$ asymptotically stable.
  A [Schur-stable matrix](/dictionary/definitions/schur-stable-matrix) has every eigenvalue inside the open unit disk, which makes the origin of $\vect{x}_{k + 1} = A \vect{x}_k$ asymptotically stable.
terms:
  - hurwitz_matrix
  - schur_stable_matrix
examples:
  - example: matrix_minus_0_5_0_0_minus_0_2
    why: >-
      The matrix $[-0.5, 0; 0, -0.2]$ is both Hurwitz and Schur stable, because its eigenvalues $-0.5$ and $-0.2$ are in the left half of the unit disk, where the open left half-plane and the open unit disk overlap.
  - example: matrix_minus_3_0_0_minus_1
    why: >-
      The matrix $[-3, 0; 0, -1]$ is Hurwitz but not Schur stable, because its eigenvalue $-3$ is in the left half-plane but outside the unit disk: the continuous-time solutions decay like $e^{-3 t}$, and the discrete-time solutions flip sign and grow like $(-3)^k$.
  - example: matrix_0_5_1_0_0_5
    why: >-
      The matrix $[0.5, 1; 0, 0.5]$ is Schur stable but not Hurwitz, because its eigenvalue $0.5$ is inside the unit disk but in the right half-plane.
  - example: matrix_0_1_minus_1_0_of_the_harmonic_oscillator
    why: >-
      The matrix $[0, 1; -1, 0]$ of the harmonic oscillator is neither Hurwitz nor Schur stable, because its eigenvalues $\pm i$ are on the boundaries of both regions: on the imaginary axis and on the unit circle.
see_also:
  - lyapunov_stable_vs_asymptotically_stable
  - poles_vs_eigenvalues_vs_zeros
  - types_of_dynamic_stability
---
## Notes

### Sampling

If $A$ is [Hurwitz](/dictionary/definitions/hurwitz-matrix), then the [matrix exponential](/dictionary/definitions/matrix-exponential) $e^{A h}$ is Schur stable for every sampling time $h > 0$, because each eigenvalue $\lambda$ of $A$ gives the eigenvalue $e^{\lambda h}$ of $e^{A h}$, with $\abs{e^{\lambda h}} = e^{\operatorname{Re}(\lambda) h} < 1$.
Conversely, if $e^{A h}$ is Schur stable for some $h > 0$, then $A$ is Hurwitz.
The forward Euler approximation $I + h A$ of $e^{A h}$ is different: its [eigenvalues](/dictionary/definitions/eigenvalue) $1 + h \lambda$ are inside the unit disk only if $h$ is small enough, so a simulation of $\dot{\vect{x}} = A \vect{x}$ with a Hurwitz matrix $A$ can be unstable.

### Lyapunov equations

A matrix $A$ is Hurwitz if and only if, for every [positive definite matrix](/dictionary/definitions/positive-definite-matrix) $Q$, the continuous-time [Lyapunov equation](/dictionary/definitions/lyapunov-equation)

$$A\trans P + P A = -Q$$

has a positive definite solution $P$.
A matrix $A$ is Schur stable if and only if, for every positive definite matrix $Q$, the discrete-time Lyapunov equation

$$A\trans P A - P = -Q$$

has a positive definite solution $P$.

### Converting between the regions

The Möbius transformation $z = (1 + s)/(1 - s)$ maps the open left half-plane onto the open unit disk, so a matrix $A$ is Hurwitz if and only if $I - A$ is [invertible](/dictionary/definitions/invertible-matrix) and $(I + A)(I - A)\invs$ is Schur stable.
The same substitution turns a test for one region into a test for the other: the [Routh–Hurwitz](/dictionary/definitions/routh-hurwitz) criterion, applied to $(1 - s)^n p\bigl((1 + s)/(1 - s)\bigr)$, tests whether the roots of a [polynomial](/dictionary/definitions/polynomial) $p$ of [degree](/dictionary/definitions/degree-of-polynomial) $n$ are inside the unit disk.

### Names

Hurwitz matrices are named after Adolf Hurwitz, whose criterion tests whether the roots of a polynomial have negative real parts.
[Schur-stable](/dictionary/definitions/schur-stable-matrix) matrices are named after Issai Schur, whose test, with Arthur Cohn, checks whether the roots of a polynomial are inside the unit disk.
