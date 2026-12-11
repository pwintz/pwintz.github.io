---
published: false
title: Low-Pass Filter
term: low-pass filter
applies_to: signals
synonyms: [high-cut filter, lowpass filter]
levels:
  high-school:
    text: |-
      Consider a signal that is a sum of slow wiggles (low [frequencies](/dictionary/definitions/frequency-oscillation)) and fast wiggles (high frequencies).
      A _low-pass filter_ is a [filter](/dictionary/definitions/filter-signal-processing) that lets the low frequencies through and weakens the high frequencies, which smooths the signal.
    figure:
      widget: filter-response
      params:
        type: low-pass
      caption: |-
        The gain of a low-pass filter (orange) with cutoff frequency $f_c$, and the amplitudes of three sinusoids in a signal before (gray outlines) and after (blue bars) the filter; below, the signal before (gray) and after (blue) the filter.
        Set $f_c$.
      alt: "The gain of a low-pass filter, which is near 1 below the cutoff frequency and falls toward 0 above it, and a signal made of sinusoids at 1, 4, and 16 hertz before and after the filter, which keeps the slow sinusoid and weakens the fast ones. The cutoff frequency can be changed."
  undergraduate:
    context: signal processing
    text: |-
      Consider a [filter](/dictionary/definitions/filter-signal-processing) with gain $\abs{H(f)}$ at [frequency](/dictionary/definitions/frequency-oscillation) $f$.
      The filter is a _low-pass filter_ if, for some frequency $f_c > 0$, called the cutoff frequency, the filter passes the frequencies below $f_c$, where $\abs{H(f)}$ is close to $\abs{H(0)}$, and weakens the frequencies above $f_c$, where $\abs{H(f)}$ decreases toward $0$ as $f$ increases.
    caveat: >-
      The cutoff [frequency](/dictionary/definitions/frequency-oscillation) of a filter that can be built is usually defined as the frequency where the gain is $1/\sqrt{2}$ times $\abs{H(0)}$, which is a drop of about 3 decibels.
properties:
  - |-
    The simplest low-pass filter has the [transfer function](/dictionary/definitions/transfer-function)

    $$H(s) = \frac{1}{1 + s / \omega_c},$$

    with the cutoff [frequency](/dictionary/definitions/frequency-oscillation) $f_c = \omega_c / (2 \pi)$.
    For example, see [an RC circuit with the output across the capacitor](/dictionary/examples/an-rc-circuit-with-the-output-across-the-capacitor).
  - |-
    An ideal low-pass filter has the gain $1$ for $\abs{f} < f_c$ and $0$ for $\abs{f} > f_c$.
    No real filter can have this gain, because the filter's impulse response, $h(t) = 2 f_c \operatorname{sinc}(2 f_c t)$, is nonzero for $t < 0$, so the filter would respond before its input arrives.
  - |-
    A moving average is a low-pass filter.
    For example, see [a 7-day moving average of daily temperatures](/dictionary/examples/a-7-day-moving-average-of-daily-temperatures).
---
The name says what the filter passes, not what it removes: a low-pass filter removes high frequencies.
For this reason, audio equipment often calls a low-pass filter a _high-cut filter_.
