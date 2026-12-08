---
published: false
title: Convergent Series
term: convergent series
applies_to: series
levels:
  high-school:
    text: |-
      Consider a sum with infinitely many terms, such as $1 + 1/2 + 1/4 + 1/8 + \dots$.
      Adding up more and more terms gives the [partial sums](/dictionary/definitions/partial-sum) of the series.
      If the partial sums get closer and closer to a number $S$, then we say the series _converges_ to $S$.
  undergraduate:
    text: |-
      Consider a series $\sum_{k=0}^{\infty} a_k$ with the [partial sums](/dictionary/definitions/partial-sum) $S_n = \sum_{k=0}^{n} a_k$.
      The series _converges_ to $S$ if the sequence $S_0, S_1, S_2, \dots$ of partial sums [converges](/dictionary/definitions/convergent-sequence) to $S$.
      The number $S$ is called the _sum_ of the series, and we write

      $$\sum_{k=0}^{\infty} a_k = S.$$
properties:
  - |-
    If the series $\sum_{k=0}^{\infty} a_k$ converges, then the terms $a_k$ converge to $0$.
  - |-
    A series that does not converge [diverges](/dictionary/definitions/divergent-series).
  - |-
    The geometric series $\sum_{k=0}^{\infty} r^k$ converges to $1/(1 - r)$ if $\abs{r} < 1$.
---
The series $1 + 1/2 + 1/4 + 1/8 + \dots$ converges to $2$ because its partial sums $1, 3/2, 7/4, 15/8, \dots$ converge to $2$.
