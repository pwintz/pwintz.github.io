---
published: false
title: 'The linear map $T(x) = A x$ on $\reals^n$ with the weighted inner product $\ip{x}{y} = x\trans W y$, for a real $n \times n$ matrix $A$ and a symmetric positive definite matrix $W$'
level: undergraduate
values:
  adjoint: '$T^{\ast}(y) = W\invs A\trans W y$'
why:
  adjoint: |-
    The adjoint of the linear map $T(x) = A x$ with the weighted inner product $\ip{x}{y} = x\trans W y$ is $T^{\ast}(y) = W\invs A\trans W y$, because, for all $x$ and $y$,

    $$\ip{T x}{y} = x\trans A\trans W y = x\trans W \left(W\invs A\trans W y\right) = \ip{x}{W\invs A\trans W y}.$$

    So the matrix of $T^{\ast}$ is $W\invs A\trans W$, which is the transpose $A\trans$ only when $W A\trans = A\trans W$, such as when $W = I$ and the inner product is the dot product.
---
