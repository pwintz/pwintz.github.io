---
published: false
title: 'The matrices $A = [1, 0; 0, -1]$ and $I = [1, 0; 0, 1]$'
level: undergraduate
detail: |-
  $$A = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}, \quad I = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$$
is: [equivalent_matrices]
is_not: [
  similar_matrices,
  congruent_matrices
]
why:
  similar_matrices: >-
    The matrices $A = [1, 0; 0, -1]$ and $I$ are not similar, because the eigenvalues of $A$ are $1$ and $-1$, but the eigenvalues of $I$ are $1$ and $1$.
  congruent_matrices: >-
    The matrices $A = [1, 0; 0, -1]$ and $I$ are not congruent, because $A$ has one positive and one negative eigenvalue, but $I$ has two positive eigenvalues (Sylvester's law of inertia).
    The quadratic form $x^2 - y^2$ takes negative values, and the quadratic form $x^2 + y^2$ does not, so no change of basis turns one into the other.
  equivalent_matrices: >-
    The matrices $A = [1, 0; 0, -1]$ and $I$ are equivalent, because both are $2 \times 2$ matrices of rank $2$.
---
