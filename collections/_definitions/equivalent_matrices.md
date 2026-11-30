---
published: false
title: Equivalent Matrices
term: equivalent (matrices)
applies_to: matrices
levels:
  undergraduate:
    text: |-
      Two $m \times n$ matrices $A$ and $B$ are _equivalent_ if there are an [invertible](/dictionary/definitions/invertible-matrix) $m \times m$ matrix $Q$ and an invertible $n \times n$ matrix $P$ such that

      $$B = Q A P.$$
properties:
  - |-
    Two matrices are equivalent exactly when they represent the same [linear map](/dictionary/definitions/linear-map) from one [vector space](/dictionary/definitions/vector-space) to another, with the bases of the two spaces chosen separately.
  - |-
    Two $m \times n$ matrices are equivalent exactly when they have the same rank.
  - |-
    Each $m \times n$ matrix of rank $r$ is equivalent to the matrix with $1$ in the first $r$ diagonal entries and $0$ in every other entry.
  - |-
    Two matrices are _row equivalent_ when $B = Q A$ for an [invertible](/dictionary/definitions/invertible-matrix) $Q$, which is equivalence with $P = I$.
    Row equivalent matrices are equivalent, but equivalent matrices need not be row equivalent.
  - |-
    Matrix equivalence is an [equivalence relation](/dictionary/definitions/equivalence-relation) on the $m \times n$ matrices.
---
"Equivalent" is used for many different [equivalence relations](/dictionary/definitions/equivalence-relation), so "equivalent matrices" sometimes means row equivalent matrices.
