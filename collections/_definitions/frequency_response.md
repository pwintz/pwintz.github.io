---
title: Frequency Response
term: frequency response
applies_to: linear time-invariant systems
levels:
  high-school:
    text: |-
      Consider a system, such as a circuit or a loudspeaker, whose input is a sinusoid.
      For many systems, the output settles into a sinusoid with the same [frequency](/dictionary/definitions/frequency-oscillation), but with a different [amplitude](/dictionary/definitions/amplitude) and shifted in time.
      The _frequency response_ of the system gives, for each frequency, the factor by which the amplitude changes, called the _gain_, and the shift, called the _phase_.
    figure:
      widget: sinusoid-response
      aspect: 1 / 0.85
      params:
        fixed_input: true
      alt: "Two plots over time, on the same scale: a sinusoidal input with a fixed frequency and amplitude, which starts at time 0, and the output of a system. The output starts at a point, goes through a transient, and then settles into a sinusoid with the same frequency, the amplitude multiplied by the gain, and shifted by the phase. An arrow from the input's amplitude to the output's amplitude marks the gain and is labeled with its value, and an arrow from a crest of the input to the matching crest of the output marks the delay (or, for a positive phase, the advance) and is labeled with its value. Sliders set the gain and the phase of the system, the starting point of the output can be dragged up or down to change the transient, and a box below the plots gives the frequency, the period, and the phase."
  undergraduate:
    text: |-
      Consider a linear, [time-invariant](/dictionary/definitions/time-invariant) system with [transfer function](/dictionary/definitions/transfer-function) $G(s)$.
      The _frequency response_ of the system is the complex-valued function

      $$\omega \mapsto G(i \omega),$$

      for real angular [frequencies](/dictionary/definitions/frequency-oscillation) $\omega$ such that $i \omega$ is not a [pole](/dictionary/definitions/pole) of $G$.
      The _gain_ at $\omega$ is $\abs{G(i \omega)}$, and the _phase_ at $\omega$ is $\angle G(i \omega)$.
    figure:
      widget: frequency-plots
      params:
        system: [first-order, second-order, third-order, delay]
        name: G
        io: true
      aspect: 1 / 1.25
      caption: |-
        The frequency response of the chosen system $G$ (blue) as a Bode plot (left) and a Nyquist plot (right: $\omega > 0$ solid, $\omega < 0$ dashed), and the frequency $\omega$ and the value $G(i \omega)$ (orange); below, the input $\cos(\omega t)$, shifted, and the output of the system.
        Choose the system and set $\omega$.
      alt: "The frequency response of a system chosen from 1/(s + 1), 1/(s^2 + 0.4 s + 1), 2/(s + 1)^3, and e^(-s)/(s + 1), drawn as its magnitude and phase against frequency and as a curve in the complex plane. The frequency can be changed, and its point is marked on both plots. Below them, two plots over time show a sinusoidal input with that frequency and the output of the system, which starts at a point that can be dragged, goes through a transient, and settles into a sinusoid with the same frequency. Arrows mark the gain, from the input's amplitude to the output's, and the delay, from a crest of the input to the matching crest of the output, each labeled with its value. A box below the plots gives G(i omega), its magnitude, and its phase."
properties:
  - |-
    If the system is [BIBO stable](/dictionary/definitions/bibo-stable), then its [steady-state response](/dictionary/definitions/steady-state) to the [control input](/dictionary/definitions/control-input) $\cos(\omega t)$ is

    $$y(t) = \abs{G(i \omega)} \cos\big(\omega t + \angle G(i \omega)\big).$$
  # TODO: I need to check this.
  # - |-
  #   If the coefficients of $G$ are real, then the gain is an [even function](/dictionary/definitions/even-function) of $\omega$ and the phase is an [odd function](/dictionary/definitions/odd-function) of $\omega$.
  - |-
    The frequency response of two systems in series is the product of their frequency responses, so their gains multiply and their phases add.
  - |-
    The frequency response is drawn as a [Bode plot](/dictionary/definitions/bode-plot), which shows the gain and the phase against $\omega$, or as a [Nyquist plot](/dictionary/definitions/nyquist-plot), which shows $G(i \omega)$ in the complex plane.
---
The frequency response can be measured without a [model](/dictionary/definitions/model-control-system) of the system: apply sinusoids of several frequencies and record the gain and the phase shift of each output.

For the [steady-state response](/dictionary/definitions/steady-state) of a stable system to a sinusoid, see [this example](/dictionary/examples/the-filter-h-s-eq-1-over-s-plus-1).

If the coefficients of $G$ are real, then $G(-i \omega)$ is the [complex conjugate](/dictionary/definitions/complex-conjugate) of $G(i \omega)$.
So the gain is an [even function](/dictionary/definitions/even-function) of $\omega$ and the phase is an [odd function](/dictionary/definitions/odd-function) of $\omega$.
