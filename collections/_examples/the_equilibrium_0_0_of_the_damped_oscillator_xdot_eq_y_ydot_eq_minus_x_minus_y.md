---
published: false
title: 'The equilibrium $(0, 0)$ of the damped oscillator $\dot{x} = y$, $\dot{y} = -x - y$'
level: undergraduate
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-1.7, 1.7]
    y: [-1.7, 1.7]
    field: ["y", "-x - y"]
    shapes:
      - { trajectory: [1.4, 0], t: 15 }
      - { trajectory: [-1, 1], t: 15 }
      - { point: [0, 0] }
  caption: |-
    The vector field of $\dot{x} = y$, $\dot{y} = -x - y$, and the solutions from $(1.4, 0)$ and $(-1, 1)$.
  alt: "The vector field of the damped oscillator and two of its solutions, which spiral into the equilibrium at the origin."
is: [
  lyapunov_stable,
  asymptotically_stable,
  hyperbolic_equilibrium
]
why:
  lyapunov_stable: >-
    The equilibrium $(0, 0)$ of the damped oscillator $\dot{x} = y$, $\dot{y} = -x - y$ is Lyapunov stable, because the energy $E = (x^2 + y^2)/2$ does not increase along solutions: $\dot{E} = x y + y (-x - y) = -y^2 \leq 0$.
    So every solution that starts within $\delta = \varepsilon$ of $(0, 0)$ stays within $\varepsilon$ of $(0, 0)$.
  asymptotically_stable: >-
    The equilibrium $(0, 0)$ of the damped oscillator $\dot{x} = y$, $\dot{y} = -x - y$ is asymptotically stable, because it is Lyapunov stable and every solution converges to it: the eigenvalues of the matrix of the system, $(-1 \pm i \sqrt{3})/2$, have negative real parts.
  hyperbolic_equilibrium: >-
    The equilibrium $(0, 0)$ of the damped oscillator is hyperbolic, because the Jacobian $[0, 1; -1, -1]$ has the eigenvalues $(-1 \pm i \sqrt{3})/2$, whose real parts are $-1/2$.
---
