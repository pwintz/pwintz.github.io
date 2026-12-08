---
title: Set Difference
term: set difference
applies_to: sets
synonyms: [$A \setminus B$, relative complement]
levels:
  # elementary:
  #   text: |-
  #     Think of two sets $A$ and $B$.
  #     The _set difference_ $A \setdiff B$ is what is left of $A$ after removing everything that is also in $B$.
  high-school:
    text: |-
      Consider1 two sets $A$ and $B$.
      The _set difference_ $A \setdiff B$ is the set of elements of $A$ that are not in $B$.
    figure:
      widget: venn
      aspect: 16 / 9
      params:
        show: difference
      caption: |-
        Sets $A$ and $B$ (the disks) and the set difference $A \setdiff B$ (shaded). Drag $x$, $A$, and $B$.
      alt: "Two overlapping disks A and B in a rectangle, with the part of A outside B shaded blue, and a draggable point x marked as in or not in the set difference."
    undergraduate:
      text: |-
        Consider two sets $A$ and $B$.
        The _set difference_ of sets $A$ and $B$ is 
        
        $$A \setdiff B = \setdef{x \suchthat x \in A \text{ and } x \notin B}.$$
---
Most texts write the set difference as $A \setminus B$, and some write it as $A - B$.
Readers can choose either one in the [notation settings](/settings/notation/).
