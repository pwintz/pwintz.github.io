---
published: false
title: 'The sequence of sets $S_i = [0, 2]$ for odd $i$ and $S_i = [1, 3]$ for even $i$, in $\reals$'
level: undergraduate
values:
  liminf_sets: '$\bigcup_n \bigcap_{i \geq n} S_i = [1, 2]$'
  limsup_sets: '$\bigcap_n \bigcup_{i \geq n} S_i = [0, 3]$'
  inner_limit_sets: '$\liminf_{i \to \infty} S_i = [1, 2]$'
  lower_limit_sets: '$\operatorname{Liminf}_{i \to \infty} S_i = [1, 2]$'
  outer_limit_sets: '$\limsup_{i \to \infty} S_i = [0, 3]$'
  upper_limit_sets: '$\operatorname{Limsup}_{i \to \infty} S_i = [0, 3]$'
why:
  liminf_sets: >-
    A number is in $S_i$ for every $i$ large enough if and only if the number is in $[0, 2]$ and in $[1, 3]$, and $[0, 2] \cap [1, 3] = [1, 2]$.
  limsup_sets: >-
    A number is in $S_i$ for infinitely many $i$ if and only if the number is in $[0, 2]$ or in $[1, 3]$, and $[0, 2] \cup [1, 3] = [0, 3]$.
  inner_limit_sets: >-
    If $x \in [1, 2]$, then the points $x_i = x$ are in the sets $S_i$ and converge to $x$.
    If $x < 1$, then no points of the sets $[1, 3]$ converge to $x$, and if $x > 2$, then no points of the sets $[0, 2]$ converge to $x$.
  lower_limit_sets: >-
    The distance $d(x, S_i)$ alternates between $d(x, [0, 2])$ and $d(x, [1, 3])$, so $d(x, S_i) \to 0$ if and only if $x$ is in $[0, 2]$ and in $[1, 3]$.
  outer_limit_sets: >-
    If $x \in [0, 2]$, then the points $x_i = x$ are in $S_i$ for every odd $i$, and if $x \in [1, 3]$, then the points $x_i = x$ are in $S_i$ for every even $i$.
    Every other number is outside of the closed set $[0, 3]$, which contains every set $S_i$.
  upper_limit_sets: >-
    The distance $d(x, S_i)$ alternates between $d(x, [0, 2])$ and $d(x, [1, 3])$, so $\liminf_{i \to \infty} d(x, S_i) = 0$ if and only if $x$ is in $[0, 2]$ or in $[1, 3]$.
---
