---
title: '$\dot{x} = x + 0 \cdot u$'
level: high-school
is_not: [
  controllable,
  reachable,
  stabilizable,
  accessible_control_system,
  small_time_locally_controllable
]
why:
  stabilizable: >-
    $\dot{x} = x + 0 \cdot u$ is not stabilizable because the state grows exponentially regardless of the input.
  controllable: >-
    $\dot{x} = x + 0 \cdot u$ is not controllable because the input has no effect.
  reachable: >-
    $\dot{x} = x + 0 \cdot u$ is not a reachable system because the input has no effect.
  accessible_control_system: >-
    The system $\dot{x} = x + 0 \cdot u$ is not accessible from $0$, because its only solution from $0$ is $x(t) = 0$, so its reachable set from $0$ is $\setdef{0}$, which has an empty interior.
  small_time_locally_controllable: >-
    The system $\dot{x} = x + 0 \cdot u$ is not small-time locally controllable from $0$, because its reachable set from $0$ is only $\setdef{0}$.
---
