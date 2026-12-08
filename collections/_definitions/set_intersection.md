---
title: Intersection of Sets
term: intersection
applies_to: sets
synonyms: [$\cap$]
levels:
  # elementary:
  #   text: |-
  #     Think of two sets, like the all the students who play soccer and all the students who play piano.
  #     The _intersection_ of the two sets is the set of things that are in both of them.
  high-school:
    text: |-
      Consider two sets $A$ and $B$.
      The _intersection_ of $A$ and $B$, written $A \cap B$, is the set of every element that is in both $A$ and $B$.
    figure:
      widget: venn
      aspect: 16 / 9
      params:
        show: intersection
      caption: |-
        Sets $A$ and $B$ (the disks) and their intersection $A \cap B$ (shaded). Drag $x$, $A$, and $B$.
      alt: "Two overlapping disks A and B in a rectangle, with only the lens where they overlap shaded blue, and a draggable point x marked as in or not in the intersection."
  undergraduate:
    text: |-
      Consider two sets $A$ and $B$.
      The _intersection_ of sets $A$ and $B$ is 
      
      $$A \cap B = \setdef{x \suchthat x \in A \text{ and } x \in B}.$$
      
figures:
  disjoint:
    widget: venn
    aspect: 16 / 9
    params:
      show: disjoint
      a: [-1.25, 0, 1]
      b: [1.25, 0, 1]
    caption: |-
      Sets $A$ and $B$ (the disks), and whether $A$ and $B$ are disjoint. Drag $A$ and $B$.
    alt: "Two disks A and B in a rectangle, apart from each other, which can be dragged so that they overlap, with the overlap shaded in vermillion."
---

Sets $A$ and $B$ are _disjoint_ if $A \cap B = \emptyset$.

{% include dictionary-figure.html name="disjoint" %}
