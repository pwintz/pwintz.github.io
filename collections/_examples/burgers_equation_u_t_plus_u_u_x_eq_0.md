---
published: false
title: 'The inviscid Burgers equation $u_t + u \, u_x = 0$'
level: undergraduate
is: [quasilinear_pde]
is_not: [
  linear_pde,
  semilinear_pde
]
why:
  linear_pde: >-
    The Burgers equation $u_t + u \, u_x = 0$ is not linear, because of the product $u \, u_x$.
  semilinear_pde: >-
    The Burgers equation $u_t + u \, u_x = 0$ is not semilinear, because the coefficient $u$ of its first-order derivative $u_x$ depends on the unknown $u$.
  quasilinear_pde: >-
    The Burgers equation $u_t + u \, u_x = 0$ is quasilinear, because its first-order derivatives $u_t$ and $u_x$ appear linearly, with the coefficients $1$ and $u$, which depend on $u$ but not on derivatives of $u$.
---
