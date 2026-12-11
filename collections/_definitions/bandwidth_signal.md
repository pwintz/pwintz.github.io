---
published: false
title: Bandwidth (of a Signal)
term: bandwidth (of a signal)
applies_to: signals
levels:
  high-school:
    text: |-
      Consider a signal, such as a radio broadcast or a recording of a voice, that is made of sinusoids of many [frequencies](/dictionary/definitions/frequency-oscillation).
      The _bandwidth_ of the signal is the width of the range of frequencies that the signal contains.
  undergraduate:
    context: signal processing
    text: |-
      Consider a signal $x(t)$ with [Fourier transform](/dictionary/definitions/fourier-transform) $X(f)$, and let $[f_1, f_2]$, with $f_1 \geq 0$, be the smallest interval such that

      $$X(f) = 0 \quad \text{for every frequency } f \text{ such that } \abs{f} \notin [f_1, f_2].$$

      The _bandwidth_ of $x$ is the width $f_2 - f_1$ of this interval.
    caveat: >-
      A nonzero signal that lasts a finite time contains arbitrarily high frequencies, so in practice the bandwidth is measured as the width of a band that holds most of the signal's energy, such as $99\%$ of it, or where the spectrum is within 3 decibels of its peak.
properties:
  - |-
    (The sampling theorem.)
    If a signal contains no frequencies of $B$ or more, then the signal can be reconstructed exactly from samples taken at a rate of $2 B$ samples per second.
  - |-
    A signal that is short in time has a large bandwidth.
    If $\Delta t$ and $\Delta f$ are the root-mean-square widths of $\abs{x(t)}^2$ and $\abs{X(f)}^2$, then

    $$\Delta t \, \Delta f \geq \frac{1}{4 \pi}.$$
---
A signal's bandwidth must fit within the [bandwidth of the system](/dictionary/definitions/bandwidth-system) that carries it, such as a radio channel, for the signal to pass through undistorted.
