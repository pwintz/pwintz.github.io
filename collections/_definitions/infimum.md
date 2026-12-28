---
title: Infimum
term: infimum
applies_to: ordered sets
synonyms: [greatest lower bound, $\inf$]
levels:
  high-school:
    context: sets of real numbers
    text: |-
      Consider a set $S$ of [real numbers](/dictionary/definitions/real-number).
      The _infimum_ of $S$ is the largest number that is less than or equal to every element of $S$.
  undergraduate:
    context: sets of real numbers
    text: |-
      Consider a set $S \subset \reals$.
      The _infimum_ of $S$ is a number $m \in \reals$ such that $m$ is the largest [lower bound](/dictionary/definitions/lower-bound) of $S$.

      That is,

      1. $m \leq x$ for all $x \in S$, and
      2. $m^{\prime} \leq m$ for every lower bound $m^{\prime}$ of $S$.
  graduate:
    context: partially ordered sets
    text: |-
      Consider a [partially ordered set](/dictionary/definitions/ordered-set) and a [subset](/dictionary/definitions/subset) $S$ of it.
      The _infimum_ of $S$ is a [lower bound](/dictionary/definitions/lower-bound) $m$ of $S$ such that

      $$m^{\prime} \leq m \quad \text{for every lower bound } m^{\prime} \text{ of } S.$$
properties:
  - |-
    Every nonempty set of [real numbers](/dictionary/definitions/real-number) that is [bounded](/dictionary/definitions/bounded) below has an infimum.
    This is called the _greatest-lower-bound property_ of $\reals$, and it fails in $\rationals$.
  - |-
    If the infimum of $S$ belongs to $S$, then it is the minimum of $S$.
---
