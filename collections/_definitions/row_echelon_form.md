---
title: Row Echelon Form
term: row echelon form
applies_to: matrices
synonyms: [REF, echelon form]
levels:
  high-school:
    text: |-
      Consider a [matrix](/dictionary/definitions/matrix) $A$.
      The matrix $A$ is in _row echelon form_ (REF) if $A$ satisfies both of the following conditions:

      1. Every zero row is at the bottom (below every nonzero row).
      2. The [leading entry](/dictionary/definitions/leading-entry) of each nonzero row is to the right of the leading entry of the row above it.

      A _zero row_ is a row whose entries are all zero.
properties:
  - |-
    In a matrix in row echelon form, every entry below a [leading entry](/dictionary/definitions/leading-entry) is $0$.
  - |-
    If row operations bring a matrix $A$ to a matrix in row echelon form, that matrix is called _a_ row echelon form of $A$.
    The row echelon forms of $A$ are not unique, but the positions of their leading entries, the [pivot](/dictionary/definitions/pivot) positions of $A$, are the same for every row echelon form of $A$.
  - |-
    The number of nonzero rows of a row echelon form of $A$ is the [rank](/dictionary/definitions/matrix-rank) of $A$.
---
A matrix in row echelon form whose leading entries are each $1$ and have only zeros above them is in [reduced row echelon form](/dictionary/definitions/reduced-row-echelon-form).

Some books also require that each [leading entry](/dictionary/definitions/leading-entry) in a row echelon form be $1$.

To practice, see the [REF/RREF study tool](/tools/rref_study_tool/) and the [Gaussian elimination practice tool](/tools/gaussian_elimination_practice/).
