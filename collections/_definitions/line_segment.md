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
      widget: line-segment
      params:
        words: true
        t: 0.4
      alt: "The line segment between two points A and B, the line through A and B, and a point P of that line. A, B, and P can be dragged, and the figure says whether P is between A and B, so that P is on the segment."
  undergraduate:
    text: |-
      Consider two points $\vect{a}$ and $\vect{b}$ in $\reals^n$.
      The _line segment_ from $\vect{a}$ to $\vect{b}$ is the set

      $$\setdef{(1 - t) \vect{a} + t \vect{b} \suchthat 0 \leq t \leq 1}.$$
    figure:
      widget: line-segment
      params:
        a: [0, 0.5]
        b: [3, 2]
        t: 1.4
      alt: "The line segment from a to b in the plane, the line through a and b, and the point p = (1 − t) a + t b of that line. The points a, b, and p can be dragged; the figure works out p from t and says whether 0 ≤ t ≤ 1, so that p is on the segment."
properties:
  - |-
    The length of the line segment $\overline{AB}$ is the [distance](/dictionary/definitions/distance) between $A$ and $B$.
  - |-
    The line segment $\overline{AB}$ is the shortest path from $A$ to $B$ in the plane.
  - |-
    A set is [convex](/dictionary/definitions/convex-set) exactly when the set contains the line segment between each pair of its points.
---
