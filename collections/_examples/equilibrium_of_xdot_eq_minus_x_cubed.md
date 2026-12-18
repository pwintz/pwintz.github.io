---
published: false
title: 'Equilibrium of $\dot{x} = -x^3$'
level: high-school
is: [lyapunov_direct]
is_not: [
  lyapunov_indirect,
  hyperbolic_equilibrium
]
why:
  lyapunov_indirect: >-
    The linearization $\dot{x} = 0$ has the eigenvalue $0$, so the indirect method is inconclusive.
  lyapunov_direct: >-
    Lyapunov's direct method applies, because $V = x^2$ gives $\dot{V} = -2 x^4$, which shows asymptotic stability.
  hyperbolic_equilibrium: >-
    The equilibrium $0$ of $\dot{x} = -x^3$ is not hyperbolic, because the derivative of $-x^3$ at $0$ is $0$.
    The equilibrium is asymptotically stable, but its linearization $\dot{z} = 0$ does not show it.
---
