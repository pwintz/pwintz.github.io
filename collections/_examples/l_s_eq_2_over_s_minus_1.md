---
title: '$L(s) = 2/(s - 1)$, as an open-loop transfer function'
level: undergraduate
description: >-
  An unstable open loop, with a pole at $s = 1$, whose closed loop $1 + L(s) = 0$ has its pole at $s = -1$.
figure:
  widget: frequency-plots
  params:
    system: unstable
    criterion: true
    polar: true
  caption: |-
    The Bode plot (left) and the Nyquist plot (right: $\omega > 0$ solid, $\omega < 0$ dashed) of $L(s) = 2/(s - 1)$ (blue), the point $-1$ (violet asterisk), the frequency $\omega$ and the value $L(i \omega)$ (orange), and, on the Nyquist plot, its magnitude $\abs{L(i \omega)}$ (green) and angle $\angle L(i \omega)$ (yellow).
    Set $\omega$.
  alt: "The Bode plot of 2/(s - 1), whose phase rises from -180 degrees to -90 degrees, and its Nyquist plot, the circle of radius 1 about -1, which encircles -1 once counterclockwise, so the closed loop is stable. The frequency can be changed, and its point is marked on both plots, with the magnitude and angle of its value drawn on the Nyquist plot."
is_not: [positive_real]
values:
  sensitivity_function: '$S(s) = (s - 1)/(s + 1)$'
  complementary_sensitivity_function: '$T(s) = 2/(s + 1)$'
  bode_plot: |-
    The magnitude $20 \log_{10} 2 - 10 \log_{10}(1 + \omega^2)$ decibels, the same as for $2/(s + 1)$, and the phase $-180^{\circ} + \arctan(\omega)$, rising from $-180^{\circ}$ to $-90^{\circ}$
  nyquist_plot: |-
    The circle of radius $1$ about $-1$, traced once counterclockwise around $-1$ as $\omega$ goes from $-\infty$ to $\infty$
is: [proper_transfer_function]
why:
  sensitivity_function: >-
    The sensitivity function of the loop $L(s) = 2/(s - 1)$ is $S = 1/(1 + L) = (s - 1)/(s + 1)$, whose magnitude $\abs{S(i \omega)} = 1$ at every frequency: the feedback stabilizes the loop but does not reduce the effect of disturbances at any frequency.
  complementary_sensitivity_function: >-
    The complementary sensitivity function of the loop $L(s) = 2/(s - 1)$ is $T = L/(1 + L) = 2/(s + 1)$, so after a unit step in the set point the output settles at $T(0) = 2$, twice the set point.
  bode_plot: >-
    The Bode plot of $L(s) = 2/(s - 1)$ has the phase $-180^{\circ}$ at $\omega = 0$, where the magnitude is $2$, so the rule for stable open loops would give the gain margin $1/2$ and call the closed loop unstable.
    That rule does not apply, because $L$ has the pole $s = 1$ in the right half-plane, and the closed loop is stable.
  nyquist_plot: >-
    The Nyquist plot of $L(s) = 2/(s - 1)$ encircles $-1$ once counterclockwise, so $N = -1$, and $L$ has one pole in the right half-plane, so $P = 1$.
    By the Nyquist criterion, the closed loop has $Z = N + P = 0$ poles in the right half-plane, which agrees with its only pole, $s = -1$.
  proper_transfer_function: >-
    The transfer function $L(s) = 2/(s - 1)$ is proper, because its numerator has degree $0$, which is at most the degree $1$ of its denominator.
  positive_real: |-
    The transfer function $L(s) = 2/(s - 1)$ is not positive real, because its pole $1$ is in the right half-plane.
    Its real part $\operatorname{Re}\bigl(L(i \omega)\bigr) = -2/(1 + \omega^2)$ is also negative at every frequency.
---
