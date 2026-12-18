---
published: false
title: 'Minimizing $x + 2 y$ subject to $x \geq 0$, $y \geq 0$, and $x + y \geq 1$'
level: undergraduate
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-0.6, 2.6]
    y: [-0.6, 2.6]
    shapes:
      - { polygon: [[1, 0], [5, 0], [5, 5], [0, 5], [0, 1]], color: 0, label: 'feasible set', words: true, label_at: [1.4, 1.4], label_side: "center" }
      - { line: [[1, 0], [-2, 1]], color: 1, dash: true, label: 'x + 2 y = 1', label_at: [-0.2, 0.6], label_side: "n" }
      - { point: [1, 0], label: '(1, 0)', label_side: "s" }
  alt: "The feasible set, which is the region of the first quadrant on or above the line x + y = 1, and the level line x + 2y = 1 of the objective, which touches the feasible set only at its corner (1, 0), the minimizer."
values:
  minimizer: '$(x, y) = (1, 0)$'
is: [
  linear_program,
  quadratic_program,
  convex_optimization_problem,
  nonlinear_program
]
why:
  minimizer: >-
    The minimizer of $x + 2 y$ subject to $x \geq 0$, $y \geq 0$, and $x + y \geq 1$ is the corner $(1, 0)$ of the feasible set, because $x + 2 y = (x + y) + y \geq 1 + 0$, with equality only at $(1, 0)$.
  linear_program: >-
    Minimizing $x + 2 y$ subject to $x \geq 0$, $y \geq 0$, and $x + y \geq 1$ is a linear program, because its objective is linear and its constraints are linear inequalities.
  quadratic_program: >-
    Minimizing $x + 2 y$ subject to $x \geq 0$, $y \geq 0$, and $x + y \geq 1$ is a quadratic program with $Q = 0$, because it is a linear program.
  convex_optimization_problem: >-
    Minimizing $x + 2 y$ subject to $x \geq 0$, $y \geq 0$, and $x + y \geq 1$ is a convex optimization problem, because linear functions are convex.
  nonlinear_program: >-
    Minimizing $x + 2 y$ subject to $x \geq 0$, $y \geq 0$, and $x + y \geq 1$ is a nonlinear program, because a nonlinear program allows its functions to be linear.
---
