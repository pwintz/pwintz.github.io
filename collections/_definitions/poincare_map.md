---
published: false
title: Poincaré Map
term: Poincaré map
applies_to: dynamical systems
synonyms: [first return map, first recurrence map, '$P$']
levels:
  undergraduate:
    context: ordinary differential equations
    text: |-
      Consider a dynamical system $\dot{x} = f(x)$ on $\reals^n$, with a [periodic orbit](/dictionary/definitions/periodic-orbit) $\gamma$, and a surface $\Sigma$ of dimension $n - 1$, called a _Poincaré section_, that crosses $\gamma$ at a point $x^{\ast}$ without being tangent to $\gamma$.
      The _Poincaré map_ of the system on $\Sigma$ is the map $P$ that sends each point $x$ of $\Sigma$ near $x^{\ast}$ to the point where the solution from $x$ next crosses $\Sigma$:

      $$P(x) = \varphi(\tau(x), x),$$

      where $\varphi(t, x)$ is the solution at time $t$ that starts at $x$, and $\tau(x) > 0$ is the first time when that solution returns to $\Sigma$.
    # TODO: Change the figure in the following ways:
    # - Add animation. 
    # - Add a key to label \Sigma, \gamma, and \phi. 
    # - Allow dragging x_0 and \Sigma. 
    # - Give a few options for vector fields.
    # - Show a conclusion box at the bottom that shows if \gamma is asymptotically stable.
    figure:
      widget: plane
      aspect: 1 / 1
      params:
        x: [-1.5, 1.8]
        y: [-1.5, 1.5]
        field: ["x (1 - x^2 - y^2) / 10 - y", "y (1 - x^2 - y^2) / 10 + x"]
        shapes:
          - { circle: [0, 0, 1], color: 2, dash: true, label: '\gamma', label_at: [-0.78, 0.78] }
          - { trajectory: [0.2, 0], t: 25.1, color: 0 }
          - { segment: [[0, 0], [1.7, 0]], color: 1, label: '\Sigma', label_at: [1.62, 0.14] }
          - { point: [0.2, 0], color: 1, label: 'x_0', label_side: n }
          - { point: [0.357, 0], color: 1, label: 'x_1', label_side: s }
          - { point: [0.583, 0], color: 1, label: 'x_2', label_side: n }
          - { point: [0.802, 0], color: 1 }
          - { point: [0.929, 0], color: 1 }
      caption: |-
        The vector field of $\dot{r} = r (1 - r^2) / 10$, $\dot{\theta} = 1$, with its periodic orbit $\gamma$, the circle $r = 1$ (green, dashed), the Poincaré section $\Sigma$ (orange), and a solution (blue) that crosses $\Sigma$ at $x_0$, $x_1 = P(x_0)$, $x_2 = P(x_1)$, and so on.
      alt: "A vector field in the plane whose solutions spiral out toward the unit circle, a periodic orbit. A segment along the positive x-axis is the Poincaré section. One solution starts at x_0 = 0.2 and crosses the section at x_1, x_2, and further points that approach the periodic orbit."
properties:
  # TODO: Link "fixed point", continuous-time system, discrete-time system, dimension (of a manifold), and section.
  - |-
    The point $x^{\ast}$ where $\gamma$ crosses $\Sigma$ is a [fixed point](/dictionary/definitions/fixed-point) of the Poincaré map: $P(x^{\ast}) = x^{\ast}$.
    Each [periodic orbit](/dictionary/definitions/periodic-orbit) that crosses $\Sigma$ once corresponds to a fixed point of $P$.
  - |-
    If every eigenvalue of the [Jacobian](/dictionary/definitions/jacobian) matrix of $P$ at $x^{\ast}$ has absolute value less than $1$, then the [periodic orbit](/dictionary/definitions/periodic-orbit) $\gamma$ is [asymptotically stable](/dictionary/definitions/asymptotically-stable).
    These [eigenvalues](/dictionary/definitions/eigenvalue) are the _Floquet multipliers_ of $\gamma$, other than the multiplier $1$ along $\gamma$.
  - |-
    The Poincaré map turns a continuous-time system in $\reals^n$ into a discrete-time system $x_{k + 1} = P(x_k)$ in a space of dimension $n - 1$.
    For example, see [the Poincaré map of $\dot{r} = r (1 - r^2) / 10$, $\dot{\theta} = 1$ on the positive $x$-axis](/dictionary/examples/the-poincare-map-of-rdot-eq-r-1-minus-r-2-over-10).
---
For a system $\dot{x} = f(t, x)$ whose right side is [periodic](/dictionary/definitions/periodic) in $t$ with period $T$, the map that sends $x(0)$ to $x(T)$, called the _stroboscopic map_ or _time-$T$ map_, is also often called the Poincaré map; it is the Poincaré map of the system on the section $t = 0$ in the extended state space of the points $(t, x)$, with $t$ taken modulo $T$.
