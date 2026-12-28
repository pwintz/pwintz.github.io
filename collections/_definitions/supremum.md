---
title: Supremum
term: supremum
applies_to: ordered sets
synonyms: [least upper bound, $\sup$]
levels:
  high-school:
    context: sets of real numbers
    text: |-
      Consider a set $S$ of [real numbers](/dictionary/definitions/real-number).
      The _supremum_ of $S$ is the smallest number that is greater than or equal to every element of $S$.
  undergraduate:
    context: sets of real numbers
    text: |-
      Consider a set $S \subset \reals$.
      The _supremum_ of $S$ is a number $M \in \reals$ such that $M$ is the smallest upper bound of $S$.
      
      That is,

      1. $x \leq M$ for all $x \in S$, and
      2. $M \leq M^{\prime}$ for every upper bound $M^{\prime}$ of $S$.
  graduate:
    context: partially ordered sets
    text: |-
      Consider a [partially ordered set](/dictionary/definitions/ordered-set) and a [subset](/dictionary/definitions/subset) $S$ of it, with its upper bounds: the elements $M$ such that $x \leq M$ for every $x \in S$.
      The _supremum_ of $S$ is an upper bound $M$ of $S$ such that

      $$M \leq M^{\prime} \quad \text{for every upper bound } M^{\prime} \text{ of } S.$$
properties:
  - |-
    Every nonempty set of [real numbers](/dictionary/definitions/real-number) that is [bounded](/dictionary/definitions/bounded) above has a supremum.
    This is called the _least-upper-bound property_ of $\reals$.
  - |-
    If the supremum of $S$ belongs to $S$, then it is the [maximum](/dictionary/definitions/maximum) of $S$.
  - |-
    The supremum of $S$ is the negative of the [infimum](/dictionary/definitions/infimum) of the set $\setdef{-x \suchthat x \in S}$.
---
