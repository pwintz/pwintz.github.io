---
published: false
title: Negation vs. Converse vs. Inverse vs. Contrapositive
kind: siblings
areas: [language, sets]
summary: >
  The negation, the converse, the inverse, and the contrapositive are four statements made from a conditional statement "if $P$, then $Q$," and only one of them has the same truth value as the original in every case.
  The [negation](/dictionary/definitions/negation) "$P$ and not $Q$" is true exactly when the original is false.
  The [converse](/dictionary/definitions/converse-statement) "if $Q$, then $P$" swaps the two parts, and the [inverse](/dictionary/definitions/inverse-statement) "if not $P$, then not $Q$" negates both parts.
  The [contrapositive](/dictionary/definitions/contrapositive) "if not $Q$, then not $P$" swaps and negates both parts, and it is equivalent to the original.
relation: >-
  The contrapositive is equivalent to the original statement, the inverse is equivalent to the converse, and the negation is true exactly when the original is false.
terms:
  - negation
  - converse_statement
  - inverse_statement
  - contrapositive
figure:
  widget: truth-table
  params:
    formula: "(p ⟹ q) ⟺ (¬q ⟹ ¬p)"
    noun: formula
    checks: [equivalent]
  alt: "The truth table that compares p implies q with its contrapositive, not q implies not p. They have the same truth value in every row, so they are equivalent. The reader can set p and q to true or false, and a formula can be typed to compare p implies q with its converse, its inverse, or its negation instead."
examples:
  - example: if_it_is_raining_then_the_ground_is_wet
  - example: if_n_is_divisible_by_4_then_n_is_even
  - example: if_x_gt_2_then_x_squared_gt_4
---
## The negation is not a conditional

A common mistake is to negate "if $P$, then $Q$" as "if $P$, then not $Q$."
The [negation](/dictionary/definitions/negation) is "$P$ and not $Q$": a conditional statement fails only when its hypothesis holds and its [conclusion](/dictionary/definitions/conclusion) does not.
For a statement about all objects, such as "for every [integer](/dictionary/definitions/integer) $n$, if $n$ is divisible by $4$, then $n$ is even," the negation is "some integer $n$ is divisible by $4$ and not even."

## Proof by contrapositive

Because the [contrapositive](/dictionary/definitions/contrapositive) is equivalent to the original statement, a proof of "if not $Q$, then not $P$" proves "if $P$, then $Q$."
A proof of the [converse](/dictionary/definitions/converse-statement) or the [inverse](/dictionary/definitions/inverse-statement) does not.
