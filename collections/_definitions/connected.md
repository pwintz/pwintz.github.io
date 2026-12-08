---
title: Connected Space
term: connected
applies_to: sets and topological spaces
levels:
  elementary:
    text: |-
      Think of a shape drawn on paper, which might be made of several separate pieces.
      The shape is _connected_ if it is all in one piece.
    figure:
      widget: connected
      caption: |-
        A shape made of round pieces, each in its own color, and whether the shape is connected.
        Drag the pieces: pieces that touch, or come close, merge into one piece.
      alt: "A shape made of four disks, two of which overlap and form one piece. The disks can be moved so that pieces join or come apart, and a note says whether the shape is all one piece."
  undergraduate:
    context: topological spaces
    text: |-
      Consider a topological space $X$, and the ways to split it into two [open sets](/dictionary/definitions/open-set).
      The space $X$ is _connected_ if $X$ cannot be split into two disjoint, nonempty open sets: there are no open sets $U$ and $V$ such that $U \cup V = X$, $U \cap V = \emptyset$, $U \neq \emptyset$, and $V \neq \emptyset$.
    figure:
      widget: connected
      params:
        components: true
      caption: |-
        A set in the plane made of disks, with each of its components in its own color, and whether the set is connected.
        Drag the disks: two disks that overlap, or come close, are joined by a neck into one component.
      alt: "A set in the plane made of four disks, two of which form one component. The disks can be moved so that components join or come apart, and a note says whether the set is connected or how many components it has."
properties:
  - |-
    The connected [subsets](/dictionary/definitions/subset) of $\reals$ are exactly the intervals.
  - |-
    The image of a connected space under a [continuous](/dictionary/definitions/continuous) map is connected.
    This is the intermediate value theorem in disguise.
---

In graph theory, a [connected graph](/dictionary/definitions/connected-graph) is a graph in which every two vertices are joined by a path, which is a different definition.
