---
published: false
title: Types of Step-Response Specifications
kind: family
areas: [control]
summary: >
  The [step response](/dictionary/definitions/step-response) of a system, its output after the input or the [set point](/dictionary/definitions/set-point) jumps from $0$ to $1$, is summarized in control design by a few numbers.
  The [rise time](/dictionary/definitions/rise-time) measures how fast the output first gets near its final value, the [overshoot](/dictionary/definitions/overshoot) measures how far the output goes past the final value, and the [settling time](/dictionary/definitions/settling-time) measures how long the output takes to stay near the final value.
  The [steady-state error](/dictionary/definitions/steady-state-error) of a feedback system measures how far the final value is from the set point.
terms:
  - step_response
  - overshoot
  - rise_time
  - settling_time
  - steady_state_error
examples_note: >-
  Each cell is the step response, or the value of a specification of the step response, for the system in that row.
  Rise times are from $10\%$ to $90\%$ of the final value, and settling times are for a band of $1\%$ of the final value.
examples:
  - example: u_eq_4e_for_dot_y_eq_minus_y_plus_u_with_set_point_1
    why: >-
      The proportional controller $u = 4 e$ for $\dot{y} = -y + u$ gives a fast step response, with the rise time $0.44$ s, the settling time $0.92$ s, and no overshoot, but its output settles at $0.8$, which leaves the steady-state error $0.2$.
  - example: u_eq_4e_plus_2_int_e_for_dot_y_eq_minus_y_plus_u_with_set_point_1
    why: >-
      The PI controller $u = 4 e + 2 \int_0^t e(\tau) \diff{\tau}$ for $\dot{y} = -y + u$ removes the steady-state error, but its settling time, $5.96$ s, is more than six times its rise time, $0.94$ s: the fast closed-loop pole $-4.56$ sets the rise time, and the slow pole $-0.438$ sets the settling time.
  - example: unity_feedback_loop_l_s_eq_4_over_s_s_plus_2
    why: >-
      The loop $L(s) = 4/\bigl(s (s + 2)\bigr)$ rises in $0.82$ s, but its step response overshoots by $16.3\%$, and the decaying oscillation makes the settling time, $4.39$ s, more than five times the rise time.
  - example: g_s_eq_1_minus_s_over_s_plus_1_squared
    why: >-
      The transfer function $G(s) = (1 - s)/(s + 1)^2$ has no overshoot, but its step response first moves the wrong way, down to about $-0.21$, so the response reaches $10\%$ of its final value only at $t \approx 1.48$ s, and the rise time is $3.15$ s.
  - example: unity_feedback_loop_l_s_eq_1_over_s_sq
    why: >-
      The loop $L(s) = 1/s^2$ has the step response $y(t) = 1 - \cos t$, which oscillates forever, so the response has no final value: the overshoot, the rise time, and the settling time are not defined, and the steady-state error does not exist.
see_also:
  - types_of_control_objectives
  - types_of_pid_control
  - lyapunov_stable_vs_asymptotically_stable
---
## Notes

### Conventions

The [rise time](/dictionary/definitions/rise-time) is also measured from $0\%$ to $100\%$ of the final value, which suits underdamped responses, or from $5\%$ to $95\%$, and the [settling time](/dictionary/definitions/settling-time) is also measured with a band of $2\%$ or $5\%$ of the final value.
Specifications are comparable only when their conventions match.

### Second-order systems

For the standard second-order system

$$T(s) = \frac{\omega_n^2}{s^2 + 2 \zeta \omega_n s + \omega_n^2},$$

with the damping ratio $0 < \zeta < 1$ and the natural [frequency](/dictionary/definitions/frequency-oscillation) $\omega_n > 0$, the [overshoot](/dictionary/definitions/overshoot) depends only on $\zeta$:

$$M_p = \exp\Bigl(-\frac{\pi \zeta}{\sqrt{1 - \zeta^2}}\Bigr).$$

The settling time for a band of $1\%$ is about $4.6/(\zeta \omega_n)$, from the decay rate $\zeta \omega_n$ of the envelope $e^{-\zeta \omega_n t}$ of the oscillation.
For the loop $L(s) = k/\bigl(s (s + 2)\bigr)$ with $k > 1$, raising the gain $k$ raises $\omega_n = \sqrt{k}$ and lowers $\zeta = 1/\sqrt{k}$, so the rise time shrinks and the overshoot grows, while the settling time stays about $4.6$ s, because $\zeta \omega_n = 1$.
For example, see [the unity-feedback loop with $L(s) = 4/\bigl(s (s + 2)\bigr)$](/dictionary/examples/unity-feedback-loop-l-s-eq-4-over-s-s-plus-2), with $\zeta = 0.5$ and $\omega_n = 2$.

### Steady-state error and integrators

For a unity-feedback loop with a stable [closed loop](/dictionary/definitions/closed-loop), the [steady-state error](/dictionary/definitions/steady-state-error) for a unit step in the [set point](/dictionary/definitions/set-point) is

$$e_{ss} = \frac{1}{1 + L(0)}$$

if the [loop transfer function](/dictionary/definitions/loop-transfer-function) $L$ has no pole at $0$, and $e_{ss} = 0$ if $L$ has a pole at $0$, such as the pole of an integrator in the [controller](/dictionary/definitions/controller).
For example, see [$u = 4 e$ for the system $\dot{y} = -y + u$ with the set point $r = 1$](/dictionary/examples/u-eq-4e-for-dot-y-eq-minus-y-plus-u-with-set-point-1), whose loop transfer function $L(s) = 4/(s + 1)$ gives $e_{ss} = 1/5$.

### Wrong-way responses

An odd number of positive real zeros of a [transfer function](/dictionary/definitions/transfer-function) makes its [step response](/dictionary/definitions/step-response) start in the wrong direction, an _undershoot_, which delays the rise.
For example, see [the transfer function $G(s) = (1 - s)/(s + 1)^2$](/dictionary/examples/g-s-eq-1-minus-s-over-s-plus-1-squared), which is [non-minimum phase](/dictionary/definitions/non-minimum-phase).
