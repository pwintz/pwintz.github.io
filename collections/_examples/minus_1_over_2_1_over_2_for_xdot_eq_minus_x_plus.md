---
published: false
title: '$[-\frac{1}{2}, \frac{1}{2}]$, for $\dot{x} = -x + x^2$ and its equilibrium $0$'
level: high-school
is: [
  forward_invariant,
  trapping_region
]
is_not: [
  region_of_attraction,
  basin_of_attraction
]
why:
  forward_invariant: >-
    The interval $[-1/2, 1/2]$ is forward invariant for $\dot{x} = -x + x^2$, because $\dot{x} = x(x - 1)$ points into the interval at both ends: $\dot{x} = 3/4 > 0$ at $x = -1/2$ and $\dot{x} = -1/4 < 0$ at $x = 1/2$.
  region_of_attraction: >-
    The interval $[-1/2, 1/2]$ is not the region of attraction of the equilibrium $0$ of $\dot{x} = -x + x^2$, because the region of attraction is $(-\infty, 1)$; the interval is only an estimate of the region, such as a sublevel set of a Lyapunov function provides.
  basin_of_attraction: >-
    The interval $[-1/2, 1/2]$ is not the basin of attraction of the equilibrium $0$ of $\dot{x} = -x + x^2$, because every solution that starts in $(-\infty, 1)$ converges to $0$, so the basin of attraction is $(-\infty, 1)$.
  trapping_region: >-
    The interval $[-1/2, 1/2]$ is a trapping region of $\dot{x} = -x + x^2$, because it is closed and bounded, and at its ends the velocity points inward: $\dot{x} = 3/4$ at $x = -1/2$ and $\dot{x} = -1/4$ at $x = 1/2$.
---
