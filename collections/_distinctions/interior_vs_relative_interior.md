---
published: false
title: Interior vs. Relative Interior
kind: hierarchy
areas: [sets, topology, geometry]
summary: >
  The interior and the relative interior of a set $S \subseteq \reals^n$ are both made of the points of $S$ that are surrounded by points of $S$.
  For the [interior](/dictionary/definitions/interior), the surrounding points are all points of $\reals^n$ near the point.
  For the [relative interior](/dictionary/definitions/relative-interior), they are only the nearby points of the [affine hull](/dictionary/definitions/affine-hull) of $S$, the smallest flat set ([line](/dictionary/definitions/line), plane, …) that contains $S$.
  So a flat set, such as a segment in the plane, has an empty interior but a nonempty relative interior.
relation:
  - context: 'For every set $S \subseteq \reals^n$:'
    relation: interior ⊆ relative interior
  - context: 'If the affine hull of $S$ is all of $\reals^n$:'
    relation: interior = relative interior
terms:
  - interior
  - relative_interior
examples:
  - example: closed_unit_disk
  - example: the_segment_from_0_0_to_1_0_in_reals_2
  - example: the_unit_disk_in_the_plane_z_eq_0_in_reals_3
  - example: the_point_1_1_as_a_subset_of_reals_2
see_also:
  - interior_vs_exterior_vs_boundary
---
## Why convex analysis uses the relative interior

Many theorems about [convex sets](/dictionary/definitions/convex-set) need a point that is surrounded by the set, such as the condition in Slater's constraint qualification or the theorem that two convex sets can be properly separated.
A convex set with no interior points, such as a segment, still has [relative interior](/dictionary/definitions/relative-interior) points, so the theorems are stated with the relative interior to cover flat sets.

## Relative interior and the boundary

The relative boundary $\closureOf{S} \setdiff \operatorname{ri} S$ of a segment is its two endpoints, but its boundary in $\reals^2$ is the whole segment.
