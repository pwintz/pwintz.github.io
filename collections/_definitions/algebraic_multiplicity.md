---
published: false
title: Algebraic Multiplicity
term: algebraic multiplicity
applies_to: eigenvalues of square matrices
levels:
  undergraduate:
    text: |-
      Consider an $n \times n$ [matrix](/dictionary/definitions/matrix) $A$ and an [eigenvalue](/dictionary/definitions/eigenvalue) $\lambda$ of $A$ (real or complex).
      The _algebraic multiplicity_ of $\lambda$ is the number $\mathrm{AM}(\lambda)$ of times that $\lambda$ is a [root](/dictionary/definitions/root-of-polynomial) of the characteristic [polynomial](/dictionary/definitions/polynomial) $\det(A - x I)$, that is, the exponent $\mathrm{AM}(\lambda)$ such that

      $$\det(A - x I) = (\lambda - x)^{\mathrm{AM}(\lambda)} q(x),$$

      where $q$ is a polynomial such that $q(\lambda) \neq 0$.
properties:
  - |-
    The algebraic multiplicities of all of the [eigenvalues](/dictionary/definitions/eigenvalue) of an $n \times n$ matrix, real and complex, add up to $n$.
  - |-
    The [geometric multiplicity](/dictionary/definitions/geometric-multiplicity) $\mathrm{GM}(\lambda)$ of an [eigenvalue](/dictionary/definitions/eigenvalue) $\lambda$ is at least $1$ and at most its algebraic multiplicity $\mathrm{AM}(\lambda)$:

    $$1 \leq \mathrm{GM}(\lambda) \leq \mathrm{AM}(\lambda).$$
  - |-
    The algebraic multiplicity of an [eigenvalue](/dictionary/definitions/eigenvalue) $\lambda$ of a triangular matrix is the number of times that $\lambda$ appears on the diagonal.
---
