---
published: false
title: Stochastic Differential Equation
term: stochastic differential equation
applies_to: stochastic processes
synonyms: [SDE]
levels:
  undergraduate:
    context: probability
    text: |-
      Consider a [Brownian motion](/dictionary/definitions/brownian-motion) $W$ and functions $a$ and $b$.
      A _stochastic differential equation_ is an equation of the form

      $$\diff{X_t} = a(X_t, t) \dt + b(X_t, t) \diff{W_t},$$

      for a [stochastic process](/dictionary/definitions/stochastic-process) $X$.
      It is shorthand for the integral equation

      $$X_t = X_0 + \int_0^t a(X_s, s) \diff{s} + \int_0^t b(X_s, s) \diff{W_s},$$

      in which the last integral is an [Itô integral](/dictionary/definitions/ito-integral).
properties:
  - |-
    The term $a(X_t, t) \dt$ is called the _drift_, and the term $b(X_t, t) \diff{W_t}$ the _diffusion_.
  - |-
    With $b = 0$, a stochastic differential equation is an ordinary [differential equation](/dictionary/definitions/differential-equation).
  - |-
    A [geometric Brownian motion](/dictionary/definitions/geometric-brownian-motion) solves the stochastic differential equation $\diff{S_t} = \mu S_t \dt + \sigma S_t \diff{W_t}$.
---
