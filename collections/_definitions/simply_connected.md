---
published: false
title: Simply Connected Space
term: simply connected
applies_to: sets and topological spaces
levels:
  high-school:
    text: |-
      Consider a shape that is in one piece, and loops drawn inside it.
      The shape is _simply connected_ if every such loop can be shrunk to a point without leaving the shape.
    figure:
      widget: connected
      params:
        simply: true
        disks: [[0.16, 1.33], [-1.28, 1.66], [-2.43, 0.74], [-2.43, -0.74], [-1.28, -1.66], [0.16, -1.33], [2.6, -0.4]]
      caption: |-
        A shape made of round pieces, each piece of the shape in its own color, and whether the shape is simply connected.
        Holes are shaded.
        Drag the pieces: pieces that touch, or come close, merge into one piece.
  undergraduate:
    context: topological spaces
    text: |-
      Consider a [path-connected](/dictionary/definitions/path-connected) topological space $X$, and the loops in $X$: [continuous](/dictionary/definitions/continuous) maps $\gamma : [0, 1] \to X$ such that $\gamma(0) = \gamma(1)$.
      The space $X$ is _simply connected_ if every loop can be continuously deformed, within $X$, to a constant loop.
    figure:
      widget: connected
      params:
        simply: true
        disks: [[0.16, 1.33], [-1.28, 1.66], [-2.43, 0.74], [-2.43, -0.74], [-1.28, -1.66], [0.16, -1.33], [2.6, -0.4]]
      caption: |-
        A shape made of round pieces, each piece of the shape in its own color, and whether the shape is simply connected.
        Holes are shaded.
        Drag the pieces: pieces that touch, or come close, merge into one piece.
properties:
  - |-
    Equivalently, $X$ is [path-connected](/dictionary/definitions/path-connected) and its fundamental group is trivial.
  - |-
    A [connected](/dictionary/definitions/connected) open [subset](/dictionary/definitions/subset) of the plane is simply connected if and only if it has no holes: its complement has no [bounded](/dictionary/definitions/bounded) piece.
  - |-
    Having "no holes" does not mean being solid.
    The surface of a [sphere](/dictionary/definitions/sphere) is hollow, but it is simply connected, since every loop on it can slide off to a point.
---
