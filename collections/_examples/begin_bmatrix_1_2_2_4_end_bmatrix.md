---
title: 'The matrix $[1, 2; 2, 4]$'
detail: |-
  $$A = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}.$$
level: undergraduate
values:
  domain: '$\reals^2$'
  codomain: '$\reals^2$'
  column_space: '$$\colspace{A} = \Span{\begin{bmatrix} 1 \\ 2 \end{bmatrix}}$$'
  determinant: '$\det A = 0$'
  trace: '$\trace{A} = 5$'
  kernel: '$$\nullspace{A} = \Span{\begin{bmatrix} 2 \\ -1 \end{bmatrix}}$$'
  matrix_rank: '$\rank{A} = 1$'
  nullity: '$\nullity{A} = 1$'
  transpose: '$A\trans = A$'
is: [
  positive_semidefinite_matrix,
  symmetric_matrix,
  singular_matrix
]
is_not: [
  full_rank,
  positive_definite_matrix,
  invertible_matrix,
  defective_matrix,
  row_echelon_form,
  reduced_row_echelon_form
]
why:
  invertible_matrix: >-
    The matrix $$A = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$$ is not invertible, because $\det A = 0$: its second row is twice its first.
  kernel: >-
    The kernel of $$A = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$$ is a line, because $$A \begin{bmatrix} 2 \\ -1 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$$.
  positive_semidefinite_matrix: >-
    The matrix $$\begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$$ is positive semidefinite, because $x\trans A x = (x_1 + 2 x_2)^2 \geq 0$.
  positive_definite_matrix: >-
    The matrix $$\begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$$ is not positive definite, because $x = (2, -1)$ gives $x\trans A x = 0$. 
    This is a consequence of $A$ having $0$ as an eigenvalue.
  domain: >-
    The matrix $$A = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$$ has $2$ columns, so $A x$ is defined for $x \in \reals^2$, and the domain of $x \mapsto A x$ is $\reals^2$.
  codomain: >-
    The matrix $$A = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$$ has $2$ rows, so $A x \in \reals^2$, and the codomain of $x \mapsto A x$ is $\reals^2$.
  column_space: >-
    The column space of $$A = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$$ is a line, because the second column $(2, 4)$ is twice the first column $(1, 2)$, so both columns lie on the line spanned by $(1, 2)$.
  matrix_rank: >-
    The matrix $$\begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$$ has rank $1$, because its second column is twice its first column.
  nullity: >-
    The matrix $$\begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$$ has nullity $1$, because its kernel is the line spanned by $(2, -1)$.
  singular_matrix: >-
    The matrix $$\begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$$ is singular, because its determinant is $(1)(4) - (2)(2) = 0$.
  defective_matrix: >-
    The matrix $$\begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$$ is not defective, because its eigenvalues $0$ and $5$ are distinct, so it has two linearly independent eigenvectors.
  row_echelon_form: >-
    The matrix $$\begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$$ is not in row echelon form, because the leading entry $2$ of row $2$, in column $1$, is not to the right of the leading entry $1$ of row $1$, in column $1$.
  reduced_row_echelon_form: >-
    The matrix $$A = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$$ is not in reduced row echelon form, because it is not in row echelon form.
    Row reduction gives the reduced row echelon form of the matrix:

    $$\operatorname{RREF}(A) = \begin{bmatrix} 1 & 2 \\ 0 & 0 \end{bmatrix}.$$
  full_rank: >-
    The matrix $[1, 2; 2, 4]$ does not have full rank, because its rank is $1$, but full rank for a $2 \times 2$ matrix is $2$: its second column is twice its first column.
  transpose: >-
    The transpose of $A = [1, 2; 2, 4]$ is $A$ itself, because $A$ is symmetric.
  determinant: >-
    The determinant of $A = [1, 2; 2, 4]$ is $(1)(4) - (2)(2) = 0$.
  trace: >-
    The trace of $A = [1, 2; 2, 4]$ is the sum $1 + 4 = 5$ of its diagonal entries.
---
