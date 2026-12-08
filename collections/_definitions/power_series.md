---
published: false
title: Power Series
term: power series
applies_to: series
levels:
  high-school:
    text: |-
      Consider a number $a$ and an infinite list of numbers $c_0, c_1, c_2, \dots$.
      The _power series_ with the coefficients $c_0, c_1, c_2, \dots$ centered at $a$ is the "[polynomial](/dictionary/definitions/polynomial) with infinitely many terms"

      $$c_0 + c_1 (x - a) + c_2 (x - a)^2 + \dots.$$
  undergraduate:
    text: |-
      Consider a [sequence](/dictionary/definitions/sequence) $c_0, c_1, c_2, \dots$ of [real numbers](/dictionary/definitions/real-number) or [complex numbers](/dictionary/definitions/complex-number) and a number $a$.
      The _power series_ with the coefficients $c_n$ centered at $a$ is the series

      $$\sum_{n=0}^{\infty} c_n (x - a)^n.$$
properties:
  - |-
    For each power series $\sum_{n=0}^{\infty} c_n (x - a)^n$, there is a _radius of convergence_ $R \in [0, \infty]$ such that the series [converges](/dictionary/definitions/convergent-series) if $\abs{x - a} < R$ and [diverges](/dictionary/definitions/divergent-series) if $\abs{x - a} > R$.
  - |-
    Inside its radius of convergence, a power series can be differentiated and integrated term by term.
  - |-
    The [Taylor series](/dictionary/definitions/taylor-series) of a function $f$ at $a$ is the power series with the coefficients $c_n = f^{(n)}(a) / n!$.
---
