---
published: false
title: '$x^4 - x^2 y^2 + y^4$'
level: undergraduate
is: [
  homogeneous_polynomial,
  sum_of_squares_polynomial
]
why:
  homogeneous_polynomial: >-
    $x^4 - x^2 y^2 + y^4$ is a homogeneous polynomial, because the degree of every term is $4$.
  sum_of_squares_polynomial: |-
    $x^4 - x^2 y^2 + y^4$ is a sum of squares, even though the coefficient of $x^2 y^2$ is negative, because

    $$x^4 - x^2 y^2 + y^4 = (x^2 - y^2)^2 + (x y)^2.$$
---
### Finding the squares

Every term of $x^4 - x^2 y^2 + y^4$ has degree $4$, so the squares can be found from the products of $x$ and $y$ of degree $2$.
Let $\vect{z} = (x^2, x y, y^2)$.
For every [symmetric matrix](/dictionary/definitions/symmetric-matrix) $Q = [q_{ij}]$ in $\reals^{3 \times 3}$,

$$\vect{z}\trans Q \vect{z} = q_{11} x^4 + 2 q_{12} x^3 y + (q_{22} + 2 q_{13}) x^2 y^2 + 2 q_{23} x y^3 + q_{33} y^4.$$

This polynomial is $x^4 - x^2 y^2 + y^4$ if and only if $q_{11} = q_{33} = 1$, $q_{12} = q_{23} = 0$, and $q_{22} + 2 q_{13} = -1$.
Therefore, one number, $t = q_{22}$, can be chosen freely:

$$Q = \begin{bmatrix} 1 & 0 & -(1 + t)/2 \\ 0 & t & 0 \\ -(1 + t)/2 & 0 & 1 \end{bmatrix}.$$

The [eigenvalues](/dictionary/definitions/eigenvalue) of $Q$ are $t$, $(1 - t)/2$, and $(3 + t)/2$, so $Q$ is [positive semidefinite](/dictionary/definitions/positive-semidefinite-matrix) if and only if $0 \leq t \leq 1$.
Each of these numbers $t$ gives a sum of squares:

- If $t = 1$, then the sum is $(x^2 - y^2)^2 + (x y)^2$.
- If $t = 0$, then the sum is $\bigl(x^2 - \frac{1}{2} y^2\bigr)^2 + \bigl(\sqrt{3} \, y^2 / 2\bigr)^2$.

If $t = -1$, then $Q$ is a diagonal matrix with the diagonal entries $1$, $-1$, and $1$.
This matrix is not positive semidefinite, so it does not show that the polynomial is a sum of squares.
