---
published: false
title: 'The sequence of sets $S_i = \setdef{i}$ in $\reals$'
level: undergraduate
values:
  liminf_sets: '$\bigcup_n \bigcap_{i \geq n} S_i = \emptyset$'
  limsup_sets: '$\bigcap_n \bigcup_{i \geq n} S_i = \emptyset$'
  inner_limit_sets: '$\liminf_{i \to \infty} S_i = \emptyset$'
  lower_limit_sets: '$\operatorname{Liminf}_{i \to \infty} S_i = \emptyset$'
  outer_limit_sets: '$\limsup_{i \to \infty} S_i = \emptyset$'
  upper_limit_sets: '$\operatorname{Limsup}_{i \to \infty} S_i = \emptyset$'
why:
  liminf_sets: >-
    The sets $S_i = \setdef{i}$ are all different, so no number is in $S_i$ for every $i$ large enough.
  limsup_sets: >-
    Each number is in at most one of the sets $S_i = \setdef{i}$, so no number is in infinitely many of them.
  inner_limit_sets: >-
    The inner limit of $S_i = \setdef{i}$ is empty, because the points $x_i = i$ escape to infinity.
  lower_limit_sets: >-
    The lower limit of $S_i = \setdef{i}$ is empty, because $d(x, S_i) = \abs{x - i} \to \infty$ for every $x$.
  outer_limit_sets: >-
    The outer limit of $S_i = \setdef{i}$ is empty, because no subsequence of points $x_k = i_k$ converges.
  upper_limit_sets: >-
    The upper limit of $S_i = \setdef{i}$ is empty, because $d(x, S_i) = \abs{x - i} \to \infty$ for every $x$.
---
