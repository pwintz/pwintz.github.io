---
published: false
title: Element of vs. Subset
kind: siblings
areas: [sets]
summary: >
  There are two ways that one thing can be "in" a set.
  An [element](/dictionary/definitions/element-of) of a set $B$ is one of the things in $B$, written $x \in B$.
  A [subset](/dictionary/definitions/subset) of $B$ is a set whose elements all belong to $B$, written $A \subseteq B$.
  In mathematics, "in" means "element of," not "located inside of."
terms:
  - element_of
  - subset
examples_note: >-
  Each row is a pair.
  Is the first object a(n) ___ the second?
examples:
  - example: 1_and_set_1_2
  - example: set_1_and_set_1_2
  - example: set_1_and_set_set_1_2
  - example: set_1_and_set_1_set_1
  - example: empty_set_and_set_1_2
  - example: the_center_c_of_a_sphere_and_the_sphere
see_also:
  - subset_vs_proper_subset
  - sphere_vs_ball
  - types_of_collections
---
## An element is not a subset

The number $1$ is an element of $\setdef{1, 2}$, and the set $\setdef{1}$ is a [subset](/dictionary/definitions/subset) of $\setdef{1, 2}$.
Writing $1 \subseteq \setdef{1, 2}$ or $\setdef{1} \in \setdef{1, 2}$ is a mistake, because $1$ is not a set of elements of $\setdef{1, 2}$, and $\setdef{1}$ is not listed in $\setdef{1, 2}$.

A set can be an element of another set, a subset of it, or both.
For example, $\setdef{1}$ is both an element and a subset of $\setdef{1, \setdef{1}}$; see [this example](/dictionary/examples/set-1-and-set-1-set-1).

## "In" is not "inside"

In everyday speech, we say that water is "in" a bottle.
In mathematics, "$x$ is in $A$" means $x \in A$, which is independent of geometry.
For example, the center of a [sphere](/dictionary/definitions/sphere) is not in the sphere, but it is in the [ball](/dictionary/definitions/ball) that the sphere surrounds.

Similarly, a polygon _inscribed_ in a [circle](/dictionary/definitions/circle) has its vertices on the circle, so the vertices are elements of the circle, but the rest of the polygon is not.
