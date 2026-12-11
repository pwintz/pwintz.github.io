---
published: false
title: Root Locus
term: root locus
applies_to: feedback loops with an adjustable gain
synonyms: [Evans root locus]
levels:
  undergraduate:
    text: |-
      Consider a [feedback](/dictionary/definitions/feedback) loop with a gain $K \geq 0$ whose [closed-loop](/dictionary/definitions/closed-loop) [characteristic equation](/dictionary/definitions/characteristic-polynomial) is

      $$1 + K L(s) = 0,$$

      where $L(s) = b(s)/a(s)$ is a ratio of [polynomials](/dictionary/definitions/polynomial).
      The _root locus_ of the loop is the set of the closed-loop [poles](/dictionary/definitions/pole) for every gain $K \geq 0$, drawn in the complex plane:

      $$\setdef{s \in \complexes \suchthat a(s) + K b(s) = 0 \text{ for some } K \geq 0}.$$
properties:
  - |-
    The root locus is symmetric about the real axis.
  - |-
    Each branch of the root locus starts at a pole of $L(s)$ (at $K = 0$) and, as $K \to \infty$, ends at a zero of $L(s)$ or goes to infinity.
    If $L(s)$ has $n$ poles and $m$ zeros, then $n - m$ branches go to infinity.
  - |-
    A point $s$ in the complex plane is on the root locus if and only if the [phase](/dictionary/definitions/phase-wave) of $L(s)$ is $180^{\circ}$:

    $$\sum_i \psi_i - \sum_i \phi_i = 180^{\circ} + 360^{\circ} \ell \quad \text{for some integer } \ell,$$

    where $\psi_i$ is the angle from the $i$-th zero of $L$ to $s$, and $\phi_i$ is the angle from the $i$-th pole of $L$ to $s$.
  - |-
    The gain at a point $s$ of the root locus is $K = 1/\abs{L(s)}$.
  - |-
    A point of the real axis is on the root locus if and only if an odd number of real poles and zeros of $L(s)$ lie to the right of it.
---
The equation $1 + K L(s) = 0$ is said to be in _root-locus form_ (or _Evans form_), after Walter R. Evans, who introduced the root locus in 1948.

Plotting the roots for $K \leq 0$ instead gives the _complementary root locus_ (or _negative root locus_), for which the [phase](/dictionary/definitions/phase-wave) condition is $0^{\circ}$ instead of $180^{\circ}$.
