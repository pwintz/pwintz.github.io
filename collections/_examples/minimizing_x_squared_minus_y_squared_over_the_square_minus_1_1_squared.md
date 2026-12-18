---
published: false
title: 'Minimizing $x^2 - y^2$ subject to $-1 \leq x \leq 1$ and $-1 \leq y \leq 1$'
level: undergraduate
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-2, 2]
    y: [-2, 2]
    grid: false
    shapes:
      - { polygon: [[-1, -1], [1, -1], [1, 1], [-1, 1]], label: '[-1, 1]^2', label_at: [0.55, 0], label_side: "center" }
      - { curve: ["t", "sqrt(1 + t^2)"], t: [-1.8, 1.8], color: 1, dash: true, label: 'x^2 - y^2 = -1', label_at: [0.8, 1.2806], label_side: "nw" }
      - { curve: ["t", "-sqrt(1 + t^2)"], t: [-1.8, 1.8], color: 1, dash: true }
      - { point: [0, 1], color: 1, label: '(0, 1)', label_side: "s" }
      - { point: [0, -1], color: 1, label: '(0, -1)', label_side: "n" }
  alt: "The square [−1, 1]² and the level curve x² − y² = −1 of the objective, two curves that touch the square only at the minimizers (0, 1) and (0, −1). At every other point of the square, x² − y² > −1."
values:
  minimizer: '$(x, y) = (0, 1)$ and $(x, y) = (0, -1)$'
is: [
  quadratic_program,
  nonlinear_program
]
is_not: [
  linear_program,
  convex_optimization_problem
]
why:
  minimizer: >-
    The minimizers of $x^2 - y^2$ over the square $[-1, 1]^2$ are $(0, 1)$ and $(0, -1)$, because $x^2 \geq 0$ and $y^2 \leq 1$ on the square, so $x^2 - y^2 \geq -1$, with equality only where $x = 0$ and $y = \pm 1$.
  linear_program: >-
    Minimizing $x^2 - y^2$ over the square $[-1, 1]^2$ is not a linear program, because its objective is not linear.
  quadratic_program: >-
    Minimizing $x^2 - y^2$ over the square $[-1, 1]^2$ is a quadratic program, because its objective is $\frac{1}{2} \vect{x}\trans Q \vect{x}$ with $Q = [2, 0; 0, -2]$, and its constraints are linear.
  convex_optimization_problem: >-
    Minimizing $x^2 - y^2$ over the square $[-1, 1]^2$ is not a convex optimization problem, because its objective is not convex: the matrix $Q = [2, 0; 0, -2]$ has the negative eigenvalue $-2$.
  nonlinear_program: >-
    Minimizing $x^2 - y^2$ over the square $[-1, 1]^2$ is a nonlinear program, because its objective is a nonlinear function.
---
