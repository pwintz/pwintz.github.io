---
published: false
title: Filter (Signal Processing)
term: filter (signal processing)
applies_to: signals
synonyms: [frequency filter]
levels:
  high-school:
    text: |-
      In signal processing, a _filter_ is a device or a computation that takes in a signal and puts out a changed signal, keeping the parts of the signal that wiggle at some [frequencies](/dictionary/definitions/frequency-oscillation) and weakening the parts that wiggle at other frequencies.
  undergraduate:
    context: signal processing
    text: |-
      Consider a [linear](/dictionary/definitions/linear-system), [time-invariant](/dictionary/definitions/time-invariant) system with input $x(t)$ and output $y(t)$, and with [frequency](/dictionary/definitions/frequency-oscillation) response $H(f)$, so that the sinusoidal input $\sin(2 \pi f t)$ produces the output $\abs{H(f)} \sin(2 \pi f t + \arg H(f))$ in [steady state](/dictionary/definitions/steady-state).
      In signal processing, such a system is called a _filter_, especially when it is used to pass the sinusoids of some frequencies, called the passband, where $\abs{H(f)}$ is close to $1$, and to stop those of other frequencies, called the stopband, where $\abs{H(f)}$ is close to $0$.
    figure:
      widget: filter-response
      params:
        type: [low-pass, high-pass, band-pass, band-stop]
      caption: |-
        The gain $\abs{H(f)}$ of a filter (orange), and the amplitudes of three sinusoids in a signal before (gray outlines) and after (blue bars) the filter; below, the signal before (gray) and after (blue) the filter.
        Choose the type of filter, and set its frequencies.
      alt: "The gain of a filter against frequency, and a signal made of three sinusoids at 1, 4, and 16 hertz, before and after the filter. The type of filter (low-pass, high-pass, band-pass, or band-stop) and its cutoff or center frequency can be changed."
properties:
  - |-
    The gain $\abs{H(f)}$ of a filter is the ratio of the [amplitude](/dictionary/definitions/amplitude) of the output to the amplitude of the input, for a sinusoidal input of [frequency](/dictionary/definitions/frequency-oscillation) $f$.
  - |-
    The output of a filter is the [convolution](/dictionary/definitions/convolution) of the input with the filter's impulse response $h$, and the [frequency](/dictionary/definitions/frequency-oscillation) response $H$ is the [Fourier transform](/dictionary/definitions/fourier-transform) of $h$.
---
In estimation, a [filter](/dictionary/definitions/filter-estimation) is something else: an algorithm, such as the [Kalman filter](/dictionary/definitions/kalman-filter), that estimates the current state of a system from noisy measurements.
In [topology](/dictionary/definitions/topology), a _filter_ on a set is yet another notion: a collection of [subsets](/dictionary/definitions/subset) that is closed under finite [intersections](/dictionary/definitions/set-intersection) and supersets.
