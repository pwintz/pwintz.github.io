---
title: 'The map $f(x, y) = (x, -y)$ on $\reals^2$'
level: high-school
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-2.2, 2.2]
    y: [-2.2, 2.2]
    shapes:
      - { polygon: [[0, 0], [0.4, 0], [0.4, 0.8], [1, 0.8], [1, 1.1], [0.4, 1.1], [0.4, 1.5], [1.2, 1.5], [1.2, 1.8], [0, 1.8]], label: F }
      - { polygon: [[0, 0], [0.4, 0], [0.4, 0.8], [1, 0.8], [1, 1.1], [0.4, 1.1], [0.4, 1.5], [1.2, 1.5], [1.2, 1.8], [0, 1.8]], map: [[1, 0], [0, -1]], color: 1, label: "f(F)" }
  caption: |-
    A shape $F$ (blue) and its image $f(F)$ under $f(x, y) = (x, -y)$ (orange).
  alt: "A letter F and its image under the map f(x, y) = (x, -y), which is the mirror image of F across the x-axis."
is: [reflection_geometry]
is_not: [
  reflection_wave,
  rotation
]
why:
  reflection_geometry: >-
    The map $f(x, y) = (x, -y)$ is the reflection across the $x$-axis, because $f$ sends each point on the $x$-axis to itself and sends each other point to the point at the same distance on the other side of the $x$-axis.
  rotation: >-
    The map $f(x, y) = (x, -y)$ is not a rotation, because $f$ flips the plane: $f$ reverses the counterclockwise order of the points $(1, 0)$, $(0, 1)$, and $(-1, 0)$ to the clockwise order of $(1, 0)$, $(0, -1)$, and $(-1, 0)$.
  reflection_wave: >-
    The map $f(x, y) = (x, -y)$ is not the reflection of a wave, because $f$ moves points of the plane, not a wave that bounces off of a boundary.
---
