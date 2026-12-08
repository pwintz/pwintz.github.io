---
title: Eigenvector
term: eigenvector
applies_to: square matrices and linear maps
levels:
  high-school:
    text: |-
      Consider a square [matrix](/dictionary/definitions/matrix) $A$, which stretches and turns [vectors](/dictionary/definitions/vector) when it multiplies them.
      An _eigenvector_ of $A$ is a nonzero vector $\vect{v}$ that $A$ stretches without turning it off its line:

      $$A \vect{v} = \lambda \vect{v}$$

      for some number $\lambda$, the [eigenvalue](/dictionary/definitions/eigenvalue) of $\vect{v}$.
    caveat: >-
      An eigenvector can have [complex](/dictionary/definitions/complex-number) entries, with a complex [eigenvalue](/dictionary/definitions/eigenvalue).
      Then the picture of stretching without turning does not apply in the real plane: the matrix that [rotates](/dictionary/definitions/rotation) the plane by $90°$ turns every real vector off its line, but $(1, -i)$ is an eigenvector with eigenvalue $i$.
    figure:
      widget: eigen-drag
      params:
        matrix: [[2, 1], [1, 2]]
        v: [1.5, 0]
      caption: |-
        A vector $\vect{v}$ and its image $A \vect{v}$. Drag $\vect{v}$.
  undergraduate:
    text: |-
      Consider a square [matrix](/dictionary/definitions/matrix) $A$ with [real](/dictionary/definitions/real-number) entries.
      An _eigenvector_ of $A$ is a nonzero [vector](/dictionary/definitions/vector) $\vect{v}$, with real or [complex](/dictionary/definitions/complex-number) entries, such that

      $$A \vect{v} = \lambda \vect{v}$$

      for some $\lambda \in \complexes$, called the [eigenvalue](/dictionary/definitions/eigenvalue) of $\vect{v}$.
    figure:
      widget: eigen-drag
      params:
        matrix: [[2, 1], [1, 2]]
        v: [1.5, 0]
      caption: |-
        A vector $\vect{v}$ and its image $A \vect{v}$. Drag $\vect{v}$.
properties:
  - |-
    Every nonzero multiple of an eigenvector is an eigenvector with the same [eigenvalue](/dictionary/definitions/eigenvalue).
    The eigenvectors for an eigenvalue $\lambda$, together with $\vect{0}$, form a [vector subspace](/dictionary/definitions/vector-space), the _eigenspace_ $\nullspaceOf{A - \lambda I}$, which is the [null space](/dictionary/definitions/kernel) of $A - \lambda I$.
  - |-
    Eigenvectors with different [eigenvalues](/dictionary/definitions/eigenvalue) are [linearly independent](/dictionary/definitions/linearly-independent).
  - |-
    An $n \times n$ matrix is diagonalizable if and only if it has $n$ [linearly independent](/dictionary/definitions/linearly-independent) eigenvectors.
---
The [zero vector](/dictionary/definitions/zero-vector) is excluded, because $A \vect{0} = \lambda \vect{0}$ for every $\lambda$.
