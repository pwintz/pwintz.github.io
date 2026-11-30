---
title: Uniformly Continuous Function
term: uniformly continuous
applies_to: functions
levels:
  high-school:
    text: |-
      A function $f : \reals \to \reals$ is _uniformly continuous_ if, for every $\varepsilon > 0$, there exists $\delta > 0$ such that, for all numbers $x$ and $y$ that are less than $\delta$ apart, the values $f(x)$ and $f(y)$ are less than $\varepsilon$ apart:

      $$\abs{x - y} < \delta \quad \text{implies} \quad \abs{f(x) - f(y)} < \varepsilon.$$

      The choice of $\delta$ depends only on $\varepsilon$, so the same $\delta$ works at every point.
  undergraduate:
    context: metric spaces
    text: |-
      Consider a function $f : X \to Y$ between [metric spaces](/dictionary/definitions/metric-space).
      The function $f$ is _uniformly continuous_ if for every $\varepsilon > 0$, there exists $\delta > 0$ such that

      $$d(f(x), f(y)) < \varepsilon \quad \text{for all } x, y \in X \text{ such that } d(x, y) < \delta.$$

      The choice of $\delta$ depends only on $\varepsilon$, so the same $\delta$ works at every point.
properties:
  - |-
    Every uniformly continuous function is [continuous](/dictionary/definitions/continuous).
    On a [compact](/dictionary/definitions/compact) domain, every continuous function is uniformly continuous (the Heine–Cantor theorem).
  - |-
    A uniformly continuous function maps Cauchy [sequences](/dictionary/definitions/sequence) to [Cauchy sequences](/dictionary/definitions/cauchy-sequence).
---
