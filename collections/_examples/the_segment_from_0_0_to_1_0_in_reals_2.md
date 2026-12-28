---
title: 'The segment $S$ from $(0, 0)$ to $(1, 0)$, as a subset of $\reals^2$'
level: undergraduate
description: >-
  The set $S = \setdef{(t, 0) \suchthat 0 \leq t \leq 1}$ is a line segment from $(0, 0)$ to $(1, 0)$.
values:
  interior: '$\operatorname{int} S = \emptyset$'
  relative_interior: '$\operatorname{ri} S = \setdef{(t, 0) \suchthat 0 < t < 1}$'
why:
  interior: >-
    The interior of $S$ is empty, because every open disk around a point of $S$ contains points above $S$, which are not in $S$.
  relative_interior: >-
    The relative interior of $S$ is $S$ without its endpoints, because the affine hull of $S$ is the $x$-axis, and in the $x$-axis every point $(t, 0)$ with $0 < t < 1$ has an open interval around it inside $S$.
---
