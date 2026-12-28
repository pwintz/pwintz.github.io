---
title: Linear Subspace vs. Affine Set
kind: hierarchy
areas: [linear-algebra, geometry]
summary: >
  Linear subspaces and affine sets are the "flat" sets of a [vector space](/dictionary/definitions/vector-space): points, [lines](/dictionary/definitions/line), planes, and their higher-dimensional versions.
  A [linear subspace](/dictionary/definitions/linear-subspace) must pass through the origin, because it contains $\vect{0}$ and every [linear combination](/dictionary/definitions/linear-combination) of its vectors.
  An [affine set](/dictionary/definitions/affine-set) may be shifted away from the origin: it is a linear subspace moved by a vector, $\vect{x}_0 + W$, or the [empty set](/dictionary/definitions/empty-set).
relation:
  - context: 'For subsets of a vector space:'
    relation: linear subspaces ⊂ affine sets
  - context: 'For subsets that contain $\vect{0}$:'
    relation: linear subspaces = affine sets
terms:
  - linear_subspace
  - affine_set
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-2.5, 2.5]
    y: [-2.5, 2.5]
    key_corner: bottom-right
    readout_corner: top-left
    shapes:
      # A copy of the line W as a flat polygon, which x0 can snap to.
      - { polygon: [[-5, -10], [5, 10]], fill: false, color: 0, name: W }
      - { line: [[0, 0], [1, 2]], color: 0, key: 'W \text{, a linear subspace}' }
      - { line: [[0, 0], [1, 2]], shift: x0, color: 1, key: '\vect{x}_0 + W \text{, an affine subspace}' }
      - { vector: x0, color: 2 }
      - { point: [1, 0.5], name: x0, drag: true, snap_to: W, color: 2, label: '\vect{x}_0' }
  alt: "A line W through the origin, which is a linear subspace, and the parallel line x0 + W, which is W moved by the vector x0 and is an affine subspace. The reader can drag x0, and the line x0 + W follows it: the line misses the origin, unless x0 is in W, where x0 + W is W."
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
The [span](/dictionary/definitions/span) of a set $B$ is the smallest linear subspace that contains $B$, and the [affine hull](/dictionary/definitions/affine-hull) of $B$ is the smallest affine set that contains $B$.

## Solution sets

The set of solutions of $A \vect{x} = \vect{0}$ is a linear subspace, the [null space](/dictionary/definitions/kernel) of $A$.
The set of solutions of $A \vect{x} = \vect{b}$ with $\vect{b} \neq \vect{0}$ is an affine set that is not a linear subspace, because $A \vect{0} = \vect{0} \neq \vect{b}$.
