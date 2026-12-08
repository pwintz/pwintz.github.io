---
title: Eigenvalue
term: eigenvalue
applies_to: square matrices and linear maps
levels:
  high-school:
    text: |-
      Consider a square [matrix](/dictionary/definitions/matrix) $A$, which stretches and turns [vectors](/dictionary/definitions/vector) when it multiplies them.
      An _eigenvalue_ of $A$ is a number $\lambda$ such that $A$ stretches some nonzero vector $\vect{v}$ by the factor $\lambda$ without turning it off its line:

      $$A \vect{v} = \lambda \vect{v}.$$
    caveat: >-
      An eigenvalue can be a [complex number](/dictionary/definitions/complex-number), with a complex [eigenvector](/dictionary/definitions/eigenvector).
      Then the picture of stretching without turning does not apply in the real plane: for example, the matrix that [rotates](/dictionary/definitions/rotation) the plane by $90°$ turns every real vector off its line, but it has the complex eigenvalues $i$ and $-i$.
    figure:
      widget: eigen-drag
      params:
        matrix: [[0.5, 1.5], [1.5, 0.5]]
        v: [1.5, 0]
      caption: |-
        A vector $\vect{v}$ and its image $A \vect{v}$. Drag $\vect{v}$.
  undergraduate:
    text: |-
      Consider a square [matrix](/dictionary/definitions/matrix) $A$.
      An _eigenvalue_ of $A$ is a number $\lambda$ such that

      $$A \vect{v} = \lambda \vect{v}$$

      for some nonzero [vector](/dictionary/definitions/vector) $\vect{v}$, called an [_eigenvector_](/dictionary/definitions/eigenvector).
    figure:
      widget: eigen-drag
      params:
        matrix: [[0.5, 1.5], [1.5, 0.5]]
        v: [1.5, 0]
      caption: |-
        A vector $\vect{v}$ and its image $A \vect{v}$. Drag $\vect{v}$.
properties:
  - |-
    The eigenvalues of $A$ are the roots of its characteristic [polynomial](/dictionary/definitions/polynomial) $\det(\lambda I - A)$.
  - |-
    The origin of $\dot{\vect{x}} = A \vect{x}$ is [asymptotically stable](/dictionary/definitions/asymptotically-stable) if and only if every eigenvalue of $A$ has negative real part ($A$ is Hurwitz).
---
