---
title: Nyquist Plot
term: Nyquist plot
applies_to: linear time-invariant systems
synonyms: [Nyquist diagram]
levels:
  undergraduate:
    text: |-
      Consider a linear, [time-invariant](/dictionary/definitions/time-invariant) system with [transfer function](/dictionary/definitions/transfer-function) $G(s)$.
      The _Nyquist plot_ of the system is the curve in the complex plane traced by the [frequency response](/dictionary/definitions/frequency-response)

      $$\omega \mapsto G(i \omega)$$

      as the angular [frequency](/dictionary/definitions/frequency-oscillation) $\omega$ goes from $-\infty$ to $\infty$, with arrows in the direction of increasing $\omega$.
    figure:
      widget: frequency-plots
      params:
        plot: nyquist
        system: [first-order, third-order, delay, unstable]
        name: G
        parameter: true
        polar: true
      caption: |-
        The Nyquist plot of $G(s)$ for $\omega > 0$ (blue, solid) and $\omega < 0$ (blue, dashed), the point $-1$, the frequency $\omega$ and the value $G(i \omega)$ (orange), and its magnitude $\abs{G(i \omega)}$ (green) and angle $\angle G(i \omega)$ (yellow).
        Choose $G$, and set $\omega$ and $K$.
      alt: "The curve traced in the complex plane by the frequency response of 1/(s + 1), K/(s + 1)^3, e^(-s)/(s + 1), or 2/(s - 1), with the point -1 marked, and the magnitude and angle of the value at the chosen frequency. The system, the frequency, and the gain K can be changed."
properties:
  - |-
    If the coefficients of $G$ are real, then the part of the Nyquist plot for $\omega < 0$ is the reflection across the real axis of the part for $\omega > 0$.
  - |-
    The [Nyquist stability criterion](/dictionary/definitions/nyquist-criterion) reads the stability of a [closed loop](/dictionary/definitions/closed-loop) from the Nyquist plot of its [open-loop](/dictionary/definitions/open-loop) [transfer function](/dictionary/definitions/transfer-function) $L(s)$.
  - |-
    The [gain margin](/dictionary/definitions/gain-margin) and the [phase margin](/dictionary/definitions/phase-margin) of a feedback loop can be read from the Nyquist plot of its [open-loop](/dictionary/definitions/open-loop) [transfer function](/dictionary/definitions/transfer-function) $L(s)$.
---
### Drawing the Plot

The [frequency](/dictionary/definitions/frequency-oscillation) $\omega$ is not an axis of the Nyquist plot, so the frequency of a point on the curve cannot be read from its position.
To show the frequency of a point, label the point with $\omega$.

### Real Coefficients

If the coefficients of $G$ are real, then $G(-i \omega)$ is the [complex conjugate](/dictionary/definitions/complex-conjugate) of $G(i \omega)$.
So the part of the Nyquist plot for $\omega < 0$ is the reflection across the real axis of the part for $\omega > 0$.

### Stability Margins

If the [open loop](/dictionary/definitions/open-loop) is stable and the Nyquist plot of $L$ crosses the negative real axis once, at $-1/\mathrm{GM}$, then $\mathrm{GM}$ is the [gain margin](/dictionary/definitions/gain-margin).
If it crosses the unit [circle](/dictionary/definitions/circle) once, at the angle $-180^{\circ} + \mathrm{PM}$, then $\mathrm{PM}$ is the [phase margin](/dictionary/definitions/phase-margin).
See [this example](/dictionary/examples/loop-two-over-s-plus-1-cubed).

The distance from the Nyquist plot of $L$ to $-1$ is $\min_{\omega} \abs{1 + L(i \omega)}$, the reciprocal of the peak of the [sensitivity function](/dictionary/definitions/sensitivity-function) $1/(1 + L)$, which measures how close the closed loop is to instability.
