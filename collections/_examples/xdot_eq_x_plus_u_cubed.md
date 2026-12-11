---
published: false
title: '$\dot{x} = x + u^3$'
level: undergraduate
is_not: [
  linear_system,
  affine_system,
  control_affine
]
why:
  control_affine: >-
    The system $\dot{x} = x + u^3$ is not control-affine, because the right-hand side is not of the form $f(x) + g(x) u$: the right-hand side depends on $u^3$.
  linear_system: >-
    The system $\dot{x} = x + u^3$ is not linear, because the right-hand side depends on the cube $u^3$ of the input.
  affine_system: >-
    The system $\dot{x} = x + u^3$ is not affine, because the right-hand side depends on the cube $u^3$ of the input.
---
