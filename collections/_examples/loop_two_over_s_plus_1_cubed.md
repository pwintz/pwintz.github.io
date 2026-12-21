---
published: false
title: '$L(s) = \frac{2}{(s + 1)^3}$, as an open-loop transfer function'
level: undergraduate
figure:
  widget: frequency-plots
  params:
    system: third-order
    margins: true
    criterion: true
    polar: true
  caption: |-
    The Bode plot (left) and the Nyquist plot (right: $\omega > 0$ solid, $\omega < 0$ dashed) of $L(s) = 2/(s + 1)^3$ (blue), the point $-1$ (violet asterisk), the frequency $\omega$ and the value $L(i \omega)$ (orange), its magnitude $\abs{L(i \omega)}$ (green) and angle $\angle L(i \omega)$ (yellow) on the Nyquist plot, the gain margin GM (dark red), and the phase margin PM (light blue).
    Set $\omega$.
  alt: "The Bode plot and the Nyquist plot of 2/(s + 1)^3, with the gain margin 4, read where the phase is -180 degrees and where the Nyquist plot crosses the negative real axis at -1/4, and the phase margin of about 68 degrees, read where the magnitude is 1. The frequency can be changed, and its point is marked on both plots, with the magnitude and angle of its value drawn on the Nyquist plot."
values:
  sensitivity_function: '$S(s) = (s + 1)^3/\bigl((s + 1)^3 + 2\bigr)$'
  complementary_sensitivity_function: '$T(s) = 2/\bigl((s + 1)^3 + 2\bigr)$'
  bode_plot: |-
    The magnitude $20 \log_{10} 2 - 30 \log_{10}(1 + \omega^2)$ decibels, about $6$ decibels for $\omega$ much smaller than $1$ and falling $60$ decibels per decade for $\omega$ much larger than $1$, and the phase $-3 \arctan(\omega)$, falling from $0^{\circ}$ to $-270^{\circ}$
  nyquist_plot: |-
    A curve from $2$, at $\omega = 0$, clockwise through the fourth, third, and second quadrants into $0$, crossing the negative real axis at $-1/4$, at $\omega = \sqrt{3}$
  gain_margin: '$1 / \abs{L(i \sqrt{3})} = 4$ (about $12$ dB)'
  phase_margin: '$180^{\circ} + \angle L(i \omega_{g}) \approx 68^{\circ}$'
why:
  sensitivity_function: >-
    The sensitivity function of the loop $L(s) = 2/(s + 1)^3$ is $S = 1/(1 + L) = (s + 1)^3/\bigl((s + 1)^3 + 2\bigr)$.
    Its value $S(0) = 1/3$ is the steady-state error for a unit step in the set point, and its largest magnitude, $\max_\omega \abs{S(i \omega)} = 5/3$ at $\omega = \sqrt{3/2}$, means that disturbances near that frequency are amplified by up to $5/3$.
  complementary_sensitivity_function: >-
    The complementary sensitivity function of the loop $L(s) = 2/(s + 1)^3$ is $T = L/(1 + L) = 2/\bigl((s + 1)^3 + 2\bigr)$, the closed-loop transfer function from the set point to the output.
    Its value $T(0) = 2/3$ is where the output settles after a unit step in the set point, and $S + T = 1$.
  bode_plot: >-
    The Bode plot of $L(s) = 2/(s + 1)^3$ is the sum of three copies of the Bode plot of $1/(s + 1)$, each with the break frequency $1$, and the constant magnitude $20 \log_{10} 2 \approx 6$ decibels.
  nyquist_plot: >-
    The Nyquist plot of $L(s) = 2/(s + 1)^3$ does not encircle $-1$, and $L$ has no poles in the right half-plane, so the closed loop is stable by the Nyquist criterion.
  gain_margin: >-
    The gain margin of $L(s) = 2/(s + 1)^3$ is measured at $\omega = \sqrt{3}$, where the phase of $L$ is $-180^{\circ}$.
  phase_margin: >-
    The phase margin of $L(s) = 2/(s + 1)^3$ is measured at the gain crossover frequency $\omega_{g} \approx 0.77$, where $\abs{L(i \omega_{g})} = 1$.
---
