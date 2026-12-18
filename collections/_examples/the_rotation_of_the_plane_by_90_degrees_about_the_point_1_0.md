---
published: false
title: 'The rotation of the plane by $90°$ counterclockwise about the point $(1, 0)$'
level: undergraduate
description: >-
  The rotation is the map $\vect{x} \mapsto R (\vect{x} - \vect{c}) + \vect{c} = R \vect{x} + (1, -1)$, where $\vect{c} = (1, 0)$ and $R = [0, -1; 1, 0]$ is the rotation matrix by $90°$.
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-1.4, 2]
    y: [-1.4, 2]
    shapes:
      - { polygon: [[0, 0], [0.4, 0], [0.4, 0.8], [1, 0.8], [1, 1.1], [0.4, 1.1], [0.4, 1.5], [1.2, 1.5], [1.2, 1.8], [0, 1.8]], label: F }
      - { polygon: [[1, -1], [1, -0.6], [0.2, -0.6], [0.2, 0], [-0.1, 0], [-0.1, -0.6], [-0.5, -0.6], [-0.5, 0.2], [-0.8, 0.2], [-0.8, -1]], color: 1, label: "f(F)" }
      - { segment: [c, x], color: 6, dash: true }
      - { segment: [c, fx], color: 6, dash: true }
      - { point: [1, 0], name: c, label: '\vect{c}', label_side: "e" }
      - { point: [1.7, 1.3], name: x, drag: true, within: [[-0.1, -0.7], [1.7, -0.7], [1.7, 1.7], [-0.1, 1.7]], label: '\vect{x}' }
      - { point: x, map: [[0, -1], [1, 0]], shift: [1, -1], name: fx, color: 1, label: 'f(\vect{x})' }
  alt: "A letter F and its image under the rotation by a quarter turn counterclockwise about the point c = (1, 0), and a point x with its image f(x), a quarter turn about c from x, which the reader can move by dragging x."
is: [special_euclidean_group]
is_not: [special_orthogonal_group]
why:
  special_orthogonal_group: >-
    The rotation of the plane by $90°$ about $(1, 0)$ is not in the special orthogonal group $SO(2)$, because it moves the origin to $(1, -1)$, so it is not given by multiplying by a matrix.
  special_euclidean_group: >-
    The rotation of the plane by $90°$ about $(1, 0)$ is in the special Euclidean group $SE(2)$, because it is the map $\vect{x} \mapsto R \vect{x} + \vect{p}$ with the rotation matrix $R$ by $90°$ and $\vect{p} = (1, -1)$.
---
