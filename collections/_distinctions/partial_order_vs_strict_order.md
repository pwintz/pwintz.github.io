---
published: false
title: Partial Order vs. Strict Order
kind: siblings
areas: [sets]
summary: >
  A partial order, such as $\leq$, and a [strict order](/dictionary/definitions/strict-order), such as $<$, are both [transitive](/dictionary/definitions/transitive-relation) [relations](/dictionary/definitions/relation) that put elements of a set in order.
  They differ in how an element is related to itself.
  In a partial order, every element is related to itself.
  In a strict order, no element is related to itself.
  A set with a partial order is called a [partially ordered set](/dictionary/definitions/ordered-set).
relation:
  - context: 'For a partial order $\leq$ and its strict order $<$:'
    relation: '$x < y$ ⇔ $x \leq y$ and $x \neq y$'
terms:
  - ordered_set
  - strict_order
figure:
  widget: diagram
  aspect: 5 / 2
  params:
    nodes:
      - { id: a1, text: "1", x: 0, y: 1, shape: circle }
      - { id: a2, text: "2", x: 1.5, y: 1, shape: circle }
      - { id: a3, text: "3", x: 3, y: 1, shape: circle }
      - { id: at, text: "Partial order: x ≤ y", x: 1.5, y: -0.7, shape: text }
      - { id: b1, text: "1", x: 5, y: 1, shape: circle }
      - { id: b2, text: "2", x: 6.5, y: 1, shape: circle }
      - { id: b3, text: "3", x: 8, y: 1, shape: circle }
      - { id: bt, text: "Strict order: x < y", x: 6.5, y: -0.7, shape: text }
    edges:
      - { from: a1, to: a1, via: [[-0.35, 0.1], [0.35, 0.1]] }
      - { from: a2, to: a2, via: [[1.15, 0.1], [1.85, 0.1]] }
      - { from: a3, to: a3, via: [[2.65, 0.1], [3.35, 0.1]] }
      - { from: a1, to: a2 }
      - { from: a2, to: a3 }
      - { from: a1, to: a3, via: [[0.6, 1.9], [2.4, 1.9]] }
      - { from: b1, to: b2 }
      - { from: b2, to: b3 }
      - { from: b1, to: b3, via: [[5.6, 1.9], [7.4, 1.9]] }
  alt: "The relations ≤ and < on the set {1, 2, 3}, with an arrow from x to y if x is related to y. Both have arrows from 1 to 2, from 2 to 3, and from 1 to 3. The relation ≤ also has an arrow from each number to itself."
examples:
  - example: leq_on_reals
  - example: less_than_on_reals
  - example: subseteq_on_the_subsets_of_a_set
    why: Every set is a subset of itself.
  - example: proper_subset_on_the_subsets_of_a_set
    why: No set is a proper subset of itself.
  - example: x_times_y_is_positive_on_reals
    why: The number $1$ is related to itself, but $0$ is not.
see_also:
  - minimum_vs_minimal_element
---
## Converting between them

Each partial order on a set corresponds to exactly one strict order on the set:

- If $\leq$ is a partial order, then "$x \leq y$ and $x \neq y$" is a strict order.
- If $<$ is a [strict order](/dictionary/definitions/strict-order), then "$x < y$ or $x = y$" is a partial order.

## "Not less than" is not "greater than or equal to"

In a [totally ordered set](/dictionary/definitions/totally-ordered-set), such as $\reals$, if $x < y$ is false, then $y \leq x$.
In a [partially ordered set](/dictionary/definitions/ordered-set), $x < y$ and $y \leq x$ can both be false, because $x$ and $y$ might not be comparable.
