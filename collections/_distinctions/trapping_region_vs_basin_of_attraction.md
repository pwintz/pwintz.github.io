---
published: false
title: Trapping Region vs. Basin of Attraction
kind: siblings
areas: [dynamics]
summary: >
  A trapping region and a basin of attraction are both sets of initial states of a dynamical system that lead to an [attractor](/dictionary/definitions/attractor).
  A [trapping region](/dictionary/definitions/trapping-region) is a closed, [bounded](/dictionary/definitions/bounded) set that every solution starting in it stays inside, and on its boundary the flow points strictly inward.
  The [basin of attraction](/dictionary/definitions/basin-of-attraction) of an attractor is the set of all initial states whose solutions converge to that attractor.
  A trapping region is a tool for finding an attractor, which lies inside it, and the trapping region is a [subset](/dictionary/definitions/subset) of the attractor's basin.
terms:
  - trapping_region
  - basin_of_attraction
examples_note: >-
  Each row is a set of initial states of a system.
examples:
  - example: minus_1_1_for_xdot_eq_minus_x
  - example: minus_1_over_2_1_over_2_for_xdot_eq_minus_x_plus
  - example: reals_for_xdot_eq_minus_x_and_its_equilibrium_0
  - example: minus_infinity_1_for_xdot_eq_minus_x_plus_x
  - example: the_annulus_1_over_2_leq_r_leq_2_for_rdot_eq_r_1_minus_r_squared
see_also:
  - types_of_attraction_regions
---
## The attractor inside a trapping region

If $D$ is a [trapping region](/dictionary/definitions/trapping-region) with the flow $\varphi_t$, then the set

$$A = \bigcap_{t \geq 0} \varphi_t(D)$$

is a [compact](/dictionary/definitions/compact) [invariant](/dictionary/definitions/invariant) set that attracts every solution starting in $D$, so $D$ is a [subset](/dictionary/definitions/subset) of the [basin of attraction](/dictionary/definitions/basin-of-attraction) of $A$.
The Poincaré–Bendixson theorem uses a trapping region in the plane that contains no [equilibrium](/dictionary/definitions/equilibrium) to show that a [limit cycle](/dictionary/definitions/limit-cycle) exists.
See [this example](/dictionary/examples/the-annulus-1-over-2-leq-r-leq-2-for-rdot-eq-r-1-minus-r-squared).

## Finding each set

A trapping region is checked locally, by the direction of the flow on its boundary, so it is usually easier to find than a basin of attraction.
A basin of attraction is the largest set of initial states that lead to the [attractor](/dictionary/definitions/attractor), and finding it requires knowing where every solution goes.
