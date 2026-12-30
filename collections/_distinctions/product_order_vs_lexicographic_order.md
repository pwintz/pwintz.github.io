---
published: false
title: Product Order vs. Lexicographic Order
kind: siblings
areas: [sets]
summary: >
  The [product order](/dictionary/definitions/product-order) and the [lexicographic order](/dictionary/definitions/lexicographic-order) are two ways to order pairs $(x, y)$ whose components come from [ordered sets](/dictionary/definitions/ordered-set).
  In the product order, one pair is less than or equal to another pair if each component of the first pair is less than or equal to the matching component of the second pair.
  In the lexicographic order, the first components are compared first, and the second components matter only if the first components are equal.
  Dictionaries put words in order in this way.
relation: ≤ in the product order ⇒ ≤ in the lexicographic order
terms:
  - product_order
  - lexicographic_order
examples:
  - example: reals_2_ordered_by_components
    why: >-
      In the product order on $\reals^2$, neither of $(0, 1)$ and $(1, 0)$ is less than or equal to the other, because the first components satisfy $0 < 1$, but the second components satisfy $1 > 0$.
  - example: reals_2_with_the_lexicographic_order
    why: >-
      In the lexicographic order on $\reals^2$, $(0, 1) < (1, 0)$, because the first components satisfy $0 < 1$, and the second components do not matter.
  - example: ranking_countries_by_at_least_as_many_medals_of_every_kind
    why: >-
      If a country must have at least as many medals of every kind to rank higher, then neither of two countries with the (gold, silver, bronze) medal counts $(2, 0, 1)$ and $(1, 9, 9)$ ranks higher than the other.
  - example: ranking_countries_by_gold_then_silver_then_bronze_medals
    why: >-
      If gold medals are compared first, then a country with the (gold, silver, bronze) medal counts $(2, 0, 1)$ ranks higher than a country with the medal counts $(1, 9, 9)$, because $2 > 1$.
see_also:
  - totally_ordered_vs_well_ordered_set
  - partial_order_vs_strict_order
---
## The orders in the plane

Consider a point $\vect{p} = (p_1, p_2)$ in $\reals^2$.

- **Product order:** The points $\vect{x}$ such that $\vect{p} \leq \vect{x}$ are the points of a quadrant whose corner is $\vect{p}$, which extends up and to the right.
  The points above and to the left of $\vect{p}$ cannot be compared to $\vect{p}$, and neither can the points below and to the right of $\vect{p}$.
- **Lexicographic order:** The points $\vect{x}$ such that $\vect{p} \leq \vect{x}$ are $\vect{p}$, the points directly above $\vect{p}$, and all of the points to the right of $\vect{p}$, however far down they are.
  Every point of the plane can be compared to $\vect{p}$.

## Which properties each order keeps

The following table says whether a property of $X$ and $Y$ is also a property of $X \times Y$.
It assumes that $X$ and $Y$ each have at least two elements.

| Property of $X$ and $Y$ | [Product order](/dictionary/definitions/product-order) on $X \times Y$ | [Lexicographic order](/dictionary/definitions/lexicographic-order) on $X \times Y$ |
|---|---|---|
| [Partially ordered](/dictionary/definitions/ordered-set) | Yes | Yes |
| [Totally ordered](/dictionary/definitions/totally-ordered-set) | No | Yes |
| [Well-ordered](/dictionary/definitions/well-ordered-set) | No | Yes |
| [Lattice](/dictionary/definitions/lattice-order-theory) | Yes | Not in general |
| Every nonempty set that is [bounded](/dictionary/definitions/bounded) above has a [supremum](/dictionary/definitions/supremum) | Yes | Not in general |

See [this example](/dictionary/examples/reals-2-with-the-lexicographic-order) for a bounded set that has no supremum in the lexicographic order.

## Priority

The product order treats all of the components the same way.
The lexicographic order gives priority to the first component, and the other components only break ties.
For example, $(0, 1) < (1, 0)$ in the lexicographic order, but if the components of each pair are exchanged, then the first pair is greater: $(1, 0) > (0, 1)$.
