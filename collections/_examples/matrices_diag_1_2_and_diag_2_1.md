---
published: false
title: 'The matrices $A = [1, 0; 0, 2]$ and $B = [2, 0; 0, 1]$'
level: undergraduate
detail: |-
  $$A = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}, \quad B = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}$$
is: [
  similar_matrices,
  congruent_matrices,
  equivalent_matrices
]
why:
  similar_matrices: |-
    The matrices $A = [1, 0; 0, 2]$ and $B = [2, 0; 0, 1]$ are similar, because swapping the two basis vectors swaps the diagonal entries: with

    $$P = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix},$$

    $P\invs = P$, and $P\invs A P = B$.
  congruent_matrices: >-
    The matrices $A = [1, 0; 0, 2]$ and $B = [2, 0; 0, 1]$ are congruent, because the swap matrix $P = [0, 1; 1, 0]$ satisfies $P\trans = P$, so $P\trans A P = P\invs A P = B$.
  equivalent_matrices: >-
    The matrices $A = [1, 0; 0, 2]$ and $B = [2, 0; 0, 1]$ are equivalent, because both are $2 \times 2$ matrices of rank $2$.
---
