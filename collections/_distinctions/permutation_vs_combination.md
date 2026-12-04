---
title: Permutation vs. Combination
kind: siblings
areas: [statistics, sets]
summary: >
  Many counting problems choose $k$ different objects from a set of $n$ objects, and the result is either a permutation or a combination.
  A [permutation](/dictionary/definitions/permutation) is an ordered list of the chosen objects, so $(A, B)$ and $(B, A)$ are different permutations.
  A [combination](/dictionary/definitions/combination) is the set of the chosen objects, with no order, so $\setdef{A, B}$ and $\setdef{B, A}$ are the same combination.
  For the numbers of permutations and combinations, see [$P(n, k)$ vs. $\binom{n}{k}$](/dictionary/distinctions/number-of-permutations-vs-binomial-coefficient).
terms:
  - permutation
  - combination
figure:
  widget: selections
  aspect: 16 / 9
  params:
    n: 3
    k: 2
    show: both
    choose: true
  caption: |-
    Each gray group is one combination (the round bag at its top) with the permutations of its objects (the rows of boxes below the bag).
    Point at a group to highlight it.
  alt: "Each combination of k of n lettered objects drawn as a round bag of tokens, above its permutations drawn as rows of boxes with one token in each box, with menus for n and k in a sentence above it and the count below it."
examples:
  - example: the_ordered_list_a_b_from_a_b_c
  - example: the_set_a_b_from_a_b_c
    why: >-
      The set $\setdef{A, B}$ is one combination, but the same two letters form two permutations, $(A, B)$ and $(B, A)$.
  - example: electing_a_president_and_a_vice_president_from_10_members
  - example: choosing_a_committee_of_2_from_10_members
  - example: drawing_6_lottery_numbers_from_49
see_also:
  - number_of_permutations_vs_binomial_coefficient
---
## Notes

- The everyday word "[combination](/dictionary/definitions/combination)," as in a "combination lock," usually means a [permutation](/dictionary/definitions/permutation), because the order of the numbers matters.

A combination is written as a [set](/dictionary/definitions/set), like $\setdef{A, B, C}$, because the order does not matter, whereas a permutation is written as a list or a [tuple](/dictionary/definitions/sequence), like $(A, B, C)$ or $(C, B, A)$ because the order does matter.