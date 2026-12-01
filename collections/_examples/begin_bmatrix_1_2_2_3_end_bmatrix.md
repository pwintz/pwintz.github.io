---
title: 'The matrix $[1, 2; 2, 3]$'
detail: |-
  $$A = \begin{bmatrix} 1 & 2 \\ 2 & 3 \end{bmatrix}.$$
level: high-school
values:
  transpose: '$A\trans = A$'
  determinant: '$\det A = 1 \cdot 3 - 2 \cdot 2 = -1$'
  trace: '$\trace{A} = 1 + 3 = 4$'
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
    The matrix $$A$$ is its own transpose, because it is symmetric.
  invertible_matrix: >-
    The matrix $$A$$ is invertible with inverse 
    
    $$A\invs = \begin{bmatrix} -3 & 2 \\ 2 & -1 \end{bmatrix},$$ 
    
    because

    $$A A\invs = \begin{bmatrix} -3 + 4 & 2 - 2 \\ -6 + 6 & 4 - 3 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = I.$$

    Equivalently, $\det A = -1 \neq 0$.
  positive_semidefinite_matrix: >-
    The matrix $$\begin{bmatrix} 1 & 2 \\ 2 & 3 \end{bmatrix}$$ is not positive semidefinite (and so not positive definite), because $x = (2, -1)$ gives $x\trans A x = 4 - 8 + 3 = -1$.

  positive_definite_matrix: >-
    The matrix is not positive definite because it is not positive semidefinite.
    
  row_echelon_form: >-
    The matrix $$\begin{bmatrix} 1 & 2 \\ 2 & 3 \end{bmatrix}$$ is not in row echelon form, because the leading entry $2$ of row $2$, in column $1$, is not to the right of the leading entry $1$ of row $1$, in column $1$.
  reduced_row_echelon_form: >-
    The matrix $$A = \begin{bmatrix} 1 & 2 \\ 2 & 3 \end{bmatrix}$$ is not in reduced row echelon form, because it is not in row echelon form.
    Row reduction gives the reduced row echelon form of the matrix:

    $$\operatorname{RREF}(A) = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$
---
