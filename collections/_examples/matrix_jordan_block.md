---
title: 'The matrix $[1, 1; 0, 1]$'
detail: |-
  $$A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}.$$
level: undergraduate
values:
  eigenvalue: '$1$ (twice)'
  singular_value: '$\varphi$ and $1 / \varphi$'
  lu_decomposition: '$L = I$, $U = A$'
  qr_decomposition: '$Q = I$, $R = A$'
  jordan_chevalley_decomposition: '$$D = I$$, $$N = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$$'
  plu_decomposition: '$P = I$, $L = I$, $U = A$'
  singular_value_decomposition: '$\Sigma = \operatorname{diag}(\varphi, 1 / \varphi)$'
  polar_decomposition: '$$Q = \frac{1}{\sqrt{5}} \begin{bmatrix} 2 & 1 \\ -1 & 2 \end{bmatrix}$$, $$S = \frac{1}{\sqrt{5}} \begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}$$'
  cholesky_decomposition: 'None'
  diagonalization: 'None'
  schur_decomposition: '$Q = I$, $T = A$'
  jordan_normal_form: '$P = I$, $J = A$'
  toeplitz_decomposition: '$$H = \begin{bmatrix} 1 & 1/2 \\ 1/2 & 1 \end{bmatrix}$$, $$K = \begin{bmatrix} 0 & 1/2 \\ -1/2 & 0 \end{bmatrix}$$'
  entrywise_exponential: '$$\begin{bmatrix} e & e \\ 1 & e \end{bmatrix}$$'
  matrix_exponential: '$$e^{A} = \begin{bmatrix} e & e \\ 0 & e \end{bmatrix}$$'
  determinant: '$\det A = 1$'
  trace: '$\trace{A} = 2$'
  invertible_matrix: '$$A\invs = \begin{bmatrix} 1 & -1 \\ 0 & 1 \end{bmatrix}$$'
  generalized_eigenvector: '$(0, 1)$, of rank $2$'
is: [
  defective_matrix,
  row_echelon_form,
  invertible_matrix
]
is_not: [
  singular_matrix,
  reduced_row_echelon_form
]
why:
  cholesky_decomposition: >-
    The matrix $$A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$$ has no Cholesky decomposition, because $A$ is not symmetric.
  singular_value: >-
    The singular values of $$A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$$ are the golden ratio $\varphi = (1 + \sqrt{5}) / 2$ and $1 / \varphi$, which are the square roots of the eigenvalues $(3 \pm \sqrt{5}) / 2$ of $$A\trans A = \begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}$$.
    Both eigenvalues of $A$ are $1$, so the singular values differ from the eigenvalues.
  jordan_chevalley_decomposition: >-
    The matrix $$A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$$ is a Jordan block, which is not diagonalizable, so its Jordan–Chevalley decomposition has a nonzero nilpotent part $N = A - I$.
    $I$ commutes with every matrix, so $D = I$ and $N$ commute.
  singular_value_decomposition: >-
    The singular value decomposition $A = U \Sigma V\trans$ of $$A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$$ has $\Sigma = \operatorname{diag}(\varphi, 1 / \varphi)$, where $\varphi = (1 + \sqrt{5}) / 2$ is the golden ratio, because the diagonal entries of $\Sigma$ are the singular values of $A$, which are the square roots of the eigenvalues $\varphi^2 = (3 + \sqrt{5}) / 2$ and $1 / \varphi^2 = (3 - \sqrt{5}) / 2$ of $A\trans A$.
  polar_decomposition: >-
    The polar factor $S$ of $$A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$$ is the positive semidefinite square root of $$A\trans A = \begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}$$, and $Q = A S\invs$ is a rotation.
    The eigenvalues of $S$ are the singular values $\varphi$ and $1 / \varphi$ of $A$.
  diagonalization: >-
    The matrix $$A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$$ has no diagonalization, because its only eigenvalue is $1$ and its eigenvectors are the multiples of $(1, 0)$, so it does not have two independent eigenvectors.
  jordan_normal_form: >-
    The matrix $$A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$$ is already a Jordan block, so it is its own Jordan normal form.
  toeplitz_decomposition: >-
    The Toeplitz decomposition of $$A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$$ has the symmetric part $$H = \begin{bmatrix} 1 & 1/2 \\ 1/2 & 1 \end{bmatrix}$$ and the skew-symmetric part $$K = \begin{bmatrix} 0 & 1/2 \\ -1/2 & 0 \end{bmatrix}$$.
    $H$ and $K$ do not commute, because $A$ is not normal.
  eigenvalue: >-
    The shear $$\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$$ has the eigenvalue $1$ twice, and it fixes the vector $(1, 0)$.
  lu_decomposition: >-
    $A$ is upper triangular, so its LU decomposition is $I \cdot A$, and its QR decomposition is $I \cdot A$.
  entrywise_exponential: >-
    The entrywise exponential of $$A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$$ has $e^0 = 1$ in the lower left.
  matrix_exponential: >-
    The matrix exponential of $$A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$$ is $e^{I + N} = e^{I} e^{N} = e (I + N)$, where $N = A - I$, because $I$ and $N$ commute and $N^2 = 0$.
  defective_matrix: >-
    The matrix $$A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$$ is defective, because its eigenvalue $1$ has multiplicity $2$, but its eigenvectors are the nonzero multiples of $(1, 0)$.
  singular_matrix: >-
    The matrix $$A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$$ is not singular, because its determinant is $1$.
  row_echelon_form: >-
    The matrix $$\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$$ is in row echelon form, because it has no zero rows and each leading entry is to the right of the leading entry of the row above it.
  reduced_row_echelon_form: >-
    The matrix $$A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$$ is not in reduced row echelon form, because the entry $1$ above the leading entry of row $2$ is not $0$.
    Row reduction gives the reduced row echelon form of the matrix:

    $$\operatorname{RREF}(A) = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$
  determinant: >-
    The determinant of the upper triangular matrix $A = [1, 1; 0, 1]$ is the product $(1)(1) = 1$ of its diagonal entries.
  trace: >-
    The trace of $A = [1, 1; 0, 1]$ is the sum $1 + 1 = 2$ of its diagonal entries.
  invertible_matrix: >-
    The shear $A = [1, 1; 0, 1]$ is invertible, because $\det A = 1 \neq 0$; the inverse $[1, -1; 0, 1]$ shears in the opposite direction.
  generalized_eigenvector: >-
    The vector $(0, 1)$ is a generalized eigenvector of $A = [1, 1; 0, 1]$ of rank $2$ for the eigenvalue $1$, because $(A - I)(0, 1) = (1, 0) \neq \vect{0}$ and $(A - I)^2 = 0$.
    The vector $(1, 0)$ is an eigenvector, so it is a generalized eigenvector of rank $1$.
    Together, $(1, 0)$ and $(0, 1)$ form a basis of generalized eigenvectors, although $A$ has no basis of eigenvectors.
---
