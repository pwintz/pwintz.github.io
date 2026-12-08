---
published: false
title: Similar Matrices
term: similar (matrices)
applies_to: square matrices
synonyms: ['$A \sim B$']
levels:
  undergraduate:
    text: |-
      Two $n \times n$ matrices $A$ and $B$ are _similar_ if there is an [invertible](/dictionary/definitions/invertible-matrix) $n \times n$ matrix $P$ such that

      $$B = P\invs A P.$$
properties:
  - |-
    Two matrices are similar exactly when they represent the same [linear map](/dictionary/definitions/linear-map) from a [vector space](/dictionary/definitions/vector-space) to itself, in two bases.
    The columns of $P$ are the vectors of the new basis, written in the old basis.
  - |-
    Similar matrices have the same [eigenvalues](/dictionary/definitions/eigenvalue) (with the same multiplicities), the same characteristic [polynomial](/dictionary/definitions/polynomial), the same trace, the same [determinant](/dictionary/definitions/determinant), and the same rank.
  - |-
    Two complex matrices are similar exactly when they have the same [Jordan normal form](/dictionary/definitions/jordan-normal-form), up to the order of the Jordan blocks.
  - |-
    Similarity is an [equivalence relation](/dictionary/definitions/equivalence-relation) on the $n \times n$ matrices.
---
