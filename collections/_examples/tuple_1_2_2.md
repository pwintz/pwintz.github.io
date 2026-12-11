---
title: '$(1, 2, 2)$'
level: high-school
is: [
  collection,
  sequence,
  indexed_family
]
is_not: [
  set,
  multiset
]
why:
  # multiset: >-
  #   Order matters in a sequence: $(1, 2, 2) \neq (2, 1, 2)$, but they are the same multiset.
  # set: >-
  #   $(1, 2, 2)$ is not a set, because its order matters.
  collection: >-
    $(1, 2, 2)$ is a collection, because $(1, 2, 2)$ is a group of objects, the numbers $1$, $2$, and $2$, considered together.
  sequence: >-
    $(1, 2, 2)$ is a sequence of length three, because it lists its terms in order: it is different from $(2, 1, 2)$ and from $(1, 2)$.
  indexed_family: >-
    $(1, 2, 2)$ is an indexed family, because it assigns a term to each index $1$, $2$, and $3$.
---
