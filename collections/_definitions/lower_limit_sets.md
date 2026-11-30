---
published: false
title: Lower Limit of a Sequence of Sets
term: lower limit
applies_to: sequences of sets
synonyms: [Kuratowski lower limit, '$\operatorname{Liminf}_{n \to \infty} K_n$']
levels:
  undergraduate:
    context: metric spaces (Aubin and Frankowska)
    text: |-
      Consider a [sequence](/dictionary/definitions/sequence) $(K_n)$ of [subsets](/dictionary/definitions/subset) of a [metric space](/dictionary/definitions/metric-space) $X$.
      The _lower limit_ of $(K_n)$ is the set of points whose distance to $K_n$ converges to $0$:

      $$\operatorname{Liminf}_{n \to \infty} K_n = \setdef{x \in X \suchthat \lim_{n \to \infty} d(x, K_n) = 0},$$

      where $d(x, K_n) = \inf_{y \in K_n} d(x, y)$, and $d(x, \emptyset) = \infty$.
  graduate:
    context: topological spaces (Kuratowski)
    text: |-
      Consider a [sequence](/dictionary/definitions/sequence) $(K_n)$ of [subsets](/dictionary/definitions/subset) of a [topological space](/dictionary/definitions/topological-space) $X$.
      The _lower limit_ of $(K_n)$ is the set of points $x \in X$ such that every [neighborhood](/dictionary/definitions/neighborhood) $U$ of $x$ intersects $K_n$ for every $n$ large enough.
properties:
  - |-
    In a [metric space](/dictionary/definitions/metric-space), the lower limit of $(K_n)$ is the set of limits of sequences $(x_n)$ such that $x_n \in K_n$ for every $n$ large enough, which is the [inner limit](/dictionary/definitions/inner-limit-sets).
  - |-
    The lower limit is a [subset](/dictionary/definitions/subset) of the [upper limit](/dictionary/definitions/upper-limit-sets).
  - |-
    The lower limit is a [closed set](/dictionary/definitions/closed-set).
---
Aubin and Frankowska write $\operatorname{Liminf}$ with a capital L to distinguish the lower limit of sets from the [limit inferior](/dictionary/definitions/liminf) of numbers.
