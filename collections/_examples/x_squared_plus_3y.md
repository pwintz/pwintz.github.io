---
title: '$f(x, y) = x^2 + 3y$'
level: undergraduate
values:
  partial_derivative: '$\frac{\partial f}{\partial x} = 2x$ and $\frac{\partial f}{\partial y} = 3$'
  gradient: '$\nabla f(x, y) = (2x, 3)$'
  jacobian: '$Df(x, y) = \begin{bmatrix} 2x & 3 \end{bmatrix}$'
  directional_derivative: '$D_v f(x, y) = \nabla f(x, y) \cdot v = 2x$, in the direction $v = (1, 0)$'
  differential: '$\diff{f}_{(x, y)} : (v_1, v_2) \mapsto 2x v_1 + 3 v_2$'
  lie_derivative: '$L_F f(x, y) = \nabla f(x, y) \cdot F(x, y) = -2x^2$, along the vector field $F(x, y) = (-x, 0)$'
why:
  gradient: >-
    The gradient of $f(x, y) = x^2 + 3y$ is the vector $(2x, 3)$, because $\partial f/\partial x = 2x$ and $\partial f/\partial y = 3$.
  jacobian: >-
    The Jacobian of $f(x, y) = x^2 + 3y$ is the $1 \times 2$ matrix $[2x, 3]$, because its entries are the partial derivatives $\partial f/\partial x = 2x$ and $\partial f/\partial y = 3$; the Jacobian is the transpose of the gradient.
  directional_derivative: >-
    The directional derivative of $f(x, y) = x^2 + 3y$ in the direction $v = (1, 0)$ is $2x$, because $\nabla f(x, y) \cdot (1, 0) = 2x$.
  differential: >-
    The differential of $f(x, y) = x^2 + 3y$ at $(x, y)$ is the linear map $(v_1, v_2) \mapsto 2x v_1 + 3 v_2$, because the differential takes a direction and returns the rate of change of $f$ in that direction.
  lie_derivative: |-
    The Lie derivative of $f(x, y) = x^2 + 3y$ along $F(x, y) = (-x, 0)$ is $-2x^2$, because

    $$\nabla f(x, y) \cdot F(x, y) = (2x)(-x) + (3)(0) = -2x^2.$$

    The direction $F(x, y)$ varies from point to point.
---
