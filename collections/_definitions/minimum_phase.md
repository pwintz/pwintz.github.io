---
published: false
title: Minimum-Phase System
term: minimum phase
applies_to: linear time-invariant systems
antonyms: [non_minimum_phase]
levels:
  undergraduate:
    text: |-
      Consider a linear [time-invariant](/dictionary/definitions/time-invariant) system with a rational [transfer function](/dictionary/definitions/transfer-function) $G(s)$.
      The system is _minimum phase_ if every [zero](/dictionary/definitions/transmission-zero) of $G(s)$ has negative real part.
  graduate:
    context: nonlinear systems
    text: |-
      Consider a nonlinear system with a well-defined [relative degree](/dictionary/definitions/relative-degree) at an [equilibrium](/dictionary/definitions/equilibrium).
      The system is _minimum phase_ if the equilibrium of its [zero dynamics](/dictionary/definitions/zero-dynamics) is [asymptotically stable](/dictionary/definitions/asymptotically-stable).
properties:
  - |-
    Among the stable [transfer functions](/dictionary/definitions/transfer-function) that have the same magnitude $\abs{G(i \omega)}$ at every [frequency](/dictionary/definitions/frequency-oscillation) $\omega$, the minimum-phase transfer function has the smallest [phase](/dictionary/definitions/phase-wave) lag.
    This is the reason for the name.
  - |-
    For a stable minimum-phase [transfer function](/dictionary/definitions/transfer-function), the magnitude $\abs{G(i \omega)}$ at all frequencies determines the [phase](/dictionary/definitions/phase-wave) (Bode's gain–phase relationship).
  - |-
    For a linear system, the zeros of $G(s)$ are the [eigenvalues](/dictionary/definitions/eigenvalue) of the [zero dynamics](/dictionary/definitions/zero-dynamics), so the two definitions agree.
  - |-
    If a system is minimum phase, then every pole of the inverse $1/G(s)$, which is a zero of $G(s)$, has negative real part.
  - |-
    As the gain $K$ in the feedback loop $1 + K G(s) = 0$ grows, the [closed-loop](/dictionary/definitions/closed-loop) [poles](/dictionary/definitions/pole) that do not go to infinity approach the zeros of $G(s)$ (see [root locus](/dictionary/definitions/root-locus)).
    If the system is minimum phase, then those poles stay in the left half-plane.
---
Conventions differ.
Some books also require the [poles](/dictionary/definitions/pole) of $G(s)$ to have negative real part, so that both $G$ and $1/G$ are stable, and some books allow zeros on the imaginary axis.
