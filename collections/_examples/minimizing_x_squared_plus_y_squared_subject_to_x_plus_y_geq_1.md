---
published: false
title: 'Minimizing $x^2 + y^2$ subject to $x + y \geq 1$'
level: undergraduate
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-1.2, 2]
    y: [-1.2, 2]
    shapes:
      - { halfplane: [[0.5, 0.5], [-1, -1]], color: 0, label: 'x + y \geq 1', label_at: [1.3, 1.3], label_side: "center" }
      - { circle: [0, 0, 0.7071], color: 1, dash: true, label: 'x^2 + y^2 = 1/2', label_at: [-0.5, -0.5], label_side: "sw" }
      - { point: [0.5, 0.5], label: '(1/2, 1/2)', label_side: "e" }
  alt: "The feasible half-plane x + y ≥ 1 and the level circle x squared + y squared = 1/2 of the objective, which touches the half-plane only at the point (1/2, 1/2), the minimizer."
values:
  minimizer: '$(x, y) = (1/2, 1/2)$'
is: [
  quadratic_program,
  convex_optimization_problem,
  nonlinear_program
]
is_not: [linear_program]
why:
  minimizer: >-
    The minimizer of $x^2 + y^2$ subject to $x + y \geq 1$ is $(1/2, 1/2)$, the point of the half-plane $x + y \geq 1$ closest to the origin.
  linear_program: >-
    Minimizing $x^2 + y^2$ subject to $x + y \geq 1$ is not a linear program, because its objective is not linear.
  quadratic_program: >-
    Minimizing $x^2 + y^2$ subject to $x + y \geq 1$ is a quadratic program, because its objective is $\frac{1}{2} \vect{x}\trans Q \vect{x}$ with $Q = 2 I$, and its constraint is linear.
  convex_optimization_problem: >-
    Minimizing $x^2 + y^2$ subject to $x + y \geq 1$ is a convex optimization problem, because its objective is convex, since $Q = 2 I$ is positive semidefinite, and its constraint is linear.
  nonlinear_program: >-
    Minimizing $x^2 + y^2$ subject to $x + y \geq 1$ is a nonlinear program, because its objective is a nonlinear function.
---
