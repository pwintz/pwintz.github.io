---
title: Minimum vs. Minimal Element
kind: hierarchy
areas: [sets, analysis]
summary: >
  In a set of [real numbers](/dictionary/definitions/real-number), every two elements can be compared, so an element with nothing smaller than it is less than or equal to every element.
  In a [partially ordered set](/dictionary/definitions/ordered-set), some elements might not be comparable, so these two conditions are different.
  The [minimum](/dictionary/definitions/minimum) of a set is an element that is less than or equal to every element of the set.
  A [minimal element](/dictionary/definitions/minimal-element) of a set is an element such that no element of the set is strictly smaller.
  A minimal element does not need to be comparable to every element, so a set can have several minimal elements, but at most one minimum.
relation: minimum ⇒ minimal element
terms:
  - minimum
  - minimal_element
figure:
  widget: diagram
  aspect: 5 / 2
  params:
    nodes:
      - { id: a1, text: "1", x: 1, y: 3, shape: circle }
      - { id: a2, text: "2", x: 0.3, y: 2, shape: circle }
      - { id: a3, text: "3", x: 1.7, y: 2, shape: circle }
      - { id: a4, text: "4", x: 0, y: 1, shape: circle }
      - { id: a6, text: "6", x: 1, y: 1, shape: circle }
      - { id: at, text: "Minimum: 1", x: 1, y: 3.9, shape: text }
      - { id: b2, text: "2", x: 4.3, y: 2, shape: circle }
      - { id: b3, text: "3", x: 5.7, y: 2, shape: circle }
      - { id: b4, text: "4", x: 4, y: 1, shape: circle }
      - { id: b6, text: "6", x: 5, y: 1, shape: circle }
      - { id: bt, text: "Minimal elements: 2 and 3", x: 5, y: 3, shape: text }
      - { id: bn, text: "No minimum", x: 5, y: 3.9, shape: text }
    edges:
      - { from: a1, to: a2, text: divides }
      - { from: a1, to: a3 }
      - { from: a2, to: a4 }
      - { from: a2, to: a6 }
      - { from: a3, to: a6 }
      - { from: b2, to: b4 }
      - { from: b2, to: b6 }
      - { from: b3, to: b6 }
  alt: "Two sets of integers ordered by “x divides y,” with arrows from each number to its multiples. In {1, 2, 3, 4, 6}, the number 1 divides every number, so 1 is the minimum. In {2, 3, 4, 6}, no number divides every number, so there is no minimum, but 2 and 3 are minimal elements."
examples:
  - example: 1_for_s_eq_1_2
  - example: 0_for_s_eq_0_1
  - example: set_1_in_the_collection_set_set_1_set_2_set_1_2
  - example: 1_in_the_set_1_2_3_4_6_ordered_by_divisibility
  - example: 2_in_the_set_2_3_4_6_ordered_by_divisibility
  - example: c_in_the_integers_with_an_incomparable_element
see_also:
  - types_of_extremal
  - types_of_extreme_values
---
## When the terms agree

In a [totally ordered set](/dictionary/definitions/totally-ordered-set), an element is minimal if and only if it is the minimum.

In a [partially ordered set](/dictionary/definitions/ordered-set), a minimum is the only [minimal element](/dictionary/definitions/minimal-element).
The [converse](/dictionary/definitions/converse-statement) is true for finite sets: if a finite set has exactly one minimal element, then that element is the minimum.
The converse is false for infinite sets.
See [this example](/dictionary/examples/c-in-the-integers-with-an-incomparable-element).

## Maximum and maximal element

A [maximum](/dictionary/definitions/maximum) and a _maximal element_ differ in the same way: a maximum is greater than or equal to every element, and a maximal element has no element strictly greater than it.
