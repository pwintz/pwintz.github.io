---
title: Brownian Motion
term: Brownian motion
applies_to: random processes
synonyms: [Wiener process, '$W_t$']
levels:
  undergraduate:
    context: probability
    text: |-
      A _Brownian motion_ is a [stochastic process](/dictionary/definitions/stochastic-process) $t \mapsto W_t$ of time $t \geq 0$, starting at $W_0 = 0$, such that

      1. the path $t \mapsto W_t$ is [continuous with probability $1$](/dictionary/definitions/continuous-with-probability-1),
      2. the changes of $W$ over intervals of time that do not overlap are [independent](/dictionary/definitions/statistical-independence): for all times $0 \leq t_0 < t_1 < \cdots < t_k$, the increments $W_{t_1} - W_{t_0}, \; W_{t_2} - W_{t_1}, \; \dots, \; W_{t_k} - W_{t_{k-1}}$ are [independent](/dictionary/definitions/statistical-independence) [random variables](/dictionary/definitions/random-variable), and
      3. each increment $W_t - W_s$, for $s < t$, is [normally distributed](/dictionary/definitions/normal-distribution) with [mean](/dictionary/definitions/expected-value) $\mu = 0$ and [variance](/dictionary/definitions/variance) $\sigma = t - s$.
    figure:
      widget: sample-paths
      alt: "Sample paths of a Brownian motion W_t for times from 0 to 10, traced one after another without end, with the five before the latest one showing as they fade: continuous paths that start at 0 and wiggle up and down at random at every scale. A button pauses and plays. While paused, the whole latest path shows, and the reader drags t along the time axis, and W_t of the latest path is labeled beside its point at t."
properties:
  - |-
    Brownian motion is [continuous](/dictionary/definitions/continuous) but nowhere [differentiable](/dictionary/definitions/differentiable), and its total variation on every interval is infinite.
---
### The notation dW

In stochastic integrals, such as 

$$\int_0^T f(t) \diff{W_t},$$

and in stochastic differential equations, such as

$$\diff{X_t} = a(X_t) \dt + b(X_t) \diff{W_t},$$

the symbol $\diff{W_t}$ stands for the increment of $W$ over a short time $\dt$.
It is not the differential of a differentiable function, because $W$ is nowhere differentiable.
The increment $\diff{W_t}$ has mean $0$ and variance $\dt$, so its typical size is $\sqrt{\dt}$, which is much larger than $\dt$.
This leads to the rule $(\diff{W_t})^2 = \dt$ of Itô calculus.

