---
published: false
title: Convex Hull vs. Conical Hull vs. Affine Hull vs. Span
kind: family
areas: [linear-algebra, geometry, sets]
summary: >
  The convex hull, the conical hull, the affine hull, and the span of a set $S$ of vectors are the sets of all combinations $\theta_1 \vect{x}_1 + \dots + \theta_k \vect{x}_k$ of vectors in $S$, with different rules for the coefficients.
  The [convex hull](/dictionary/definitions/convex-hull) uses coefficients that are nonnegative and add up to $1$, so it fills in $S$ like a rubber band stretched around it.
  The [conical hull](/dictionary/definitions/conical-hull) uses coefficients that are nonnegative, so it is the smallest convex [cone](/dictionary/definitions/cone) that contains $S$, made of the [rays](/dictionary/definitions/ray) from the origin through the points of the convex hull.
  The [affine hull](/dictionary/definitions/affine-hull) uses coefficients that add up to $1$, so it is the smallest flat set (point, [line](/dictionary/definitions/line), plane, …) that contains $S$.
  The [span](/dictionary/definitions/span) uses all coefficients, so it is the smallest [linear subspace](/dictionary/definitions/linear-subspace) that contains $S$, which passes through the origin.
relation:
  - relation: '$\operatorname{conv} S \subseteq \operatorname{cone} S \subseteq \Span{S}$'
  - relation: '$\operatorname{conv} S \subseteq \operatorname{aff} S \subseteq \Span{S}$'
terms:
  - convex_hull
  - conical_hull
  - affine_hull
  - span
examples:
  - example: the_point_1_1_as_a_subset_of_reals_2
  - example: the_points_1_0_and_0_1_in_reals_2
  - example: the_points_0_0_1_0_and_0_1_in_reals_2
  - example: the_x_axis_and_the_point_0_1
  - example: the_closed_disk_of_radius_1_around_1_0
see_also:
  - linear_subspace_vs_affine_set
---
## When the hulls are equal

The [affine hull](/dictionary/definitions/affine-hull) of $S$ equals the span of $S$ if and only if the affine hull contains the origin.
The [conical hull](/dictionary/definitions/conical-hull) of $S$ equals the span of $S$ if and only if the conical hull contains $-\vect{x}$ for every $\vect{x}$ in $S$.
The [convex hull](/dictionary/definitions/convex-hull) of $S$ equals $S$ if and only if $S$ is [convex](/dictionary/definitions/convex-set).
The conical hull of $S$ equals $S$ if and only if $S$ is a convex [cone](/dictionary/definitions/cone).
The affine hull of $S$ equals $S$ if and only if $S$ is an [affine set](/dictionary/definitions/affine-set).

## The conical hull and the affine hull

The conical hull of a set need not contain its affine hull, and the affine hull need not contain the conical hull.
See [this example](/dictionary/examples/the-points-1-0-and-0-1-in-reals-2), whose conical hull is the quadrant of the points $(x, y)$ such that $x \geq 0$ and $y \geq 0$, and whose affine hull is the [line](/dictionary/definitions/line) $x + y = 1$.
