---
published: false
title: Similar vs. Congruent vs. Equivalent Matrices
kind: siblings
areas: [linear-algebra]
summary: >
  [Similar](/dictionary/definitions/similar-matrices), [congruent](/dictionary/definitions/congruent-matrices), and [equivalent](/dictionary/definitions/equivalent-matrices) matrices are matrices that describe the same object in different bases, and the three relations differ in which object and which change of basis.
  Similar matrices, $B = P\invs A P$, describe the same [linear map](/dictionary/definitions/linear-map) from a space to itself, with one basis change on both sides, so they have the same [eigenvalues](/dictionary/definitions/eigenvalue).
  Congruent matrices, $B = P\trans A P$, describe the same [bilinear form](/dictionary/definitions/bilinear-form) or quadratic form, so they have the same numbers of positive and negative eigenvalues (when symmetric).
  Equivalent matrices, $B = Q A P$, describe the same linear map between two spaces, with separate basis changes, so they need only have the same shape and the same rank.
relation:
  - relation: 'similar ⇒ equivalent'
  - relation: 'congruent ⇒ equivalent'
terms:
  - similar_matrices
  - congruent_matrices
  - equivalent_matrices
examples:
  - example: matrices_diag_1_2_and_diag_2_1
  - example: matrices_identity_and_2_times_identity
  - example: matrices_1_1_0_1_and_identity
  - example: matrices_diag_1_minus_1_and_identity
see_also:
  - matrix_transpose_vs_inverse
  - singular_value_vs_eigenvalue
---
## Notes

- If $P$ is an [orthogonal matrix](/dictionary/definitions/orthogonal-matrix), then $P\trans = P\invs$, so $P\trans A P$ is both [similar](/dictionary/definitions/similar-matrices) and congruent to $A$ (orthogonal similarity).
  The spectral theorem says that every real [symmetric matrix](/dictionary/definitions/symmetric-matrix) is orthogonally similar to a diagonal matrix.
- Similarity and congruence keep the shape of a square matrix, but equivalence allows separate changes of basis in the domain and the [codomain](/dictionary/definitions/codomain), which makes equivalence the coarsest of the three relations: similar matrices are equivalent, and congruent matrices are equivalent.
- "Congruent" also means having the same shape and size in geometry; see [congruent](/dictionary/definitions/congruent).
