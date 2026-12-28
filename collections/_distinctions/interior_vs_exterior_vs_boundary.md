---
title: Interior vs. Exterior vs. Boundary
kind: siblings
areas: [topology, analysis, geometry]
summary: >
  Given a set in a space, every point of the space falls into exactly one of three parts.
  The interior of a set is the part well inside it, the [exterior](/dictionary/definitions/exterior) is the part well outside it, and the boundary is where the two meet.
  Every point of the space is in exactly one of the three.
relation:
  - context: 'For every subset $A$ of a space $X$, as a union of disjoint sets:'
    relation: '$X = \operatorname{int} A \cup \partial A \cup \operatorname{ext} A$'
terms:
  - interior
  - exterior
  - boundary
  - closure
examples:
  - example: solid_square
  - example: open_unit_interval
  - example: closed_unit_interval
    why: >-
      The closed interval $[0, 1]$ has the same interior, boundary, and exterior as the open interval $(0, 1)$: the two sets differ only in whether they contain their boundary points.
  - example: half_open_unit_interval
  - example: closed_unit_disk
  - example: rationals_as_a_subset_of_reals
  - example: set_x_y_x_squared_plus_y_squared_eq_1
see_also:
  - boundary_vs_edge
  - sphere_vs_ball
---
## Notes

- "Inside" in everyday speech often means "enclosed by."
  A [circle](/dictionary/definitions/circle) encloses a disk, but the circle's interior, as a set, is empty.
- The closure of a set is its interior together with its boundary.
