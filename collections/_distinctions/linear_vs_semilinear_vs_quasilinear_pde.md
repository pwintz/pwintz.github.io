---
published: false
title: Linear vs. Semilinear vs. Quasilinear PDE
kind: hierarchy
areas: [differential-equations]
summary: >
  Partial [differential equations](/dictionary/definitions/differential-equation) are classified by how the unknown function $u$ and its derivatives appear, especially the derivatives of the highest order, which control the behavior of solutions.
  In a [linear PDE](/dictionary/definitions/linear-pde), $u$ and all of its derivatives appear linearly, with coefficients that depend only on the independent [variables](/dictionary/definitions/variable).
  In a [semilinear PDE](/dictionary/definitions/semilinear-pde), only the highest-order derivatives must appear that way, and the lower-order terms can be nonlinear.
  In a [quasilinear PDE](/dictionary/definitions/quasilinear-pde), the highest-order derivatives appear linearly, but their coefficients can depend on $u$ and its lower-order derivatives.
  An equation that is not even quasilinear, such as $u_x^2 + u_y^2 = 1$, is called _fully nonlinear_.
relation: linear ⊂ semilinear ⊂ quasilinear
terms:
  - linear_pde
  - semilinear_pde
  - quasilinear_pde
examples:
  - example: heat_equation_u_t_eq_u_xx
  - example: u_t_eq_u_xx_plus_u_squared
  - example: burgers_equation_u_t_plus_u_u_x_eq_0
  - example: the_eikonal_equation_u_x_squared_plus_u_y_squared_eq_1
see_also:
  - types_of_PDEs_eigenvalue_classification
---
## Why the highest order matters

The highest-order derivatives decide the type of a second-order equation ([elliptic](/dictionary/definitions/elliptic-pde), [parabolic](/dictionary/definitions/parabolic-pde), or [hyperbolic](/dictionary/definitions/hyperbolic-pde)) and the directions along which information travels.
In a semilinear equation, these are the same as in a linear equation, so many linear methods carry over.
In a quasilinear equation, they depend on the solution itself, which is why solutions of the Burgers equation $u_t + u \, u_x = 0$ can form shocks, where characteristics cross.
