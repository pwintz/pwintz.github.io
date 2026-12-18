---
published: false
title: Tangent Cone vs. Dubovitskii–Milyutin Cone
kind: hierarchy
areas: [set-valued-analysis, analysis, geometry]
summary: >
  The tangent cone and the Dubovitskii–Milyutin cone of a set $K$ at a point $\vect{x}$ both contain directions in which a point can move from $\vect{x}$ and stay in $K$, and they are used to state optimality conditions with constraints.
  The [tangent cone](/dictionary/definitions/contingent-cone) (contingent cone) contains a direction $\vect{v}$ if some points of $K$ approach $\vect{x}$ from the direction $\vect{v}$, so it includes directions that only graze $K$.
  The [Dubovitskii–Milyutin cone](/dictionary/definitions/dubovitskii-milyutin-cone) contains a direction $\vect{v}$ only if moving from $\vect{x}$ in $\vect{v}$, or in every direction near $\vect{v}$, stays inside $K$ for a short time, so it contains only directions that point into the interior of $K$.
relation: >-
  The Dubovitskii–Milyutin cone is an open subset of the tangent cone, which is closed.
terms:
  - contingent_cone
  - dubovitskii_milyutin_cone
examples_note: >-
  Each cell is the cone of the set at the point.
examples:
  - example: the_closed_unit_disk_and_its_center_0_0
  - example: the_closed_unit_disk_and_its_boundary_point_1_0
  - example: the_square_minus_1_1_squared_and_its_corner_1_1
  - example: the_unit_circle_and_its_point_1_0
see_also:
  - types_of_tangent_spaces
  - polar_set_vs_dual_cone_vs_normal_cone_vs_tangent_cone
---
## Complements

The [Dubovitskii–Milyutin cone](/dictionary/definitions/dubovitskii-milyutin-cone) of $K$ at $\vect{x}$ is the [complement](/dictionary/definitions/complement-of-set) of the [tangent cone](/dictionary/definitions/contingent-cone) of the complement of $K$:

$$D_K(\vect{x}) = \reals^n \setdiff T_{\reals^n \setdiff K}(\vect{x}).$$

So a direction is in the Dubovitskii–Milyutin cone of $K$ exactly when no points outside $K$ approach $\vect{x}$ from that direction.

## Use in optimization

The Dubovitskii–Milyutin approach to necessary conditions for optimality writes "no direction improves the cost and keeps every constraint" as the statement that some [cones](/dictionary/definitions/cone), one for the cost and one for each inequality constraint, have an empty [intersection](/dictionary/definitions/set-intersection).
Open cones are used for the cost and for inequality constraints, because the separation theorems that turn an empty intersection of cones into multipliers need open convex cones.
