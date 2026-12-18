---
published: false
title: 'The translation $\vect{x} \mapsto \vect{x} + (2, -1)$ of the plane'
level: undergraduate
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-1, 3.6]
    y: [-1.6, 2.2]
    shapes:
      - { polygon: [[0, 0], [0.4, 0], [0.4, 0.8], [1, 0.8], [1, 1.1], [0.4, 1.1], [0.4, 1.5], [1.2, 1.5], [1.2, 1.8], [0, 1.8]], label: F, label_at: [0, 0.9], label_side: "w" }
      - { polygon: [[2, -1], [2.4, -1], [2.4, -0.2], [3, -0.2], [3, 0.1], [2.4, 0.1], [2.4, 0.5], [3.2, 0.5], [3.2, 0.8], [2, 0.8]], color: 1, label: "f(F)", label_at: [2, -0.1], label_side: "w" }
      - { vector: [[0, 0], [2, -1]], color: 6, label: '(2, -1)', label_side: "sw" }
      - { vector: [x, fx], color: 6 }
      - { point: [0.9, 2], name: x, drag: true, within: [[-0.7, -0.3], [1.3, -0.3], [1.3, 2], [-0.7, 2]], label: '\vect{x}' }
      - { point: x, shift: [2, -1], name: fx, color: 1, label: 'f(\vect{x})' }
  alt: "A letter F and its image under the translation by (2, −1), which moves every point 2 to the right and 1 down without turning the letter, and a point x with its image f(x) = x + (2, −1), which the reader can move by dragging x."
is_not: [special_orthogonal_group]
is: [special_euclidean_group]
why:
  special_orthogonal_group: >-
    The translation $\vect{x} \mapsto \vect{x} + (2, -1)$ is not in the special orthogonal group $SO(2)$, because it moves the origin to $(2, -1)$, so it is not given by multiplying by a matrix.
  special_euclidean_group: >-
    The translation $\vect{x} \mapsto \vect{x} + (2, -1)$ is in the special Euclidean group $SE(2)$, because it is the map $\vect{x} \mapsto R \vect{x} + \vect{p}$ with $R = I$ and $\vect{p} = (2, -1)$.
---
