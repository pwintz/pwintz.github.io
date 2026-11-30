---
title: Line Segment
term: line segment
applies_to: geometric figures
synonyms: [segment, '$\overline{AB}$']
levels:
  elementary:
    text: |-
      A _line segment_ is the straight [path](/dictionary/definitions/path-continuous) between two [points](/dictionary/definitions/point), called its endpoints.
      A line segment has a length, and it stops at both of its endpoints.
  high-school:
    text: |-
      Consider two different points $A$ and $B$.
      The _line segment_ $\overline{AB}$ is the [set](/dictionary/definitions/set) of the points of the [line](/dictionary/definitions/line) through $A$ and $B$ that lie between $A$ and $B$, together with $A$ and $B$.
    figure:
      widget: plane
      params:
        x: [-1, 5]
        y: [-1, 3]
        grid: false
        shapes:
          - { segment: [[0, 0.5], [4, 2]] }
          - { point: [0, 0.5], label: A }
          - { point: [4, 2], label: B }
      caption: |-
        The line segment $\overline{AB}$.
      alt: A straight segment between two dots labeled A and B.
  # TODO: Add an interactive diagram for graduate version.
  undergraduate:
    text: |-
      Consider two points $\vect{a}$ and $\vect{b}$ in $\reals^n$.
      The _line segment_ from $\vect{a}$ to $\vect{b}$ is the set

      $$\setdef{(1 - t) \vect{a} + t \vect{b} \suchthat 0 \leq t \leq 1}.$$
properties:
  - |-
    The length of the line segment $\overline{AB}$ is the [distance](/dictionary/definitions/distance) between $A$ and $B$.
  - |-
    The line segment $\overline{AB}$ is the shortest path from $A$ to $B$ in the plane.
  - |-
    A set is [convex](/dictionary/definitions/convex-set) exactly when the set contains the line segment between each pair of its points.
---
