---
title: 'The set $C = \setdef{(1, 1)}$, as a subset of $\reals^2$'
level: undergraduate
detail: >-
  The [singleton set](/dictionary/definitions/singleton) $C$ contains only the point $(1, 1)$.
values:
  interior: '$\operatorname{int} C = \emptyset$'
  relative_interior: '$\operatorname{ri} C = \setdef{(1, 1)}$'
  convex_hull: '$\operatorname{conv} C = \setdef{(1, 1)}$'
  conical_hull: '$\operatorname{cone} C$ is the ray $\setdef{t (1, 1) \suchthat t \geq 0}$'
  affine_hull: '$\operatorname{aff} C = \setdef{(1, 1)}$'
  span: '$\operatorname{span} C$ is the line $y = x$'
is: [
  singleton,
  affine_set
]
is_not: [linear_subspace]
why:
  singleton: >-
    The set $C$ is a singleton, because its only element is the point $(1, 1)$.
  interior: >-
    Every open disk around $(1, 1)$ contains points that are not in $C$.
  relative_interior: >-
    The affine hull of $C$ is $C$ itself, so every point of the affine hull near $(1, 1)$ is in $C$.
  linear_subspace: >-
    The set $C$ is not a linear subspace of $\reals^2$, because $C$ does not contain $(0, 0)$.
  affine_set: >-
    The set $C$ is an affine set, because the only point of $C$ is $(1, 1)$, and $\theta (1, 1) + (1 - \theta) (1, 1) = (1, 1)$ for every real number $\theta$.
  convex_hull: >-
    Every convex combination of $(1, 1)$ with itself is $(1, 1)$.
  conical_hull: >-
    The conic combinations of $(1, 1)$ are the multiples $t (1, 1)$ such that $t \geq 0$.
  affine_hull: >-
    Every affine combination of $(1, 1)$ with itself is $(1, 1)$.
  span: >-
    The linear combinations of $(1, 1)$ are its multiples $t (1, 1) = (t, t)$, which are the points of the line $y = x$.
---
