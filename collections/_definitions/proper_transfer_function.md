---
published: false
title: Proper Transfer Function
term: proper transfer function
applies_to: transfer functions
levels:
  undergraduate:
    text: |-
      Consider a rational [transfer function](/dictionary/definitions/transfer-function) $G(s) = b(s)/a(s)$, where $b$ and $a$ are [polynomials](/dictionary/definitions/polynomial) and $a$ is not the zero polynomial.
      The transfer function $G$ is called _proper_ if the [degree](/dictionary/definitions/degree-of-polynomial) of the numerator is at most the degree of the denominator:

      $$\deg(b) \leq \deg(a).$$
    figure:
      widget: transfer-properness
      params:
        systems: ["1/(s+1)", "(s+2)/(s+1)", "s+1"]
        checks: [proper]
      alt: "The magnitude of G(iω) in decibels against the frequency ω, for three transfer functions that can be chosen: 1/(s + 1), whose magnitude falls toward 0; (s + 2)/(s + 1), whose magnitude levels off at 1; and s + 1, whose magnitude grows without bound. The first two are proper, and the third is not."
properties:
  - |-
    A rational [transfer function](/dictionary/definitions/transfer-function) $G$ is proper if and only if the limit $\lim_{\abs{s} \to \infty} G(s)$ exists and is finite.
  - |-
    A rational [transfer function](/dictionary/definitions/transfer-function) $G$ is proper if and only if $G$ has a [state-space realization](/dictionary/definitions/state-space-realization) $\dot{\vect{x}} = A \vect{x} + B u$, $y = C \vect{x} + D u$, in which case

    $$G(s) = C (s I - A)\invs B + D.$$
  - |-
    Sums and products of proper transfer functions are proper.
  - |-
    Every proper transfer function is either [strictly proper](/dictionary/definitions/strictly-proper-transfer-function) or [biproper](/dictionary/definitions/biproper-transfer-function), and not both.
---
### Improper transfer functions

A transfer function that is not proper is called _improper_.
An improper transfer function, such as the differentiator $G(s) = s$, has a gain $\abs{G(i \omega)}$ that grows without bound as the [frequency](/dictionary/definitions/frequency-oscillation) $\omega$ grows, so it amplifies high-frequency noise without bound, and no system of finitely many integrators can produce it.
In practice, an improper [controller](/dictionary/definitions/controller), such as a [PD controller](/dictionary/definitions/proportional-derivative-control) $k_p + k_d s$, is made proper by a filter, as in $k_p + k_d s / (\tau s + 1)$ with a small $\tau > 0$.

### Common factors

Canceling a common factor of $b$ and $a$ lowers both [degrees](/dictionary/definitions/degree-of-polynomial) by the same amount, so it does not change whether $G$ is proper.

### Transfer matrices

A matrix of [transfer functions](/dictionary/definitions/transfer-function), for a system with several inputs and outputs, is called proper if every [entry](/dictionary/definitions/matrix-entry) is proper.
