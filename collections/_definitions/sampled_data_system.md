---
published: false
title: Sampled-Data System
term: sampled-data system
applies_to: control systems
synonyms: [sampled-data control system, digital control system]
levels:
  undergraduate:
    text: |-
      A _sampled-data system_ is a [feedback](/dictionary/definitions/feedback) system in which a continuous-time plant is controlled by a discrete-time [controller](/dictionary/definitions/controller).
      The output of the plant is sampled at discrete times $t_k$, the controller computes an input from the samples, and a hold, such as a [zero-order hold](/dictionary/definitions/zero-order-hold), converts the outputs of the controller into a continuous-time input to the plant.
properties:
  - |-
    If the plant is linear and the hold is a [zero-order hold](/dictionary/definitions/zero-order-hold) with the sampling period $T$, then the states of the plant at the sampling times satisfy a [discretization](/dictionary/definitions/discretization-control) $\vect{x}_{k + 1} = A_d \vect{x}_k + B_d \vect{u}_k$ exactly.
    The discretization describes nothing between the sampling times, where the output can oscillate (_intersample ripple_).
  - |-
    A sampled-data system is a [hybrid system](/dictionary/definitions/hybrid-system), because the plant's state flows while the held input jumps at each sampling time.
    For example, see [a sampled-data control system](/dictionary/examples/a-sampled-data-control-system).
  - |-
    A sinusoid with a [frequency](/dictionary/definitions/frequency-oscillation) above the _Nyquist frequency_ $\pi/T$ (half the sampling frequency $2 \pi / T$) gives the same samples as a sinusoid with a lower frequency, which is called _aliasing_.
    An analog [low-pass filter](/dictionary/definitions/low-pass-filter) before the sampler, called an _anti-aliasing filter_, removes the high frequencies.
  - |-
    Sampling can destroy [controllability](/dictionary/definitions/controllable): if two [eigenvalues](/dictionary/definitions/eigenvalue) of $A$ have the same real part and imaginary parts that differ by a nonzero multiple of $2 \pi / T$, then the [discretization](/dictionary/definitions/discretization-control) of a controllable system can be uncontrollable.
---
A sampled-data [controller](/dictionary/definitions/controller) is often designed by _emulation_: a continuous-time controller is designed first and then discretized.
Alternatively, the controller is designed directly for the [discretization](/dictionary/definitions/discretization-control) of the plant.
