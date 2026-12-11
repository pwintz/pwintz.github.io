---
published: false
title: Sensitivity Function vs. Complementary Sensitivity Function
kind: siblings
areas: [control]
summary: >
  The sensitivity function and the complementary sensitivity function of a [feedback](/dictionary/definitions/feedback) loop with the [loop transfer function](/dictionary/definitions/loop-transfer-function) $L$ are [closed-loop](/dictionary/definitions/closed-loop) [transfer functions](/dictionary/definitions/transfer-function) that describe how the loop responds to signals from outside the loop.
  The [sensitivity function](/dictionary/definitions/sensitivity-function) $S = 1/(1 + L)$ is the transfer function from the [set point](/dictionary/definitions/set-point) to the error and from output [disturbances](/dictionary/definitions/disturbance) to the output, so a small $\abs{S}$ means good [tracking](/dictionary/definitions/tracking) and good disturbance rejection.
  The [complementary sensitivity function](/dictionary/definitions/complementary-sensitivity-function) $T = L/(1 + L)$ is the transfer function from the set point to the output and, up to sign, from [measurement noise](/dictionary/definitions/measurement-noise) to the output, so a small $\abs{T}$ means that sensor noise is filtered out.
relation: S + T = 1
terms:
  - sensitivity_function
  - complementary_sensitivity_function
examples_note: >-
  Each cell is the sensitivity function or the complementary sensitivity function of the unity-feedback loop with the loop transfer function in that row.
examples:
  - example: loop_two_over_s_plus_1_cubed
    why: >-
      For the loop $L(s) = 2/(s + 1)^3$, the steady-state values $S(0) = 1/3$ and $T(0) = 2/3$ add up to $1$: the loop leaves a third of a constant output disturbance, and the output reaches two thirds of the set point.
      At high frequencies, $L(i \omega) \to 0$, so $S(i \omega) \to 1$ and $T(i \omega) \to 0$: the loop neither reduces disturbances nor passes noise.
  - example: l_s_eq_2_over_s_minus_1
    why: >-
      For the loop $L(s) = 2/(s - 1)$, the sensitivity function $S(s) = (s - 1)/(s + 1)$ has magnitude $1$ at every frequency, so the feedback reduces no disturbance, while the complementary sensitivity function $T(s) = 2/(s + 1)$ has the steady-state gain $2$, so the output settles at twice the set point.
      The feedback is still needed, because it moves the unstable pole $s = 1$ of the open loop to the stable pole $s = -1$ of the closed loop.
  - example: l_s_eq_e_minus_s_over_s_plus_1
    why: >-
      For the loop $L(s) = e^{-s}/(s + 1)$, the magnitude of the sensitivity function peaks at about $1.84$ near $\omega \approx 1.88$, so the delay makes the feedback amplify disturbances near that frequency, while the complementary sensitivity function $T(s) = e^{-s}/(s + 1 + e^{-s})$ carries the delay $e^{-s}$, so the output cannot respond to the set point for $1$ second.
see_also:
  - gain_margin_vs_phase_margin
  - bode_plot_vs_nyquist_plot
---
## Notes

### The waterbed effect

Since $S + T = 1$ at every [frequency](/dictionary/definitions/frequency-oscillation), $\abs{S(i \omega)}$ and $\abs{T(i \omega)}$ cannot both be small at the same frequency.
Feedback design makes $\abs{S}$ small at low frequencies, where [set points](/dictionary/definitions/set-point) and [disturbances](/dictionary/definitions/disturbance) usually change, and $\abs{T}$ small at high frequencies, where [measurement noise](/dictionary/definitions/measurement-noise) and errors in the model dominate.
If $L$ has [relative degree](/dictionary/definitions/relative-degree) at least $2$ and the [closed loop](/dictionary/definitions/closed-loop) is stable, then Bode's sensitivity integral

$$\int_0^\infty \ln \abs{S(i \omega)} \diff{\omega} = \pi \sum_k \operatorname{Re}(p_k),$$

where the $p_k$ are the poles of $L$ in the open right half-plane, shows that pushing $\abs{S}$ below $1$ at some frequencies raises $\abs{S}$ above $1$ at others, like pushing down on a waterbed.

### Robustness

The peak $M_s = \max_\omega \abs{S(i \omega)}$ is the reciprocal of the smallest distance from the [Nyquist plot](/dictionary/definitions/nyquist-plot) of $L$ to $-1$, so a small peak means a robust loop.
A peak $M_s$ guarantees a [gain margin](/dictionary/definitions/gain-margin) of at least $M_s/(M_s - 1)$ and a [phase margin](/dictionary/definitions/phase-margin) of at least $2 \arcsin\bigl(1/(2 M_s)\bigr)$.
The magnitude of $T$ bounds the errors in the plant model that the loop tolerates: if the true plant is $P (1 + \Delta)$, with a stable $\Delta$ such that $\abs{\Delta(i \omega) T(i \omega)} < 1$ at every frequency, then the closed loop stays stable.

### The name

The [sensitivity function](/dictionary/definitions/sensitivity-function) measures the sensitivity of $T$ to changes in the loop: if $L$ changes by a small amount $\Delta L$, then $T$ changes by $\Delta T$, where

$$\frac{\Delta T}{T} \approx S \, \frac{\Delta L}{L}.$$
