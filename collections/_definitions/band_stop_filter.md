---
published: false
title: Band-Stop Filter
term: band-stop filter
applies_to: signals
synonyms: [band-reject filter, notch filter (for a narrow band)]
levels:
  high-school:
    text: |-
      A _band-stop filter_ is a [filter](/dictionary/definitions/filter-signal-processing) that weakens the parts of a signal whose [frequencies](/dictionary/definitions/frequency-oscillation) are in a range, called the band, and lets through the parts whose frequencies are below or above the band.
  undergraduate:
    context: signal processing
    text: |-
      Consider a [filter](/dictionary/definitions/filter-signal-processing) with gain $\abs{H(f)}$ at [frequency](/dictionary/definitions/frequency-oscillation) $f$.
      The filter is a _band-stop filter_ if, for some frequencies $0 < f_1 < f_2$, the filter weakens the frequencies between $f_1$ and $f_2$, and passes the frequencies below $f_1$ and above $f_2$.
    figure:
      widget: filter-response
      params:
        type: band-stop
        bandwidth: true
      caption: |-
        The gain of a band-stop filter (orange) with center frequency $f_0$, with the band where the gain is below $1/\sqrt{2}$ shaded, and the amplitudes of three sinusoids in a signal before (gray outlines) and after (blue bars) the filter; below, the signal before (gray) and after (blue) the filter.
        Set $f_0$ and the width $B$ of the band.
      alt: "The gain of a band-stop filter, which is 0 at the center frequency and rises toward 1 on both sides, with the band where the gain is below 1 over the square root of 2 marked, and a signal made of sinusoids at 1, 4, and 16 hertz before and after the filter. The center frequency and the width of the band can be changed."
properties:
  - |-
    The simplest band-stop filter has the [transfer function](/dictionary/definitions/transfer-function)

    $$H(s) = \frac{1 + s^2 / \omega_0^2}{1 + s / (Q \omega_0) + s^2 / \omega_0^2},$$

    which removes the sinusoid of [frequency](/dictionary/definitions/frequency-oscillation) $f_0 = \omega_0 / (2 \pi)$ completely, because $H(i \omega_0) = 0$.
    Its band has the width $f_0 / Q$.
  - |-
    The simplest band-stop filter's [transfer function](/dictionary/definitions/transfer-function) is $1$ minus the simplest [band-pass filter](/dictionary/definitions/band-pass-filter)'s transfer function with the same $\omega_0$ and $Q$, so the band-stop filter's output is the input minus the band-pass filter's output.
---
A band-stop filter with a narrow band is called a _notch filter_, after the narrow notch in its gain.
