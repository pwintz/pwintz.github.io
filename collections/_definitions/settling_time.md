---
published: false
title: Settling Time
term: settling time
applies_to: step responses
synonyms: ['$t_s$']
levels:
  undergraduate:
    text: |-
      Consider the [step response](/dictionary/definitions/step-response) $y(t)$ of a system, which converges to a final value $y_{\infty} \neq 0$, and a tolerance, such as $1\%$.
      The _settling time_ $t_s$ of the step response is the smallest time such that, for every $t \geq t_s$,

      $$\abs{y(t) - y_{\infty}} \leq 0.01 \abs{y_{\infty}}.$$
properties:
  - |-
    For the second-order system with damping ratio $0 < \zeta < 1$ and natural [frequency](/dictionary/definitions/frequency-oscillation) $\omega_n$, whose [transfer function](/dictionary/definitions/transfer-function) is

    $$G(s) = \frac{\omega_n^2}{s^2 + 2 \zeta \omega_n s + \omega_n^2},$$

    the transient decays like $e^{-\zeta \omega_n t}$, so the settling time for a $1\%$ tolerance is approximately

    $$t_s \approx \frac{\ln(100)}{\zeta \omega_n} \approx \frac{4.6}{\zeta \omega_n}.$$
  - |-
    The settling time is set mostly by the slowest [poles](/dictionary/definitions/pole) of the system, which are the poles closest to the imaginary axis.
  - |-
    The [step response](/dictionary/definitions/step-response) of the first-order system $G(s) = 1/(\tau s + 1)$ is $y(t) = 1 - e^{-t/\tau}$, so its settling time for a $1\%$ tolerance is

    $$t_s = \tau \ln(100) \approx 4.6 \tau.$$
---
### The tolerance

Books use different tolerances, such as $1\%$ (Franklin, Powell, and Emami-Naeini), $2\%$ (Ogata), and $5\%$.
The tolerance should be stated with the settling time.
For a $2\%$ tolerance, the approximation for the second-order system becomes $t_s \approx \ln(50)/(\zeta \omega_n) \approx 3.9/(\zeta \omega_n)$, which is often rounded to $4/(\zeta \omega_n)$.

### Settling-time functions

In the study of [finite-time stability](/dictionary/definitions/finite-time-stable), the _settling-time function_ gives, for each initial state, the time at which the solution reaches the [equilibrium](/dictionary/definitions/equilibrium) (or the set) exactly and stays there.
That settling time is exact, while the settling time of a [step response](/dictionary/definitions/step-response) uses a tolerance, because the step response of a linear system reaches its final value only in the limit.
