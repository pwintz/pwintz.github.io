---
title: Cauchy Sequence
term: Cauchy sequence
applies_to: sequences
levels:
  undergraduate:
    context: real numbers
    text: |-
      Consider a [sequence](/dictionary/definitions/sequence) $(a_n)$ of [real numbers](/dictionary/definitions/real-number).
      The sequence is _Cauchy_ if for every $\varepsilon > 0$, there is $N$ such that

      $$\abs{a_m - a_n} < \varepsilon \quad \text{for all } m, n \geq N.$$
  graduate:
    context: metric spaces
    text: |-
      Consider a [sequence](/dictionary/definitions/sequence) $(a_n)$ in a [metric space](/dictionary/definitions/metric-space) $(X, d)$.
      The sequence is _Cauchy_ if for every $\varepsilon > 0$, there is $N$ such that

      $$d(a_m, a_n) < \varepsilon \quad \text{for all } m, n \geq N.$$
properties:
  - |-
    Every [convergent](/dictionary/definitions/convergent-sequence) sequence is Cauchy, but a Cauchy sequence need not converge: in $\rationals$, the decimal approximations $1, 1.4, 1.41, \dots$ of $\sqrt{2}$ are Cauchy but have no limit in $\rationals$.
  - |-
    Unlike convergence, the Cauchy condition does not mention the limit, so it can be checked without knowing the limit in advance.
---
