---
published: false
title: Rise Time
term: rise time
applies_to: step responses
synonyms: ['$t_r$']
levels:
  undergraduate:
    text: |-
      Consider the [step response](/dictionary/definitions/step-response) $y(t)$ of a system, which converges to a final value $y_{\infty} > 0$.
      The _rise time_ $t_r$ of the step response is the time that $y(t)$ takes to rise from $10\%$ to $90\%$ of the final value:

      $$t_r = t_{90} - t_{10},$$

      where $t_{10}$ is the first time such that $y(t_{10}) = 0.1 y_{\infty}$, and $t_{90}$ is the first time such that $y(t_{90}) = 0.9 y_{\infty}$.
    caveat: |-
      Some books measure the rise time from $0\%$ to $100\%$ of the final value, especially for responses with [overshoot](/dictionary/definitions/overshoot), or from $5\%$ to $95\%$.
properties:
  - |-
    For the second-order system with damping ratio $\zeta$ and natural [frequency](/dictionary/definitions/frequency-oscillation) $\omega_n$, whose [transfer function](/dictionary/definitions/transfer-function) is

    $$G(s) = \frac{\omega_n^2}{s^2 + 2 \zeta \omega_n s + \omega_n^2},$$

    a common rough approximation of the rise time for $\zeta$ near $0.5$ is

    $$t_r \approx \frac{1.8}{\omega_n}.$$
  - |-
    The rise time measures how fast the response first approaches the final value, and the [settling time](/dictionary/definitions/settling-time) measures how long the response takes to stay close to the final value.
    For example, see [$u = 4 e + 2 \int_0^t e(\tau) \diff{\tau}$ for the system $\dot{y} = -y + u$ with the set point $r = 1$](/dictionary/examples/u-eq-4e-plus-2-int-e-for-dot-y-eq-minus-y-plus-u-with-set-point-1), whose rise time is about $0.94$ s but whose settling time is about $6$ s.
---
The rise time is defined only for a response that has a final value.
For the time at which the response reaches its largest value, see the _peak time_ under [overshoot](/dictionary/definitions/overshoot).
