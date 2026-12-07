---
title: Diagonalization
term: diagonalization
applies_to: square matrices
synonyms: [eigendecomposition, spectral decomposition]
levels:
  undergraduate:
    text: |-
      Consider a square [matrix](/dictionary/definitions/matrix) $A$.
      A _diagonalization_ of $A$ is a factorization

      $$A = P D P\invs,$$

      where $P$ is [invertible](/dictionary/definitions/invertible-matrix) and $D$ is diagonal.
      The diagonal entries of $D$ are [eigenvalues](/dictionary/definitions/eigenvalue) of $A$, and the columns of $P$ are corresponding [eigenvectors](/dictionary/definitions/eigenvector).
      The matrix $A$ is _diagonalizable_ if $A$ has a diagonalization.
properties:
  - |-
    An $n \times n$ matrix $A$ is diagonalizable exactly when $A$ has $n$ [linearly independent](/dictionary/definitions/linearly-independent) [eigenvectors](/dictionary/definitions/eigenvector).
    If the $n$ [eigenvalues](/dictionary/definitions/eigenvalue) of $A$ are distinct, then $A$ is diagonalizable.
  - |-
    If $A$ is real and [symmetric](/dictionary/definitions/symmetric-matrix), then $A$ has a diagonalization $A = Q \Lambda Q\trans$ with $Q$ orthogonal and $\Lambda$ real (the spectral theorem).
  - |-
    A diagonalization turns powers and functions of $A$ into powers and functions of numbers: $A^k = P D^k P\invs$ and $e^{A t} = P e^{D t} P\invs$.
---
For a symmetric [positive semidefinite](/dictionary/definitions/positive-semidefinite-matrix) matrix, the diagonalization $A = Q \Lambda Q\trans$ is also a [singular value decomposition](/dictionary/definitions/singular-value-decomposition).
For other matrices, the two differ: $P$ need not be orthogonal, and the entries of $D$ can be negative or complex.
