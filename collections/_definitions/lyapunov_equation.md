---
published: false
title: Lyapunov Equation
term: Lyapunov equation
applies_to: square matrices
synonyms: [algebraic Lyapunov equation, Lyapunov matrix equation]
levels:
  undergraduate:
    text: |-
      Consider an $n \times n$ matrix $A$ and a [symmetric](/dictionary/definitions/symmetric-matrix) $n \times n$ matrix $Q$.
      The _Lyapunov equation_ for $A$ and $Q$ is the linear equation

      $$A\trans P + P A = -Q$$

      for an unknown symmetric $n \times n$ matrix $P$.
properties:
  - |-
    The Lyapunov equation has exactly one solution $P$ for every $Q$ if and only if no two [eigenvalues](/dictionary/definitions/eigenvalue) $\lambda_i$ and $\lambda_j$ of $A$ (including $i = j$) satisfy $\lambda_i + \lambda_j = 0$.
  - |-
    If $A$ is a [Hurwitz matrix](/dictionary/definitions/hurwitz-matrix), then the solution of the Lyapunov equation is

    $$P = \int_0^{\infty} e^{A\trans t} Q e^{A t} \dt.$$
  - |-
    A square matrix $A$ is [Hurwitz](/dictionary/definitions/hurwitz-matrix) if and only if for some [positive definite](/dictionary/definitions/positive-definite-matrix) $Q$, which happens if and only if for every positive definite $Q$, the Lyapunov equation has a positive definite solution $P$.
  - |-
    If $P$ and $Q$ are positive definite and satisfy the Lyapunov equation, then $V(\vect{x}) = \vect{x}\trans P \vect{x}$ is a [Lyapunov function](/dictionary/definitions/lyapunov-function) for $\dot{\vect{x}} = A \vect{x}$, because

    $$\dot{V}(\vect{x}) = \vect{x}\trans (A\trans P + P A) \vect{x} = -\vect{x}\trans Q \vect{x}.$$
  - |-
    The discrete-time Lyapunov equation, for $\vect{x}_{k + 1} = A \vect{x}_k$, is

    $$A\trans P A - P = -Q.$$

    A square matrix $A$ is [Schur-stable](/dictionary/definitions/schur-stable-matrix) if and only if, for every positive definite $Q$, the discrete-time Lyapunov equation has a positive definite solution $P$.
  - |-
    The [controllability Gramian](/dictionary/definitions/controllability-gramian) and the [observability Gramian](/dictionary/definitions/observability-gramian) of a system with a [Hurwitz](/dictionary/definitions/hurwitz-matrix) matrix $A$ are the solutions of Lyapunov equations.
---
The _Lyapunov inequality_ $A\trans P + P A \prec 0$, for an unknown [positive definite matrix](/dictionary/definitions/positive-definite-matrix) $P$, is a linear matrix inequality, and a solution exists if and only if $A$ is [Hurwitz](/dictionary/definitions/hurwitz-matrix).

The Lyapunov equation is a special case of the _Sylvester equation_ $A X + X B = C$.
Some books write the Lyapunov equation as $A P + P A\trans = -Q$, which is the same equation for $A\trans$ instead of $A$.
