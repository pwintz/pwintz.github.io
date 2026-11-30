---
title: Orthonormal Vectors
term: orthonormal
applies_to: lists of vectors in an inner product space
synonyms: [orthonormal list, orthonormal set]
levels:
  high-school:
    text: |-
      A list of vectors is _orthonormal_ if every vector in the list has length $1$ and if the [angle](/dictionary/definitions/angular-measure) between every pair of two different vectors in the list is a [right angle](/dictionary/definitions/right-angle).
  undergraduate:
    context: $\reals^n$
    text: |-
      A list $\unitvect{e}_1, \dots, \unitvect{e}_k$ of vectors in $\reals^n$ is called _orthonormal_ if

      1. each vector $\unitvect{e}_i$ is a unit vector, which means that its [norm](/dictionary/definitions/norm) is one: $\norm{\unitvect{e}_i} = 1$, and
      2. every pair of different vectors $\unitvect{e}_i$ and $\unitvect{e}_j$ (with $i \neq j$) is orthogonal: $\unitvect{e}_i \cdot \unitvect{e}_j = 0$.

  graduate:
    context: inner product spaces
    text: |-
      Consider an [inner product space](/dictionary/definitions/inner-product-space) $V$.
      A list $\unitvect{e}_1, \dots, \unitvect{e}_k$ of vectors in $V$ is called _orthonormal_ if

      $$\ip{\unitvect{e}_i}{\unitvect{e}_j} = \begin{cases} 1 & \text{if } i = j, \\ 0 & \text{if } i \neq j. \end{cases}$$
properties:
  - |-
    A list is orthonormal exactly when the list is [orthogonal](/dictionary/definitions/orthogonal-vectors) and every vector in the list is a [unit vector](/dictionary/definitions/unit-vector).
  - |-
    Dividing each vector of an orthogonal list of nonzero vectors by its [norm](/dictionary/definitions/norm) gives an orthonormal list.
  - |-
    A square matrix is an [orthogonal matrix](/dictionary/definitions/orthogonal-matrix) exactly when its columns are orthonormal.
  - |-
    Orthonormal bases make coordinates and projections easy to compute: if $\unitvect{e}_1, \dots, \unitvect{e}_n$ is an orthonormal basis, then each coordinate of a vector $\vect{v}$ is an inner product with a basis vector, with no system of equations to solve:

    $$\vect{v} = \sum_{i = 1}^{n} \ip{\vect{v}}{\unitvect{e}_i} \unitvect{e}_i.$$

    Keeping only the first $k$ terms of the sum gives the [orthogonal projection](/dictionary/definitions/orthogonal-projection) of $\vect{v}$ onto the span of $\unitvect{e}_1, \dots, \unitvect{e}_k$.
---
