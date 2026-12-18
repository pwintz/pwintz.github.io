---
published: false
title: Nonlinear Program
term: nonlinear program
applies_to: optimization problems
synonyms: [NLP, nonlinear programming problem, nonlinear optimization problem]
levels:
  undergraduate:
    text: |-
      A _nonlinear program_ is an [optimization problem](/dictionary/definitions/optimization-problem) of the form

      $$\begin{aligned} \text{minimize} \quad & f(\vect{x}) \\ \text{subject to} \quad & g_i(\vect{x}) \leq 0, \quad i = 1, \dots, m, \\ & h_j(\vect{x}) = 0, \quad j = 1, \dots, p, \end{aligned}$$

      where the [variable](/dictionary/definitions/variable) is $\vect{x} \in \reals^n$ and the functions $f$, $g_i$, and $h_j$ are real-valued, usually [continuously differentiable](/dictionary/definitions/continuously-differentiable), with no requirement that they be linear or [convex](/dictionary/definitions/convex-function).
properties:
  - |-
    Every [linear program](/dictionary/definitions/linear-program), [quadratic program](/dictionary/definitions/quadratic-program), and [convex optimization problem](/dictionary/definitions/convex-optimization-problem) over $\reals^n$ is a nonlinear program.
  - |-
    A local [minimizer](/dictionary/definitions/minimizer) of a nonlinear program need not be a global minimizer.
  - |-
    Under a constraint qualification, every local [minimizer](/dictionary/definitions/minimizer) of a nonlinear program with [continuously differentiable](/dictionary/definitions/continuously-differentiable) functions satisfies the Karush–Kuhn–Tucker conditions.
---
### Terminology

"Nonlinear programming" names the general case, in which the functions may be nonlinear, not a case that excludes linear functions.
A problem is usually called a nonlinear program when at least one of its functions is not affine, and it is solved by a general method, such as sequential quadratic programming or an interior-point method, that finds a local [minimizer](/dictionary/definitions/minimizer).

### Local and global solutions

Methods for nonlinear programs find points that satisfy local conditions, such as the Karush–Kuhn–Tucker conditions.
Without convexity, such a point can be a local minimizer that is not global, or even a saddle point, so finding a global minimizer of a nonlinear program is hard in general.
