---
title: '$\dot{x} = -x + u$'
level: high-school
is: [
  autonomous_time_invariant,
  time_invariant,
  linear_system,
  affine_system,
  control_affine,
  feedback_linearizable
]
is_not: [
  autonomous_no_input,
  unforced
]
why:
  autonomous_time_invariant: >-
    The system $\dot{x} = -x + u$ is autonomous in the sense of being time-invariant, because its right-hand side does not depend explicitly on $t$.
  time_invariant: >-
    $\dot{x} = -x + u$ is time-invariant because its right-hand side does not depend explicitly on $t$.
  unforced: >-
    $\dot{x} = -x + u$ is not unforced, because it has the input $u$; setting $u = 0$ gives an unforced system.
  feedback_linearizable: >-
    The system $\dot{x} = -x + u$ is feedback linearizable, because the system is already linear.
  autonomous_no_input: >-
    The system $\dot{x} = -x + u$ is not autonomous in the sense of having no input, because the system has the input $u$.
  linear_system: >-
    The system $\dot{x} = -x + u$ is linear, because the right-hand side $-x + u$ is a linear function of the state $x$ and the input $u$.
  affine_system: >-
    The system $\dot{x} = -x + u$ is affine, because the system is linear, and every linear system is affine with zero offset.
  control_affine: >-
    The system $\dot{x} = -x + u$ is control-affine, because the right-hand side has the form $f(x) + g(x) u$ with $f(x) = -x$ and $g(x) = 1$.
---
