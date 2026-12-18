---
published: false
title: Linear Partial Differential Equation
term: linear PDE
applies_to: partial differential equations
synonyms: [linear partial differential equation]
levels:
  undergraduate:
    context: second-order equations in two variables
    text: |-
      A _linear partial differential equation_ of second order for an unknown function $u(x, y)$ is an equation of the form

      $$a u_{x x} + 2 b u_{x y} + c u_{y y} + d u_x + e u_y + g u = f,$$

      where the coefficients $a, b, c, d, e, g$ and the right-hand side $f$ are functions of $x$ and $y$ only.
      In words, $u$ and its derivatives appear only to the first power, multiplied by functions of the independent [variables](/dictionary/definitions/variable).
  graduate:
    text: |-
      Consider an unknown function $u$ of $\vect{x} \in \reals^n$ and a positive [integer](/dictionary/definitions/integer) $k$.
      A _linear partial differential equation_ of order $k$ is an equation of the form

      $$\sum_{\abs{\alpha} \leq k} a_{\alpha}(\vect{x}) \, D^{\alpha} u = f(\vect{x}),$$

      where each $D^{\alpha} u$ is a [partial derivative](/dictionary/definitions/partial-derivative) of $u$ of order $\abs{\alpha}$ and some $a_{\alpha}$ with $\abs{\alpha} = k$ is not identically $0$.
properties:
  - |-
    If $f = 0$, then the equation is called _homogeneous_, and every [linear combination](/dictionary/definitions/linear-combination) of its solutions is a solution.
  - |-
    The difference of two solutions of a linear equation solves the [homogeneous](/dictionary/definitions/unforced) equation with $f = 0$.
  - |-
    Every linear partial differential equation is [semilinear](/dictionary/definitions/semilinear-pde) and [quasilinear](/dictionary/definitions/quasilinear-pde).
---
Linearity is what makes the [superposition principle](/dictionary/definitions/superposition-principle) work, so that solutions can be built from sums of simple solutions, as in separation of [variables](/dictionary/definitions/variable) and [Fourier series](/dictionary/definitions/fourier-series).
Linear second-order equations are classified as [elliptic](/dictionary/definitions/elliptic-pde), [parabolic](/dictionary/definitions/parabolic-pde), or [hyperbolic](/dictionary/definitions/hyperbolic-pde) by their coefficients $a$, $b$, and $c$.
