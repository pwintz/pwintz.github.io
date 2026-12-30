---
published: false
title: Upper Limit of a Sequence of Sets
term: upper limit
applies_to: sequences of sets
synonyms: [Kuratowski upper limit, '$\operatorname{Limsup}_{n \to \infty} K_n$']
levels:
  undergraduate:
    context: metric spaces (Aubin and Frankowska)
    text: |-
      Consider a [sequence](/dictionary/definitions/sequence) $(K_n)$ of [subsets](/dictionary/definitions/subset) of a [metric space](/dictionary/definitions/metric-space) $X$.
      The _upper limit_ of $(K_n)$ is the set of points whose distance to $K_n$ has [limit inferior](/dictionary/definitions/liminf) $0$:

      $$\operatorname{Limsup}_{n \to \infty} K_n = \setdef{x \in X \suchthat \liminf_{n \to \infty} d(x, K_n) = 0},$$

      where $d(x, K_n) = \inf_{y \in K_n} d(x, y)$, and $d(x, \emptyset) = \infty$.
  graduate:
    context: topological spaces (Kuratowski)
    text: |-
      Consider a [sequence](/dictionary/definitions/sequence) $(K_n)$ of [subsets](/dictionary/definitions/subset) of a [topological space](/dictionary/definitions/topological-space) $X$.
      The _upper limit_ of $(K_n)$ is the set of points $x \in X$ such that every [neighborhood](/dictionary/definitions/neighborhood) $U$ of $x$ intersects $K_n$ for infinitely many $n$.
properties:
  - |-
    In a [metric space](/dictionary/definitions/metric-space), the upper limit of $(K_n)$ is the set of limits of sequences $x_k \in K_{n_k}$ for subsequences $(K_{n_k})$, which is the [outer limit](/dictionary/definitions/outer-limit-sets).
  - |-
    The upper limit contains the [lower limit](/dictionary/definitions/lower-limit-sets).
  - |-
    The upper limit is a [closed set](/dictionary/definitions/closed-set).
---
Aubin and Frankowska write $\operatorname{Limsup}$ with a capital L to distinguish the upper limit of sets from the [limit superior](/dictionary/definitions/limsup) of numbers.

The upper limit is not the set-theoretic [limit superior](/dictionary/definitions/limsup-sets) $\bigcap_{n} \bigcup_{k \geq n} K_k$, which is the set of points that belong to infinitely many of the sets $K_n$.
The set-theoretic limit superior is a [subset](/dictionary/definitions/subset) of the upper limit, and the closure of the set-theoretic limit superior can still be smaller than the upper limit.
