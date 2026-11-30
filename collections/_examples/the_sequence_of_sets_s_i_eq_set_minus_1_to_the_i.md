---
published: false
title: 'The sequence of sets $S_i = \setdef{(-1)^i}$ in $\reals$'
level: undergraduate
values:
  inner_limit_sets: '$\liminf_{i \to \infty} S_i = \emptyset$'
  lower_limit_sets: '$\operatorname{Liminf}_{i \to \infty} S_i = \emptyset$'
  outer_limit_sets: '$\limsup_{i \to \infty} S_i = \setdef{-1, 1}$'
  upper_limit_sets: '$\operatorname{Limsup}_{i \to \infty} S_i = \setdef{-1, 1}$'
why:
  inner_limit_sets: >-
    The inner limit of $S_i = \setdef{(-1)^i}$ is empty, because the only sequence of points $x_i \in S_i$ is $x_i = (-1)^i$, which does not converge.
  lower_limit_sets: >-
    The lower limit of $S_i = \setdef{(-1)^i}$ is empty, because for every $x$, the distance $d(x, S_i)$ alternates between $\abs{x - 1}$ and $\abs{x + 1}$, which are not both $0$.
  outer_limit_sets: >-
    The outer limit of $S_i = \setdef{(-1)^i}$ is $\setdef{-1, 1}$, because the even-numbered sets are $\setdef{1}$ and the odd-numbered sets are $\setdef{-1}$.
  upper_limit_sets: >-
    The upper limit of $S_i = \setdef{(-1)^i}$ is $\setdef{-1, 1}$, because $d(1, S_i) = 0$ for every even $i$ and $d(-1, S_i) = 0$ for every odd $i$.
---
