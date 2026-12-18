---
published: false
title: 'Heat equation $u_t = u_{xx}$'
level: undergraduate
is: [
  parabolic_pde,
  linear_pde,
  semilinear_pde,
  quasilinear_pde
]
is_not: [
  elliptic_pde,
  hyperbolic_pde
]
why:
  parabolic_pde: >-
    The heat equation $u_t = u_{xx}$ is parabolic, because, in the variables $(t, x)$, its only second-order term is $u_{xx}$, so $B^2 - AC = 0$.
  elliptic_pde: >-
    The heat equation $u_t = u_{xx}$ is not elliptic, because $B^2 - AC = 0$, but an elliptic equation has $B^2 - AC < 0$.
  hyperbolic_pde: >-
    The heat equation $u_t = u_{xx}$ is not hyperbolic, because $B^2 - AC = 0$, but a hyperbolic equation has $B^2 - AC > 0$.
  linear_pde: >-
    The heat equation $u_t = u_{xx}$ is linear, because $u$ and its derivatives appear only to the first power, with constant coefficients, so sums and multiples of solutions are solutions.
  semilinear_pde: >-
    The heat equation $u_t = u_{xx}$ is semilinear, because it is linear.
  quasilinear_pde: >-
    The heat equation $u_t = u_{xx}$ is quasilinear, because it is linear.
---
