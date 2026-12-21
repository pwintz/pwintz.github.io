---
# TODO (Claude): Add a figure. Base the design on the figure for Poisson processes.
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
properties:
  # TODO (Claude): Create page and link "stochastic differential equation".
  - |-
    A geometric Brownian motion solves the stochastic differential equation

    $$\diff{S}_t = \mu S_t \dt + \sigma S_t \diff{W}_t,$$

    so its changes are proportional to its current value.
  - |-
    For each time $t$, the value $S_t$ of a geometric Brownian motion is positive.
  # TODO (Claude): Create page and link "lognormal distribution"
  - |-
    The logarithm $\ln S_t$ of a geometric Brownian motion is a [Brownian motion](/dictionary/definitions/brownian-motion) with drift, so each $S_t$ has a lognormal distribution.
  - |-
    The [expected value](/dictionary/definitions/expected-value) of a geometric Brownian motion is $\mathbb{E}[S_t] = S_0 e^{\mu t}$.
---
Geometric Brownian motion is the model of stock prices in the Black–Scholes model of option pricing.
