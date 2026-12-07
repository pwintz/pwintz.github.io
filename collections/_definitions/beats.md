---
published: false
title: Beats
term: beats
applies_to: sounds and other waves
levels:
  elementary:
    text: |-
      _Beats_ are the slow, steady pulsing in the loudness of two sounds with nearly the same pitch that are played at the same time, such as two guitar strings that are slightly out of tune.
  high-school:
    text: |-
      Consider two sinusoids with the same [amplitude](/dictionary/definitions/amplitude) and with slightly different frequencies $f_1$ and $f_2$, such as two notes played at the same time.
      _Beats_ are the [periodic](/dictionary/definitions/periodic) rise and fall of the amplitude of the sum of the sinusoids, which repeats at the _beat frequency_

      $$f_{\text{beat}} = \abs{f_1 - f_2}.$$
    figure:
      widget: wave-sum
      params:
        mode: beats
        f1: 10
        f2: 12
      caption: |-
        Two sinusoids with nearly the same frequency, and their sum.
properties:
  - |-
    By the sum-to-product identity,

    $$\cos(2\pi f_1 t) + \cos(2\pi f_2 t) = 2 \cos\left(\pi (f_1 - f_2) t\right) \cos\left(\pi (f_1 + f_2) t\right),$$

    so the sum is a sinusoid at the average [frequency](/dictionary/definitions/frequency-oscillation) whose [amplitude](/dictionary/definitions/amplitude) rises and falls slowly.
  - |-
    The two [waves](/dictionary/definitions/wave) drift in and out of [phase](/dictionary/definitions/phase-wave), so beats alternate between [constructive interference](/dictionary/definitions/constructive-interference) and [destructive interference](/dictionary/definitions/destructive-interference).
  - |-
    Musicians tune two instruments to each other by adjusting one instrument until the beats slow down and stop.
  - |-
    Beats are heard as pulsing only when the beat [frequency](/dictionary/definitions/frequency-oscillation) is low, less than about $20$ Hz.
    A larger difference in frequency is heard as two separate pitches or as roughness.
---
