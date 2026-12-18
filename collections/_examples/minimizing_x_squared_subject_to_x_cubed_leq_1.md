---
published: false
title: 'Minimizing $x^2$ subject to $x^3 \leq 1$, over $x \in \reals$'
level: undergraduate
figure:
  widget: function-plot
  aspect: 4 / 3
  params:
    x: [-2, 2]
    y: [-0.5, 3]
    curves:
      - { f: "x^2", color: 0, key: '\text{objective } x^2' }
    segments:
      - { from: [-2, 0], to: [1, 0], color: 1, key: '\text{feasible set } \setdef{x \suchthat x^3 \leq 1} = (-\infty, 1]' }
    points:
      - { at: [1, 0], color: 1 }
      - { at: [0, 0], color: 2, key: '\text{minimizer } x = 0' }
  alt: "The graph of the objective x² and the feasible set of the numbers x with x³ ≤ 1, which is the interval of the numbers up to 1. The smallest value of x² on the feasible set is 0, at x = 0."
values:
  minimizer: '$x = 0$'
is: [nonlinear_program]
is_not: [
  convex_optimization_problem,
  linear_program,
  quadratic_program
]
why:
  minimizer: >-
    The minimizer of $x^2$ subject to $x^3 \leq 1$ is $x = 0$, because $x^2 \geq 0$ for every $x$ and $x = 0$ satisfies $0^3 \leq 1$.
  nonlinear_program: >-
    Minimizing $x^2$ subject to $x^3 \leq 1$ is a nonlinear program, because the objective $x^2$ and the constraint function $x^3 - 1$ are not affine.
  convex_optimization_problem: >-
    Minimizing $x^2$ subject to $x^3 \leq 1$, written this way, is not a convex optimization problem, because the constraint function $x^3 - 1$ is not convex.
    Its feasible set $\setdef{x \suchthat x \leq 1}$ is convex, though, and rewriting the constraint as $x \leq 1$ gives an equivalent convex optimization problem.
  linear_program: >-
    Minimizing $x^2$ subject to $x^3 \leq 1$ is not a linear program, because its objective $x^2$ is not linear.
  quadratic_program: >-
    Minimizing $x^2$ subject to $x^3 \leq 1$ is not a quadratic program, because its constraint $x^3 \leq 1$ is not linear.
---
