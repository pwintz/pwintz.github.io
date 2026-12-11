---
published: false
title: Band-Pass Filter
term: band-pass filter
applies_to: signals
synonyms: [bandpass filter]
levels:
  high-school:
    text: |-
      A _band-pass filter_ is a [filter](/dictionary/definitions/filter-signal-processing) that lets through the parts of a signal whose [frequencies](/dictionary/definitions/frequency-oscillation) are in a range, called the band, and weakens the parts whose frequencies are below or above the band.
  undergraduate:
    context: signal processing
    text: |-
      Consider a [filter](/dictionary/definitions/filter-signal-processing) with gain $\abs{H(f)}$ at [frequency](/dictionary/definitions/frequency-oscillation) $f$.
      The filter is a _band-pass filter_ if, for some frequencies $0 < f_1 < f_2$, the filter passes the frequencies between $f_1$ and $f_2$, and weakens the frequencies below $f_1$ and above $f_2$, where $\abs{H(f)}$ decreases toward $0$ as $f$ moves away from the band.
    figure:
      widget: filter-response
      params:
        type: band-pass
        bandwidth: true
      caption: |-
        The gain of a band-pass filter (orange) with center frequency $f_0$ and bandwidth $B$, with the band where the gain is at least $1/\sqrt{2}$ shaded, and the amplitudes of three sinusoids in a signal before (gray outlines) and after (blue bars) the filter; below, the signal before (gray) and after (blue) the filter.
        Set $f_0$ and $B$.
      alt: "The gain of a band-pass filter, which is 1 at the center frequency and falls toward 0 on both sides, with the band where the gain is at least 1 over the square root of 2 marked, and a signal made of sinusoids at 1, 4, and 16 hertz before and after the filter. The center frequency and the bandwidth can be changed."
properties:
  - |-
    The width $B = f_2 - f_1$ of the band is the filter's [bandwidth](/dictionary/definitions/bandwidth-system), and the center [frequency](/dictionary/definitions/frequency-oscillation) is $f_0 = \sqrt{f_1 f_2}$.
    The ratio $Q = f_0 / B$ is called the _quality factor_: the larger $Q$ is, the narrower the band.
  - |-
    The simplest band-pass filter has the [transfer function](/dictionary/definitions/transfer-function)

    $$H(s) = \frac{s / (Q \omega_0)}{1 + s / (Q \omega_0) + s^2 / \omega_0^2},$$

    whose gain is $1$ at the center [frequency](/dictionary/definitions/frequency-oscillation) $f_0 = \omega_0 / (2 \pi)$.
  - |-
    A [high-pass filter](/dictionary/definitions/high-pass-filter) with the cutoff [frequency](/dictionary/definitions/frequency-oscillation) $f_1$, followed by a [low-pass filter](/dictionary/definitions/low-pass-filter) with the cutoff frequency $f_2 > f_1$, is a band-pass filter.
---
