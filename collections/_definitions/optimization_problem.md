---
published: false
title: Optimization Problem
term: optimization problem
applies_to: functions
synonyms: [optimization, mathematical program]
levels:
  high-school:
    text: |-
      An _optimization problem_ asks for the input to a function that makes the output as small as possible, or as large as possible, among the inputs that satisfy some limits, called constraints.
  undergraduate:
    text: |-
      An _optimization problem_ consists of a set $X$, called the feasible set, and a function $f : X \to \reals$, called the objective function, and asks for a point $x^{\ast} \in X$ such that

      $$f(x^{\ast}) \leq f(x) \quad \text{for every } x \in X.$$

      The problem is written "minimize $f(x)$ subject to $x \in X$."
properties:
  - |-
    Maximizing $f$ is the same as minimizing $-f$, so every maximization problem can be written as a minimization problem.
  - |-
    The value $f(x^{\ast})$ is the [optimum](/dictionary/definitions/optimum) of the problem, and the point $x^{\ast}$ is a [minimizer](/dictionary/definitions/minimizer) of $f$ over $X$.
  - |-
    An optimization problem can have no solution, even when $f$ is [bounded](/dictionary/definitions/bounded) below.
    For example, see [the infimum $0$ of $e^x$ on $\reals$](/dictionary/examples/the-infimum-0-of-e-x-on-reals), which is not a value of $e^x$.
---
_Optimization_ is the study of optimization problems and of methods to solve them, such as [gradient](/dictionary/definitions/gradient) descent, Newton's method, and the simplex method.
Most of these methods are computations on a function $f$ that can be evaluated, often together with its derivatives, at every point the method asks for.

An older name for an optimization problem is a _mathematical program_, from "program" in the sense of a plan or schedule, as in _linear programming_.
