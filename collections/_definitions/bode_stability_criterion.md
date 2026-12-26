---
published: false
title: Bode Stability Criterion
term: Bode stability criterion
applies_to: feedback loops
levels:
  undergraduate:
    context: linear feedback systems
    text: |-
      Consider a linear [feedback](/dictionary/definitions/feedback) loop whose [open-loop transfer function](/dictionary/definitions/loop-transfer-function) $L(s)$ is [strictly proper](/dictionary/definitions/strictly-proper-transfer-function) and has no [poles](/dictionary/definitions/pole) in the closed right half-plane, such that $L(i \omega)$ is a negative [real number](/dictionary/definitions/real-number) at exactly one [frequency](/dictionary/definitions/frequency-oscillation) $\omega_p \geq 0$, called the _phase crossover frequency_.
      The _Bode stability criterion_ states that the [closed loop](/dictionary/definitions/closed-loop) is stable if and only if

      $$\abs{L(i \omega_p)} < 1,$$

      that is, if and only if the [gain margin](/dictionary/definitions/gain-margin) $1 / \abs{L(i \omega_p)}$ is greater than $1$.
    figure:
      widget: frequency-plots
      params:
        plot: bode
        system: third-order
        parameter: true
        margins: true
        bode_criterion: true
        omega: 1.73
      alt: "The Bode plot of the open loop L(s) = K/(s + 1)³, whose phase crosses −180 degrees at the frequency √3, with the gain margin and the phase margin drawn on it. The reader sets K with a slider, and a box gives |L(iω_p)| at the phase crossover and the conclusion of the criterion: for K below 8, |L(iω_p)| = K/8 is less than 1, and the closed loop is stable; for K above 8, it is greater than 1, and the closed loop is not stable."
properties:
  - |-
    If $\abs{L(i \omega)}$ is greater than $1$ at the frequencies below one frequency $\omega_g$ and less than $1$ at the frequencies above it, then the closed loop is stable if and only if $\omega_g < \omega_p$, which is when the [phase margin](/dictionary/definitions/phase-margin) is positive.
  - |-
    If $L(i \omega)$ is a negative real number at no frequency $\omega \geq 0$, then the closed loop is stable, and the gain margin is infinite.
  - |-
    The Bode stability criterion is a special case of the [Nyquist stability criterion](/dictionary/definitions/nyquist-criterion), with no open-loop poles in the right half-plane.
---
### Reading the Criterion From a Bode Plot

The criterion is named for the [Bode plot](/dictionary/definitions/bode-plot), from which it is read: at the frequency $\omega_p$ where the phase plot crosses $-180^{\circ}$, the closed loop is stable if and only if the magnitude plot is below $0$ dB.

### Why It Follows From the Nyquist Criterion

With no open-loop poles in the right half-plane, the [Nyquist stability criterion](/dictionary/definitions/nyquist-criterion) says that the closed loop is stable if and only if the [Nyquist plot](/dictionary/definitions/nyquist-plot) of $L$ does not encircle $-1$ and does not pass through it.
The Nyquist plot meets the negative real axis only at $L(\pm i \omega_p)$, so it encircles $-1$ exactly when it crosses the negative real axis to the left of $-1$, which is when $\abs{L(i \omega_p)} > 1$.

### When the Criterion Does Not Apply

The criterion needs an open loop without poles in the right half-plane.
For example, $L(s) = 2/(s - 1)$ has the phase $-180^{\circ}$ at $\omega = 0$, where $\abs{L(0)} = 2 > 1$, but its closed loop is stable.
See [this example](/dictionary/examples/l-s-eq-2-over-s-minus-1).
A loop whose frequency response has the phase $-180^{\circ}$ at several frequencies, such as a loop with a time delay, needs the full [Nyquist stability criterion](/dictionary/definitions/nyquist-criterion).
