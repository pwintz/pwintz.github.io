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
lean_file: Definitions/SetUnion
lean:
  high-school:
    - name: unionOfSets
      text: |-
        `unionOfSets A B` is the set of the elements `x` such that `x ∈ A ∨ x ∈ B`.
        In Lean, `∨` is the inclusive "or", so an element of both $A$ and $B$ is in the union, as in the text.
        In Lean, the elements of a set all have the same type, `α`, so $A$ and $B$ are sets of the same kind of object.
  undergraduate:
    - name: union_eq_set_of_x_in_A_or_x_in_B
      mathlib: [Set.union]
      text: |-
        Mathlib's `A ∪ B` is the undergraduate definition.
        The theorem says that $A \cup B = \setdef{x \suchthat x \in A \text{ or } x \in B}$, as in the text.
        Lean accepts the theorem with the one-word proof `rfl`, because Mathlib defines `A ∪ B` by the same condition.
    - name: unionOfSets_eq_union
      text: |-
        The theorem says that the high school definition gives the same set as Mathlib's `A ∪ B`.
    - name: unionOfFamily
      text: |-
        `unionOfFamily A` is the union of the family $\family{A_i}_{i \in I}$: the set of the elements `x` such that `x ∈ A (i)` for some `i` in `I`.
        Lean writes the family as a function `A` that gives a set `A (i)` for each index `i`, and the index set $I$ is a type.
    - name: unionOfFamily_eq_iUnion
      mathlib: [Set.iUnion]
      text: |-
        The theorem says that `unionOfFamily A` is Mathlib's union of the family, written `⋃ i : I, A (i)`.
    - name: union_eq_unionOfFamily_of_two_sets
      text: |-
        The theorem says that the union of two sets is a special case of the union of a family.
        The family has one set for each of the two elements of `Bool`: `fun i : Bool ↦ if i then A else B` gives $A$ for `true` and $B$ for `false`.
---
