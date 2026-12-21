---
title: Orthogonal Vectors
term: orthogonal
applies_to: vectors in an inner product space
synonyms: [orthogonal vectors]
levels:
  high-school:
    text: |-
      Two [vectors](/dictionary/definitions/vector) in the plane or in space are _orthogonal_ if the vectors meet at a [right angle](/dictionary/definitions/right-angle), which happens exactly when their [dot product](/dictionary/definitions/dot-product) is $0$.
    figure:
      widget: dot-product
      params:
        x: [2, 1]
        y: [-1, 2]
        vectors: true
        orthogonal: true
        cosine: false
        theta: false
        keep_orthogonal: true
      alt: "Two vectors x and y in the plane, which can be dragged (the other turns to stay orthogonal), the angle between them, and their dot product, worked out from their entries. A verdict says whether the dot product is 0, so that x and y are orthogonal."
  undergraduate:
    context: inner product spaces
    text: |-
      Consider an [inner product space](/dictionary/definitions/inner-product-space) $V$.
      Two vectors $\vect{u}, \vect{v} \in V$ are _orthogonal_ if

      $$\ip{\vect{u}}{\vect{v}} = 0.$$

      A list of vectors is _orthogonal_ if every two different vectors in the list are orthogonal.
    figure:
      widget: dot-product
      params:
        x: [2, 1]
        y: [-1, 2]
        vectors: true
        orthogonal: true
        names: [u, v]
        inner: true
        angle: false
        keep_orthogonal: true
      alt: "Two vectors u and v in the plane, which can be dragged (the other turns to stay orthogonal), and their inner product, the dot product of the plane, worked out from their entries. A verdict says whether the inner product is 0, so that u and v are orthogonal."
properties:
  - |-
    The [zero vector](/dictionary/definitions/zero-vector) is orthogonal to every vector.

  - |-
    An orthogonal list of nonzero vectors is [linearly independent](/dictionary/definitions/linearly-independent).

  - |-
    An orthogonal list of [unit vectors](/dictionary/definitions/unit-vector) is called _orthonormal_.
---
