---
published: false
title: 'The matrix function $A(t) = [0, t; 0, 0]$ for $t \in \reals$'
detail: |-
  $$A(t) = \begin{bmatrix} 0 & t \\ 0 & 0 \end{bmatrix}.$$
level: undergraduate
figure:
  widget: matrix-function
  aspect: 1 / 1
  params:
    t: [-2, 2]
    y: [-2, 2]
    matrix: [["0", "t"], ["0", "0"]]
    tex: [['0', 't'], ['0', '0']]
    graph: [[0, 1]]
    at: 1
  alt: "The upper right entry t of A(t), which changes with t, and the eigenvalues of A(t), which are 0 and 0 for every t. The reader picks a time t with a slider or by dragging on the plot, and a box shows the matrix A(t) and its eigenvalues at that time."
is: [isospectral_matrix_function]
why:
  isospectral_matrix_function: |-
    The matrix function $A(t) = [0, t; 0, 0]$ is isospectral, because $A(t)$ is upper triangular with the diagonal entries $0$ and $0$, so the eigenvalues of $A(t)$ are $0$ and $0$ for every $t$.
    Even so, $A(t)$ is not similar to $A(0)$ for $t \neq 0$: the matrix $A(0)$ is the zero matrix, which is diagonal, but $A(1)$ is a nonzero nilpotent matrix, which is not diagonalizable.
---
