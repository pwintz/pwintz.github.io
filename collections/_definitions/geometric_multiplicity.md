---
published: false
title: Geometric Multiplicity
term: geometric multiplicity
applies_to: eigenvalues of square matrices
levels:
  undergraduate:
    text: |-
      Consider an $n \times n$ [matrix](/dictionary/definitions/matrix) $A$ and an [eigenvalue](/dictionary/definitions/eigenvalue) $\lambda$ of $A$ (real or complex).
      The _geometric multiplicity_ of $\lambda$ is the dimension $\mathrm{GM}(\lambda)$ of the [null space](/dictionary/definitions/kernel) of $A - \lambda I$, which is the set of [eigenvectors](/dictionary/definitions/eigenvector) of $A$ for $\lambda$ together with $\vect{0}$:

      $$\mathrm{GM}(\lambda) = \dim(\nullspaceOf{A - \lambda I}).$$
properties:
  - |-
    The geometric multiplicity of $\lambda$ is the largest number of [linearly independent](/dictionary/definitions/linearly-independent) [eigenvectors](/dictionary/definitions/eigenvector) of $A$ for $\lambda$.
  - |-
    By the rank–nullity theorem, the geometric multiplicity of $\lambda$ is

    $$\mathrm{GM}(\lambda) = n - \rankOf{A - \lambda I}.$$
  - |-
    The geometric multiplicity $\mathrm{GM}(\lambda)$ of an [eigenvalue](/dictionary/definitions/eigenvalue) $\lambda$ is at least $1$ and at most its [algebraic multiplicity](/dictionary/definitions/algebraic-multiplicity) $\mathrm{AM}(\lambda)$:

    $$1 \leq \mathrm{GM}(\lambda) \leq \mathrm{AM}(\lambda).$$
---
