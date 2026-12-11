---
published: false
title: 'The scheme $u_j^{n + 1} = u_j^n$, for $u_t = u_{xx}$'
level: undergraduate
is: [stable_scheme]
is_not: [
  consistent_scheme,
  convergent_scheme
]
why:
  consistent_scheme: >-
    The scheme $u_j^{n + 1} = u_j^n$ is not consistent with $u_t = u_{xx}$, because the scheme does not change $u$, so the scheme does not approximate the equation, even as the step sizes shrink.
  stable_scheme: >-
    The scheme $u_j^{n + 1} = u_j^n$ for $u_t = u_{xx}$ is stable, because the scheme copies the values from each step to the next, so errors do not grow.
  convergent_scheme: >-
    The scheme $u_j^{n + 1} = u_j^n$ for $u_t = u_{xx}$ is not convergent, because the scheme keeps the initial values, but the solution of $u_t = u_{xx}$ spreads out over time.
---
