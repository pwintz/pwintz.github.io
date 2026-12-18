---
published: false
title: 'The matrix $[0, 1; -1, 0]$ of the harmonic oscillator $\dot{x} = y$, $\dot{y} = -x$'
detail: |-
  $$A = \begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}.$$
level: undergraduate
values:
  eigenvalue: '$i$ and $-i$'
  characteristic_equation: '$\lambda^2 + 1 = 0$'
  fundamental_matrix: '$\Phi(t) = [\cos t, \sin t; -\sin t, \cos t]$'
is_not: [
  hurwitz_matrix,
  schur_stable_matrix
]
why:
  hurwitz_matrix: >-
    The matrix $[0, 1; -1, 0]$ is not Hurwitz, because its eigenvalues $\pm i$ have real part $0$, not negative: the solutions of $\dot{\vect{x}} = A \vect{x}$ go around circles forever instead of converging to $\vect{0}$.
  schur_stable_matrix: >-
    The matrix $[0, 1; -1, 0]$ is not Schur stable, because its eigenvalues $\pm i$ have magnitude $1$, not less than $1$: the map $\vect{x} \mapsto A \vect{x}$ is a clockwise rotation by $90^{\circ}$, so the solutions of $\vect{x}_{k + 1} = A \vect{x}_k$ keep their length.
  characteristic_equation: >-
    The characteristic equation of $A = [0, 1; -1, 0]$ is $\det(\lambda I - A) = \lambda^2 + 1 = 0$, whose solutions are the eigenvalues $\pm i$.
  fundamental_matrix: >-
    The matrix $\Phi(t) = [\cos t, \sin t; -\sin t, \cos t]$ is a fundamental matrix of $\dot{\vect{x}} = A \vect{x}$ for $A = [0, 1; -1, 0]$, because each of its columns solves the system and $\det \Phi(t) = 1 \neq 0$.
    It is the matrix exponential $e^{A t}$, because $\Phi(0) = I$.
---
