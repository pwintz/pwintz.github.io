---
published: false
title: '$\dot{x} = -x + u + 1$'
level: undergraduate
is: [
  affine_system,
  control_affine,
  feedback_linearizable
]
is_not: [linear_system]
why:
  control_affine: >-
    The system $\dot{x} = -x + u + 1$ is control-affine, because the right-hand side has the form $f(x) + g(x) u$ with $f(x) = -x + 1$ and $g(x) = 1$.
  feedback_linearizable: >-
    The system $\dot{x} = -x + u + 1$ is feedback linearizable, because the feedback $u = v - 1$ gives the linear system $\dot{x} = -x + v$.
  affine_system: >-
    The system $\dot{x} = -x + u + 1$ is affine, because the right-hand side is a linear function of $x$ and $u$ plus the constant offset $1$.
  linear_system: >-
    The system $\dot{x} = -x + u + 1$ is not linear, because of the constant offset $1$: the zero state and the zero input give $\dot{x} = 1$, not $0$.
---
