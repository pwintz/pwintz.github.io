---
title: Subset
term: subset
applies_to: pairs of sets
synonyms: [$\subseteq$]
levels:
  elementary:
    text: |-
      A set $A$ is a _subset_ of a set $B$ if everything in $A$ is also in $B$. For example, the set of golden retrievers is a subset of the set of dogs, and dogs are a subset of all animals.
  high-school:
    text: |-
      $A$ is a _subset_ of $B$, written $A \subseteq B$, if every element of $A$ is also an element of $B$.
    figure:
      widget: venn
      aspect: 16 / 9
      params:
        show: subset
        a: [-0.3, 0, 0.9]
        b: [0.2, 0, 1.7]
      caption: |-
        Sets $A$ and $B$ (the disks), and whether $A \subseteq B$. Drag $A$ and $B$.
      alt: "A Venn diagram of a set A inside a set B, so A is a subset of B. The sets can be moved so that some elements of A are not in B, and then A is not a subset of B."
properties:
  - |-
    Every set is a subset of itself, and the [empty set](/dictionary/definitions/empty-set) is a subset of every set.
  - |-
    $A = B$ if and only if $A \subseteq B$ and $B \subseteq A$.
lean_file: Definitions/Subset
lean:
  elementary:
    - name: IsSubsetOf
      text: |-
        `IsSubsetOf A B` says that every element `x` of `A` is an element of `B`, which is what "everything in $A$ is also in $B$" means.
        In Lean, the elements of a set all have the same type, `α`, so $A$ and $B$ are sets of the same kind of object, such as two sets of animals.
        See [this example](/dictionary/examples/1-and-set-1-2).
  high-school:
    - name: isSubsetOf_iff_subset
      mathlib: [Set.Subset]
      text: |-
        Mathlib's `A ⊆ B` is the high school definition: every element of $A$ is an element of $B$.
        The theorem says that the elementary definition is the same as Mathlib's.
        Lean accepts the theorem with the one-word proof `Iff.rfl`, because Mathlib defines `A ⊆ B` by the same condition.
---
The symbol $\subset$ is ambiguous: some authors use it to mean $\subseteq$, and others use it to mean [proper subset](/dictionary/definitions/proper-subset) ($\subsetneq$).
