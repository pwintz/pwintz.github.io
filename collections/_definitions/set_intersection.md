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
        numbers: [1, 2, 3, 4, 5, 6]
      caption: |-
        Sets $A$ and $B$ (the disks), their intersection $A \cap B$ (shaded), and the numbers $1$ to $6$. Drag the numbers, $A$, and $B$.
      alt: "A Venn diagram of two overlapping sets A and B, highlighting their intersection, with the numbers 1 to 6 placed in A only, in both, in B only, and in neither. The numbers can be moved, and the elements of A, of B, and of their intersection are listed and change to match."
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
    alt: "A Venn diagram of two sets A and B with no elements in common, so A and B are disjoint. The sets can be moved so that they overlap, and then they are not disjoint."
lean_file: Definitions/SetIntersection
lean:
  high-school:
    - name: intersectionOfSets
      text: |-
        `intersectionOfSets A B` is the set of the elements `x` such that `x ∈ A ∧ x ∈ B`, that is, $x$ is in both $A$ and $B$.
        In Lean, the elements of a set all have the same type, `α`, so $A$ and $B$ are sets of the same kind of object.
  undergraduate:
    - name: inter_eq_set_of_x_in_A_and_x_in_B
      mathlib: [Set.inter]
      text: |-
        Mathlib's `A ∩ B` is the undergraduate definition.
        The theorem says that $A \cap B = \setdef{x \suchthat x \in A \text{ and } x \in B}$, as in the text.
        Lean accepts the theorem with the one-word proof `rfl`, because Mathlib defines `A ∩ B` by the same condition.
    - name: intersectionOfSets_eq_inter
      text: |-
        The theorem says that the high school definition gives the same set as Mathlib's `A ∩ B`.
---

Sets $A$ and $B$ are [_disjoint_](/dictionary/definitions/disjoint-sets) if $A \cap B = \emptyset$.

{% include dictionary-figure.html name="disjoint" %}
