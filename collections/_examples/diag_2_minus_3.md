---
title: 'The matrix $[2, 0; 0, -3]$'
detail: |-
  $$A = \begin{bmatrix} 2 & 0 \\ 0 & -3 \end{bmatrix}.$$
level: undergraduate
values:
  eigenvalue: '$2$ and $-3$'
  singular_value: '$3$ and $2$'
is: [row_echelon_form]
is_not: [reduced_row_echelon_form]
why:
  eigenvalue: >-
    The eigenvalues are $2$ and $-3$, because $$\begin{bmatrix} 2 & 0 \\ 0 & -3 \end{bmatrix} \begin{bmatrix} 1 \\ 0 \end{bmatrix} = \begin{bmatrix} 2 \\ 0 \end{bmatrix} = 2 \begin{bmatrix} 1 \\ 0 \end{bmatrix}$$ and $$\begin{bmatrix} 2 & 0 \\ 0 & -3 \end{bmatrix} \begin{bmatrix} 0 \\ 1 \end{bmatrix} = \begin{bmatrix} 0 \\ -3 \end{bmatrix} = -3 \begin{bmatrix} 0 \\ 1 \end{bmatrix}$$.
  singular_value: >-
    The singular values of $$A = \begin{bmatrix} 2 & 0 \\ 0 & -3 \end{bmatrix}$$ are $3$ and $2$, the square roots of the eigenvalues $9$ and $4$ of $$A\trans A = \begin{bmatrix} 4 & 0 \\ 0 & 9 \end{bmatrix}$$.
    $A$ is symmetric, so its singular values are the absolute values of its eigenvalues.
  row_echelon_form: >-
    The matrix $$\begin{bmatrix} 2 & 0 \\ 0 & -3 \end{bmatrix}$$ is in row echelon form, because it has no zero rows and each leading entry is to the right of the leading entry of the row above it.
  reduced_row_echelon_form: >-
    The matrix $$A = \begin{bmatrix} 2 & 0 \\ 0 & -3 \end{bmatrix}$$ is not in reduced row echelon form, because the leading entry $2$ of row $1$ is not $1$.
    Row reduction gives the reduced row echelon form of the matrix:

    $$\operatorname{RREF}(A) = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$
---
