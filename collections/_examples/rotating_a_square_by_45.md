---
title: 'Rotating a square by $45^\circ$ about its center'
level: elementary
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-1.8, 1.8]
    y: [-1.8, 1.8]
    grid: false
    spin: 45
    shapes:
      - { polygon: [[-1, -1], [1, -1], [1, 1], [-1, 1]] }
      - { polygon: [[-1, -1], [1, -1], [1, 1], [-1, 1]], color: 1, fill: false, dash: true, spin: true }
  caption: |-
    A square (blue) and its rotation by $45°$ about its center (orange, dashed).
  alt: "A square and a copy of it that rotates an eighth of a turn about the center, over and over, ending with its corners pointing up, down, left, and right."
is_not: [
  geometric_symmetry,
  automorphism
]
why:
  geometric_symmetry: >-
    Rotating a square by $45^\circ$ about its center is not a symmetry of the square, because the rotated square does not land on the original square.
  automorphism: >-
    Rotating a square by $45^\circ$ about its center is not an automorphism of the square, because the rotation does not map the square onto itself.
---
