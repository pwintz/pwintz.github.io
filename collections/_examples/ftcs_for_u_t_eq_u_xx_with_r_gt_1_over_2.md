---
published: false
title: 'FTCS for $u_t = u_{xx}$ with $r > \frac{1}{2}$'
level: undergraduate
is: [consistent_scheme]
is_not: [
  stable_scheme,
  convergent_scheme
]
why:
  consistent_scheme: >-
    FTCS for the heat equation $u_t = u_{xx}$ is consistent, because its forward difference in time and its central difference in space approach $u_t$ and $u_{xx}$ as the step sizes shrink.
  convergent_scheme: >-
    FTCS for $u_t = u_{xx}$ with $r > 1/2$ is not convergent, because the scheme is not stable: errors at high frequencies are amplified at every step.
  stable_scheme: >-
    FTCS for $u_t = u_{xx}$ with $r > 1/2$ is not stable, because the scheme multiplies the highest-frequency error by $1 - 4r < -1$ at every step, so the error grows.
---
