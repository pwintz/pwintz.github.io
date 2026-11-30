---
title: Line
term: line
applies_to: geometric figures
synonyms: [straight line, '$\overleftrightarrow{AB}$']
levels:
  elementary:
    text: |-
      A _line_ is a straight path that goes on forever in both directions.
  high-school:
    text: |-
      Consider two different points $A$ and $B$.
      The _line_ $\overleftrightarrow{AB}$ is the straight path through $A$ and $B$ that continues without end past $A$ and past $B$.
    figure:
      widget: plane
      params:
        x: [-1, 5]
        y: [-1, 3]
        grid: false
        shapes:
          - { line: [[0, 0.5], [4, 1.5]] }
          - { point: [0, 0.5], label: A }
          - { point: [2, 1.25], label: B }
      caption: |-
        The line $\overleftrightarrow{AB}$, which continues past both edges of the picture.
      alt: A straight line through two dots labeled A and B that reaches both edges of the picture.
  undergraduate:
    text: |-
      Consider a point $\vect{a}$ and a nonzero vector $\vect{v}$ in $\reals^n$.
      The _line_ through $\vect{a}$ in the direction $\vect{v}$ is the set

      $$\setdef{\vect{a} + t \vect{v} \suchthat t \in \reals}.$$
properties:
  - |-
    Through two different points there is exactly one line.
  - |-
    In the plane, a line is the set of solutions $(x, y)$ of an equation $a x + b y = c$ such that $a$ and $b$ are not both $0$.
  - |-
    A line has no endpoints and no length.
---
In everyday speech, and in some geometry books, "line" also means a [line segment](/dictionary/definitions/line-segment), as in "draw a line from $A$ to $B$."
In Euclid's _Elements_, a "line" is a curve, and a "straight line" is what is now called a line segment that can be extended.
