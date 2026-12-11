---
published: false
title: 'The matrix $[1, 0; 0, 2]$'
detail: |-
  $$A = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}.$$
level: undergraduate
values:
  entrywise_exponential: '$$\begin{bmatrix} e & 1 \\ 1 & e^2 \end{bmatrix}$$'
  matrix_exponential: '$$\begin{bmatrix} e & 0 \\ 0 & e^2 \end{bmatrix}$$'
  eigenvalue: '$1$ and $2$'
  determinant: '$\det A = 2$'
  trace: '$\trace{A} = 3$'
  invertible_matrix: '$$A\invs = \begin{bmatrix} 1 & 0 \\ 0 & 1/2 \end{bmatrix}$$'
is: [
  row_echelon_form,
  invertible_matrix
]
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
  eigenvalue: >-
    The eigenvalues of the diagonal matrix $A = [1, 0; 0, 2]$ are its diagonal entries $1$ and $2$, because $A$ multiplies the vector $(1, 0)$ by $1$ and the vector $(0, 1)$ by $2$.
  determinant: >-
    The determinant of the diagonal matrix $A = [1, 0; 0, 2]$ is the product $(1)(2) = 2$ of its diagonal entries.
  trace: >-
    The trace of $A = [1, 0; 0, 2]$ is the sum $1 + 2 = 3$ of its diagonal entries.
  invertible_matrix: >-
    The matrix $A = [1, 0; 0, 2]$ is invertible, because $\det A = 2 \neq 0$; the inverse of a diagonal matrix inverts each diagonal entry.
---
