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
      widget: plane
      aspect: 1 / 1
      params:
        x: [-1, 6]
        y: [-1, 6.5]
        shapes:
          - { polygon: [[0, 0], [4, 0], [0, 4]], label: 'x, y \geq 0, \ x + y \leq 4', label_at: [1.4, 1.1], label_side: "center" }
          - { line: [[4, 0], [-2, 3]], color: 1, dash: true, label: '3x + 2y = 12', label_at: [1.6, 3.6], label_side: "ne" }
          - { point: [4, 0], color: 1, label: '(4, 0)', label_side: "ne" }
      alt: "The triangle of the points with x ≥ 0, y ≥ 0, and x + y ≤ 4, and the line 3x + 2y = 12, which touches the triangle only at its corner (4, 0). The largest value of 3x + 2y on the triangle is 12, at (4, 0)."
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
