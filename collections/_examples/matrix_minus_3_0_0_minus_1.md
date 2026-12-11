---
published: false
title: 'The matrix $[-3, 0; 0, -1]$'
detail: |-
  $$A = \begin{bmatrix} -3 & 0 \\ 0 & -1 \end{bmatrix}.$$
level: undergraduate
values:
  eigenvalue: '$-3$ and $-1$'
is: [hurwitz_matrix]
is_not: [schur_stable_matrix]
why:
  hurwitz_matrix: >-
    The matrix $[-3, 0; 0, -1]$ is Hurwitz, because its eigenvalues $-3$ and $-1$ have negative real parts, so every solution of $\dot{\vect{x}} = A \vect{x}$ converges to $\vect{0}$.
  schur_stable_matrix: >-
    The matrix $[-3, 0; 0, -1]$ is not Schur stable, because its eigenvalue $-3$ has magnitude $3 > 1$: the solutions of $\vect{x}_{k + 1} = A \vect{x}_k$ from $(1, 0)$ are $\bigl((-3)^k, 0\bigr)$, which grow without bound.
---
