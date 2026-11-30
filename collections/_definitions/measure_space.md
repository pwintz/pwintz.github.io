---
published: false
title: Measure Space
term: measure space
applies_to: sets
synonyms: ['$(X, \mathcal{F}, \mu)$']
levels:
  graduate:
    context: measure theory
    text: |-
      A _measure space_ is a triple $(X, \mathcal{F}, \mu)$, where $X$ is a set, $\mathcal{F}$ is a [σ-algebra](/dictionary/definitions/sigma-algebra) on $X$, and $\mu : \mathcal{F} \to [0, \infty]$ is a _measure_: a function such that

      1. $\mu(\emptyset) = 0$, and
      2. $\mu$ is countably additive: $\mu\left(\bigcup_{i} A_i\right) = \sum_{i} \mu(A_i)$ for every sequence of pairwise disjoint sets $A_1, A_2, \dots$ in $\mathcal{F}$.
properties:
  - |-
    The sets in $\mathcal{F}$ are the [measurable sets](/dictionary/definitions/measurable-set) of the measure space.
  - |-
    A [probability space](/dictionary/definitions/probability-space) is a measure space such that $\mu(X) = 1$.
  - |-
    The real numbers with the Lebesgue measurable sets and the [Lebesgue measure](/dictionary/definitions/lebesgue-measure) form a measure space.
---
