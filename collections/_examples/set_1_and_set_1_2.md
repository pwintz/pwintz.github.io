---
title: '$\setdef{1}$ and $\setdef{1, 2}$'
level: elementary
figure:
  widget: venn
  aspect: 16 / 9
  params:
    show: subset
    sets: { a: [1], b: [1, 2] }
    a: [-0.5, 0, 0.85]
    b: [0, 0, 1.75]
    drag: false
  caption: |-
    The sets $A = \setdef{1}$ and $B = \setdef{1, 2}$ (the disks), and whether $A \subseteq B$.
  alt: "A Venn diagram of A = {1} inside B = {1, 2}, with 1 in both sets and 2 in B only. A is a subset of B, and a proper subset, because 2 is in B but not in A."
is: [
  subset,
  proper_subset
]
is_not: [element_of]
why:
  element_of: >-
    $\setdef{1}$ is not an element of $\setdef{1, 2}$, because the elements of $\setdef{1, 2}$ are $1$ and $2$.
  subset: >-
    $\setdef{1}$ is a subset of $\setdef{1, 2}$, because the only element of $\setdef{1}$, which is $1$, is in $\setdef{1, 2}$.
  proper_subset: >-
    $\setdef{1}$ is a proper subset of $\setdef{1, 2}$, because $\setdef{1}$ is a subset of $\setdef{1, 2}$ and $2$ is in $\setdef{1, 2}$ but not in $\setdef{1}$.
lean_file: Examples/Set_1_AndSet_1_2
lean:
  subset:
    - name: set_1_subset_set_1_2
      text: |-
        The theorem says that $\setdef{1} \subseteq \setdef{1, 2}$, for sets of natural numbers.
  proper_subset:
    - name: set_1_ssubset_set_1_2
      text: |-
        The theorem says that $\setdef{1}$ is a proper subset of $\setdef{1, 2}$, because `⊂` means "proper subset" in Lean.
---
