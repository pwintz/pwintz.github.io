---
published: false
title: Vandermonde Matrix
term: Vandermonde matrix
applies_to: matrices
levels:
  undergraduate:
    text: |-
      Consider numbers $\alpha_1, \alpha_2, \dots, \alpha_m$ and a positive [integer](/dictionary/definitions/integer) $n$.
      The _Vandermonde matrix_ of $\alpha_1, \dots, \alpha_m$ is the $m \times n$ [matrix](/dictionary/definitions/matrix) whose row $i$ lists the powers $1, \alpha_i, \alpha_i^2, \dots, \alpha_i^{n - 1}$:

      $$V = \begin{bmatrix} 1 & \alpha_1 & \alpha_1^2 & \cdots & \alpha_1^{n - 1} \\ 1 & \alpha_2 & \alpha_2^2 & \cdots & \alpha_2^{n - 1} \\ \vdots & \vdots & \vdots & \ddots & \vdots \\ 1 & \alpha_m & \alpha_m^2 & \cdots & \alpha_m^{n - 1} \end{bmatrix}.$$
properties:
  - |-
    If $m = n$, then the [determinant](/dictionary/definitions/determinant) of $V$ is

    $$\det V = \prod_{1 \leq i < j \leq n} (\alpha_j - \alpha_i).$$
  - |-
    A square Vandermonde matrix is [invertible](/dictionary/definitions/invertible-matrix) if and only if the numbers $\alpha_1, \dots, \alpha_n$ are distinct.
  - |-
    For a vector $\vect{c} = (c_0, c_1, \dots, c_{n - 1})$ of coefficients, the entries of $V \vect{c}$ are the values of the [polynomial](/dictionary/definitions/polynomial) $c_0 + c_1 x + \dots + c_{n - 1} x^{n - 1}$ at $\alpha_1, \dots, \alpha_m$.
---
### Interpolation

Solving $V \vect{c} = \vect{y}$ for $\vect{c}$ finds the [polynomial](/dictionary/definitions/polynomial) of [degree](/dictionary/definitions/degree-of-polynomial) less than $n$ whose graph passes through the points $(\alpha_1, y_1), \dots, (\alpha_m, y_m)$.
If $m = n$ and the numbers $\alpha_i$ are distinct, then there is exactly one such polynomial, because $V$ is [invertible](/dictionary/definitions/invertible-matrix).
This is polynomial [interpolation](/dictionary/definitions/interpolation).
If $m > n$, then the [least squares solution](/dictionary/definitions/least-squares-solution) of $V \vect{c} = \vect{y}$ fits a polynomial to the points by polynomial [regression](/dictionary/definitions/regression).

Solving $V \vect{c} = \vect{y}$ numerically is often inaccurate, because Vandermonde matrices with many rows are nearly singular when the numbers $\alpha_i$ are real.

### Conventions

Some authors use the [transpose](/dictionary/definitions/transpose), with the powers of $\alpha_i$ down column $i$, and some list the powers in decreasing order, from $\alpha_i^{n - 1}$ to $1$.
The [determinant](/dictionary/definitions/determinant) formula changes sign accordingly.
