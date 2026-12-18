---
published: false
title: 'The reflection of the plane across the $x$-axis'
level: undergraduate
description: >-
  The reflection is the map $(x, y) \mapsto (x, -y)$, with the matrix $[1, 0; 0, -1]$.
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-1.2, 2.2]
    y: [-2.2, 2.2]
    shapes:
      - { polygon: [[0, 0], [0.4, 0], [0.4, 0.8], [1, 0.8], [1, 1.1], [0.4, 1.1], [0.4, 1.5], [1.2, 1.5], [1.2, 1.8], [0, 1.8]], label: F }
      - { polygon: [[0, 0], [0.4, 0], [0.4, 0.8], [1, 0.8], [1, 1.1], [0.4, 1.1], [0.4, 1.5], [1.2, 1.5], [1.2, 1.8], [0, 1.8]], map: [[1, 0], [0, -1]], color: 1, label: "f(F)" }
      - { segment: [x, fx], color: 6, dash: true }
      - { point: [1.6, 1.2], name: x, drag: true, label: '\vect{x}' }
      - { point: x, map: [[1, 0], [0, -1]], name: fx, color: 1, label: 'f(\vect{x})' }
  alt: "A letter F and its mirror image across the x-axis, which is flipped upside down, so it cannot be turned back onto F within the plane. A point x and its mirror image f(x), which the reader can move by dragging x."
is_not: [
  special_orthogonal_group,
  special_euclidean_group
]
why:
  special_orthogonal_group: >-
    The reflection of the plane across the $x$-axis is not in the special orthogonal group $SO(2)$, because its matrix is orthogonal but has determinant $-1$.
  special_euclidean_group: >-
    The reflection of the plane across the $x$-axis is not in the special Euclidean group $SE(2)$, because it is the map $\vect{x} \mapsto R \vect{x}$ with $\det R = -1$, so $R$ is not in $SO(2)$.
---
