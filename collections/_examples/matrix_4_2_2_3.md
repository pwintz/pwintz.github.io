---
title: 'The matrix $[4, 2; 2, 3]$'
detail: |-
  $$A = \begin{bmatrix} 4 & 2 \\ 2 & 3 \end{bmatrix}.$$
level: undergraduate
is: [
  symmetric_matrix,
  positive_definite_matrix,
  positive_semidefinite_matrix,
  invertible_matrix
]
values:
  lu_decomposition: '$$L = \begin{bmatrix} 1 & 0 \\ 1/2 & 1 \end{bmatrix}$$, $$U = \begin{bmatrix} 4 & 2 \\ 0 & 2 \end{bmatrix}$$'
  plu_decomposition: '$P = I$, with $L$ and $U$ as in the LU decomposition'
  cholesky_decomposition: '$$L = \begin{bmatrix} 2 & 0 \\ 1 & \sqrt{2} \end{bmatrix}$$'
  diagonalization: '$\Lambda = \operatorname{diag}\bigl(\frac{7 + \sqrt{17}}{2}, \frac{7 - \sqrt{17}}{2}\bigr)$, with $Q$ orthogonal'
  singular_value_decomposition: '$\Sigma = \Lambda$, $U = V = Q$, as in the diagonalization'
  polar_decomposition: '$Q = I$, $S = A$'
  schur_decomposition: '$T = \Lambda$, as in the diagonalization'
  jordan_normal_form: '$J = \Lambda$, as in the diagonalization'
  jordan_chevalley_decomposition: '$D = A$, $N = 0$'
  toeplitz_decomposition: '$H = A$, $K = 0$'
  qr_decomposition: '$$Q = \frac{1}{\sqrt{5}} \begin{bmatrix} 2 & -1 \\ 1 & 2 \end{bmatrix}$$, $$R = \frac{1}{\sqrt{5}} \begin{bmatrix} 10 & 7 \\ 0 & 4 \end{bmatrix}$$'
  eigenvalue: '$(7 + \sqrt{17})/2$ and $(7 - \sqrt{17})/2$'
  determinant: '$\det A = 8$'
  trace: '$\trace{A} = 7$'
  invertible_matrix: '$$A\invs = \frac{1}{8} \begin{bmatrix} 3 & -2 \\ -2 & 4 \end{bmatrix}$$'
is_not: [
  row_echelon_form,
  reduced_row_echelon_form
]
why:
  positive_definite_matrix: >-
    The matrix $$A = \begin{bmatrix} 4 & 2 \\ 2 & 3 \end{bmatrix}$$ is positive definite, because it is symmetric and $$x\trans A x = 4 x_1^2 + 4 x_1 x_2 + 3 x_2^2 = (2 x_1 + x_2)^2 + 2 x_2^2,$$ which is positive unless $x_2 = 0$ and $2 x_1 + x_2 = 0$, that is, unless $x = 0$.
  cholesky_decomposition: >-
    The matrix $$A = \begin{bmatrix} 4 & 2 \\ 2 & 3 \end{bmatrix}$$ is symmetric with positive eigenvalues $(7 \pm \sqrt{17})/2$, so it has a Cholesky decomposition.
    Its factor $L$ is the LU factor $U$ with each row divided by the square root of its diagonal entry, transposed.
  singular_value_decomposition: >-
    The matrix $$A = \begin{bmatrix} 4 & 2 \\ 2 & 3 \end{bmatrix}$$ is symmetric positive definite, so its diagonalization $A = Q \Lambda Q\trans$ is also a singular value decomposition.
  polar_decomposition: >-
    The matrix $$A = \begin{bmatrix} 4 & 2 \\ 2 & 3 \end{bmatrix}$$ is already symmetric positive definite, so its polar decomposition is $A = I \cdot A$.
  row_echelon_form: >-
    The matrix $$\begin{bmatrix} 4 & 2 \\ 2 & 3 \end{bmatrix}$$ is not in row echelon form, because the leading entry $2$ of row $2$, in column $1$, is not to the right of the leading entry $4$ of row $1$, in column $1$.
  reduced_row_echelon_form: >-
    The matrix $$A = \begin{bmatrix} 4 & 2 \\ 2 & 3 \end{bmatrix}$$ is not in reduced row echelon form, because it is not in row echelon form.
    Row reduction gives the reduced row echelon form of the matrix:

    $$\operatorname{RREF}(A) = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$
  qr_decomposition: >-
    The QR decomposition of $A = [4, 2; 2, 3]$ comes from the Gram–Schmidt process on the columns of $A$: the first column $(4, 2)$ has length $2 \sqrt{5}$, so the first column of $Q$ is $(2, 1)/\sqrt{5}$, and removing from $(2, 3)$ its component $7/\sqrt{5}$ along that column leaves $(-4/5, 8/5)$, of length $4/\sqrt{5}$.
  eigenvalue: >-
    The eigenvalues of $A = [4, 2; 2, 3]$ are $(7 \pm \sqrt{17})/2$, because the characteristic polynomial of $A$ is $\lambda^2 - 7 \lambda + 8$.
  determinant: >-
    The determinant of $A = [4, 2; 2, 3]$ is $(4)(3) - (2)(2) = 8$.
  trace: >-
    The trace of $A = [4, 2; 2, 3]$ is the sum $4 + 3 = 7$ of its diagonal entries.
  invertible_matrix: >-
    The matrix $A = [4, 2; 2, 3]$ is invertible, because $\det A = 8 \neq 0$; the $2 \times 2$ inverse formula swaps the diagonal entries, negates the other two entries, and divides by $\det A$.
---
