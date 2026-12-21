---
title: Poisson Process
term: Poisson process
applies_to: random processes
levels:
  high-school:
    text: |-
      Consider events that happen independently of each other at a constant average rate $\lambda$.
      The _Poisson process_ of the events is the count $N_t$ of the events that have happened up to time $t$.
    figure:
      widget: poisson-process
      alt: "One sample of a Poisson process: the count N_t of the events up to time t, a step function that jumps up by 1 at each event, for times from 0 to 10, with the events marked on the time axis. The reader sets the rate λ with a slider, draws a new sample with a button, and drags t along the time axis, and N_t is labeled beside the point at t."
  undergraduate:
    context: probability
    text: |-
      A _Poisson process_ with rate $\lambda > 0$ is a [stochastic process](/dictionary/definitions/stochastic-process) $(N_t)_{t \geq 0}$ with $N_0 = 0$ such that

      1. the increments $N_t - N_s$ over disjoint time intervals $(s, t]$ are independent, and
      2. for $s < t$, the increment $N_t - N_s$ has a [Poisson distribution](/dictionary/definitions/poisson-distribution) with mean $\lambda (t - s)$.
    figure:
      widget: poisson-process
      params:
        mean: true
      alt: "One sample path of a Poisson process with rate λ, a step function that jumps up by 1 at each event, for times from 0 to 10, with the events marked on the time axis and the mean λt of N_t as a dashed line. The reader sets λ with a slider, draws a new sample with a button, and drags t along the time axis, and N_t is labeled beside the point at t."
properties:
  - |-
    The times between consecutive events of a Poisson process are independent and have an [exponential distribution](/dictionary/definitions/exponential-distribution) with rate $\lambda$.
  - |-
    The sample paths of a Poisson process are step functions that jump up by $1$ at each event.
---
