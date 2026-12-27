---
title: '$A = \setdef{\text{apple}, \text{orange}}$ and $B = \setdef{\text{orange}, \text{banana}}$'
level: high-school
figure:
  widget: venn
  aspect: 16 / 9
  params:
    show: [union, intersection, difference]
    sets: { a: [apple, orange], b: [orange, banana] }
    drag: false
  caption: |-
    The sets $A = \setdef{\text{apple}, \text{orange}}$ and $B = \setdef{\text{orange}, \text{banana}}$ (the disks), and their union, intersection, or set difference (shaded), chosen with the buttons.
  alt: "A Venn diagram of A = {apple, orange} and B = {orange, banana}, with apple in A only, orange in both sets, and banana in B only. Buttons choose whether the union {apple, orange, banana}, the intersection {orange}, or the set difference A minus B = {apple} is highlighted and listed."
is_not: [disjoint_sets]
values:
  set_union: '$A \cup B = \setdef{\text{apple}, \text{orange}, \text{banana}}$'
  set_intersection: '$A \cap B = \setdef{\text{orange}}$'
  union_of_disjoint_sets: 'None'
  disjoint_union: '$A \sqcup B = \setdef{(1, \text{apple}), (1, \text{orange}), (2, \text{orange}), (2, \text{banana})}$'
why:
  disjoint_sets: >-
    The sets $A = \setdef{\text{apple}, \text{orange}}$ and $B = \setdef{\text{orange}, \text{banana}}$ are not disjoint, because orange is in both $A$ and $B$.
  union_of_disjoint_sets: >-
    The union of $A = \setdef{\text{apple}, \text{orange}}$ and $B = \setdef{\text{orange}, \text{banana}}$ is not a union of disjoint sets, because $A$ and $B$ overlap.
  disjoint_union: >-
    The tagged disjoint union keeps both copies of orange, so it has $4$ elements.
lean_file: Examples/SetsAppleOrangeAndOrangeBanana
lean:
  example:
    - name: Fruit
      text: |-
        `Fruit` is a type with exactly three elements, `apple`, `orange`, and `banana`, which are different from each other.
        The sets $A$ and $B$ are sets of fruit, so in Lean their elements have the type `Fruit`.
  set_union:
    - name: union_of_apple_orange_and_orange_banana
      text: |-
        The theorem says that $A \cup B = \setdef{\text{apple}, \text{orange}, \text{banana}}$ for $A = \setdef{\text{apple}, \text{orange}}$ and $B = \setdef{\text{orange}, \text{banana}}$.
        The union contains orange once, because a set does not list an element twice.
  set_intersection:
    - name: intersection_of_apple_orange_and_orange_banana
      text: |-
        The theorem says that $A \cap B = \setdef{\text{orange}}$: orange is the only fruit in both $A$ and $B$.
---
