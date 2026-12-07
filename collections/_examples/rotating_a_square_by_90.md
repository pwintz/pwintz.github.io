---
title: 'Rotating a square by $90^\circ$ about its center'
level: high-school
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-1.8, 1.8]
    y: [-1.8, 1.8]
    grid: false
    spin: 90
    shapes:
      - { polygon: [[-1, -1], [1, -1], [1, 1], [-1, 1]] }
      - { polygon: [[-1, -1], [1, -1], [1, 1], [-1, 1]], color: 1, fill: false, dash: true, spin: true }
      - { point: [1, 1] }
      - { point: [1, 1], color: 1, spin: true }
  caption: |-
    A square (blue) and its rotation by $90°$ about its center (orange, dashed).
  alt: "A square, and a dashed copy of it that turns a quarter turn about the center, over and over, and lands exactly on the original."
is: [automorphism]
---
