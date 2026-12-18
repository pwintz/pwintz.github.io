---
published: false
title: Linear Subspace
term: linear subspace
applies_to: subsets of vector spaces
synonyms: [vector subspace, subspace]
levels:
  high-school:
    text: |-
      A _linear subspace_ of the plane is the origin alone, a [line](/dictionary/definitions/line) through the origin, or the whole plane.
      A _linear subspace_ of three-dimensional space is the origin alone, a line or a plane through the origin, or the whole space.
  undergraduate:
    text: |-
      Consider a [vector space](/dictionary/definitions/vector-space) $V$.
      A _linear subspace_ of $V$ is a [subset](/dictionary/definitions/subset) $W$ of $V$ such that

      1. $W$ contains the [zero vector](/dictionary/definitions/zero-vector) $\vect{0}$,
      2. for all $\vect{u}$ and $\vect{v}$ in $W$, the sum $\vect{u} + \vect{v}$ is in $W$, and
      3. for every $\vect{v}$ in $W$ and every scalar $c$, the multiple $c \vect{v}$ is in $W$.
properties:
  - |-
    Every linear subspace of a [vector space](/dictionary/definitions/vector-space) is a vector space, with the same addition and scalar multiplication.
  - |-
    A [subset](/dictionary/definitions/subset) $W$ of $V$ is a linear subspace if and only if $W$ contains every [linear combination](/dictionary/definitions/linear-combination) of its vectors.
  - |-
    The [intersection](/dictionary/definitions/set-intersection) of linear subspaces is a linear subspace.
  - |-
    The [span](/dictionary/definitions/span) of a set of vectors is the smallest linear subspace that contains them.
  - |-
    The [null space](/dictionary/definitions/kernel) and the [range](/dictionary/definitions/range-image) of a [linear map](/dictionary/definitions/linear-map) are linear subspaces.
  - |-
    The [dimension](/dictionary/definitions/dimension-vector-space) of a linear subspace of $V$ is at most the dimension of $V$.
---
A linear subspace is often called just a _subspace_, but "subspace" also names a [subset of a topological space with the subspace topology](/dictionary/definitions/subspace-topology) and a [subset](/dictionary/definitions/subset) of a [metric space](/dictionary/definitions/metric-space) with the same distance.
The word "linear" says that the subset is closed under the vector operations.

A [line](/dictionary/definitions/line) or plane that does not pass through the origin is not a linear subspace, because it does not contain $\vect{0}$.
It is an [affine set](/dictionary/definitions/affine-set): a linear subspace shifted away from the origin.
