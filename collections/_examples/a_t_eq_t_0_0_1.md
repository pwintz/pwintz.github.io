---
published: false
title: 'The matrix function $A(t) = [t, 0; 0, 1]$ for $t \in \reals$'
detail: |-
  $$A(t) = \begin{bmatrix} t & 0 \\ 0 & 1 \end{bmatrix}.$$
level: undergraduate
figure:
  widget: function-plot
  aspect: 4 / 3
  params:
    x: [-2, 3]
    y: [-2, 3]
    var: t
    y_var: '\lambda'
    curves:
      - { f: "t", color: 0, key: '\lambda_1(t) = t' }
      - { f: "1", color: 1, key: '\lambda_2(t) = 1' }
  alt: "The eigenvalues t and 1 of A(t) against t. The eigenvalue t changes with t, so A is not isospectral."
is_not: [isospectral_matrix_function]
why:
  isospectral_matrix_function: >-
    The matrix function $A(t) = [t, 0; 0, 1]$ is not isospectral, because the eigenvalues of the diagonal matrix $A(t)$ are $t$ and $1$, and $t$ changes with $t$.
    The eigenvalue $1$ is the same at every time, but isospectral requires all of the eigenvalues to stay the same.
---
