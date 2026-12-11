---
title: "Disjoint Union: Union of Disjoint Sets vs. Tagged Union"
kind: conflicting
areas: [sets]
summary: >
  "Disjoint [union](/dictionary/definitions/set-union)" can mean an ordinary union of sets that happen to be disjoint, or a construction that tags each element with the set it came from, so that copies of overlapping sets are kept apart.
terms:
  - union_of_disjoint_sets
  - disjoint_union
examples_note: >-
  Each cell is the disjoint union of $A$ and $B$, in the ___ sense.
  In the tagged sense, each element is paired with a tag, $1$ for $A$ or $2$ for $B$.
examples:
  - example: sets_apple_and_banana
  - example: sets_apple_orange_and_orange_banana
    why: >-
      $A$ and $B$ overlap, so their ordinary union $\setdef{\text{apple}, \text{orange}, \text{banana}}$ is not a disjoint union in either sense.
      The tagged disjoint union keeps both copies of orange, so it has $4$ elements.
see_also:
  - union_vs_disjoint_union
  - set_operations
  - types_of_adding
  - types_of_collections
---
## Notes

- When $A$ and $B$ are disjoint, the two meanings agree up to a natural bijection, so many authors use them interchangeably.
- The tagged disjoint [union](/dictionary/definitions/set-union) has $\abs{A} + \abs{B}$ elements, even when $A$ and $B$ overlap.
  For example, $\reals \sqcup \reals$ is two separate copies of the real line.
