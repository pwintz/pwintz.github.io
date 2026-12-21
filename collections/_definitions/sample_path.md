---
published: false
title: Sample Path
term: sample path
applies_to: stochastic processes
synonyms: [realization, trajectory]
levels:
  high-school:
    text: |-
      Consider a [stochastic process](/dictionary/definitions/stochastic-process), a quantity that changes randomly over time.
      A _sample path_ of the process is one way that the quantity can actually turn out over time: the graph of its values at all times in one run of the random experiment.
    figure:
      widget: sample-paths
      params:
        processes: [random-walk, poisson, brownian, gbm]
      alt: "Sample paths of a stochastic process over time, each a different way the process can turn out, traced one after another without end, with the five before the latest one showing as they fade, for a process picked from a menu: a random walk, a Poisson process, a Brownian motion, or a geometric Brownian motion. A button pauses and plays. While paused, the whole latest path shows, and the reader drags a time t along the time axis, and the value at t of the latest sample path is marked."
  undergraduate:
    context: probability
    text: |-
      Consider a [stochastic process](/dictionary/definitions/stochastic-process) $(X_t)_{t \in T}$ on a [probability space](/dictionary/definitions/probability-space) $(\Omega, \mathcal{F}, P)$.
      For each outcome $\omega \in \Omega$, the _sample path_ of the process at $\omega$ is the function

      $$t \mapsto X_t(\omega)$$

      from $T$ to the values of the process.
properties:
  - |-
    A [stochastic process](/dictionary/definitions/stochastic-process) can be seen as a random function: a function from outcomes $\omega$ to sample paths.
  - |-
    The sample paths of a [Poisson process](/dictionary/definitions/poisson-process) are step functions, and those of a [Brownian motion](/dictionary/definitions/brownian-motion) are [continuous with probability $1$](/dictionary/definitions/continuous-with-probability-1).
---
