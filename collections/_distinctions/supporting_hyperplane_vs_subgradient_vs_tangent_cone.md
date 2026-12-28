---
published: false
title: Supporting Hyperplane vs. Subgradient vs. Tangent Cone
kind: siblings
areas: [sets, analysis, geometry]
summary: >
  Supporting hyperplanes, subgradients, and tangent cones all describe a set or a function near one point by [straight lines](/dictionary/definitions/line), planes, or [cones](/dictionary/definitions/cone).
  A [supporting hyperplane](/dictionary/definitions/supporting-hyperplane) of a set at a boundary point is a [hyperplane](/dictionary/definitions/hyperplane) through the point with the whole set on one side.
  A [subgradient](/dictionary/definitions/subgradient) of a [convex function](/dictionary/definitions/convex-function) $f$ at $x$ is the slope $g$ of a hyperplane through $(x, f(x))$ that lies below the graph, so it gives a supporting hyperplane of the set of points on or above the graph, called the _epigraph_ of $f$.
  The [tangent cone](/dictionary/definitions/contingent-cone) of a set at a point contains the directions from the point into the set, and it exists even where the set has no supporting hyperplane.
relation:
  - context: 'For a function $f$ and a number or vector $g$:'
    relation: '$g$ is a subgradient of $f$ at $x$ ⇔ the hyperplane $y = f(x) + \ip{g}{z - x}$ supports the epigraph of $f$ at $(x, f(x))$'
  - context: 'At a boundary point of a closed convex set:'
    relation: 'the tangent cone lies on one side of every supporting hyperplane moved to the origin'
terms:
  - supporting_hyperplane
  - subgradient
  - contingent_cone
examples_note: >-
  For a function $f$ at a point $x_0$, the supporting lines and the tangent cone are those of the epigraph of $f$ at $(x_0, f(x_0))$.
examples:
  - example: f_x_eq_x_squared_at_x_eq_1
  - example: f_x_eq_abs_x_at_x_eq_0
  - example: f_x_eq_minus_abs_x_at_x_eq_0
  - example: the_square_minus_1_1_squared_and_its_corner_1_1
see_also:
  - polar_set_vs_dual_cone_vs_normal_cone_vs_tangent_cone
---
## Smooth points and corners

At a point where a [convex function](/dictionary/definitions/convex-function) is [differentiable](/dictionary/definitions/differentiable), its only subgradient is its [gradient](/dictionary/definitions/gradient), and the epigraph has exactly one supporting hyperplane, the tangent [hyperplane](/dictionary/definitions/hyperplane).
At a corner, it has many [subgradients](/dictionary/definitions/subgradient) and many [supporting hyperplanes](/dictionary/definitions/supporting-hyperplane), and the [tangent cone](/dictionary/definitions/contingent-cone) of the epigraph is narrower than a half-space.

## Convexity

Every boundary point of a [convex set](/dictionary/definitions/convex-set) has a supporting hyperplane, and every convex function $f : \reals^n \to \reals$ has a subgradient at every point.
A set that is not convex can have boundary points with no supporting hyperplane, but its tangent cone at each of its points is still defined.
