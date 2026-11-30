---
published: false
title: Congruent Matrices
term: congruent (matrices)
applies_to: square matrices
levels:
  undergraduate:
    text: |-
      Two real $n \times n$ matrices $A$ and $B$ are _congruent_ if there is an [invertible](/dictionary/definitions/invertible-matrix) $n \times n$ matrix $P$ such that

      $$B = P\trans A P.$$
properties:
  - |-
    Two matrices are congruent exactly when they represent the same [bilinear form](/dictionary/definitions/bilinear-form), or the same quadratic form $\vect{x}\trans A \vect{x}$, in two bases.
    The columns of $P$ are the vectors of the new basis, written in the old basis.
  - |-
    A matrix that is congruent to a [symmetric matrix](/dictionary/definitions/symmetric-matrix) is symmetric, because $(P\trans A P)\trans = P\trans A\trans P$.
  - |-
    Two real symmetric matrices are congruent exactly when they have the same numbers of positive, negative, and zero [eigenvalues](/dictionary/definitions/eigenvalue) (Sylvester's law of inertia).
  - |-
    Congruence is an [equivalence relation](/dictionary/definitions/equivalence-relation) on the $n \times n$ matrices.
---
For complex matrices, the [conjugate transpose](/dictionary/definitions/conjugate-transpose) usually replaces the transpose, as in $B = P^{\ast} A P$, which is called _$\ast$-congruence_ or _Hermitian congruence_.
