---
published: false
title: Isospectral Matrix Function
term: isospectral
applies_to: matrix-valued functions
levels:
  undergraduate:
    text: |-
      Consider a function $A$ that assigns an $n \times n$ [matrix](/dictionary/definitions/matrix) $A(t)$ to each number $t$ in an interval $I$.
      The function $A$ is called _isospectral_ if the [eigenvalues](/dictionary/definitions/eigenvalue) of $A(t)$, counted with [algebraic multiplicity](/dictionary/definitions/algebraic-multiplicity), are the same for every $t \in I$.
    figure:
      widget: matrix-function
      aspect: 1 / 1
      params:
        t: [0, 6.3]
        y: [-0.8, 2.5]
        matrix: [["1 + (sin(t))^2", "-sin(t) cos(t)"], ["-sin(t) cos(t)", "1 + (cos(t))^2"]]
        tex: [['1 + \sin^2 t', '-\sin t \cos t'], ['-\sin t \cos t', '1 + \cos^2 t']]
        at: 0.8
      alt: "The entries of the symmetric matrix A(t) = [1 + sin² t, −sin t cos t; −sin t cos t, 1 + cos² t] for t from 0 to 2π, which change with t, and the eigenvalues of A(t), which are 1 and 2 for every t, so A is isospectral. The reader picks a time t with a slider or by dragging on the plot, and a box shows the matrix A(t) and its eigenvalues at that time."
properties:
  - |-
    A function $A$ is isospectral if and only if the [characteristic polynomial](/dictionary/definitions/characteristic-polynomial) of $A(t)$ is the same for every $t \in I$.
  - |-
    If $A(t) = P(t) A_0 P(t)\invs$ for a fixed matrix $A_0$ and [invertible](/dictionary/definitions/invertible-matrix) matrices $P(t)$, then $A$ is isospectral.
  - |-
    If $A$ is [differentiable](/dictionary/definitions/differentiable) and there is a matrix function $B$ such that

    $$\dot{A}(t) = B(t) A(t) - A(t) B(t)$$

    for every $t$, then $A$ is isospectral.
  - |-
    The [trace](/dictionary/definitions/trace) and the [determinant](/dictionary/definitions/determinant) of an isospectral function $A(t)$ are constant.
---
### Lax pairs

A pair of matrix functions $A$ and $B$ that satisfy $\dot{A} = B A - A B$ is called a _Lax pair_.
Writing a system of [differential equations](/dictionary/definitions/differential-equation) as a Lax equation shows that the [eigenvalues](/dictionary/definitions/eigenvalue) of $A(t)$ are conserved quantities of the system, which is how the Toda lattice and other integrable systems are solved.

### Isospectral without being similar to a constant

An isospectral function need not be of the form $P(t) A_0 P(t)\invs$.
A function whose matrices are diagonalizable at some times and not at others can still have the same eigenvalues at every time, but matrices that are diagonalizable are not [similar](/dictionary/definitions/similar-matrices) to matrices that are not.
See [this example](/dictionary/examples/a-t-eq-0-t-0-0).
