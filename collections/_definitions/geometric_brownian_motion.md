---
title: Geometric Brownian Motion
term: geometric Brownian motion
applies_to: random processes
levels:
  undergraduate:
    context: probability
    text: |-
      Consider a [Brownian motion](/dictionary/definitions/brownian-motion) $W$.
      The _geometric Brownian motion_ with drift $\mu$, volatility $\sigma > 0$, and starting value $S_0 > 0$ is the process

      $$S_t = S_0 \exp\left( \left(\mu - \tfrac{1}{2} \sigma^2\right) t + \sigma W_t \right).$$
    figure:
      widget: sample-paths
      params:
        processes: [gbm]
        mean: true
      alt: "One sample path of a geometric Brownian motion S_t with S_0 = 1 for times from 0 to 10: a positive path that wiggles at random, with bigger wiggles where it is higher, and the expected value E[S_t] = S_0 e^(μt) as a dashed curve. Sliders set the drift μ and the volatility σ, which reshape the same sample, and a button draws a new sample. The reader drags t along the time axis, and S_t is labeled beside the point of the path at t."
properties:
  - |-
    A geometric Brownian motion solves the [stochastic differential equation](/dictionary/definitions/stochastic-differential-equation)

    $$\diff{S}_t = \mu S_t \dt + \sigma S_t \diff{W}_t,$$

    so its changes are proportional to its current value.
  - |-
    For each time $t$, the value $S_t$ of a geometric Brownian motion is positive.
  - |-
    The logarithm $\ln S_t$ of a geometric Brownian motion is a [Brownian motion](/dictionary/definitions/brownian-motion) with drift, so each $S_t$ has a [lognormal distribution](/dictionary/definitions/lognormal-distribution).
  - |-
    The [expected value](/dictionary/definitions/expected-value) of a geometric Brownian motion is $\mathbb{E}[S_t] = S_0 e^{\mu t}$.
---
Geometric Brownian motion is the model of stock prices in the Black–Scholes model of option pricing.
