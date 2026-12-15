---
published: false
title: Lead Compensator
term: lead compensator
applies_to: controllers
synonyms: [phase-lead compensator]
levels:
  undergraduate:
    context: frequency-domain control design
    text: |-
      A _lead compensator_ is a [controller](/dictionary/definitions/controller) with a [transfer function](/dictionary/definitions/transfer-function) of the form

      $$C(s) = k \, \frac{s + z}{s + p},$$

      where $k > 0$ and $0 < z < p$.
      The zero of $C$, at $s = -z$, is closer to the origin than the [pole](/dictionary/definitions/pole) of $C$, at $s = -p$.
properties:
  - |-
    The phase of the [frequency response](/dictionary/definitions/frequency-response) $C(i \omega)$ of a lead compensator is positive at every [frequency](/dictionary/definitions/frequency-oscillation) $\omega > 0$.
  - |-
    The gain $\abs{C(i \omega)}$ of a lead compensator increases with the [frequency](/dictionary/definitions/frequency-oscillation), from $k z / p$ at $\omega = 0$ toward $k$ as $\omega \to \infty$.
  - |-
    At frequencies well below $p$, a lead compensator is close to [proportional–derivative control](/dictionary/definitions/proportional-derivative-control).
  - |-
    A lead compensator is a [linear controller](/dictionary/definitions/linear-controller) and [dynamic feedback](/dictionary/definitions/dynamic-feedback).
---
The name comes from the phase: for a sinusoidal input, the output of a lead compensator reaches its peaks earlier than the input does.

A _lead–lag compensator_ is the product of a lead compensator and a [lag compensator](/dictionary/definitions/lag-compensator), which adds phase lead near the crossover [frequency](/dictionary/definitions/frequency-oscillation) and raises the gain at low frequencies.

### Phase Lead

The phase of a lead compensator is largest at $\omega = \sqrt{z p}$, where its value $\varphi_{\max}$ satisfies

$$\sin \varphi_{\max} = \frac{p - z}{p + z}.$$

### Increasing the Phase Margin

A lead compensator placed so that its largest phase lead is near the crossover [frequency](/dictionary/definitions/frequency-oscillation) of the loop increases the [phase margin](/dictionary/definitions/phase-margin), which makes the [closed loop](/dictionary/definitions/closed-loop) better damped and lets it respond faster.

### Relation to PD Control

At frequencies well below $p$, a lead compensator is close to [proportional–derivative control](/dictionary/definitions/proportional-derivative-control) because

$$C(s) = \frac{k z}{p} \cdot \frac{1 + s / z}{1 + s / p} \approx \frac{k z}{p} \left( 1 + \frac{s}{z} \right) \quad \text{for } \abs{s} \ll p.$$
