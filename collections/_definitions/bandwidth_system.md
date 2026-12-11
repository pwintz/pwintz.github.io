---
published: false
title: Bandwidth (of a System)
term: bandwidth (of a system)
applies_to: filters and control systems
synonyms: [3 dB bandwidth, half-power bandwidth]
levels:
  high-school:
    text: |-
      Consider a system, such as a speaker or a [filter](/dictionary/definitions/filter-signal-processing), that responds to sinusoidal inputs of different [frequencies](/dictionary/definitions/frequency-oscillation).
      The _bandwidth_ of the system is the width of the range of frequencies that the system responds to strongly, which by convention means with at least $1/\sqrt{2} \approx 71\%$ of its largest response.
  undergraduate:
    context: signal processing and control theory
    text: |-
      Consider a [linear](/dictionary/definitions/linear-system), [time-invariant](/dictionary/definitions/time-invariant) system with gain $\abs{H(f)}$ at [frequency](/dictionary/definitions/frequency-oscillation) $f \geq 0$, such that the frequencies where the gain is at least $1/\sqrt{2}$ times its largest value form an interval $[f_1, f_2]$, called the passband.
      The _bandwidth_ of the system is the width of the passband:

      $$B = f_2 - f_1.$$

      For a [low-pass](/dictionary/definitions/low-pass-filter) system, $f_1 = 0$, so the bandwidth is the frequency $f_2$ where the gain has fallen to $1/\sqrt{2}$ times its largest value.
    figure:
      widget: filter-response
      params:
        type: [low-pass, band-pass]
        bandwidth: true
      caption: |-
        The gain of a filter (orange), with the band where the gain is at least $1/\sqrt{2}$ shaded, and its width worked out in the box.
        Choose the filter, and set its frequencies.
      alt: "The gain of a low-pass or a band-pass filter against frequency, with the band of frequencies where the gain is at least 1 over the square root of 2 marked, and its width, the bandwidth, worked out. The type of filter and its frequencies can be changed."
    caveat: >-
      In control theory, the bandwidth of a [closed-loop](/dictionary/definitions/closed-loop) system is usually measured from its gain at [frequency](/dictionary/definitions/frequency-oscillation) $0$, not from its largest gain, which can be larger when the system has a resonant peak.
properties:
  - |-
    The gain $1/\sqrt{2}$ halves the power of a sinusoid, and $20 \log_{10}(1/\sqrt{2}) \approx -3$, so the bandwidth is also called the _half-power_ or _3 dB bandwidth_.
  - |-
    A system with a larger bandwidth responds faster.
    For the first-order low-pass system $H(s) = 1/(1 + \tau s)$, the bandwidth is $f_B = 1/(2 \pi \tau)$, and the rise time from $10\%$ to $90\%$ of a step is about $2.2 \tau \approx 0.35 / f_B$.
---
