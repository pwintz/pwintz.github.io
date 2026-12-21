---
published: false
title: Bode Plot vs. Nyquist Plot
kind: siblings
areas: [control]
summary: >
  The [frequency response](/dictionary/definitions/frequency-response) $L(i \omega)$ of a feedback loop gives a [complex number](/dictionary/definitions/complex-number) for each [frequency](/dictionary/definitions/frequency-oscillation) $\omega$, and there are two common ways to draw it.
  A [Bode plot](/dictionary/definitions/bode-plot) draws the magnitude, in decibels, and the phase of $L(i \omega)$ as two graphs against $\omega$ on a logarithmic scale.
  A [Nyquist plot](/dictionary/definitions/nyquist-plot) draws $L(i \omega)$ itself as one curve in the complex plane, with $\omega$ hidden along the curve.
  The Bode plot is easier to sketch and to design with, and the Nyquist plot shows the stability of the [closed loop](/dictionary/definitions/closed-loop) for every [open loop](/dictionary/definitions/open-loop), including unstable ones.
terms:
  - bode_plot
  - nyquist_plot
figure:
  widget: frequency-plots
  params:
    system: [third-order, delay, unstable]
    parameter: true
    margins: true
    criterion: true
  caption: |-
    The Bode plot (left) and the Nyquist plot (right: $\omega > 0$ solid, $\omega < 0$ dashed) of $L(s)$ (blue), the frequency $\omega$ and the value $L(i \omega)$ (orange), the gain margin GM (dark red), and the phase margin PM (light blue).
    Choose $L$, and set $\omega$ and $K$.
  alt: "The Bode plot and the Nyquist plot of the same open loop, K/(s + 1)^3, e^(-s)/(s + 1), or 2/(s - 1), with the gain and phase margins on both, and the count of encirclements of -1 for the Nyquist stability criterion. The open loop, the frequency, and the gain K can be changed, and the point of the frequency is marked on both plots."
examples:
  - example: loop_two_over_s_plus_1_cubed
  - example: l_s_eq_e_minus_s_over_s_plus_1
    why: >-
      The Bode plot of $L(s) = e^{-s}/(s + 1)$ shows the delay as a phase that falls linearly in $\omega$ on top of the phase of $1/(s + 1)$, but the Nyquist plot turns the same delay into a spiral, which is harder to sketch.
  - example: l_s_eq_2_over_s_minus_1
    why: >-
      The open loop $L(s) = 2/(s - 1)$ is unstable, so its gain and phase margins, read from the Bode plot, say nothing about the closed loop, but its Nyquist plot, which encircles $-1$ once counterclockwise, shows by the Nyquist criterion that the closed loop is stable.
see_also:
  - gain_margin_vs_phase_margin
---
## Notes

| | [Bode plot](/dictionary/definitions/bode-plot) | [Nyquist plot](/dictionary/definitions/nyquist-plot) |
| --- | --- | --- |
| What is drawn | $20 \log_{10} \abs{L(i \omega)}$ and $\angle L(i \omega)$ against $\omega$ | $L(i \omega)$ in the complex plane |
| [Frequency](/dictionary/definitions/frequency-oscillation) $\omega$ | on the horizontal axes, on a logarithmic scale | a parameter along the curve |
| Two systems in series | the plots add | the complex values multiply |
| [Gain margin](/dictionary/definitions/gain-margin) | the magnitude where the phase is $-180^{\circ}$ | where the curve crosses the negative real axis |
| [Phase margin](/dictionary/definitions/phase-margin) | the phase where the magnitude is $0$ dB | the angle where the curve crosses the unit [circle](/dictionary/definitions/circle) |
| Stability of the [closed loop](/dictionary/definitions/closed-loop) | from the margins, if the [open loop](/dictionary/definitions/open-loop) is stable | from the encirclements of $-1$, for every open loop |

- The two plots show the same information: the magnitude and the phase in the Bode plot are the polar coordinates of the points of the Nyquist plot.
- Because the plots of systems in series add, a Bode plot can be sketched from straight-line pieces, one for each pole and zero, and a [controller](/dictionary/definitions/controller) can be designed by adding its Bode plot to the plant's until the sum has the desired shape, which is called loop shaping.
- The distance from the Nyquist plot to $-1$ shows how close the closed loop is to instability at every frequency at once, but the margins on a Bode plot check only two frequencies.
