---
published: false
title: 'The twisted cubic $C = \setdef{(t, t^2, t^3) \suchthat t \in \reals}$'
level: undergraduate
is: [
  curve,
  affine_variety
]
is_not: [affine_set]
why:
  curve: >-
    $C$ is a curve, because $C$ is the range of the continuous map $t \mapsto (t, t^2, t^3)$ from $\reals$ to $\reals^3$.
  affine_variety: >-
    $C$ is an affine variety, because a point $(x, y, z)$ is in $C$ if and only if $y - x^2 = 0$ and $z - x^3 = 0$.
  affine_set: >-
    $C$ is not an affine set, because $C$ contains the points $(0, 0, 0)$ and $(1, 1, 1)$ but not the point $(1/2, 1/2, 1/2)$ on the line through them.
---
