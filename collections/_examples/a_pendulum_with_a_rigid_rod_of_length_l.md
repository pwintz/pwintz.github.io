---
published: false
title: 'A pendulum with a rigid rod of length $L$'
level: undergraduate
description: >-
  A mass at the position $(x, y)$ hangs from the origin by a rigid rod of length $L$, so that $x^2 + y^2 = L^2$, and its velocity satisfies $x \dot{x} + y \dot{y} = 0$.
is: [
  pfaffian_constraint,
  holonomic_constraint
]
is_not: [
  linear_constraint,
  nonholonomic_constraint
]
why:
  pfaffian_constraint: >-
    The velocity constraint $x \dot{x} + y \dot{y} = 0$ on a pendulum with a rigid rod is a Pfaffian constraint, with the row $A(\vect{q}) = [x \ \ y]$, which depends on the configuration $\vect{q} = (x, y)$.
    It comes from differentiating $x^2 + y^2 = L^2$, so it is holonomic.
  linear_constraint: >-
    The constraints on a pendulum with a rigid rod are not linear constraints: $x^2 + y^2 = L^2$ is quadratic in $(x, y)$, and the coefficients $x$ and $y$ of the velocity constraint $x \dot{x} + y \dot{y} = 0$ depend on the configuration.
  holonomic_constraint: >-
    The rod of a pendulum gives a holonomic constraint, because it holds the bob on the circle $x^2 + y^2 = L^2$, an equation in the position alone.
  nonholonomic_constraint: >-
    The rod of a pendulum does not give a nonholonomic constraint, because its velocity constraint $x \dot{x} + y \dot{y} = 0$ comes from differentiating the holonomic constraint $x^2 + y^2 = L^2$.
---
