---
published: false
title: Totally Ordered Set vs. Well-Ordered Set
kind: hierarchy
areas: [sets]
summary: >
  In a [totally ordered set](/dictionary/definitions/totally-ordered-set), every two elements can be compared.
  In a [well-ordered set](/dictionary/definitions/well-ordered-set), every nonempty [subset](/dictionary/definitions/subset) has a [minimum](/dictionary/definitions/minimum), which is a stronger condition.
  For example, the [integers](/dictionary/definitions/integer) with the relation $\leq$ are totally ordered, but they are not well-ordered, because there is no smallest integer.
relation:
  - relation: well-ordered sets ⊂ totally ordered sets
  - context: 'For finite sets:'
    relation: well-ordered sets = totally ordered sets
terms:
  - totally_ordered_set
  - well_ordered_set
examples:
  - example: leq_on_naturals
  - example: leq_on_integers
  - example: leq_on_0_1
  - example: leq_on_reals
  - example: all_words_made_of_the_letters_a_and_b_in_dictionary_order
    why: >-
      The words in dictionary order are totally ordered, because one of every two different words comes before the other.
      The words are not well-ordered, because the set of the words "b," "ab," "aab," "aaab," and so on has no minimum.
  - example: naturals_2_with_the_lexicographic_order
    why: >-
      $\nats^2$ with the lexicographic order is well-ordered, so it is also totally ordered.
      To find the minimum of a nonempty set of pairs, choose the pairs that have the smallest first component, and then, from these pairs, choose the pair that has the smallest second component.
  - example: the_positive_integers_ordered_by_divisibility
    why: >-
      The positive integers ordered by "$x$ divides $y$" are only partially ordered.
      Neither of $2$ and $3$ divides the other, so the numbers $2$ and $3$ cannot be compared, and the set $\setdef{2, 3}$ has no minimum.
see_also:
  - partial_order_vs_strict_order
  - minimum_vs_minimal_element
  - product_order_vs_lexicographic_order
---
## A minimum of the whole set is not enough

In a [well-ordered set](/dictionary/definitions/well-ordered-set), every nonempty [subset](/dictionary/definitions/subset) must have a [minimum](/dictionary/definitions/minimum), not only the whole set.
The interval $[0, 1]$ has the minimum $0$, but $[0, 1]$ is not well-ordered, because its subset $(0, 1]$ has no minimum.

## Decreasing sequences

A [totally ordered set](/dictionary/definitions/totally-ordered-set) is well-ordered if and only if it has no infinite strictly decreasing [sequence](/dictionary/definitions/sequence) $x_1 > x_2 > x_3 > \cdots$.
For example, the [integers](/dictionary/definitions/integer) are not well-ordered, because $0 > -1 > -2 > \cdots$.

This condition is useful for proving that an algorithm stops.
If each step of an algorithm replaces an element of a well-ordered set with a smaller element, then the algorithm stops after finitely many steps.

## Induction

Proofs by [induction](/dictionary/definitions/well-ordered-set#induction) work in every well-ordered set, but not in every totally ordered set.
Suppose that a statement $P(x)$ satisfies the following condition: for every $x$, if $P(y)$ is true for every $y < x$, then $P(x)$ is true.
In a well-ordered set, it follows that $P(x)$ is true for every $x$.
In the integers, this conclusion can be wrong.
For example, if $P(x)$ is false for every integer $x$, then $P(x)$ satisfies the condition, because for every integer $x$, there is a smaller integer $y$ such that $P(y)$ is false.

## The relation matters, not only the set

Whether a set is totally ordered or well-ordered depends on the relation $\leq$.
The integers are not well-ordered by the usual relation, but they are well-ordered if they are put in the order $0, 1, -1, 2, -2, \dots$.
See [this example](/dictionary/examples/leq-on-integers).

For every set, there is a relation that makes the set well-ordered, by the [well-ordering theorem](/dictionary/definitions/well-ordered-set#the-well-ordering-theorem).
