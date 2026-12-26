---
published: false
title: Strictly Proper Transfer Function
term: strictly proper transfer function
applies_to: transfer functions
levels:
  undergraduate:
    text: |-
      Consider a rational [transfer function](/dictionary/definitions/transfer-function) $G(s) = b(s)/a(s)$, where $b$ and $a$ are [polynomials](/dictionary/definitions/polynomial) and $a$ is not the zero polynomial.
      The transfer function $G$ is called _strictly proper_ if the [degree](/dictionary/definitions/degree-of-polynomial) of the numerator is less than the degree of the denominator:

      $$\deg(b) < \deg(a).$$
    figure:
      widget: transfer-properness
      params:
        systems: ["1/(s+1)", "1/(s+1)^2", "(s+2)/(s+1)", "s+1"]
        checks: [strictly-proper]
      alt: "The magnitude of G(iω) in decibels against the frequency ω, for four transfer functions that can be chosen: 1/(s + 1) and 1/(s + 1)², whose magnitudes fall toward 0; (s + 2)/(s + 1), whose magnitude levels off at 1; and s + 1, whose magnitude grows without bound. A box gives the degrees of the numerator and the denominator, the limit of G(s) as s goes to infinity, and whether G is strictly proper: the first two are strictly proper, and the last two are not."
properties:
  - |-
    A rational [transfer function](/dictionary/definitions/transfer-function) $G$ is strictly proper if and only if

    $$\lim_{\abs{s} \to \infty} G(s) = 0.$$
  - |-
    A strictly proper transfer function is [proper](/dictionary/definitions/proper-transfer-function).
  - |-
    A rational [transfer function](/dictionary/definitions/transfer-function) $G$ is strictly proper if and only if $G$ has a [state-space realization](/dictionary/definitions/state-space-realization) with $D = 0$, so that $G(s) = C (s I - A)\invs B$.
  - |-
    A rational [transfer function](/dictionary/definitions/transfer-function) is strictly proper if and only if its [relative degree](/dictionary/definitions/relative-degree) is at least $1$.
---
A system with a strictly proper transfer function has no _direct feedthrough_: its output does not respond instantly to a jump of the input.
For example, the [step response](/dictionary/definitions/step-response) of $1/(s + 1)$ starts at $0$ and rises continuously.

Most physical plants have strictly proper transfer functions, because their gain falls off at high frequencies.
In a feedback loop, a strictly proper plant ensures that the loop has no algebraic loop: the loop is well posed for every proper [controller](/dictionary/definitions/controller).
