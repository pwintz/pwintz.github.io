---
title: 'Appending $4$ to $(1, 2, 3)$ produces $(1, 2, 3, 4)$'
level: elementary
is: [
  append,
  insert
]
is_not: [
  prepend,
  concatenate
]
why:
  insert: >-
    Appending $4$ to $(1, 2, 3)$ is an insertion, because $4$ is inserted as a single element at the end of the list.
  append: >-
    Appending $4$ to $(1, 2, 3)$ is appending, because $4$ is added at the end of the list.
  prepend: >-
    Appending $4$ to $(1, 2, 3)$ is not prepending, because $4$ is added at the end of the list, but prepending adds at the beginning.
  concatenate: >-
    Appending $4$ to $(1, 2, 3)$ is not concatenation, because $4$ is a single element, but concatenation joins two lists; concatenating $(1, 2, 3)$ and $(4)$ gives the same result.
---
