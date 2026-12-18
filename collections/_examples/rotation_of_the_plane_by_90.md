---
title: 'Rotation of the plane by $90°$'
level: high-school
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-2.2, 2.2]
    y: [-2.2, 2.2]
    shapes:
      - { polygon: [[0, 0], [0.4, 0], [0.4, 0.8], [1, 0.8], [1, 1.1], [0.4, 1.1], [0.4, 1.5], [1.2, 1.5], [1.2, 1.8], [0, 1.8]], label: F }
      - { polygon: [[0, 0], [0.4, 0], [0.4, 0.8], [1, 0.8], [1, 1.1], [0.4, 1.1], [0.4, 1.5], [1.2, 1.5], [1.2, 1.8], [0, 1.8]], map: [[0, -1], [1, 0]], color: 1, label: "f(F)" }
  caption: |-
    A shape $F$ (blue) and its rotation by $90°$ (orange).
  alt: "A letter F and its image under the rotation by a quarter turn counterclockwise about the origin."
is: [
  rotation,
  linear_map,
  special_orthogonal_group,
  special_euclidean_group
]
is_not: [
  matrix,
  array
]
why:
  rotation: >-
    The rotation of the plane by $90°$ is a rotation by definition.
  linear_map: >-
    The rotation of the plane by $90°$ is a linear map, because rotating a sum of two vectors gives the sum of the rotated vectors, and rotating a stretched vector gives the stretched rotated vector.
  matrix: >-
    The rotation of the plane by $90°$ is not a matrix, because the rotation is a map that moves points; the matrix $[0, -1; 1, 0]$ only represents the rotation in the standard basis.
  array: >-
    The rotation of the plane by $90°$ is not an array, because the rotation is a map, not a grid of numbers.
  special_orthogonal_group: >-
    The rotation of the plane by $90°$ is in the special orthogonal group $SO(2)$, because its matrix $\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$ satisfies $R\trans R = I$ and $\det R = 1$.
  special_euclidean_group: >-
    The rotation of the plane by $90°$ is in the special Euclidean group $SE(2)$, because it is the map $\vect{x} \mapsto R \vect{x} + \vect{p}$ with the rotation matrix $R$ and $\vect{p} = \vect{0}$.
---
