---
published: false
title: 'The segment $S$ from $(0, 0)$ to $(1, 0)$, as a subset of $\reals^2$'
level: undergraduate
description: >-
  The segment is the set $S = \setdef{(t, 0) \suchthat 0 \leq t \leq 1}$.
values:
  interior: '$\operatorname{int} S = \emptyset$'
  relative_interior: '$\operatorname{ri} S = \setdef{(t, 0) \suchthat 0 < t < 1}$'
why:
  interior: >-
    The interior of the segment $S$ from $(0, 0)$ to $(1, 0)$ in $\reals^2$ is empty, because every open disk around a point of $S$ contains points above the segment, which are not in $S$.
  relative_interior: >-
    The relative interior of the segment $S$ from $(0, 0)$ to $(1, 0)$ in $\reals^2$ is the segment without its endpoints, because the affine hull of $S$ is the $x$-axis, and in the $x$-axis every point $(t, 0)$ with $0 < t < 1$ has an open interval around it inside $S$.
---
