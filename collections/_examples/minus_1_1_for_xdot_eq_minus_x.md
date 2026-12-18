---
published: false
title: '$[-1, 1]$, for $\dot{x} = -x$'
level: high-school
is: [
  forward_invariant,
  trapping_region,
  weakly_forward_invariant
]
is_not: [basin_of_attraction]
why:
  forward_invariant: >-
    $[-1, 1]$ is forward invariant for $\dot{x} = -x$ because solutions move toward $0$, so they cannot leave.
  trapping_region: >-
    The interval $[-1, 1]$ is a trapping region of $\dot{x} = -x$, because it is closed and bounded, and at its ends the velocity points inward: $\dot{x} = 1$ at $x = -1$ and $\dot{x} = -1$ at $x = 1$.
  basin_of_attraction: >-
    The interval $[-1, 1]$ is not the basin of attraction of the equilibrium $0$ of $\dot{x} = -x$, because every solution converges to $0$, so the basin is all of $\reals$.
  weakly_forward_invariant: >-
    The interval $[-1, 1]$ is weakly forward invariant for $\dot{x} = -x$, because the only solution from each of its points, $x(t) = x_0 e^{-t}$, is complete and stays in it.
---
