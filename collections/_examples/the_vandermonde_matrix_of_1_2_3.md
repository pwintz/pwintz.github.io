---
published: false
title: 'The Vandermonde matrix of $1$, $2$, $3$'
detail: |-
  $$V = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 2 & 4 \\ 1 & 3 & 9 \end{bmatrix}.$$
level: undergraduate
figure:
  widget: determinant
  params:
    matrix: [[1, 1, 1], [1, 2, 4], [1, 3, 9]]
    mode: det
  alt: "The determinant of the Vandermonde matrix of 1, 2, and 3, worked out by expanding along the first row: 6 − 5 + 1 = 2. The entries can be changed."
values:
  determinant: '$\det V = 2$'
is: [
  vandermonde_matrix,
  invertible_matrix
]
why:
  determinant: |-
    The determinant of the Vandermonde matrix of $1$, $2$, $3$ is the product of the differences of the numbers:

    $$\det V = (2 - 1)(3 - 1)(3 - 2) = 2.$$
  vandermonde_matrix: >-
    The matrix $V$ is the Vandermonde matrix of $1$, $2$, $3$, because its rows are $(1, \alpha, \alpha^2)$ for $\alpha = 1$, $2$, and $3$.
  invertible_matrix: >-
    The Vandermonde matrix of $1$, $2$, $3$ is invertible, because the numbers $1$, $2$, $3$ are distinct, so $\det V \neq 0$.
    Its inverse turns the values of a quadratic polynomial at $1$, $2$, and $3$ into the polynomial's coefficients.
---
