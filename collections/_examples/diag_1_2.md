---
published: false
title: 'The matrix $[1, 0; 0, 2]$'
detail: |-
  $$A = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}.$$
level: undergraduate
values:
  entrywise_exponential: '$$\begin{bmatrix} e & 1 \\ 1 & e^2 \end{bmatrix}$$'
  matrix_exponential: '$$\begin{bmatrix} e & 0 \\ 0 & e^2 \end{bmatrix}$$'
is: [row_echelon_form]
is_not: [reduced_row_echelon_form]
why:
  entrywise_exponential: >-
    The entrywise exponential of $$\begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}$$ has $e^0 = 1$ off the diagonal, because each zero entry becomes $e^0$.
  matrix_exponential: >-
    The matrix exponential of the diagonal matrix $$\begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}$$ is diagonal, with $e^1$ and $e^2$ on the diagonal, because every power of a diagonal matrix is diagonal, with the powers of the diagonal entries.
  row_echelon_form: >-
    The matrix $$\begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}$$ is in row echelon form, because it has no zero rows and each leading entry is to the right of the leading entry of the row above it.
  reduced_row_echelon_form: >-
    The matrix $$A = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}$$ is not in reduced row echelon form, because the leading entry $2$ of row $2$ is not $1$.
    Row reduction gives the reduced row echelon form of the matrix:

    $$\operatorname{RREF}(A) = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$
---
