---
published: false
title: '$F(x, y, z) = (-y, x, 0)$'
level: undergraduate
description: >-
  A vector field that rotates about the $z$-axis.
values:
  jacobian_determinant: '$\det DF(x, y, z) = 0$'
  jacobian: 'The matrix $$DF(x, y, z) = \begin{bmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$$'
  divergence: '$\nabla \cdot F = 0$'
  curl: '$\nabla \times F = (0, 0, 2)$'
  laplacian: '$\nabla^2 F = 0$'
why:
  divergence: |-
    The divergence of $F(x, y, z) = (-y, x, 0)$ is $0$, because the divergence is the trace of the Jacobian:

    $$\nabla \cdot F = \frac{\partial (-y)}{\partial x} + \frac{\partial x}{\partial y} + \frac{\partial 0}{\partial z} = 0 + 0 + 0 = 0.$$

    A rotation does not spread out.
  curl: >-
    The curl of $F(x, y, z) = (-y, x, 0)$ is $(0, 0, 2)$, because the only nonzero component is $\partial x/\partial x - \partial (-y)/\partial y = 2$, in the $z$-direction: the axis of rotation is the $z$-axis.
  jacobian: >-
    The Jacobian matrix of $F$ is not zero.
    Its determinant is $0$ because $F$ has no $z$-component, so the last row of the matrix is zero, and $F$ flattens space onto a plane.
  laplacian: >-
    The vector Laplacian of $F(x, y, z) = (-y, x, 0)$ is $0$, because each component of $F$ is linear, so every second partial derivative of each component is $0$.
---
