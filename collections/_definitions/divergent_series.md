---
published: false
title: Divergent Series
term: divergent series
applies_to: series
levels:
  high-school:
    text: |-
      Consider a sum with infinitely many terms, such as $1 + 2 + 3 + \dots$ or $1 - 1 + 1 - 1 + \dots$.
      Adding up more and more terms gives the [partial sums](/dictionary/definitions/partial-sum) of the series.
      If the partial sums do not settle down toward any one number, then we say the series _diverges_.
  undergraduate:
    text: |-
      Consider a series $\sum_{k=0}^{\infty} a_k$ with the [partial sums](/dictionary/definitions/partial-sum) $S_n = \sum_{k=0}^{n} a_k$.
      The series _diverges_ if the sequence $S_0, S_1, S_2, \dots$ of partial sums [diverges](/dictionary/definitions/divergent-sequence).
properties:
  - |-
    If the terms $a_k$ do not converge to $0$, then the series $\sum_{k=0}^{\infty} a_k$ diverges.
  - |-
    The series $\sum_{k=0}^{\infty} a_k$ can diverge even if its terms converge to $0$.
    For example, the harmonic series $1 + 1/2 + 1/3 + 1/4 + \dots$ diverges.
---
The series $1 - 1 + 1 - 1 + \dots$ diverges because its partial sums are $1, 0, 1, 0, \dots$, which oscillate.
The series $1 + 2 + 3 + \dots$ diverges because its partial sums $1, 3, 6, 10, \dots$ grow without bound.
