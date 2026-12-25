---
title: '$\setdef{1, 2}$ and $\setdef{1, 2}$'
level: elementary
figure:
  widget: venn
  aspect: 16 / 9
  params:
    show: subset
    sets: { a: [1, 2], b: [1, 2] }
    a: [0, 0, 1.4]
    b: [0, 0, 1.4]
    drag: false
  caption: |-
    The sets $A = \setdef{1, 2}$ and $B = \setdef{1, 2}$ (one disk, since the sets are equal), and whether $A \subseteq B$.
  alt: "A Venn diagram in which the disks for A = {1, 2} and B = {1, 2} coincide, with 1 and 2 in both sets. A is a subset of B, but not a proper subset, because the sets are equal."
is: [subset]
is_not: [
  proper_subset,
  element_of
]
why:
  subset: >-
    $\setdef{1, 2}$ is a subset of itself, as is every set.
  proper_subset: >-
    $\setdef{1, 2}$ is not a proper subset of itself, because a proper subset must leave out some element.
  element_of: >-
    $\setdef{1, 2}$ is not an element of itself, because its elements are $1$ and $2$.
lean_file: Examples/Set_1_2_AndSet_1_2
lean:
  subset:
    - name: set_1_2_subset_set_1_2
      text: |-
        The theorem says that $\setdef{1, 2} \subseteq \setdef{1, 2}$, for the set of natural numbers $\setdef{1, 2}$.
  proper_subset:
    - name: set_1_2_not_ssubset_set_1_2
      text: |-
        The theorem says that $\setdef{1, 2}$ is not a proper subset of itself, because `⊂` means "proper subset" in Lean.
---
