---
published: false
title: Continuous with Probability 1
term: continuous with probability 1
applies_to: stochastic processes
synonyms: [almost surely continuous, a.s. continuous]
levels:
  undergraduate:
    context: probability
    text: |-
      Consider a [stochastic process](/dictionary/definitions/stochastic-process) $(X_t)_{t \in T}$, indexed by an interval $T$, on a [probability space](/dictionary/definitions/probability-space) $(\Omega, \mathcal{F}, P)$.
      The process is _continuous with probability $1$_ if its [sample paths](/dictionary/definitions/sample-path) are [continuous](/dictionary/definitions/continuous) for all outcomes outside an event of [probability](/dictionary/definitions/probability) $0$:

      $$P\left(\setdef{\omega \in \Omega : t \mapsto X_t(\omega) \text{ is continuous}}\right) = 1.$$
properties:
  - |-
    The [sample paths](/dictionary/definitions/sample-path) of a [Brownian motion](/dictionary/definitions/brownian-motion) are continuous with probability $1$.
  - |-
    A process that is continuous with probability $1$ can still have some [sample paths](/dictionary/definitions/sample-path) that are not continuous, as long as the outcomes that give them have probability $0$.
---
