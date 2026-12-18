---
published: false
title: 'Minimizing $e^x$ subject to $x^2 \leq 1$'
level: undergraduate
figure:
  widget: function-plot
  aspect: 4 / 3
  params:
    x: [-2, 2]
    y: [-0.5, 4]
    curves:
      - { f: "exp(x)", color: 0, label: 'y = e^x' }
    segments:
      - { from: [-1, 0], to: [1, 0], color: 1, key: '\text{feasible set } [-1, 1]' }
    points:
      - { at: [-1, 0.3679], label: '(-1, e^{-1})', label_side: "nw" }
  alt: "The graph of y = e to the x, and the feasible set, the interval from −1 to 1 on the x-axis. The smallest value of e to the x over the interval is at its left end, x = −1."
values:
  minimizer: '$x = -1$'
is: [
  convex_optimization_problem,
  nonlinear_program
]
is_not: [
  linear_program,
  quadratic_program
]
why:
  minimizer: >-
    The minimizer of $e^x$ subject to $x^2 \leq 1$ is $x = -1$, because $e^x$ is increasing and the feasible set is the interval $[-1, 1]$.
  linear_program: >-
    Minimizing $e^x$ subject to $x^2 \leq 1$ is not a linear program, because its objective $e^x$ is not linear.
  quadratic_program: >-
    Minimizing $e^x$ subject to $x^2 \leq 1$ is not a quadratic program, because its objective $e^x$ is not a quadratic function.
  convex_optimization_problem: >-
    Minimizing $e^x$ subject to $x^2 \leq 1$ is a convex optimization problem, because the objective $e^x$ and the constraint function $x^2 - 1$ are convex.
  nonlinear_program: >-
    Minimizing $e^x$ subject to $x^2 \leq 1$ is a nonlinear program, because its objective $e^x$ is a nonlinear function.
---
