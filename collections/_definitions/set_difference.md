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
      Consider two sets $A$ and $B$.
      The _set difference_ $A \setdiff B$ is the set of elements of $A$ that are not in $B$.
    figure:
      widget: venn
      aspect: 16 / 9
      params:
        show: difference
        numbers: [1, 2, 3, 4, 5, 6]
      caption: |-
        Sets $A$ and $B$ (the disks), the set difference $A \setdiff B$ (shaded), and the numbers $1$ to $6$. Drag the numbers, $A$, and $B$.
      alt: "A Venn diagram of two overlapping sets A and B, highlighting the set difference A minus B, with the numbers 1 to 6 placed in A only, in both, in B only, and in neither. The numbers can be moved, and the elements of A, of B, and of A minus B are listed and change to match."
  undergraduate:
    text: |-
      Consider two sets $A$ and $B$.
      The _set difference_ of sets $A$ and $B$ is

      $$A \setdiff B = \setdef{x \suchthat x \in A \text{ and } x \notin B}.$$
---
Most texts write the set difference as $A \setminus B$, and some write it as $A - B$.
Readers can choose either one in the [notation settings](/settings/notation/).
