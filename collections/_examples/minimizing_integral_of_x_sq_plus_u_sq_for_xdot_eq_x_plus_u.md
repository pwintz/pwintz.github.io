---
title: 'Minimizing $\int_0^\infty \bigl(x(t)^2 + u(t)^2\bigr) \dt$ for the system $\dot{x} = x + u$, with $x(0) = 1$'
level: graduate
is: [
  calculus_of_variations,
  optimal_control
]
is_not: [extremum_seeking_control]
why:
  calculus_of_variations: >-
    Minimizing $\int_0^\infty (x^2 + u^2) \dt$ for $\dot{x} = x + u$ is also a problem in the calculus of variations, because the input is unconstrained, so substituting $u = \dot{x} - x$ gives the functional $\int_0^\infty \bigl(x^2 + (\dot{x} - x)^2\bigr) \dt$ of $x$ alone.
  optimal_control: >-
    Minimizing $\int_0^\infty (x^2 + u^2) \dt$ for $\dot{x} = x + u$ is an optimal control problem, a linear-quadratic regulator problem, whose solution is the feedback $u = -(1 + \sqrt{2}) x$.
  extremum_seeking_control: >-
    Minimizing $\int_0^\infty (x^2 + u^2) \dt$ for $\dot{x} = x + u$ is not extremum seeking control, because the model $\dot{x} = x + u$ is known, so the optimal feedback is computed in advance, instead of being found by adjusting an input while measuring an unknown function of it.
---
