---
published: false
title: 'The matrices $A = [1, 1; 0, 1]$ and $I = [1, 0; 0, 1]$'
level: undergraduate
detail: |-
  $$A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}, \quad I = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$$
is: [equivalent_matrices]
is_not: [
  similar_matrices,
  congruent_matrices
]
why:
  similar_matrices: >-
    The matrices $A = [1, 1; 0, 1]$ and $I$ are not similar, even though both have the eigenvalues $1$ and $1$, because the identity matrix is similar only to itself.
    The matrix $A$ is a Jordan block, which has only one independent eigenvector.
  congruent_matrices: >-
    The matrices $A = [1, 1; 0, 1]$ and $I$ are not congruent, because $P\trans I P = P\trans P$ is symmetric for every matrix $P$, and $A$ is not symmetric.
  equivalent_matrices: >-
    The matrices $A = [1, 1; 0, 1]$ and $I$ are equivalent, because both are $2 \times 2$ matrices of rank $2$.
---
