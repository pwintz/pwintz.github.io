---
published: false
title: Biproper Transfer Function
term: biproper transfer function
applies_to: transfer functions
synonyms: [exactly proper]
levels:
  undergraduate:
    text: |-
      Consider a rational [transfer function](/dictionary/definitions/transfer-function) $G(s) = b(s)/a(s)$, where $b$ and $a$ are nonzero [polynomials](/dictionary/definitions/polynomial).
      The transfer function $G$ is called _biproper_ if the [degree](/dictionary/definitions/degree-of-polynomial) of the numerator is equal to the degree of the denominator:

      $$\deg(b) = \deg(a).$$
    figure:
      widget: transfer-properness
      params:
        systems: ["(s+2)/(s+1)", "s/(s+1)", "1/(s+1)", "s+1"]
        checks: [biproper]
      alt: "The magnitude of G(iω) in decibels against the frequency ω, for four transfer functions that can be chosen: (s + 2)/(s + 1), whose magnitude falls from 2 and levels off at 1; s/(s + 1), whose magnitude rises from 0 and levels off at 1; 1/(s + 1), whose magnitude falls toward 0; and s + 1, whose magnitude grows without bound. A box gives the degrees of the numerator and the denominator, the limit of G(s) as s goes to infinity, and whether G is biproper: the first two are biproper, and the last two are not."
properties:
  - |-
    A rational [transfer function](/dictionary/definitions/transfer-function) $G$ is biproper if and only if both $G$ and $1/G$ are [proper](/dictionary/definitions/proper-transfer-function).
  - |-
    A rational [transfer function](/dictionary/definitions/transfer-function) $G$ is biproper if and only if the limit $\lim_{\abs{s} \to \infty} G(s)$ exists and is not $0$.
  - |-
    A rational [transfer function](/dictionary/definitions/transfer-function) $G$ is biproper if and only if $D \neq 0$ in a [state-space realization](/dictionary/definitions/state-space-realization) $G(s) = C (s I - A)\invs B + D$.
  - |-
    A rational [transfer function](/dictionary/definitions/transfer-function) is biproper if and only if its [relative degree](/dictionary/definitions/relative-degree) is $0$.
---
The prefix "bi" says that properness holds both ways: for $G$ and for its inverse $1/G$.
Because $1/G$ is proper, a biproper transfer function can be inverted by a system of finitely many integrators, which matters in control designs that invert a [model](/dictionary/definitions/model-control-system) of the plant.

Lead and [lag compensators](/dictionary/definitions/lag-compensator) are biproper.
