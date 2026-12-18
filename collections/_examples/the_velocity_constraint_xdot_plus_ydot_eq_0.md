---
published: false
title: 'The velocity constraint $\dot{x} + \dot{y} = 0$'
level: undergraduate
description: >-
  A constraint on the velocity $(\dot{x}, \dot{y})$ of a point that moves in the plane.
is: [
  linear_constraint,
  pfaffian_constraint,
  holonomic_constraint
]
is_not: [nonholonomic_constraint]
why:
  linear_constraint: >-
    The velocity constraint $\dot{x} + \dot{y} = 0$ is a linear constraint, because it is a linear equation in $(\dot{x}, \dot{y})$ with the constant coefficients $1$ and $1$.
  pfaffian_constraint: >-
    The velocity constraint $\dot{x} + \dot{y} = 0$ is a Pfaffian constraint $A \dot{\vect{q}} = 0$ with $\vect{q} = (x, y)$ and the constant row $A = [1 \ \ 1]$.
  holonomic_constraint: >-
    The velocity constraint $\dot{x} + \dot{y} = 0$ is holonomic, because it is the time derivative of $x + y = c$, so it holds exactly when the position stays on one line $x + y = c$, where $c$ is set by the initial position.
  nonholonomic_constraint: >-
    The velocity constraint $\dot{x} + \dot{y} = 0$ is not nonholonomic, because integrating it gives the constraint $x + y = c$ on the position.
---
