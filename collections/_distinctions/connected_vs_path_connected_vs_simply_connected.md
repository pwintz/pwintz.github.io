---
title: Connected vs. Path-Connected vs. Simply Connected
kind: hierarchy
areas: [topology, analysis]
summary: >
  [Topology](/dictionary/definitions/topology) has several ways to say that a space is "in one piece," and some also rule out holes.
  A [connected](/dictionary/definitions/connected) space is in one piece.
  A [path-connected](/dictionary/definitions/path-connected) space is in one piece that you can travel across along a path.
  A [simply connected](/dictionary/definitions/simply-connected) space is path-connected and has no holes that a loop can wrap around.
relation: >
  simply connected ⊂ path-connected ⊂ connected
figure:
  widget: connected
  params:
    simply: true
    disks: [[0.16, 1.33], [-1.28, 1.66], [-2.43, 0.74], [-2.43, -0.74], [-1.28, -1.66], [0.16, -1.33], [2.6, -0.4]]
  caption: |-
    A shape made of round pieces, each piece of the shape in its own color, and whether the shape is connected and whether it is simply connected.
    Holes are shaded.
    Drag the pieces: pieces that touch, or come close, merge into one piece.
  alt: "A set in the plane made of overlapping disks that form a ring with a gap, and a separate disk. The separate disk can be moved into the gap, which closes the ring around a hole. A note says whether the set is connected and whether it is simply connected."
terms:
  - connected
  - path_connected
  - simply_connected
examples:
  - example: closed_unit_disk
  - example: the_unit_sphere_x_squared_plus_y_squared_plus_z_squared_eq_1
  - example: annulus
  - example: surface_of_a_donut
  - example: the_unit_circle_x_squared_plus_y_squared_eq_1
  - example: two_intervals
  - example: topologist_sine_curve
see_also:
  - types_of_compactness
  - sphere_vs_ball
---
