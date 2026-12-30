---
published: false
title: Types of Limits of Sequences of Sets
kind: family
areas: [set-valued-analysis, analysis]
summary: >
  A [sequence](/dictionary/definitions/sequence) of sets can have a limit, which is used for tangent cones, graphical convergence, and semicontinuity of [set-valued maps](/dictionary/definitions/set-valued-map).
  The [inner limit](/dictionary/definitions/inner-limit-sets) and [lower limit](/dictionary/definitions/lower-limit-sets) contain the points that the sets approach for every $i$ large enough.
  The [outer limit](/dictionary/definitions/outer-limit-sets) and [upper limit](/dictionary/definitions/upper-limit-sets) contain the points that the sets approach for infinitely many $i$.
  "Inner" and "outer" (Rockafellar and Wets) are defined with sequences of points, and "lower" and "upper" (Aubin and Frankowska, after Kuratowski) with distances or [neighborhoods](/dictionary/definitions/neighborhood), but in [metric spaces](/dictionary/definitions/metric-space), the inner limit is the lower limit and the outer limit is the upper limit.
  In set theory and probability, the [limit inferior](/dictionary/definitions/liminf-sets) and the [limit superior](/dictionary/definitions/limsup-sets) of a sequence of sets do not use distances.
  That is, they depend only on which points are in which sets.
relation:
  - context: 'For a sequence of subsets of a metric space:'
    relation: inner limit = lower limit ⊆ outer limit = upper limit
  - relation: limit inferior ⊆ inner limit
  - relation: limit superior ⊆ outer limit
terms:
  - inner_limit_sets
  - lower_limit_sets
  - outer_limit_sets
  - upper_limit_sets
  - liminf_sets
  - limsup_sets
examples_note: >-
  Each cell is the ___ of the sequence of sets in that row.
examples:
  - example: the_sequence_of_sets_s_i_eq_set_1_over_i
  - example: the_constant_sequence_of_sets_s_i_eq_0_1_open
  - example: the_sequence_of_sets_s_i_eq_set_minus_1_to_the_i
    why: >-
      The sequence of sets $S_i = \setdef{(-1)^i}$ has an empty inner (and lower) limit, but its outer (and upper) limit is $\setdef{-1, 1}$, because each of $-1$ and $1$ is approached only by every other set.
  - example: the_sequence_of_sets_s_i_eq_set_i
  - example: the_sequence_of_sets_s_i_eq_0_2_for_odd_i_and_1_3_for_even_i
see_also:
  - types_of_continuous_set-valued
  - types_of_sequence_limits
---
## Notes

- The sequence $(S_i)$ converges (in the Painlevé–Kuratowski sense) when its [inner limit](/dictionary/definitions/inner-limit-sets) and [outer limit](/dictionary/definitions/outer-limit-sets) are equal.
- In [topological spaces](/dictionary/definitions/topological-space) that are not [first countable](/dictionary/definitions/first-countable), the sequence definitions and the [neighborhood](/dictionary/definitions/neighborhood) definitions can differ: the inner limit is a [subset](/dictionary/definitions/subset) of the [lower limit](/dictionary/definitions/lower-limit-sets), and the outer limit is a subset of the [upper limit](/dictionary/definitions/upper-limit-sets).
- The [limit inferior](/dictionary/definitions/liminf) and [limit superior](/dictionary/definitions/limsup) of a sequence of numbers are also called its "lower limit" and "upper limit," and some authors call them its "inner limit" and "outer limit."
- In measure theory and probability, the [limit superior](/dictionary/definitions/limsup-sets) of sets $\bigcap_n \bigcup_{k \geq n} S_k$ and the [limit inferior](/dictionary/definitions/liminf-sets) $\bigcup_n \bigcap_{k \geq n} S_k$ are defined without a [topology](/dictionary/definitions/topology).
  These set-theoretic limits contain only points that belong to the sets themselves, so they can be smaller than the upper and lower limits.
