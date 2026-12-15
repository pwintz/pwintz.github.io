---
# TODO: Make the figure show the assessment of whether the vectors are orthogonal using the new, more conspicuous formatting. 
# - Use the macros for the vectors. 
# - Simplify the equations in the overlay box.
# - Use the colorcodding for \theta for \cos(\theta) in the overlay box also.
published: false
title: Orthogonal Vectors
term: orthogonal
applies_to: vectors in an inner product space
synonyms: [orthogonal vectors]
levels:
  high-school:
    text: |-
      Two vectors in the plane or in space are _orthogonal_ if the vectors meet at a [right angle](/dictionary/definitions/right-angle), which happens exactly when their [dot product](/dictionary/definitions/dot-product) is $0$.
    figure:
      widget: dot-product
      params:
        x: [2, 1]
        y: [-1, 2]
      caption: |-
        The dot product of $x$ and $y$. Drag the tips of $x$ and $y$.
  undergraduate:
    context: inner product spaces
    text: |-
      Consider an [inner product space](/dictionary/definitions/inner-product-space) $V$.
      Two vectors $u, v \in V$ are _orthogonal_ if

      $$\ip{u}{v} = 0.$$

      A list of vectors is _orthogonal_ if every two different vectors in the list are orthogonal.
    figure:
      widget: dot-product
      params:
        x: [2, 1]
        y: [-1, 2]
      caption: |-
        The dot product of $x$ and $y$. Drag the tips of $x$ and $y$.
properties:
  - |-
    The [zero vector](/dictionary/definitions/zero-vector) is orthogonal to every vector.

  - |-
    An orthogonal list of nonzero vectors is [linearly independent](/dictionary/definitions/linearly-independent).

  - |-
    An orthogonal list of [unit vectors](/dictionary/definitions/unit-vector) is called _orthonormal_.
---
