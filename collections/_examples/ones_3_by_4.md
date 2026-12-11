---
title: 'The $3 \times 4$ matrix of ones'
detail: '$$\begin{bmatrix} 1 & 1 & 1 & 1 \\ 1 & 1 & 1 & 1 \\ 1 & 1 & 1 & 1 \end{bmatrix}$$'
level: high-school
values:
  array_rank: '$2$'
  array_shape: '$(3, 4)$'
  array_size: '$3 \cdot 4 = 12$'
  matrix_rank: '$1$'
  nullity: '$3$'
is_not: [
  row_echelon_form,
  reduced_row_echelon_form
]
why:
  array_rank: >-
    The $3 \times 4$ matrix of ones has array rank $2$, because it takes two indices (row and column) to pick out an entry.
  array_size: >-
    The size of the $3 \times 4$ matrix of ones is $12$, because the matrix has $3$ rows of $4$ entries.
    In NumPy, `a.size` is $12$, and in MATLAB, `numel(A)` is $12$.
  array_shape: >-
    The shape of the $3 \times 4$ matrix of ones is $(3, 4)$, because the matrix has $3$ rows and $4$ columns.
    In NumPy, `a.shape` is `(3, 4)`, and in MATLAB, `size(A)` is `[3 4]`.
  matrix_rank: >-
    The rank of the $3 \times 4$ matrix of ones is $1$, because every row is $(1, 1, 1, 1)$.
    The $3 \times 4$ matrix of ones has matrix rank $1$, because all of its columns are equal, so only one is linearly independent.
  nullity: >-
    The $3 \times 4$ matrix of ones has nullity $3$, because its kernel is the set of vectors $x$ in $\reals^4$ such that $x_1 + x_2 + x_3 + x_4 = 0$, which is a $3$-dimensional subspace.
    This agrees with the rank–nullity theorem: $4 - 1 = 3$.
  row_echelon_form: >-
    The matrix $$\begin{bmatrix} 1 & 1 & 1 & 1 \\ 1 & 1 & 1 & 1 \\ 1 & 1 & 1 & 1 \end{bmatrix}$$ is not in row echelon form, because the leading entry $1$ of row $2$, in column $1$, is not to the right of the leading entry $1$ of row $1$, in column $1$.
  reduced_row_echelon_form: >-
    The matrix $$A = \begin{bmatrix} 1 & 1 & 1 & 1 \\ 1 & 1 & 1 & 1 \\ 1 & 1 & 1 & 1 \end{bmatrix}$$ is not in reduced row echelon form, because it is not in row echelon form.
    Row reduction gives the reduced row echelon form of the matrix:

    $$\operatorname{RREF}(A) = \begin{bmatrix} 1 & 1 & 1 & 1 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$
---
