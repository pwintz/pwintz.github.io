---
title: '$\emptyset$ and $\setdef{1, 2}$'
level: elementary
figure:
  widget: venn
  aspect: 16 / 9
  params:
    show: subset
    sets: { a: [], b: [1, 2] }
    a: [-0.6, 0, 0.7]
    b: [0, 0, 1.75]
    drag: false
  caption: |-
    The empty set $A = \emptyset$ and the set $B = \setdef{1, 2}$ (the disks), and whether $A \subseteq B$.
  alt: "A Venn diagram of the empty set A, a disk with no elements, and B = {1, 2}. A is a subset of B, because A has no element outside B."
is: [
  subset,
  proper_subset
]
is_not: [element_of]
why:
  element_of: >-
    $\emptyset$ is not an element of $\setdef{1, 2}$, because $\emptyset$ is an element only of sets that list it.
  proper_subset: >-
    $\emptyset$ is a proper subset of $\setdef{1, 2}$ because the empty set is a subset and $\emptyset \neq \setdef{1, 2}$.
  subset: >-
    $\emptyset$ is a subset of $\setdef{1, 2}$ because the empty set is a subset of every set.
lean_file: Examples/EmptySetAndSet_1_2
lean:
  subset:
    - name: emptySet_subset_set_1_2
      text: |-
        The theorem says that $\emptyset \subseteq \setdef{1, 2}$.
        Lean needs to know what type the elements have, so `(∅ : Set ℕ)` is the empty set of natural numbers, and $\setdef{1, 2}$ is a set of natural numbers.
  proper_subset:
    - name: emptySet_ssubset_set_1_2
      text: |-
        The theorem says that $\emptyset$ is a proper subset of $\setdef{1, 2}$, because `⊂` means "proper subset" in Lean.
---
