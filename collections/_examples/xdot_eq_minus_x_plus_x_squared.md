---
published: false
title: '$\dot{x} = -x + x^2$'
level: high-school
is: [
  lyapunov_stable,
  attractive,
  asymptotically_stable,
  exponentially_stable
]
is_not: [
  globally_asymptotically_stable,
  finite_time_stable,
  fixed_time_stable
]
why:
  asymptotically_stable: >-
    The origin of $\dot{x} = -x + x^2$ is asymptotically stable, because it is exponentially stable.
  globally_asymptotically_stable: >-
    The origin of $\dot{x} = -x + x^2$ is not globally asymptotically stable, because solutions starting above $x = 1$ diverge.
  finite_time_stable: >-
    The origin of $\dot{x} = -x + x^2$ is not finite-time stable, because nearby solutions converge exponentially but do not reach $0$.
  exponentially_stable: >-
    The origin of $\dot{x} = -x + x^2$ is exponentially stable, because its linearization at $0$ is $\dot{x} = -x$.
  fixed_time_stable: >-
    The origin of $\dot{x} = -x + x^2$ is not fixed-time stable, because it is not finite-time stable, and the solutions from $x_0 > 1$ do not approach $0$ at all.
---
