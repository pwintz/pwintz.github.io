---
title: Alternating Map
term: alternating
applies_to: multilinear maps
synonyms: [alternating multilinear map, antisymmetric]
levels:
  undergraduate:
    text: |-
      Consider [vector spaces](/dictionary/definitions/vector-space) $V$ and $W$ and a [multilinear map](/dictionary/definitions/multilinear-map) $T : V \times \dots \times V \to W$ of $k$ vectors.
      The map $T$ is _alternating_ if $T(\vect{v}_1, \dots, \vect{v}_k) = \vect{0}$ whenever two of the vectors $\vect{v}_i$ and $\vect{v}_j$ ($i \neq j$) are equal.
properties:
  - |-
    The value of an alternating map changes sign when two of its arguments are swapped:

    $$T(\dots, \vect{v}_i, \dots, \vect{v}_j, \dots) = -T(\dots, \vect{v}_j, \dots, \vect{v}_i, \dots).$$
  - |-
    An alternating map is $\vect{0}$ at every list of [linearly dependent](/dictionary/definitions/linearly-independent) vectors.
  - |-
    The [determinant](/dictionary/definitions/determinant) of an $n \times n$ matrix is an alternating multilinear function of its $n$ columns.
---
Over the real or [complex numbers](/dictionary/definitions/complex-number), "alternating" is equivalent to the sign-change property, which some texts use as the definition and call _antisymmetric_.
The two differ only for scalars in which $1 + 1 = 0$.
