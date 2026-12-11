---
title: 'The matrix $[0, 1; 1, 0]$'
detail: |-
  $$A = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}.$$
level: undergraduate
is: [invertible_matrix]
values:
  lu_decomposition: 'None, without exchanging rows'
  qr_decomposition: '$Q = A$, $R = I$'
  singular_value_decomposition: '$U = A$, $\Sigma = I$, $V = I$'
  jordan_chevalley_decomposition: '$D = A$, $N = 0$'
  plu_decomposition: '$P = A$, $L = I$, $U = I$'
  polar_decomposition: '$Q = A$, $S = I$'
  cholesky_decomposition: 'None'
  diagonalization: '$$Q = \frac{1}{\sqrt{2}} \begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$$, $\Lambda = \operatorname{diag}(1, -1)$'
  schur_decomposition: '$T = \Lambda$, as in the diagonalization'
  jordan_normal_form: '$J = \Lambda$, as in the diagonalization'
  toeplitz_decomposition: '$H = A$, $K = 0$'
  eigenvalue: '$1$ and $-1$'
  determinant: '$\det A = -1$'
  trace: '$\trace{A} = 0$'
  invertible_matrix: '$A\invs = A$'
is_not: [
  row_echelon_form,
  reduced_row_echelon_form
]
why:
  lu_decomposition: >-
    The matrix $A = [0, 1; 1, 0]$ has no LU decomposition without exchanging rows, because, in every product $L U$, the top-left entry $0$ would force $L$ or $U$ to be singular, but $A$ is invertible.
    Exchanging the rows gives $P A = I = I \cdot I$.
  qr_decomposition: >-
    The QR decomposition of $A = [0, 1; 1, 0]$ has $Q = A$ and $R = I$, because $A$ is already orthogonal.
  plu_decomposition: >-
    The matrix $$A = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$$ has no LU decomposition, but it has the PLU decomposition $A = A \cdot I \cdot I$, because $A$ is itself the permutation matrix that exchanges the two rows.
  polar_decomposition: >-
    The matrix $$A = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$$ is orthogonal, so its polar decomposition is $A = A \cdot I$.
  cholesky_decomposition: >-
    The matrix $$A = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$$ has no Cholesky decomposition, because $A$ has the negative eigenvalue $-1$, so it is not positive definite.
    The matrix $$A = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$$ is symmetric but has no Cholesky decomposition, because its eigenvalue $-1$ is negative, so it is not positive definite.
  diagonalization: >-
    The matrix $$A = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$$ is symmetric, so it has a diagonalization with an orthogonal $Q$: it fixes $(1, 1)$ and flips $(1, -1)$.
  toeplitz_decomposition: >-
    The Toeplitz decomposition of $$A = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$$ has $H = A$ and $K = 0$, because $A$ is symmetric.
  jordan_chevalley_decomposition: >-
    $A$ is orthogonal, so its QR decomposition is $A \cdot I$, its singular value decomposition is $A \cdot I \cdot I$, and its Jordan–Chevalley decomposition has $N = 0$ because $A$ is diagonalizable.
  row_echelon_form: >-
    The matrix $$\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$$ is not in row echelon form, because the leading entry $1$ of row $2$, in column $1$, is not to the right of the leading entry $1$ of row $1$, in column $2$.
  reduced_row_echelon_form: >-
    The matrix $$A = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$$ is not in reduced row echelon form, because it is not in row echelon form.
    Row reduction gives the reduced row echelon form of the matrix:

    $$\operatorname{RREF}(A) = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$
  eigenvalue: >-
    The eigenvalues of $A = [0, 1; 1, 0]$ are $1$ and $-1$, because $A$ swaps the entries of a vector, so $A$ fixes $(1, 1)$ and negates $(1, -1)$.
  determinant: >-
    The determinant of $A = [0, 1; 1, 0]$ is $(0)(0) - (1)(1) = -1$.
  trace: >-
    The trace of $A = [0, 1; 1, 0]$ is the sum $0 + 0 = 0$ of its diagonal entries.
  invertible_matrix: >-
    The matrix $A = [0, 1; 1, 0]$ is its own inverse, because swapping the entries of a vector twice gives the vector back: $A^2 = I$.
---
