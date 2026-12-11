---
published: false
title: High-Pass Filter
term: high-pass filter
applies_to: signals
synonyms: [low-cut filter, highpass filter]
levels:
  high-school:
    text: |-
      Consider a signal that is a sum of slow wiggles (low [frequencies](/dictionary/definitions/frequency-oscillation)) and fast wiggles (high frequencies).
      A _high-pass filter_ is a [filter](/dictionary/definitions/filter-signal-processing) that lets the high frequencies through and weakens the low frequencies, which removes slow drift from the signal.
    figure:
      widget: filter-response
      params:
        type: high-pass
      caption: |-
        The gain of a high-pass filter (orange) with cutoff frequency $f_c$, and the amplitudes of three sinusoids in a signal before (gray outlines) and after (blue bars) the filter; below, the signal before (gray) and after (blue) the filter.
        Set $f_c$.
      alt: "The gain of a high-pass filter, which is near 0 below the cutoff frequency and rises toward 1 above it, and a signal made of sinusoids at 1, 4, and 16 hertz before and after the filter, which keeps the fast sinusoid and weakens the slow ones. The cutoff frequency can be changed."
  undergraduate:
    context: signal processing
    text: |-
      Consider a [filter](/dictionary/definitions/filter-signal-processing) with gain $\abs{H(f)}$ at [frequency](/dictionary/definitions/frequency-oscillation) $f$.
      The filter is a _high-pass filter_ if, for some frequency $f_c > 0$, called the cutoff frequency, the filter passes the frequencies above $f_c$, where $\abs{H(f)}$ is close to its limit as $f \to \infty$, and weakens the frequencies below $f_c$, where $\abs{H(f)}$ decreases toward $0$ as $f$ decreases to $0$.
    caveat: >-
      The cutoff [frequency](/dictionary/definitions/frequency-oscillation) of a filter that can be built is usually defined as the frequency where the gain is $1/\sqrt{2}$ times its value at high frequencies, which is a drop of about 3 decibels.
properties:
  - |-
    The simplest high-pass filter has the [transfer function](/dictionary/definitions/transfer-function)

    $$H(s) = \frac{s / \omega_c}{1 + s / \omega_c},$$

    with the cutoff [frequency](/dictionary/definitions/frequency-oscillation) $f_c = \omega_c / (2 \pi)$.
    For example, see [an RC circuit with the output across the resistor](/dictionary/examples/an-rc-circuit-with-the-output-across-the-resistor).
  - |-
    A high-pass filter removes a constant offset from a signal, because a constant is a sinusoid of [frequency](/dictionary/definitions/frequency-oscillation) $0$, and $H(0) = 0$.
  - |-
    For the simplest filters with the same cutoff [frequency](/dictionary/definitions/frequency-oscillation), the high-pass filter's output is the input minus the [low-pass filter](/dictionary/definitions/low-pass-filter)'s output, because

    $$\frac{s / \omega_c}{1 + s / \omega_c} = 1 - \frac{1}{1 + s / \omega_c}.$$
---
The name says what the filter passes, not what it removes: a high-pass filter removes low frequencies.
For this reason, audio equipment often calls a high-pass filter a _low-cut filter_.
