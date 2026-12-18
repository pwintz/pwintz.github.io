---
published: false
title: Linear Subspace vs. Affine Set
kind: hierarchy
areas: [linear-algebra, geometry]
summary: >
  Linear subspaces and affine sets are the "flat" sets of a [vector space](/dictionary/definitions/vector-space): points, [lines](/dictionary/definitions/line), planes, and their higher-dimensional versions.
  A [linear subspace](/dictionary/definitions/linear-subspace) must pass through the origin, because it contains $\vect{0}$ and every [linear combination](/dictionary/definitions/linear-combination) of its vectors.
  An [affine set](/dictionary/definitions/affine-set) may be shifted away from the origin: it is a linear subspace moved by a vector, $\vect{x}_0 + W$, or the [empty set](/dictionary/definitions/empty-set).
relation: >-
  Every linear subspace is an affine set, and an affine set is a linear subspace if and only if it contains $\vect{0}$.
terms:
  - linear_subspace
  - affine_set
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-2.5, 2.5]
    y: [-2.5, 2.5]
    shapes:
      - { line: [[0, 0], [1, 2]], color: 0, label: 'W', label_at: [1.1, 2.2], label_side: "e" }
      - { line: [[1, 0], [1, 2]], color: 1, label: '\vect{x}_0 + W', label_at: [1.85, 1.7], label_side: "e" }
      - { vector: [1, 0], color: 1, label: '\vect{x}_0', label_side: "s" }
  alt: "A line W through the origin, which is a linear subspace, and the parallel line x0 + W, which is W moved by the vector x0 and is an affine set that misses the origin."
examples:
  - example: set_0_0_in_reals_2
  - example: the_line_y_eq_2x_in_reals_2
  - example: the_point_1_1_as_a_subset_of_reals_2
  - example: the_line_y_eq_2x_plus_1_in_reals_2
  - example: closed_unit_disk
see_also:
  - convex_hull_vs_conical_hull_vs_affine_hull_vs_span
---
## Combinations

A [linear subspace](/dictionary/definitions/linear-subspace) contains every [linear combination](/dictionary/definitions/linear-combination) $c_1 \vect{v}_1 + \cdots + c_k \vect{v}_k$ of its vectors.
An [affine set](/dictionary/definitions/affine-set) contains every _affine combination_ of its vectors: a linear combination whose coefficients add up to $1$, such as $\theta \vect{x} + (1 - \theta) \vect{y}$.
The [span](/dictionary/definitions/span) of a set is the smallest linear subspace that contains it, and its [affine hull](/dictionary/definitions/affine-hull) is the smallest affine set that contains it.

## Solution sets

The set of solutions of $A \vect{x} = \vect{0}$ is a linear subspace, the [null space](/dictionary/definitions/kernel) of $A$.
The set of solutions of $A \vect{x} = \vect{b}$ with $\vect{b} \neq \vect{0}$ is an affine set that is not a linear subspace, because $A \vect{0} = \vect{0} \neq \vect{b}$.
