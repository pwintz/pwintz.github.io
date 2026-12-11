---
published: false
title: Zero-Order Hold
term: zero-order hold
applies_to: sampled signals
synonyms: [ZOH]
levels:
  undergraduate:
    text: |-
      Consider a sequence of values $u_0, u_1, u_2, \dots$, such as the outputs of a digital [controller](/dictionary/definitions/controller), one for each sampling time $t_k = k T$, where $T > 0$ is the sampling period.
      A _zero-order hold_ converts the sequence into a piecewise-constant signal by holding each value until the next sampling time:

      $$u(t) = u_k \quad \text{for } k T \leq t < (k + 1) T.$$
properties:
  - |-
    The [transfer function](/dictionary/definitions/transfer-function) of a zero-order hold, from a train of impulses to the held signal, is

    $$\frac{1 - e^{-s T}}{s}.$$
  - |-
    At frequencies $\omega$ well below the sampling [frequency](/dictionary/definitions/frequency-oscillation) $2 \pi / T$, a zero-order hold acts approximately like a time delay of $T/2$, which lowers the [phase margin](/dictionary/definitions/phase-margin) of a loop by about $\omega T/2$ radians at the frequency $\omega$.
  - |-
    If the input of the linear system $\dot{\vect{x}} = A \vect{x} + B \vect{u}$ comes from a zero-order hold, then the states at the sampling times satisfy the [discretization](/dictionary/definitions/discretization-control)

    $$\vect{x}_{k + 1} = e^{A T} \vect{x}_k + \left(\int_0^T e^{A \tau} \diff{\tau}\right) B \vect{u}_k$$

    exactly, with no approximation.
---
The name comes from [interpolation](/dictionary/definitions/interpolation): each piece of the held signal is a polynomial of [degree](/dictionary/definitions/degree-of-polynomial) $0$ (a constant), while a _first-order hold_ joins or extrapolates the samples with [polynomials](/dictionary/definitions/polynomial) of degree $1$.

A zero-order hold appears in a digital-to-analog converter, which holds each output value of a [controller](/dictionary/definitions/controller), and in the sample-and-hold circuit of an analog-to-digital converter, which holds each sampled value of a signal while the value is converted.
