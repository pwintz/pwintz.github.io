---
published: false
title: 'The constant sequence of sets $S_i = (0, 1)$ in $\reals$'
level: undergraduate
values:
  liminf_sets: '$\bigcup_n \bigcap_{i \geq n} S_i = (0, 1)$'
  limsup_sets: '$\bigcap_n \bigcup_{i \geq n} S_i = (0, 1)$'
  inner_limit_sets: '$\liminf_{i \to \infty} S_i = [0, 1]$'
  lower_limit_sets: '$\operatorname{Liminf}_{i \to \infty} S_i = [0, 1]$'
  outer_limit_sets: '$\limsup_{i \to \infty} S_i = [0, 1]$'
  upper_limit_sets: '$\operatorname{Limsup}_{i \to \infty} S_i = [0, 1]$'
why:
  liminf_sets: >-
    A number is in $S_i = (0, 1)$ for every $i$ large enough if and only if the number is in $(0, 1)$, because all of the sets are the same.
  limsup_sets: >-
    A number is in $S_i = (0, 1)$ for infinitely many $i$ if and only if the number is in $(0, 1)$, because all of the sets are the same.
    The endpoints $0$ and $1$ are in none of the sets.
  inner_limit_sets: >-
    The inner limit of the constant sequence $S_i = (0, 1)$ is the closure $[0, 1]$, because the endpoints are limits of points of $(0, 1)$, such as $x_i = 1/i$.
  lower_limit_sets: >-
    The lower limit of the constant sequence $S_i = (0, 1)$ is $[0, 1]$, because $d(x, (0, 1)) = 0$ exactly when $x \in [0, 1]$.
  outer_limit_sets: >-
    The outer limit of the constant sequence $S_i = (0, 1)$ is the closure $[0, 1]$, because every limit of points of $(0, 1)$ is in $[0, 1]$.
  upper_limit_sets: >-
    The upper limit of the constant sequence $S_i = (0, 1)$ is $[0, 1]$, because $d(x, (0, 1)) = 0$ exactly when $x \in [0, 1]$.
---
