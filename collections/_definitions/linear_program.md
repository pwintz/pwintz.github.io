---
published: false
title: Linear Program
term: linear program
applies_to: optimization problems
synonyms: [LP, linear programming problem, linear optimization problem]
levels:
  high-school:
    text: |-
      A _linear program_ is a problem that asks for the smallest or the largest value of a linear expression, such as $3 x + 2 y$, among the points that satisfy a list of linear inequalities and equations, such as $x \geq 0$, $y \geq 0$, and $x + y \leq 4$.
    figure:
      widget: linear-program
      aspect: 1 / 1
      alt: "The feasible set of a problem in the plane, a point P of it that can be dragged, the level line of the objective through P, and the problem's best point with its level line. Buttons choose a linear program, such as finding the largest value of 3x + 2y on the triangle where x ≥ 0, y ≥ 0, and x + y ≤ 4 (12, at the corner (4, 0)), or a problem that isn't one, with a curved constraint or an objective that isn't linear, whose best point isn't a corner."
  undergraduate:
    text: |-
      A _linear program_ is an [optimization problem](/dictionary/definitions/optimization-problem) of the form

      $$\begin{aligned} \text{minimize} \quad & \ip{\vect{c}}{\vect{x}} \\ \text{subject to} \quad & A \vect{x} \leq \vect{b}, \\ & G \vect{x} = \vect{h}, \end{aligned}$$

      where the [variable](/dictionary/definitions/variable) is $\vect{x} \in \reals^n$ and the inequality $A \vect{x} \leq \vect{b}$ holds entry by entry.
      In words, the objective is linear, and the constraints are linear inequalities and equations.
properties:
  - |-
    The feasible set of a linear program is a convex polyhedron.
  - |-
    Every linear program is a [convex optimization problem](/dictionary/definitions/convex-optimization-problem).
  - |-
    If a linear program has an optimal solution and its feasible set has a vertex, then some vertex is an optimal solution.
  - |-
    The [Lagrangian dual problem](/dictionary/definitions/lagrangian-dual-problem) of a linear program is a linear program, and the two [optimal values](/dictionary/definitions/optimum) are equal when either problem has an optimal solution.
---
### Standard form

Every linear program can be rewritten in the _standard form_

$$\begin{aligned} \text{minimize} \quad & \ip{\vect{c}}{\vect{x}} \\ \text{subject to} \quad & A \vect{x} = \vect{b}, \\ & \vect{x} \geq \vect{0}, \end{aligned}$$

by adding slack [variables](/dictionary/definitions/variable) and splitting each free variable into a difference of two nonnegative variables.

### Algorithms

The simplex method moves from vertex to vertex of the feasible set, and interior-point methods move through the interior.
Linear programs with millions of variables are solved routinely.
A linear program whose variables must be [integers](/dictionary/definitions/integer) is an _integer linear program_ (ILP), which is much harder to solve in general.

### Terminology

"Programming" here means planning, from the military logistics problems where linear programming began, not writing computer programs.
