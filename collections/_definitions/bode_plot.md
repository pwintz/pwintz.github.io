---
published: false
title: Bode Plot
term: Bode plot
applies_to: linear time-invariant systems
synonyms: [Bode diagram]
levels:
  high-school:
    text: |-
      Consider a system whose output, for a sinusoidal input, settles into a sinusoid with the same [frequency](/dictionary/definitions/frequency-oscillation), scaled by a gain and shifted by a phase.
      A _Bode plot_ of the system is a pair of graphs, one above the other, that show the gain and the phase against the frequency, with the frequency on a logarithmic scale.
  undergraduate:
    text: |-
      Consider a linear, [time-invariant](/dictionary/definitions/time-invariant) system with [transfer function](/dictionary/definitions/transfer-function) $G(s)$.
      The _Bode plot_ of the system is the pair of graphs of the magnitude and the phase of the [frequency response](/dictionary/definitions/frequency-response) $G(i \omega)$,

      $$\omega \mapsto 20 \log_{10} \abs{G(i \omega)} \quad \text{and} \quad \omega \mapsto \angle G(i \omega),$$

      against the angular [frequency](/dictionary/definitions/frequency-oscillation) $\omega > 0$ on a logarithmic scale, with the magnitude in decibels and the phase in degrees.
    figure:
      widget: frequency-plots
      params:
        plot: bode
        system: [first-order, second-order, third-order]
        name: G
        parameter: true
        state_space: true
        response: true
      caption: |-
        Left: the Bode plot of $G(s)$ (blue), and the frequency $\omega$ with the magnitude and the phase of $G(i \omega)$ (orange).
        Right: the output $y(t)$ of the state-space model from rest (blue) for the input $u(t) = \sin(\omega t)$ (gray), and the levels $\pm \abs{G(i \omega)}$ (orange, dashed).
        Choose the system, and set $\omega$ and $\zeta$ or $K$.
      alt: "The Bode plot of a first-order, second-order, or third-order state-space system, beside the simulated output of the system for a sinusoidal input of the chosen frequency, which settles into a sinusoid whose amplitude is the magnitude read from the Bode plot at that frequency. The system, the frequency, and the damping ratio or the gain can be changed."
properties:
  - |-
    The Bode plot of two systems in series is the sum of their Bode plots, because

    $$20 \log_{10} \abs{G_1 G_2} = 20 \log_{10} \abs{G_1} + 20 \log_{10} \abs{G_2} \quad \text{and} \quad \angle (G_1 G_2) = \angle G_1 + \angle G_2.$$
  - |-
    The Bode plot of a state-space model $\dot{\vect{x}} = A \vect{x} + B u$, $y = C \vect{x}$ is the Bode plot of its [transfer function](/dictionary/definitions/transfer-function)

    $$G(s) = C (s I - A)\invs B.$$

    If every [eigenvalue](/dictionary/definitions/eigenvalue) of $A$ has a negative real part, then the output for the input $u(t) = \sin(\omega t)$ approaches $\abs{G(i \omega)} \sin\big(\omega t + \angle G(i \omega)\big)$, so the Bode plot gives the [amplitude](/dictionary/definitions/amplitude) and the phase of the output at each [frequency](/dictionary/definitions/frequency-oscillation).
    For example, see [the state-space system $\dot{x}_1 = x_2$, $\dot{x}_2 = -x_1 - 0.4 x_2 + u$, $y = x_1$](/dictionary/examples/state-space-system-xdot1-eq-x2-xdot2-eq-minus-x1-minus-0-4-x2-plus-u).
  - |-
    Each real [pole](/dictionary/definitions/pole) $p < 0$ of $G$ lowers the slope of the magnitude by $20$ decibels per decade above the break [frequency](/dictionary/definitions/frequency-oscillation) $\abs{p}$, and lowers the phase by $90^{\circ}$ in all, half of it by $\omega = \abs{p}$.
    Each real zero $z < 0$ of $G$ raises the slope and the phase by the same amounts, about the break frequency $\abs{z}$.
    For example, see [$L(s) = 2/(s + 1)^3$, as an open-loop transfer function](/dictionary/examples/loop-two-over-s-plus-1-cubed).
  - |-
    A time delay $e^{-s \tau}$ leaves the magnitude unchanged and lowers the phase by $\omega \tau$ radians.
    For example, see [$L(s) = e^{-s}/(s + 1)$, as an open-loop transfer function](/dictionary/examples/l-s-eq-e-minus-s-over-s-plus-1).
  - |-
    If the open loop of a feedback loop is stable, then its [gain margin](/dictionary/definitions/gain-margin) and [phase margin](/dictionary/definitions/phase-margin) can be read from the Bode plot of its [open-loop](/dictionary/definitions/open-loop) [transfer function](/dictionary/definitions/transfer-function) $L(s)$: the gain margin where the phase is $-180^{\circ}$, and the phase margin where the magnitude is $0$ decibels.
---
The phase is usually drawn unwrapped, so that it is continuous in $\omega$, which lets it go below $-180^{\circ}$ instead of jumping by $360^{\circ}$.

The straight-line approximation of the magnitude, with slopes that change by multiples of $20$ decibels per decade at the break frequencies, is called the asymptotic Bode plot.
