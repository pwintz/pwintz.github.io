---
published: false
title: 'The equilibrium $(0, 0)$ of the harmonic oscillator $\dot{x} = y$, $\dot{y} = -x$'
level: undergraduate
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-1.7, 1.7]
    y: [-1.7, 1.7]
    field: ["y", "-x"]
    shapes:
      - { trajectory: [0.3, 0], t: 6.3 }
      - { trajectory: [0.75, 0], t: 6.3 }
      - { trajectory: [1.2, 0], t: 6.3 }
      - { point: [0, 0] }
  caption: |-
    The vector field of $\dot{x} = y$, $\dot{y} = -x$, and the solutions from $(0.3, 0)$, $(0.75, 0)$, and $(1.2, 0)$.
  alt: "The vector field of the harmonic oscillator and three of its solutions, each a circle around the equilibrium at the origin."
is: [lyapunov_stable]
is_not: [
  asymptotically_stable,
  hyperbolic_equilibrium
]
why:
  lyapunov_stable: >-
    The equilibrium $(0, 0)$ of the harmonic oscillator $\dot{x} = y$, $\dot{y} = -x$ is Lyapunov stable, because each solution stays on the circle about $(0, 0)$ on which it starts: the derivative of $x^2 + y^2$ along solutions is $2 x y + 2 y (-x) = 0$.
    So every solution that starts within $\delta = \varepsilon$ of $(0, 0)$ stays within $\varepsilon$ of $(0, 0)$.
  asymptotically_stable: >-
    The equilibrium $(0, 0)$ of the harmonic oscillator $\dot{x} = y$, $\dot{y} = -x$ is not asymptotically stable, because no other solution converges to it: each solution goes around its circle forever.
  hyperbolic_equilibrium: >-
    The equilibrium $(0, 0)$ of the harmonic oscillator is not hyperbolic, because the Jacobian $[0, 1; -1, 0]$ has the eigenvalues $\pm i$, whose real parts are $0$.
    Adding a small amount of damping or of negative damping makes the equilibrium asymptotically stable or unstable, so the linearization cannot decide stability for nearby systems.
---
