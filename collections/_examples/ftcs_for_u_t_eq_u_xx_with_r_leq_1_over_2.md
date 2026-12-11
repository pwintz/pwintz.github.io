---
published: false
title: 'FTCS for $u_t = u_{xx}$ with $r \leq \frac{1}{2}$'
level: undergraduate
is: [
  consistent_scheme,
  stable_scheme,
  convergent_scheme
]
why:
  convergent_scheme: >-
    FTCS for $u_t = u_{xx}$ with $r \leq \frac{1}{2}$ is convergent, by the Lax equivalence theorem, because it is consistent and stable.
  consistent_scheme: >-
    FTCS for the heat equation $u_t = u_{xx}$ is consistent, because its forward difference in time and its central difference in space approach $u_t$ and $u_{xx}$ as the step sizes shrink.
---
