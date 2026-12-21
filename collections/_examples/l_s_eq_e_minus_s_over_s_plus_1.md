---
published: false
title: '$L(s) = e^{-s}/(s + 1)$, as an open-loop transfer function'
level: undergraduate
description: >-
  The open loop $1/(s + 1)$ with a time delay of $1$ second.
figure:
  widget: frequency-plots
  params:
    system: delay
    margins: true
    criterion: true
    polar: true
  caption: |-
    The Bode plot (left) and the Nyquist plot (right: $\omega > 0$ solid, $\omega < 0$ dashed) of $L(s) = e^{-s}/(s + 1)$ (blue), the point $-1$ (violet asterisk), the frequency $\omega$ and the value $L(i \omega)$ (orange), its magnitude $\abs{L(i \omega)}$ (green) and angle $\angle L(i \omega)$ (yellow) on the Nyquist plot, and the gain margin GM (dark red).
    Set $\omega$.
  alt: "The Bode plot of e^(-s)/(s + 1), whose phase falls without bound as the frequency increases, and its Nyquist plot, which spirals into 0, with the gain margin of about 2.26, read where the phase first reaches -180 degrees. The frequency can be changed, and its point is marked on both plots, with the magnitude and angle of its value drawn on the Nyquist plot."
values:
  sensitivity_function: '$S(s) = (s + 1)/(s + 1 + e^{-s})$'
  complementary_sensitivity_function: '$T(s) = e^{-s}/(s + 1 + e^{-s})$'
  bode_plot: |-
    The magnitude $-10 \log_{10}(1 + \omega^2)$ decibels, the same as for $1/(s + 1)$, and the phase $-\omega - \arctan(\omega)$ radians, which decreases without bound
  nyquist_plot: |-
    A curve from $1$, at $\omega = 0$, that spirals clockwise into $0$, crossing the negative real axis first at about $-0.44$, at $\omega \approx 2.03$
  gain_margin: 'about $2.26$ (about $7.1$ dB), at $\omega \approx 2.03$'
  phase_margin: 'infinite'
  impulse_response: '$\ell(t) = e^{-(t - 1)}$ for $t \geq 1$, and $0$ for $t < 1$'
  transfer_function: '$L(s) = e^{-s}/(s + 1)$'
  frequency_response: '$L(i \omega) = e^{-i \omega}/(1 + i \omega)$'
why:
  sensitivity_function: >-
    The sensitivity function of the loop $L(s) = e^{-s}/(s + 1)$ is $S = 1/(1 + L) = (s + 1)/(s + 1 + e^{-s})$.
    Its largest magnitude is about $1.84$, near $\omega \approx 1.88$, where the delay turns the feedback from reducing disturbances into amplifying them.
  complementary_sensitivity_function: >-
    The complementary sensitivity function of the loop $L(s) = e^{-s}/(s + 1)$ is $T = L/(1 + L) = e^{-s}/(s + 1 + e^{-s})$, with the delay $e^{-s}$ in its numerator: the output cannot respond to a change in the set point for $1$ second.
  bode_plot: >-
    The Bode plot of $L(s) = e^{-s}/(s + 1)$ is the Bode plot of $1/(s + 1)$ with the phase of the delay, $-\omega$ radians, added, because the delay $e^{-s}$ has magnitude $\abs{e^{-i \omega}} = 1$ at every frequency.
  nyquist_plot: >-
    The Nyquist plot of $L(s) = e^{-s}/(s + 1)$ spirals into $0$, because the phase decreases without bound while the magnitude $1/\sqrt{1 + \omega^2}$ decreases to $0$.
    The spiral does not encircle $-1$, so the closed loop is stable by the Nyquist criterion.
  gain_margin: >-
    The gain margin of $L(s) = e^{-s}/(s + 1)$ is $\sqrt{1 + \omega_{p}^2} \approx 2.26$, where $\omega_{p} \approx 2.03$ is the smallest frequency such that $\omega_{p} + \arctan(\omega_{p}) = \pi$, so that the phase is $-180^{\circ}$.
  phase_margin: >-
    The phase margin of $L(s) = e^{-s}/(s + 1)$ is infinite, because $\abs{L(i \omega)} = 1/\sqrt{1 + \omega^2}$ is less than $1$ for every $\omega > 0$.
  impulse_response: >-
    The impulse response of $L(s) = e^{-s}/(s + 1)$ is the impulse response $e^{-t}$ of $1/(s + 1)$ delayed by $1$, because the factor $e^{-s}$ delays a signal by $1$.
  transfer_function: >-
    The transfer function $L(s) = e^{-s}/(s + 1)$ is not a rational function, because of the delay factor $e^{-s}$.
  frequency_response: >-
    The frequency response of $L(s) = e^{-s}/(s + 1)$ is $L(i \omega) = e^{-i \omega}/(1 + i \omega)$, which has the same gain as $1/(1 + i \omega)$ but $\omega$ radians more phase lag.
---
