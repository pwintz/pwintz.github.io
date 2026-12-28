---
published: false
title: Special Orthogonal Group vs. Special Euclidean Group
kind: hierarchy
areas: [algebra, geometry, physics]
summary: >
  The special orthogonal group and the special Euclidean group describe the motions of a rigid body, which keep distances and do not mirror the body.
  The [special orthogonal group](/dictionary/definitions/special-orthogonal-group) $SO(n)$ contains the [rotations](/dictionary/definitions/rotation) about the origin, given by the matrices $R$ such that $R\trans R = I$ and $\det R = 1$, so it describes the [orientation](/dictionary/definitions/orientation-rigid-body) of a body.
  The [special Euclidean group](/dictionary/definitions/special-euclidean-group) $SE(n)$ contains the maps $\vect{x} \mapsto R \vect{x} + \vect{p}$ with $R$ in $SO(n)$, so it adds translations and describes both the orientation and the position of a body.
relation:
  - context: 'Identifying each rotation $R$ with the map $\vect{x} \mapsto R \vect{x}$, which fixes the origin:'
    relation: '$SO(n) \subset SE(n)$'
terms:
  - special_orthogonal_group
  - special_euclidean_group
examples_note: >-
  Each cell says whether the map of the plane, or its matrix, is an element of $SO(2)$ or $SE(2)$.
examples:
  - example: rotation_of_the_plane_by_90
  - example: the_translation_x_to_x_plus_2_minus_1_of_the_plane
  - example: the_rotation_of_the_plane_by_90_degrees_about_the_point_1_0
  - example: the_reflection_of_the_plane_across_the_x_axis
see_also:
  - rotation_vs_orientation
  - representations_of_orientation_and_rotation
---
## Dimensions

The group $SO(3)$ of [rotations](/dictionary/definitions/rotation) of space has dimension $3$, one for each independent angle, and the group $SE(3)$ of rigid motions of space has dimension $6$: three for the [orientation](/dictionary/definitions/orientation-rigid-body) and three for the position.
In the plane, $SO(2)$ has dimension $1$, the angle, and $SE(2)$ has dimension $3$: the angle and the two coordinates of the position.

## Rotations about other points

A rotation about a point $\vect{c}$ other than the origin is in $SE(n)$ but not in $SO(n)$, because it moves the origin.
It is the map $\vect{x} \mapsto R (\vect{x} - \vect{c}) + \vect{c}$, whose translation part is $\vect{p} = \vect{c} - R \vect{c}$.
See [this example](/dictionary/examples/the-rotation-of-the-plane-by-90-degrees-about-the-point-1-0).
