---
published: false
title: 'The sequence of sets $S_i = \setdef{1/i}$ in $\reals$'
level: undergraduate
values:
  liminf_sets: '$\bigcup_n \bigcap_{i \geq n} S_i = \emptyset$'
  limsup_sets: '$\bigcap_n \bigcup_{i \geq n} S_i = \emptyset$'
  inner_limit_sets: '$\liminf_{i \to \infty} S_i = \setdef{0}$'
  lower_limit_sets: '$\operatorname{Liminf}_{i \to \infty} S_i = \setdef{0}$'
  outer_limit_sets: '$\limsup_{i \to \infty} S_i = \setdef{0}$'
  upper_limit_sets: '$\operatorname{Limsup}_{i \to \infty} S_i = \setdef{0}$'
why:
  liminf_sets: >-
    The sets $S_i = \setdef{1/i}$ are all different, so no number is in $S_i$ for every $i$ large enough.
  limsup_sets: >-
    Each number is in at most one of the sets $S_i = \setdef{1/i}$, so no number is in infinitely many of them.
    The number $0$ is in none of the sets, even though the points $1/i$ converge to $0$.
  inner_limit_sets: >-
    The inner limit of $S_i = \setdef{1/i}$ is $\setdef{0}$, because the points $x_i = 1/i \in S_i$ converge to $0$.
  lower_limit_sets: >-
    The lower limit of $S_i = \setdef{1/i}$ is $\setdef{0}$, because $d(0, S_i) = 1/i \to 0$, and $d(x, S_i) \to \abs{x} > 0$ for every $x \neq 0$.
  outer_limit_sets: >-
    The outer limit of $S_i = \setdef{1/i}$ is $\setdef{0}$, because every subsequence of points $1/i_k$ converges to $0$.
  upper_limit_sets: >-
    The upper limit of $S_i = \setdef{1/i}$ is $\setdef{0}$, even though $0$ is in none of the sets $S_i$, so the set-theoretic limit superior $\bigcap_n \bigcup_{k \geq n} S_k$ is $\emptyset$.
---
