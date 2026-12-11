---
title: 'The matrix $[0, -1; 1, 0]$'
detail: |-
  $$A = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}.$$
level: high-school
values:
  eigenvalue: '$i$ and $-i$'
  singular_value: '$1$ and $1$'
  transpose: '$$A\trans = \begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}$$'
  determinant: '$\det A = 1$'
  trace: '$\trace{A} = 0$'
  invertible_matrix: '$$A\invs = \begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}$$'
  entrywise_exponential: '$$\begin{bmatrix} 1 & 1/e \\ e & 1 \end{bmatrix}$$'
  matrix_exponential: '$$\begin{bmatrix} \cos 1 & -\sin 1 \\ \sin 1 & \cos 1 \end{bmatrix}$$'
is: [
  array,
  matrix,
  invertible_matrix,
  orthogonal_matrix,
  skew_symmetric_matrix,
  rotation_matrix
]
is_not: [
  linear_map,
  symmetric_matrix,
  row_echelon_form,
  reduced_row_echelon_form
]
why:
  orthogonal_matrix: >-
    The rotation $$A = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$$ is orthogonal, because its inverse, the rotation by $-90°$, is its transpose.
  skew_symmetric_matrix: >-
    The rotation $$A = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$$ is skew-symmetric, because $A\trans = -A$.
  eigenvalue: >-
    The eigenvalues of $$A = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$$ are $i$ and $-i$, because $$A \begin{bmatrix} 1 \\ -i \end{bmatrix} = \begin{bmatrix} i \\ 1 \end{bmatrix} = i \begin{bmatrix} 1 \\ -i \end{bmatrix}$$ and $$A \begin{bmatrix} 1 \\ i \end{bmatrix} = \begin{bmatrix} -i \\ 1 \end{bmatrix} = -i \begin{bmatrix} 1 \\ i \end{bmatrix}$$.
    $A$ rotates every nonzero real vector by $90°$, so it has no real eigenvalues.
  singular_value: >-
    The singular values of $A = [0, -1; 1, 0]$ are $1$ and $1$, because $A\trans A = I$, whose eigenvalues are $1$ and $1$.
    A rotation does not change the length of a vector.
  transpose: >-
    For the rotation by $90°$, the transpose and the inverse are the same matrix, because the rotation is orthogonal.
  entrywise_exponential: >-
    The entrywise exponential of the rotation generator $$\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$$ replaces each entry $a$ by $e^a$: $$\begin{bmatrix} e^0 & e^{-1} \\ e^1 & e^0 \end{bmatrix} = \begin{bmatrix} 1 & 1/e \\ e & 1 \end{bmatrix}$$, so the zeros on the diagonal become ones.
  matrix_exponential: |-
    The matrix exponential of $$J = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$$ is the rotation by $1$ radian, because $J^2 = -I$, so the series splits into the series for $\cos 1$ and $\sin 1$:
    
    $$e^{J} = \left(1 - \frac{1}{2!} + \frac{1}{4!} - \cdots\right) I + \left(1 - \frac{1}{3!} + \frac{1}{5!} - \cdots\right) J = (\cos 1) I + (\sin 1) J.$$
  row_echelon_form: >-
    The matrix $$\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$$ is not in row echelon form, because the leading entry $1$ of row $2$, in column $1$, is not to the right of the leading entry $-1$ of row $1$, in column $2$.
  reduced_row_echelon_form: >-
    The matrix $$A = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$$ is not in reduced row echelon form, because it is not in row echelon form.
    Row reduction gives the reduced row echelon form of the matrix:

    $$\operatorname{RREF}(A) = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$
  rotation_matrix: >-
    The matrix $[0, -1; 1, 0]$ is a rotation matrix, because $[0, -1; 1, 0]$ is orthogonal and its determinant is $1$: multiplying by $[0, -1; 1, 0]$ rotates the plane by $90°$.
  linear_map: >-
    The matrix $[0, -1; 1, 0]$ is not a linear map, because the matrix is an array of numbers; the matrix represents the rotation by $90°$ in the standard basis, which is a linear map.
  symmetric_matrix: >-
    The matrix $[0, -1; 1, 0]$ is not symmetric, because its entries $a_{12} = -1$ and $a_{21} = 1$ differ.
  determinant: >-
    The determinant of $A = [0, -1; 1, 0]$ is $(0)(0) - (-1)(1) = 1$.
  trace: >-
    The trace of $A = [0, -1; 1, 0]$ is the sum $0 + 0 = 0$ of its diagonal entries.
---
