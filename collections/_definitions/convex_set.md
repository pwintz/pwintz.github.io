---
title: Convex Set
term: convex set
applies_to: subsets of a vector space
levels:
  high-school:
    text: |-
      Consider a set $C$ of points in the plane or in space.
      The set $C$ is _convex_ if, for every two points of $C$, the [line segment](/dictionary/definitions/line-segment) between them lies in $C$.
    figure:
      widget: convex-set
      alt: "A polygon C in the plane, whose corners can be dragged to reshape it, and two points x and y of C, which can be dragged within C, with the line segment between them. The parts of the segment outside C are marked. A verdict says whether C is convex and, if C is not convex, whether this segment leaves C."
  undergraduate:
    text: |-
      Consider a set $C$ in a real [vector space](/dictionary/definitions/vector-space).
      The set $C$ is _convex_ if, for all $x, y \in C$ and every $\lambda \in [0, 1]$,

      $$\lambda x + (1 - \lambda) y \in C.$$
    figure:
      widget: convex-set
      params:
        lambda: true
      alt: "A polygon C in the plane, whose corners can be dragged to reshape it, two points x and y of C, which can be dragged within C, and the line segment between them, with its parts outside C marked. A slider sets λ from 0 to 1, which moves the point λx + (1 − λ)y along the segment from y to x; a box works it out and says whether it is in C. A verdict says whether C is convex."
properties:
  - |-
    Every [intersection](/dictionary/definitions/set-intersection) of convex sets is convex, but a [union](/dictionary/definitions/set-union) of convex sets need not be.
---
