---
published: false
title: Union vs. Minkowski Sum
kind: siblings
areas: [sets, geometry]
summary: >
  The union and the Minkowski sum both combine two sets $A$ and $B$ into one set, and both are informally called "adding" the sets.
  The [union](/dictionary/definitions/set-union) $A \cup B$ collects the elements of $A$ and the elements of $B$ without changing them.
  The [Minkowski sum](/dictionary/definitions/minkowski-sum) $A + B$ adds each element of $A$ to each element of $B$, so it is defined only for sets of numbers or vectors, and its elements are usually in neither set.
terms:
  - set_union
  - minkowski_sum
examples:
  - example: sets_12_and_34
  - example: sets_123_and_234
  - example: set_1_2_and_the_empty_set
  - example: the_square_0_1_squared_and_the_disk_of_radius_1_over_4
see_also:
  - types_of_adding
---
## Sizes

The [union](/dictionary/definitions/set-union) of finite sets $A$ and $B$ has at most $\abs{A} + \abs{B}$ elements, and the [Minkowski sum](/dictionary/definitions/minkowski-sum) has at most $\abs{A} \abs{B}$ elements.
Adding the one-point set $\setdef{\vect{0}}$ leaves a set unchanged in a Minkowski sum, $A + \setdef{\vect{0}} = A$, but adding it in a union puts $\vect{0}$ into the set.

## Minkowski sums in geometry

Adding a disk of [radius](/dictionary/definitions/radius) $r$ to a set $A$ in a Minkowski sum gives the set of points within distance $r$ of $A$, which robot motion planning uses to grow obstacles by the size of a round robot.
See [this example](/dictionary/examples/the-square-0-1-squared-and-the-disk-of-radius-1-over-4).
