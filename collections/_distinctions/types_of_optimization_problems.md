---
published: false
title: Types of Optimization Problems
kind: family
areas: [analysis, computing, control]
summary: >
  [Optimization problems](/dictionary/definitions/optimization-problem) are classified by the kinds of functions in their objective and constraints, because the kind decides which algorithms solve them reliably.
  A [linear program](/dictionary/definitions/linear-program) has a linear objective and [linear constraints](/dictionary/definitions/linear-constraint), and a [quadratic program](/dictionary/definitions/quadratic-program) has a quadratic objective and linear constraints.
  A [convex optimization problem](/dictionary/definitions/convex-optimization-problem) has a convex objective, convex inequality constraints, and linear equality constraints, so each of its local [minimizers](/dictionary/definitions/minimizer) is a global minimizer.
  A [nonlinear program](/dictionary/definitions/nonlinear-program) allows functions of every kind, so it includes the others, but its local minimizers need not be global.
relation:
  - relation: 'linear programs ⊂ quadratic programs ⊂ nonlinear programs'
  - relation: 'linear programs ⊂ convex optimization problems ⊂ nonlinear programs'
  - context: 'For a quadratic program with the matrix $Q$:'
    relation: 'convex optimization problem ⇔ $Q$ is positive semidefinite'
terms:
  - linear_program
  - quadratic_program
  - convex_optimization_problem
  - nonlinear_program
examples:
  - example: minimizing_x_plus_2y_subject_to_x_geq_0_y_geq_0_and_x_plus_y_geq_1
  - example: minimizing_x_squared_plus_y_squared_subject_to_x_plus_y_geq_1
  - example: minimizing_x_squared_minus_y_squared_over_the_square_minus_1_1_squared
  - example: minimizing_e_x_subject_to_x_squared_leq_1
  - example: minimizing_x_squared_subject_to_x_cubed_leq_1
---
## "Programming"

The word "programming" in "linear programming" means planning or scheduling, not writing computer code.
A _program_ is an [optimization problem](/dictionary/definitions/optimization-problem), and _programming_ is the study of a class of such problems and of how to solve them.

## "Nonlinear" includes linear

A [nonlinear program](/dictionary/definitions/nonlinear-program) is not required to have a nonlinear function: "nonlinear" means "not necessarily linear."
So every [linear program](/dictionary/definitions/linear-program) is also a nonlinear program, though a problem is usually called by the most specific name that fits it.

## How the problem is written

Whether a problem is a [convex optimization problem](/dictionary/definitions/convex-optimization-problem) depends on how its constraints are written, not only on its feasible set.
See [this example](/dictionary/examples/minimizing-x-squared-subject-to-x-cubed-leq-1).
