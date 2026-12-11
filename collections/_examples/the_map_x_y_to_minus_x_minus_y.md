---
title: 'The map $f(x, y) = (-x, -y)$ on $\reals^2$'
level: high-school
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-2.2, 2.2]
    y: [-2.2, 2.2]
    shapes:
      - { polygon: [[0, 0], [0.4, 0], [0.4, 0.8], [1, 0.8], [1, 1.1], [0.4, 1.1], [0.4, 1.5], [1.2, 1.5], [1.2, 1.8], [0, 1.8]], label: F }
      - { polygon: [[0, 0], [0.4, 0], [0.4, 0.8], [1, 0.8], [1, 1.1], [0.4, 1.1], [0.4, 1.5], [1.2, 1.5], [1.2, 1.8], [0, 1.8]], map: [[-1, 0], [0, -1]], color: 1, label: "f(F)" }
  caption: |-
    A shape $F$ (blue) and its image $f(F)$ under $f(x, y) = (-x, -y)$ (orange).
  alt: "A letter F and its image under the map f(x, y) = (-x, -y), which is F turned by half a turn about the origin, not a mirror image."
is: [rotation]
is_not: [
  reflection_geometry,
  reflection_wave
]
why:
  reflection_geometry: >-
    The map $f(x, y) = (-x, -y)$ is not a reflection of the plane, even though $f$ flips the signs of the coordinates, because $f$ is the rotation by $180^{\circ}$ about the origin.
    The only point that $f$ sends to itself is the origin, but a reflection of the plane sends every point of a line to itself.
  rotation: >-
    The map $f(x, y) = (-x, -y)$ is a rotation, because $f$ turns every point of the plane by $180°$ about the origin.
  reflection_wave: >-
    The map $f(x, y) = (-x, -y)$ is not the reflection of a wave, because $f$ moves points of the plane, not a wave that bounces off of a boundary.
---
In $\reals^3$, the map $(x, y, z) \mapsto (-x, -y, -z)$ is also not a reflection, but it does reverse orientation: the map is a reflection composed with a rotation.

Some authors call $f$ a _point reflection_ (a reflection through the origin), but a point reflection is not a reflection across a line or a hyperplane.
