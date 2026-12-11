---
published: false
title: Overshoot
term: overshoot
applies_to: step responses
synonyms: [maximum overshoot, percent overshoot, '$M_p$']
levels:
  high-school:
    text: |-
      Consider a system whose output moves to a new value, such as the speed of a car after its cruise control is set to a higher speed.
      The _overshoot_ is how far the output goes past the new value before settling, as a fraction or a percentage of the new value.
  undergraduate:
    text: |-
      Consider the [step response](/dictionary/definitions/step-response) $y(t)$ of a system, which converges to a final value $y_{\infty} > 0$.
      The _overshoot_ $M_p$ of the step response is the largest amount by which $y(t)$ exceeds $y_{\infty}$, divided by $y_{\infty}$:

      $$M_p = \frac{\sup_{t \geq 0} y(t) - y_{\infty}}{y_{\infty}}.$$
properties:
  - |-
    For the second-order system with damping ratio $0 \leq \zeta < 1$ and natural [frequency](/dictionary/definitions/frequency-oscillation) $\omega_n$, whose [transfer function](/dictionary/definitions/transfer-function) is

    $$G(s) = \frac{\omega_n^2}{s^2 + 2 \zeta \omega_n s + \omega_n^2},$$

    the overshoot depends only on $\zeta$:

    $$M_p = \exp\left(\frac{-\pi \zeta}{\sqrt{1 - \zeta^2}}\right).$$
  - |-
    For the same second-order system, the largest value of $y(t)$ is reached at the _peak time_

    $$t_p = \frac{\pi}{\omega_n \sqrt{1 - \zeta^2}}.$$
  - |-
    If $\zeta \geq 1$, then the [step response](/dictionary/definitions/step-response) of the second-order system has no overshoot: $M_p = 0$.
  - |-
    A [non-minimum-phase](/dictionary/definitions/non-minimum-phase) zero can make the [step response](/dictionary/definitions/step-response) start in the direction opposite to the final value, which is called _undershoot_.
    For example, see [the transfer function $G(s) = (1 - s)/(s + 1)^2$](/dictionary/examples/g-s-eq-1-minus-s-over-s-plus-1-squared).
---
The overshoot is usually given as a percentage, as in "$16\%$ overshoot."

"Undershoot" has two meanings: the initial dip in the wrong direction caused by a [non-minimum-phase](/dictionary/definitions/non-minimum-phase) zero, or the dip below the final value that follows an overshoot.
