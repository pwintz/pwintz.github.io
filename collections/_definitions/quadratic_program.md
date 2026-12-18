---
published: false
title: Quadratic Program
term: quadratic program
applies_to: optimization problems
synonyms: [QP, quadratic programming problem]
levels:
  undergraduate:
    text: |-
      A _quadratic program_ is an [optimization problem](/dictionary/definitions/optimization-problem) of the form

      $$\begin{aligned} \text{minimize} \quad & \frac{1}{2} \vect{x}\trans Q \vect{x} + \ip{\vect{c}}{\vect{x}} \\ \text{subject to} \quad & A \vect{x} \leq \vect{b}, \\ & G \vect{x} = \vect{h}, \end{aligned}$$

      where the [variable](/dictionary/definitions/variable) is $\vect{x} \in \reals^n$ and $Q$ is a [symmetric](/dictionary/definitions/symmetric-matrix) $n \times n$ matrix.
      In words, the objective is quadratic, and the constraints are linear.
properties:
  - |-
    A quadratic program is a [convex optimization problem](/dictionary/definitions/convex-optimization-problem) if and only if $Q$ is [positive semidefinite](/dictionary/definitions/positive-semidefinite-matrix).
  - |-
    If $Q$ is [positive definite](/dictionary/definitions/positive-definite-matrix) and the feasible set is nonempty, then the quadratic program has exactly one [minimizer](/dictionary/definitions/minimizer).
  - |-
    Every [linear program](/dictionary/definitions/linear-program) is a quadratic program with $Q = 0$.
---
### Uses

Linear [least squares](/dictionary/definitions/least-squares-solution) is a quadratic program without constraints, and constrained least squares is a quadratic program.
Linear [model predictive control](/dictionary/definitions/model-predictive-control) with a quadratic cost solves a quadratic program at each time step.
Sequential quadratic programming solves a [nonlinear program](/dictionary/definitions/nonlinear-program) by solving a quadratic program that approximates it at each iteration.

### Quadratic constraints

A problem with quadratic constraints, such as $\vect{x}\trans P \vect{x} \leq 1$, is not a quadratic program.
It is a _quadratically constrained quadratic program_ (QCQP).
Quadratic programs whose matrix $Q$ is not [positive semidefinite](/dictionary/definitions/positive-semidefinite-matrix) are hard to solve in general, because they can have many local [minimizers](/dictionary/definitions/minimizer).
