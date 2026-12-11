---
published: false
title: Non-Minimum-Phase System
term: non-minimum phase
applies_to: linear time-invariant systems
antonyms: [minimum_phase]
levels:
  undergraduate:
    text: |-
      Consider a linear [time-invariant](/dictionary/definitions/time-invariant) system with a rational [transfer function](/dictionary/definitions/transfer-function) $G(s)$.
      The system is _non-minimum phase_ if $G(s)$ has a [zero](/dictionary/definitions/transmission-zero) with positive real part.
  graduate:
    context: nonlinear systems
    text: |-
      Consider a nonlinear system with a well-defined [relative degree](/dictionary/definitions/relative-degree) at an [equilibrium](/dictionary/definitions/equilibrium).
      The system is _non-minimum phase_ if the equilibrium of its [zero dynamics](/dictionary/definitions/zero-dynamics) is unstable.
properties:
  - |-
    If a stable system with $G(0) > 0$ has an odd number of real zeros with positive real part, then its [step response](/dictionary/definitions/step-response) starts in the direction opposite to its final value.
    For example, see [the transfer function $G(s) = (1 - s)/(s + 1)^2$](/dictionary/examples/g-s-eq-1-minus-s-over-s-plus-1-squared).
  - |-
    As the gain $K$ in the feedback loop $1 + K G(s) = 0$ grows, some [closed-loop](/dictionary/definitions/closed-loop) [poles](/dictionary/definitions/pole) approach the zeros of $G(s)$ (see [root locus](/dictionary/definitions/root-locus)), so a zero with positive real part pulls a closed-loop pole into the right half-plane.
    Zeros with positive real part therefore limit how fast a stable feedback loop can be made.
  - |-
    If $G(s)$ is non-minimum phase, then the inverse $1/G(s)$ has a pole with positive real part, so the system cannot be inverted by a stable system.
---
A time delay $e^{-s \tau}$ adds [phase](/dictionary/definitions/phase-wave) lag without changing the magnitude $\abs{G(i \omega)}$, so systems with time delays are also called non-minimum phase, although $e^{-s \tau}$ is not rational and has no zeros.

Books differ about zeros on the imaginary axis, which make a system neither [minimum phase](/dictionary/definitions/minimum-phase) (by the definition on its page) nor non-minimum phase (by the definition above).
