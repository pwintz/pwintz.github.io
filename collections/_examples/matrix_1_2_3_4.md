---
title: 'The matrix $[1, 2; 3, 4]$'
detail: |-
  $$A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}.$$
level: high-school
is_not: [
  symmetric_matrix,
  row_echelon_form,
  reduced_row_echelon_form
]
values:
  leading_entry: |-
    $1$ (row $1$)

    $3$ (row $2$)
  pivot: |-
    $1$, in position $(1, 1)$

    $-2$, in position $(2, 2)$
  matrix_rank: '$\rank{A} = 2$'
  nullity: '$\nullity{A} = 0$'
why:
  symmetric_matrix: >-
    The matrix $[1, 2; 3, 4]$ is not symmetric, because its entries $a_{12} = 2$ and $a_{21} = 3$ differ.
  leading_entry: >-
    The leading entries of $$\begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$$ are $1$ and $3$, the first nonzero entries of its rows, and both are in column $1$.
  pivot: >-
    Subtracting $3$ times row $1$ from row $2$ of $$\begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$$ gives the echelon form $$\begin{bmatrix} 1 & 2 \\ 0 & -2 \end{bmatrix}$$, whose leading entries $1$ and $-2$ are the pivots.
    The pivot $-2$ is not an entry of the original matrix.
  matrix_rank: >-
    The matrix $$\begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$$ has rank $2$, because its echelon form has two nonzero rows.
  nullity: >-
    The matrix $$\begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$$ has nullity $0$, because its determinant is $-2 \neq 0$, so $A x = 0$ only for $x = 0$.
  row_echelon_form: >-
    The matrix $$\begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$$ is not in row echelon form, because the leading entry $3$ of row $2$, in column $1$, is not to the right of the leading entry $1$ of row $1$, in column $1$.
  reduced_row_echelon_form: >-
    The matrix $$A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$$ is not in reduced row echelon form, because it is not in row echelon form.
    Row reduction gives the reduced row echelon form of the matrix:

    $$\operatorname{RREF}(A) = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$
---
