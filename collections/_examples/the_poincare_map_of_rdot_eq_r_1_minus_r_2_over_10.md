---
published: false
title: 'The Poincaré map of $\dot{r} = r (1 - r^2) / 10$, $\dot{\theta} = 1$ (in polar coordinates) on the positive $x$-axis'
level: undergraduate
values:
  poincare_map: '$P(r) = \big(1 + (r^{-2} - 1) e^{-2 \pi / 5}\big)^{-1/2}$'
is: [poincare_map]
why:
  poincare_map: |-
    The Poincaré map of $\dot{r} = r (1 - r^2) / 10$, $\dot{\theta} = 1$ on the positive $x$-axis is $P(r) = \big(1 + (r^{-2} - 1) e^{-2 \pi / 5}\big)^{-1/2}$.
    The quantity $u = r^{-2} - 1$ satisfies

    $$\dot{u} = -2 r^{-3} \dot{r} = -\frac{1}{5} r^{-2} (1 - r^2) = -\frac{u}{5},$$

    so $u(t) = u(0) e^{-t/5}$.
    Since $\dot{\theta} = 1$, each solution returns to the positive $x$-axis after the time $2 \pi$, when $u = u(0) e^{-2 \pi / 5}$; solving for $r$ gives $P$.
---
The point $r = 1$ is a fixed point of $P$, which corresponds to the periodic orbit $r = 1$.
Its derivative there is $P^{\prime}(1) = e^{-2 \pi / 5} \approx 0.28$, which is less than $1$, so the periodic orbit is asymptotically stable.
