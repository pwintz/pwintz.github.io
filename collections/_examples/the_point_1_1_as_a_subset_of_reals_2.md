---
published: false
title: 'The one-point set $\setdef{(1, 1)}$, as a subset of $\reals^2$'
level: undergraduate
values:
  interior: '$\emptyset$'
  relative_interior: '$\setdef{(1, 1)}$'
  convex_hull: '$\setdef{(1, 1)}$'
  conical_hull: 'The ray $\setdef{t (1, 1) \suchthat t \geq 0}$'
  affine_hull: '$\setdef{(1, 1)}$'
  span: 'The line $y = x$'
is: [affine_set]
is_not: [linear_subspace]
why:
  interior: >-
    The interior of the one-point set $\setdef{(1, 1)}$ in $\reals^2$ is empty, because every open disk around $(1, 1)$ contains other points.
  relative_interior: >-
    The relative interior of the one-point set $\setdef{(1, 1)}$ in $\reals^2$ is the set itself, because its affine hull is $\setdef{(1, 1)}$, and the only point of the affine hull near $(1, 1)$ is $(1, 1)$.
  linear_subspace: >-
    The one-point set $\setdef{(1, 1)}$ is not a linear subspace of $\reals^2$, because it does not contain $(0, 0)$.
  affine_set: >-
    The one-point set $\setdef{(1, 1)}$ is an affine set, because its only point is $(1, 1)$, and $\theta (1, 1) + (1 - \theta)(1, 1) = (1, 1)$ for every number $\theta$.
  convex_hull: >-
    The convex hull of the one-point set $\setdef{(1, 1)}$ is the set itself, because every convex combination of $(1, 1)$ with itself is $(1, 1)$.
  conical_hull: >-
    The conical hull of the one-point set $\setdef{(1, 1)}$ is the ray of the multiples $t (1, 1)$ such that $t \geq 0$, which are the conic combinations of the point $(1, 1)$.
  affine_hull: >-
    The affine hull of the one-point set $\setdef{(1, 1)}$ is the set itself, because the only affine combination of $(1, 1)$ with itself is $(1, 1)$.
  span: >-
    The span of the one-point set $\setdef{(1, 1)}$ is the line $y = x$, the set of multiples $c (1, 1)$.
---
