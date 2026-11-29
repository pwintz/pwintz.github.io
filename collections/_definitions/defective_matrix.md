---
title: Defective Matrix
term: defective (matrix)
applies_to: square matrices
levels:
  undergraduate:
    text: |-
      Consider an $n \times n$ [matrix](/dictionary/definitions/matrix) $A$ with real entries, and an [eigenvalue](/dictionary/definitions/eigenvalue) $\lambda$ of $A$ (real or complex).
      The [algebraic multiplicity](/dictionary/definitions/algebraic-multiplicity) $\mathrm{AM}(\lambda)$ of $\lambda$ is the number of times $\lambda$ is a root of the characteristic [polynomial](/dictionary/definitions/polynomial) $\det(A - x I)$.
      The [geometric multiplicity](/dictionary/definitions/geometric-multiplicity) $\mathrm{GM}(\lambda)$ of $\lambda$ is the largest number of [linearly independent](/dictionary/definitions/linearly-independent) [eigenvectors](/dictionary/definitions/eigenvector) of $A$ for $\lambda$.
      The matrix $A$ is _defective_ if $A$ has an eigenvalue $\lambda$ whose geometric multiplicity is less than its algebraic multiplicity:

      $$\mathrm{GM}(\lambda) < \mathrm{AM}(\lambda).$$
  graduate:
    text: |-
      Consider an $n \times n$ [matrix](/dictionary/definitions/matrix) $A$ with complex entries.
      The matrix $A$ is _defective_ if $A$ has an [eigenvalue](/dictionary/definitions/eigenvalue) $\lambda$ that has fewer [linearly independent](/dictionary/definitions/linearly-independent) [eigenvectors](/dictionary/definitions/eigenvector) than its multiplicity $\mathrm{AM}(\lambda)$ as a root of the characteristic [polynomial](/dictionary/definitions/polynomial) $\det(A - x I)$:

      $$\dim(\nullspaceOf{A - \lambda I}) < \mathrm{AM}(\lambda).$$
properties:
  - |-
    An $n \times n$ matrix is defective if and only if the matrix has fewer than $n$ [linearly independent](/dictionary/definitions/linearly-independent) [eigenvectors](/dictionary/definitions/eigenvector), if and only if it has no [eigendecomposition](/dictionary/definitions/eigendecomposition) (the matrix is not diagonalizable).
  - |-
    A matrix with $n$ distinct [eigenvalues](/dictionary/definitions/eigenvalue) is not defective.
  - |-
    A matrix is defective if and only if its [Jordan normal form](/dictionary/definitions/jordan-normal-form) has a Jordan block of size $2$ or more.
  - |-
    Every real [symmetric matrix](/dictionary/definitions/symmetric-matrix)is not defective.
---
A real matrix such as the [rotation](/dictionary/definitions/rotation) $$\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$$ has no real [eigenvectors](/dictionary/definitions/eigenvector), but it is not defective, because it has the two independent complex eigenvectors $(1, -i)$ and $(1, i)$.
