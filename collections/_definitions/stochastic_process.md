---
title: Stochastic Process
term: stochastic process
applies_to: probability
synonyms: [random process]
levels:
  high-school:
    text: |-
      A _stochastic process_ is a quantity that changes randomly over time. 
      That is, at each time, the value of the quantity is random.
    figure:
      widget: sample-paths
      params:
        processes: [random-walk, poisson, brownian, gbm]
        paths: 3
      alt: "Three samples of a stochastic process over time, each a different path, for a process picked from a menu: a random walk, a Poisson process, a Brownian motion, or a geometric Brownian motion. The reader drags a time t along the time axis, and the three values at t are marked, which differ from sample to sample. A button draws new samples."
  undergraduate:
    context: probability
    text: |-
      A _stochastic process_ is a collection $(X_t)_{t \in T}$ of [random variables](/dictionary/definitions/random-variable) on one [probability space](/dictionary/definitions/probability-space), indexed by a set $T$ of times, such as $\nats$ or $[0, \infty)$.
    figure:
      widget: sample-paths
      params:
        processes: [random-walk, poisson, brownian, gbm]
        paths: 3
      alt: "Three sample paths t ↦ X_t(ω) of a stochastic process, for three outcomes ω, for a process picked from a menu: a random walk (in discrete time), a Poisson process, a Brownian motion, or a geometric Brownian motion. The reader drags a time t along the time axis, and the values of the three paths at t, which are values of the random variable X_t, are marked. A button draws new samples."
properties:
  - |-
    For each outcome $\omega$, the function $t \mapsto X_t(\omega)$ is called a [sample path](/dictionary/definitions/sample-path) of the process.
  - |-
    A stochastic process is in discrete time if $T$ is [countable](/dictionary/definitions/countable), such as $\nats$, and in [continuous](/dictionary/definitions/continuous) time if $T$ is an interval, such as $[0, \infty)$.
---
