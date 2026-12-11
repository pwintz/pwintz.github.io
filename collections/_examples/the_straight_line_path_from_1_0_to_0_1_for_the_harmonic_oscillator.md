---
published: false
title: 'The straight-line path $\gamma(s) = (1 - s, s)$, for $s \in [0, 1]$, compared with the harmonic oscillator $\dot{x} = y$, $\dot{y} = -x$'
level: undergraduate
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-1.6, 1.6]
    y: [-1.6, 1.6]
    field: ["y", "-x"]
    shapes:
      - { segment: [[1, 0], [0, 1]], color: 1, label: "\\gamma" }
      - { point: [1, 0], color: 1 }
      - { point: [0, 1], color: 1 }
  caption: |-
    The path $\gamma$ from $(1, 0)$ to $(0, 1)$ (orange), with the vector field $(y, -x)$ of the harmonic oscillator.
  alt: "The vector field of the harmonic oscillator, which circles the origin clockwise, and the straight line segment from (1, 0) to (0, 1), which cuts across it."
is: [path_continuous]
is_not: [
  trajectory,
  orbit,
  flow
]
why:
  path_continuous: >-
    The straight line $\gamma(s) = (1 - s, s)$ is a path from $(1, 0)$ to $(0, 1)$, because $\gamma$ is continuous on $[0, 1]$.
  trajectory: >-
    The straight line $\gamma(s) = (1 - s, s)$ is not a trajectory of the harmonic oscillator, because $\gamma^{\prime}(s) = (-1, 1)$, whereas the harmonic oscillator requires the velocity $(y, -x) = (s, s - 1)$ at the point $(1 - s, s)$.
  orbit: >-
    The straight line $\gamma(s) = (1 - s, s)$ is not an orbit of the harmonic oscillator, because the orbit of $(1, 0)$ is the unit circle, and the straight line leaves the circle between $(1, 0)$ and $(0, 1)$.
  flow: >-
    The straight line $\gamma(s) = (1 - s, s)$ is not the flow of the harmonic oscillator, because the flow is a function of a time and an initial state, which gives the state at that time, but $\gamma$ is a function of one number $s$.
---
