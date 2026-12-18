---
published: false
title: 'A bead on the straight wire $x + y = 1$'
level: undergraduate
description: >-
  A bead slides along a straight wire in the plane, so the bead's position $(x, y)$ satisfies $x + y = 1$.
is: [linear_constraint]
is_not: [pfaffian_constraint]
why:
  linear_constraint: >-
    The constraint $x + y = 1$ on a bead on a straight wire is a linear constraint, because it is a linear equation in the position $(x, y)$, with the constant coefficients $1$ and $1$.
  pfaffian_constraint: >-
    The constraint $x + y = 1$ on a bead on a straight wire is not a Pfaffian constraint, because it restricts the position $(x, y)$, not the velocity.
    Differentiating it gives the Pfaffian constraint $\dot{x} + \dot{y} = 0$, which keeps $x + y$ constant, so it holds the bead on the wire only if the bead starts on the wire.
---
