---
title: '$A = \setdef{\text{apple}}$ and $B = \setdef{\text{banana}}$'
level: high-school
figure:
  widget: venn
  aspect: 16 / 9
  params:
    show: [union, disjoint]
    sets: { a: [apple], b: [banana] }
    a: [-1.25, 0, 1]
    b: [1.25, 0, 1]
    drag: false
  caption: |-
    The disjoint sets $A = \setdef{\text{apple}}$ and $B = \setdef{\text{banana}}$ (the disks), and their union (shaded) or whether they are disjoint, chosen with the buttons.
  alt: "A Venn diagram of A = {apple} and B = {banana}, two disks that do not overlap, with apple in A and banana in B. Buttons choose whether the union {apple, banana} is highlighted and listed, or whether A and B are disjoint, which they are."
is: [disjoint_sets]
values:
  set_union: '$A \cup B = \setdef{\text{apple}, \text{banana}}$'
  union_of_disjoint_sets: '$A \cup B = \setdef{\text{apple}, \text{banana}}$'
  disjoint_union: '$A \sqcup B = \setdef{(1, \text{apple}), (2, \text{banana})}$'
why:
  disjoint_sets: >-
    The sets $A = \setdef{\text{apple}}$ and $B = \setdef{\text{banana}}$ are disjoint, because $A$ and $B$ have no elements in common.
  disjoint_union: >-
    The disjoint union of $A = \setdef{\text{apple}}$ and $B = \setdef{\text{banana}}$ is $\setdef{(1, \text{apple}), (2, \text{banana})}$, because each element is tagged with $1$ (from $A$) or $2$ (from $B$).
    The result is usually identified with $\setdef{\text{apple}, \text{banana}}$.
  union_of_disjoint_sets: >-
    The union of $A = \setdef{\text{apple}}$ and $B = \setdef{\text{banana}}$ is a union of disjoint sets, because $A$ and $B$ have no element in common.
    The tagged disjoint union of $A$ and $B$ is usually identified with this union.
  set_union: >-
    The union of $A = \setdef{\text{apple}}$ and $B = \setdef{\text{banana}}$ is $\setdef{\text{apple}, \text{banana}}$, because the union contains each element of either set.
lean_file: Examples/SetsAppleAndBanana
lean:
  example:
    - name: Fruit
      text: |-
        `Fruit` is a type with exactly three elements, `apple`, `orange`, and `banana`, which are different from each other.
        The sets $A$ and $B$ are sets of fruit, so in Lean their elements have the type `Fruit`.
  set_union:
    - name: union_of_set_apple_and_set_banana
      text: |-
        The theorem says that $A \cup B = \setdef{\text{apple}, \text{banana}}$ for $A = \setdef{\text{apple}}$ and $B = \setdef{\text{banana}}$.
---
