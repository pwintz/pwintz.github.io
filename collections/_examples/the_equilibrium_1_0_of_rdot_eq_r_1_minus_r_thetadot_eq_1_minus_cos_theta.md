---
published: false
title: 'The equilibrium $(1, 0)$ of $\dot{r} = r (1 - r)$, $\dot{\theta} = 1 - \cos \theta$ in polar coordinates'
level: undergraduate
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-1.7, 1.7]
    y: [-1.7, 1.7]
    field: ["(1 - sqrt(x^2 + y^2)) x - y (1 - x / sqrt(x^2 + y^2))", "(1 - sqrt(x^2 + y^2)) y + x (1 - x / sqrt(x^2 + y^2))"]
    shapes:
      - { trajectory: [0.969, 0.247], t: 25 }
      - { trajectory: [0.2, -0.3], t: 25, color: 2 }
      - { point: [1, 0], color: 1 }
  caption: |-
    The vector field of $\dot{r} = r (1 - r)$, $\dot{\theta} = 1 - \cos \theta$, with the equilibrium $(1, 0)$ (orange) and the solutions from a point just above $(1, 0)$ (blue) and from $(0.2, -0.3)$ (green).
  alt: "The vector field and two solutions. The solution that starts just above the equilibrium at (1, 0) goes all the way around the unit circle before it returns to the equilibrium; the solution that starts near the origin spirals out to the unit circle and approaches the equilibrium."
is: [attractive]
is_not: [
  lyapunov_stable,
  asymptotically_stable
]
why:
  attractive: >-
    The equilibrium $(1, 0)$ of $\dot{r} = r (1 - r)$, $\dot{\theta} = 1 - \cos \theta$ is attractive, because every solution that does not start at the origin converges to it: $r$ converges to $1$, and $\theta$ increases, since $\dot{\theta} \geq 0$, until it approaches the next multiple of $2 \pi$.
  lyapunov_stable: >-
    The equilibrium $(1, 0)$ of $\dot{r} = r (1 - r)$, $\dot{\theta} = 1 - \cos \theta$ is not Lyapunov stable, because a solution that starts on the unit circle just above $(1, 0)$, at an angle $\theta(0) > 0$, goes all the way around the circle through $(-1, 0)$ before it returns.
    So for $\varepsilon = 1$, no $\delta > 0$ keeps the solutions that start within $\delta$ of $(1, 0)$ within $\varepsilon$ of $(1, 0)$.
  asymptotically_stable: >-
    The equilibrium $(1, 0)$ of $\dot{r} = r (1 - r)$, $\dot{\theta} = 1 - \cos \theta$ is not asymptotically stable, because it is not Lyapunov stable, even though every nearby solution converges to it.
---
