---
title: Disjoint Sets
term: disjoint
applies_to: sets
levels:
  high-school:
    text: |-
      Consider two sets $A$ and $B$.
      The sets $A$ and $B$ are _disjoint_ if $A$ and $B$ have no elements in common.
    figure:
      widget: venn
      aspect: 16 / 9
      params:
        show: disjoint
        a: [-1.5, 0, 1.2]
        b: [1.5, 0, 1.2]
        numbers: [[1, -2, 0.4], [2, -1.2, -0.5], [3, -0.9, 0.4], [4, 1, 0.3], [5, 1.8, -0.4], [6, 0, 1.4], [7, 3.05, -0.4]]
      alt: "A Venn diagram of the sets A = {1, 2, 3} and B = {4, 5}, with the numbers 6 and 7 in neither set. No number is in both A and B, so A and B are disjoint. The numbers and the sets can be moved, and A and B are not disjoint when a number is in both."
  undergraduate:
    text: |-
      Consider two sets $A$ and $B$.
      The sets $A$ and $B$ are _disjoint_ if their [intersection](/dictionary/definitions/set-intersection) is the [empty set](/dictionary/definitions/empty-set):

      $$A \cap B = \emptyset.$$
    figure:
      widget: venn
      aspect: 16 / 9
      params:
        show: disjoint
        a: [-1.25, 0, 1]
        b: [1.25, 0, 1]
      alt: "A Venn diagram of two sets A and B with no elements in common, so A and B are disjoint. The sets can be moved so that they overlap, and then they are not disjoint."
properties:
  - |-
    The [empty set](/dictionary/definitions/empty-set) is disjoint from every set.
  - |-
    If $A$ and $B$ are disjoint, then every [subset](/dictionary/definitions/subset) of $A$ is disjoint from $B$.
  - |-
    If $A$ and $B$ are disjoint [finite sets](/dictionary/definitions/finite-set), then the number of elements in the [union](/dictionary/definitions/set-union) $A \cup B$ is the number of elements in $A$ plus the number of elements in $B$.
---
Three or more sets are called _pairwise disjoint_ (or _mutually disjoint_) if every two of the sets are disjoint.
This condition is stronger than saying that no element is in all of the sets.
For example, no element is in all three of the sets $\setdef{1, 2}$, $\setdef{2, 3}$, and $\setdef{1, 3}$, but the sets are not pairwise disjoint.

In [probability](/dictionary/definitions/probability), disjoint [events](/dictionary/definitions/event) are called [mutually exclusive](/dictionary/definitions/mutually-exclusive).
