---
title: 'The matrix $[3, 1; -1, 1]$'
detail: |-
  $$A = \begin{bmatrix} 3 & 1 \\ -1 & 1 \end{bmatrix}.$$
level: undergraduate
is: [invertible_matrix]
values:
  jordan_normal_form: '$$P = \begin{bmatrix} 1 & 1 \\ -1 & 0 \end{bmatrix}$$, $$J = \begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix}$$'
  eigenvalue: '$2$ (twice)'
  determinant: '$\det A = 4$'
  trace: '$\trace{A} = 4$'
  invertible_matrix: '$$A\invs = \frac{1}{4} \begin{bmatrix} 1 & -1 \\ 1 & 3 \end{bmatrix}$$'
is_not: [
  row_echelon_form,
  reduced_row_echelon_form
]
why:
  jordan_normal_form: >-
    The matrix $$A = \begin{bmatrix} 3 & 1 \\ -1 & 1 \end{bmatrix}$$ has the eigenvalue $2$ twice, but its eigenvectors are only the multiples of $(1, -1)$, so it is not diagonalizable, and $J$ is a single $2 \times 2$ Jordan block.
    The columns of $P$ are the eigenvector $\vect{v}_1 = (1, -1)$ and a vector $\vect{v}_2 = (1, 0)$ with $(A - 2I) \vect{v}_2 = \vect{v}_1$.
    To check, $$A P = P J = \begin{bmatrix} 2 & 3 \\ -2 & -1 \end{bmatrix}$$.
  eigenvalue: >-
    The eigenvalue of $$A = \begin{bmatrix} 3 & 1 \\ -1 & 1 \end{bmatrix}$$ is $2$, because $$A \begin{bmatrix} 1 \\ -1 \end{bmatrix} = \begin{bmatrix} 2 \\ -2 \end{bmatrix} = 2 \begin{bmatrix} 1 \\ -1 \end{bmatrix}$$.
  row_echelon_form: >-
    The matrix $$\begin{bmatrix} 3 & 1 \\ -1 & 1 \end{bmatrix}$$ is not in row echelon form, because the leading entry $-1$ of row $2$, in column $1$, is not to the right of the leading entry $3$ of row $1$, in column $1$.
  reduced_row_echelon_form: >-
    The matrix $$A = \begin{bmatrix} 3 & 1 \\ -1 & 1 \end{bmatrix}$$ is not in reduced row echelon form, because it is not in row echelon form.
    Row reduction gives the reduced row echelon form of the matrix:

    $$\operatorname{RREF}(A) = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$
  determinant: >-
    The determinant of $A = [3, 1; -1, 1]$ is $(3)(1) - (1)(-1) = 4$.
  trace: >-
    The trace of $A = [3, 1; -1, 1]$ is the sum $3 + 1 = 4$ of its diagonal entries.
  invertible_matrix: >-
    The matrix $A = [3, 1; -1, 1]$ is invertible, because $\det A = 4 \neq 0$; the $2 \times 2$ inverse formula swaps the diagonal entries, negates the other two entries, and divides by $\det A$.
---
