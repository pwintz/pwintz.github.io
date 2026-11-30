---
published: false
title: Ray
term: ray
applies_to: geometric figures
synonyms: [half-line, '$\overrightarrow{AB}$']
levels:
  elementary:
    text: |-
      A _ray_ is a straight path that starts at a point, called its endpoint, and goes on forever in one direction.
  high-school:
    text: |-
      Consider two different points $A$ and $B$.
      The _ray_ $\overrightarrow{AB}$ is the set of the points of the [line](/dictionary/definitions/line) through $A$ and $B$ that are on the same side of $A$ as $B$, together with $A$.
      The ray starts at $A$, passes through $B$, and continues past $B$ without end.
    figure:
      widget: plane
      params:
        x: [-1, 5]
        y: [-1, 3]
        grid: false
        shapes:
          - { segment: [[0, 0.5], [40, 15.5]] }
          - { point: [0, 0.5], label: A }
          - { point: [2, 1.25], label: B }
      caption: |-
        The ray $\overrightarrow{AB}$, which continues past the edge of the picture.
      alt: A straight path that starts at a dot labeled A, passes through a dot labeled B, and continues to the edge of the picture.
  undergraduate:
    text: |-
      Consider a point $\vect{a}$ and a nonzero vector $\vect{v}$ in $\reals^n$.
      The _ray_ from $\vect{a}$ in the direction $\vect{v}$ is the set

      $$\setdef{\vect{a} + t \vect{v} \suchthat t \geq 0}.$$
properties:
  - |-
    The rays $\overrightarrow{AB}$ and $\overrightarrow{BA}$ are different: the first starts at $A$, and the second starts at $B$.
  - |-
    An [angle](/dictionary/definitions/angle-geometric-figure) is formed by two rays with the same endpoint, called the vertex of the angle.
  - |-
    A point $A$ on a [line](/dictionary/definitions/line) splits the line into two rays that start at $A$ and point in opposite directions.
---
