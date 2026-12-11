---
published: false
title: Matched Filter
term: matched filter
applies_to: signals
levels:
  undergraduate:
    context: signal processing
    text: |-
      Consider a known pulse $s(t)$ that is zero outside the interval $[0, T]$, and a received signal $r(t)$ that may contain a delayed copy of $s$ plus noise.
      The _matched filter_ for $s$ is the linear [filter](/dictionary/definitions/filter-signal-processing) whose impulse response is $s$ reversed in time and delayed by $T$:

      $$h(t) = s(T - t).$$

      The filter's output is $y(t) = \int_{-\infty}^{\infty} r(u) \, s(u - t + T) \diff{u}$, the [cross-correlation](/dictionary/definitions/cross-correlation) $R_{sr}(t - T)$ of $s$ and $r$, delayed by $T$.
    figure:
      widget: matched-filter
      params:
        mode: matched
      caption: |-
        A known pulse $s(t)$ (blue), a received signal $r(t)$ that contains $s$ delayed by $d$ plus noise (black), and the output $y(t)$ of the matched filter (violet), whose highest peak is marked.
        Set the delay $d$ and the noise level $\sigma$.
      alt: "A pulse of seven chips of +1 and −1; a received signal that contains the pulse, delayed by d, buried in noise; and the output of the matched filter, whose highest peak is at t = d + T, where T is the length of the pulse. The delay and the noise level can be changed, and new noise can be drawn."
properties:
  - |-
    If $r(t) = s(t - d)$ plus noise, then the output $y$ has its peak near $t = d + T$, so the time of the peak gives the delay $d$.
  - |-
    Among all linear filters, the matched filter gives the largest signal-to-noise ratio at its output at time $T$ when the noise is white, and that ratio is $2E / N_0$, where $E = \int s(t)^2 \dt$ is the energy of the pulse and $N_0 / 2$ is the power spectral density of the noise.
  - |-
    If the received signal is the pulse alone, $r = s$, then the output of the matched filter is the [autocorrelation](/dictionary/definitions/autocorrelation) of $s$, delayed by $T$: $y(t) = R_s(t - T)$.
  - |-
    Radar and sonar systems send pulses whose [autocorrelation](/dictionary/definitions/autocorrelation) has one narrow peak, such as chirps and Barker codes, so that the matched filter's peak gives the delay precisely.
    For example, see [the 7-chip Barker code](/dictionary/examples/the-7-chip-barker-code).
---
The name says that the filter's impulse response is _matched_ to the pulse it looks for: the pulse reversed in time.
