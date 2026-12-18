---
published: false
title: '$\dot{x} = u$'
level: high-school
is: [
  controllable,
  reachable,
  stabilizable,
  accessible_control_system,
  small_time_locally_controllable
]
why:
  stabilizable: >-
    The system $\dot{x} = u$ is stabilizable, for example with the feedback $u = -x$, which gives $\dot{x} = -x$.
  controllable: >-
    The system $\dot{x} = u$ is controllable, because every state can be steered to every other state, for example with a constant input.
  reachable: >-
    The system $\dot{x} = u$ is reachable, because every state can be reached from the origin, for example with a constant input.
  accessible_control_system: >-
    The integrator $\dot{x} = u$ with $\abs{u} \leq 1$ is accessible from $0$, because its reachable set from $0$ within time $T$ is the interval $[-T, T]$, which has a nonempty interior.
  small_time_locally_controllable: >-
    The integrator $\dot{x} = u$ with $\abs{u} \leq 1$ is small-time locally controllable from $0$, because $0$ is in the interior of the interval $[-T, T]$ that it reaches within every time $T > 0$.
---
