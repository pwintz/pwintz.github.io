---
published: false
title: 'FTCS for $u_t + a u_x = 0$'
level: undergraduate
is: [consistent_scheme]
is_not: [
  stable_scheme,
  convergent_scheme
]
why:
  consistent_scheme: >-
    FTCS for the advection equation $u_t + a u_x = 0$ is consistent, because its forward difference in time and its central difference in space approach $u_t$ and $u_x$ as the step sizes shrink.
  convergent_scheme: >-
    FTCS for $u_t + a u_x = 0$ is not convergent, because the scheme is unstable for every choice of step sizes.
  stable_scheme: >-
    FTCS for $u_t + a u_x = 0$ is unstable for every choice of step sizes, because the scheme multiplies the Fourier mode of frequency $\theta$ by a factor of magnitude $\sqrt{1 + (a \Delta t/\Delta x)^2 \sin^2(\theta)}$, which is larger than $1$ if $\sin(\theta) \neq 0$.
---
