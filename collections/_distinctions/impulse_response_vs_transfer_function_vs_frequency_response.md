---
published: false
title: Impulse Response vs. Transfer Function vs. Frequency Response
kind: siblings
areas: [control, dynamics]
summary: >
  The impulse response, the transfer function, and the frequency response each describe a linear, [time-invariant](/dictionary/definitions/time-invariant) system completely, in three different domains.
  The [impulse response](/dictionary/definitions/impulse-response) $h(t)$ is a function of time: the output when the input is an impulse, from rest.
  The [transfer function](/dictionary/definitions/transfer-function) $H(s)$ is a function of the complex [variable](/dictionary/definitions/variable) $s$: the [Laplace transform](/dictionary/definitions/laplace-transform) of the impulse response, or the ratio of the [transforms](/dictionary/definitions/transform) of the output and the input.
  The [frequency response](/dictionary/definitions/frequency-response) $H(i \omega)$ is a function of the real [frequency](/dictionary/definitions/frequency-oscillation) $\omega$: the transfer function on the imaginary axis, which gives the gain and the [phase](/dictionary/definitions/phase-wave) of the steady response to a sinusoid.
relation:
  - context: 'From the impulse response $h$ to the transfer function $H$:'
    relation: '$H(s) = \int_0^{\infty} h(t) e^{-s t} \dt$'
  - context: 'From the transfer function $H$ to the frequency response:'
    relation: 'frequency response at $\omega$ = $H(i \omega)$'
terms:
  - impulse_response
  - transfer_function
  - frequency_response
examples:
  - example: integrator_xdot_eq_u_y_eq_x
  - example: the_filter_h_s_eq_1_over_s_plus_1
  - example: g_s_eq_1_over_s_plus_1_squared
  - example: state_space_system_xdot1_eq_x2_xdot2_eq_minus_x1_minus_0_4_x2_plus_u
  - example: l_s_eq_e_minus_s_over_s_plus_1
see_also:
  - bode_plot_vs_nyquist_plot
---
## Which one to use

- The [impulse response](/dictionary/definitions/impulse-response) gives the output for every input by [convolution](/dictionary/definitions/convolution), $y = h \ast u$, and it shows the behavior in time directly, such as [overshoot](/dictionary/definitions/overshoot) and settling.
- The [transfer function](/dictionary/definitions/transfer-function) turns convolution into multiplication, $Y(s) = H(s) U(s)$, and its [poles](/dictionary/definitions/pole) and [zeros](/dictionary/definitions/transmission-zero) show stability and the shape of the response.
- The [frequency response](/dictionary/definitions/frequency-response) can be measured directly, by driving a system with sinusoids, and it is drawn as a [Bode plot](/dictionary/definitions/bode-plot) or a [Nyquist plot](/dictionary/definitions/nyquist-plot).

## When the frequency response exists

The transfer function can be evaluated at $s = i \omega$ only where $i \omega$ is not a pole, so an integrator $1/s$ has no frequency response at $\omega = 0$.
The frequency response describes the steady response to a sinusoid only for a [BIBO stable](/dictionary/definitions/bibo-stable) system, because the response of an unstable system does not settle.
