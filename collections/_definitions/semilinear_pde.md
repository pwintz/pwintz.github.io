---
published: false
title: Semilinear Partial Differential Equation
term: semilinear PDE
applies_to: partial differential equations
synonyms: [semilinear partial differential equation]
levels:
  undergraduate:
    context: second-order equations in two variables
    text: |-
      A _semilinear partial differential equation_ of second order for an unknown function $u(x, y)$ is an equation of the form

      $$a u_{x x} + 2 b u_{x y} + c u_{y y} = F(x, y, u, u_x, u_y),$$

      where the coefficients $a$, $b$, and $c$ are functions of $x$ and $y$ only, and $F$ can be nonlinear.
      In words, the highest-order derivatives appear linearly, with coefficients that depend only on the independent [variables](/dictionary/definitions/variable).
  graduate:
    text: |-
      Consider an unknown function $u$ of $\vect{x} \in \reals^n$ and a positive [integer](/dictionary/definitions/integer) $k$.
      A _semilinear partial differential equation_ of order $k$ is an equation of the form

      $$\sum_{\abs{\alpha} = k} a_{\alpha}(\vect{x}) \, D^{\alpha} u + a_0 \left( D^{k - 1} u, \dots, D u, u, \vect{x} \right) = 0,$$

      where $D^{j} u$ lists the [partial derivatives](/dictionary/definitions/partial-derivative) of $u$ of order $j$.
properties:
  - |-
    Every [linear](/dictionary/definitions/linear-pde) partial [differential equation](/dictionary/definitions/differential-equation) is semilinear.
  - |-
    Every semilinear partial differential equation is [quasilinear](/dictionary/definitions/quasilinear-pde).
  - |-
    The type of a semilinear second-order equation, [elliptic](/dictionary/definitions/elliptic-pde), [parabolic](/dictionary/definitions/parabolic-pde), or [hyperbolic](/dictionary/definitions/hyperbolic-pde), depends on the point $(x, y)$ but not on the solution $u$.
---
Reaction–[diffusion](/dictionary/definitions/diffusion) equations, such as $u_t = u_{x x} + u (1 - u)$, are semilinear: the diffusion term is linear, and the reaction term is a nonlinear function of $u$.
