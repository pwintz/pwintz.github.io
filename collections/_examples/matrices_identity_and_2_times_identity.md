---
published: false
title: 'The matrices $I = [1, 0; 0, 1]$ and $2I = [2, 0; 0, 2]$'
level: undergraduate
detail: |-
  $$I = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}, \quad 2I = \begin{bmatrix} 2 & 0 \\ 0 & 2 \end{bmatrix}$$
is: [
  congruent_matrices,
  equivalent_matrices
]
is_not: [similar_matrices]
why:
  similar_matrices: >-
    The matrices $I$ and $2I$ are not similar, because $P^{-1} I P = I$ for every invertible matrix $P$, so the identity matrix is similar only to itself.
    Also, the eigenvalues of $I$ are $1$ and $1$, but the eigenvalues of $2I$ are $2$ and $2$.
  congruent_matrices: >-
    The matrices $I$ and $2I$ are congruent, because the matrix $P = \sqrt{2} I$ satisfies $P\trans I P = 2 I$.
    The quadratic forms $x^2 + y^2$ and $2x^2 + 2y^2$ differ only by stretching the axes.
  equivalent_matrices: >-
    The matrices $I$ and $2I$ are equivalent, because both are $2 \times 2$ matrices of rank $2$.
---
