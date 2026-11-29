---
title: Reduced Row Echelon Form
term: reduced row echelon form
applies_to: matrices
synonyms: [RREF, row canonical form]
levels:
  high-school:
    text: |-
      Consider a [matrix](/dictionary/definitions/matrix) $A$.
      The matrix $A$ is in _reduced row echelon form_ (RREF) if $A$ satisfies all of the following conditions:

      1. Every zero row is at the bottom (below every nonzero row).
      2. The [leading entry](/dictionary/definitions/leading-entry) of each nonzero row is to the right of the leading entry of the row above it.
      3. Every leading entry is $1$.
      4. Every entry above a leading entry is $0$.

      Conditions 1 and 2 say that $A$ is in [row echelon form](/dictionary/definitions/row-echelon-form).
properties:
  - |-
    In a matrix in reduced row echelon form, each [leading entry](/dictionary/definitions/leading-entry) is the only nonzero entry in its column.
  - |-
    Every matrix $A$ can be brought by row operations to exactly one matrix in reduced row echelon form, called _the_ reduced row echelon form of $A$ and written $\operatorname{RREF}(A)$.
  - |-
    Gauss–Jordan elimination brings a matrix to its reduced row echelon form.
  - |-
    The number of nonzero rows of the reduced row echelon form of $A$ is the [rank](/dictionary/definitions/matrix-rank) of $A$, and the number of columns with no [leading entry](/dictionary/definitions/leading-entry) is the [nullity](/dictionary/definitions/nullity) of $A$.
  - |-
    The reduced row echelon form of an [invertible](/dictionary/definitions/invertible-matrix) $n \times n$ matrix is the $n \times n$ identity matrix.
  - |-
    If the reduced row echelon form of the augmented matrix of a linear system has a [leading entry](/dictionary/definitions/leading-entry) in every column except the last one, then the system has exactly one solution, which can be read from the last column.
---
To practice, see the [REF/RREF study tool](/tools/rref_study_tool/) and the [Gaussian elimination practice tool](/tools/gaussian_elimination_practice/).
