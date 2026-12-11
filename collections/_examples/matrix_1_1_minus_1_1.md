---
title: 'The matrix $[1, 1; -1, 1]$'
detail: |-
  $$A = \begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix}.$$
level: undergraduate
is: [invertible_matrix]
is_not: [
  symmetric_matrix,
  positive_definite_matrix,
  positive_semidefinite_matrix,
  row_echelon_form,
  reduced_row_echelon_form
]
values:
  eigenvalue: '$1 + i$ and $1 - i$'
  determinant: '$\det A = 2$'
  trace: '$\trace{A} = 2$'
  invertible_matrix: '$$A\invs = \frac{1}{2} \begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}$$'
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
  symmetric_matrix: >-
    The matrix $[1, 1; -1, 1]$ is not symmetric, because its entries $a_{12} = 1$ and $a_{21} = -1$ differ.
  positive_semidefinite_matrix: >-
    The matrix $[1, 1; -1, 1]$ is not positive semidefinite under the usual convention, because $[1, 1; -1, 1]$ is not symmetric, even though $x\trans A x = x_1^2 + x_2^2 \geq 0$ for every $x$.
  eigenvalue: >-
    The eigenvalues of $A = [1, 1; -1, 1]$ are $1 + i$ and $1 - i$, because the characteristic polynomial of $A$ is $(\lambda - 1)^2 + 1$, which is zero when $\lambda - 1 = \pm i$.
  determinant: >-
    The determinant of $A = [1, 1; -1, 1]$ is $(1)(1) - (1)(-1) = 2$.
  trace: >-
    The trace of $A = [1, 1; -1, 1]$ is the sum $1 + 1 = 2$ of its diagonal entries.
  invertible_matrix: >-
    The matrix $A = [1, 1; -1, 1]$ is invertible, because $\det A = 2 \neq 0$; the $2 \times 2$ inverse formula swaps the diagonal entries, negates the other two entries, and divides by $\det A$.
---
