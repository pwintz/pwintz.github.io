---
title: 'The matrix $[1, 2; 2, 3]$'
detail: |-
  $$A = \begin{bmatrix} 1 & 2 \\ 2 & 3 \end{bmatrix}.$$
level: high-school
values:
  transpose: '$A\trans = A$'
  determinant: '$\det A = -1$'
  trace: '$\trace{A} = 4$'
  invertible_matrix: '$$A\invs = \begin{bmatrix} -3 & 2 \\ 2 & -1 \end{bmatrix}$$'
is_not: [
  positive_definite_matrix,
  positive_semidefinite_matrix,
  orthogonal_matrix,
  skew_symmetric_matrix,
  row_echelon_form,
  reduced_row_echelon_form
]
is: [
  symmetric_matrix,
  invertible_matrix
]
why:
  transpose: >-
    The matrix $A = [1, 2; 2, 3]$ is its own transpose, because $A$ is symmetric.
  invertible_matrix: >-
    The matrix $A = [1, 2; 2, 3]$ is invertible with the inverse
    
    $$A\invs = \begin{bmatrix} -3 & 2 \\ 2 & -1 \end{bmatrix},$$
    
    because

    $$A A\invs = \begin{bmatrix} -3 + 4 & 2 - 2 \\ -6 + 6 & 4 - 3 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = I.$$

    Equivalently, $\det A = -1 \neq 0$.
  positive_semidefinite_matrix: >-
    The matrix $A = [1, 2; 2, 3]$ is not positive semidefinite, because $x = (2, -1)$ gives $x\trans A x = 4 - 8 + 3 = -1$.
  positive_definite_matrix: >-
    The matrix $[1, 2; 2, 3]$ is not positive definite, because $[1, 2; 2, 3]$ is not positive semidefinite: $x = (2, -1)$ gives $x\trans A x = -1$.
  row_echelon_form: >-
    The matrix $$\begin{bmatrix} 1 & 2 \\ 2 & 3 \end{bmatrix}$$ is not in row echelon form, because the leading entry $2$ of row $2$, in column $1$, is not to the right of the leading entry $1$ of row $1$, in column $1$.
  reduced_row_echelon_form: >-
    The matrix $$A = \begin{bmatrix} 1 & 2 \\ 2 & 3 \end{bmatrix}$$ is not in reduced row echelon form, because it is not in row echelon form.
    Row reduction gives the reduced row echelon form of the matrix:

    $$\operatorname{RREF}(A) = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$
  determinant: >-
    The determinant of $A = [1, 2; 2, 3]$ is $\det A = (1)(3) - (2)(2) = -1$.
  trace: >-
    The trace of $A = [1, 2; 2, 3]$ is the sum $1 + 3 = 4$ of its diagonal entries.
  orthogonal_matrix: >-
    The matrix $[1, 2; 2, 3]$ is not orthogonal, because its first column $(1, 2)$ has length $\sqrt{5}$, not $1$.
  skew_symmetric_matrix: >-
    The matrix $[1, 2; 2, 3]$ is not skew-symmetric, because its diagonal entries $1$ and $3$ are not zero.
  symmetric_matrix: >-
    The matrix $[1, 2; 2, 3]$ is symmetric, because its entries $a_{12} = 2$ and $a_{21} = 2$ are equal.
---
