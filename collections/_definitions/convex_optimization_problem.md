---
published: false
title: Convex Optimization Problem
term: convex optimization problem
applies_to: optimization problems
synonyms: [convex program, convex optimization]
levels:
  undergraduate:
    text: |-
      A _convex optimization problem_ is an [optimization problem](/dictionary/definitions/optimization-problem) of the form

      $$\begin{aligned} \text{minimize} \quad & f_0(\vect{x}) \\ \text{subject to} \quad & f_i(\vect{x}) \leq 0, \quad i = 1, \dots, m, \\ & \ip{\vect{a}_j}{\vect{x}} = b_j, \quad j = 1, \dots, p, \end{aligned}$$

      where the functions $f_0, f_1, \dots, f_m$ are [convex](/dictionary/definitions/convex-function).
      In words, a convex [function](/dictionary/definitions/function) is minimized subject to convex inequality constraints and linear equality constraints.
properties:
  - |-
    The feasible set of a convex optimization problem is [convex](/dictionary/definitions/convex-set).
  - |-
    Every local [minimizer](/dictionary/definitions/minimizer) of a convex optimization problem is a global minimizer.
  - |-
    The set of [minimizers](/dictionary/definitions/minimizer) of a convex optimization problem is convex.
  - |-
    If $f_0$ is strictly convex, then the problem has at most one [minimizer](/dictionary/definitions/minimizer).
  - |-
    The [Lagrangian dual problem](/dictionary/definitions/lagrangian-dual-problem) of every [optimization problem](/dictionary/definitions/optimization-problem) is a convex optimization problem.
---
### Kinds of convex optimization problems

[Linear programs](/dictionary/definitions/linear-program), [quadratic programs](/dictionary/definitions/quadratic-program) with a [positive semidefinite](/dictionary/definitions/positive-semidefinite-matrix) matrix $Q$, second-order [cone](/dictionary/definitions/cone) programs, and semidefinite programs with [linear matrix inequalities](/dictionary/definitions/linear-matrix-inequality) are convex optimization problems.
Efficient algorithms, such as interior-point methods, solve them reliably, which is why problems in control, signal processing, and statistics are often reformulated as convex problems.

### The form matters

This definition is about how the problem is written, not only about its feasible set.
A problem can have a convex feasible set and a convex objective without being written as a convex optimization problem, and then rewriting its constraints can make it one.
See [this example](/dictionary/examples/minimizing-x-squared-subject-to-x-cubed-leq-1).
In a more abstract sense, some authors call every problem of minimizing a [convex function](/dictionary/definitions/convex-function) over a [convex set](/dictionary/definitions/convex-set) a convex optimization problem.

### Concave maximization

Maximizing a concave function subject to the same kinds of constraints is also called a convex optimization problem, because it is the same as minimizing the convex function $-f_0$.
