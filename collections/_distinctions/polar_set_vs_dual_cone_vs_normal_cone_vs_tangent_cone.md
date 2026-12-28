---
published: false
title: Polar Set vs. Dual Cone vs. Normal Cone vs. Tangent Cone
kind: family
areas: [sets, analysis, geometry]
summary: >
  These four sets are built from a set $S \subseteq \reals^n$ by [inner products](/dictionary/definitions/inner-product), and they are easy to confuse because each one reverses inequalities in a similar way.
  The [polar set](/dictionary/definitions/polar-set) $S^{\circ}$ and the [dual cone](/dictionary/definitions/dual-cone) $S^{\ast}$ depend only on $S$: they contain the vectors $\vect{y}$ such that $\ip{\vect{x}}{\vect{y}} \leq 1$ (polar) or $\ip{\vect{x}}{\vect{y}} \geq 0$ (dual) for every $\vect{x} \in S$.
  The [normal cone](/dictionary/definitions/normal-cone) and the [tangent cone](/dictionary/definitions/contingent-cone) (also called the contingent cone) depend on $S$ and a point $\vect{x}$ of $S$: the tangent cone contains the directions from $\vect{x}$ into $S$, and the normal cone contains the directions that make an angle of at least $90^{\circ}$ with every direction from $\vect{x}$ into a [convex](/dictionary/definitions/convex-set) set $S$.
relation:
  - context: 'For the polar set and the dual cone of a cone $K$:'
    relation: '$K^{\circ} = -K^{\ast}$'
  - context: 'For the normal cone and the tangent cone of a closed convex set $C$:'
    relation: '$N_C(\vect{x}) = T_C(\vect{x})^{\circ}$'
terms:
  - polar_set
  - dual_cone
  - normal_cone
  - contingent_cone
examples_note: >-
  Each cell is the polar set or dual cone of the set, or its normal cone or tangent cone at the point.
examples:
  - example: the_square_minus_1_1_squared_and_its_corner_1_1
  - example: the_wedge_0_leq_y_leq_x_and_its_vertex_0_0
  - example: the_closed_unit_disk_and_its_boundary_point_1_0
see_also:
  - types_of_tangent_spaces
  - supporting_hyperplane_vs_subgradient_vs_tangent_cone
---
## Sets and cones

The [polar set](/dictionary/definitions/polar-set) and the dual cone are defined for every set, but the polar set of a set that is not a [cone](/dictionary/definitions/cone) is usually not a cone, and the dual cone of a set that contains both $\vect{x}$ and $-\vect{x}$ for each of its points is only $\setdef{\vect{0}}$.
See [this example](/dictionary/examples/the-square-minus-1-1-squared-and-its-corner-1-1).
For a cone $K$, the inequality $\ip{\vect{x}}{\vect{y}} \leq 1$ for every $\vect{x} \in K$ is the same as $\ip{\vect{x}}{\vect{y}} \leq 0$ for every $\vect{x} \in K$, because $K$ contains every positive multiple of $\vect{x}$, so the polar set of a cone is a cone.

## Two sign conventions

Some authors call $K^{\circ} = \setdef{\vect{y} \suchthat \ip{\vect{x}}{\vect{y}} \leq 0 \text{ for every } \vect{x} \in K}$ the _negative dual cone_ or the _polar cone_, and use "dual cone" for either sign.
Check the inequality before using a result about [dual cones](/dictionary/definitions/dual-cone).
