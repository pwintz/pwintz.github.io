---
title: 'The matrix $[0, 1; 0, 0]$'
detail: |-
  $$A = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}.$$
level: undergraduate
values:
  entrywise_exponential: '$$\begin{bmatrix} 1 & e \\ 1 & 1 \end{bmatrix}$$'
  matrix_exponential: '$$\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$$'
  matrix_power: |-
    $A^0 = I$

    $A^1 = A$

    $A^k = 0$ for every $k \geq 2$
  eigenvalue: '$0$ (twice)'
  determinant: '$\det A = 0$'
  trace: '$\trace{A} = 0$'
is: [
  singular_matrix,
  defective_matrix,
  row_echelon_form,
  reduced_row_echelon_form
]
why:
  entrywise_exponential: >-
    The entrywise exponential of $$\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$$ has $e^1 = e$ in the upper right and $e^0 = 1$ elsewhere.
  matrix_exponential: >-
    The matrix exponential of $$A = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$$ is $I + A$, because $A^2 = 0$, so every later term of the series is zero.
  matrix_power: >-
    Every power $A^k$ such that $k \geq 2$ of the matrix $$A = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$$ is the zero matrix, because

    $$A^2 = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix} \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix},$$

    so $A^k = A^{k - 2} A^2 = 0$ for every $k \geq 2$.
  singular_matrix: >-
    The matrix $$\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$$ is singular, because it sends the nonzero vector $(1, 0)$ to $\vect{0}$.
  defective_matrix: >-
    The matrix $$\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$$ is defective, because its eigenvalue $0$ has multiplicity $2$, but its eigenvectors are the nonzero multiples of $(1, 0)$, which span only a line.
  row_echelon_form: >-
    The matrix $$\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$$ is in row echelon form, because its zero row is at the bottom.
  reduced_row_echelon_form: >-
    The matrix $$\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$$ is in reduced row echelon form, because it is in row echelon form, every leading entry is $1$, and every entry above a leading entry is $0$.
  eigenvalue: >-
    The only eigenvalue of $A = [0, 1; 0, 0]$ is $0$, with algebraic multiplicity $2$, because the characteristic polynomial of $A$ is $\lambda^2$.
  determinant: >-
    The determinant of the upper triangular matrix $A = [0, 1; 0, 0]$ is the product $(0)(0) = 0$ of its diagonal entries.
  trace: >-
    The trace of $A = [0, 1; 0, 0]$ is the sum $0 + 0 = 0$ of its diagonal entries.
---
