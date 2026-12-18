---
published: false
title: Linear Constraint
term: linear constraint
applies_to: variables in equations and optimization problems
levels:
  high-school:
    text: |-
      A _linear constraint_ on [variables](/dictionary/definitions/variable), such as $x$ and $y$, is a requirement that the variables satisfy a linear equation or a linear inequality, such as $2x + 3y \leq 12$.
  undergraduate:
    text: |-
      Consider a vector of [variables](/dictionary/definitions/variable) $\vect{x} \in \reals^n$.
      A _linear constraint_ on $\vect{x}$ is a condition of one of the forms

      $$\vect{a}\trans \vect{x} = b, \qquad \vect{a}\trans \vect{x} \leq b, \qquad \vect{a}\trans \vect{x} \geq b,$$

      where the vector $\vect{a} \in \reals^n$ and the number $b \in \reals$ do not depend on $\vect{x}$.
properties:
  - |-
    The points that satisfy a linear equality constraint $\vect{a}\trans \vect{x} = b$ with $\vect{a} \neq \vect{0}$ form a hyperplane: a [line](/dictionary/definitions/line) in $\reals^2$, or a plane in $\reals^3$.
  - |-
    The points that satisfy a linear inequality constraint $\vect{a}\trans \vect{x} \leq b$ with $\vect{a} \neq \vect{0}$ form a closed half-space.
  - |-
    The points that satisfy finitely many linear constraints form a [convex set](/dictionary/definitions/convex-set), called a _polyhedron_.
  - |-
    Several linear equality constraints can be written together as $A \vect{x} = \vect{b}$, with one row of the matrix $A$ for each constraint.
---
### Linear programming

A _linear program_ is the problem of maximizing or minimizing a linear function of $\vect{x}$ subject to linear constraints on $\vect{x}$.

### "Linear" or "affine"

The function $\vect{x} \mapsto \vect{a}\trans \vect{x} - b$ is [affine](/dictionary/definitions/affine-function), not linear, when $b \neq 0$, but a constraint $\vect{a}\trans \vect{x} = b$ is called linear for every $b$.

### Linear constraints in mechanics

A linear constraint $A \vect{q} = \vect{b}$ on the configuration $\vect{q}$ of a mechanical system, such as a bead that slides along a straight wire, is a holonomic constraint.
Differentiating it gives the constraint $A \dot{\vect{q}} = \vect{0}$ on the [velocity](/dictionary/definitions/velocity), which is a [Pfaffian constraint](/dictionary/definitions/pfaffian-constraint).
A constraint that is linear in the velocity $\dot{\vect{q}}$ but has coefficients that depend on $\vect{q}$ is a Pfaffian constraint that is not linear in $(\vect{q}, \dot{\vect{q}})$; see [Pfaffian constraint vs. linear constraint](/dictionary/distinctions/pfaffian-constraint-vs-linear-constraint).
