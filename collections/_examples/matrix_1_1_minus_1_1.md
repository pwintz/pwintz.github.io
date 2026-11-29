---
title: 'The matrix $[1, 1; -1, 1]$'
detail: |-
  $$A = \begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix}.$$
level: undergraduate
is_not: [
  symmetric_matrix,
  positive_definite_matrix,
  positive_semidefinite_matrix,
  row_echelon_form,
  reduced_row_echelon_form
]
why:
  positive_definite_matrix: >-
    The matrix $$A = \begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix}$$ is not positive definite under the usual convention, because it is not symmetric, even though $x\trans A x = x_1^2 + x_2^2 > 0$ for every nonzero $x$.
    Authors who do not require symmetry call it positive definite.
  row_echelon_form: >-
    The matrix $$\begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix}$$ is not in row echelon form, because the leading entry $-1$ of row $2$, in column $1$, is not to the right of the leading entry $1$ of row $1$, in column $1$.
  reduced_row_echelon_form: >-
    The matrix $$A = \begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix}$$ is not in reduced row echelon form, because it is not in row echelon form.
    Row reduction gives the reduced row echelon form of the matrix:

    $$\operatorname{RREF}(A) = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$
---
