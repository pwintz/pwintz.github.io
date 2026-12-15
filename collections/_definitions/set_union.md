---
title: Union of Sets
term: union
applies_to: sets
synonyms: [$\cup$]
levels:
  # elementary:
  #   text: |-
  #     Think of two sets, like the toys in two boxes.
  #     The _union_ of the two sets is one set that contains everything from either set.
  high-school:
    text: |-
      Consider two sets $A$ and $B$.
      The _union_ of $A$ and $B$, written $A \cup B$, is the set of every element that is in $A$, in $B$, or in both.
    figure:
      widget: venn
      aspect: 16 / 9
      params:
        show: union
        numbers: [1, 2, 3, 4, 5, 6]
      caption: |-
        Sets $A$ and $B$ (the disks), their union $A \cup B$ (shaded), and the numbers $1$ to $6$. Drag the numbers, $A$, and $B$.
      alt: "A Venn diagram of two overlapping sets A and B, highlighting their union, with the numbers 1 to 6 placed in A only, in both, in B only, and in neither. The numbers can be moved, and the elements of A, of B, and of their union are listed and change to match."
  undergraduate:
    text: |-
      Consider two sets $A$ and $B$.
      The _union_ of sets $A$ and $B$ is 
      
      $$A \cup B = \setdef{x \suchthat x \in A \text{ or } x \in B}.$$

      More generally, the union of a family of sets $\family{A_i}_{i \in I}$ is the set of all $x$ such that $x \in A_i$ for some $i \in I$.
---
