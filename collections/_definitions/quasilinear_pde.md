---
published: false
title: Quasilinear Partial Differential Equation
term: quasilinear PDE
applies_to: partial differential equations
synonyms: [quasilinear partial differential equation]
levels:
  undergraduate:
    context: first-order equations in two variables
    text: |-
      A _quasilinear partial differential equation_ of first order for an unknown function $u(x, y)$ is an equation of the form

      $$a(x, y, u) \, u_x + b(x, y, u) \, u_y = c(x, y, u).$$

      In words, the first derivatives appear linearly, but their coefficients can depend on $u$ itself.
  graduate:
    text: |-
      Consider an unknown function $u$ of $\vect{x} \in \reals^n$ and a positive [integer](/dictionary/definitions/integer) $k$.
      A _quasilinear partial differential equation_ of order $k$ is an equation of the form

      $$\sum_{\abs{\alpha} = k} a_{\alpha} \left( D^{k - 1} u, \dots, D u, u, \vect{x} \right) D^{\alpha} u + a_0 \left( D^{k - 1} u, \dots, D u, u, \vect{x} \right) = 0,$$

      where $D^{j} u$ lists the [partial derivatives](/dictionary/definitions/partial-derivative) of $u$ of order $j$.
      In words, the highest-order derivatives appear linearly, with coefficients that can depend on $\vect{x}$, $u$, and the lower-order derivatives of $u$.
properties:
  - |-
    Every [semilinear](/dictionary/definitions/semilinear-pde) partial [differential equation](/dictionary/definitions/differential-equation) is quasilinear.
  - |-
    First-order quasilinear equations can be solved by the method of characteristics, which follows curves along which the equation becomes an ordinary [differential equation](/dictionary/definitions/differential-equation).
---
### Characteristics

For the first-order equation $a u_x + b u_y = c$, the vector $(a, b, c)$ is tangent to the graph of the solution $u$, because the [normal vector](/dictionary/definitions/normal-vector) $(u_x, u_y, -1)$ of the graph is perpendicular to it.
So the graph of $u$ is made of _characteristic curves_ that solve the ordinary [differential equations](/dictionary/definitions/differential-equation)

$$\frac{\dx}{\diff{s}} = a(x, y, u), \quad \frac{\dy}{\diff{s}} = b(x, y, u), \quad \frac{\diff{u}}{\diff{s}} = c(x, y, u).$$

When $a$ and $b$ depend on $u$, characteristics can cross, and the solution can form a shock, as in Burgers' equation $u_t + u u_x = 0$.

### Fully nonlinear equations

An equation that is nonlinear in its highest-order derivatives, such as $u_x^2 + u_y^2 = 1$ or $u_{x x} u_{y y} - u_{x y}^2 = f$, is called _fully nonlinear_.
