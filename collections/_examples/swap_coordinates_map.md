---
title: 'Reflecting the plane, $f(x, y) = (y, x)$'
level: high-school
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-0.4, 2.1]
    y: [-0.4, 2.1]
    shapes:
      - { polygon: [[0, 0], [0.4, 0], [0.4, 0.8], [1, 0.8], [1, 1.1], [0.4, 1.1], [0.4, 1.5], [1.2, 1.5], [1.2, 1.8], [0, 1.8]], label: F }
      - { polygon: [[0, 0], [0.4, 0], [0.4, 0.8], [1, 0.8], [1, 1.1], [0.4, 1.1], [0.4, 1.5], [1.2, 1.5], [1.2, 1.8], [0, 1.8]], map: [[0, 1], [1, 0]], color: 1, label: "f(F)" }
  caption: |-
    A shape $F$ (blue) and its image $f(F)$ under $f(x, y) = (y, x)$ (orange).
  alt: "A letter F and its image under the map that swaps the coordinates, which is the mirror image of F across the line y = x."
is: [reflection_geometry]
is_not: [reflection_wave]
values:
  jacobian: 'The matrix $$Df(x, y) = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$$'
  jacobian_determinant: '$\det Df(x, y) = 0 \cdot 0 - 1 \cdot 1 = -1$'
why:
  reflection_geometry: >-
    The map $f(x, y) = (y, x)$ is the reflection across the line $y = x$, because $f$ sends each point on the line $y = x$ to itself and sends each other point to the point at the same distance on the other side of the line.
  jacobian_determinant: >-
    The Jacobian determinant of $f(x, y) = (y, x)$ is $-1$, because $f$ keeps areas the same but flips regions over, which makes the sign negative.
  jacobian: >-
    The Jacobian matrix of $f(x, y) = (y, x)$ is $[0, 1; 1, 0]$, because $\partial f_1/\partial y = 1$, $\partial f_2/\partial x = 1$, and the other two partial derivatives are $0$.
  reflection_wave: >-
    The map $f(x, y) = (y, x)$ is not the reflection of a wave, because $f$ moves points of the plane, not a wave that bounces off of a boundary.
---
